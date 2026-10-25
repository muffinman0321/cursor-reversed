var TerminalRawDataBufferer = class {
    constructor(e) {
      this._callback = e, this._terminalBufferMap = new Map();
    }
    dispose() {
      for (const e of this._terminalBufferMap.values()) e.dispose();
    }
    startBuffering(e, a, n = 5) {
      const t = a(s => {
        let r = this._terminalBufferMap.get(e);
        if (r) {
          r.data.push(s);
          return;
        }
        const o = disposableTimeout(() => this.flushBuffer(e), n);
        r = {
          data: [s],
          timeout: o,
          dispose: () => {
            o.dispose(), this.flushBuffer(e), t.dispose();
          }
        }, this._terminalBufferMap.set(e, r);
      });
      return t;
    }
    stopBuffering(e) {
      this._terminalBufferMap.get(e)?.dispose();
    }
    flushBuffer(e) {
      const a = this._terminalBufferMap.get(e);
      a && (this._terminalBufferMap.delete(e), a.timeout.dispose(), this._callback(e, reduceToVSBuffer(a.data)));
    }
  },
  __knownSymbol = (e, a) => (a = Symbol[e]) ? a : Symbol.for("Symbol." + e),
  __typeError2 = e => {
    throw TypeError(e);
  },
  __param2 = (e, a) => (n, t) => a(n, t, e),
  __using = (e, a, n) => {
    if (a != null) {
      typeof a != "object" && typeof a != "function" && __typeError2("Object expected");
      var t, s;
      n && (t = a[__knownSymbol("asyncDispose")]), t === void 0 && (t = a[__knownSymbol("dispose")], n && (s = t)), typeof t != "function" && __typeError2("Object not disposable"), s && (t = function () {
        try {
          s.call(this);
        } catch (r) {
          return Promise.reject(r);
        }
      }), e.push([n, t, a]);
    } else n && e.push([n]);
    return a;
  },
  __callDispose = (e, a, n) => {
    var t = typeof SuppressedError == "function" ? SuppressedError : function (o, i, l, m) {
        return m = Error(l), m.name = "SuppressedError", m.error = o, m.suppressed = i, m;
      },
      s = o => a = n ? new t(o, a, "An error was suppressed during disposal") : (n = !0, o),
      r = o => {
        for (; o = e.pop();) try {
          var i = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(i).then(r, l => (s(l), r()));
        } catch (l) {
          s(l);
        }
        if (n) throw a;
      };
    return r();
  },
  IExtHostTerminalService = createDecorator("IExtHostTerminalService"),
  ExtHostTerminal = class extends Disposable {
    constructor(e, a, n, t) {
      super(), this._proxy = e, this._id = a, this._creationOptions = n, this._name = t, this._disposed = !1, this._state = {
        isInteractedWith: !1,
        shell: void 0
      }, this.isOpen = !1, this._onWillDispose = this._register(new Emitter()), this.onWillDispose = this._onWillDispose.event, this._creationOptions = Object.freeze(this._creationOptions), this._pidPromise = new Promise(r => this._pidPromiseComplete = r);
      const s = this;
      this.value = {
        get name() {
          return s._name || "";
        },
        get processId() {
          return s._pidPromise;
        },
        get creationOptions() {
          return s._creationOptions;
        },
        get exitStatus() {
          return s._exitStatus;
        },
        get state() {
          return s._state;
        },
        get selection() {
          return s._selection;
        },
        get shellIntegration() {
          return s.shellIntegration;
        },
        sendText(r, o = !0) {
          s._checkDisposed(), s._proxy.$sendText(s._id, r, o);
        },
        show(r) {
          s._checkDisposed(), s._proxy.$show(s._id, r);
        },
        hide() {
          s._checkDisposed(), s._proxy.$hide(s._id);
        },
        dispose() {
          s._disposed || (s._disposed = !0, s._proxy.$dispose(s._id));
        },
        get dimensions() {
          if (!(s._cols === void 0 || s._rows === void 0)) return {
            columns: s._cols,
            rows: s._rows
          };
        }
      };
    }
    dispose() {
      this._onWillDispose.fire(), super.dispose();
    }
    async create(e, a) {
      if (typeof this._id != "string") throw new Error("Terminal has already been created");
      await this._proxy.$createTerminal(this._id, {
        name: e.name,
        shellPath: e.shellPath ?? void 0,
        shellArgs: e.shellArgs ?? void 0,
        cwd: e.cwd ?? a?.cwd ?? void 0,
        env: e.env ?? void 0,
        icon: asTerminalIcon(e.iconPath) ?? void 0,
        color: ThemeColor.isThemeColor(e.color) ? e.color.id : void 0,
        initialText: e.message ?? void 0,
        strictEnv: e.strictEnv ?? void 0,
        hideFromUser: e.hideFromUser ?? void 0,
        forceShellIntegration: a?.forceShellIntegration ?? void 0,
        isFeatureTerminal: a?.isFeatureTerminal ?? void 0,
        isExtensionOwnedTerminal: !0,
        useShellEnvironment: a?.useShellEnvironment ?? void 0,
        location: a?.location || this._serializeParentTerminal(e.location, a?.resolvedExtHostIdentifier),
        isTransient: e.isTransient ?? void 0,
        shellIntegrationNonce: e.shellIntegrationNonce ?? void 0
      });
    }
    async createExtensionTerminal(e, a, n, t, s, r, o, i, l) {
      if (typeof this._id != "string") throw new Error("Terminal has already been created");
      if (await this._proxy.$createTerminal(this._id, {
        name: this._name,
        isExtensionCustomPtyTerminal: !0,
        icon: t,
        color: ThemeColor.isThemeColor(s) ? s.id : void 0,
        location: a?.location || this._serializeParentTerminal(e, n),
        isTransient: !0,
        hideFromUser: i ?? void 0,
        shellIntegrationNonce: r ?? void 0,
        metadata: o ?? void 0,
        convertEol: l ?? void 0
      }), typeof this._id == "string") throw new Error("Terminal creation failed");
      return this._id;
    }
    _serializeParentTerminal(e, a) {
      return typeof e == "object" ? "parentTerminal" in e && e.parentTerminal && a ? {
        parentTerminal: a
      } : "viewColumn" in e ? {
        viewColumn: ViewColumn2.from(e.viewColumn),
        preserveFocus: e.preserveFocus
      } : void 0 : e;
    }
    _checkDisposed() {
      if (this._disposed) throw new Error("Terminal has already been disposed");
    }
    set name(e) {
      this._name = e;
    }
    setExitStatus(e, a) {
      this._exitStatus = Object.freeze({
        code: e,
        reason: a
      });
    }
    setDimensions(e, a) {
      return e === this._cols && a === this._rows || e === 0 || a === 0 ? !1 : (this._cols = e, this._rows = a, !0);
    }
    setInteractedWith() {
      return this._state.isInteractedWith ? !1 : (this._state = {
        ...this._state,
        isInteractedWith: !0
      }, !0);
    }
    setShellType(e) {
      return this._state.shell !== e ? (this._state = {
        ...this._state,
        shell: e
      }, !0) : !1;
    }
    setSelection(e) {
      this._selection = e;
    }
    _setProcessId(e) {
      this._pidPromiseComplete ? (this._pidPromiseComplete(e), this._pidPromiseComplete = void 0) : this._pidPromise.then(a => {
        a !== e && (this._pidPromise = Promise.resolve(e));
      });
    }
  },
  ExtHostPseudoterminal = class extends Disposable {
    constructor(e) {
      super(), this._pty = e, this.id = 0, this.shouldPersist = !1, this._onProcessData = this._register(new Emitter()), this.onProcessData = this._onProcessData.event, this._onProcessDataBuffer = this._register(new Emitter()), this.onProcessDataBuffer = this._onProcessDataBuffer.event, this._onProcessReady = this._register(new Emitter()), this._onDidChangeProperty = this._register(new Emitter()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new Emitter()), this.onProcessExit = this._onProcessExit.event, this._unacknowledgedCharCount = 0, this._isOutputPaused = !1;
    }
    get onProcessReady() {
      return this._onProcessReady.event;
    }
    get usesDataBuffer() {
      return this._pty.onDidWriteBuffer !== void 0;
    }
    refreshProperty(e) {
      throw new Error(`refreshProperty is not suppported in extension owned terminals. property: ${e}`);
    }
    updateProperty(e, a) {
      throw new Error(`updateProperty is not suppported in extension owned terminals. property: ${e}, value: ${a}`);
    }
    async start() {}
    shutdown() {
      this._pty.close();
    }
    input(e) {
      this._pty.handleInput?.(e);
    }
    sendSignal(e) {}
    resize(e, a) {
      this._pty.setDimensions?.({
        columns: e,
        rows: a
      });
    }
    clearBuffer() {}
    async processBinary(e) {}
    acknowledgeDataEvent(e) {
      this._unacknowledgedCharCount = Math.max(this._unacknowledgedCharCount - e, 0), this._isOutputPaused && this._unacknowledgedCharCount < 5e3 && (this._isOutputPaused = !1, this._pty.resume?.());
    }
    _handleOutputChars(e) {
      this._unacknowledgedCharCount += e, !this._isOutputPaused && this._unacknowledgedCharCount > 1e5 && (this._isOutputPaused = !0, this._pty.pause?.());
    }
    async setUnicodeVersion(e) {}
    getInitialCwd() {
      return Promise.resolve("");
    }
    getCwd() {
      return Promise.resolve("");
    }
    startSendingEvents(e) {
      const a = this._pty.onDidWriteBuffer;
      a ? this._register(a(n => {
        const t = VSBuffer.wrap(n);
        this._handleOutputChars(t.toString().length), this._onProcessDataBuffer.fire(t);
      })) : this._register(this._pty.onDidWrite(n => {
        this._handleOutputChars(n.length), this._onProcessData.fire(n);
      })), this._register(this._pty.onDidClose?.((n = void 0) => {
        this._onProcessExit.fire(n === void 0 ? void 0 : n);
      }) ?? Disposable.None), this._register(this._pty.onDidOverrideDimensions?.(n => {
        n && this._onDidChangeProperty.fire({
          type: "overrideDimensions",
          value: {
            cols: n.columns,
            rows: n.rows
          }
        });
      }) ?? Disposable.None), this._register(this._pty.onDidChangeName?.(n => {
        this._onDidChangeProperty.fire({
          type: "title",
          value: n
        });
      }) ?? Disposable.None), this._pty.open(e || void 0), e && this._pty.setDimensions?.(e), this._onProcessReady.fire({
        pid: -1,
        cwd: "",
        windowsPty: void 0
      });
    }
  },
  nextLinkId = 1,
  BaseExtHostTerminalService = class extends Disposable {
    constructor(e, a, n) {
      super(), this._extHostCommands = a, this._terminals = [], this._terminalProcesses = new Map(), this._terminalProcessDisposables = {}, this._extensionTerminalAwaitingStart = {}, this._getTerminalPromises = {}, this._environmentVariableCollections = new Map(), this._lastQuickFixCommands = this._register(new MutableDisposable()), this._linkProviders = new Set(), this._completionProviders = new Map(), this._profileProviders = new Map(), this._quickFixProviders = new Map(), this._terminalLinkCache = new Map(), this._terminalLinkCancellationSource = new Map(), this._onDidCloseTerminal = this._register(new Emitter()), this.onDidCloseTerminal = this._onDidCloseTerminal.event, this._onDidOpenTerminal = this._register(new Emitter()), this.onDidOpenTerminal = this._onDidOpenTerminal.event, this._onDidChangeActiveTerminal = this._register(new Emitter()), this.onDidChangeActiveTerminal = this._onDidChangeActiveTerminal.event, this._onDidChangeTerminalDimensions = this._register(new Emitter()), this.onDidChangeTerminalDimensions = this._onDidChangeTerminalDimensions.event, this._onDidChangeTerminalState = this._register(new Emitter()), this.onDidChangeTerminalState = this._onDidChangeTerminalState.event, this._onDidChangeShell = this._register(new Emitter()), this.onDidChangeShell = this._onDidChangeShell.event, this._onDidWriteTerminalData = new Emitter({
        onWillAddFirstListener: () => this._proxy.$startSendingDataEvents(),
        onDidRemoveLastListener: () => this._proxy.$stopSendingDataEvents()
      }), this.onDidWriteTerminalData = this._onDidWriteTerminalData.event, this._onDidExecuteCommand = new Emitter({
        onWillAddFirstListener: () => this._proxy.$startSendingCommandEvents(),
        onDidRemoveLastListener: () => this._proxy.$stopSendingCommandEvents()
      }), this.onDidExecuteTerminalCommand = this._onDidExecuteCommand.event, this._proxy = n.getProxy(MainContext.MainThreadTerminalService), this._bufferer = new TerminalDataBufferer(this._proxy.$sendProcessData), this._rawBufferer = new TerminalRawDataBufferer(this._proxy.$sendProcessDataBuffer), this._proxy.$registerProcessSupport(e), this._extHostCommands.registerArgumentProcessor({
        processArgument: t => {
          const s = r => {
            const o = r;
            return this.getTerminalById(o.instanceId)?.value;
          };
          switch (t?.$mid) {
            case MarshalledId.TerminalContext:
              return s(t);
            default:
              {
                if (Array.isArray(t)) for (let r = 0; r < t.length && t[r].$mid === MarshalledId.TerminalContext; r++) t[r] = s(t[r]);
                return t;
              }
          }
        }
      }), this._register({
        dispose: () => {
          for (const [t, s] of this._terminalProcesses) s.shutdown(!0);
        }
      }), this._register(this._bufferer), this._register(this._rawBufferer);
    }
    get activeTerminal() {
      return this._activeTerminal?.value;
    }
    get terminals() {
      return this._terminals.map(e => e.value);
    }
    getDefaultShell(e) {
      return (e ? this._defaultAutomationProfile : this._defaultProfile)?.path || "";
    }
    getDefaultShellArgs(e) {
      return (e ? this._defaultAutomationProfile : this._defaultProfile)?.args || [];
    }
    createExtensionTerminal(e, a) {
      const n = new ExtHostTerminal(this._proxy, generateUuid(), e, e.name),
        t = new ExtHostPseudoterminal(e.pty);
      return n.createExtensionTerminal(e.location, a, this._serializeParentTerminal(e, a).resolvedExtHostIdentifier, asTerminalIcon(e.iconPath), asTerminalColor(e.color), e.shellIntegrationNonce, e.metadata, e.hideFromUser, e.convertEol).then(s => {
        if (!this.getTerminalById(s)) return;
        const r = this._setupExtHostProcessListeners(s, t);
        this._storeTerminalProcessDisposable(s, r);
      }), this._terminals.push(n), n.value;
    }
    _serializeParentTerminal(e, a) {
      if (a = a || {}, e.location && typeof e.location == "object" && "parentTerminal" in e.location) {
        const n = e.location.parentTerminal;
        if (n) {
          const t = this._terminals.find(s => s.value === n);
          t && (a.resolvedExtHostIdentifier = t._id);
        }
      } else e.location && typeof e.location != "object" ? a.location = e.location : a.location && typeof a.location == "object" && "splitActiveTerminal" in a.location && (a.location = {
        splitActiveTerminal: !0
      });
      return a;
    }
    attachPtyToTerminal(e, a) {
      if (!this.getTerminalById(e)) throw new Error(`Cannot resolve terminal with id ${e} for virtual process`);
      const t = new ExtHostPseudoterminal(a),
        s = this._setupExtHostProcessListeners(e, t);
      this._storeTerminalProcessDisposable(e, s);
    }
    async $acceptActiveTerminalChanged(e) {
      const a = this._activeTerminal;
      if (e === null) {
        this._activeTerminal = void 0, a !== this._activeTerminal && this._onDidChangeActiveTerminal.fire(this._activeTerminal);
        return;
      }
      const n = this.getTerminalById(e);
      n && (this._activeTerminal = n, a !== this._activeTerminal && this._onDidChangeActiveTerminal.fire(this._activeTerminal.value));
    }
    async $acceptTerminalProcessData(e, a) {
      const n = this.getTerminalById(e);
      n && this._onDidWriteTerminalData.fire({
        terminal: n.value,
        data: a
      });
    }
    async $acceptTerminalDimensions(e, a, n) {
      const t = this.getTerminalById(e);
      t && t.setDimensions(a, n) && this._onDidChangeTerminalDimensions.fire({
        terminal: t.value,
        dimensions: t.value.dimensions
      });
    }
    async $acceptDidExecuteCommand(e, a) {
      const n = this.getTerminalById(e);
      n && this._onDidExecuteCommand.fire({
        terminal: n.value,
        ...a
      });
    }
    async $acceptTerminalMaximumDimensions(e, a, n) {
      this._terminalProcesses.get(e)?.resize(a, n);
    }
    async $acceptTerminalTitleChange(e, a) {
      const n = this.getTerminalById(e);
      n && (n.name = a);
    }
    async $acceptTerminalClosed(e, a, n) {
      this._cleanUpTerminalProcess(e), this._terminalLinkCache.delete(e);
      const t = this._terminalLinkCancellationSource.get(e);
      t && (this._terminalLinkCancellationSource.delete(e), t.dispose(!0));
      const s = this._getTerminalObjectIndexById(this._terminals, e);
      if (s !== null) {
        const r = this._terminals.splice(s, 1)[0];
        r.setExitStatus(a, n), this._onDidCloseTerminal.fire(r.value);
      }
    }
    $acceptTerminalOpened(e, a, n, t) {
      if (a) {
        const o = this._getTerminalObjectIndexById(this._terminals, a);
        if (o !== null) {
          this._terminals[o]._id = e, this._onDidOpenTerminal.fire(this.terminals[o]), this._terminals[o].isOpen = !0;
          return;
        }
      }
      const s = {
          name: t.name,
          shellPath: t.executable,
          shellArgs: t.args,
          cwd: typeof t.cwd == "string" ? t.cwd : URI.revive(t.cwd),
          env: t.env,
          hideFromUser: t.hideFromUser
        },
        r = new ExtHostTerminal(this._proxy, e, s, n);
      this._terminals.push(r), this._onDidOpenTerminal.fire(r.value), r.isOpen = !0;
    }
    async $acceptTerminalProcessId(e, a) {
      this.getTerminalById(e)?._setProcessId(a);
    }
    async $startExtensionTerminal(e, a) {
      const n = this.getTerminalById(e);
      if (!n) return {
        message: localize(2929, null, e)
      };
      n.isOpen || (await new Promise(s => {
        const r = this.onDidOpenTerminal(async o => {
          o === n.value && (r.dispose(), s());
        });
      }));
      const t = this._terminalProcesses.get(e);
      t ? t.startSendingEvents(a) : this._extensionTerminalAwaitingStart[e] = {
        initialDimensions: a
      };
    }
    _setupExtHostProcessListeners(e, a) {
      var n = [];
      try {
        const r = __using(n, new TransferableDisposable(new DisposableStore()));
        a instanceof ExtHostPseudoterminal && r.rawValue?.add(a), r.rawValue?.add(a.onProcessReady(i => this._proxy.$sendProcessReady(e, i.pid, i.cwd, i.windowsPty))), r.rawValue?.add(a.onDidChangeProperty(i => this._proxy.$sendProcessProperty(e, i))), a instanceof ExtHostPseudoterminal && a.usesDataBuffer ? r.rawValue?.add(this._rawBufferer.startBuffering(e, a.onProcessDataBuffer)) : r.rawValue?.add(this._bufferer.startBuffering(e, a.onProcessData)), r.rawValue?.add(a.onProcessExit(i => this._onProcessExit(e, i))), this._terminalProcesses.set(e, a);
        const o = this._extensionTerminalAwaitingStart[e];
        if (o && a instanceof ExtHostPseudoterminal) try {
          a.startSendingEvents(o.initialDimensions);
        } catch (i) {
          throw this._terminalProcesses.delete(e), i;
        } finally {
          delete this._extensionTerminalAwaitingStart[e];
        }
        return r.transferOut();
      } catch (r) {
        var t = r,
          s = !0;
      } finally {
        __callDispose(n, t, s);
      }
    }
    $acceptProcessAckDataEvent(e, a) {
      this._terminalProcesses.get(e)?.acknowledgeDataEvent(a);
    }
    $acceptProcessInput(e, a) {
      this._terminalProcesses.get(e)?.input(a);
    }
    $acceptTerminalInteraction(e) {
      const a = this.getTerminalById(e);
      a?.setInteractedWith() && this._onDidChangeTerminalState.fire(a.value);
    }
    $acceptTerminalSelection(e, a) {
      this.getTerminalById(e)?.setSelection(a);
    }
    $acceptProcessResize(e, a, n) {
      try {
        this._terminalProcesses.get(e)?.resize(a, n);
      } catch (t) {
        if (t.code !== "EPIPE" && t.code !== "ERR_IPC_CHANNEL_CLOSED") throw t;
      }
    }
    $acceptProcessShutdown(e, a) {
      this._terminalProcesses.get(e)?.shutdown(a);
    }
    $acceptProcessRequestInitialCwd(e) {
      this._terminalProcesses.get(e)?.getInitialCwd().then(a => this._proxy.$sendProcessProperty(e, {
        type: "initialCwd",
        value: a
      }));
    }
    $acceptProcessRequestCwd(e) {
      this._terminalProcesses.get(e)?.getCwd().then(a => this._proxy.$sendProcessProperty(e, {
        type: "cwd",
        value: a
      }));
    }
    $acceptProcessRequestLatency(e) {
      return Promise.resolve(e);
    }
    registerProfileProvider(e, a, n) {
      if (this._profileProviders.has(a)) throw new Error(`Terminal profile provider "${a}" already registered`);
      return this._profileProviders.set(a, n), this._proxy.$registerProfileProvider(a, e.identifier.value), new Disposable2(() => {
        this._profileProviders.delete(a), this._proxy.$unregisterProfileProvider(a);
      });
    }
    registerTerminalCompletionProvider(e, a, ...n) {
      if (this._completionProviders.has(a.id)) throw new Error(`Terminal completion provider "${a.id}" already registered`);
      return this._completionProviders.set(a.id, a), this._proxy.$registerCompletionProvider(a.id, e.identifier.value, ...n), new Disposable2(() => {
        this._completionProviders.delete(a.id), this._proxy.$unregisterCompletionProvider(a.id);
      });
    }
    async $provideTerminalCompletions(e, a) {
      const n = new CancellationTokenSource().token;
      if (n.isCancellationRequested || !this.activeTerminal) return;
      const t = this._completionProviders.get(e);
      if (!t) return;
      const s = await t.provideTerminalCompletions(this.activeTerminal, a, n);
      if (s != null) return TerminalCompletionList2.from(s);
    }
    $acceptTerminalShellType(e, a) {
      const n = this.getTerminalById(e);
      n?.setShellType(a) && this._onDidChangeTerminalState.fire(n.value);
    }
    registerTerminalQuickFixProvider(e, a, n) {
      if (this._quickFixProviders.has(e)) throw new Error(`Terminal quick fix provider "${e}" is already registered`);
      return this._quickFixProviders.set(e, n), this._proxy.$registerQuickFixProvider(e, a), new Disposable2(() => {
        this._quickFixProviders.delete(e), this._proxy.$unregisterQuickFixProvider(e);
      });
    }
    async $provideTerminalQuickFixes(e, a) {
      const n = new CancellationTokenSource().token;
      if (n.isCancellationRequested) return;
      const t = this._quickFixProviders.get(e);
      if (!t) return;
      const s = await t.provideTerminalQuickFixes(a, n);
      if (s === null || Array.isArray(s) && s.length === 0) return;
      const r = new DisposableStore();
      if (this._lastQuickFixCommands.value = r, !Array.isArray(s)) return s ? TerminalQuickFix.from(s, this._extHostCommands.converter, r) : void 0;
      const o = [];
      for (const i of s) {
        const l = TerminalQuickFix.from(i, this._extHostCommands.converter, r);
        l && o.push(l);
      }
      return o;
    }
    async $createContributedProfileTerminal(e, a) {
      const n = new CancellationTokenSource().token;
      let t = await this._profileProviders.get(e)?.provideTerminalProfile(n);
      if (!n.isCancellationRequested) {
        if (t && !("options" in t) && (t = {
          options: t
        }), !t || !("options" in t)) throw new Error(`No terminal profile options provided for id "${e}"`);
        if ("pty" in t.options) {
          this.createExtensionTerminal(t.options, a);
          return;
        }
        this.createTerminalFromOptions(t.options, a);
      }
    }
    registerLinkProvider(e) {
      return this._linkProviders.add(e), this._linkProviders.size === 1 && this._proxy.$startLinkProvider(), new Disposable2(() => {
        this._linkProviders.delete(e), this._linkProviders.size === 0 && this._proxy.$stopLinkProvider();
      });
    }
    async $provideLinks(e, a) {
      const n = this.getTerminalById(e);
      if (!n) return [];
      this._terminalLinkCache.delete(e), this._terminalLinkCancellationSource.get(e)?.dispose(!0);
      const s = new CancellationTokenSource();
      this._terminalLinkCancellationSource.set(e, s);
      const r = [],
        o = {
          terminal: n.value,
          line: a
        },
        i = [];
      for (const d of this._linkProviders) i.push(Promises.withAsyncBody(async c => {
        const u = s.token.onCancellationRequested(() => c({
          provider: d,
          links: []
        }));
        try {
          const _ = (await d.provideTerminalLinks(o, s.token)) || [];
          c({
            provider: d,
            links: s.token.isCancellationRequested ? [] : _
          });
        } finally {
          u.dispose();
        }
      }));
      const l = await Promise.all(i);
      if (s.token.isCancellationRequested) return [];
      const m = new Map();
      for (const d of l) d && d.links.length > 0 && r.push(...d.links.map(c => {
        const u = {
          id: nextLinkId++,
          startIndex: c.startIndex,
          length: c.length,
          label: c.tooltip
        };
        return m.set(u.id, {
          provider: d.provider,
          link: c
        }), u;
      }));
      return this._terminalLinkCache.set(e, m), r;
    }
    $activateLink(e, a) {
      const n = this._terminalLinkCache.get(e)?.get(a);
      n && n.provider.handleTerminalLink(n.link);
    }
    _onProcessExit(e, a) {
      this._cleanUpTerminalProcess(e), this._proxy.$sendProcessExit(e, a);
    }
    _cleanUpTerminalProcess(e) {
      this._bufferer.stopBuffering(e), this._rawBufferer.stopBuffering(e), this._terminalProcesses.delete(e), delete this._extensionTerminalAwaitingStart[e];
      const a = this._terminalProcessDisposables[e];
      a && (a.dispose(), delete this._terminalProcessDisposables[e]);
    }
    _storeTerminalProcessDisposable(e, a) {
      this._terminalProcesses.has(e) ? this._terminalProcessDisposables[e] = a : a.dispose();
    }
    getTerminalById(e) {
      return this._getTerminalObjectById(this._terminals, e);
    }
    getTerminalIdByApiObject(e) {
      const a = this._terminals.findIndex(n => n.value === e);
      return a >= 0 ? a : null;
    }
    _getTerminalObjectById(e, a) {
      const n = this._getTerminalObjectIndexById(e, a);
      return n !== null ? e[n] : null;
    }
    _getTerminalObjectIndexById(e, a) {
      const n = e.findIndex(t => t._id === a);
      return n >= 0 ? n : null;
    }
    getEnvironmentVariableCollection(e) {
      let a = this._environmentVariableCollections.get(e.identifier.value);
      return a || (a = this._register(new UnifiedEnvironmentVariableCollection()), this._setEnvironmentVariableCollection(e.identifier.value, a)), a.getScopedEnvironmentVariableCollection(void 0);
    }
    _syncEnvironmentVariableCollection(e, a) {
      const n = serializeEnvironmentVariableCollection(a.map),
        t = serializeEnvironmentDescriptionMap(a.descriptionMap);
      this._proxy.$setEnvironmentVariableCollection(e, a.persistent, n.length === 0 ? void 0 : n, t);
    }
    $initEnvironmentVariableCollections(e) {
      e.forEach(a => {
        const n = a[0],
          t = this._register(new UnifiedEnvironmentVariableCollection(a[1]));
        this._setEnvironmentVariableCollection(n, t);
      });
    }
    $acceptDefaultProfile(e, a) {
      const n = this._defaultProfile;
      this._defaultProfile = e, this._defaultAutomationProfile = a, n?.path !== e.path && this._onDidChangeShell.fire(e.path);
    }
    _setEnvironmentVariableCollection(e, a) {
      this._environmentVariableCollections.set(e, a), this._register(a.onDidChangeCollection(() => {
        this._syncEnvironmentVariableCollection(e, a);
      }));
    }
  };
BaseExtHostTerminalService = __decorate([__param2(1, IExtHostCommands), __param2(2, IExtHostRpcService)], BaseExtHostTerminalService);
var UnifiedEnvironmentVariableCollection = class extends Disposable {
    constructor(e) {
      super(), this.map = new Map(), this.scopedCollections = new Map(), this.descriptionMap = new Map(), this._persistent = !0, this._onDidChangeCollection = this._register(new Emitter()), this.map = new Map(e);
    }
    get persistent() {
      return this._persistent;
    }
    set persistent(e) {
      this._persistent = e, this._onDidChangeCollection.fire();
    }
    get onDidChangeCollection() {
      return this._onDidChangeCollection && this._onDidChangeCollection.event;
    }
    getScopedEnvironmentVariableCollection(e) {
      const a = this.getScopeKey(e);
      let n = this.scopedCollections.get(a);
      return n || (n = new ScopedEnvironmentVariableCollection(this, e), this.scopedCollections.set(a, n), this._register(n.onDidChangeCollection(() => this._onDidChangeCollection.fire()))), n;
    }
    replace(e, a, n, t) {
      this._setIfDiffers(e, {
        value: a,
        type: EnvironmentVariableMutatorType.Replace,
        options: n ?? {
          applyAtProcessCreation: !0
        },
        scope: t
      });
    }
    append(e, a, n, t) {
      this._setIfDiffers(e, {
        value: a,
        type: EnvironmentVariableMutatorType.Append,
        options: n ?? {
          applyAtProcessCreation: !0
        },
        scope: t
      });
    }
    prepend(e, a, n, t) {
      this._setIfDiffers(e, {
        value: a,
        type: EnvironmentVariableMutatorType.Prepend,
        options: n ?? {
          applyAtProcessCreation: !0
        },
        scope: t
      });
    }
    _setIfDiffers(e, a) {
      if (a.options && a.options.applyAtProcessCreation === !1 && !a.options.applyAtShellIntegration) throw new Error("EnvironmentVariableMutatorOptions must apply at either process creation or shell integration");
      const n = this.getKey(e, a.scope),
        t = this.map.get(n),
        s = a.options ? {
          applyAtProcessCreation: a.options.applyAtProcessCreation ?? !1,
          applyAtShellIntegration: a.options.applyAtShellIntegration ?? !1
        } : {
          applyAtProcessCreation: !0
        };
      if (!t || t.value !== a.value || t.type !== a.type || t.options?.applyAtProcessCreation !== s.applyAtProcessCreation || t.options?.applyAtShellIntegration !== s.applyAtShellIntegration || t.scope?.workspaceFolder?.index !== a.scope?.workspaceFolder?.index) {
        const r = this.getKey(e, a.scope),
          o = {
            variable: e,
            ...a,
            options: s
          };
        this.map.set(r, o), this._onDidChangeCollection.fire();
      }
    }
    get(e, a) {
      const n = this.getKey(e, a),
        t = this.map.get(n);
      return t ? convertMutator(t) : void 0;
    }
    getKey(e, a) {
      const n = this.getScopeKey(a);
      return n.length ? `${e}:::${n}` : e;
    }
    getScopeKey(e) {
      return this.getWorkspaceKey(e?.workspaceFolder) ?? "";
    }
    getWorkspaceKey(e) {
      return e ? e.uri.toString() : void 0;
    }
    getVariableMap(e) {
      const a = new Map();
      for (const [n, t] of this.map) this.getScopeKey(t.scope) === this.getScopeKey(e) && a.set(t.variable, convertMutator(t));
      return a;
    }
    delete(e, a) {
      const n = this.getKey(e, a);
      this.map.delete(n), this._onDidChangeCollection.fire();
    }
    clear(e) {
      if (e?.workspaceFolder) {
        for (const [a, n] of this.map) n.scope?.workspaceFolder?.index === e.workspaceFolder.index && this.map.delete(a);
        this.clearDescription(e);
      } else this.map.clear(), this.descriptionMap.clear();
      this._onDidChangeCollection.fire();
    }
    setDescription(e, a) {
      const n = this.getScopeKey(a),
        t = this.descriptionMap.get(n);
      if (!t || t.description !== e) {
        let s;
        typeof e == "string" ? s = e : s = e?.value.split(`

`)[0];
        const r = {
          description: s,
          scope: a
        };
        this.descriptionMap.set(n, r), this._onDidChangeCollection.fire();
      }
    }
    getDescription(e) {
      const a = this.getScopeKey(e);
      return this.descriptionMap.get(a)?.description;
    }
    clearDescription(e) {
      const a = this.getScopeKey(e);
      this.descriptionMap.delete(a);
    }
  },
  ScopedEnvironmentVariableCollection = class {
    constructor(e, a) {
      this.collection = e, this.scope = a, this._onDidChangeCollection = new Emitter();
    }
    get persistent() {
      return this.collection.persistent;
    }
    set persistent(e) {
      this.collection.persistent = e;
    }
    get onDidChangeCollection() {
      return this._onDidChangeCollection && this._onDidChangeCollection.event;
    }
    getScoped(e) {
      return this.collection.getScopedEnvironmentVariableCollection(e);
    }
    replace(e, a, n) {
      this.collection.replace(e, a, n, this.scope);
    }
    append(e, a, n) {
      this.collection.append(e, a, n, this.scope);
    }
    prepend(e, a, n) {
      this.collection.prepend(e, a, n, this.scope);
    }
    get(e) {
      return this.collection.get(e, this.scope);
    }
    forEach(e, a) {
      this.collection.getVariableMap(this.scope).forEach((n, t) => e.call(a, t, n, this), this.scope);
    }
    [Symbol.iterator]() {
      return this.collection.getVariableMap(this.scope).entries();
    }
    delete(e) {
      this.collection.delete(e, this.scope), this._onDidChangeCollection.fire(void 0);
    }
    clear() {
      this.collection.clear(this.scope);
    }
    set description(e) {
      this.collection.setDescription(e, this.scope);
    }
    get description() {
      return this.collection.getDescription(this.scope);
    }
  },
  WorkerExtHostTerminalService = class extends BaseExtHostTerminalService {
    constructor(e, a) {
      super(!1, e, a);
    }
    createTerminal(e, a, n) {
      throw new NotSupportedError();
    }
    createTerminalFromOptions(e, a) {
      throw new NotSupportedError();
    }
  };
WorkerExtHostTerminalService = __decorate([__param2(0, IExtHostCommands), __param2(1, IExtHostRpcService)], WorkerExtHostTerminalService);
function asTerminalIcon(e) {
  if (!(!e || typeof e == "string")) return "id" in e ? {
    id: e.id,
    color: e.color
  } : e;
}
function asTerminalColor(e) {
  return ThemeColor.isThemeColor(e) ? e : void 0;
}
function convertMutator(e) {
  const a = {
    ...e
  };
  return delete a.scope, a.options = a.options ?? void 0, delete a.variable, a;
}
var IExtHostEventLoopMonitor = createDecorator("extHostEventLoopMonitor"),
  ELD_SUMMARY_DEFAULT_INTERVAL_MS = 20 * 6e4,
  ELD_SUMMARY_MIN_WINDOW_MAX_MS = 50;
function normalizeDriveLetter(e, a = isWindows) {
  return hasDriveLetter(e, a) ? e.charAt(0).toUpperCase() + e.slice(1) : e;
}
function untildify(e, a) {
  return e.replace(/^~($|\/|\\)/, `${a}$1`);
}
var minute = 60,
  hour = minute * 60,
  day = hour * 24,
  week = day * 7,
  month = day * 30,
  year = day * 365;
function toLocalISOString(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var safeIntl = {
    DateTimeFormat(e, a) {
      try {
        return new Intl.DateTimeFormat(e, a);
      } catch {
        return new Intl.DateTimeFormat(void 0, a);
      }
    },
    Collator(e, a) {
      try {
        return new Intl.Collator(e, a);
      } catch {
        return new Intl.Collator(void 0, a);
      }
    },
    Segmenter(e, a) {
      try {
        return new Intl.Segmenter(e, a);
      } catch {
        return new Intl.Segmenter(void 0, a);
      }
    },
    Locale(e, a) {
      try {
        return new Intl.Locale(e, a);
      } catch {
        return new Intl.Locale(LANGUAGE_DEFAULT, a);
      }
    }
  },
  Constants = (e => (e[e.MAX_SAFE_SMALL_INTEGER = 1073741824] = "MAX_SAFE_SMALL_INTEGER", e[e.MIN_SAFE_SMALL_INTEGER = -1073741824] = "MIN_SAFE_SMALL_INTEGER", e[e.MAX_UINT_8 = 255] = "MAX_UINT_8", e[e.MAX_UINT_16 = 65535] = "MAX_UINT_16", e[e.MAX_UINT_32 = 4294967295] = "MAX_UINT_32", e[e.UNICODE_SUPPLEMENTARY_PLANE_BEGIN = 65536] = "UNICODE_SUPPLEMENTARY_PLANE_BEGIN", e))(Constants || {});
function toUint8(e) {
  return e < 0 ? 0 : e > 255 ? 255 : e | 0;
}
function toUint32(e) {
  return e < 0 ? 0 : e > 4294967295 ? 4294967295 : e | 0;
}