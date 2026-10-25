var Wm = f(ut => {
  "use strict";

  Object.defineProperty(ut, "__esModule", {
    value: !0
  });
  ut.ProposedFeatures = ut.BaseLanguageClient = ut.MessageTransports = ut.SuspendMode = ut.State = ut.CloseAction = ut.ErrorAction = ut.RevealOutputChannelOn = void 0;
  var Ze = require("vscode"),
    J = Re(),
    j0 = CS(),
    J0 = yS(),
    ar = An(),
    dc = Ss(),
    Yh = St(),
    eU = W_(),
    Qn = qe(),
    tU = gp(),
    Hh = JS(),
    Vh = th(),
    Vi = nh(),
    nU = rh(),
    rU = ih(),
    iU = oh(),
    oU = sh(),
    aU = ch(),
    sU = qp(),
    cU = dh(),
    lU = uh(),
    dU = _h(),
    uU = mh(),
    Hm = gh(),
    _U = Eh(),
    pU = Sh(),
    mU = Th(),
    gU = bh(),
    fU = Ch(),
    EU = vh(),
    SU = Rh(),
    hU = yh(),
    TU = Oh(),
    bU = Nh(),
    CU = Ih(),
    vU = Dh(),
    RU = wh(),
    yU = xh(),
    $i = Lh(),
    OU = kh(),
    NU = Fh(),
    IU = Bh(),
    AU = Gh(),
    la;
  (function (t) {
    t[t.Info = 1] = "Info", t[t.Warn = 2] = "Warn", t[t.Error = 3] = "Error", t[t.Never = 4] = "Never";
  })(la = ut.RevealOutputChannelOn || (ut.RevealOutputChannelOn = {}));
  var _c;
  (function (t) {
    t[t.Continue = 1] = "Continue", t[t.Shutdown = 2] = "Shutdown";
  })(_c = ut.ErrorAction || (ut.ErrorAction = {}));
  var oi;
  (function (t) {
    t[t.DoNotRestart = 1] = "DoNotRestart", t[t.Restart = 2] = "Restart";
  })(oi = ut.CloseAction || (ut.CloseAction = {}));
  var uc;
  (function (t) {
    t[t.Stopped = 1] = "Stopped", t[t.Starting = 3] = "Starting", t[t.Running = 2] = "Running";
  })(uc = ut.State || (ut.State = {}));
  var DU;
  (function (t) {
    t.off = "off", t.on = "on";
  })(DU = ut.SuspendMode || (ut.SuspendMode = {}));
  var Vm = class {
      constructor(e, n) {
        this.client = e, this.maxRestartCount = n, this.restarts = [];
      }
      error(e, n, r) {
        return r && r <= 3 ? {
          action: _c.Continue
        } : {
          action: _c.Shutdown
        };
      }
      closed() {
        return this.restarts.push(Date.now()), this.restarts.length <= this.maxRestartCount ? {
          action: oi.Restart
        } : this.restarts[this.restarts.length - 1] - this.restarts[0] <= 180 * 1e3 ? {
          action: oi.DoNotRestart,
          message: `The ${this.client.name} server crashed ${this.maxRestartCount + 1} times in the last 3 minutes. The server will not be restarted. See the output for more information.`
        } : (this.restarts.shift(), {
          action: oi.Restart
        });
      }
    },
    xe;
  (function (t) {
    t.Initial = "initial", t.Starting = "starting", t.StartFailed = "startFailed", t.Running = "running", t.Stopping = "stopping", t.Stopped = "stopped";
  })(xe || (xe = {}));
  var wU;
  (function (t) {
    function e(n) {
      return n && J.MessageReader.is(n.reader) && J.MessageWriter.is(n.writer);
    }
    t.is = e;
  })(wU = ut.MessageTransports || (ut.MessageTransports = {}));
  var da = class t {
    constructor(e, n, r) {
      this._traceFormat = J.TraceFormat.Text, this._diagnosticQueue = new Map(), this._diagnosticQueueState = {
        state: "idle"
      }, this._features = [], this._dynamicFeatures = new Map(), this.workspaceEditLock = new dc.Semaphore(1), this._id = e, this._name = n, r = r || {};
      let i = {
        isTrusted: !1,
        supportHtml: !1
      };
      r.markdown !== void 0 && (i.isTrusted = r.markdown.isTrusted === !0, i.supportHtml = r.markdown.supportHtml === !0), this._clientOptions = {
        documentSelector: r.documentSelector ?? [],
        synchronize: r.synchronize ?? {},
        diagnosticCollectionName: r.diagnosticCollectionName,
        outputChannelName: r.outputChannelName ?? this._name,
        revealOutputChannelOn: r.revealOutputChannelOn ?? la.Error,
        stdioEncoding: r.stdioEncoding ?? "utf8",
        initializationOptions: r.initializationOptions,
        initializationFailedHandler: r.initializationFailedHandler,
        progressOnInitialization: !!r.progressOnInitialization,
        errorHandler: r.errorHandler ?? this.createDefaultErrorHandler(r.connectionOptions?.maxRestartCount),
        middleware: r.middleware ?? {},
        uriConverters: r.uriConverters,
        workspaceFolder: r.workspaceFolder,
        connectionOptions: r.connectionOptions,
        markdown: i,
        diagnosticPullOptions: r.diagnosticPullOptions ?? {
          onChange: !0,
          onSave: !1
        },
        notebookDocumentOptions: r.notebookDocumentOptions ?? {}
      }, this._clientOptions.synchronize = this._clientOptions.synchronize || {}, this._state = xe.Initial, this._ignoredRegistrations = new Set(), this._listeners = [], this._notificationHandlers = new Map(), this._pendingNotificationHandlers = new Map(), this._notificationDisposables = new Map(), this._requestHandlers = new Map(), this._pendingRequestHandlers = new Map(), this._requestDisposables = new Map(), this._progressHandlers = new Map(), this._pendingProgressHandlers = new Map(), this._progressDisposables = new Map(), this._connection = void 0, this._initializeResult = void 0, r.outputChannel ? (this._outputChannel = r.outputChannel, this._disposeOutputChannel = !1) : (this._outputChannel = void 0, this._disposeOutputChannel = !0), this._traceOutputChannel = r.traceOutputChannel, this._diagnostics = void 0, this._pendingOpenNotifications = new Set(), this._pendingChangeSemaphore = new dc.Semaphore(1), this._pendingChangeDelayer = new dc.Delayer(250), this._fileEvents = [], this._fileEventDelayer = new dc.Delayer(250), this._onStop = void 0, this._telemetryEmitter = new J.Emitter(), this._stateChangeEmitter = new J.Emitter(), this._trace = J.Trace.Off, this._tracer = {
        log: (o, a) => {
          ar.string(o) ? this.logTrace(o, a) : this.logObjectTrace(o);
        }
      }, this._c2p = j0.createConverter(r.uriConverters ? r.uriConverters.code2Protocol : void 0), this._p2c = J0.createConverter(r.uriConverters ? r.uriConverters.protocol2Code : void 0, this._clientOptions.markdown.isTrusted, this._clientOptions.markdown.supportHtml), this._syncedDocuments = new Map(), this.registerBuiltinFeatures();
    }
    get name() {
      return this._name;
    }
    get middleware() {
      return this._clientOptions.middleware ?? Object.create(null);
    }
    get clientOptions() {
      return this._clientOptions;
    }
    get protocol2CodeConverter() {
      return this._p2c;
    }
    get code2ProtocolConverter() {
      return this._c2p;
    }
    get onTelemetry() {
      return this._telemetryEmitter.event;
    }
    get onDidChangeState() {
      return this._stateChangeEmitter.event;
    }
    get outputChannel() {
      return this._outputChannel || (this._outputChannel = Ze.window.createOutputChannel(this._clientOptions.outputChannelName ? this._clientOptions.outputChannelName : this._name)), this._outputChannel;
    }
    get traceOutputChannel() {
      return this._traceOutputChannel ? this._traceOutputChannel : this.outputChannel;
    }
    get diagnostics() {
      return this._diagnostics;
    }
    get state() {
      return this.getPublicState();
    }
    get $state() {
      return this._state;
    }
    set $state(e) {
      let n = this.getPublicState();
      this._state = e;
      let r = this.getPublicState();
      r !== n && this._stateChangeEmitter.fire({
        oldState: n,
        newState: r
      });
    }
    getPublicState() {
      switch (this.$state) {
        case xe.Starting:
          return uc.Starting;
        case xe.Running:
          return uc.Running;
        default:
          return uc.Stopped;
      }
    }
    get initializeResult() {
      return this._initializeResult;
    }
    async sendRequest(e, ...n) {
      if (this.$state === xe.StartFailed || this.$state === xe.Stopping || this.$state === xe.Stopped) return Promise.reject(new J.ResponseError(J.ErrorCodes.ConnectionInactive, "Client is not running"));
      let r = await this.$start();
      return this._didChangeTextDocumentFeature.syncKind === J.TextDocumentSyncKind.Full && (await this.sendPendingFullTextDocumentChanges(r)), r.sendRequest(e, ...n);
    }
    onRequest(e, n) {
      let r = typeof e == "string" ? e : e.method;
      this._requestHandlers.set(r, n);
      let i = this.activeConnection(),
        o;
      return i !== void 0 ? (this._requestDisposables.set(r, i.onRequest(e, n)), o = {
        dispose: () => {
          let a = this._requestDisposables.get(r);
          a !== void 0 && (a.dispose(), this._requestDisposables.delete(r));
        }
      }) : (this._pendingRequestHandlers.set(r, n), o = {
        dispose: () => {
          this._pendingRequestHandlers.delete(r);
          let a = this._requestDisposables.get(r);
          a !== void 0 && (a.dispose(), this._requestDisposables.delete(r));
        }
      }), {
        dispose: () => {
          this._requestHandlers.delete(r), o.dispose();
        }
      };
    }
    async sendNotification(e, n) {
      if (this.$state === xe.StartFailed || this.$state === xe.Stopping || this.$state === xe.Stopped) return Promise.reject(new J.ResponseError(J.ErrorCodes.ConnectionInactive, "Client is not running"));
      let r = this._didChangeTextDocumentFeature.syncKind === J.TextDocumentSyncKind.Full,
        i;
      r && typeof e != "string" && e.method === J.DidOpenTextDocumentNotification.method && (i = n?.textDocument.uri, this._pendingOpenNotifications.add(i));
      let o = await this.$start();
      return r && (await this.sendPendingFullTextDocumentChanges(o)), i !== void 0 && this._pendingOpenNotifications.delete(i), o.sendNotification(e, n);
    }
    onNotification(e, n) {
      let r = typeof e == "string" ? e : e.method;
      this._notificationHandlers.set(r, n);
      let i = this.activeConnection(),
        o;
      return i !== void 0 ? (this._notificationDisposables.set(r, i.onNotification(e, n)), o = {
        dispose: () => {
          let a = this._notificationDisposables.get(r);
          a !== void 0 && (a.dispose(), this._notificationDisposables.delete(r));
        }
      }) : (this._pendingNotificationHandlers.set(r, n), o = {
        dispose: () => {
          this._pendingNotificationHandlers.delete(r);
          let a = this._notificationDisposables.get(r);
          a !== void 0 && (a.dispose(), this._notificationDisposables.delete(r));
        }
      }), {
        dispose: () => {
          this._notificationHandlers.delete(r), o.dispose();
        }
      };
    }
    async sendProgress(e, n, r) {
      if (this.$state === xe.StartFailed || this.$state === xe.Stopping || this.$state === xe.Stopped) return Promise.reject(new J.ResponseError(J.ErrorCodes.ConnectionInactive, "Client is not running"));
      try {
        return (await this.$start()).sendProgress(e, n, r);
      } catch (i) {
        throw this.error(`Sending progress for token ${n} failed.`, i), i;
      }
    }
    onProgress(e, n, r) {
      this._progressHandlers.set(n, {
        type: e,
        handler: r
      });
      let i = this.activeConnection(),
        o,
        a = this._clientOptions.middleware?.handleWorkDoneProgress,
        s = J.WorkDoneProgress.is(e) && a !== void 0 ? c => {
          a(n, c, () => r(c));
        } : r;
      return i !== void 0 ? (this._progressDisposables.set(n, i.onProgress(e, n, s)), o = {
        dispose: () => {
          let c = this._progressDisposables.get(n);
          c !== void 0 && (c.dispose(), this._progressDisposables.delete(n));
        }
      }) : (this._pendingProgressHandlers.set(n, {
        type: e,
        handler: r
      }), o = {
        dispose: () => {
          this._pendingProgressHandlers.delete(n);
          let c = this._progressDisposables.get(n);
          c !== void 0 && (c.dispose(), this._progressDisposables.delete(n));
        }
      }), {
        dispose: () => {
          this._progressHandlers.delete(n), o.dispose();
        }
      };
    }
    createDefaultErrorHandler(e) {
      if (e !== void 0 && e < 0) throw new Error(`Invalid maxRestartCount: ${e}`);
      return new Vm(this, e ?? 4);
    }
    async setTrace(e) {
      this._trace = e;
      let n = this.activeConnection();
      n !== void 0 && (await n.trace(this._trace, this._tracer, {
        sendNotification: !1,
        traceFormat: this._traceFormat
      }));
    }
    data2String(e) {
      if (e instanceof J.ResponseError) {
        let n = e;
        return `  Message: ${n.message}
  Code: ${n.code} ${n.data ? `
` + n.data.toString() : ""}`;
      }
      return e instanceof Error ? ar.string(e.stack) ? e.stack : e.message : ar.string(e) ? e : e.toString();
    }
    info(e, n, r = !0) {
      this.outputChannel.appendLine(`[Info  - ${new Date().toLocaleTimeString()}] ${e}`), n != null && this.outputChannel.appendLine(this.data2String(n)), r && this._clientOptions.revealOutputChannelOn <= la.Info && this.showNotificationMessage(J.MessageType.Info, e);
    }
    warn(e, n, r = !0) {
      this.outputChannel.appendLine(`[Warn  - ${new Date().toLocaleTimeString()}] ${e}`), n != null && this.outputChannel.appendLine(this.data2String(n)), r && this._clientOptions.revealOutputChannelOn <= la.Warn && this.showNotificationMessage(J.MessageType.Warning, e);
    }
    error(e, n, r = !0) {
      this.outputChannel.appendLine(`[Error - ${new Date().toLocaleTimeString()}] ${e}`), n != null && this.outputChannel.appendLine(this.data2String(n)), (r === "force" || r && this._clientOptions.revealOutputChannelOn <= la.Error) && this.showNotificationMessage(J.MessageType.Error, e);
    }
    showNotificationMessage(e, n) {
      n = n ?? "A request has failed. See the output for more information.", (e === J.MessageType.Error ? Ze.window.showErrorMessage : e === J.MessageType.Warning ? Ze.window.showWarningMessage : Ze.window.showInformationMessage)(n, "Go to output").then(i => {
        i !== void 0 && this.outputChannel.show(!0);
      });
    }
    logTrace(e, n) {
      this.traceOutputChannel.appendLine(`[Trace - ${new Date().toLocaleTimeString()}] ${e}`), n && this.traceOutputChannel.appendLine(this.data2String(n));
    }
    logObjectTrace(e) {
      e.isLSPMessage && e.type ? this.traceOutputChannel.append(`[LSP   - ${new Date().toLocaleTimeString()}] `) : this.traceOutputChannel.append(`[Trace - ${new Date().toLocaleTimeString()}] `), e && this.traceOutputChannel.appendLine(`${JSON.stringify(e)}`);
    }
    needsStart() {
      return this.$state === xe.Initial || this.$state === xe.Stopping || this.$state === xe.Stopped;
    }
    needsStop() {
      return this.$state === xe.Starting || this.$state === xe.Running;
    }
    activeConnection() {
      return this.$state === xe.Running && this._connection !== void 0 ? this._connection : void 0;
    }
    isRunning() {
      return this.$state === xe.Running;
    }
    async start() {
      if (this._disposed === "disposing" || this._disposed === "disposed") throw new Error("Client got disposed and can't be restarted.");
      if (this.$state === xe.Stopping) throw new Error("Client is currently stopping. Can only restart a full stopped client");
      if (this._onStart !== void 0) return this._onStart;
      let [e, n, r] = this.createOnStartPromise();
      this._onStart = e, this._diagnostics === void 0 && (this._diagnostics = this._clientOptions.diagnosticCollectionName ? Ze.languages.createDiagnosticCollection(this._clientOptions.diagnosticCollectionName) : Ze.languages.createDiagnosticCollection());
      for (let [i, o] of this._notificationHandlers) this._pendingNotificationHandlers.has(i) || this._pendingNotificationHandlers.set(i, o);
      for (let [i, o] of this._requestHandlers) this._pendingRequestHandlers.has(i) || this._pendingRequestHandlers.set(i, o);
      for (let [i, o] of this._progressHandlers) this._pendingProgressHandlers.has(i) || this._pendingProgressHandlers.set(i, o);
      this.$state = xe.Starting;
      try {
        let i = await this.createConnection();
        i.onNotification(J.LogMessageNotification.type, o => {
          switch (o.type) {
            case J.MessageType.Error:
              this.error(o.message, void 0, !1);
              break;
            case J.MessageType.Warning:
              this.warn(o.message, void 0, !1);
              break;
            case J.MessageType.Info:
              this.info(o.message, void 0, !1);
              break;
            default:
              this.outputChannel.appendLine(o.message);
          }
        }), i.onNotification(J.ShowMessageNotification.type, o => {
          switch (o.type) {
            case J.MessageType.Error:
              Ze.window.showErrorMessage(o.message);
              break;
            case J.MessageType.Warning:
              Ze.window.showWarningMessage(o.message);
              break;
            case J.MessageType.Info:
              Ze.window.showInformationMessage(o.message);
              break;
            default:
              Ze.window.showInformationMessage(o.message);
          }
        }), i.onRequest(J.ShowMessageRequest.type, o => {
          let a;
          switch (o.type) {
            case J.MessageType.Error:
              a = Ze.window.showErrorMessage;
              break;
            case J.MessageType.Warning:
              a = Ze.window.showWarningMessage;
              break;
            case J.MessageType.Info:
              a = Ze.window.showInformationMessage;
              break;
            default:
              a = Ze.window.showInformationMessage;
          }
          let s = o.actions || [];
          return a(o.message, ...s);
        }), i.onNotification(J.TelemetryEventNotification.type, o => {
          this._telemetryEmitter.fire(o);
        }), i.onRequest(J.ShowDocumentRequest.type, async o => {
          let a = async c => {
              let l = this.protocol2CodeConverter.asUri(c.uri);
              try {
                if (c.external === !0) return {
                  success: await Ze.env.openExternal(l)
                };
                {
                  let d = {};
                  return c.selection !== void 0 && (d.selection = this.protocol2CodeConverter.asRange(c.selection)), c.takeFocus === void 0 || c.takeFocus === !1 ? d.preserveFocus = !0 : c.takeFocus === !0 && (d.preserveFocus = !1), await Ze.window.showTextDocument(l, d), {
                    success: !0
                  };
                }
              } catch {
                return {
                  success: !1
                };
              }
            },
            s = this._clientOptions.middleware.window?.showDocument;
          return s !== void 0 ? s(o, a) : a(o);
        }), i.listen(), await this.initialize(i), n();
      } catch (i) {
        this.$state = xe.StartFailed, this.error(`${this._name} client: couldn't create connection to server.`, i, "force"), r(i);
      }
      return this._onStart;
    }
    createOnStartPromise() {
      let e, n;
      return [new Promise((i, o) => {
        e = i, n = o;
      }), e, n];
    }
    async initialize(e) {
      this.refreshTrace(e, !1);
      let n = this._clientOptions.initializationOptions,
        [r, i] = this._clientOptions.workspaceFolder !== void 0 ? [this._clientOptions.workspaceFolder.uri.fsPath, [{
          uri: this._c2p.asUri(this._clientOptions.workspaceFolder.uri),
          name: this._clientOptions.workspaceFolder.name
        }]] : [this._clientGetRootPath(), null],
        o = {
          processId: null,
          clientInfo: {
            name: Ze.env.appName,
            version: Ze.version
          },
          locale: this.getLocale(),
          rootPath: r || null,
          rootUri: r ? this._c2p.asUri(Ze.Uri.file(r)) : null,
          capabilities: this.computeClientCapabilities(),
          initializationOptions: ar.func(n) ? n() : n,
          trace: J.Trace.toString(this._trace),
          workspaceFolders: i
        };
      if (this.fillInitializeParams(o), this._clientOptions.progressOnInitialization) {
        let a = Yh.generateUuid(),
          s = new eU.ProgressPart(e, a);
        o.workDoneToken = a;
        try {
          let c = await this.doInitialize(e, o);
          return s.done(), c;
        } catch (c) {
          throw s.cancel(), c;
        }
      } else return this.doInitialize(e, o);
    }
    async doInitialize(e, n) {
      try {
        let r = await e.initialize(n);
        if (r.capabilities.positionEncoding !== void 0 && r.capabilities.positionEncoding !== J.PositionEncodingKind.UTF16) throw new Error(`Unsupported position encoding (${r.capabilities.positionEncoding}) received from server ${this.name}`);
        this._initializeResult = r, this.$state = xe.Running;
        let i;
        ar.number(r.capabilities.textDocumentSync) ? r.capabilities.textDocumentSync === J.TextDocumentSyncKind.None ? i = {
          openClose: !1,
          change: J.TextDocumentSyncKind.None,
          save: void 0
        } : i = {
          openClose: !0,
          change: r.capabilities.textDocumentSync,
          save: {
            includeText: !1
          }
        } : r.capabilities.textDocumentSync !== void 0 && r.capabilities.textDocumentSync !== null && (i = r.capabilities.textDocumentSync), this._capabilities = Object.assign({}, r.capabilities, {
          resolvedTextDocumentSync: i
        }), e.onNotification(J.PublishDiagnosticsNotification.type, o => this.handleDiagnostics(o)), e.onRequest(J.RegistrationRequest.type, o => this.handleRegistrationRequest(o)), e.onRequest("client/registerFeature", o => this.handleRegistrationRequest(o)), e.onRequest(J.UnregistrationRequest.type, o => this.handleUnregistrationRequest(o)), e.onRequest("client/unregisterFeature", o => this.handleUnregistrationRequest(o)), e.onRequest(J.ApplyWorkspaceEditRequest.type, o => this.handleApplyWorkspaceEdit(o));
        for (let [o, a] of this._pendingNotificationHandlers) this._notificationDisposables.set(o, e.onNotification(o, a));
        this._pendingNotificationHandlers.clear();
        for (let [o, a] of this._pendingRequestHandlers) this._requestDisposables.set(o, e.onRequest(o, a));
        this._pendingRequestHandlers.clear();
        for (let [o, a] of this._pendingProgressHandlers) this._progressDisposables.set(o, e.onProgress(a.type, o, a.handler));
        return this._pendingProgressHandlers.clear(), await e.sendNotification(J.InitializedNotification.type, {}), this.hookFileEvents(e), this.hookConfigurationChanged(e), this.initializeFeatures(e), r;
      } catch (r) {
        throw this._clientOptions.initializationFailedHandler ? this._clientOptions.initializationFailedHandler(r) ? this.initialize(e) : this.stop() : r instanceof J.ResponseError && r.data && r.data.retry ? Ze.window.showErrorMessage(r.message, {
          title: "Retry",
          id: "retry"
        }).then(i => {
          i && i.id === "retry" ? this.initialize(e) : this.stop();
        }) : (r && r.message && Ze.window.showErrorMessage(r.message), this.error("Server initialization failed.", r), this.stop()), r;
      }
    }
    _clientGetRootPath() {
      let e = Ze.workspace.workspaceFolders;
      if (!e || e.length === 0) return;
      let n = e[0];
      if (n.uri.scheme === "file") return n.uri.fsPath;
    }
    stop(e = 2e3) {
      return this.shutdown("stop", e);
    }
    dispose(e = 2e3) {
      try {
        return this._disposed = "disposing", this.stop(e);
      } finally {
        this._disposed = "disposed";
      }
    }
    async shutdown(e, n) {
      if (this.$state === xe.Stopped || this.$state === xe.Initial) return;
      if (this.$state === xe.Stopping) {
        if (this._onStop !== void 0) return this._onStop;
        throw new Error("Client is stopping but no stop promise available.");
      }
      let r = this.activeConnection();
      if (r === void 0 || this.$state !== xe.Running) throw new Error(`Client is not running and can't be stopped. It's current state is: ${this.$state}`);
      this._initializeResult = void 0, this.$state = xe.Stopping, this.cleanUp(e);
      let i = new Promise(a => {
          (0, J.RAL)().timer.setTimeout(a, n);
        }),
        o = (async a => (await a.shutdown(), await a.exit(), a))(r);
      return this._onStop = Promise.race([i, o]).then(a => {
        if (a !== void 0) a.end(), a.dispose();else throw this.error("Stopping server timed out", void 0, !1), new Error("Stopping the server timed out");
      }, a => {
        throw this.error("Stopping server failed", a, !1), a;
      }).finally(() => {
        this.$state = xe.Stopped, e === "stop" && this.cleanUpChannel(), this._onStart = void 0, this._onStop = void 0, this._connection = void 0, this._ignoredRegistrations.clear();
      });
    }
    cleanUp(e) {
      this._fileEvents = [], this._fileEventDelayer.cancel();
      let n = this._listeners.splice(0, this._listeners.length);
      for (let r of n) r.dispose();
      this._syncedDocuments && this._syncedDocuments.clear();
      for (let r of Array.from(this._features.entries()).map(i => i[1]).reverse()) r.dispose();
      e === "stop" && this._diagnostics !== void 0 && (this._diagnostics.dispose(), this._diagnostics = void 0), this._idleInterval !== void 0 && (this._idleInterval.dispose(), this._idleInterval = void 0);
    }
    cleanUpChannel() {
      this._outputChannel !== void 0 && this._disposeOutputChannel && (this._outputChannel.dispose(), this._outputChannel = void 0);
    }
    notifyFileEvent(e) {
      let n = this;
      async function r(o) {
        return n._fileEvents.push(o), n._fileEventDelayer.trigger(async () => {
          await n.sendNotification(J.DidChangeWatchedFilesNotification.type, {
            changes: n._fileEvents
          }), n._fileEvents = [];
        });
      }
      let i = this.clientOptions.middleware?.workspace;
      (i?.didChangeWatchedFile ? i.didChangeWatchedFile(e, r) : r(e)).catch(o => {
        n.error("Notify file events failed.", o);
      });
    }
    async sendPendingFullTextDocumentChanges(e) {
      return this._pendingChangeSemaphore.lock(async () => {
        try {
          let n = this._didChangeTextDocumentFeature.getPendingDocumentChanges(this._pendingOpenNotifications);
          if (n.length === 0) return;
          for (let r of n) {
            let i = this.code2ProtocolConverter.asChangeTextDocumentParams(r);
            await e.sendNotification(J.DidChangeTextDocumentNotification.type, i), this._didChangeTextDocumentFeature.notificationSent(r, J.DidChangeTextDocumentNotification.type, i);
          }
        } catch (n) {
          throw this.error("Sending pending changes failed", n, !1), n;
        }
      });
    }
    triggerPendingChangeDelivery() {
      this._pendingChangeDelayer.trigger(async () => {
        let e = this.activeConnection();
        if (e === void 0) {
          this.triggerPendingChangeDelivery();
          return;
        }
        await this.sendPendingFullTextDocumentChanges(e);
      }).catch(e => this.error("Delivering pending changes failed", e, !1));
    }
    handleDiagnostics(e) {
      if (!this._diagnostics) return;
      let n = e.uri;
      this._diagnosticQueueState.state === "busy" && this._diagnosticQueueState.document === n && this._diagnosticQueueState.tokenSource.cancel(), this._diagnosticQueue.set(e.uri, e.diagnostics), this.triggerDiagnosticQueue();
    }
    triggerDiagnosticQueue() {
      (0, J.RAL)().timer.setImmediate(() => {
        this.workDiagnosticQueue();
      });
    }
    workDiagnosticQueue() {
      if (this._diagnosticQueueState.state === "busy") return;
      let e = this._diagnosticQueue.entries().next();
      if (e.done === !0) return;
      let [n, r] = e.value;
      this._diagnosticQueue.delete(n);
      let i = new Ze.CancellationTokenSource();
      this._diagnosticQueueState = {
        state: "busy",
        document: n,
        tokenSource: i
      }, this._p2c.asDiagnostics(r, i.token).then(o => {
        if (!i.token.isCancellationRequested) {
          let a = this._p2c.asUri(n),
            s = this.clientOptions.middleware;
          s.handleDiagnostics ? s.handleDiagnostics(a, o, (c, l) => this.setDiagnostics(c, l)) : this.setDiagnostics(a, o);
        }
      }).finally(() => {
        this._diagnosticQueueState = {
          state: "idle"
        }, this.triggerDiagnosticQueue();
      });
    }
    setDiagnostics(e, n) {
      this._diagnostics && this._diagnostics.set(e, n);
    }
    getLocale() {
      return Ze.env.language;
    }
    async $start() {
      if (this.$state === xe.StartFailed) throw new Error("Previous start failed. Can't restart server.");
      await this.start();
      let e = this.activeConnection();
      if (e === void 0) throw new Error("Starting server failed");
      return e;
    }
    async createConnection() {
      let e = (i, o, a) => {
          this.handleConnectionError(i, o, a).catch(s => this.error("Handling connection error failed", s));
        },
        n = () => {
          this.handleConnectionClosed().catch(i => this.error("Handling connection close failed", i));
        },
        r = await this.createMessageTransports(this._clientOptions.stdioEncoding || "utf8");
      return this._connection = xU(r.reader, r.writer, e, n, this._clientOptions.connectionOptions), this._connection;
    }
    async handleConnectionClosed() {
      if (this.$state === xe.Stopped) return;
      try {
        this._connection !== void 0 && this._connection.dispose();
      } catch {}
      let e = {
        action: oi.DoNotRestart
      };
      if (this.$state !== xe.Stopping) try {
        e = await this._clientOptions.errorHandler.closed();
      } catch {}
      this._connection = void 0, e.action === oi.DoNotRestart ? (this.error(e.message ?? "Connection to server got closed. Server will not be restarted.", void 0, e.handled === !0 ? !1 : "force"), this.cleanUp("stop"), this.$state === xe.Starting ? this.$state = xe.StartFailed : this.$state = xe.Stopped, this._onStop = Promise.resolve(), this._onStart = void 0) : e.action === oi.Restart && (this.info(e.message ?? "Connection to server got closed. Server will restart.", !e.handled), this.cleanUp("restart"), this.$state = xe.Initial, this._onStop = Promise.resolve(), this._onStart = void 0, this.start().catch(n => this.error("Restarting server failed", n, "force")));
    }
    async handleConnectionError(e, n, r) {
      let i = await this._clientOptions.errorHandler.error(e, n, r);
      i.action === _c.Shutdown && (this.error(i.message ?? `Client ${this._name}: connection to server is erroring. Shutting down server.`, void 0, i.handled === !0 ? !1 : "force"), this.stop().catch(o => {
        this.error("Stopping server failed", o, !1);
      }));
    }
    hookConfigurationChanged(e) {
      this._listeners.push(Ze.workspace.onDidChangeConfiguration(() => {
        this.refreshTrace(e, !0);
      }));
    }
    refreshTrace(e, n = !1) {
      let r = Ze.workspace.getConfiguration(this._id),
        i = J.Trace.Off,
        o = J.TraceFormat.Text;
      if (r) {
        let a = r.get("trace.server", "off");
        typeof a == "string" ? i = J.Trace.fromString(a) : (i = J.Trace.fromString(r.get("trace.server.verbosity", "off")), o = J.TraceFormat.fromString(r.get("trace.server.format", "text")));
      }
      this._trace = i, this._traceFormat = o, e.trace(this._trace, this._tracer, {
        sendNotification: n,
        traceFormat: this._traceFormat
      }).catch(a => {
        this.error("Updating trace failed with error", a, !1);
      });
    }
    hookFileEvents(e) {
      let n = this._clientOptions.synchronize.fileEvents;
      if (!n) return;
      let r;
      ar.array(n) ? r = n : r = [n], r && this._dynamicFeatures.get(J.DidChangeWatchedFilesNotification.type.method).registerRaw(Yh.generateUuid(), r);
    }
    registerFeatures(e) {
      for (let n of e) this.registerFeature(n);
    }
    registerFeature(e) {
      if (this._features.push(e), Qn.DynamicFeature.is(e)) {
        let n = e.registrationType;
        this._dynamicFeatures.set(n.method, e);
      }
    }
    getFeature(e) {
      return this._dynamicFeatures.get(e);
    }
    hasDedicatedTextSynchronizationFeature(e) {
      let n = this.getFeature(J.NotebookDocumentSyncRegistrationType.method);
      return n === void 0 || !(n instanceof Hh.NotebookDocumentSyncFeature) ? !1 : n.handles(e);
    }
    registerBuiltinFeatures() {
      let e = new Map();
      this.registerFeature(new Vh.ConfigurationFeature(this)), this.registerFeature(new Vi.DidOpenTextDocumentFeature(this, this._syncedDocuments)), this._didChangeTextDocumentFeature = new Vi.DidChangeTextDocumentFeature(this, e), this._didChangeTextDocumentFeature.onPendingChangeAdded(() => {
        this.triggerPendingChangeDelivery();
      }), this.registerFeature(this._didChangeTextDocumentFeature), this.registerFeature(new Vi.WillSaveFeature(this)), this.registerFeature(new Vi.WillSaveWaitUntilFeature(this)), this.registerFeature(new Vi.DidSaveTextDocumentFeature(this)), this.registerFeature(new Vi.DidCloseTextDocumentFeature(this, this._syncedDocuments, e)), this.registerFeature(new gU.FileSystemWatcherFeature(this, n => this.notifyFileEvent(n))), this.registerFeature(new nU.CompletionItemFeature(this)), this.registerFeature(new rU.HoverFeature(this)), this.registerFeature(new oU.SignatureHelpFeature(this)), this.registerFeature(new iU.DefinitionFeature(this)), this.registerFeature(new lU.ReferencesFeature(this)), this.registerFeature(new aU.DocumentHighlightFeature(this)), this.registerFeature(new sU.DocumentSymbolFeature(this)), this.registerFeature(new cU.WorkspaceSymbolFeature(this)), this.registerFeature(new dU.CodeActionFeature(this)), this.registerFeature(new uU.CodeLensFeature(this)), this.registerFeature(new Hm.DocumentFormattingFeature(this)), this.registerFeature(new Hm.DocumentRangeFormattingFeature(this)), this.registerFeature(new Hm.DocumentOnTypeFormattingFeature(this)), this.registerFeature(new _U.RenameFeature(this)), this.registerFeature(new pU.DocumentLinkFeature(this)), this.registerFeature(new mU.ExecuteCommandFeature(this)), this.registerFeature(new Vh.SyncConfigurationFeature(this)), this.registerFeature(new SU.TypeDefinitionFeature(this)), this.registerFeature(new EU.ImplementationFeature(this)), this.registerFeature(new fU.ColorProviderFeature(this)), this.clientOptions.workspaceFolder === void 0 && this.registerFeature(new hU.WorkspaceFoldersFeature(this)), this.registerFeature(new TU.FoldingRangeFeature(this)), this.registerFeature(new bU.DeclarationFeature(this)), this.registerFeature(new CU.SelectionRangeFeature(this)), this.registerFeature(new vU.ProgressFeature(this)), this.registerFeature(new RU.CallHierarchyFeature(this)), this.registerFeature(new yU.SemanticTokensFeature(this)), this.registerFeature(new OU.LinkedEditingFeature(this)), this.registerFeature(new $i.DidCreateFilesFeature(this)), this.registerFeature(new $i.DidRenameFilesFeature(this)), this.registerFeature(new $i.DidDeleteFilesFeature(this)), this.registerFeature(new $i.WillCreateFilesFeature(this)), this.registerFeature(new $i.WillRenameFilesFeature(this)), this.registerFeature(new $i.WillDeleteFilesFeature(this)), this.registerFeature(new NU.TypeHierarchyFeature(this)), this.registerFeature(new IU.InlineValueFeature(this)), this.registerFeature(new AU.InlayHintsFeature(this)), this.registerFeature(new tU.DiagnosticFeature(this)), this.registerFeature(new Hh.NotebookDocumentSyncFeature(this));
    }
    registerProposedFeatures() {
      this.registerFeatures($h.createAll(this));
    }
    fillInitializeParams(e) {
      for (let n of this._features) ar.func(n.fillInitializeParams) && n.fillInitializeParams(e);
    }
    computeClientCapabilities() {
      let e = {};
      (0, Qn.ensure)(e, "workspace").applyEdit = !0;
      let n = (0, Qn.ensure)((0, Qn.ensure)(e, "workspace"), "workspaceEdit");
      n.documentChanges = !0, n.resourceOperations = [J.ResourceOperationKind.Create, J.ResourceOperationKind.Rename, J.ResourceOperationKind.Delete], n.failureHandling = J.FailureHandlingKind.TextOnlyTransactional, n.normalizesLineEndings = !0, n.changeAnnotationSupport = {
        groupsOnLabel: !0
      };
      let r = (0, Qn.ensure)((0, Qn.ensure)(e, "textDocument"), "publishDiagnostics");
      r.relatedInformation = !0, r.versionSupport = !1, r.tagSupport = {
        valueSet: [J.DiagnosticTag.Unnecessary, J.DiagnosticTag.Deprecated]
      }, r.codeDescriptionSupport = !0, r.dataSupport = !0;
      let i = (0, Qn.ensure)(e, "window"),
        o = (0, Qn.ensure)(i, "showMessage");
      o.messageActionItem = {
        additionalPropertiesSupport: !0
      };
      let a = (0, Qn.ensure)(i, "showDocument");
      a.support = !0;
      let s = (0, Qn.ensure)(e, "general");
      s.staleRequestSupport = {
        cancel: !0,
        retryOnContentModified: Array.from(t.RequestsToCancelOnContentModified)
      }, s.regularExpressions = {
        engine: "ECMAScript",
        version: "ES2020"
      }, s.markdown = {
        parser: "marked",
        version: "1.1.0"
      }, s.positionEncodings = ["utf-16"], this._clientOptions.markdown.supportHtml && (s.markdown.allowedTags = ["ul", "li", "p", "code", "blockquote", "ol", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "em", "pre", "table", "thead", "tbody", "tr", "th", "td", "div", "del", "a", "strong", "br", "img", "span"]);
      for (let c of this._features) c.fillClientCapabilities(e);
      return e;
    }
    initializeFeatures(e) {
      let n = this._clientOptions.documentSelector;
      for (let r of this._features) ar.func(r.preInitialize) && r.preInitialize(this._capabilities, n);
      for (let r of this._features) r.initialize(this._capabilities, n);
    }
    async handleRegistrationRequest(e) {
      if (!this.isRunning()) {
        for (let n of e.registrations) this._ignoredRegistrations.add(n.id);
        return;
      }
      for (let n of e.registrations) {
        let r = this._dynamicFeatures.get(n.method);
        if (r === void 0) return Promise.reject(new Error(`No feature implementation for ${n.method} found. Registration failed.`));
        let i = n.registerOptions ?? {};
        i.documentSelector = i.documentSelector ?? this._clientOptions.documentSelector;
        let o = {
          id: n.id,
          registerOptions: i
        };
        try {
          r.register(o);
        } catch (a) {
          return Promise.reject(a);
        }
      }
    }
    async handleUnregistrationRequest(e) {
      for (let n of e.unregisterations) {
        if (this._ignoredRegistrations.has(n.id)) continue;
        let r = this._dynamicFeatures.get(n.method);
        if (!r) return Promise.reject(new Error(`No feature implementation for ${n.method} found. Unregistration failed.`));
        r.unregister(n.id);
      }
    }
    async handleApplyWorkspaceEdit(e) {
      let n = e.edit,
        r = await this.workspaceEditLock.lock(() => this._p2c.asWorkspaceEdit(n)),
        i = new Map();
      Ze.workspace.textDocuments.forEach(a => i.set(a.uri.toString(), a));
      let o = !1;
      if (n.documentChanges) {
        for (let a of n.documentChanges) if (J.TextDocumentEdit.is(a) && a.textDocument.version && a.textDocument.version >= 0) {
          let s = this._p2c.asUri(a.textDocument.uri).toString(),
            c = i.get(s);
          if (c && c.version !== a.textDocument.version) {
            o = !0;
            break;
          }
        }
      }
      return o ? Promise.resolve({
        applied: !1
      }) : ar.asPromise(Ze.workspace.applyEdit(r).then(a => ({
        applied: a
      })));
    }
    handleFailedRequest(e, n, r, i, o = !0) {
      if (r instanceof J.ResponseError) {
        if (r.code === J.ErrorCodes.PendingResponseRejected || r.code === J.ErrorCodes.ConnectionInactive) return i;
        if (r.code === J.LSPErrorCodes.RequestCancelled || r.code === J.LSPErrorCodes.ServerCancelled) {
          if (n !== void 0 && n.isCancellationRequested) return i;
          throw r.data !== void 0 ? new Qn.LSPCancellationError(r.data) : new Ze.CancellationError();
        } else if (r.code === J.LSPErrorCodes.ContentModified) {
          if (t.RequestsToCancelOnContentModified.has(e.method) || t.CancellableResolveCalls.has(e.method)) throw new Ze.CancellationError();
          return i;
        }
      }
      throw this.error(`Request ${e.method} failed.`, r, o), r;
    }
  };
  ut.BaseLanguageClient = da;
  da.RequestsToCancelOnContentModified = new Set([J.SemanticTokensRequest.method, J.SemanticTokensRangeRequest.method, J.SemanticTokensDeltaRequest.method]);
  da.CancellableResolveCalls = new Set([J.CompletionResolveRequest.method, J.CodeLensResolveRequest.method, J.CodeActionResolveRequest.method, J.InlayHintResolveRequest.method, J.DocumentLinkResolveRequest.method, J.WorkspaceSymbolResolveRequest.method]);
  var $m = class {
    error(e) {
      (0, J.RAL)().console.error(e);
    }
    warn(e) {
      (0, J.RAL)().console.warn(e);
    }
    info(e) {
      (0, J.RAL)().console.info(e);
    }
    log(e) {
      (0, J.RAL)().console.log(e);
    }
  };
  function xU(t, e, n, r, i) {
    let o = new $m(),
      a = (0, J.createProtocolConnection)(t, e, o, i);
    return a.onError(c => {
      n(c[0], c[1], c[2]);
    }), a.onClose(r), {
      listen: () => a.listen(),
      sendRequest: a.sendRequest,
      onRequest: a.onRequest,
      hasPendingResponse: a.hasPendingResponse,
      sendNotification: a.sendNotification,
      onNotification: a.onNotification,
      onProgress: a.onProgress,
      sendProgress: a.sendProgress,
      trace: (c, l, d) => {
        let _ = {
          sendNotification: !1,
          traceFormat: J.TraceFormat.Text
        };
        return d === void 0 ? a.trace(c, l, _) : (ar.boolean(d), a.trace(c, l, d));
      },
      initialize: c => a.sendRequest(J.InitializeRequest.type, c),
      shutdown: () => a.sendRequest(J.ShutdownRequest.type, void 0),
      exit: () => a.sendNotification(J.ExitNotification.type),
      end: () => a.end(),
      dispose: () => a.dispose()
    };
  }
  var $h;
  (function (t) {
    function e(n) {
      return [];
    }
    t.createAll = e;
  })($h = ut.ProposedFeatures || (ut.ProposedFeatures = {}));
});