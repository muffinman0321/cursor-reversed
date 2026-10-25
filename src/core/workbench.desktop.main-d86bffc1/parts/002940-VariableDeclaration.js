var bwa = class {
  constructor(e, t, n, i, r, s) {
    this._commandService = e, this._notebookKernelService = t, this._notebookKernelHistoryService = n, this._workspaceTrustRequestService = i, this._logService = r, this._notebookExecutionStateService = s, this.cellExecutionParticipants = new Set();
  }
  async executeNotebookCells(e, t, n) {
    const i = Array.from(t).filter(l => l.cellKind === eu.Code);
    if (!i.length) return;
    this._logService.debug("Execution", `${JSON.stringify(i.map(l => l.handle))}`);
    const r = k(8321, null);
    if (!(await this._workspaceTrustRequestService.requestWorkspaceTrust({
      message: r
    }))) return;
    const o = [];
    for (const l of i) this._notebookExecutionStateService.getCellExecution(l.uri) || o.push([l, this._notebookExecutionStateService.createCellExecution(e.uri, l.handle)]);
    const a = await CYn.resolveKernel(e, this._notebookKernelService, this._notebookKernelHistoryService, this._commandService);
    if (!a) {
      o.forEach(l => l[1].complete({}));
      return;
    }
    this._notebookKernelHistoryService.addMostRecentKernel(a);
    const c = [];
    for (const [l, u] of o) a.supportedLanguages.includes(l.language) ? c.push(u) : u.complete({});
    if (c.length > 0) {
      await this.runExecutionParticipants(c), this._notebookKernelService.selectKernelForNotebook(a, e), await a.executeNotebookCellsRequest(e.uri, c.map(u => u.cellHandle));
      const l = c.filter(u => u.state === R1.Unconfirmed);
      l.length && (this._logService.debug("Execution", `Completing unconfirmed executions ${JSON.stringify(l.map(u => u.cellHandle))}`), l.forEach(u => u.complete({}))), this._logService.debug("Execution", `Completed executions ${JSON.stringify(c.map(u => u.cellHandle))}`);
    }
  }
  async cancelNotebookCellHandles(e, t) {
    const n = Array.from(t);
    this._logService.debug("Execution", `CancelNotebookCellHandles ${JSON.stringify(n)}`);
    const i = this._notebookKernelService.getSelectedOrSuggestedKernel(e);
    i && (await i.cancelNotebookCellExecution(e.uri, n));
  }
  async cancelNotebookCells(e, t) {
    this.cancelNotebookCellHandles(e, Array.from(t, n => n.handle));
  }
  registerExecutionParticipant(e) {
    return this.cellExecutionParticipants.add(e), en(() => this.cellExecutionParticipants.delete(e));
  }
  async runExecutionParticipants(e) {
    for (const t of this.cellExecutionParticipants) await t.onWillExecuteCell(e);
  }
  dispose() {
    this._activeProxyKernelExecutionToken?.dispose(!0);
  }
};
bwa = re([C(0, Wn), C(1, ZF), C(2, Got), C(3, cz), C(4, kWe), C(5, ET)], bwa), I(), we(), lc(), ut(), Uu(), ni(), Vn();
var xIm = 5,
  bct = class extends Ee {
    constructor(e, t, n) {
      super(), this._storageService = e, this._notebookKernelService = t, this._notebookLoggingService = n, this._mostRecentKernelsMap = {}, this._loadState(), this._register(this._storageService.onWillSaveState(() => this._saveState())), this._register(this._storageService.onDidChangeValue(1, bct.STORAGE_KEY, this._store)(() => {
        this._loadState();
      }));
    }
    getKernels(e) {
      const t = this._notebookKernelService.getMatchingKernel(e),
        n = t.all,
        i = t.selected,
        r = t.all.length === 1 ? t.all[0] : void 0;
      this._notebookLoggingService.debug("History", `getMatchingKernels: ${t.all.length} kernels available for ${e.uri.path}. Selected: ${t.selected?.label}. Suggested: ${r?.label}`);
      const s = this._mostRecentKernelsMap[e.notebookType] ? [...this._mostRecentKernelsMap[e.notebookType].values()] : [],
        o = s.map(a => n.find(c => c.id === a)).filter(a => !!a);
      return this._notebookLoggingService.debug("History", `mru: ${s.length} kernels in history, ${o.length} registered already.`), {
        selected: i ?? r,
        all: o
      };
    }
    addMostRecentKernel(e) {
      const t = e.id,
        n = e.viewType,
        i = this._mostRecentKernelsMap[n] ?? new vFt();
      if (i.set(t, t, MCe.AsOld), i.size > xIm) {
        const r = [...i.entries()].slice(0, xIm);
        i.fromJSON(r);
      }
      this._mostRecentKernelsMap[n] = i;
    }
    _saveState() {
      let e = !1;
      for (const [t, n] of Object.entries(this._mostRecentKernelsMap)) e = e || n.size > 0;
      if (e) {
        const t = this._serialize();
        this._storageService.store(bct.STORAGE_KEY, JSON.stringify(t), 1, 0);
      } else this._storageService.remove(bct.STORAGE_KEY, 1);
    }
    _loadState() {
      const e = this._storageService.get(bct.STORAGE_KEY, 1);
      if (e) try {
        this._deserialize(JSON.parse(e));
      } catch {
        this._mostRecentKernelsMap = {};
      } else this._mostRecentKernelsMap = {};
    }
    _serialize() {
      const e = Object.create(null);
      for (const [t, n] of Object.entries(this._mostRecentKernelsMap)) e[t] = {
        entries: [...n.values()]
      };
      return e;
    }
    _deserialize(e) {
      this._mostRecentKernelsMap = {};
      for (const [t, n] of Object.entries(e)) {
        const i = new vFt(),
          r = [];
        for (const s of n.entries) r.push([s, s]);
        i.fromJSON(r), this._mostRecentKernelsMap[t] = i;
      }
    }
    _clear() {
      this._mostRecentKernelsMap = {}, this._saveState();
    }
  };
bct.STORAGE_KEY = "notebook.kernelHistory", bct = re([C(0, _n), C(1, ZF), C(2, kWe)], bct), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.clearNotebookKernelsMRUCache",
      title: De(8322, "Clear Notebook Kernels MRU Cache"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    e.get(Got)._clear();
  }
}), I(), Ct(), we(), lc(), Vn(), Qt(), zw(), ni(), dn(), UF(), hi(), Jt();
var AIm = class Atg {
  constructor(t) {
    this.notebookPriorities = new $c(), this.kernel = t, this.score = -1, this.time = Atg._logicClock++;
  }
};
AIm._logicClock = 0;
var qtk = AIm,
  yct = class {
    static str(e) {
      return `${e.notebookType}/${e.uri.toString()}`;
    }
    static obj(e) {
      const t = e.indexOf("/");
      return {
        notebookType: e.substring(0, t),
        uri: Ae.parse(e.substring(t + 1))
      };
    }
  },
  ztk = class extends Ee {
    constructor(e, t, n) {
      super(), this.action = e, this.model = t, this.isPrimary = n, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event;
    }
    async runAction() {
      if (this.execution) return this.execution;
      this.execution = this._runAction(), this._onDidChangeState.fire(), await this.execution, this.execution = void 0, this._onDidChangeState.fire();
    }
    async _runAction() {
      try {
        await this.action.run({
          uri: this.model.uri,
          $mid: G0.NotebookActionContext
        });
      } catch (e) {
        console.warn(`Kernel source command failed: ${e}`);
      }
    }
  },
  Ktk = class extends We {
    constructor() {
      super(...arguments), this.actions = [];
    }
  },
  Sct = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._notebookService = e, this._storageService = t, this._menuService = n, this._contextKeyService = i, this._kernels = new Map(), this._notebookBindings = new ug(1e3, .7), this._onDidChangeNotebookKernelBinding = this._register(new be()), this._onDidAddKernel = this._register(new be()), this._onDidRemoveKernel = this._register(new be()), this._onDidChangeNotebookAffinity = this._register(new be()), this._onDidChangeSourceActions = this._register(new be()), this._onDidNotebookVariablesChange = this._register(new be()), this._kernelSources = this._register(new fo()), this._kernelDetectionTasks = new Map(), this._onDidChangeKernelDetectionTasks = this._register(new be()), this._kernelSourceActionProviders = new Map(), this.onDidChangeSelectedNotebooks = this._onDidChangeNotebookKernelBinding.event, this.onDidAddKernel = this._onDidAddKernel.event, this.onDidRemoveKernel = this._onDidRemoveKernel.event, this.onDidChangeNotebookAffinity = this._onDidChangeNotebookAffinity.event, this.onDidChangeSourceActions = this._onDidChangeSourceActions.event, this.onDidChangeKernelDetectionTasks = this._onDidChangeKernelDetectionTasks.event, this.onDidNotebookVariablesUpdate = this._onDidNotebookVariablesChange.event, this._persistSoonHandle = this._register(new on()), this._register(e.onDidAddNotebookDocument(this._tryAutoBindNotebook, this)), this._register(e.onWillRemoveNotebookDocument(r => {
        const s = yct.str(r);
        this._notebookBindings.get(s) && r.uri.scheme === ft.untitled && this.selectKernelForNotebook(void 0, r), this._kernelSources.deleteAndDispose(s);
      }));
      try {
        const r = JSON.parse(this._storageService.get(Sct._storageNotebookBinding, 1, "[]"));
        this._notebookBindings.fromJSON(r);
      } catch {}
    }
    dispose() {
      this._kernels.clear(), super.dispose();
    }
    _persistMementos() {
      this._persistSoonHandle.value = YO(ua(), () => {
        this._storageService.store(Sct._storageNotebookBinding, JSON.stringify(this._notebookBindings), 1, 1);
      }, 100);
    }
    static _score(e, t) {
      return e.viewType === "*" ? 5 : e.viewType === t.notebookType ? 10 : 0;
    }
    _tryAutoBindNotebook(e, t) {
      const n = this._notebookBindings.get(yct.str(e));
      if (!n) return;
      const i = this._kernels.get(n);
      !i || !Sct._score(i.kernel, e) || (!t || i.kernel === t) && this._onDidChangeNotebookKernelBinding.fire({
        notebook: e.uri,
        oldKernel: void 0,
        newKernel: i.kernel.id
      });
    }
    notifyVariablesChange(e) {
      this._onDidNotebookVariablesChange.fire(e);
    }
    registerKernel(e) {
      if (this._kernels.has(e.id)) throw new Error(`NOTEBOOK CONTROLLER with id '${e.id}' already exists`);
      this._kernels.set(e.id, new qtk(e)), this._onDidAddKernel.fire(e);
      for (const t of this._notebookService.getNotebookTextModels()) this._tryAutoBindNotebook(t, e);
      return en(() => {
        this._kernels.delete(e.id) && this._onDidRemoveKernel.fire(e);
        for (const [t, n] of Array.from(this._notebookBindings)) n === e.id && this._onDidChangeNotebookKernelBinding.fire({
          notebook: yct.obj(t).uri,
          oldKernel: e.id,
          newKernel: void 0
        });
      });
    }
    getMatchingKernel(e) {
      const t = [];
      for (const a of this._kernels.values()) {
        const c = Sct._score(a.kernel, e);
        c && t.push({
          score: c,
          kernel: a.kernel,
          instanceAffinity: a.notebookPriorities.get(e.uri) ?? 1
        });
      }
      t.sort((a, c) => c.instanceAffinity - a.instanceAffinity || a.score - c.score || a.kernel.label.localeCompare(c.kernel.label));
      const n = t.map(a => a.kernel),
        i = this._notebookBindings.get(yct.str(e)),
        r = i ? this._kernels.get(i)?.kernel : void 0,
        s = t.filter(a => a.instanceAffinity > 1).map(a => a.kernel),
        o = t.filter(a => a.instanceAffinity < 0).map(a => a.kernel);
      return {
        all: n,
        selected: r,
        suggestions: s,
        hidden: o
      };
    }
    getSelectedOrSuggestedKernel(e) {
      const t = this.getMatchingKernel(e);
      if (t.selected) return t.selected;
      const n = t.all.filter(i => this._kernels.get(i.id)?.notebookPriorities.get(e.uri) === 2);
      return n.length === 1 ? n[0] : t.all.length === 1 ? t.all[0] : void 0;
    }
    selectKernelForNotebook(e, t) {
      const n = yct.str(t),
        i = this._notebookBindings.get(n);
      i !== e?.id && (e ? this._notebookBindings.set(n, e.id) : this._notebookBindings.delete(n), this._onDidChangeNotebookKernelBinding.fire({
        notebook: t.uri,
        oldKernel: i,
        newKernel: e?.id
      }), this._persistMementos());
    }
    preselectKernelForNotebook(e, t) {
      const n = yct.str(t);
      this._notebookBindings.get(n) !== e?.id && (this._notebookBindings.set(n, e.id), this._persistMementos());
    }
    updateKernelNotebookAffinity(e, t, n) {
      const i = this._kernels.get(e.id);
      if (!i) throw new Error(`UNKNOWN kernel '${e.id}'`);
      n === void 0 ? i.notebookPriorities.delete(t) : i.notebookPriorities.set(t, n), this._onDidChangeNotebookAffinity.fire();
    }
    getRunningSourceActions(e) {
      const t = yct.str(e),
        n = this._kernelSources.get(t);
      return n ? n.actions.filter(i => i.execution) : [];
    }
    getSourceActions(e, t) {
      t = t ?? this._contextKeyService;
      const n = yct.str(e),
        i = this._kernelSources.get(n);
      if (i) return [...i.actions];
      const r = new Ktk(),
        s = r.add(this._menuService.createMenu(Le.NotebookKernelSource, t)),
        o = r.add(new We());
      this._kernelSources.set(n, r);
      const a = (c, l) => {
        o.clear();
        const u = c.getActions({
            shouldForwardArgs: !0
          }),
          h = [];
        u.forEach(p => {
          const g = /^primary/.test(p[0]);
          p[1].forEach(f => {
            const v = o.add(new ztk(f, l, g));
            o.add(v.onDidChangeState(() => {
              this._onDidChangeSourceActions.fire({
                notebook: l.uri,
                viewType: l.notebookType
              });
            })), h.push(v);
          });
        }), r.actions = h, this._onDidChangeSourceActions.fire({
          notebook: l.uri,
          viewType: l.notebookType
        });
      };
      return r.add(s.onDidChange(() => {
        a(s, e);
      })), a(s, e), [...r.actions];
    }
    registerNotebookKernelDetectionTask(e) {
      const t = e.notebookType,
        n = this._kernelDetectionTasks.get(t) ?? [];
      return n.push(e), this._kernelDetectionTasks.set(t, n), this._onDidChangeKernelDetectionTasks.fire(t), en(() => {
        const i = this._kernelDetectionTasks.get(t) ?? [],
          r = i.indexOf(e);
        r >= 0 && (i.splice(r, 1), this._kernelDetectionTasks.set(t, i), this._onDidChangeKernelDetectionTasks.fire(t));
      });
    }
    getKernelDetectionTasks(e) {
      return this._kernelDetectionTasks.get(e.notebookType) ?? [];
    }
    registerKernelSourceActionProvider(e, t) {
      const n = this._kernelSourceActionProviders.get(e) ?? [];
      n.push(t), this._kernelSourceActionProviders.set(e, n), this._onDidChangeSourceActions.fire({
        viewType: e
      });
      const i = t.onDidChangeSourceActions?.(() => {
        this._onDidChangeSourceActions.fire({
          viewType: e
        });
      });
      return en(() => {
        const r = this._kernelSourceActionProviders.get(e) ?? [],
          s = r.indexOf(t);
        s >= 0 && (r.splice(s, 1), this._kernelSourceActionProviders.set(e, r)), i?.dispose();
      });
    }
    getKernelSourceActions2(e) {
      const t = e.notebookType,
        i = (this._kernelSourceActionProviders.get(t) ?? []).map(r => r.provideKernelSourceActions());
      return Promise.all(i).then(r => r.reduce((s, o) => s.concat(o), []));
    }
  };
Sct._storageNotebookBinding = "notebook.controller2NotebookBindings", Sct = re([C(0, P_), C(1, _n), C(2, hu), C(3, Tn)], Sct), I(), ii(), Ct(), we(), ut(), nt(), tr(), I(), ut(), Ct(), ii(), we(), Bg(), ES(), Nd(), nt(), Xw(), tr();
var ywa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.instantiationService = e, this.extensionEnablementService = t, this.tipsService = n, this.notificationService = r, this._register(i.onDidShutdown(() => this.dispose())), this._register(e.invokeFunction(Ytk)(s => {
      Promise.all(s.map(o => this.checkForOtherKeymaps(o))).then(void 0, Vr);
    }));
  }
  checkForOtherKeymaps(e) {
    return this.instantiationService.invokeFunction(RIm).then(t => {
      const n = t.filter(r => Xtk(this.tipsService, r)),
        i = n.find(r => Ao(r.identifier, e));
      if (i && i.globallyEnabled) {
        const r = n.filter(s => !Ao(s.identifier, e) && s.globallyEnabled);
        if (r.length) return this.promptForDisablingOtherKeymaps(i, r);
      }
    });
  }
  promptForDisablingOtherKeymaps(e, t) {
    const n = i => {
      i && this.extensionEnablementService.setEnablement(t.map(r => r.local), 9);
    };
    this.notificationService.prompt(_i.Info, k(6842, null, t.map(i => `'${i.local.manifest.displayName}'`).join(", ")), [{
      label: k(6843, null),
      run: () => n(!0)
    }, {
      label: k(6844, null),
      run: () => n(!1)
    }]);
  }
};
ywa = re([C(0, wt), C(1, qk), C(2, bGe), C(3, Ed), C(4, pi)], ywa);
function Ytk(e) {
  const t = e.get(KE),
    n = e.get(qk),
    i = It.chain(t.onDidInstallExtensions, r => r.filter(s => s.some(({
      operation: o
    }) => o === 2)).map(s => s.map(({
      identifier: o
    }) => o)));
  return It.debounce(It.any(It.any(i, It.map(t.onDidUninstallExtension, r => [r.identifier])), It.map(n.onEnablementChanged, r => r.map(s => s.identifier))), (r, s) => {
    r = r || [];
    for (const o of s) r.some(a => !Ao(a, o)) && r.push(o);
    return r;
  });
}
async function RIm(e) {
  const t = e.get(KE),
    n = e.get(qk);
  return (await t.getInstalled()).map(r => ({
    identifier: r.identifier,
    local: r,
    globallyEnabled: n.isEnabled(r)
  }));
}
function Xtk(e, t) {
  const n = t.local.manifest.categories;
  return n && n.indexOf("Keymaps") !== -1 || e.getKeymapRecommendations().some(i => Ao({
    id: i
  }, t.local.identifier));
}
ES(), Nd(), Bg(), Xw(), Vn(), Iz(), br();
function Ztk(e) {
  const t = e.get(KE),
    n = e.get(qk),
    i = It.chain(t.onDidInstallExtensions, r => r.filter(s => s.some(({
      operation: o
    }) => o === 2)).map(s => s.map(({
      identifier: o
    }) => o)));
  return It.debounce(It.any(It.any(i, It.map(t.onDidUninstallExtension, r => [r.identifier])), It.map(n.onEnablementChanged, r => r.map(s => s.identifier))), (r, s) => {
    r = r || (s.length ? [s[0]] : []);
    for (const o of s) r.some(a => !Ao(a, o)) && r.push(o);
    return r;
  });
}
var Qtk = "hasRecommendedKeymap",
  Swa = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.instantiationService = e, this.extensionEnablementService = t, this.notificationService = n, this.notebookKeymapMemento = new b9("notebookKeymap", i), this.notebookKeymap = this.notebookKeymapMemento.getMemento(0, 0), this._register(r.onDidShutdown(() => this.dispose())), this._register(this.instantiationService.invokeFunction(Ztk)(s => {
        Promise.all(s.map(o => this.checkForOtherKeymaps(o))).then(void 0, Vr);
      }));
    }
    checkForOtherKeymaps(e) {
      return this.instantiationService.invokeFunction(RIm).then(t => {
        const n = t.filter(r => Jtk(r)),
          i = n.find(r => Ao(r.identifier, e));
        if (i && i.globallyEnabled) {
          this.notebookKeymap[Qtk] = !0, this.notebookKeymapMemento.saveMemento();
          const r = n.filter(s => !Ao(s.identifier, e) && s.globallyEnabled);
          if (r.length) return this.promptForDisablingOtherKeymaps(i, r);
        }
      });
    }
    promptForDisablingOtherKeymaps(e, t) {
      const n = i => {
        i && this.extensionEnablementService.setEnablement(t.map(r => r.local), 9);
      };
      this.notificationService.prompt(_i.Info, k(8323, null, eg(t.map(i => i.local.manifest.displayName)).map(i => `'${i}'`).join(", ")), [{
        label: k(8324, null),
        run: () => n(!0)
      }, {
        label: k(8325, null),
        run: () => n(!1)
      }]);
    }
  };
Swa = re([C(0, wt), C(1, qk), C(2, pi), C(3, _n), C(4, Ed)], Swa);
function Jtk(e) {
  if (e.local.manifest.extensionPack) return !1;
  const t = e.local.manifest.keywords;
  return t ? t.indexOf("notebook-keymap") !== -1 : !1;
}
I(), Ct(), we(), mc();
var kwa = class extends Ee {
  constructor(e) {
    super(), this.extensionService = e, this.activations = new Map(), this.scopedMessaging = new Map(), this.postMessageEmitter = this._register(new be()), this.onShouldPostMessage = this.postMessageEmitter.event;
  }
  receiveMessage(e, t, n) {
    if (e === void 0) {
      const i = [...this.scopedMessaging.values()].map(r => r.receiveMessageHandler?.(t, n));
      return Promise.all(i).then(r => r.some(s => !!s));
    }
    return this.scopedMessaging.get(e)?.receiveMessageHandler?.(t, n) ?? Promise.resolve(!1);
  }
  prepare(e) {
    if (this.activations.has(e)) return;
    const t = [];
    this.activations.set(e, t), this.extensionService.activateByEvent(`onRenderer:${e}`).then(() => {
      for (const n of t) this.postMessageEmitter.fire(n);
      this.activations.set(e, void 0);
    });
  }
  getScoped(e) {
    const t = this.scopedMessaging.get(e);
    if (t) return t;
    const n = {
      postMessage: (i, r) => this.postMessage(e, i, r),
      dispose: () => this.scopedMessaging.delete(e)
    };
    return this.scopedMessaging.set(e, n), n;
  }
  postMessage(e, t, n) {
    this.activations.has(t) || this.prepare(t);
    const i = this.activations.get(t),
      r = {
        rendererId: t,
        editorId: e,
        message: n
      };
    i === void 0 ? this.postMessageEmitter.fire(r) : i.push(r);
  }
};
kwa = re([C(0, Ua)], kwa), I(), we(), nHe(), dd(), zw(), Gl(), Av(), hi(), Ui();
var wwa = class extends Ee {
  constructor(e, t) {
    super(), this._workerManager = this._register(new enk(e, t));
  }
  canComputeDiff(e, t) {
    throw new Error("Method not implemented.");
  }
  computeDiff(e, t) {
    return this._workerManager.withWorker().then(n => n.computeDiff(e, t));
  }
  canPromptRecommendation(e) {
    return this._workerManager.withWorker().then(t => t.canPromptRecommendation(e));
  }
};
wwa = re([C(0, P_), C(1, yc)], wwa);
var enk = class extends Ee {
    constructor(e, t) {
      super(), this._notebookService = e, this._modelService = t, this._editorWorkerClient = null;
    }
    withWorker() {
      return this._editorWorkerClient || (this._editorWorkerClient = new nnk(this._notebookService, this._modelService), this._register(this._editorWorkerClient)), Promise.resolve(this._editorWorkerClient);
    }
  },
  tnk = class extends Ee {
    constructor(e, t, n) {
      super(), this._proxy = e, this._notebookService = t, this._modelService = n, this._syncedModels = Object.create(null), this._syncedModelsLastUsedTime = Object.create(null);
    }
    ensureSyncedResources(e) {
      for (const t of e) {
        const n = t.toString();
        this._syncedModels[n] || this._beginModelSync(t), this._syncedModels[n] && (this._syncedModelsLastUsedTime[n] = new Date().getTime());
      }
    }
    _beginModelSync(e) {
      const t = this._notebookService.listNotebookDocuments().find(a => a.uri.toString() === e.toString());
      if (!t) return;
      const n = e.toString();
      this._proxy.$acceptNewModel(t.uri.toString(), t.metadata, t.transientOptions.transientDocumentMetadata, t.cells.map(a => ({
        handle: a.handle,
        url: a.uri.toString(),
        source: a.textBuffer.getLinesContent(),
        eol: a.textBuffer.getEOL(),
        versionId: a.textModel?.getVersionId() ?? 0,
        language: a.language,
        mime: a.mime,
        cellKind: a.cellKind,
        outputs: a.outputs.map(c => ({
          outputId: c.outputId,
          outputs: c.outputs
        })),
        metadata: a.metadata,
        internalMetadata: a.internalMetadata
      })));
      const i = new We(),
        r = a => ({
          handle: a.handle,
          url: a.uri.toString(),
          source: a.textBuffer.getLinesContent(),
          eol: a.textBuffer.getEOL(),
          versionId: 0,
          language: a.language,
          cellKind: a.cellKind,
          outputs: a.outputs.map(c => ({
            outputId: c.outputId,
            outputs: c.outputs
          })),
          metadata: a.metadata,
          internalMetadata: a.internalMetadata
        }),
        s = new Set(),
        o = a => {
          s.add(a), i.add(a.onDidChangeContent(c => {
            typeof c == "object" && c.type === "model" && this._proxy.$acceptCellModelChanged(n, a.handle, c.event);
          }));
        };
      t.cells.forEach(a => o(a)), t.cells.length !== s.size && i.add(this._modelService.onModelAdded(a => {
        if (a.uri.scheme !== ft.vscodeNotebookCell || !(a instanceof wD)) return;
        const c = vm.parse(a.uri);
        if (!c || !xc(c.notebook, t.uri)) return;
        const l = t.cells.find(u => u.handle === c.handle);
        l && o(l);
      })), i.add(t.onDidChangeContent(a => {
        const c = [];
        a.rawEvents.forEach(l => {
          switch (l.kind) {
            case xf.ModelChange:
            case xf.Initialize:
              {
                c.push({
                  kind: l.kind,
                  changes: l.changes.map(u => [u[0], u[1], u[2].map(h => r(h))])
                });
                for (const u of l.changes) for (const h of u[2]) o(h);
                break;
              }
            case xf.Move:
              {
                c.push({
                  kind: xf.Move,
                  index: l.index,
                  length: l.length,
                  newIdx: l.newIdx,
                  cells: l.cells.map(u => r(u))
                });
                break;
              }
            case xf.ChangeCellContent:
              break;
            case xf.ChangeDocumentMetadata:
              c.push({
                kind: l.kind,
                metadata: l.metadata
              });
            default:
              c.push(l);
          }
        }), this._proxy.$acceptModelChanged(n.toString(), {
          rawEvents: c,
          versionId: a.versionId
        });
      })), i.add(t.onWillDispose(() => {
        this._stopModelSync(n);
      })), i.add(en(() => {
        this._proxy.$acceptRemovedModel(n);
      })), this._syncedModels[n] = i;
    }
    _stopModelSync(e) {
      const t = this._syncedModels[e];
      delete this._syncedModels[e], delete this._syncedModelsLastUsedTime[e], Oo(t);
    }
  },
  nnk = class extends Ee {
    constructor(e, t) {
      super(), this._notebookService = e, this._modelService = t, this._worker = null, this._modelManager = null;
    }
    computeDiff(e, t) {
      return this._ensureSyncedResources([e, t]).$computeDiff(e.toString(), t.toString());
    }
    canPromptRecommendation(e) {
      return this._ensureSyncedResources([e]).$canPromptRecommendation(e.toString());
    }
    _getOrCreateModelManager(e) {
      return this._modelManager || (this._modelManager = this._register(new tnk(e, this._notebookService, this._modelService))), this._modelManager;
    }
    _ensureSyncedResources(e) {
      const t = this._getOrCreateWorker().proxy;
      return this._getOrCreateModelManager(t).ensureSyncedResources(e), t;
    }
    _getOrCreateWorker() {
      if (!this._worker) try {
        this._worker = this._register(TEt($d.asBrowserUri("vs/workbench/contrib/notebook/common/services/notebookWebWorkerMain.js"), "NotebookEditorWorker"));
      } catch (e) {
        throw e;
      }
      return this._worker;
    }
  };
I(), hi(), Cc(), wi(), Sn(), dn(), ka(), yu(), ao(), Xa(), Na(), ap(), I(), Jt(), we(), ut(), wi(), jT(), hi(), Ct(), Sn(), Cc(), ao(), Gc(), jr(), CSn(), xo(), I(), br(), Ls(), Dv(), El(), ut(), tc(), I(), Cc(), ut(), ni();
var MIm = {
    category: De(9666, "Snippets")
  },
  DIm = class extends vt {
    constructor(e) {
      super({
        ...MIm,
        ...e
      });
    }
  },
  PIm = class extends bx {
    constructor(e) {
      super({
        ...MIm,
        ...e
      });
    }
  };
$i();
var LIm = class K8a extends DIm {
  constructor() {
    super({
      id: K8a.Id,
      title: De(9686, "Fill File with Snippet"),
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(xIe),
      i = t.get(Vs),
      r = t.get(hn),
      s = t.get(gc),
      o = iF(r.activeTextEditorControl);
    if (!o || !o.hasModel()) return;
    const a = await n.getSnippets(void 0, {
      fileTemplateSnippets: !0,
      noRecencySort: !0,
      includeNoPrefixSnippets: !0
    });
    if (a.length === 0) return;
    const c = await this._pick(i, s, a);
    c && o.hasModel() && (Ew.get(o)?.apply([{
      range: o.getModel().getFullModelRange(),
      template: c.snippet.body
    }]), o.getModel().setLanguage(s.createById(c.langId), K8a.Id), o.focus());
  }
  async _pick(t, n, i) {
    const r = [];
    for (const c of i) if (zbi(c.scopes)) r.push({
      langId: "",
      snippet: c
    });else for (const l of c.scopes) r.push({
      langId: l,
      snippet: c
    });
    const s = [],
      o = $re(r, (c, l) => k5(c.langId, l.langId));
    for (const c of o) {
      let l = !0;
      for (const u of c) l && (s.push({
        type: "separator",
        label: n.getLanguageName(u.langId) ?? u.langId
      }), l = !1), s.push({
        snippet: u,
        label: u.snippet.prefix || u.snippet.name,
        detail: u.snippet.description
      });
    }
    return (await t.pick(s, {
      placeHolder: k(9685, null),
      matchOnDetail: !0
    }))?.snippet;
  }
};
LIm.Id = "workbench.action.populateFileFromSnippet";
var Cwa = LIm;
ap(), Xa(), gS(), OA(), pT(), Na(), wd(), dn(), Ff(), yu(), ka(), ow(), ea();
var ink = ze,
  Twa = "workbench.editor.empty.hint",
  gin = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(), this.editor = e, this.editorGroupsService = t, this.commandService = n, this.configurationService = i, this.workbenchEnvironmentService = r, this.contextKeyService = s, this.hoverService = o, this.keybindingService = a, this.reactiveStorageService = c, this.cppService = l, this.telemetryService = u, this.productService = h, this.contextMenuService = p, this.textHintContentWidget = this._register(new on()), this._register(this.editor.onDidChangeModel(() => this.update())), this._register(this.editor.onDidChangeModelLanguage(() => this.update())), this._register(this.editor.onDidChangeModelContent(() => this.update())), this._register(this.editor.onDidChangeModelDecorations(() => this.update())), this._register(this.editor.onDidChangeConfiguration(g => {
        g.hasChanged(96) && this.update();
      })), this._register(this.configurationService.onDidChangeConfiguration(g => {
        g.affectsConfiguration(Twa) && this.update();
      }));
    }
    _getOptions() {
      return {
        clickable: !0
      };
    }
    _shouldRenderHint() {
      if (this.workbenchEnvironmentService.isGlass === !0 || this.configurationService.getValue(Twa) === "hidden" || this.editor.getOption(96)) return !1;
      const t = this.editor.getModel(),
        n = t?.getLanguageId();
      return !t || n === utr || n === dtr || n === pit || this.cppService.suggestion.value !== void 0 && this.reactiveStorageService.applicationUserPersistentStorage.cppConfig?.isGhostText === !0 || this.contextKeyService.getContextKeyValue(mn.editorHasPromptBar.key) || this.editor.getModel()?.getValueLength() || !!this.editor.getLineDecorations(1)?.find(s => s.options.beforeContentClassName || s.options.afterContentClassName || s.options.before?.content || s.options.after?.content) ? !1 : t?.uri.scheme === ft.untitled && n === ky;
    }
    update() {
      const e = this._shouldRenderHint();
      e && !this.textHintContentWidget.value ? this.textHintContentWidget.value = new rnk(this.editor, this._getOptions(), this.editorGroupsService, this.commandService, this.configurationService, this.hoverService, this.keybindingService, this.telemetryService, this.productService, this.contextMenuService) : !e && this.textHintContentWidget.value && this.textHintContentWidget.clear();
    }
  };
gin.ID = "editor.contrib.emptyTextEditorHint", gin = re([C(1, ys), C(2, Wn), C(3, qt), C(4, nr), C(5, Tn), C(6, _a), C(7, Yr), C(8, Co), C(9, D2), C(10, jh), C(11, Ko), C(12, Jo)], gin);
var NIm = class Rtg {
  constructor(t, n, i, r, s, o, a, c, l, u) {
    this.editor = t, this.options = n, this.editorGroupsService = i, this.commandService = r, this.configurationService = s, this.hoverService = o, this.keybindingService = a, this.telemetryService = c, this.productService = l, this.contextMenuService = u, this.isVisible = !1, this.ariaLabel = "", this.toDispose = new We(), this.toDispose.add(this.editor.onDidChangeConfiguration(p => {
      this.domNode && p.hasChanged(52) && this.editor.applyFontInfo(this.domNode);
    }));
    const h = It.debounce(this.editor.onDidFocusEditorText, () => {}, 500);
    this.toDispose.add(h(() => {
      this.editor.hasTextFocus() && this.isVisible && this.ariaLabel && this.configurationService.getValue("accessibility.verbosity.emptyEditorHint") && _x(this.ariaLabel);
    })), this.editor.addContentWidget(this);
  }
  getId() {
    return Rtg.ID;
  }
  _disableHint(t) {
    const n = () => {
      this.configurationService.updateValue(Twa, "hidden"), this.dispose(), this.editor.focus();
    };
    if (!t) {
      n();
      return;
    }
    this.contextMenuService.showContextMenu({
      getAnchor: () => new sb(ua(), t),
      getActions: () => [{
        id: "workench.action.disableEmptyEditorHint",
        label: k(4956, null),
        tooltip: k(4957, null),
        enabled: !0,
        class: void 0,
        run: () => {
          n();
        }
      }]
    });
  }
  _getHintDefault() {
    const t = {
        disposables: this.toDispose,
        callback: (p, g) => {
          switch (p) {
            case "0":
              n(g.browserEvent);
              break;
            case "3":
              this._disableHint();
              break;
          }
        }
      },
      n = async p => {
        p.stopPropagation(), this.editor.focus(), await this.commandService.executeCommand(c9e), this.editor.focus();
      },
      i = async p => {
        p.stopPropagation(), await this.commandService.executeCommand(Cwa.Id);
      },
      r = async p => {
        p.stopPropagation();
        const g = this.editorGroupsService.activeGroup.activeEditor;
        (await this.commandService.executeCommand("welcome.showNewFileEntries", {
          from: "hint"
        })) && g !== null && g.resource?.scheme === ft.untitled && this.editorGroupsService.activeGroup.closeEditor(g, {
          preserveFocus: !0
        });
      },
      o = this.keybindingService.lookupKeybinding(c9e)?.getLabel(),
      a = k(4958, null, o),
      c = D0i(a, {
        actionHandler: t,
        renderCodeSegments: !1
      });
    c.style.fontStyle = "italic";
    const l = [c9e],
      u = l.map(p => this.keybindingService.lookupKeybinding(p)?.getLabel() ?? p),
      h = k(4959, null, ...u);
    for (const p of c.querySelectorAll("a")) {
      p.style.cursor = "pointer";
      const g = l.shift(),
        f = g && this.keybindingService.lookupKeybinding(g)?.getLabel();
      t.disposables.add(this.hoverService.setupManagedHover(dh("mouse"), p, f ?? ""));
    }
    return {
      hintElement: c,
      ariaLabel: h
    };
  }
  getDomNode() {
    if (!this.domNode) {
      this.domNode = ink(".empty-editor-hint"), this.domNode.style.width = "max-content", this.domNode.style.paddingLeft = "4px";
      const {
        hintElement: t,
        ariaLabel: n
      } = this._getHintDefault();
      this.domNode.append(t), this.ariaLabel = n.concat(k(4960, null, "accessibility.verbosity.emptyEditorHint")), this.toDispose.add(Yt(this.domNode, "click", () => {
        this.editor.focus();
      })), this.editor.applyFontInfo(this.domNode);
    }
    return this.domNode;
  }
  getPosition() {
    return {
      position: {
        lineNumber: 1,
        column: 1
      },
      preference: [0]
    };
  }
  dispose() {
    this.editor.removeContentWidget(this), Oo(this.toDispose);
  }
};
NIm.ID = "editor.widget.emptyHint";
var rnk = NIm;
vp(gin.ID, gin, 0), Kg(), Gc(), $i(), jr(), ea();
var zYn = class extends gin {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e, n, i, r, s, o, a, c, l, u, h, p, g), this._editorService = t;
    const f = zv(this._editorService.activeEditorPane);
    f && this._register(f.onDidChangeActiveCell(() => this.update()));
  }
  _getOptions() {
    return {
      clickable: !1
    };
  }
  _shouldRenderHint() {
    const e = this.editor.getModel();
    if (!e || !(e?.uri.scheme === ft.vscodeNotebookCell)) return !1;
    const n = zv(this._editorService.activeEditorPane);
    return !(!n || !n.isDisposed || !super._shouldRenderHint() || n.getActiveCell()?.uri.fragment !== e.uri.fragment);
  }
};
zYn.CONTRIB_ID = "notebook.editor.contrib.emptyCellEditorHint", zYn = re([C(1, hn), C(2, ys), C(3, Wn), C(4, qt), C(5, nr), C(6, Tn), C(7, _a), C(8, Yr), C(9, Co), C(10, D2), C(11, jh), C(12, Ko), C(13, Jo)], zYn), vp(zYn.CONTRIB_ID, zYn, 0), I(), ut(), we(), ms(), $i(), Kg(), Lp(), dd(), zw(), qn(), ni(), Hr(), dn(), sf(), Cc(), Uu(), Xn(), wi(), Jt();
var mEr = !1;
function snk() {
  mEr = !mEr;
}
function XGe(e, t) {
  mEr && e.info(`[NotebookClipboard]: ${t}`);
}