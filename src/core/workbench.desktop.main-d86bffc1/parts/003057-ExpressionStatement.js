WRa = re([C(0, qM), C(1, l0), C(2, aSe), C(3, Tn), C(4, Oc), C(5, mh), C(6, qk), C(7, wt), C(8, Mc), C(9, Wn), C(10, Ko)], WRa);
var Kxr = yn.as(Mu.Workbench);
Kxr.registerWorkbenchContribution(WRa, 3, {
  disableInGlass: !0
}), Kxr.registerWorkbenchContribution(gRa, 4), Kxr.registerWorkbenchContribution(ywa, 3, {
  disableInGlass: !0
}), Kxr.registerWorkbenchContribution(pRa, 3, {
  disableInGlass: !0
}), I(), ut(), Hr(), jT(), pr(), ni(), Mn(), I(), Ct(), hi(), Qt(), we(), nt(), Vn(), pr(), OA(), I(), gn(), Gl(), di(), OA(), we(), Ih(), nHe(), hi();
var TQn = class extends Ee {
  constructor(e, t, n) {
    super(), this.contextService = e, this.modelService = t, this.languageFeaturesService = n, this.worker = this._register(new on()), this.linkProviderRegistration = this._register(new on()), this.disposeWorkerScheduler = this._register(new sc(() => this.disposeWorker(), TQn.DISPOSE_WORKER_TIME)), this.registerListeners(), this.updateLinkProviderWorker();
  }
  registerListeners() {
    this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.updateLinkProviderWorker()));
  }
  updateLinkProviderWorker() {
    this.contextService.getWorkspace().folders.length > 0 ? this.linkProviderRegistration.value || (this.linkProviderRegistration.value = this.languageFeaturesService.linkProvider.register([{
      language: utr,
      scheme: "*"
    }, {
      language: dtr,
      scheme: "*"
    }], {
      provideLinks: async t => {
        const n = await this.provideLinks(t.uri);
        return n && {
          links: n
        };
      }
    })) : this.linkProviderRegistration.clear(), this.disposeWorker(), this.disposeWorkerScheduler.cancel();
  }
  getOrCreateWorker() {
    return this.disposeWorkerScheduler.schedule(), this.worker.value || (this.worker.value = new GRa(this.contextService, this.modelService)), this.worker.value;
  }
  async provideLinks(e) {
    return this.getOrCreateWorker().provideLinks(e);
  }
  disposeWorker() {
    this.worker.clear();
  }
};
TQn.DISPOSE_WORKER_TIME = 180 * 1e3, TQn = re([C(0, ei), C(1, yc), C(2, sl)], TQn);
var GRa = class extends Ee {
  constructor(e, t) {
    super(), this.contextService = e, this._workerClient = this._register(TEt($d.asBrowserUri("vs/workbench/contrib/output/common/outputLinkComputerMain.js"), "OutputLinkDetectionWorker")), this._workerTextModelSyncClient = this._register(Pga.create(this._workerClient, t)), this._initializeBarrier = this._ensureWorkspaceFolders();
  }
  async _ensureWorkspaceFolders() {
    await this._workerClient.proxy.$setWorkspaceFolders(this.contextService.getWorkspace().folders.map(e => e.uri.toString()));
  }
  async provideLinks(e) {
    return await this._initializeBarrier, this._workerTextModelSyncClient.ensureSyncedResources([e]), this._workerClient.proxy.$computeLinks(e.toString());
  }
};
GRa = re([C(0, ei), C(1, yc)], GRa), jl(), Xn(), Nd(), I(), nt(), Ui(), TD(), Ct(), gn(), Wi(), Gl(), we(), Ir(), hR(), ya(), rr(), Fo(), Xn(), Lr(), OA(), ii(), Av(), br();
var AFm = /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3})\s(\[(info|trace|debug|error|warning)\])\s(\[(.*?)\])?/;
function RFm(e, t) {
  const n = e.getLineContent(t),
    i = AFm.exec(n);
  if (i) {
    const r = new Date(i[1]).getTime(),
      s = new _t(t, 1, t, i[1].length),
      o = GTk(i[3]),
      a = new _t(t, s.endColumn + 1, t, s.endColumn + 1 + i[2].length),
      c = i[5],
      l = t;
    let u = t;
    const h = e.getLineCount();
    for (; u < h;) {
      const g = e.getLineContent(u + 1),
        f = u + 1 === h && g === "";
      if (AFm.test(g) || f) break;
      u++;
    }
    return {
      range: new _t(l, 1, u, e.getLineMaxColumn(u)),
      timestamp: r,
      timestampRange: s,
      logLevel: o,
      logLevelRange: a,
      category: c
    };
  }
  return null;
}
function* MFm(e, t) {
  for (let n = 1; n <= e.getLineCount(); n++) {
    const i = RFm(e, n);
    i && (yield t(i), n = i.range.endLineNumber);
  }
}
function DFm(e, t) {
  return {
    ...e,
    range: new _t(t, e.range.startColumn, t + e.range.endLineNumber - e.range.startLineNumber, e.range.endColumn),
    timestampRange: new _t(t, e.timestampRange.startColumn, t, e.timestampRange.endColumn),
    logLevelRange: new _t(t, e.logLevelRange.startColumn, t, e.logLevelRange.endColumn)
  };
}
function GTk(e) {
  switch (e.toLowerCase()) {
    case "trace":
      return Nh.Trace;
    case "debug":
      return Nh.Debug;
    case "info":
      return Nh.Info;
    case "warning":
      return Nh.Warning;
    case "error":
      return Nh.Error;
    default:
      throw new Error(`Unknown log level: ${e}`);
  }
}
var Yxr = class extends Ee {
  constructor({
    name: e,
    resource: t
  }, n, i, r) {
    super(), this.fileService = n, this.instantiationService = i, this.logService = r, this._onDidAppend = this._register(new be()), this.onDidAppend = this._onDidAppend.event, this._onDidReset = this._register(new be()), this.onDidReset = this._onDidReset.event, this.watching = !1, this.etag = "", this.logEntries = [], this.startOffset = 0, this.endOffset = 0, this.name = e ?? "", this.resource = t, this.syncDelayer = new qO(500), this._register(en(() => this.unwatch()));
  }
  reset(e) {
    this.endOffset = this.startOffset = e ?? this.startOffset, this.logEntries = [];
  }
  resetToEnd() {
    this.startOffset = this.endOffset, this.logEntries = [];
  }
  watch() {
    this.watching || (this.logService.trace("Started polling", this.resource.toString()), this.poll(), this.watching = !0);
  }
  unwatch() {
    this.watching && (this.syncDelayer.cancel(), this.watching = !1, this.logService.trace("Stopped polling", this.resource.toString()));
  }
  poll() {
    const e = () => this.doWatch().then(() => this.poll());
    this.syncDelayer.trigger(e).catch(t => {
      if (!Ia(t)) throw t;
    });
  }
  async doWatch() {
    try {
      if (!this.fileService.hasProvider(this.resource)) return;
      const e = await this.fileService.stat(this.resource);
      e.etag !== this.etag && (this.etag = e.etag, R0(e.size) && this.endOffset > e.size ? (this.reset(0), this._onDidReset.fire()) : this._onDidAppend.fire());
    } catch (e) {
      if (ZO(e) !== 1) throw e;
    }
  }
  getLogEntries() {
    return this.logEntries;
  }
  async getContent(e) {
    try {
      if (!this.fileService.hasProvider(this.resource)) return {
        name: this.name,
        content: "",
        consume: () => {}
      };
      const t = await this.fileService.readFile(this.resource, {
          position: this.endOffset
        }),
        n = t.value.toString(),
        i = e ? [] : this.parseLogEntries(n, this.logEntries[this.logEntries.length - 1]);
      let r = !1;
      return {
        name: this.name,
        content: n,
        consume: () => {
          r || (r = !0, this.endOffset += t.value.byteLength, this.etag = t.etag, this.logEntries.push(...i));
        }
      };
    } catch (t) {
      if (ZO(t) !== 1) throw t;
      return {
        name: this.name,
        content: "",
        consume: () => {}
      };
    }
  }
  parseLogEntries(e, t) {
    const n = this.instantiationService.createInstance(wD, e, n9n, wD.DEFAULT_CREATION_OPTIONS, null, !1, !1);
    try {
      if (!RFm(n, 1)) return [];
      const i = [];
      let r = t ? t.range.endLineNumber + 1 : 1;
      for (const s of MFm(n, o => DFm(o, r))) i.push(s), r = s.range.endLineNumber + 1;
      return i;
    } finally {
      n.dispose();
    }
  }
};
Yxr = re([C(1, Mi), C(2, wt), C(3, Gn)], Yxr);
var jRa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instantiationService = t, this.fileService = n, this.logService = i, this._onDidAppend = this._register(new be()), this.onDidAppend = this._onDidAppend.event, this.onDidReset = It.None, this.logEntries = [], this.fileContentProviderItems = [], this.watching = !1;
    for (const r of e) this.fileContentProviderItems.push(this.createFileContentProvider(r));
    this._register(en(() => {
      for (const [, r] of this.fileContentProviderItems) r.dispose();
    }));
  }
  createFileContentProvider(e) {
    const t = new We(),
      n = t.add(new Yxr(e, this.fileService, this.instantiationService, this.logService));
    return t.add(n.onDidAppend(() => this._onDidAppend.fire())), [n, t];
  }
  watch() {
    if (!this.watching) {
      this.watching = !0;
      for (const [e] of this.fileContentProviderItems) e.watch();
    }
  }
  unwatch() {
    if (this.watching) {
      this.watching = !1;
      for (const [e] of this.fileContentProviderItems) e.unwatch();
    }
  }
  updateFiles(e) {
    const t = this.watching;
    t && this.unwatch();
    const n = jes(this.fileContentProviderItems.map(([i]) => i), e, (i, r) => Sl.compare(i.resource, r.resource));
    for (const {
      start: i,
      deleteCount: r,
      toInsert: s
    } of n) {
      const o = s.map(c => this.createFileContentProvider(c)),
        a = this.fileContentProviderItems.splice(i, r, ...o);
      for (const [, c] of a) c.dispose();
    }
    t && this.watch();
  }
  reset() {
    for (const [e] of this.fileContentProviderItems) e.reset();
    this.logEntries = [];
  }
  resetToEnd() {
    for (const [e] of this.fileContentProviderItems) e.resetToEnd();
    this.logEntries = [];
  }
  getLogEntries() {
    return this.logEntries;
  }
  async getContent() {
    const e = await Promise.all(this.fileContentProviderItems.map(([r]) => r.getContent(!0))),
      {
        content: t,
        logEntries: n
      } = this.combineLogEntries(e, this.logEntries[this.logEntries.length - 1]);
    let i = !1;
    return {
      content: t,
      consume: () => {
        i || (i = !0, e.forEach(({
          consume: r
        }) => r()), this.logEntries.push(...n));
      }
    };
  }
  combineLogEntries(e, t) {
    if (e = e.filter(c => !!c.content), e.length === 0) return {
      logEntries: [],
      content: ""
    };
    const n = [],
      i = [],
      r = (c, l, u) => {
        const h = c.getValueInRange(l.range),
          p = u ? `${h.substring(0, l.logLevelRange.endColumn)} [${u}]${h.substring(l.logLevelRange.endColumn)}` : h;
        return [{
          ...l,
          category: u,
          range: new _t(l.range.startLineNumber, l.logLevelRange.startColumn, l.range.endLineNumber, u ? l.range.endColumn + u.length + 3 : l.range.endColumn)
        }, p];
      };
    for (const {
      content: c,
      name: l
    } of e) {
      const u = this.instantiationService.createInstance(wD, c, n9n, wD.DEFAULT_CREATION_OPTIONS, null, !1, !1);
      try {
        const h = MFm(u, g => r(u, g, l));
        let p = h.next();
        if (p.done) continue;
        if (n.length === 0) {
          for (; !p.done;) n.push(p.value[0]), i.push(p.value[1]), p = h.next();
          continue;
        }
        for (; !p.done;) {
          const [g, f] = p.value,
            v = [g],
            b = [f];
          let y;
          if (g.timestamp >= n[n.length - 1].timestamp) for (y = n.length, p = h.next(); !p.done;) v.push(p.value[0]), b.push(p.value[1]), p = h.next();else {
            if (g.timestamp <= n[0].timestamp) y = 0;else {
              const w = V5e(n, g, (E, x) => E.timestamp - x.timestamp);
              y = w < 0 ? ~w : w;
            }
            for (p = h.next(); !p.done && p.value[0].timestamp <= n[y].timestamp; p = h.next()) v.push(p.value[0]), b.push(p.value[1]);
          }
          i.splice(y, 0, ...b), n.splice(y, 0, ...v);
        }
      } finally {
        u.dispose();
      }
    }
    let s = "";
    const o = [];
    let a = t ? t.range.endLineNumber + 1 : 1;
    for (let c = 0; c < n.length; c++) {
      s += i[c] + `
`;
      const l = DFm(n[c], a);
      o.push(l), a = l.range.endLineNumber + 1;
    }
    return {
      logEntries: o,
      content: s
    };
  }
};
jRa = re([C(1, wt), C(2, Mi), C(3, Gn)], jRa);
var Xxr = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.modelUri = e, this.language = t, this.outputContentProvider = n, this.modelService = i, this.editorWorkerService = r, this._onDispose = this._register(new be()), this.onDispose = this._onDispose.event, this.loadModelPromise = null, this.modelDisposable = this._register(new on()), this.model = null, this.modelUpdateInProgress = !1, this.modelUpdateCancellationSource = this._register(new on()), this.appendThrottler = this._register(new qO(300));
  }
  async loadModel() {
    return this.loadModelPromise = Lm.withAsyncBody(async (e, t) => {
      try {
        this.modelDisposable.value = new We(), this.model = this.modelService.createModel("", this.language, this.modelUri);
        const {
          content: n,
          consume: i
        } = await this.outputContentProvider.getContent();
        i(), this.doAppendContent(this.model, n), this.modelDisposable.value.add(this.outputContentProvider.onDidReset(() => this.onDidContentChange(!0, !0))), this.modelDisposable.value.add(this.outputContentProvider.onDidAppend(() => this.onDidContentChange(!1, !1))), this.outputContentProvider.watch(), this.modelDisposable.value.add(en(() => this.outputContentProvider.unwatch())), this.modelDisposable.value.add(this.model.onWillDispose(() => {
          this.outputContentProvider.reset(), this.modelDisposable.value = void 0, this.cancelModelUpdate(), this.model = null;
        })), e(this.model);
      } catch (n) {
        t(n);
      }
    }), this.loadModelPromise;
  }
  getLogEntries() {
    return this.outputContentProvider.getLogEntries();
  }
  onDidContentChange(e, t) {
    e && !this.modelUpdateInProgress && this.doUpdate(RZ.Clear, !0), this.doUpdate(RZ.Append, t);
  }
  doUpdate(e, t) {
    if ((e === RZ.Clear || e === RZ.Replace) && this.cancelModelUpdate(), !this.model) return;
    this.modelUpdateInProgress = !0, this.modelUpdateCancellationSource.value || (this.modelUpdateCancellationSource.value = new So());
    const n = this.modelUpdateCancellationSource.value.token;
    if (e === RZ.Clear) this.clearContent(this.model);else if (e === RZ.Replace) {
      const i = this.replaceContent(this.model, n).finally(() => {
        this.replacePromise === i && (this.replacePromise = void 0);
      });
      this.replacePromise = i;
    } else this.appendContent(this.model, t, n);
  }
  clearContent(e) {
    e.applyEdits([Iv.delete(e.getFullModelRange())]), this.modelUpdateInProgress = !1;
  }
  appendContent(e, t, n) {
    this.appendThrottler.trigger(async () => {
      if (n.isCancellationRequested) return;
      if (this.replacePromise) {
        try {
          await this.replacePromise;
        } catch {}
        if (n.isCancellationRequested) return;
      }
      const {
        content: i,
        consume: r
      } = await this.outputContentProvider.getContent();
      n.isCancellationRequested || (r(), this.doAppendContent(e, i), this.modelUpdateInProgress = !1);
    }, t ? 0 : void 0).catch(i => {
      if (!Ia(i)) throw i;
    });
  }
  doAppendContent(e, t) {
    const n = e.getLineCount(),
      i = e.getLineMaxColumn(n);
    e.applyEdits([Iv.insert(new Yn(n, i), t)]);
  }
  async replaceContent(e, t) {
    const {
      content: n,
      consume: i
    } = await this.outputContentProvider.getContent();
    if (t.isCancellationRequested) return;
    const r = await this.getReplaceEdits(e, n.toString());
    t.isCancellationRequested || (i(), r.length && e.applyEdits(r), this.modelUpdateInProgress = !1);
  }
  async getReplaceEdits(e, t) {
    if (!t) return [Iv.delete(e.getFullModelRange())];
    if (t !== e.getValue()) {
      const n = await this.editorWorkerService.computeMoreMinimalEdits(e.uri, [{
        text: t.toString(),
        range: e.getFullModelRange()
      }]);
      if (n?.length) return n.map(i => Iv.replace(_t.lift(i.range), i.text));
    }
    return [];
  }
  cancelModelUpdate() {
    this.modelUpdateCancellationSource.value?.cancel(), this.modelUpdateCancellationSource.value = void 0, this.appendThrottler.cancel(), this.replacePromise = void 0, this.modelUpdateInProgress = !1;
  }
  isVisible() {
    return !!this.model;
  }
  dispose() {
    this._onDispose.fire(), super.dispose();
  }
  append(e) {
    throw new Error("Not supported");
  }
  replace(e) {
    throw new Error("Not supported");
  }
};
Xxr = re([C(3, yc), C(4, ZC)], Xxr);
var Zxr = class extends Xxr {
  constructor(e, t, n, i, r, s, o, a) {
    const c = new Yxr(n, i, s, o);
    super(e, t, c, r, a), this.source = n, this.fileOutput = this._register(c);
  }
  clear() {
    this.update(RZ.Clear, void 0, !0);
  }
  update(e, t, n) {
    (this.loadModelPromise ? this.loadModelPromise : Promise.resolve()).then(() => {
      (e === RZ.Clear || e === RZ.Replace) && (R0(t) ? this.fileOutput.reset(t) : this.fileOutput.resetToEnd()), this.doUpdate(e, n);
    });
  }
  updateChannelSources(e) {
    throw new Error("Not supported");
  }
};
Zxr = re([C(3, Mi), C(4, yc), C(5, wt), C(6, Gn), C(7, ZC)], Zxr);
var VRa = class extends Xxr {
  constructor(e, t, n, i, r, s, o, a) {
    const c = new jRa(n, a, i, s);
    super(e, t, c, r, o), this.source = n, this.multifileOutput = this._register(c);
  }
  updateChannelSources(e) {
    this.multifileOutput.unwatch(), this.multifileOutput.updateFiles(e), this.multifileOutput.reset(), this.doUpdate(RZ.Replace, !0), this.isVisible() && this.multifileOutput.watch();
  }
  clear() {
    (this.loadModelPromise ? this.loadModelPromise : Promise.resolve()).then(() => {
      this.multifileOutput.resetToEnd(), this.doUpdate(RZ.Clear, !0);
    });
  }
  update(e, t, n) {
    throw new Error("Not supported");
  }
};
VRa = re([C(3, Mi), C(4, yc), C(5, Gn), C(6, ZC), C(7, wt)], VRa);
var qRa = class extends Zxr {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(t, n, {
      resource: i,
      name: ""
    }, r, s, a, c, l), this.logger = o.createLogger(i, {
      logLevel: "always",
      donotRotate: !0,
      donotUseFormatters: !0,
      hidden: !0
    }), this._offset = 0;
  }
  append(e) {
    this.write(e), this.update(RZ.Append, void 0, this.isVisible());
  }
  replace(e) {
    const t = this._offset;
    this.write(e), this.update(RZ.Replace, t, !0);
  }
  write(e) {
    this._offset += Ai.fromString(e).byteLength, this.logger.info(e), this.isVisible() && this.logger.flush();
  }
};
qRa = re([C(4, Mi), C(5, yc), C(6, c1), C(7, wt), C(8, Gn), C(9, ZC)], qRa);
var zRa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.instantiationService = s, this.fileService = o, this._onDispose = this._register(new be()), this.onDispose = this._onDispose.event, this.outputChannelModel = this.createOutputChannelModel(e, t, n, i, r);
    const a = Zr(i, `${e.replace(/[\\/:\*\?"<>\|]/g, "")}.log`);
    this.source = {
      resource: a
    };
  }
  async createOutputChannelModel(e, t, n, i, r) {
    if (await r, this._store.isDisposed) return new Promise(() => {});
    const s = Zr(i, `${e.replace(/[\\/:\*\?"<>\|]/g, "")}.log`);
    if (await this.fileService.createFile(s), this._store.isDisposed) return new Promise(() => {});
    const o = this._register(this.instantiationService.createInstance(qRa, e, t, n, s));
    return this._register(o.onDispose(() => this._onDispose.fire())), o;
  }
  getLogEntries() {
    return [];
  }
  append(e) {
    this.outputChannelModel.then(t => t.append(e));
  }
  update(e, t, n) {
    this.outputChannelModel.then(i => i.update(e, t, n));
  }
  loadModel() {
    return this.outputChannelModel.then(e => e.loadModel());
  }
  clear() {
    this.outputChannelModel.then(e => e.clear());
  }
  replace(e) {
    this.outputChannelModel.then(t => t.replace(e));
  }
  updateChannelSources(e) {
    this.outputChannelModel.then(t => t.updateChannelSources(e));
  }
};
zRa = re([C(5, wt), C(6, Mi)], zRa), Op(), El(), dn(), jc(), Wi(), ut(), Ui(), Fo(), _4(), C6(), jr();
var KRa = "output.activechannel",
  YRa = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.outputChannelDescriptor = e, this.outputLocation = t, this.outputDirPromise = n, this.languageService = i, this.instantiationService = r, this.scrollLock = !1, this.id = e.id, this.label = e.label, this.uri = Ae.from({
        scheme: ft.outputChannel,
        path: this.id
      }), this.model = this._register(this.createOutputChannelModel(this.uri, e));
    }
    createOutputChannelModel(e, t) {
      const n = t.languageId ? this.languageService.createById(t.languageId) : this.languageService.createByMimeType(t.log ? n9n : lIo);
      return xNe(t) ? this.instantiationService.createInstance(VRa, e, n, [...t.source]) : INe(t) ? this.instantiationService.createInstance(Zxr, e, n, t.source) : this.instantiationService.createInstance(zRa, this.id, e, n, this.outputLocation, this.outputDirPromise);
    }
    getLogEntries() {
      return this.model.getLogEntries();
    }
    append(e) {
      this.model.append(e);
    }
    update(e, t) {
      this.model.update(e, t, !0);
    }
    clear() {
      this.model.clear();
    }
    replace(e) {
      this.model.replace(e);
    }
  };
YRa = re([C(3, gc), C(4, wt)], YRa);
var jTk = class extends Ee {
    constructor(e, t) {
      super(), this.contextKeyService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._filterText = "", this._trace = vIo.bindTo(this.contextKeyService), this._debug = _Io.bindTo(this.contextKeyService), this._info = bIo.bindTo(this.contextKeyService), this._warning = yIo.bindTo(this.contextKeyService), this._error = SIo.bindTo(this.contextKeyService), this._categories = wIo.bindTo(this.contextKeyService), this._trace.set(e.trace), this._debug.set(e.debug), this._info.set(e.info), this._warning.set(e.warning), this._error.set(e.error), this._categories.set(e.sources), this.filterHistory = e.filterHistory;
    }
    get text() {
      return this._filterText;
    }
    set text(e) {
      this._filterText !== e && (this._filterText = e, this._onDidChange.fire());
    }
    get trace() {
      return !!this._trace.get();
    }
    set trace(e) {
      this._trace.get() !== e && (this._trace.set(e), this._onDidChange.fire());
    }
    get debug() {
      return !!this._debug.get();
    }
    set debug(e) {
      this._debug.get() !== e && (this._debug.set(e), this._onDidChange.fire());
    }
    get info() {
      return !!this._info.get();
    }
    set info(e) {
      this._info.get() !== e && (this._info.set(e), this._onDidChange.fire());
    }
    get warning() {
      return !!this._warning.get();
    }
    set warning(e) {
      this._warning.get() !== e && (this._warning.set(e), this._onDidChange.fire());
    }
    get error() {
      return !!this._error.get();
    }
    set error(e) {
      this._error.get() !== e && (this._error.set(e), this._onDidChange.fire());
    }
    get categories() {
      return this._categories.get() || ",";
    }
    set categories(e) {
      this._categories.set(e), this._onDidChange.fire();
    }
    toggleCategory(e) {
      const t = this.categories;
      this.hasCategory(e) ? this.categories = t.replace(`,${e},`, ",") : this.categories = `${t}${e},`;
    }
    hasCategory(e) {
      return e === "," ? !1 : this.categories.includes(`,${e},`);
    }
  },
  XRa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.storageService = e, this.instantiationService = t, this.textModelService = n, this.logService = i, this.loggerService = r, this.lifecycleService = s, this.viewsService = o, this.defaultLogLevelsService = c, this.fileDialogService = l, this.fileService = u, this.channels = this._register(new fo()), this.channelDisposeListeners = this._register(new fo()), this.isDisposing = !1, this._onActiveOutputChannel = this._register(new be()), this.onActiveOutputChannel = this._onActiveOutputChannel.event, this.outputFolderCreationPromise = null, this.activeChannelIdInStorage = this.storageService.get(KRa, 1, ""), this.activeOutputChannelContext = fIo.bindTo(a), this.activeOutputChannelContext.set(this.activeChannelIdInStorage), this._register(this.onActiveOutputChannel(f => this.activeOutputChannelContext.set(f))), this.activeFileOutputChannelContext = BEh.bindTo(a), this.activeLogOutputChannelContext = dIo.bindTo(a), this.activeOutputChannelLevelSettableContext = hIo.bindTo(a), this.activeOutputChannelLevelContext = pIo.bindTo(a), this.activeOutputChannelLevelIsDefaultContext = mIo.bindTo(a), this.outputLocation = Zr(h.windowLogsPath, `output_${hHc(new Date()).replace(/-|:|\.\d+Z$/g, "")}`), this._register(n.registerTextModelContentProvider(ft.outputChannel, this)), this._register(t.createInstance(TQn));
      const p = yn.as(o9.OutputChannels),
        g = this.activeChannelIdInStorage && p.getChannel(this.activeChannelIdInStorage) ? this.activeChannelIdInStorage : p.getChannels()[0]?.id;
      g ? this.onDidRegisterChannel(g) : this.setActiveChannel(void 0), this._register(p.onDidRegisterChannel(f => {
        (!this.activeChannel || this.activeChannelIdInStorage === f) && this.onDidRegisterChannel(f);
      })), this._register(p.onDidUpdateChannelSources(f => this.onDidUpdateChannelSources(f))), this._register(p.onDidRemoveChannel(f => this.onDidRemoveChannel(f))), this._register(It.filter(this.viewsService.onDidChangeViewVisibility, f => f.id === LC && f.visible)(() => {
        this.activeChannel && this.viewsService.getActiveViewWithId(LC)?.showChannel(this.activeChannel, !0);
      })), this._register(this.loggerService.onDidChangeLogLevel(() => {
        this.resetLogLevelFilters(), this.setLevelContext(), this.setLevelIsDefaultContext();
      })), this._register(this.defaultLogLevelsService.onDidChangeDefaultLogLevels(() => {
        this.setLevelIsDefaultContext();
      })), this._register(this.lifecycleService.onDidShutdown(() => {
        this.isDisposing = !0, this.dispose();
      })), this.filters = this._register(new jTk({
        filterHistory: [],
        trace: !0,
        debug: !0,
        info: !0,
        warning: !0,
        error: !0,
        sources: ""
      }, a));
    }
    provideTextContent(e) {
      const t = this.getChannel(e.path);
      return t ? t.model.loadModel() : null;
    }
    setActiveOutputChannelById(e) {
      const t = this.getChannel(e);
      return this.activeChannel?.id !== t?.id && (this.setActiveChannel(t), this._onActiveOutputChannel.fire(e)), t;
    }
    async showChannel(e, t) {
      const n = this.setActiveOutputChannelById(e),
        i = await this.viewsService.openView(LC, !t);
      i && n && i.showChannel(n, !!t);
    }
    getChannel(e) {
      const t = this.channels.get(e);
      if (t) return t;
      if (this.isDisposing || !yn.as(o9.OutputChannels).getChannel(e)) return;
      const n = this.createChannel(e);
      return this.channels.set(e, n), n;
    }
    getChannelDescriptor(e) {
      return yn.as(o9.OutputChannels).getChannel(e);
    }
    getChannelDescriptors() {
      return yn.as(o9.OutputChannels).getChannels();
    }
    getActiveChannel() {
      return this.activeChannel;
    }
    canSetLogLevel(e) {
      return e.log && e.id !== wzt;
    }
    getLogLevel(e) {
      if (!e.log) return;
      const t = INe(e) ? [e.source] : xNe(e) ? e.source : [];
      if (t.length === 0) return;
      const n = this.loggerService.getLogLevel();
      return t.reduce((i, r) => Math.min(i, this.loggerService.getLogLevel(r.resource) ?? n), Nh.Error);
    }
    setLogLevel(e, t) {
      if (!e.log) return;
      const n = INe(e) ? [e.source] : xNe(e) ? e.source : [];
      if (n.length !== 0) for (const i of n) this.loggerService.setLogLevel(i.resource, t);
    }
    registerCompoundLogChannel(e) {
      const t = yn.as(o9.OutputChannels);
      e.sort((s, o) => s.label.localeCompare(o.label));
      const n = new Set(e.map(s => s.workspaceId).filter(s => !!s)),
        i = n.size === 1 ? n.values().next().value : void 0,
        r = Jbe(e.map(s => s.id.toLowerCase()).join("-"), i);
      return t.getChannel(r) || t.registerChannel({
        id: r,
        label: e.map(s => s.label).join(", "),
        log: e.some(s => s.log),
        user: !0,
        workspaceId: i,
        source: e.map(s => {
          if (INe(s)) return [{
            resource: s.source.resource,
            name: s.source.name ?? s.label
          }];
          if (xNe(s)) return s.source;
          const o = this.getChannel(s.id);
          return o ? o.model.source : [];
        }).flat()
      }), r;
    }
    async saveOutputAs(...e) {
      let t;
      if (e.length > 1) {
        const n = this.registerCompoundLogChannel(e);
        t = this.getChannel(n);
      } else t = this.getChannel(e[0].id);
      if (t) try {
        const n = e.length > 1 ? "output" : e[0].label,
          i = await this.fileDialogService.showSaveDialog({
            title: k(8473, null),
            availableFileSystems: [ft.file],
            defaultUri: Zr(await this.fileDialogService.defaultFilePath(), `${n}.log`),
            filters: [{
              name: n,
              extensions: ["log"]
            }]
          });
        if (!i) return;
        const r = await this.textModelService.createModelReference(t.uri);
        try {
          await this.fileService.writeFile(i, Ai.fromString(r.object.textEditorModel.getValue()));
        } finally {
          r.dispose();
        }
        return;
      } finally {
        e.length > 1 && yn.as(o9.OutputChannels).removeChannel(t.id);
      }
    }
    onDidRegisterChannel(e) {
      const t = this.getChannel(e);
      t && (!this.activeChannel || this.activeChannelIdInStorage === e) && (this.setActiveChannel(t), this._onActiveOutputChannel.fire(e), this.revealRegisteredChannelInOutputView(t));
    }
    revealRegisteredChannelInOutputView(e) {
      this.viewsService.getActiveViewWithId(LC)?.showChannel(e, !0);
    }
    onDidUpdateChannelSources(e) {
      const t = this.channels.get(e.id);
      t && t.model.updateChannelSources(e.source);
    }
    onDidRemoveChannel(e) {
      if (this.activeChannel?.id === e.id) {
        const t = this.getChannelDescriptors();
        t[0] && this.showChannel(t[0].id, !0);
      }
      this.channels.deleteAndDispose(e.id), this.channelDisposeListeners.deleteAndDispose(e.id);
    }
    createChannel(e) {
      const t = this.instantiateChannel(e);
      return this.channelDisposeListeners.set(e, It.once(t.model.onDispose)(() => {
        if (!this.isDisposing) {
          if (this.activeChannel?.id === e) {
            const n = this.getChannelDescriptors(),
              i = n.length ? this.getChannel(n[0].id) : void 0;
            i && this.viewsService.isViewVisible(LC) ? this.showChannel(i.id) : this.setActiveChannel(void 0);
          }
          yn.as(o9.OutputChannels).removeChannel(e);
        }
      })), t;
    }
    instantiateChannel(e) {
      const t = yn.as(o9.OutputChannels).getChannel(e);
      if (!t) throw this.logService.error(`Channel '${e}' is not registered yet`), new Error(`Channel '${e}' is not registered yet`);
      return this.outputFolderCreationPromise || (this.outputFolderCreationPromise = this.fileService.createFolder(this.outputLocation).then(() => {})), this.instantiationService.createInstance(YRa, t, this.outputLocation, this.outputFolderCreationPromise);
    }
    resetLogLevelFilters() {
      const e = this.activeChannel?.outputChannelDescriptor,
        t = e ? this.getLogLevel(e) : void 0;
      t !== void 0 && (this.filters.error = t <= Nh.Error, this.filters.warning = t <= Nh.Warning, this.filters.info = t <= Nh.Info, this.filters.debug = t <= Nh.Debug, this.filters.trace = t <= Nh.Trace);
    }
    setLevelContext() {
      const e = this.activeChannel?.outputChannelDescriptor,
        t = e ? this.getLogLevel(e) : void 0;
      this.activeOutputChannelLevelContext.set(t !== void 0 ? Qfe(t) : "");
    }
    async setLevelIsDefaultContext() {
      const e = this.activeChannel?.outputChannelDescriptor,
        t = e ? this.getLogLevel(e) : void 0;
      if (t !== void 0) {
        const n = await this.defaultLogLevelsService.getDefaultLogLevel(e?.extensionId);
        this.activeOutputChannelLevelIsDefaultContext.set(n === t);
      } else this.activeOutputChannelLevelIsDefaultContext.set(!1);
    }
    setActiveChannel(e) {
      this.activeChannel = e;
      const t = e?.outputChannelDescriptor;
      this.activeFileOutputChannelContext.set(!!t && INe(t)), this.activeLogOutputChannelContext.set(!!t?.log), this.activeOutputChannelLevelSettableContext.set(t !== void 0 && this.canSetLogLevel(t)), this.setLevelIsDefaultContext(), this.setLevelContext(), this.activeChannel ? this.storageService.store(KRa, this.activeChannel.id, 1, 1) : this.storageService.remove(KRa, 1);
    }
    dispose() {
      this.isDisposing = !0, super.dispose();
    }
  };
XRa = re([C(0, _n), C(1, wt), C(2, wc), C(3, Gn), C(4, c1), C(5, Ed), C(6, Oc), C(7, Tn), C(8, jXn), C(9, Uf), C(10, Mi), C(11, nr)], XRa), OA(), ms(), Op(), _h(), tc(), $i(), dn(), Si(), Uu(), we(), QT(), Xn(), ob(), wd(), Hp(), sf(), Id(), ut(), tr(), jc(), Ui(), di();
var VTk = "importedLog.";
un(Vk, XRa, 1), bMe.registerLanguage({
  id: utr,
  extensions: [],
  mimetypes: [lIo]
}), bMe.registerLanguage({
  id: dtr,
  extensions: [],
  mimetypes: [n9n]
});