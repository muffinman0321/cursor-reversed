var BQs = class extends FQs {
  constructor(t, e, n, i, r, s, o, a) {
    const l = new OQs(n, i, s, o);
    super(t, e, l, r, a), this.source = n, this.fileOutput = this._register(l);
  }
  clear() {
    this.update(sle.Clear, void 0, !0);
  }
  update(t, e, n) {
    (this.loadModelPromise ? this.loadModelPromise : Promise.resolve()).then(() => {
      (t === sle.Clear || t === sle.Replace) && (ZR(e) ? this.fileOutput.reset(e) : this.fileOutput.resetToEnd()), this.doUpdate(t, n);
    });
  }
  updateChannelSources(t) {
    throw new Error("Not supported");
  }
};
BQs = Ae([F(3, Vr), F(4, ld), F(5, _n), F(6, Ni), F(7, CD)], BQs);
var fQc = class extends FQs {
  constructor(t, e, n, i, r, s, o, a) {
    const l = new mQc(n, a, i, s);
    super(t, e, l, r, o), this.source = n, this.multifileOutput = this._register(l);
  }
  updateChannelSources(t) {
    this.multifileOutput.unwatch(), this.multifileOutput.updateFiles(t), this.multifileOutput.reset(), this.doUpdate(sle.Replace, !0), this.isVisible() && this.multifileOutput.watch();
  }
  clear() {
    (this.loadModelPromise ? this.loadModelPromise : Promise.resolve()).then(() => {
      this.multifileOutput.resetToEnd(), this.doUpdate(sle.Clear, !0);
    });
  }
  update(t, e, n) {
    throw new Error("Not supported");
  }
};
fQc = Ae([F(3, Vr), F(4, ld), F(5, Ni), F(6, CD), F(7, _n)], fQc);
var gQc = class extends BQs {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(e, n, {
      resource: i,
      name: ""
    }, r, s, a, l, c), this.logger = o.createLogger(i, {
      logLevel: "always",
      donotRotate: !0,
      donotUseFormatters: !0,
      hidden: !0
    }), this._offset = 0;
  }
  append(t) {
    this.write(t), this.update(sle.Append, void 0, this.isVisible());
  }
  replace(t) {
    const e = this._offset;
    this.write(t), this.update(sle.Replace, e, !0);
  }
  write(t) {
    this._offset += Ar.fromString(t).byteLength, this.logger.info(t), this.isVisible() && this.logger.flush();
  }
};
gQc = Ae([F(4, Vr), F(5, ld), F(6, gA), F(7, _n), F(8, Ni), F(9, CD)], gQc);
var vQc = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.instantiationService = s, this.fileService = o, this._onDispose = this._register(new Ze()), this.onDispose = this._onDispose.event, this.outputChannelModel = this.createOutputChannelModel(t, e, n, i, r);
    const a = js(i, `${t.replace(/[\\/:\*\?"<>\|]/g, "")}.log`);
    this.source = {
      resource: a
    };
  }
  async createOutputChannelModel(t, e, n, i, r) {
    if (await r, this._store.isDisposed) return new Promise(() => {});
    const s = js(i, `${t.replace(/[\\/:\*\?"<>\|]/g, "")}.log`);
    if (await this.fileService.createFile(s), this._store.isDisposed) return new Promise(() => {});
    const o = this._register(this.instantiationService.createInstance(gQc, t, e, n, s));
    return this._register(o.onDispose(() => this._onDispose.fire())), o;
  }
  getLogEntries() {
    return [];
  }
  append(t) {
    this.outputChannelModel.then(e => e.append(t));
  }
  update(t, e, n) {
    this.outputChannelModel.then(i => i.update(t, e, n));
  }
  loadModel() {
    return this.outputChannelModel.then(t => t.loadModel());
  }
  clear() {
    this.outputChannelModel.then(t => t.clear());
  }
  replace(t) {
    this.outputChannelModel.then(e => e.replace(t));
  }
  updateChannelSources(t) {
    this.outputChannelModel.then(e => e.updateChannelSources(t));
  }
};
vQc = Ae([F(5, _n), F(6, Vr)], vQc), YT(), Vp(), Vi(), _d(), fs(), Lt(), Rr(), za(), wV(), xY(), ao();
var _Qc = "output.activechannel",
  bQc = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.outputChannelDescriptor = t, this.outputLocation = e, this.outputDirPromise = n, this.languageService = i, this.instantiationService = r, this.scrollLock = !1, this.id = t.id, this.label = t.label, this.uri = st.from({
        scheme: Mt.outputChannel,
        path: this.id
      }), this.model = this._register(this.createOutputChannelModel(this.uri, t));
    }
    createOutputChannelModel(t, e) {
      const n = e.languageId ? this.languageService.createById(e.languageId) : this.languageService.createByMimeType(e.log ? Fxi : Ddl);
      return Tze(e) ? this.instantiationService.createInstance(fQc, t, n, [...e.source]) : Ube(e) ? this.instantiationService.createInstance(BQs, t, n, e.source) : this.instantiationService.createInstance(vQc, this.id, t, n, this.outputLocation, this.outputDirPromise);
    }
    getLogEntries() {
      return this.model.getLogEntries();
    }
    append(t) {
      this.model.append(t);
    }
    update(t, e) {
      this.model.update(t, e, !0);
    }
    clear() {
      this.model.clear();
    }
    replace(t) {
      this.model.replace(t);
    }
  };
bQc = Ae([F(3, Dh), F(4, _n)], bQc);
var uSI = class extends at {
    constructor(t, e) {
      super(), this.contextKeyService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._filterText = "", this._trace = Udl.bindTo(this.contextKeyService), this._debug = jdl.bindTo(this.contextKeyService), this._info = $dl.bindTo(this.contextKeyService), this._warning = Hdl.bindTo(this.contextKeyService), this._error = Wdl.bindTo(this.contextKeyService), this._categories = PSf.bindTo(this.contextKeyService), this._trace.set(t.trace), this._debug.set(t.debug), this._info.set(t.info), this._warning.set(t.warning), this._error.set(t.error), this._categories.set(t.sources), this.filterHistory = t.filterHistory;
    }
    get text() {
      return this._filterText;
    }
    set text(t) {
      this._filterText !== t && (this._filterText = t, this._onDidChange.fire());
    }
    get trace() {
      return !!this._trace.get();
    }
    set trace(t) {
      this._trace.get() !== t && (this._trace.set(t), this._onDidChange.fire());
    }
    get debug() {
      return !!this._debug.get();
    }
    set debug(t) {
      this._debug.get() !== t && (this._debug.set(t), this._onDidChange.fire());
    }
    get info() {
      return !!this._info.get();
    }
    set info(t) {
      this._info.get() !== t && (this._info.set(t), this._onDidChange.fire());
    }
    get warning() {
      return !!this._warning.get();
    }
    set warning(t) {
      this._warning.get() !== t && (this._warning.set(t), this._onDidChange.fire());
    }
    get error() {
      return !!this._error.get();
    }
    set error(t) {
      this._error.get() !== t && (this._error.set(t), this._onDidChange.fire());
    }
    get categories() {
      return this._categories.get() || ",";
    }
    set categories(t) {
      this._categories.set(t), this._onDidChange.fire();
    }
    toggleCategory(t) {
      const e = this.categories;
      this.hasCategory(t) ? this.categories = e.replace(`,${t},`, ",") : this.categories = `${e}${t},`;
    }
    hasCategory(t) {
      return t === "," ? !1 : this.categories.includes(`,${t},`);
    }
  },
  UQs = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.storageService = t, this.instantiationService = e, this.textModelService = n, this.logService = i, this.loggerService = r, this.lifecycleService = s, this.viewsService = o, this.defaultLogLevelsService = l, this.fileDialogService = c, this.fileService = u, this.channels = this._register(new ua()), this.channelDisposeListeners = this._register(new ua()), this.isDisposing = !1, this._onActiveOutputChannel = this._register(new Ze()), this.onActiveOutputChannel = this._onActiveOutputChannel.event, this.outputFolderCreationPromise = null, this.activeChannelIdInStorage = this.storageService.get(_Qc, 1, ""), this.activeOutputChannelContext = Bdl.bindTo(a), this.activeOutputChannelContext.set(this.activeChannelIdInStorage), this._register(this.onActiveOutputChannel(f => this.activeOutputChannelContext.set(f))), this.activeFileOutputChannelContext = xSf.bindTo(a), this.activeLogOutputChannelContext = Ndl.bindTo(a), this.activeOutputChannelLevelSettableContext = Ldl.bindTo(a), this.activeOutputChannelLevelContext = Odl.bindTo(a), this.activeOutputChannelLevelIsDefaultContext = Fdl.bindTo(a), this.outputLocation = js(d.windowLogsPath, `output_${bQd(new Date()).replace(/-|:|\.\d+Z$/g, "")}`), this._register(n.registerTextModelContentProvider(Mt.outputChannel, this)), this._register(e.createInstance(vXi));
      const h = Ui.as(cU.OutputChannels),
        p = this.activeChannelIdInStorage && h.getChannel(this.activeChannelIdInStorage) ? this.activeChannelIdInStorage : h.getChannels()[0]?.id;
      p ? this.onDidRegisterChannel(p) : this.setActiveChannel(void 0), this._register(h.onDidRegisterChannel(f => {
        (!this.activeChannel || this.activeChannelIdInStorage === f) && this.onDidRegisterChannel(f);
      })), this._register(h.onDidUpdateChannelSources(f => this.onDidUpdateChannelSources(f))), this._register(h.onDidRemoveChannel(f => this.onDidRemoveChannel(f))), this._register(sn.filter(this.viewsService.onDidChangeViewVisibility, f => f.id === DM && f.visible)(() => {
        this.activeChannel && this.viewsService.getActiveViewWithId(DM)?.showChannel(this.activeChannel, !0);
      })), this._register(this.loggerService.onDidChangeLogLevel(() => {
        this.resetLogLevelFilters(), this.setLevelContext(), this.setLevelIsDefaultContext();
      })), this._register(this.defaultLogLevelsService.onDidChangeDefaultLogLevels(() => {
        this.setLevelIsDefaultContext();
      })), this._register(this.lifecycleService.onDidShutdown(() => {
        this.isDisposing = !0, this.dispose();
      })), this.filters = this._register(new uSI({
        filterHistory: [],
        trace: !0,
        debug: !0,
        info: !0,
        warning: !0,
        error: !0,
        sources: ""
      }, a));
    }
    provideTextContent(t) {
      const e = this.getChannel(t.path);
      return e ? e.model.loadModel() : null;
    }
    setActiveOutputChannelById(t) {
      const e = this.getChannel(t);
      return this.activeChannel?.id !== e?.id && (this.setActiveChannel(e), this._onActiveOutputChannel.fire(t)), e;
    }
    async showChannel(t, e) {
      const n = this.setActiveOutputChannelById(t),
        i = await this.viewsService.openView(DM, !e);
      i && n && i.showChannel(n, !!e);
    }
    getChannel(t) {
      const e = this.channels.get(t);
      if (e) return e;
      if (this.isDisposing || !Ui.as(cU.OutputChannels).getChannel(t)) return;
      const n = this.createChannel(t);
      return this.channels.set(t, n), n;
    }
    getChannelDescriptor(t) {
      return Ui.as(cU.OutputChannels).getChannel(t);
    }
    getChannelDescriptors() {
      return Ui.as(cU.OutputChannels).getChannels();
    }
    getActiveChannel() {
      return this.activeChannel;
    }
    canSetLogLevel(t) {
      return t.log && t.id !== SRn;
    }
    getLogLevel(t) {
      if (!t.log) return;
      const e = Ube(t) ? [t.source] : Tze(t) ? t.source : [];
      if (e.length === 0) return;
      const n = this.loggerService.getLogLevel();
      return e.reduce((i, r) => Math.min(i, this.loggerService.getLogLevel(r.resource) ?? n), af.Error);
    }
    setLogLevel(t, e) {
      if (!t.log) return;
      const n = Ube(t) ? [t.source] : Tze(t) ? t.source : [];
      if (n.length !== 0) for (const i of n) this.loggerService.setLogLevel(i.resource, e);
    }
    registerCompoundLogChannel(t) {
      const e = Ui.as(cU.OutputChannels);
      t.sort((s, o) => s.label.localeCompare(o.label));
      const n = new Set(t.map(s => s.workspaceId).filter(s => !!s)),
        i = n.size === 1 ? n.values().next().value : void 0,
        r = HPe(t.map(s => s.id.toLowerCase()).join("-"), i);
      return e.getChannel(r) || e.registerChannel({
        id: r,
        label: t.map(s => s.label).join(", "),
        log: t.some(s => s.log),
        user: !0,
        workspaceId: i,
        source: t.map(s => {
          if (Ube(s)) return [{
            resource: s.source.resource,
            name: s.source.name ?? s.label
          }];
          if (Tze(s)) return s.source;
          const o = this.getChannel(s.id);
          return o ? o.model.source : [];
        }).flat()
      }), r;
    }
    async saveOutputAs(...t) {
      let e;
      if (t.length > 1) {
        const n = this.registerCompoundLogChannel(t);
        e = this.getChannel(n);
      } else e = this.getChannel(t[0].id);
      if (e) try {
        const n = t.length > 1 ? "output" : t[0].label,
          i = await this.fileDialogService.showSaveDialog({
            title: D(8473, null),
            availableFileSystems: [Mt.file],
            defaultUri: js(await this.fileDialogService.defaultFilePath(), `${n}.log`),
            filters: [{
              name: n,
              extensions: ["log"]
            }]
          });
        if (!i) return;
        const r = await this.textModelService.createModelReference(e.uri);
        try {
          await this.fileService.writeFile(i, Ar.fromString(r.object.textEditorModel.getValue()));
        } finally {
          r.dispose();
        }
        return;
      } finally {
        t.length > 1 && Ui.as(cU.OutputChannels).removeChannel(e.id);
      }
    }
    onDidRegisterChannel(t) {
      const e = this.getChannel(t);
      e && (!this.activeChannel || this.activeChannelIdInStorage === t) && (this.setActiveChannel(e), this._onActiveOutputChannel.fire(t), this.revealRegisteredChannelInOutputView(e));
    }
    revealRegisteredChannelInOutputView(t) {
      this.viewsService.getActiveViewWithId(DM)?.showChannel(t, !0);
    }
    onDidUpdateChannelSources(t) {
      const e = this.channels.get(t.id);
      e && e.model.updateChannelSources(t.source);
    }
    onDidRemoveChannel(t) {
      if (this.activeChannel?.id === t.id) {
        const e = this.getChannelDescriptors();
        e[0] && this.showChannel(e[0].id, !0);
      }
      this.channels.deleteAndDispose(t.id), this.channelDisposeListeners.deleteAndDispose(t.id);
    }
    createChannel(t) {
      const e = this.instantiateChannel(t);
      return this.channelDisposeListeners.set(t, sn.once(e.model.onDispose)(() => {
        if (!this.isDisposing) {
          if (this.activeChannel?.id === t) {
            const n = this.getChannelDescriptors(),
              i = n.length ? this.getChannel(n[0].id) : void 0;
            i && this.viewsService.isViewVisible(DM) ? this.showChannel(i.id) : this.setActiveChannel(void 0);
          }
          Ui.as(cU.OutputChannels).removeChannel(t);
        }
      })), e;
    }
    instantiateChannel(t) {
      const e = Ui.as(cU.OutputChannels).getChannel(t);
      if (!e) throw this.logService.error(`Channel '${t}' is not registered yet`), new Error(`Channel '${t}' is not registered yet`);
      return this.outputFolderCreationPromise || (this.outputFolderCreationPromise = this.fileService.createFolder(this.outputLocation).then(() => {})), this.instantiationService.createInstance(bQc, e, this.outputLocation, this.outputFolderCreationPromise);
    }
    resetLogLevelFilters() {
      const t = this.activeChannel?.outputChannelDescriptor,
        e = t ? this.getLogLevel(t) : void 0;
      e !== void 0 && (this.filters.error = e <= af.Error, this.filters.warning = e <= af.Warning, this.filters.info = e <= af.Info, this.filters.debug = e <= af.Debug, this.filters.trace = e <= af.Trace);
    }
    setLevelContext() {
      const t = this.activeChannel?.outputChannelDescriptor,
        e = t ? this.getLogLevel(t) : void 0;
      this.activeOutputChannelLevelContext.set(e !== void 0 ? _Ae(e) : "");
    }
    async setLevelIsDefaultContext() {
      const t = this.activeChannel?.outputChannelDescriptor,
        e = t ? this.getLogLevel(t) : void 0;
      if (e !== void 0) {
        const n = await this.defaultLogLevelsService.getDefaultLogLevel(t?.extensionId);
        this.activeOutputChannelLevelIsDefaultContext.set(n === e);
      } else this.activeOutputChannelLevelIsDefaultContext.set(!1);
    }
    setActiveChannel(t) {
      this.activeChannel = t;
      const e = t?.outputChannelDescriptor;
      this.activeFileOutputChannelContext.set(!!e && Ube(e)), this.activeLogOutputChannelContext.set(!!e?.log), this.activeOutputChannelLevelSettableContext.set(e !== void 0 && this.canSetLogLevel(e)), this.setLevelIsDefaultContext(), this.setLevelContext(), this.activeChannel ? this.storageService.store(_Qc, this.activeChannel.id, 1, 1) : this.storageService.remove(_Qc, 1);
    }
    dispose() {
      this.isDisposing = !0, super.dispose();
    }
  };
UQs = Ae([F(0, yi), F(1, _n), F(2, zh), F(3, Ni), F(4, gA), F(5, Cp), F(6, bb), F(7, Dr), F(8, Ljn), F(9, Zy), F(10, Vr), F(11, cs)], UQs), aN(), sa(), YT(), Jf(), Gu(), $o(), Vi(), vs(), Wm(), Ve(), p2(), Xi(), NT(), hf(), Cy(), A_(), ug(), Lt(), Gs(), _d(), Rr(), wr();
var dSI = "importedLog.";
Cn(KT, UQs, 1), rHe.registerLanguage({
  id: Wls,
  extensions: [],
  mimetypes: [Ddl]
}), rHe.registerLanguage({
  id: Gls,
  extensions: [],
  mimetypes: [Fxi]
});
var yQc = class extends at {
  constructor(t, e) {
    super(), this.outputService = t, this.editorService = e, this.registerActions();
  }
  registerActions() {
    this.registerSwitchOutputAction(), this.registerAddCompoundLogAction(), this.registerRemoveLogAction(), this.registerShowOutputChannelsAction(), this.registerClearOutputAction(), this.registerToggleAutoScrollAction(), this.registerOpenActiveOutputFileAction(), this.registerOpenActiveOutputFileInAuxWindowAction(), this.registerSaveActiveOutputAsAction(), this.registerShowLogsAction(), this.registerOpenLogFileAction(), this.registerConfigureActiveOutputLogLevelAction(), this.registerLogLevelFilterActions(), this.registerClearFilterActions(), this.registerExportLogsAction(), this.registerImportLogAction();
  }
  registerSwitchOutputAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.output.action.switchBetweenOutputs",
          title: D(8430, null)
        });
      }
      async run(r, s) {
        s && r.get(KT).showChannel(s, !0);
      }
    }));
    const t = new Nt("workbench.output.menu.switchOutput");
    this._register(Gi.appendMenuItem(Nt.ViewTitle, {
      submenu: t,
      title: D(8431, null),
      group: "navigation",
      when: ft.equals("view", DM),
      order: 1,
      isSelection: !0
    }));
    const e = new Map();
    this._register(On(() => Bc(e.values())));
    const n = r => {
      for (const s of r) {
        const o = s.label,
          a = s.user ? "2_user_outputchannels" : s.extensionId ? "0_ext_outputchannels" : "1_core_outputchannels";
        e.set(s.id, Ht(class extends ln {
          constructor() {
            super({
              id: `workbench.action.output.show.${s.id}`,
              title: o,
              toggled: Bdl.isEqualTo(s.id),
              menu: {
                id: t,
                group: a
              }
            });
          }
          async run(l) {
            return l.get(KT).showChannel(s.id, !0);
          }
        }));
      }
    };
    n(this.outputService.getChannelDescriptors());
    const i = Ui.as(cU.OutputChannels);
    this._register(i.onDidRegisterChannel(r => {
      const s = this.outputService.getChannelDescriptor(r);
      s && n([s]);
    })), this._register(i.onDidRemoveChannel(r => {
      e.get(r.id)?.dispose(), e.delete(r.id);
    }));
  }
  registerAddCompoundLogAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.output.addCompoundLog",
          title: xt(8453, "Add Compound Log..."),
          category: xt(8454, "Output"),
          f1: !0,
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "2_add"
          }]
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Pl),
          i = [],
          r = [];
        for (const a of e.getChannelDescriptors()) a.log && !a.user && (a.extensionId ? i.push(a) : r.push(a));
        const s = [];
        for (const a of r.sort((l, c) => l.label.localeCompare(c.label))) s.push(a);
        i.length && r.length && s.push({
          type: "separator",
          label: D(8432, null)
        });
        for (const a of i.sort((l, c) => l.label.localeCompare(c.label))) s.push(a);
        const o = await n.pick(s, {
          placeHolder: D(8433, null),
          canPickMany: !0
        });
        o?.length && e.showChannel(e.registerCompoundLogChannel(o));
      }
    }));
  }
  registerRemoveLogAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.output.remove",
          title: xt(8455, "Remove Output..."),
          category: xt(8456, "Output"),
          f1: !0
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Pl),
          i = t.get($r),
          r = e.getChannelDescriptors().filter(a => a.user);
        if (r.length === 0) {
          i.info(D(8434, null));
          return;
        }
        const s = await n.pick(r, {
          placeHolder: D(8435, null),
          canPickMany: !0
        });
        if (!s?.length) return;
        const o = Ui.as(cU.OutputChannels);
        for (const a of s) o.removeChannel(a.id);
      }
    }));
  }
  registerShowOutputChannelsAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.showOutputChannels",
          title: xt(8457, "Show Output Channels..."),
          category: xt(8458, "Output"),
          f1: !0
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Pl),
          i = [],
          r = [];
        for (const a of e.getChannelDescriptors()) a.extensionId ? i.push(a) : r.push(a);
        const s = [];
        for (const {
          id: a,
          label: l
        } of i) s.push({
          id: a,
          label: l
        });
        i.length && r.length && s.push({
          type: "separator"
        });
        for (const {
          id: a,
          label: l
        } of r) s.push({
          id: a,
          label: l
        });
        const o = await n.pick(s, {
          placeHolder: D(8436, null)
        });
        if (o) return e.showChannel(o.id);
      }
    }));
  }
  registerClearOutputAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.output.action.clearOutput",
          title: xt(8459, "Clear Output"),
          category: Zi.View,
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "navigation",
            order: 2
          }, {
            id: Nt.CommandPalette
          }, {
            id: Nt.EditorContext,
            when: ISf
          }],
          icon: yt.clearAll
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Fx),
          i = e.getActiveChannel();
        i && (i.clear(), n.playSignal(Nb.clear));
      }
    }));
  }
  registerToggleAutoScrollAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.output.action.toggleAutoScroll",
          title: xt(8460, "Toggle Auto Scrolling"),
          tooltip: D(8437, null),
          menu: {
            id: Nt.ViewTitle,
            when: ft.and(ft.equals("view", DM)),
            group: "navigation",
            order: 3
          },
          icon: yt.lock,
          toggled: {
            condition: ASf,
            icon: yt.unlock,
            tooltip: D(8438, null)
          }
        });
      }
      async run(t) {
        const e = t.get(bb).getActiveViewWithId(DM);
        e.scrollLock = !e.scrollLock;
      }
    }));
  }
  registerOpenActiveOutputFileAction() {
    const t = this;
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openActiveLogOutputFile",
          title: xt(8461, "Open Output in Editor"),
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "navigation",
            order: 4,
            isHiddenByDefault: !0
          }],
          icon: yt.goToFile
        });
      }
      async run() {
        t.openActiveOutput();
      }
    }));
  }
  registerOpenActiveOutputFileInAuxWindowAction() {
    const t = this;
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openActiveLogOutputFileInNewWindow",
          title: xt(8462, "Open Output in New Window"),
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "navigation",
            order: 5,
            isHiddenByDefault: !0
          }],
          icon: yt.emptyWindow
        });
      }
      async run() {
        t.openActiveOutput(_Mr);
      }
    }));
  }
  registerSaveActiveOutputAsAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.saveActiveLogOutputAs",
          title: xt(8463, "Save Output As..."),
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "1_export",
            order: 1
          }]
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = e.getActiveChannel();
        if (n) {
          const i = e.getChannelDescriptors().find(r => r.id === n.id);
          i && (await e.saveOutputAs(i));
        }
      }
    }));
  }
  async openActiveOutput(t) {
    const e = this.outputService.getActiveChannel();
    e && (await this.editorService.openEditor({
      resource: e.uri,
      options: {
        pinned: !0
      }
    }, t));
  }
  registerConfigureActiveOutputLogLevelAction() {
    const t = new Nt("workbench.output.menu.logLevel");
    this._register(Gi.appendMenuItem(Nt.ViewTitle, {
      submenu: t,
      title: D(8439, null),
      group: "navigation",
      when: ft.and(ft.equals("view", DM), Ldl),
      icon: yt.gear,
      order: 6
    }));
    let e = 0;
    const n = i => {
      this._register(Ht(class extends ln {
        constructor() {
          super({
            id: `workbench.action.output.activeOutputLogLevel.${i}`,
            title: LDo(i).value,
            toggled: Odl.isEqualTo(_Ae(i)),
            menu: {
              id: t,
              order: e++,
              group: "0_level"
            }
          });
        }
        async run(r) {
          const s = r.get(KT),
            o = s.getActiveChannel();
          if (o) {
            const a = s.getChannelDescriptor(o.id);
            a && s.setLogLevel(a, i);
          }
        }
      }));
    };
    n(af.Trace), n(af.Debug), n(af.Info), n(af.Warning), n(af.Error), n(af.Off), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.output.activeOutputLogLevelDefault",
          title: D(8440, null),
          menu: {
            id: t,
            order: e,
            group: "1_default"
          },
          precondition: Fdl.negate()
        });
      }
      async run(i) {
        const r = i.get(KT),
          s = i.get(gA),
          o = i.get(Ljn),
          a = r.getActiveChannel();
        if (a) {
          const l = r.getChannelDescriptor(a.id);
          if (l && Ube(l)) {
            const c = s.getLogLevel(l.source.resource);
            return await o.setDefaultLogLevel(c, l.extensionId);
          }
        }
      }
    }));
  }
  registerShowLogsAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.showLogs",
          title: xt(8464, "Show Logs..."),
          category: Zi.Developer,
          menu: {
            id: Nt.CommandPalette
          }
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Pl),
          i = [],
          r = [];
        for (const a of e.getChannelDescriptors()) a.log && (a.extensionId ? i.push(a) : r.push(a));
        const s = [];
        for (const {
          id: a,
          label: l
        } of r) s.push({
          id: a,
          label: l
        });
        i.length && r.length && s.push({
          type: "separator",
          label: D(8441, null)
        });
        for (const {
          id: a,
          label: l
        } of i) s.push({
          id: a,
          label: l
        });
        const o = await n.pick(s, {
          placeHolder: D(8442, null)
        });
        if (o) return e.showChannel(o.id);
      }
    }));
  }
  registerOpenLogFileAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openLogFile",
          title: xt(8465, "Open Log..."),
          category: Zi.Developer,
          menu: {
            id: Nt.CommandPalette
          },
          metadata: {
            description: "workbench.action.openLogFile",
            args: [{
              name: "logFile",
              schema: {
                markdownDescription: D(8443, null),
                type: "string"
              }
            }]
          }
        });
      }
      async run(t, e) {
        const n = t.get(KT),
          i = t.get(Pl),
          r = t.get(mr);
        let s;
        const o = e && typeof e == "string" ? e : void 0,
          a = [],
          l = [];
        for (const c of n.getChannelDescriptors()) if (c.log) {
          const u = {
            id: c.id,
            label: c.label
          };
          c.extensionId ? a.push(u) : l.push(u), u.id === o && (s = u);
        }
        if (!s) {
          const c = [...a.sort((u, d) => u.label.localeCompare(d.label))];
          c.length && l.length && (c.push({
            type: "separator"
          }), c.push(...l.sort((u, d) => u.label.localeCompare(d.label)))), s = await i.pick(c, {
            placeHolder: D(8444, null)
          });
        }
        if (s?.id) {
          const c = n.getChannel(s.id);
          c && (await r.openEditor({
            resource: c.uri,
            options: {
              pinned: !0
            }
          }));
        }
      }
    }));
  }
  registerLogLevelFilterActions() {
    let t = 0;
    const e = (n, i) => {
      this._register(Ht(class extends Upt {
        constructor() {
          super({
            id: `workbench.actions.${DM}.toggle.${_Ae(n)}`,
            title: LDo(n).value,
            metadata: {
              description: xt(8466, "Show or hide {0} messages in the output", _Ae(n))
            },
            toggled: i,
            menu: {
              id: ljc,
              group: "2_log_filter",
              when: ft.and(ft.equals("view", DM), Ndl),
              order: t++
            },
            viewId: DM
          });
        }
        async runInView(r, s) {
          this.toggleLogLevelFilter(r.get(KT), n);
        }
        toggleLogLevelFilter(r, s) {
          switch (s) {
            case af.Trace:
              r.filters.trace = !r.filters.trace;
              break;
            case af.Debug:
              r.filters.debug = !r.filters.debug;
              break;
            case af.Info:
              r.filters.info = !r.filters.info;
              break;
            case af.Warning:
              r.filters.warning = !r.filters.warning;
              break;
            case af.Error:
              r.filters.error = !r.filters.error;
              break;
          }
        }
      }));
    };
    e(af.Trace, Udl), e(af.Debug, jdl), e(af.Info, $dl), e(af.Warning, Hdl), e(af.Error, Wdl);
  }
  registerClearFilterActions() {
    this._register(Ht(class extends Upt {
      constructor() {
        super({
          id: `workbench.actions.${DM}.clearFilterText`,
          title: D(8445, null),
          keybinding: {
            when: RSf,
            weight: 200,
            primary: Xe.Escape
          },
          viewId: DM
        });
      }
      async runInView(t, e) {
        e.clearFilterText();
      }
    }));
  }
  registerExportLogsAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.exportLogs",
          title: xt(8467, "Export Logs..."),
          f1: !0,
          category: Zi.Developer,
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "1_export",
            order: 2
          }]
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Pl),
          i = [],
          r = [],
          s = [];
        for (const l of e.getChannelDescriptors()) l.log && (l.extensionId ? i.push(l) : l.user ? s.push(l) : r.push(l));
        const o = [];
        for (const l of r.sort((c, u) => c.label.localeCompare(u.label))) o.push(l);
        i.length && r.length && o.push({
          type: "separator",
          label: D(8446, null)
        });
        for (const l of i.sort((c, u) => c.label.localeCompare(u.label))) o.push(l);
        s.length && (i.length || r.length) && o.push({
          type: "separator",
          label: D(8447, null)
        });
        for (const l of s.sort((c, u) => c.label.localeCompare(u.label))) o.push(l);
        const a = await n.pick(o, {
          placeHolder: D(8448, null),
          canPickMany: !0
        });
        a?.length && (await e.saveOutputAs(...a));
      }
    }));
  }
  registerImportLogAction() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.importLog",
          title: xt(8468, "Import Log..."),
          f1: !0,
          category: Zi.Developer,
          menu: [{
            id: Nt.ViewTitle,
            when: ft.equals("view", DM),
            group: "2_add",
            order: 2
          }]
        });
      }
      async run(t) {
        const e = t.get(KT),
          n = t.get(Zy),
          i = t.get(kr),
          r = await n.showOpenDialog({
            title: D(8449, null),
            canSelectFiles: !0,
            canSelectFolders: !1,
            canSelectMany: !0,
            filters: [{
              name: D(8450, null),
              extensions: ["log"]
            }]
          });
        if (r?.length) {
          const s = Ta(r[0]),
            o = i.getWorkspace().id,
            a = HPe(`${dSI}${Date.now()}`, o);
          Ui.as(cU.OutputChannels).registerChannel({
            id: a,
            label: s,
            log: !0,
            user: !0,
            workspaceId: o,
            source: r.length === 1 ? {
              resource: r[0]
            } : r.map(l => ({
              resource: l,
              name: Ta(l).split(".")[0]
            }))
          }), e.showChannel(a);
        }
      }
    }));
  }
};
yQc = Ae([F(0, KT), F(1, mr)], yQc), Ui.as(gf.Workbench).registerWorkbenchContribution(yQc, 3, {
  disableInGlass: !0
}), Ui.as(_p.Configuration).registerConfiguration({
  id: "output",
  order: 30,
  title: D(8451, null),
  type: "object",
  properties: {
    "output.smartScroll.enabled": {
      type: "boolean",
      description: D(8452, null),
      default: !0,
      scope: 4,
      tags: ["output"]
    }
  }
}), Ga.registerKeybindingRule({
  id: "cursorWordAccessibilityLeft",
  when: ft.and(ui.textInputFocus, y4, _$e, ft.equals(s7.key, DM)),
  primary: dt.CtrlCmd | Xe.LeftArrow,
  weight: 200
}), Ga.registerKeybindingRule({
  id: "cursorWordAccessibilityLeftSelect",
  when: ft.and(ui.textInputFocus, y4, _$e, ft.equals(s7.key, DM)),
  primary: dt.CtrlCmd | dt.Shift | Xe.LeftArrow,
  weight: 200
}), Ga.registerKeybindingRule({
  id: "cursorWordAccessibilityRight",
  when: ft.and(ui.textInputFocus, y4, _$e, ft.equals(s7.key, DM)),
  primary: dt.CtrlCmd | Xe.RightArrow,
  weight: 200
}), Ga.registerKeybindingRule({
  id: "cursorWordAccessibilityRightSelect",
  when: ft.and(ui.textInputFocus, y4, _$e, ft.equals(s7.key, DM)),
  primary: dt.CtrlCmd | dt.Shift | Xe.RightArrow,
  weight: 200
}), E(), u8t(), Yi(), Sn(), dO(), US(), Un(), To(), UC(), E(), Ve(), qt(), Lt(), Xi(), wr(), hb(), Rr();