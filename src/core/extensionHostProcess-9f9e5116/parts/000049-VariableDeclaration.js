var rGe = class {
    constructor(e) {
      this._callback = e, this._terminalBufferMap = new Map();
    }
    dispose() {
      for (const e of this._terminalBufferMap.values()) e.dispose();
    }
    startBuffering(e, n, a = 5) {
      const r = n(s => {
        let o = this._terminalBufferMap.get(e);
        if (o) {
          o.data.push(s);
          return;
        }
        const i = So(() => this.flushBuffer(e), a);
        o = {
          data: [s],
          timeout: i,
          dispose: () => {
            i.dispose(), this.flushBuffer(e), r.dispose();
          }
        }, this._terminalBufferMap.set(e, o);
      });
      return r;
    }
    stopBuffering(e) {
      this._terminalBufferMap.get(e)?.dispose();
    }
    flushBuffer(e) {
      const n = this._terminalBufferMap.get(e);
      n && (this._terminalBufferMap.delete(e), n.timeout.dispose(), this._callback(e, tGe(n.data)));
    }
  },
  _V = (e, n) => (n = Symbol[e]) ? n : Symbol.for("Symbol." + e),
  TV = e => {
    throw TypeError(e);
  },
  e1 = (e, n) => (a, r) => n(a, r, e),
  sGe = (e, n, a) => {
    if (n != null) {
      typeof n != "object" && typeof n != "function" && TV("Object expected");
      var r, s;
      a && (r = n[_V("asyncDispose")]), r === void 0 && (r = n[_V("dispose")], a && (s = r)), typeof r != "function" && TV("Object not disposable"), s && (r = function () {
        try {
          s.call(this);
        } catch (o) {
          return Promise.reject(o);
        }
      }), e.push([a, r, n]);
    } else a && e.push([a]);
    return n;
  },
  oGe = (e, n, a) => {
    var r = typeof SuppressedError == "function" ? SuppressedError : function (i, l, m, d) {
        return d = Error(m), d.name = "SuppressedError", d.error = i, d.suppressed = l, d;
      },
      s = i => n = a ? new r(i, n, "An error was suppressed during disposal") : (a = !0, i),
      o = i => {
        for (; i = e.pop();) try {
          var l = i[1] && i[1].call(i[2]);
          if (i[0]) return Promise.resolve(l).then(o, m => (s(m), o()));
        } catch (m) {
          s(m);
        }
        if (a) throw n;
      };
    return o();
  },
  js = _e("IExtHostTerminalService"),
  mD = class extends pe {
    constructor(e, n, a, r) {
      super(), this._proxy = e, this._id = n, this._creationOptions = a, this._name = r, this._disposed = !1, this._state = {
        isInteractedWith: !1,
        shell: void 0
      }, this.isOpen = !1, this._onWillDispose = this._register(new w()), this.onWillDispose = this._onWillDispose.event, this._creationOptions = Object.freeze(this._creationOptions), this._pidPromise = new Promise(o => this._pidPromiseComplete = o);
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
        sendText(o, i = !0) {
          s._checkDisposed(), s._proxy.$sendText(s._id, o, i);
        },
        show(o) {
          s._checkDisposed(), s._proxy.$show(s._id, o);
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
    async create(e, n) {
      if (typeof this._id != "string") throw new Error("Terminal has already been created");
      await this._proxy.$createTerminal(this._id, {
        name: e.name,
        shellPath: e.shellPath ?? void 0,
        shellArgs: e.shellArgs ?? void 0,
        cwd: e.cwd ?? n?.cwd ?? void 0,
        env: e.env ?? void 0,
        icon: kV(e.iconPath) ?? void 0,
        color: nd.isThemeColor(e.color) ? e.color.id : void 0,
        initialText: e.message ?? void 0,
        strictEnv: e.strictEnv ?? void 0,
        hideFromUser: e.hideFromUser ?? void 0,
        forceShellIntegration: n?.forceShellIntegration ?? void 0,
        isFeatureTerminal: n?.isFeatureTerminal ?? void 0,
        isExtensionOwnedTerminal: !0,
        useShellEnvironment: n?.useShellEnvironment ?? void 0,
        location: n?.location || this._serializeParentTerminal(e.location, n?.resolvedExtHostIdentifier),
        isTransient: e.isTransient ?? void 0,
        shellIntegrationNonce: e.shellIntegrationNonce ?? void 0
      });
    }
    async createExtensionTerminal(e, n, a, r, s, o, i, l, m) {
      if (typeof this._id != "string") throw new Error("Terminal has already been created");
      if (await this._proxy.$createTerminal(this._id, {
        name: this._name,
        isExtensionCustomPtyTerminal: !0,
        icon: r,
        color: nd.isThemeColor(s) ? s.id : void 0,
        location: n?.location || this._serializeParentTerminal(e, a),
        isTransient: !0,
        hideFromUser: l ?? void 0,
        shellIntegrationNonce: o ?? void 0,
        metadata: i ?? void 0,
        convertEol: m ?? void 0
      }), typeof this._id == "string") throw new Error("Terminal creation failed");
      return this._id;
    }
    _serializeParentTerminal(e, n) {
      return typeof e == "object" ? "parentTerminal" in e && e.parentTerminal && n ? {
        parentTerminal: n
      } : "viewColumn" in e ? {
        viewColumn: Ma.from(e.viewColumn),
        preserveFocus: e.preserveFocus
      } : void 0 : e;
    }
    _checkDisposed() {
      if (this._disposed) throw new Error("Terminal has already been disposed");
    }
    set name(e) {
      this._name = e;
    }
    setExitStatus(e, n) {
      this._exitStatus = Object.freeze({
        code: e,
        reason: n
      });
    }
    setDimensions(e, n) {
      return e === this._cols && n === this._rows || e === 0 || n === 0 ? !1 : (this._cols = e, this._rows = n, !0);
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
      this._pidPromiseComplete ? (this._pidPromiseComplete(e), this._pidPromiseComplete = void 0) : this._pidPromise.then(n => {
        n !== e && (this._pidPromise = Promise.resolve(e));
      });
    }
  },
  yT = class extends pe {
    constructor(e) {
      super(), this._pty = e, this.id = 0, this.shouldPersist = !1, this._onProcessData = this._register(new w()), this.onProcessData = this._onProcessData.event, this._onProcessDataBuffer = this._register(new w()), this.onProcessDataBuffer = this._onProcessDataBuffer.event, this._onProcessReady = this._register(new w()), this._onDidChangeProperty = this._register(new w()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new w()), this.onProcessExit = this._onProcessExit.event, this._unacknowledgedCharCount = 0, this._isOutputPaused = !1;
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
    updateProperty(e, n) {
      throw new Error(`updateProperty is not suppported in extension owned terminals. property: ${e}, value: ${n}`);
    }
    async start() {}
    shutdown() {
      this._pty.close();
    }
    input(e) {
      this._pty.handleInput?.(e);
    }
    sendSignal(e) {}
    resize(e, n) {
      this._pty.setDimensions?.({
        columns: e,
        rows: n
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
      const n = this._pty.onDidWriteBuffer;
      n ? this._register(n(a => {
        const r = $.wrap(a);
        this._handleOutputChars(r.toString().length), this._onProcessDataBuffer.fire(r);
      })) : this._register(this._pty.onDidWrite(a => {
        this._handleOutputChars(a.length), this._onProcessData.fire(a);
      })), this._register(this._pty.onDidClose?.((a = void 0) => {
        this._onProcessExit.fire(a === void 0 ? void 0 : a);
      }) ?? pe.None), this._register(this._pty.onDidOverrideDimensions?.(a => {
        a && this._onDidChangeProperty.fire({
          type: "overrideDimensions",
          value: {
            cols: a.columns,
            rows: a.rows
          }
        });
      }) ?? pe.None), this._register(this._pty.onDidChangeName?.(a => {
        this._onDidChangeProperty.fire({
          type: "title",
          value: a
        });
      }) ?? pe.None), this._pty.open(e || void 0), e && this._pty.setDimensions?.(e), this._onProcessReady.fire({
        pid: -1,
        cwd: "",
        windowsPty: void 0
      });
    }
  },
  iGe = 1,
  n1 = class extends pe {
    constructor(e, n, a) {
      super(), this._extHostCommands = n, this._terminals = [], this._terminalProcesses = new Map(), this._terminalProcessDisposables = {}, this._extensionTerminalAwaitingStart = {}, this._getTerminalPromises = {}, this._environmentVariableCollections = new Map(), this._lastQuickFixCommands = this._register(new va()), this._linkProviders = new Set(), this._completionProviders = new Map(), this._profileProviders = new Map(), this._quickFixProviders = new Map(), this._terminalLinkCache = new Map(), this._terminalLinkCancellationSource = new Map(), this._onDidCloseTerminal = this._register(new w()), this.onDidCloseTerminal = this._onDidCloseTerminal.event, this._onDidOpenTerminal = this._register(new w()), this.onDidOpenTerminal = this._onDidOpenTerminal.event, this._onDidChangeActiveTerminal = this._register(new w()), this.onDidChangeActiveTerminal = this._onDidChangeActiveTerminal.event, this._onDidChangeTerminalDimensions = this._register(new w()), this.onDidChangeTerminalDimensions = this._onDidChangeTerminalDimensions.event, this._onDidChangeTerminalState = this._register(new w()), this.onDidChangeTerminalState = this._onDidChangeTerminalState.event, this._onDidChangeShell = this._register(new w()), this.onDidChangeShell = this._onDidChangeShell.event, this._onDidWriteTerminalData = new w({
        onWillAddFirstListener: () => this._proxy.$startSendingDataEvents(),
        onDidRemoveLastListener: () => this._proxy.$stopSendingDataEvents()
      }), this.onDidWriteTerminalData = this._onDidWriteTerminalData.event, this._onDidExecuteCommand = new w({
        onWillAddFirstListener: () => this._proxy.$startSendingCommandEvents(),
        onDidRemoveLastListener: () => this._proxy.$stopSendingCommandEvents()
      }), this.onDidExecuteTerminalCommand = this._onDidExecuteCommand.event, this._proxy = a.getProxy(Te.MainThreadTerminalService), this._bufferer = new aGe(this._proxy.$sendProcessData), this._rawBufferer = new rGe(this._proxy.$sendProcessDataBuffer), this._proxy.$registerProcessSupport(e), this._extHostCommands.registerArgumentProcessor({
        processArgument: r => {
          const s = o => {
            const i = o;
            return this.getTerminalById(i.instanceId)?.value;
          };
          switch (r?.$mid) {
            case Vn.TerminalContext:
              return s(r);
            default:
              {
                if (Array.isArray(r)) for (let o = 0; o < r.length && r[o].$mid === Vn.TerminalContext; o++) r[o] = s(r[o]);
                return r;
              }
          }
        }
      }), this._register({
        dispose: () => {
          for (const [r, s] of this._terminalProcesses) s.shutdown(!0);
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
    createExtensionTerminal(e, n) {
      const a = new mD(this._proxy, qn(), e, e.name),
        r = new yT(e.pty);
      return a.createExtensionTerminal(e.location, n, this._serializeParentTerminal(e, n).resolvedExtHostIdentifier, kV(e.iconPath), mGe(e.color), e.shellIntegrationNonce, e.metadata, e.hideFromUser, e.convertEol).then(s => {
        if (!this.getTerminalById(s)) return;
        const o = this._setupExtHostProcessListeners(s, r);
        this._storeTerminalProcessDisposable(s, o);
      }), this._terminals.push(a), a.value;
    }
    _serializeParentTerminal(e, n) {
      if (n = n || {}, e.location && typeof e.location == "object" && "parentTerminal" in e.location) {
        const a = e.location.parentTerminal;
        if (a) {
          const r = this._terminals.find(s => s.value === a);
          r && (n.resolvedExtHostIdentifier = r._id);
        }
      } else e.location && typeof e.location != "object" ? n.location = e.location : n.location && typeof n.location == "object" && "splitActiveTerminal" in n.location && (n.location = {
        splitActiveTerminal: !0
      });
      return n;
    }
    attachPtyToTerminal(e, n) {
      if (!this.getTerminalById(e)) throw new Error(`Cannot resolve terminal with id ${e} for virtual process`);
      const r = new yT(n),
        s = this._setupExtHostProcessListeners(e, r);
      this._storeTerminalProcessDisposable(e, s);
    }
    async $acceptActiveTerminalChanged(e) {
      const n = this._activeTerminal;
      if (e === null) {
        this._activeTerminal = void 0, n !== this._activeTerminal && this._onDidChangeActiveTerminal.fire(this._activeTerminal);
        return;
      }
      const a = this.getTerminalById(e);
      a && (this._activeTerminal = a, n !== this._activeTerminal && this._onDidChangeActiveTerminal.fire(this._activeTerminal.value));
    }
    async $acceptTerminalProcessData(e, n) {
      const a = this.getTerminalById(e);
      a && this._onDidWriteTerminalData.fire({
        terminal: a.value,
        data: n
      });
    }
    async $acceptTerminalDimensions(e, n, a) {
      const r = this.getTerminalById(e);
      r && r.setDimensions(n, a) && this._onDidChangeTerminalDimensions.fire({
        terminal: r.value,
        dimensions: r.value.dimensions
      });
    }
    async $acceptDidExecuteCommand(e, n) {
      const a = this.getTerminalById(e);
      a && this._onDidExecuteCommand.fire({
        terminal: a.value,
        ...n
      });
    }
    async $acceptTerminalMaximumDimensions(e, n, a) {
      this._terminalProcesses.get(e)?.resize(n, a);
    }
    async $acceptTerminalTitleChange(e, n) {
      const a = this.getTerminalById(e);
      a && (a.name = n);
    }
    async $acceptTerminalClosed(e, n, a) {
      this._cleanUpTerminalProcess(e), this._terminalLinkCache.delete(e);
      const r = this._terminalLinkCancellationSource.get(e);
      r && (this._terminalLinkCancellationSource.delete(e), r.dispose(!0));
      const s = this._getTerminalObjectIndexById(this._terminals, e);
      if (s !== null) {
        const o = this._terminals.splice(s, 1)[0];
        o.setExitStatus(n, a), this._onDidCloseTerminal.fire(o.value);
      }
    }
    $acceptTerminalOpened(e, n, a, r) {
      if (n) {
        const i = this._getTerminalObjectIndexById(this._terminals, n);
        if (i !== null) {
          this._terminals[i]._id = e, this._onDidOpenTerminal.fire(this.terminals[i]), this._terminals[i].isOpen = !0;
          return;
        }
      }
      const s = {
          name: r.name,
          shellPath: r.executable,
          shellArgs: r.args,
          cwd: typeof r.cwd == "string" ? r.cwd : A.revive(r.cwd),
          env: r.env,
          hideFromUser: r.hideFromUser
        },
        o = new mD(this._proxy, e, s, a);
      this._terminals.push(o), this._onDidOpenTerminal.fire(o.value), o.isOpen = !0;
    }
    async $acceptTerminalProcessId(e, n) {
      this.getTerminalById(e)?._setProcessId(n);
    }
    async $startExtensionTerminal(e, n) {
      const a = this.getTerminalById(e);
      if (!a) return {
        message: h(2929, null, e)
      };
      a.isOpen || (await new Promise(s => {
        const o = this.onDidOpenTerminal(async i => {
          i === a.value && (o.dispose(), s());
        });
      }));
      const r = this._terminalProcesses.get(e);
      r ? r.startSendingEvents(n) : this._extensionTerminalAwaitingStart[e] = {
        initialDimensions: n
      };
    }
    _setupExtHostProcessListeners(e, n) {
      var a = [];
      try {
        const o = sGe(a, new NB(new ke()));
        n instanceof yT && o.rawValue?.add(n), o.rawValue?.add(n.onProcessReady(l => this._proxy.$sendProcessReady(e, l.pid, l.cwd, l.windowsPty))), o.rawValue?.add(n.onDidChangeProperty(l => this._proxy.$sendProcessProperty(e, l))), n instanceof yT && n.usesDataBuffer ? o.rawValue?.add(this._rawBufferer.startBuffering(e, n.onProcessDataBuffer)) : o.rawValue?.add(this._bufferer.startBuffering(e, n.onProcessData)), o.rawValue?.add(n.onProcessExit(l => this._onProcessExit(e, l))), this._terminalProcesses.set(e, n);
        const i = this._extensionTerminalAwaitingStart[e];
        if (i && n instanceof yT) try {
          n.startSendingEvents(i.initialDimensions);
        } catch (l) {
          throw this._terminalProcesses.delete(e), l;
        } finally {
          delete this._extensionTerminalAwaitingStart[e];
        }
        return o.transferOut();
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        oGe(a, r, s);
      }
    }
    $acceptProcessAckDataEvent(e, n) {
      this._terminalProcesses.get(e)?.acknowledgeDataEvent(n);
    }
    $acceptProcessInput(e, n) {
      this._terminalProcesses.get(e)?.input(n);
    }
    $acceptTerminalInteraction(e) {
      const n = this.getTerminalById(e);
      n?.setInteractedWith() && this._onDidChangeTerminalState.fire(n.value);
    }
    $acceptTerminalSelection(e, n) {
      this.getTerminalById(e)?.setSelection(n);
    }
    $acceptProcessResize(e, n, a) {
      try {
        this._terminalProcesses.get(e)?.resize(n, a);
      } catch (r) {
        if (r.code !== "EPIPE" && r.code !== "ERR_IPC_CHANNEL_CLOSED") throw r;
      }
    }
    $acceptProcessShutdown(e, n) {
      this._terminalProcesses.get(e)?.shutdown(n);
    }
    $acceptProcessRequestInitialCwd(e) {
      this._terminalProcesses.get(e)?.getInitialCwd().then(n => this._proxy.$sendProcessProperty(e, {
        type: "initialCwd",
        value: n
      }));
    }
    $acceptProcessRequestCwd(e) {
      this._terminalProcesses.get(e)?.getCwd().then(n => this._proxy.$sendProcessProperty(e, {
        type: "cwd",
        value: n
      }));
    }
    $acceptProcessRequestLatency(e) {
      return Promise.resolve(e);
    }
    registerProfileProvider(e, n, a) {
      if (this._profileProviders.has(n)) throw new Error(`Terminal profile provider "${n}" already registered`);
      return this._profileProviders.set(n, a), this._proxy.$registerProfileProvider(n, e.identifier.value), new Xe(() => {
        this._profileProviders.delete(n), this._proxy.$unregisterProfileProvider(n);
      });
    }
    registerTerminalCompletionProvider(e, n, ...a) {
      if (this._completionProviders.has(n.id)) throw new Error(`Terminal completion provider "${n.id}" already registered`);
      return this._completionProviders.set(n.id, n), this._proxy.$registerCompletionProvider(n.id, e.identifier.value, ...a), new Xe(() => {
        this._completionProviders.delete(n.id), this._proxy.$unregisterCompletionProvider(n.id);
      });
    }
    async $provideTerminalCompletions(e, n) {
      const a = new on().token;
      if (a.isCancellationRequested || !this.activeTerminal) return;
      const r = this._completionProviders.get(e);
      if (!r) return;
      const s = await r.provideTerminalCompletions(this.activeTerminal, n, a);
      if (s != null) return TP.from(s);
    }
    $acceptTerminalShellType(e, n) {
      const a = this.getTerminalById(e);
      a?.setShellType(n) && this._onDidChangeTerminalState.fire(a.value);
    }
    registerTerminalQuickFixProvider(e, n, a) {
      if (this._quickFixProviders.has(e)) throw new Error(`Terminal quick fix provider "${e}" is already registered`);
      return this._quickFixProviders.set(e, a), this._proxy.$registerQuickFixProvider(e, n), new Xe(() => {
        this._quickFixProviders.delete(e), this._proxy.$unregisterQuickFixProvider(e);
      });
    }
    async $provideTerminalQuickFixes(e, n) {
      const a = new on().token;
      if (a.isCancellationRequested) return;
      const r = this._quickFixProviders.get(e);
      if (!r) return;
      const s = await r.provideTerminalQuickFixes(n, a);
      if (s === null || Array.isArray(s) && s.length === 0) return;
      const o = new ke();
      if (this._lastQuickFixCommands.value = o, !Array.isArray(s)) return s ? uR.from(s, this._extHostCommands.converter, o) : void 0;
      const i = [];
      for (const l of s) {
        const m = uR.from(l, this._extHostCommands.converter, o);
        m && i.push(m);
      }
      return i;
    }
    async $createContributedProfileTerminal(e, n) {
      const a = new on().token;
      let r = await this._profileProviders.get(e)?.provideTerminalProfile(a);
      if (!a.isCancellationRequested) {
        if (r && !("options" in r) && (r = {
          options: r
        }), !r || !("options" in r)) throw new Error(`No terminal profile options provided for id "${e}"`);
        if ("pty" in r.options) {
          this.createExtensionTerminal(r.options, n);
          return;
        }
        this.createTerminalFromOptions(r.options, n);
      }
    }
    registerLinkProvider(e) {
      return this._linkProviders.add(e), this._linkProviders.size === 1 && this._proxy.$startLinkProvider(), new Xe(() => {
        this._linkProviders.delete(e), this._linkProviders.size === 0 && this._proxy.$stopLinkProvider();
      });
    }
    async $provideLinks(e, n) {
      const a = this.getTerminalById(e);
      if (!a) return [];
      this._terminalLinkCache.delete(e), this._terminalLinkCancellationSource.get(e)?.dispose(!0);
      const s = new on();
      this._terminalLinkCancellationSource.set(e, s);
      const o = [],
        i = {
          terminal: a.value,
          line: n
        },
        l = [];
      for (const u of this._linkProviders) l.push(yi.withAsyncBody(async p => {
        const _ = s.token.onCancellationRequested(() => p({
          provider: u,
          links: []
        }));
        try {
          const g = (await u.provideTerminalLinks(i, s.token)) || [];
          p({
            provider: u,
            links: s.token.isCancellationRequested ? [] : g
          });
        } finally {
          _.dispose();
        }
      }));
      const m = await Promise.all(l);
      if (s.token.isCancellationRequested) return [];
      const d = new Map();
      for (const u of m) u && u.links.length > 0 && o.push(...u.links.map(p => {
        const _ = {
          id: iGe++,
          startIndex: p.startIndex,
          length: p.length,
          label: p.tooltip
        };
        return d.set(_.id, {
          provider: u.provider,
          link: p
        }), _;
      }));
      return this._terminalLinkCache.set(e, d), o;
    }
    $activateLink(e, n) {
      const a = this._terminalLinkCache.get(e)?.get(n);
      a && a.provider.handleTerminalLink(a.link);
    }
    _onProcessExit(e, n) {
      this._cleanUpTerminalProcess(e), this._proxy.$sendProcessExit(e, n);
    }
    _cleanUpTerminalProcess(e) {
      this._bufferer.stopBuffering(e), this._rawBufferer.stopBuffering(e), this._terminalProcesses.delete(e), delete this._extensionTerminalAwaitingStart[e];
      const n = this._terminalProcessDisposables[e];
      n && (n.dispose(), delete this._terminalProcessDisposables[e]);
    }
    _storeTerminalProcessDisposable(e, n) {
      this._terminalProcesses.has(e) ? this._terminalProcessDisposables[e] = n : n.dispose();
    }
    getTerminalById(e) {
      return this._getTerminalObjectById(this._terminals, e);
    }
    getTerminalIdByApiObject(e) {
      const n = this._terminals.findIndex(a => a.value === e);
      return n >= 0 ? n : null;
    }
    _getTerminalObjectById(e, n) {
      const a = this._getTerminalObjectIndexById(e, n);
      return a !== null ? e[a] : null;
    }
    _getTerminalObjectIndexById(e, n) {
      const a = e.findIndex(r => r._id === n);
      return a >= 0 ? a : null;
    }
    getEnvironmentVariableCollection(e) {
      let n = this._environmentVariableCollections.get(e.identifier.value);
      return n || (n = this._register(new gV()), this._setEnvironmentVariableCollection(e.identifier.value, n)), n.getScopedEnvironmentVariableCollection(void 0);
    }
    _syncEnvironmentVariableCollection(e, n) {
      const a = eGe(n.map),
        r = nGe(n.descriptionMap);
      this._proxy.$setEnvironmentVariableCollection(e, n.persistent, a.length === 0 ? void 0 : a, r);
    }
    $initEnvironmentVariableCollections(e) {
      e.forEach(n => {
        const a = n[0],
          r = this._register(new gV(n[1]));
        this._setEnvironmentVariableCollection(a, r);
      });
    }
    $acceptDefaultProfile(e, n) {
      const a = this._defaultProfile;
      this._defaultProfile = e, this._defaultAutomationProfile = n, a?.path !== e.path && this._onDidChangeShell.fire(e.path);
    }
    _setEnvironmentVariableCollection(e, n) {
      this._environmentVariableCollections.set(e, n), this._register(n.onDidChangeCollection(() => {
        this._syncEnvironmentVariableCollection(e, n);
      }));
    }
  };
n1 = J([e1(1, Mr), e1(2, ze)], n1);
var gV = class extends pe {
    constructor(e) {
      super(), this.map = new Map(), this.scopedCollections = new Map(), this.descriptionMap = new Map(), this._persistent = !0, this._onDidChangeCollection = this._register(new w()), this.map = new Map(e);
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
      const n = this.getScopeKey(e);
      let a = this.scopedCollections.get(n);
      return a || (a = new lGe(this, e), this.scopedCollections.set(n, a), this._register(a.onDidChangeCollection(() => this._onDidChangeCollection.fire()))), a;
    }
    replace(e, n, a, r) {
      this._setIfDiffers(e, {
        value: n,
        type: p_.Replace,
        options: a ?? {
          applyAtProcessCreation: !0
        },
        scope: r
      });
    }
    append(e, n, a, r) {
      this._setIfDiffers(e, {
        value: n,
        type: p_.Append,
        options: a ?? {
          applyAtProcessCreation: !0
        },
        scope: r
      });
    }
    prepend(e, n, a, r) {
      this._setIfDiffers(e, {
        value: n,
        type: p_.Prepend,
        options: a ?? {
          applyAtProcessCreation: !0
        },
        scope: r
      });
    }
    _setIfDiffers(e, n) {
      if (n.options && n.options.applyAtProcessCreation === !1 && !n.options.applyAtShellIntegration) throw new Error("EnvironmentVariableMutatorOptions must apply at either process creation or shell integration");
      const a = this.getKey(e, n.scope),
        r = this.map.get(a),
        s = n.options ? {
          applyAtProcessCreation: n.options.applyAtProcessCreation ?? !1,
          applyAtShellIntegration: n.options.applyAtShellIntegration ?? !1
        } : {
          applyAtProcessCreation: !0
        };
      if (!r || r.value !== n.value || r.type !== n.type || r.options?.applyAtProcessCreation !== s.applyAtProcessCreation || r.options?.applyAtShellIntegration !== s.applyAtShellIntegration || r.scope?.workspaceFolder?.index !== n.scope?.workspaceFolder?.index) {
        const o = this.getKey(e, n.scope),
          i = {
            variable: e,
            ...n,
            options: s
          };
        this.map.set(o, i), this._onDidChangeCollection.fire();
      }
    }
    get(e, n) {
      const a = this.getKey(e, n),
        r = this.map.get(a);
      return r ? vV(r) : void 0;
    }
    getKey(e, n) {
      const a = this.getScopeKey(n);
      return a.length ? `${e}:::${a}` : e;
    }
    getScopeKey(e) {
      return this.getWorkspaceKey(e?.workspaceFolder) ?? "";
    }
    getWorkspaceKey(e) {
      return e ? e.uri.toString() : void 0;
    }
    getVariableMap(e) {
      const n = new Map();
      for (const [a, r] of this.map) this.getScopeKey(r.scope) === this.getScopeKey(e) && n.set(r.variable, vV(r));
      return n;
    }
    delete(e, n) {
      const a = this.getKey(e, n);
      this.map.delete(a), this._onDidChangeCollection.fire();
    }
    clear(e) {
      if (e?.workspaceFolder) {
        for (const [n, a] of this.map) a.scope?.workspaceFolder?.index === e.workspaceFolder.index && this.map.delete(n);
        this.clearDescription(e);
      } else this.map.clear(), this.descriptionMap.clear();
      this._onDidChangeCollection.fire();
    }
    setDescription(e, n) {
      const a = this.getScopeKey(n),
        r = this.descriptionMap.get(a);
      if (!r || r.description !== e) {
        let s;
        typeof e == "string" ? s = e : s = e?.value.split(`

`)[0];
        const o = {
          description: s,
          scope: n
        };
        this.descriptionMap.set(a, o), this._onDidChangeCollection.fire();
      }
    }
    getDescription(e) {
      const n = this.getScopeKey(e);
      return this.descriptionMap.get(n)?.description;
    }
    clearDescription(e) {
      const n = this.getScopeKey(e);
      this.descriptionMap.delete(n);
    }
  },
  lGe = class {
    constructor(e, n) {
      this.collection = e, this.scope = n, this._onDidChangeCollection = new w();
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
    replace(e, n, a) {
      this.collection.replace(e, n, a, this.scope);
    }
    append(e, n, a) {
      this.collection.append(e, n, a, this.scope);
    }
    prepend(e, n, a) {
      this.collection.prepend(e, n, a, this.scope);
    }
    get(e) {
      return this.collection.get(e, this.scope);
    }
    forEach(e, n) {
      this.collection.getVariableMap(this.scope).forEach((a, r) => e.call(n, r, a, this), this.scope);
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
  cD = class extends n1 {
    constructor(e, n) {
      super(!1, e, n);
    }
    createTerminal(e, n, a) {
      throw new UA();
    }
    createTerminalFromOptions(e, n) {
      throw new UA();
    }
  };
cD = J([e1(0, Mr), e1(1, ze)], cD);
function kV(e) {
  if (!(!e || typeof e == "string")) return "id" in e ? {
    id: e.id,
    color: e.color
  } : e;
}
function mGe(e) {
  return nd.isThemeColor(e) ? e : void 0;
}
function vV(e) {
  const n = {
    ...e
  };
  return delete n.scope, n.options = n.options ?? void 0, delete n.variable, n;
}
T();
var dD = _e("extHostEventLoopMonitor"),
  Ukt = 20 * 6e4,
  cGe = 50;
T(), T(), T();
function CT(e, n = _n) {
  return eN(e, n) ? e.charAt(0).toUpperCase() + e.slice(1) : e;
}
function dGe(e, n) {
  return e.replace(/^~($|\/|\\)/, `${n}$1`);
}
T(), T(), T();
var uGe = 60,
  pGe = uGe * 60,
  uD = pGe * 24,
  wkt = uD * 7,
  Lkt = uD * 30,
  Gkt = uD * 365;
function _Ge(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var TGe = {
  DateTimeFormat(e, n) {
    try {
      return new Intl.DateTimeFormat(e, n);
    } catch {
      return new Intl.DateTimeFormat(void 0, n);
    }
  },
  Collator(e, n) {
    try {
      return new Intl.Collator(e, n);
    } catch {
      return new Intl.Collator(void 0, n);
    }
  },
  Segmenter(e, n) {
    try {
      return new Intl.Segmenter(e, n);
    } catch {
      return new Intl.Segmenter(void 0, n);
    }
  },
  Locale(e, n) {
    try {
      return new Intl.Locale(e, n);
    } catch {
      return new Intl.Locale(gi, n);
    }
  }
};
T();
var hV = class P_e {
    constructor(n) {
      const a = t5(n);
      this._defaultValue = a, this._asciiMap = P_e._createAsciiMap(a), this._map = new Map();
    }
    static _createAsciiMap(n) {
      const a = new Uint8Array(256);
      return a.fill(n), a;
    }
    set(n, a) {
      const r = t5(a);
      n >= 0 && n < 256 ? this._asciiMap[n] = r : this._map.set(n, r);
    }
    get(n) {
      return n >= 0 && n < 256 ? this._asciiMap[n] : this._map.get(n) || this._defaultValue;
    }
    clear() {
      this._asciiMap.fill(this._defaultValue), this._map.clear();
    }
  },
  gGe = class extends hV {
    constructor(e, n) {
      super(0), this._segmenter = null, this._cachedLine = null, this._cachedSegments = [], this.intlSegmenterLocales = n, this.intlSegmenterLocales.length > 0 ? this._segmenter = TGe.Segmenter(this.intlSegmenterLocales, {
        granularity: "word"
      }) : this._segmenter = null;
      for (let a = 0, r = e.length; a < r; a++) this.set(e.charCodeAt(a), 2);
      this.set(te.Space, 1), this.set(te.Tab, 1);
    }
    findPrevIntlWordBeforeOrAtOffset(e, n) {
      let a = null;
      for (const r of this._getIntlSegmenterWordsOnLine(e)) {
        if (r.index > n) break;
        a = r;
      }
      return a;
    }
    findNextIntlWordAtOrAfterOffset(e, n) {
      for (const a of this._getIntlSegmenterWordsOnLine(e)) if (!(a.index < n)) return a;
      return null;
    }
    _getIntlSegmenterWordsOnLine(e) {
      return this._segmenter ? this._cachedLine === e ? this._cachedSegments : (this._cachedLine = e, this._cachedSegments = this._filterWordSegments(this._segmenter.segment(e)), this._cachedSegments) : [];
    }
    _filterWordSegments(e) {
      const n = [];
      for (const a of e) this._isWordLike(a) && n.push(a);
      return n;
    }
    _isWordLike(e) {
      return !!e.isWordLike;
    }
  },
  fV = new Rp(10);
function kGe(e, n) {
  const a = `${e}/${n.join(",")}`;
  let r = fV.get(a);
  return r || (r = new gGe(e, n), fV.set(a, r)), r;
}
T(), T();