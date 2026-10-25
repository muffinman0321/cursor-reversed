var _NotebookCellExecutionTask = class Ds extends Disposable {
  constructor(a, n, t) {
    super(), this._cell = n, this._proxy = t, this._handle = Ds.HANDLE++, this._onDidChangeState = this._register(new Emitter()), this.onDidChangeState = this._onDidChangeState.event, this._state = 0, this._tokenSource = this._register(new CancellationTokenSource()), this._collector = new TimeoutBasedCollector(10, s => this.update(s)), this._executionOrder = n.internalMetadata.executionOrder, this._proxy.$createExecution(this._handle, a, this._cell.notebook.uri, this._cell.handle);
  }
  get state() {
    return this._state;
  }
  cancel() {
    this._tokenSource.cancel();
  }
  async updateSoon(a) {
    await this._collector.addItem(a);
  }
  async update(a) {
    const n = Array.isArray(a) ? a : [a];
    return this._proxy.$updateExecution(this._handle, new SerializableObjectWithBuffers(n));
  }
  verifyStateForOutput() {
    if (this._state === 0) throw new Error("Must call start before modifying cell output");
    if (this._state === 2) throw new Error("Cannot modify cell output after calling resolve");
  }
  cellIndexToHandle(a) {
    let n = this._cell;
    if (a && (n = this._cell.notebook.getCellFromApiCell(a)), !n) throw new Error("INVALID cell");
    return n.handle;
  }
  validateAndConvertOutputs(a) {
    return a.map(n => {
      const t = NotebookCellOutput.ensureUniqueMimeTypes(n.items, !0);
      return t === n.items ? NotebookCellOutput2.from(n) : NotebookCellOutput2.from({
        items: t,
        id: n.id,
        metadata: n.metadata
      });
    });
  }
  async updateOutputs(a, n, t) {
    const s = this.cellIndexToHandle(n),
      r = this.validateAndConvertOutputs(asArray(a));
    return this.updateSoon({
      editType: CellExecutionUpdateType.Output,
      cellHandle: s,
      append: t,
      outputs: r
    });
  }
  async updateOutputItems(a, n, t) {
    return a = NotebookCellOutput.ensureUniqueMimeTypes(asArray(a), !0), this.updateSoon({
      editType: CellExecutionUpdateType.OutputItems,
      items: a.map(NotebookCellOutputItem2.from),
      outputId: n.id,
      append: t
    });
  }
  asApiObject() {
    const a = this;
    return Object.freeze({
      get token() {
        return a._tokenSource.token;
      },
      get cell() {
        return a._cell.apiCell;
      },
      get executionOrder() {
        return a._executionOrder;
      },
      set executionOrder(t) {
        a._executionOrder = t, a.update([{
          editType: CellExecutionUpdateType.ExecutionState,
          executionOrder: a._executionOrder
        }]);
      },
      start(t) {
        if (a._state === 2 || a._state === 1) throw new Error("Cannot call start again");
        a._state = 1, a._onDidChangeState.fire(), a.update({
          editType: CellExecutionUpdateType.ExecutionState,
          runStartTime: t
        });
      },
      end(t, s, r) {
        if (a._state === 2) throw new Error("Cannot call resolve twice");
        a._state = 2, a._onDidChangeState.fire(), a._collector.flush();
        const o = createSerializeableError(r);
        a._proxy.$completeExecution(a._handle, new SerializableObjectWithBuffers({
          runEndTime: s,
          lastRunSuccess: t,
          error: o
        }));
      },
      clearOutput(t) {
        return a.verifyStateForOutput(), a.updateOutputs([], t, !1);
      },
      appendOutput(t, s) {
        return a.verifyStateForOutput(), a.updateOutputs(t, s, !0);
      },
      replaceOutput(t, s) {
        return a.verifyStateForOutput(), a.updateOutputs(t, s, !1);
      },
      appendOutputItems(t, s) {
        return a.verifyStateForOutput(), a.updateOutputItems(t, s, !0);
      },
      replaceOutputItems(t, s) {
        return a.verifyStateForOutput(), a.updateOutputItems(t, s, !1);
      }
    });
  }
};
_NotebookCellExecutionTask.HANDLE = 0;
var NotebookCellExecutionTask = _NotebookCellExecutionTask;
function createSerializeableError(e) {
  const a = s => s ? {
      startLineNumber: s.start.line,
      startColumn: s.start.character,
      endLineNumber: s.end.line,
      endColumn: s.end.character
    } : void 0,
    n = s => ({
      uri: s.uri,
      position: s.position,
      label: s.label
    });
  return e ? {
    name: e.name,
    message: e.message,
    stack: e.stack instanceof Array ? e.stack.map(s => n(s)) : e.stack,
    location: a(e.location),
    uri: e.uri
  } : void 0;
}
var _NotebookExecutionTask = class Us extends Disposable {
  constructor(a, n, t) {
    super(), this._notebook = n, this._proxy = t, this._handle = Us.HANDLE++, this._onDidChangeState = this._register(new Emitter()), this.onDidChangeState = this._onDidChangeState.event, this._state = 0, this._tokenSource = this._register(new CancellationTokenSource()), this._proxy.$createNotebookExecution(this._handle, a, this._notebook.uri);
  }
  get state() {
    return this._state;
  }
  cancel() {
    this._tokenSource.cancel();
  }
  asApiObject() {
    return Object.freeze({
      start: () => {
        if (this._state === 2 || this._state === 1) throw new Error("Cannot call start again");
        this._state = 1, this._onDidChangeState.fire(), this._proxy.$beginNotebookExecution(this._handle);
      },
      end: () => {
        if (this._state === 2) throw new Error("Cannot call resolve twice");
        this._state = 2, this._onDidChangeState.fire(), this._proxy.$completeNotebookExecution(this._handle);
      }
    });
  }
};
_NotebookExecutionTask.HANDLE = 0;
var NotebookExecutionTask = _NotebookExecutionTask,
  TimeoutBasedCollector = class {
    constructor(e, a) {
      this.delay = e, this.callback = a, this.batch = [], this.startedTimer = Date.now();
    }
    addItem(e) {
      return this.batch.push(e), this.currentDeferred || (this.currentDeferred = new DeferredPromise(), this.startedTimer = Date.now(), timeout(this.delay).then(() => this.flush())), Date.now() - this.startedTimer > this.delay ? this.flush() : this.currentDeferred.p;
    }
    flush() {
      if (this.batch.length === 0 || !this.currentDeferred) return Promise.resolve();
      const e = this.currentDeferred;
      this.currentDeferred = void 0;
      const a = this.batch;
      return this.batch = [], this.callback(a).finally(() => e.complete());
    }
  };
function createKernelId(e, a) {
  return `${e.value}/${a}`;
}
var ExtHostNotebookRenderers = class {
    constructor(e, a) {
      this._extHostNotebook = a, this._rendererMessageEmitters = new Map(), this.proxy = e.getProxy(MainContext.MainThreadNotebookRenderers);
    }
    $postRendererMessage(e, a, n) {
      const t = this._extHostNotebook.getEditorById(e);
      this._rendererMessageEmitters.get(a)?.fire({
        editor: t.apiEditor,
        message: n
      });
    }
    createRendererMessaging(e, a) {
      if (!e.contributes?.notebookRenderer?.some(t => t.id === a)) throw new Error(`Extensions may only call createRendererMessaging() for renderers they contribute (got ${a})`);
      return {
        onDidReceiveMessage: (t, s, r) => this.getOrCreateEmitterFor(a).event(t, s, r),
        postMessage: (t, s) => {
          ExtHostNotebookEditor.apiEditorsToExtHost.has(t) && ([t, s] = [s, t]);
          const r = s && ExtHostNotebookEditor.apiEditorsToExtHost.get(s);
          return this.proxy.$postMessage(r?.id, a, t);
        }
      };
    }
    getOrCreateEmitterFor(e) {
      let a = this._rendererMessageEmitters.get(e);
      return a || (a = new Emitter({
        onDidRemoveLastListener: () => {
          a?.dispose(), this._rendererMessageEmitters.delete(e);
        }
      }), this._rendererMessageEmitters.set(e, a), a);
    }
  },
  ExtHostProfileContentHandlers = class {
    constructor(e) {
      this.handlers = new Map(), this.proxy = e.getProxy(MainContext.MainThreadProfileContentHandlers);
    }
    registerProfileContentHandler(e, a, n) {
      if (checkProposedApiEnabled(e, "profileContentHandlers"), this.handlers.has(a)) throw new Error(`Handler with id '${a}' already registered`);
      return this.handlers.set(a, n), this.proxy.$registerProfileContentHandler(a, n.name, n.description, e.identifier.value), toDisposable(() => {
        this.handlers.delete(a), this.proxy.$unregisterProfileContentHandler(a);
      });
    }
    async $saveProfile(e, a, n, t) {
      const s = this.handlers.get(e);
      if (!s) throw new Error(`Unknown handler with id: ${e}`);
      return s.saveProfile(a, n, t);
    }
    async $readProfile(e, a, n) {
      const t = this.handlers.get(e);
      if (!t) throw new Error(`Unknown handler with id: ${e}`);
      return t.readProfile(isString(a) ? a : URI.revive(a), n);
    }
  },
  IProgressService = createDecorator("progressService"),
  emptyProgressRunner = Object.freeze({
    total() {},
    worked() {},
    done() {}
  }),
  Progress = class {
    constructor(e) {
      this.callback = e;
    }
    get value() {
      return this._value;
    }
    report(e) {
      this._value = e, this.callback(this._value);
    }
  };
Progress.None = Object.freeze({
  report() {}
});
var UnmanagedProgress = class extends Disposable {
  constructor(e, a) {
    super(), this.deferred = new DeferredPromise(), a.withProgress(e, n => (this.reporter = n, this.lastStep && n.report(this.lastStep), this.deferred.p)), this._register(toDisposable(() => this.deferred.complete()));
  }
  report(e) {
    this.reporter ? this.reporter.report(e) : this.lastStep = e;
  }
};
UnmanagedProgress = __decorate([__param(1, IProgressService)], UnmanagedProgress);
var IEditorProgressService = createDecorator("editorProgressService"),
  fakeProgressRunner = Object.freeze({
    total() {},
    worked() {},
    done() {}
  }),
  FakeEditorProgressService = class extends Disposable {
    show(e, a) {
      return fakeProgressRunner;
    }
    showWhile(e, a) {
      return Promise.resolve();
    }
  };
registerSingleton(IEditorProgressService, FakeEditorProgressService, 1);
var ExtHostProgress = class {
  constructor(e) {
    this._handles = 0, this._mapHandleToCancellationSource = new Map(), this._proxy = e;
  }
  async withProgress(e, a, n) {
    const t = this._handles++,
      {
        title: s,
        location: r,
        cancellable: o
      } = a,
      i = {
        label: e.displayName || e.name,
        id: e.identifier.value
      };
    return this._proxy.$startProgress(t, {
      location: ProgressLocation2.from(r),
      title: s,
      source: i,
      cancellable: o
    }, e.isUnderDevelopment ? void 0 : e.identifier.value).catch(onUnexpectedExternalError), this._withProgress(t, n, !!o);
  }
  _withProgress(e, a, n) {
    let t;
    n && (t = new CancellationTokenSource(), this._mapHandleToCancellationSource.set(e, t));
    const s = o => {
      this._proxy.$progressEnd(o), this._mapHandleToCancellationSource.delete(o), t?.dispose();
    };
    let r;
    try {
      r = a(new ProgressCallback(this._proxy, e), n && t ? t.token : CancellationToken.None);
    } catch (o) {
      throw s(e), o;
    }
    return r.then(o => s(e), o => s(e)), r;
  }
  $acceptProgressCanceled(e) {
    const a = this._mapHandleToCancellationSource.get(e);
    a && (a.cancel(), this._mapHandleToCancellationSource.delete(e));
  }
};
function mergeProgress(e, a) {
  return e.message = a.message, typeof a.increment == "number" && (typeof e.increment == "number" ? e.increment += a.increment : e.increment = a.increment), e;
}
var ProgressCallback = class extends Progress {
  constructor(e, a) {
    super(n => this.throttledReport(n)), this._proxy = e, this._handle = a;
  }
  throttledReport(e) {
    this._proxy.$progressReport(this._handle, e);
  }
};
__decorate([throttle(100, (e, a) => mergeProgress(e, a), () => Object.create(null))], ProgressCallback.prototype, "throttledReport", null);
var _ExtHostQuickDiff = class Ls {
  constructor(a, n) {
    this.uriTransformer = n, this.providers = new Map(), this.proxy = a.getProxy(MainContext.MainThreadQuickDiff);
  }
  $provideOriginalResource(a, n, t) {
    const s = URI.revive(n),
      r = this.providers.get(a);
    return r ? asPromise(() => r.provideOriginalResource(s, t)).then(o => o || null) : Promise.resolve(null);
  }
  registerQuickDiffProvider(a, n, t, s) {
    const r = Ls.handlePool++;
    return this.providers.set(r, n), this.proxy.$registerQuickDiffProvider(r, DocumentSelector.from(a, this.uriTransformer), t, s, n.visible ?? !0), {
      dispose: () => {
        this.proxy.$unregisterQuickDiffProvider(r), this.providers.delete(r);
      }
    };
  }
};
_ExtHostQuickDiff.handlePool = 0;
var ExtHostQuickDiff = _ExtHostQuickDiff;
function createExtHostQuickOpen(e, a, n) {
  const t = e.getProxy(MainContext.MainThreadQuickOpen);
  class s {
    constructor(_, T) {
      this._sessions = new Map(), this._instances = 0, this._workspace = _, this._commands = T;
    }
    showQuickPick(_, T, v, g = CancellationToken.None) {
      this._onDidSelectItem = void 0;
      const h = Promise.resolve(T),
        S = ++this._instances,
        y = t.$show(S, {
          title: v?.title,
          placeHolder: v?.placeHolder,
          matchOnDescription: v?.matchOnDescription,
          matchOnDetail: v?.matchOnDetail,
          ignoreFocusLost: v?.ignoreFocusOut,
          canPickMany: v?.canPickMany
        }, g),
        A = {},
        C = y.then(() => A);
      return Promise.race([C, h]).then(M => {
        if (M === A) return;
        const b = isProposedApiEnabled(_, "quickPickItemTooltip");
        return h.then(U => {
          const G = [];
          for (let x = 0; x < U.length; x++) {
            const F = U[x];
            if (typeof F == "string") G.push({
              label: F,
              handle: x
            });else if (F.kind === QuickPickItemKind.Separator) G.push({
              type: "separator",
              label: F.label
            });else {
              F.tooltip && !b && console.warn(`Extension '${_.identifier.value}' uses a tooltip which is proposed API that is only available when running out of dev or with the following command line switch: --enable-proposed-api ${_.identifier.value}`);
              const V = F.iconPath ? m(F.iconPath) : void 0;
              G.push({
                label: F.label,
                iconPath: V?.iconPath,
                iconClass: V?.iconClass,
                description: F.description,
                detail: F.detail,
                picked: F.picked,
                alwaysShow: F.alwaysShow,
                tooltip: b ? MarkdownString3.fromStrict(F.tooltip) : void 0,
                resourceUri: F.resourceUri,
                handle: x
              });
            }
          }
          return v && typeof v.onDidSelectItem == "function" && (this._onDidSelectItem = x => {
            v.onDidSelectItem(U[x]);
          }), t.$setItems(S, G), y.then(x => {
            if (typeof x == "number") return U[x];
            if (Array.isArray(x)) return x.map(F => U[F]);
          });
        });
      }).then(void 0, M => {
        if (!isCancellationError(M)) return t.$setError(S, M), Promise.reject(M);
      });
    }
    $onItemSelected(_) {
      this._onDidSelectItem?.(_);
    }
    showInput(_, T = CancellationToken.None) {
      return this._validateInput = _?.validateInput, t.$input(_, typeof this._validateInput == "function", T).then(void 0, v => {
        if (!isCancellationError(v)) return Promise.reject(v);
      });
    }
    async $validateInput(_) {
      if (!this._validateInput) return;
      const T = await this._validateInput(_);
      if (!T || typeof T == "string") return T;
      let v;
      switch (T.severity) {
        case InputBoxValidationSeverity.Info:
          v = severity_default.Info;
          break;
        case InputBoxValidationSeverity.Warning:
          v = severity_default.Warning;
          break;
        case InputBoxValidationSeverity.Error:
          v = severity_default.Error;
          break;
        default:
          v = T.message ? severity_default.Error : severity_default.Ignore;
          break;
      }
      return {
        content: T.message,
        severity: v
      };
    }
    async showWorkspaceFolderPick(_, T = CancellationToken.None) {
      const v = await this._commands.executeCommand("_workbench.pickWorkspaceFolder", [_]);
      if (!v) return;
      const g = await this._workspace.getWorkspaceFolders2();
      if (g) return g.find(h => h.uri.toString() === v.uri.toString());
    }
    createQuickPick(_) {
      const T = new d(_, () => this._sessions.delete(T._id));
      return this._sessions.set(T._id, T), T;
    }
    createInputBox(_) {
      const T = new c(_, () => this._sessions.delete(T._id));
      return this._sessions.set(T._id, T), T;
    }
    $onDidChangeValue(_, T) {
      this._sessions.get(_)?._fireDidChangeValue(T);
    }
    $onDidAccept(_) {
      this._sessions.get(_)?._fireDidAccept();
    }
    $onDidChangeActive(_, T) {
      const v = this._sessions.get(_);
      v instanceof d && v._fireDidChangeActive(T);
    }
    $onDidChangeSelection(_, T) {
      const v = this._sessions.get(_);
      v instanceof d && v._fireDidChangeSelection(T);
    }
    $onDidTriggerButton(_, T) {
      this._sessions.get(_)?._fireDidTriggerButton(T);
    }
    $onDidTriggerItemButton(_, T, v) {
      const g = this._sessions.get(_);
      g instanceof d && g._fireDidTriggerItemButton(T, v);
    }
    $onDidHide(_) {
      this._sessions.get(_)?._fireDidHide();
    }
  }
  class r {
    constructor(_, T) {
      this._extension = _, this._onDidDispose = T, this._id = d._nextId++, this._visible = !1, this._expectingHide = !1, this._enabled = !0, this._busy = !1, this._ignoreFocusOut = !0, this._value = "", this._valueSelection = void 0, this._buttons = [], this._handlesToButtons = new Map(), this._onDidAcceptEmitter = new Emitter(), this._onDidChangeValueEmitter = new Emitter(), this._onDidTriggerButtonEmitter = new Emitter(), this._onDidHideEmitter = new Emitter(), this._pendingUpdate = {
        id: this._id
      }, this._disposed = !1, this._disposables = new DisposableStore(), this.onDidChangeValue = this._onDidChangeValueEmitter.event, this.onDidAccept = this._onDidAcceptEmitter.event, this.onDidTriggerButton = this._onDidTriggerButtonEmitter.event, this.onDidHide = this._onDidHideEmitter.event, this._disposables.add(this._onDidTriggerButtonEmitter), this._disposables.add(this._onDidHideEmitter), this._disposables.add(this._onDidAcceptEmitter), this._disposables.add(this._onDidChangeValueEmitter);
    }
    get title() {
      return this._title;
    }
    set title(_) {
      this._title = _, this.update({
        title: _
      });
    }
    get step() {
      return this._steps;
    }
    set step(_) {
      this._steps = _, this.update({
        step: _
      });
    }
    get totalSteps() {
      return this._totalSteps;
    }
    set totalSteps(_) {
      this._totalSteps = _, this.update({
        totalSteps: _
      });
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(_) {
      this._enabled = _, this.update({
        enabled: _
      });
    }
    get busy() {
      return this._busy;
    }
    set busy(_) {
      this._busy = _, this.update({
        busy: _
      });
    }
    get ignoreFocusOut() {
      return this._ignoreFocusOut;
    }
    set ignoreFocusOut(_) {
      this._ignoreFocusOut = _, this.update({
        ignoreFocusOut: _
      });
    }
    get value() {
      return this._value;
    }
    set value(_) {
      this._value = _, this.update({
        value: _
      });
    }
    get valueSelection() {
      return this._valueSelection;
    }
    set valueSelection(_) {
      this._valueSelection = _, this.update({
        valueSelection: _
      });
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(_) {
      this._placeholder = _, this.update({
        placeholder: _
      });
    }
    get buttons() {
      return this._buttons;
    }
    set buttons(_) {
      this._buttons = _.slice(), this._handlesToButtons.clear(), _.forEach((T, v) => {
        const g = T === QuickInputButtons.Back ? -1 : v;
        this._handlesToButtons.set(g, T);
      }), this.update({
        buttons: _.map((T, v) => ({
          ...m(T.iconPath),
          tooltip: T.tooltip,
          handle: T === QuickInputButtons.Back ? -1 : v,
          location: T.location,
          toggle: typeof T.toggle == "object" && typeof T.toggle.checked == "boolean" ? {
            checked: T.toggle.checked
          } : void 0
        }))
      });
    }
    show() {
      this._visible = !0, this._expectingHide = !0, this.update({
        visible: !0
      });
    }
    hide() {
      this._visible = !1, this.update({
        visible: !1
      });
    }
    _fireDidAccept() {
      this._onDidAcceptEmitter.fire();
    }
    _fireDidChangeValue(_) {
      this._value = _, this._onDidChangeValueEmitter.fire(_);
    }
    _fireDidTriggerButton(_) {
      const T = this._handlesToButtons.get(_);
      T && this._onDidTriggerButtonEmitter.fire(T);
    }
    _fireDidHide() {
      this._expectingHide && (this._expectingHide = this._visible, this._onDidHideEmitter.fire());
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._fireDidHide(), this._disposables.dispose(), this._updateTimeout && (clearTimeout(this._updateTimeout), this._updateTimeout = void 0), this._onDidDispose(), t.$dispose(this._id));
    }
    update(_) {
      if (!this._disposed) {
        for (const T of Object.keys(_)) {
          const v = _[T];
          this._pendingUpdate[T] = v === void 0 ? null : v;
        }
        "visible" in this._pendingUpdate ? (this._updateTimeout && (clearTimeout(this._updateTimeout), this._updateTimeout = void 0), this.dispatchUpdate()) : this._visible && !this._updateTimeout && (this._updateTimeout = setTimeout(() => {
          this._updateTimeout = void 0, this.dispatchUpdate();
        }, 0));
      }
    }
    dispatchUpdate() {
      t.$createOrUpdate(this._pendingUpdate), this._pendingUpdate = {
        id: this._id
      };
    }
  }
  r._nextId = 1;
  function o(u) {
    if (u instanceof ThemeIcon2) return {
      id: u.id
    };
    const _ = l(u),
      T = i(u);
    return {
      dark: typeof _ == "string" ? URI.file(_) : _,
      light: typeof T == "string" ? URI.file(T) : T
    };
  }
  function i(u) {
    return typeof u == "object" && "light" in u ? u.light : u;
  }
  function l(u) {
    return typeof u == "object" && "dark" in u ? u.dark : u;
  }
  function m(u) {
    const _ = o(u);
    let T, v;
    return "id" in _ ? v = ThemeIcon.asClassName(_) : T = _, {
      iconPath: T,
      iconClass: v
    };
  }
  class d extends r {
    constructor(_, T) {
      super(_, T), this._items = [], this._handlesToItems = new Map(), this._itemsToHandles = new Map(), this._canSelectMany = !1, this._matchOnDescription = !0, this._matchOnDetail = !0, this._sortByLabel = !0, this._keepScrollPosition = !1, this._activeItems = [], this._onDidChangeActiveEmitter = new Emitter(), this._selectedItems = [], this._onDidChangeSelectionEmitter = new Emitter(), this._onDidTriggerItemButtonEmitter = new Emitter(), this.onDidChangeActive = this._onDidChangeActiveEmitter.event, this.onDidChangeSelection = this._onDidChangeSelectionEmitter.event, this.onDidTriggerItemButton = this._onDidTriggerItemButtonEmitter.event, this._disposables.add(this._onDidChangeActiveEmitter), this._disposables.add(this._onDidChangeSelectionEmitter), this._disposables.add(this._onDidTriggerItemButtonEmitter), this.update({
        type: "quickPick"
      });
    }
    get items() {
      return this._items;
    }
    set items(_) {
      this._items = _.slice(), this._handlesToItems.clear(), this._itemsToHandles.clear(), _.forEach((g, h) => {
        this._handlesToItems.set(h, g), this._itemsToHandles.set(g, h);
      });
      const T = isProposedApiEnabled(this._extension, "quickPickItemTooltip"),
        v = [];
      for (let g = 0; g < _.length; g++) {
        const h = _[g];
        if (h.kind === QuickPickItemKind.Separator) v.push({
          type: "separator",
          label: h.label
        });else {
          h.tooltip && !T && console.warn(`Extension '${this._extension.identifier.value}' uses a tooltip which is proposed API that is only available when running out of dev or with the following command line switch: --enable-proposed-api ${this._extension.identifier.value}`);
          const S = h.iconPath ? m(h.iconPath) : void 0;
          v.push({
            handle: g,
            label: h.label,
            iconPath: S?.iconPath,
            iconClass: S?.iconClass,
            description: h.description,
            detail: h.detail,
            picked: h.picked,
            alwaysShow: h.alwaysShow,
            tooltip: T ? MarkdownString3.fromStrict(h.tooltip) : void 0,
            resourceUri: h.resourceUri,
            buttons: h.buttons?.map((y, A) => ({
              ...m(y.iconPath),
              tooltip: y.tooltip,
              handle: A,
              location: y.location,
              toggle: typeof y.toggle == "object" && typeof y.toggle.checked == "boolean" ? {
                checked: y.toggle.checked
              } : void 0
            }))
          });
        }
      }
      this.update({
        items: v
      });
    }
    get canSelectMany() {
      return this._canSelectMany;
    }
    set canSelectMany(_) {
      this._canSelectMany = _, this.update({
        canSelectMany: _
      });
    }
    get matchOnDescription() {
      return this._matchOnDescription;
    }
    set matchOnDescription(_) {
      this._matchOnDescription = _, this.update({
        matchOnDescription: _
      });
    }
    get matchOnDetail() {
      return this._matchOnDetail;
    }
    set matchOnDetail(_) {
      this._matchOnDetail = _, this.update({
        matchOnDetail: _
      });
    }
    get sortByLabel() {
      return this._sortByLabel;
    }
    set sortByLabel(_) {
      this._sortByLabel = _, this.update({
        sortByLabel: _
      });
    }
    get prompt() {
      return this._prompt;
    }
    set prompt(_) {
      this._prompt = _, this.update({
        prompt: _
      });
    }
    get keepScrollPosition() {
      return this._keepScrollPosition;
    }
    set keepScrollPosition(_) {
      this._keepScrollPosition = _, this.update({
        keepScrollPosition: _
      });
    }
    get activeItems() {
      return this._activeItems;
    }
    set activeItems(_) {
      this._activeItems = _.filter(T => this._itemsToHandles.has(T)), this.update({
        activeItems: this._activeItems.map(T => this._itemsToHandles.get(T))
      });
    }
    get selectedItems() {
      return this._selectedItems;
    }
    set selectedItems(_) {
      this._selectedItems = _.filter(T => this._itemsToHandles.has(T)), this.update({
        selectedItems: this._selectedItems.map(T => this._itemsToHandles.get(T))
      });
    }
    _fireDidChangeActive(_) {
      const T = coalesce(_.map(v => this._handlesToItems.get(v)));
      this._activeItems = T, this._onDidChangeActiveEmitter.fire(T);
    }
    _fireDidChangeSelection(_) {
      const T = coalesce(_.map(v => this._handlesToItems.get(v)));
      this._selectedItems = T, this._onDidChangeSelectionEmitter.fire(T);
    }
    _fireDidTriggerItemButton(_, T) {
      const v = this._handlesToItems.get(_);
      if (!v || !v.buttons || !v.buttons.length) return;
      const g = v.buttons[T];
      g && this._onDidTriggerItemButtonEmitter.fire({
        button: g,
        item: v
      });
    }
  }
  class c extends r {
    constructor(_, T) {
      super(_, T), this._password = !1, this.update({
        type: "inputBox"
      });
    }
    get password() {
      return this._password;
    }
    set password(_) {
      this._password = _, this.update({
        password: _
      });
    }
    get prompt() {
      return this._prompt;
    }
    set prompt(_) {
      this._prompt = _, this.update({
        prompt: _
      });
    }
    get validationMessage() {
      return this._validationMessage;
    }
    set validationMessage(_) {
      this._validationMessage = _, _ ? typeof _ == "string" ? this.update({
        validationMessage: _,
        severity: severity_default.Error
      }) : this.update({
        validationMessage: _.message,
        severity: _.severity ?? severity_default.Error
      }) : this.update({
        validationMessage: void 0,
        severity: severity_default.Ignore
      });
    }
  }
  return new s(a, n);
}
var intlFileNameCollatorBaseNumeric = new Lazy(() => {
    const e = new Intl.Collator(void 0, {
      numeric: !0,
      sensitivity: "base"
    });
    return {
      collator: e,
      collatorIsNumeric: e.resolvedOptions().numeric
    };
  }),
  intlFileNameCollatorNumeric = new Lazy(() => ({
    collator: new Intl.Collator(void 0, {
      numeric: !0
    })
  })),
  intlFileNameCollatorNumericCaseInsensitive = new Lazy(() => ({
    collator: new Intl.Collator(void 0, {
      numeric: !0,
      sensitivity: "accent"
    })
  }));
function compareFileNames(e, a, n = !1) {
  const t = e || "",
    s = a || "",
    r = intlFileNameCollatorBaseNumeric.value.collator.compare(t, s);
  return intlFileNameCollatorBaseNumeric.value.collatorIsNumeric && r === 0 && t !== s ? t < s ? -1 : 1 : r;
}
function comparePathComponents(e, a, n = !1) {
  return n || (e = e && e.toLowerCase(), a = a && a.toLowerCase()), e === a ? 0 : e < a ? -1 : 1;
}
function comparePaths(e, a, n = !1) {
  const t = e.split(sep),
    s = a.split(sep),
    r = t.length - 1,
    o = s.length - 1;
  let i, l;
  for (let m = 0;; m++) {
    if (i = r === m, l = o === m, i && l) return compareFileNames(t[m], s[m], n);
    if (i) return -1;
    if (l) return 1;
    const d = comparePathComponents(t[m], s[m], n);
    if (d !== 0) return d;
  }
}
function structuralEquals(e, a) {
  if (e === a) return !0;
  if (Array.isArray(e) && Array.isArray(a)) {
    if (e.length !== a.length) return !1;
    for (let n = 0; n < e.length; n++) if (!structuralEquals(e[n], a[n])) return !1;
    return !0;
  }
  if (e && typeof e == "object" && a && typeof a == "object" && Object.getPrototypeOf(e) === Object.prototype && Object.getPrototypeOf(a) === Object.prototype) {
    const n = e,
      t = a,
      s = Object.keys(n),
      r = Object.keys(t),
      o = new Set(r);
    if (s.length !== r.length) return !1;
    for (const i of s) if (!o.has(i) || !structuralEquals(n[i], t[i])) return !1;
    return !0;
  }
  return !1;
}
var __typeError4 = e => {
    throw TypeError(e);
  },
  __param3 = (e, a) => (n, t) => a(n, t, e),
  __accessCheck2 = (e, a, n) => a.has(e) || __typeError4("Cannot " + n),
  __privateGet2 = (e, a, n) => (__accessCheck2(e, a, "read from private field"), n ? n.call(e) : a.get(e)),
  __privateAdd2 = (e, a, n) => a.has(e) ? __typeError4("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(e) : a.set(e, n),
  __privateSet2 = (e, a, n, t) => (__accessCheck2(e, a, "write to private field"), t ? t.call(e, n) : a.set(e, n), n),
  _proxy;
function isUri3(e) {
  return e instanceof URI;
}
function uriEquals(e, a) {
  return e.scheme === Schemas.file && a.scheme === Schemas.file && isLinux ? e.toString() === a.toString() : e.toString().toLowerCase() === a.toString().toLowerCase();
}
function getIconResource(e) {
  if (e) return typeof e.iconPath == "string" ? URI.file(e.iconPath) : URI.isUri(e.iconPath) || ThemeIcon.isThemeIcon(e.iconPath) ? e.iconPath : void 0;
}
function toLeanUriComponents(e) {
  const a = {
    $mid: MarshalledId.Uri,
    scheme: e.scheme,
    path: e.path
  };
  return e.authority && (a.authority = e.authority), e.query && (a.query = e.query), e.fragment && (a.fragment = e.fragment), a;
}
function getHistoryItemIconDto(e) {
  if (e) {
    if (URI.isUri(e)) return e;
    if (ThemeIcon.isThemeIcon(e)) return e;
    {
      const a = e;
      return {
        light: a.light,
        dark: a.dark
      };
    }
  } else return;
}
function toSCMHistoryItemDto(e) {
  const a = getHistoryItemIconDto(e.authorIcon),
    n = e.references?.map(t => ({
      ...t,
      icon: getHistoryItemIconDto(t.icon)
    }));
  return {
    ...e,
    authorIcon: a,
    references: n
  };
}
function toSCMHistoryItemRefDto(e) {
  return e ? {
    ...e,
    icon: getHistoryItemIconDto(e.icon)
  } : void 0;
}
function compareResourceThemableDecorations(e, a) {
  if (!e.iconPath && !a.iconPath) return 0;
  if (e.iconPath) {
    if (!a.iconPath) return 1;
  } else return -1;
  const n = typeof e.iconPath == "string" ? e.iconPath : URI.isUri(e.iconPath) ? e.iconPath.fsPath : e.iconPath.id,
    t = typeof a.iconPath == "string" ? a.iconPath : URI.isUri(a.iconPath) ? a.iconPath.fsPath : a.iconPath.id;
  return comparePaths(n, t);
}
function compareResourceStatesDecorations(e, a) {
  let n = 0;
  if (e.strikeThrough !== a.strikeThrough) return e.strikeThrough ? 1 : -1;
  if (e.faded !== a.faded) return e.faded ? 1 : -1;
  if (e.tooltip !== a.tooltip) return (e.tooltip || "").localeCompare(a.tooltip || "");
  if (n = compareResourceThemableDecorations(e, a), n !== 0) return n;
  if (e.light && a.light) n = compareResourceThemableDecorations(e.light, a.light);else {
    if (e.light) return 1;
    if (a.light) return -1;
  }
  if (n !== 0) return n;
  if (e.dark && a.dark) n = compareResourceThemableDecorations(e.dark, a.dark);else {
    if (e.dark) return 1;
    if (a.dark) return -1;
  }
  return n;
}
function compareCommands(e, a) {
  if (e.command !== a.command) return e.command < a.command ? -1 : 1;
  if (e.title !== a.title) return e.title < a.title ? -1 : 1;
  if (e.tooltip !== a.tooltip) {
    if (e.tooltip !== void 0 && a.tooltip !== void 0) return e.tooltip < a.tooltip ? -1 : 1;
    if (e.tooltip !== void 0) return 1;
    if (a.tooltip !== void 0) return -1;
  }
  if (e.arguments === a.arguments) return 0;
  if (e.arguments) {
    if (a.arguments) {
      if (e.arguments.length !== a.arguments.length) return e.arguments.length - a.arguments.length;
    } else return 1;
  } else return -1;
  for (let n = 0; n < e.arguments.length; n++) {
    const t = e.arguments[n],
      s = a.arguments[n];
    if (t !== s && !(isUri3(t) && isUri3(s) && uriEquals(t, s))) return t < s ? -1 : 1;
  }
  return 0;
}
function compareResourceStates(e, a) {
  let n = comparePaths(e.resourceUri.fsPath, a.resourceUri.fsPath, !0);
  if (n !== 0) return n;
  if (e.command && a.command) n = compareCommands(e.command, a.command);else {
    if (e.command) return 1;
    if (a.command) return -1;
  }
  if (n !== 0) return n;
  if (e.decorations && a.decorations) n = compareResourceStatesDecorations(e.decorations, a.decorations);else {
    if (e.decorations) return 1;
    if (a.decorations) return -1;
  }
  if (n !== 0) return n;
  if (e.multiFileDiffEditorModifiedUri && a.multiFileDiffEditorModifiedUri) n = comparePaths(e.multiFileDiffEditorModifiedUri.fsPath, a.multiFileDiffEditorModifiedUri.fsPath, !0);else {
    if (e.multiFileDiffEditorModifiedUri) return 1;
    if (a.multiFileDiffEditorModifiedUri) return -1;
  }
  if (n !== 0) return n;
  if (e.multiDiffEditorOriginalUri && a.multiDiffEditorOriginalUri) n = comparePaths(e.multiDiffEditorOriginalUri.fsPath, a.multiDiffEditorOriginalUri.fsPath, !0);else {
    if (e.multiDiffEditorOriginalUri) return 1;
    if (a.multiDiffEditorOriginalUri) return -1;
  }
  return n;
}
function compareArgs(e, a) {
  for (let n = 0; n < e.length; n++) if (e[n] !== a[n]) return !1;
  return !0;
}
function commandEquals(e, a) {
  return e.command === a.command && e.title === a.title && e.tooltip === a.tooltip && (e.arguments && a.arguments ? compareArgs(e.arguments, a.arguments) : e.arguments === a.arguments);
}
function commandListEquals(e, a) {
  return equals(e, a, commandEquals);
}