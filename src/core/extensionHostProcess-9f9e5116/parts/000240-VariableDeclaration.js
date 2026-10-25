var Ode = class sTe extends pe {
  constructor(n, a, r) {
    super(), this._cell = a, this._proxy = r, this._handle = sTe.HANDLE++, this._onDidChangeState = this._register(new w()), this.onDidChangeState = this._onDidChangeState.event, this._state = 0, this._tokenSource = this._register(new on()), this._collector = new Zlt(10, s => this.update(s)), this._executionOrder = a.internalMetadata.executionOrder, this._proxy.$createExecution(this._handle, n, this._cell.notebook.uri, this._cell.handle);
  }
  get state() {
    return this._state;
  }
  cancel() {
    this._tokenSource.cancel();
  }
  async updateSoon(n) {
    await this._collector.addItem(n);
  }
  async update(n) {
    const a = Array.isArray(n) ? n : [n];
    return this._proxy.$updateExecution(this._handle, new Aa(a));
  }
  verifyStateForOutput() {
    if (this._state === 0) throw new Error("Must call start before modifying cell output");
    if (this._state === 2) throw new Error("Cannot modify cell output after calling resolve");
  }
  cellIndexToHandle(n) {
    let a = this._cell;
    if (n && (a = this._cell.notebook.getCellFromApiCell(n)), !a) throw new Error("INVALID cell");
    return a.handle;
  }
  validateAndConvertOutputs(n) {
    return n.map(a => {
      const r = xE.ensureUniqueMimeTypes(a.items, !0);
      return r === a.items ? Gi.from(a) : Gi.from({
        items: r,
        id: a.id,
        metadata: a.metadata
      });
    });
  }
  async updateOutputs(n, a, r) {
    const s = this.cellIndexToHandle(a),
      o = this.validateAndConvertOutputs(As(n));
    return this.updateSoon({
      editType: rk.Output,
      cellHandle: s,
      append: r,
      outputs: o
    });
  }
  async updateOutputItems(n, a, r) {
    return n = xE.ensureUniqueMimeTypes(As(n), !0), this.updateSoon({
      editType: rk.OutputItems,
      items: n.map(wd.from),
      outputId: a.id,
      append: r
    });
  }
  asApiObject() {
    const n = this;
    return Object.freeze({
      get token() {
        return n._tokenSource.token;
      },
      get cell() {
        return n._cell.apiCell;
      },
      get executionOrder() {
        return n._executionOrder;
      },
      set executionOrder(r) {
        n._executionOrder = r, n.update([{
          editType: rk.ExecutionState,
          executionOrder: n._executionOrder
        }]);
      },
      start(r) {
        if (n._state === 2 || n._state === 1) throw new Error("Cannot call start again");
        n._state = 1, n._onDidChangeState.fire(), n.update({
          editType: rk.ExecutionState,
          runStartTime: r
        });
      },
      end(r, s, o) {
        if (n._state === 2) throw new Error("Cannot call resolve twice");
        n._state = 2, n._onDidChangeState.fire(), n._collector.flush();
        const i = Jlt(o);
        n._proxy.$completeExecution(n._handle, new Aa({
          runEndTime: s,
          lastRunSuccess: r,
          error: i
        }));
      },
      clearOutput(r) {
        return n.verifyStateForOutput(), n.updateOutputs([], r, !1);
      },
      appendOutput(r, s) {
        return n.verifyStateForOutput(), n.updateOutputs(r, s, !0);
      },
      replaceOutput(r, s) {
        return n.verifyStateForOutput(), n.updateOutputs(r, s, !1);
      },
      appendOutputItems(r, s) {
        return n.verifyStateForOutput(), n.updateOutputItems(r, s, !0);
      },
      replaceOutputItems(r, s) {
        return n.verifyStateForOutput(), n.updateOutputItems(r, s, !1);
      }
    });
  }
};
Ode.HANDLE = 0;
var Xlt = Ode;
function Jlt(e) {
  const n = s => s ? {
      startLineNumber: s.start.line,
      startColumn: s.start.character,
      endLineNumber: s.end.line,
      endColumn: s.end.character
    } : void 0,
    a = s => ({
      uri: s.uri,
      position: s.position,
      label: s.label
    });
  return e ? {
    name: e.name,
    message: e.message,
    stack: e.stack instanceof Array ? e.stack.map(s => a(s)) : e.stack,
    location: n(e.location),
    uri: e.uri
  } : void 0;
}
var Pde = class oTe extends pe {
  constructor(n, a, r) {
    super(), this._notebook = a, this._proxy = r, this._handle = oTe.HANDLE++, this._onDidChangeState = this._register(new w()), this.onDidChangeState = this._onDidChangeState.event, this._state = 0, this._tokenSource = this._register(new on()), this._proxy.$createNotebookExecution(this._handle, n, this._notebook.uri);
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
Pde.HANDLE = 0;
var Qlt = Pde,
  Zlt = class {
    constructor(e, n) {
      this.delay = e, this.callback = n, this.batch = [], this.startedTimer = Date.now();
    }
    addItem(e) {
      return this.batch.push(e), this.currentDeferred || (this.currentDeferred = new Co(), this.startedTimer = Date.now(), qa(this.delay).then(() => this.flush())), Date.now() - this.startedTimer > this.delay ? this.flush() : this.currentDeferred.p;
    }
    flush() {
      if (this.batch.length === 0 || !this.currentDeferred) return Promise.resolve();
      const e = this.currentDeferred;
      this.currentDeferred = void 0;
      const n = this.batch;
      return this.batch = [], this.callback(n).finally(() => e.complete());
    }
  };
function fI(e, n) {
  return `${e.value}/${n}`;
}
T();
var emt = class {
  constructor(e, n) {
    this._extHostNotebook = n, this._rendererMessageEmitters = new Map(), this.proxy = e.getProxy(Te.MainThreadNotebookRenderers);
  }
  $postRendererMessage(e, n, a) {
    const r = this._extHostNotebook.getEditorById(e);
    this._rendererMessageEmitters.get(n)?.fire({
      editor: r.apiEditor,
      message: a
    });
  }
  createRendererMessaging(e, n) {
    if (!e.contributes?.notebookRenderer?.some(r => r.id === n)) throw new Error(`Extensions may only call createRendererMessaging() for renderers they contribute (got ${n})`);
    return {
      onDidReceiveMessage: (r, s, o) => this.getOrCreateEmitterFor(n).event(r, s, o),
      postMessage: (r, s) => {
        GG.apiEditorsToExtHost.has(r) && ([r, s] = [s, r]);
        const o = s && GG.apiEditorsToExtHost.get(s);
        return this.proxy.$postMessage(o?.id, n, r);
      }
    };
  }
  getOrCreateEmitterFor(e) {
    let n = this._rendererMessageEmitters.get(e);
    return n || (n = new w({
      onDidRemoveLastListener: () => {
        n?.dispose(), this._rendererMessageEmitters.delete(e);
      }
    }), this._rendererMessageEmitters.set(e, n), n);
  }
};
T();
var bde = _e("extHostProcessMonitor");
T();
var nmt = class {
  constructor(e) {
    this.handlers = new Map(), this.proxy = e.getProxy(Te.MainThreadProfileContentHandlers);
  }
  registerProfileContentHandler(e, n, a) {
    if (Q(e, "profileContentHandlers"), this.handlers.has(n)) throw new Error(`Handler with id '${n}' already registered`);
    return this.handlers.set(n, a), this.proxy.$registerProfileContentHandler(n, a.name, a.description, e.identifier.value), de(() => {
      this.handlers.delete(n), this.proxy.$unregisterProfileContentHandler(n);
    });
  }
  async $saveProfile(e, n, a, r) {
    const s = this.handlers.get(e);
    if (!s) throw new Error(`Unknown handler with id: ${e}`);
    return s.saveProfile(n, a, r);
  }
  async $readProfile(e, n, a) {
    const r = this.handlers.get(e);
    if (!r) throw new Error(`Unknown handler with id: ${e}`);
    return r.readProfile(Ke(n) ? n : A.revive(n), a);
  }
};
T();
var amt = class {
  constructor(e) {
    this._handles = 0, this._mapHandleToCancellationSource = new Map(), this._proxy = e;
  }
  async withProgress(e, n, a) {
    const r = this._handles++,
      {
        title: s,
        location: o,
        cancellable: i
      } = n,
      l = {
        label: e.displayName || e.name,
        id: e.identifier.value
      };
    return this._proxy.$startProgress(r, {
      location: oP.from(o),
      title: s,
      source: l,
      cancellable: i
    }, e.isUnderDevelopment ? void 0 : e.identifier.value).catch(rB), this._withProgress(r, a, !!i);
  }
  _withProgress(e, n, a) {
    let r;
    a && (r = new on(), this._mapHandleToCancellationSource.set(e, r));
    const s = i => {
      this._proxy.$progressEnd(i), this._mapHandleToCancellationSource.delete(i), r?.dispose();
    };
    let o;
    try {
      o = n(new Dde(this._proxy, e), a && r ? r.token : Cn.None);
    } catch (i) {
      throw s(e), i;
    }
    return o.then(i => s(e), i => s(e)), o;
  }
  $acceptProgressCanceled(e) {
    const n = this._mapHandleToCancellationSource.get(e);
    n && (n.cancel(), this._mapHandleToCancellationSource.delete(e));
  }
};
function tmt(e, n) {
  return e.message = n.message, typeof n.increment == "number" && (typeof e.increment == "number" ? e.increment += n.increment : e.increment = n.increment), e;
}
var Dde = class extends W9 {
  constructor(e, n) {
    super(a => this.throttledReport(a)), this._proxy = e, this._handle = n;
  }
  throttledReport(e) {
    this._proxy.$progressReport(this._handle, e);
  }
};
J([Kfe(100, (e, n) => tmt(e, n), () => Object.create(null))], Dde.prototype, "throttledReport", null), T();
var Ude = class iTe {
  constructor(n, a) {
    this.uriTransformer = a, this.providers = new Map(), this.proxy = n.getProxy(Te.MainThreadQuickDiff);
  }
  $provideOriginalResource(n, a, r) {
    const s = A.revive(a),
      o = this.providers.get(n);
    return o ? at(() => o.provideOriginalResource(s, r)).then(i => i || null) : Promise.resolve(null);
  }
  registerQuickDiffProvider(n, a, r, s) {
    const o = iTe.handlePool++;
    return this.providers.set(o, a), this.proxy.$registerQuickDiffProvider(o, Id.from(n, this.uriTransformer), r, s, a.visible ?? !0), {
      dispose: () => {
        this.proxy.$unregisterQuickDiffProvider(o), this.providers.delete(o);
      }
    };
  }
};
Ude.handlePool = 0;
var rmt = Ude;
T();
function smt(e, n, a) {
  const r = e.getProxy(Te.MainThreadQuickOpen);
  class s {
    constructor(g, v) {
      this._sessions = new Map(), this._instances = 0, this._workspace = g, this._commands = v;
    }
    showQuickPick(g, v, R, E = Cn.None) {
      this._onDidSelectItem = void 0;
      const S = Promise.resolve(v),
        C = ++this._instances,
        I = r.$show(C, {
          title: R?.title,
          placeHolder: R?.placeHolder,
          matchOnDescription: R?.matchOnDescription,
          matchOnDetail: R?.matchOnDetail,
          ignoreFocusLost: R?.ignoreFocusOut,
          canPickMany: R?.canPickMany
        }, E),
        M = {},
        N = I.then(() => M);
      return Promise.race([N, S]).then(U => {
        if (U === M) return;
        const B = rt(g, "quickPickItemTooltip");
        return S.then(q => {
          const H = [];
          for (let W = 0; W < q.length; W++) {
            const ee = q[W];
            if (typeof ee == "string") H.push({
              label: ee,
              handle: W
            });else if (ee.kind === wE.Separator) H.push({
              type: "separator",
              label: ee.label
            });else {
              ee.tooltip && !B && console.warn(`Extension '${g.identifier.value}' uses a tooltip which is proposed API that is only available when running out of dev or with the following command line switch: --enable-proposed-api ${g.identifier.value}`);
              const re = ee.iconPath ? d(ee.iconPath) : void 0;
              H.push({
                label: ee.label,
                iconPath: re?.iconPath,
                iconClass: re?.iconClass,
                description: ee.description,
                detail: ee.detail,
                picked: ee.picked,
                alwaysShow: ee.alwaysShow,
                tooltip: B ? fn.fromStrict(ee.tooltip) : void 0,
                resourceUri: ee.resourceUri,
                handle: W
              });
            }
          }
          return R && typeof R.onDidSelectItem == "function" && (this._onDidSelectItem = W => {
            R.onDidSelectItem(q[W]);
          }), r.$setItems(C, H), I.then(W => {
            if (typeof W == "number") return q[W];
            if (Array.isArray(W)) return W.map(ee => q[ee]);
          });
        });
      }).then(void 0, U => {
        if (!qt(U)) return r.$setError(C, U), Promise.reject(U);
      });
    }
    $onItemSelected(g) {
      this._onDidSelectItem?.(g);
    }
    showInput(g, v = Cn.None) {
      return this._validateInput = g?.validateInput, r.$input(g, typeof this._validateInput == "function", v).then(void 0, R => {
        if (!qt(R)) return Promise.reject(R);
      });
    }
    async $validateInput(g) {
      if (!this._validateInput) return;
      const v = await this._validateInput(g);
      if (!v || typeof v == "string") return v;
      let R;
      switch (v.severity) {
        case O_.Info:
          R = na.Info;
          break;
        case O_.Warning:
          R = na.Warning;
          break;
        case O_.Error:
          R = na.Error;
          break;
        default:
          R = v.message ? na.Error : na.Ignore;
          break;
      }
      return {
        content: v.message,
        severity: R
      };
    }
    async showWorkspaceFolderPick(g, v = Cn.None) {
      const R = await this._commands.executeCommand("_workbench.pickWorkspaceFolder", [g]);
      if (!R) return;
      const E = await this._workspace.getWorkspaceFolders2();
      if (E) return E.find(S => S.uri.toString() === R.uri.toString());
    }
    createQuickPick(g) {
      const v = new u(g, () => this._sessions.delete(v._id));
      return this._sessions.set(v._id, v), v;
    }
    createInputBox(g) {
      const v = new p(g, () => this._sessions.delete(v._id));
      return this._sessions.set(v._id, v), v;
    }
    $onDidChangeValue(g, v) {
      this._sessions.get(g)?._fireDidChangeValue(v);
    }
    $onDidAccept(g) {
      this._sessions.get(g)?._fireDidAccept();
    }
    $onDidChangeActive(g, v) {
      const R = this._sessions.get(g);
      R instanceof u && R._fireDidChangeActive(v);
    }
    $onDidChangeSelection(g, v) {
      const R = this._sessions.get(g);
      R instanceof u && R._fireDidChangeSelection(v);
    }
    $onDidTriggerButton(g, v) {
      this._sessions.get(g)?._fireDidTriggerButton(v);
    }
    $onDidTriggerItemButton(g, v, R) {
      const E = this._sessions.get(g);
      E instanceof u && E._fireDidTriggerItemButton(v, R);
    }
    $onDidHide(g) {
      this._sessions.get(g)?._fireDidHide();
    }
  }
  class o {
    constructor(g, v) {
      this._extension = g, this._onDidDispose = v, this._id = u._nextId++, this._visible = !1, this._expectingHide = !1, this._enabled = !0, this._busy = !1, this._ignoreFocusOut = !0, this._value = "", this._valueSelection = void 0, this._buttons = [], this._handlesToButtons = new Map(), this._onDidAcceptEmitter = new w(), this._onDidChangeValueEmitter = new w(), this._onDidTriggerButtonEmitter = new w(), this._onDidHideEmitter = new w(), this._pendingUpdate = {
        id: this._id
      }, this._disposed = !1, this._disposables = new ke(), this.onDidChangeValue = this._onDidChangeValueEmitter.event, this.onDidAccept = this._onDidAcceptEmitter.event, this.onDidTriggerButton = this._onDidTriggerButtonEmitter.event, this.onDidHide = this._onDidHideEmitter.event, this._disposables.add(this._onDidTriggerButtonEmitter), this._disposables.add(this._onDidHideEmitter), this._disposables.add(this._onDidAcceptEmitter), this._disposables.add(this._onDidChangeValueEmitter);
    }
    get title() {
      return this._title;
    }
    set title(g) {
      this._title = g, this.update({
        title: g
      });
    }
    get step() {
      return this._steps;
    }
    set step(g) {
      this._steps = g, this.update({
        step: g
      });
    }
    get totalSteps() {
      return this._totalSteps;
    }
    set totalSteps(g) {
      this._totalSteps = g, this.update({
        totalSteps: g
      });
    }
    get enabled() {
      return this._enabled;
    }
    set enabled(g) {
      this._enabled = g, this.update({
        enabled: g
      });
    }
    get busy() {
      return this._busy;
    }
    set busy(g) {
      this._busy = g, this.update({
        busy: g
      });
    }
    get ignoreFocusOut() {
      return this._ignoreFocusOut;
    }
    set ignoreFocusOut(g) {
      this._ignoreFocusOut = g, this.update({
        ignoreFocusOut: g
      });
    }
    get value() {
      return this._value;
    }
    set value(g) {
      this._value = g, this.update({
        value: g
      });
    }
    get valueSelection() {
      return this._valueSelection;
    }
    set valueSelection(g) {
      this._valueSelection = g, this.update({
        valueSelection: g
      });
    }
    get placeholder() {
      return this._placeholder;
    }
    set placeholder(g) {
      this._placeholder = g, this.update({
        placeholder: g
      });
    }
    get buttons() {
      return this._buttons;
    }
    set buttons(g) {
      this._buttons = g.slice(), this._handlesToButtons.clear(), g.forEach((v, R) => {
        const E = v === Sd.Back ? -1 : R;
        this._handlesToButtons.set(E, v);
      }), this.update({
        buttons: g.map((v, R) => ({
          ...d(v.iconPath),
          tooltip: v.tooltip,
          handle: v === Sd.Back ? -1 : R,
          location: v.location,
          toggle: typeof v.toggle == "object" && typeof v.toggle.checked == "boolean" ? {
            checked: v.toggle.checked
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
    _fireDidChangeValue(g) {
      this._value = g, this._onDidChangeValueEmitter.fire(g);
    }
    _fireDidTriggerButton(g) {
      const v = this._handlesToButtons.get(g);
      v && this._onDidTriggerButtonEmitter.fire(v);
    }
    _fireDidHide() {
      this._expectingHide && (this._expectingHide = this._visible, this._onDidHideEmitter.fire());
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._fireDidHide(), this._disposables.dispose(), this._updateTimeout && (clearTimeout(this._updateTimeout), this._updateTimeout = void 0), this._onDidDispose(), r.$dispose(this._id));
    }
    update(g) {
      if (!this._disposed) {
        for (const v of Object.keys(g)) {
          const R = g[v];
          this._pendingUpdate[v] = R === void 0 ? null : R;
        }
        "visible" in this._pendingUpdate ? (this._updateTimeout && (clearTimeout(this._updateTimeout), this._updateTimeout = void 0), this.dispatchUpdate()) : this._visible && !this._updateTimeout && (this._updateTimeout = setTimeout(() => {
          this._updateTimeout = void 0, this.dispatchUpdate();
        }, 0));
      }
    }
    dispatchUpdate() {
      r.$createOrUpdate(this._pendingUpdate), this._pendingUpdate = {
        id: this._id
      };
    }
  }
  o._nextId = 1;
  function i(_) {
    if (_ instanceof gt) return {
      id: _.id
    };
    const g = m(_),
      v = l(_);
    return {
      dark: typeof g == "string" ? A.file(g) : g,
      light: typeof v == "string" ? A.file(v) : v
    };
  }
  function l(_) {
    return typeof _ == "object" && "light" in _ ? _.light : _;
  }
  function m(_) {
    return typeof _ == "object" && "dark" in _ ? _.dark : _;
  }
  function d(_) {
    const g = i(_);
    let v, R;
    return "id" in g ? R = dt.asClassName(g) : v = g, {
      iconPath: v,
      iconClass: R
    };
  }
  class u extends o {
    constructor(g, v) {
      super(g, v), this._items = [], this._handlesToItems = new Map(), this._itemsToHandles = new Map(), this._canSelectMany = !1, this._matchOnDescription = !0, this._matchOnDetail = !0, this._sortByLabel = !0, this._keepScrollPosition = !1, this._activeItems = [], this._onDidChangeActiveEmitter = new w(), this._selectedItems = [], this._onDidChangeSelectionEmitter = new w(), this._onDidTriggerItemButtonEmitter = new w(), this.onDidChangeActive = this._onDidChangeActiveEmitter.event, this.onDidChangeSelection = this._onDidChangeSelectionEmitter.event, this.onDidTriggerItemButton = this._onDidTriggerItemButtonEmitter.event, this._disposables.add(this._onDidChangeActiveEmitter), this._disposables.add(this._onDidChangeSelectionEmitter), this._disposables.add(this._onDidTriggerItemButtonEmitter), this.update({
        type: "quickPick"
      });
    }
    get items() {
      return this._items;
    }
    set items(g) {
      this._items = g.slice(), this._handlesToItems.clear(), this._itemsToHandles.clear(), g.forEach((E, S) => {
        this._handlesToItems.set(S, E), this._itemsToHandles.set(E, S);
      });
      const v = rt(this._extension, "quickPickItemTooltip"),
        R = [];
      for (let E = 0; E < g.length; E++) {
        const S = g[E];
        if (S.kind === wE.Separator) R.push({
          type: "separator",
          label: S.label
        });else {
          S.tooltip && !v && console.warn(`Extension '${this._extension.identifier.value}' uses a tooltip which is proposed API that is only available when running out of dev or with the following command line switch: --enable-proposed-api ${this._extension.identifier.value}`);
          const C = S.iconPath ? d(S.iconPath) : void 0;
          R.push({
            handle: E,
            label: S.label,
            iconPath: C?.iconPath,
            iconClass: C?.iconClass,
            description: S.description,
            detail: S.detail,
            picked: S.picked,
            alwaysShow: S.alwaysShow,
            tooltip: v ? fn.fromStrict(S.tooltip) : void 0,
            resourceUri: S.resourceUri,
            buttons: S.buttons?.map((I, M) => ({
              ...d(I.iconPath),
              tooltip: I.tooltip,
              handle: M,
              location: I.location,
              toggle: typeof I.toggle == "object" && typeof I.toggle.checked == "boolean" ? {
                checked: I.toggle.checked
              } : void 0
            }))
          });
        }
      }
      this.update({
        items: R
      });
    }
    get canSelectMany() {
      return this._canSelectMany;
    }
    set canSelectMany(g) {
      this._canSelectMany = g, this.update({
        canSelectMany: g
      });
    }
    get matchOnDescription() {
      return this._matchOnDescription;
    }
    set matchOnDescription(g) {
      this._matchOnDescription = g, this.update({
        matchOnDescription: g
      });
    }
    get matchOnDetail() {
      return this._matchOnDetail;
    }
    set matchOnDetail(g) {
      this._matchOnDetail = g, this.update({
        matchOnDetail: g
      });
    }
    get sortByLabel() {
      return this._sortByLabel;
    }
    set sortByLabel(g) {
      this._sortByLabel = g, this.update({
        sortByLabel: g
      });
    }
    get prompt() {
      return this._prompt;
    }
    set prompt(g) {
      this._prompt = g, this.update({
        prompt: g
      });
    }
    get keepScrollPosition() {
      return this._keepScrollPosition;
    }
    set keepScrollPosition(g) {
      this._keepScrollPosition = g, this.update({
        keepScrollPosition: g
      });
    }
    get activeItems() {
      return this._activeItems;
    }
    set activeItems(g) {
      this._activeItems = g.filter(v => this._itemsToHandles.has(v)), this.update({
        activeItems: this._activeItems.map(v => this._itemsToHandles.get(v))
      });
    }
    get selectedItems() {
      return this._selectedItems;
    }
    set selectedItems(g) {
      this._selectedItems = g.filter(v => this._itemsToHandles.has(v)), this.update({
        selectedItems: this._selectedItems.map(v => this._itemsToHandles.get(v))
      });
    }
    _fireDidChangeActive(g) {
      const v = ka(g.map(R => this._handlesToItems.get(R)));
      this._activeItems = v, this._onDidChangeActiveEmitter.fire(v);
    }
    _fireDidChangeSelection(g) {
      const v = ka(g.map(R => this._handlesToItems.get(R)));
      this._selectedItems = v, this._onDidChangeSelectionEmitter.fire(v);
    }
    _fireDidTriggerItemButton(g, v) {
      const R = this._handlesToItems.get(g);
      if (!R || !R.buttons || !R.buttons.length) return;
      const E = R.buttons[v];
      E && this._onDidTriggerItemButtonEmitter.fire({
        button: E,
        item: R
      });
    }
  }
  class p extends o {
    constructor(g, v) {
      super(g, v), this._password = !1, this.update({
        type: "inputBox"
      });
    }
    get password() {
      return this._password;
    }
    set password(g) {
      this._password = g, this.update({
        password: g
      });
    }
    get prompt() {
      return this._prompt;
    }
    set prompt(g) {
      this._prompt = g, this.update({
        prompt: g
      });
    }
    get validationMessage() {
      return this._validationMessage;
    }
    set validationMessage(g) {
      this._validationMessage = g, g ? typeof g == "string" ? this.update({
        validationMessage: g,
        severity: na.Error
      }) : this.update({
        validationMessage: g.message,
        severity: g.severity ?? na.Error
      }) : this.update({
        validationMessage: void 0,
        severity: na.Ignore
      });
    }
  }
  return new s(n, a);
}
T(), T();
function XG(e, n) {
  if (e === n) return !0;
  if (Array.isArray(e) && Array.isArray(n)) {
    if (e.length !== n.length) return !1;
    for (let a = 0; a < e.length; a++) if (!XG(e[a], n[a])) return !1;
    return !0;
  }
  if (e && typeof e == "object" && n && typeof n == "object" && Object.getPrototypeOf(e) === Object.prototype && Object.getPrototypeOf(n) === Object.prototype) {
    const a = e,
      r = n,
      s = Object.keys(a),
      o = Object.keys(r),
      i = new Set(o);
    if (s.length !== o.length) return !1;
    for (const l of s) if (!i.has(l) || !XG(a[l], r[l])) return !1;
    return !0;
  }
  return !1;
}
var wde = e => {
    throw TypeError(e);
  },
  omt = (e, n) => (a, r) => n(a, r, e),
  Lde = (e, n, a) => n.has(e) || wde("Cannot " + a),
  Qa = (e, n, a) => (Lde(e, n, "read from private field"), a ? a.call(e) : n.get(e)),
  imt = (e, n, a) => n.has(e) ? wde("Cannot add the same private member more than once") : n instanceof WeakSet ? n.add(e) : n.set(e, a),
  lmt = (e, n, a, r) => (Lde(e, n, "write to private field"), r ? r.call(e, a) : n.set(e, a), a),
  ba;
function Gde(e) {
  return e instanceof A;
}
function mmt(e, n) {
  return e.scheme === ue.file && n.scheme === ue.file && oa ? e.toString() === n.toString() : e.toString().toLowerCase() === n.toString().toLowerCase();
}
function JG(e) {
  if (e) return typeof e.iconPath == "string" ? A.file(e.iconPath) : A.isUri(e.iconPath) || dt.isThemeIcon(e.iconPath) ? e.iconPath : void 0;
}
function cmt(e) {
  const n = {
    $mid: Vn.Uri,
    scheme: e.scheme,
    path: e.path
  };
  return e.authority && (n.authority = e.authority), e.query && (n.query = e.query), e.fragment && (n.fragment = e.fragment), n;
}
function EI(e) {
  if (e) {
    if (A.isUri(e)) return e;
    if (dt.isThemeIcon(e)) return e;
    {
      const n = e;
      return {
        light: n.light,
        dark: n.dark
      };
    }
  } else return;
}
function dmt(e) {
  const n = EI(e.authorIcon),
    a = e.references?.map(r => ({
      ...r,
      icon: EI(r.icon)
    }));
  return {
    ...e,
    authorIcon: n,
    references: a
  };
}
function QG(e) {
  return e ? {
    ...e,
    icon: EI(e.icon)
  } : void 0;
}
function ZG(e, n) {
  if (!e.iconPath && !n.iconPath) return 0;
  if (e.iconPath) {
    if (!n.iconPath) return 1;
  } else return -1;
  const a = typeof e.iconPath == "string" ? e.iconPath : A.isUri(e.iconPath) ? e.iconPath.fsPath : e.iconPath.id,
    r = typeof n.iconPath == "string" ? n.iconPath : A.isUri(n.iconPath) ? n.iconPath.fsPath : n.iconPath.id;
  return O1(a, r);
}
function umt(e, n) {
  let a = 0;
  if (e.strikeThrough !== n.strikeThrough) return e.strikeThrough ? 1 : -1;
  if (e.faded !== n.faded) return e.faded ? 1 : -1;
  if (e.tooltip !== n.tooltip) return (e.tooltip || "").localeCompare(n.tooltip || "");
  if (a = ZG(e, n), a !== 0) return a;
  if (e.light && n.light) a = ZG(e.light, n.light);else {
    if (e.light) return 1;
    if (n.light) return -1;
  }
  if (a !== 0) return a;
  if (e.dark && n.dark) a = ZG(e.dark, n.dark);else {
    if (e.dark) return 1;
    if (n.dark) return -1;
  }
  return a;
}
function pmt(e, n) {
  if (e.command !== n.command) return e.command < n.command ? -1 : 1;
  if (e.title !== n.title) return e.title < n.title ? -1 : 1;
  if (e.tooltip !== n.tooltip) {
    if (e.tooltip !== void 0 && n.tooltip !== void 0) return e.tooltip < n.tooltip ? -1 : 1;
    if (e.tooltip !== void 0) return 1;
    if (n.tooltip !== void 0) return -1;
  }
  if (e.arguments === n.arguments) return 0;
  if (e.arguments) {
    if (n.arguments) {
      if (e.arguments.length !== n.arguments.length) return e.arguments.length - n.arguments.length;
    } else return 1;
  } else return -1;
  for (let a = 0; a < e.arguments.length; a++) {
    const r = e.arguments[a],
      s = n.arguments[a];
    if (r !== s && !(Gde(r) && Gde(s) && mmt(r, s))) return r < s ? -1 : 1;
  }
  return 0;
}
function xde(e, n) {
  let a = O1(e.resourceUri.fsPath, n.resourceUri.fsPath, !0);
  if (a !== 0) return a;
  if (e.command && n.command) a = pmt(e.command, n.command);else {
    if (e.command) return 1;
    if (n.command) return -1;
  }
  if (a !== 0) return a;
  if (e.decorations && n.decorations) a = umt(e.decorations, n.decorations);else {
    if (e.decorations) return 1;
    if (n.decorations) return -1;
  }
  if (a !== 0) return a;
  if (e.multiFileDiffEditorModifiedUri && n.multiFileDiffEditorModifiedUri) a = O1(e.multiFileDiffEditorModifiedUri.fsPath, n.multiFileDiffEditorModifiedUri.fsPath, !0);else {
    if (e.multiFileDiffEditorModifiedUri) return 1;
    if (n.multiFileDiffEditorModifiedUri) return -1;
  }
  if (a !== 0) return a;
  if (e.multiDiffEditorOriginalUri && n.multiDiffEditorOriginalUri) a = O1(e.multiDiffEditorOriginalUri.fsPath, n.multiDiffEditorOriginalUri.fsPath, !0);else {
    if (e.multiDiffEditorOriginalUri) return 1;
    if (n.multiDiffEditorOriginalUri) return -1;
  }
  return a;
}
function _mt(e, n) {
  for (let a = 0; a < e.length; a++) if (e[a] !== n[a]) return !1;
  return !0;
}
function Tmt(e, n) {
  return e.command === n.command && e.title === n.title && e.tooltip === n.tooltip && (e.arguments && n.arguments ? _mt(e.arguments, n.arguments) : e.arguments === n.arguments);
}
function gmt(e, n) {
  return fr(e, n, Tmt);
}