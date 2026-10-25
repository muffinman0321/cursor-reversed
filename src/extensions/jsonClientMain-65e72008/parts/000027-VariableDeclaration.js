var dh = class n {
      open;
      _onOpen;
      _onClose;
      disposables;
      constructor() {
        this.disposables = [], this.open = new Set(), this._onOpen = new oe.EventEmitter(), this._onClose = new oe.EventEmitter(), n.fillVisibleResources(this.open);
        let e = () => {
          let t = this.open,
            r = new Set();
          n.fillVisibleResources(r);
          let i = new Set(),
            s = new Set(r);
          for (let o of t.values()) r.has(o) ? s.delete(o) : i.add(o);
          if (this.open = r, i.size > 0) {
            let o = new Set();
            for (let a of i) o.add(oe.Uri.parse(a));
            this._onClose.fire(o);
          }
          if (s.size > 0) {
            let o = new Set();
            for (let a of s) o.add(oe.Uri.parse(a));
            this._onOpen.fire(o);
          }
        };
        this.disposables.push(oe.window.tabGroups.onDidChangeTabs(t => {
          t.closed.length === 0 && t.opened.length === 0 || e();
        })), this.disposables.push(oe.window.onDidChangeVisibleTextEditors(t => {
          e();
        }));
      }
      get onClose() {
        return this._onClose.event;
      }
      get onOpen() {
        return this._onOpen.event;
      }
      dispose() {
        this.disposables.forEach(e => e.dispose());
      }
      isActive(e) {
        return e instanceof oe.Uri ? oe.window.activeTextEditor?.document.uri === e : oe.window.activeTextEditor?.document === e;
      }
      isVisible(e) {
        let t = e instanceof oe.Uri ? e : e.uri;
        return t.scheme === ch.NotebookDocumentSyncFeature.CellScheme ? oe.workspace.notebookDocuments.some(r => this.open.has(r.uri.toString()) ? r.getCells().find(s => s.document.uri.toString() === t.toString()) !== void 0 : !1) : this.open.has(t.toString());
      }
      getResources() {
        let e = new Set();
        return n.fillVisibleResources(new Set(), e), e;
      }
      static fillVisibleResources(e, t) {
        let r = e ?? new Set();
        for (let i of oe.window.tabGroups.all) for (let s of i.tabs) {
          let o = s.input,
            a;
          o instanceof oe.TabInputText ? a = o.uri : o instanceof oe.TabInputTextDiff ? a = o.modified : (o instanceof oe.TabInputCustom || o instanceof oe.TabInputNotebook) && (a = o.uri), a !== void 0 && !r.has(a.toString()) && (r.add(a.toString()), t !== void 0 && t.add(a));
        }
        for (let i of oe.window.visibleTextEditors) {
          let s = i.document.uri;
          r.has(s.toString()) || (r.add(s.toString()), t !== void 0 && t.add(s));
        }
      }
    },
    Ta = class n {
      _id;
      _name;
      _clientOptions;
      _state;
      _onStart;
      _onStop;
      _connection;
      _idleInterval;
      _ignoredRegistrations;
      _listeners;
      _disposed;
      _notificationHandlers;
      _notificationDisposables;
      _pendingNotificationHandlers;
      _requestHandlers;
      _requestDisposables;
      _pendingRequestHandlers;
      _progressHandlers;
      _pendingProgressHandlers;
      _progressDisposables;
      _initializeResult;
      _outputChannel;
      _disposeOutputChannel;
      _traceOutputChannel;
      _traceLogLevel;
      _capabilities;
      _diagnostics;
      _syncedDocuments;
      _didChangeTextDocumentFeature;
      _inFlightOpenNotifications;
      _pendingChangeSemaphore;
      _pendingChangeDelayer;
      _didOpenTextDocumentFeature;
      _fileEvents;
      _fileEventDelayer;
      _telemetryEmitter;
      _stateChangeEmitter;
      _trace;
      _traceFormat = k.TraceFormat.Text;
      _tracer;
      _c2p;
      _p2c;
      _visibleDocuments;
      constructor(e, t, r) {
        this._id = e, this._name = t, r = r || {};
        let i = {
          isTrusted: !1,
          supportHtml: !1,
          supportThemeIcons: !1
        };
        r.markdown !== void 0 && (i.isTrusted = uh.sanitizeIsTrusted(r.markdown.isTrusted), i.supportHtml = r.markdown.supportHtml === !0, i.supportThemeIcons = r.markdown.supportThemeIcons === !0), this._clientOptions = {
          documentSelector: r.documentSelector ?? [],
          synchronize: r.synchronize ?? {},
          diagnosticCollectionName: r.diagnosticCollectionName,
          outputChannelName: r.outputChannelName ?? this._name,
          revealOutputChannelOn: r.revealOutputChannelOn ?? ii.Error,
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
          diagnosticCollectionProvider: r.diagnosticCollectionProvider ?? new Tt.DefaultDiagnosticCollectionProvider(),
          notebookDocumentOptions: r.notebookDocumentOptions ?? {},
          textSynchronization: this.createTextSynchronizationOptions(r.textSynchronization)
        }, this._clientOptions.synchronize = this._clientOptions.synchronize || {}, this._state = he.Initial, this._ignoredRegistrations = new Set(), this._listeners = [], this._notificationHandlers = new Map(), this._pendingNotificationHandlers = new Map(), this._notificationDisposables = new Map(), this._requestHandlers = new Map(), this._pendingRequestHandlers = new Map(), this._requestDisposables = new Map(), this._progressHandlers = new Map(), this._pendingProgressHandlers = new Map(), this._progressDisposables = new Map(), this._connection = void 0, this._initializeResult = void 0, r.outputChannel ? (this._outputChannel = r.outputChannel, this._disposeOutputChannel = !1, this._traceLogLevel = this._outputChannel.logLevel) : (this._outputChannel = void 0, this._disposeOutputChannel = !0, this._traceLogLevel = oe.LogLevel.Info), this._traceOutputChannel = r.traceOutputChannel, this._traceOutputChannel !== void 0 && (this._traceLogLevel = this._traceOutputChannel.logLevel), this._diagnostics = void 0, this._inFlightOpenNotifications = new Set(), this._pendingChangeSemaphore = new Ra.Semaphore(1), this._pendingChangeDelayer = new Ra.Delayer(250), this._fileEvents = [], this._fileEventDelayer = new Ra.Delayer(250), this._onStop = void 0, this._telemetryEmitter = new k.Emitter(), this._stateChangeEmitter = new k.Emitter(), this._trace = k.Trace.Off, this._tracer = {
          log: (s, o) => {
            hn.string(s) ? this.trace(s, o) : this.traceObject(s);
          }
        }, this._c2p = IT.createConverter(r.uriConverters ? r.uriConverters.code2Protocol : void 0), this._p2c = jT.createConverter(r.uriConverters ? r.uriConverters.protocol2Code : void 0, this._clientOptions.markdown.isTrusted, this._clientOptions.markdown.supportHtml, this._clientOptions.markdown.supportThemeIcons), this._syncedDocuments = new Map(), this.registerBuiltinFeatures();
      }
      createTextSynchronizationOptions(e) {
        return e ? typeof e.delayOpenNotifications == "boolean" ? {
          delayOpenNotifications: e.delayOpenNotifications
        } : {
          delayOpenNotifications: !1
        } : {
          delayOpenNotifications: !1
        };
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
      get visibleDocuments() {
        return this._visibleDocuments === void 0 && (this._visibleDocuments = new dh()), this._visibleDocuments;
      }
      get onTelemetry() {
        return this._telemetryEmitter.event;
      }
      get onDidChangeState() {
        return this._stateChangeEmitter.event;
      }
      get outputChannel() {
        return this._outputChannel || (this._outputChannel = oe.window.createOutputChannel(this._clientOptions.outputChannelName ? this._clientOptions.outputChannelName : this._name, {
          log: !0
        }), this._traceOutputChannel === void 0 && (this._traceLogLevel = this._outputChannel.logLevel)), this._outputChannel;
      }
      get traceOutputChannel() {
        return this._traceOutputChannel ? this._traceOutputChannel : this.outputChannel;
      }
      get diagnostics() {
        if (this._diagnostics !== null) return this._diagnostics === void 0 && (this._diagnostics = this._clientOptions.diagnosticCollectionProvider.create(this._clientOptions.diagnosticCollectionName ?? this._id, Tt.DiagnosticCollectionSource.push)), this._diagnostics;
      }
      get state() {
        return this.getPublicState();
      }
      get $state() {
        return this._state;
      }
      set $state(e) {
        let t = this.getPublicState();
        this._state = e;
        let r = this.getPublicState();
        r !== t && this._stateChangeEmitter.fire({
          oldState: t,
          newState: r
        });
      }
      getPublicState() {
        switch (this.$state) {
          case he.Starting:
            return Ki.Starting;
          case he.Running:
            return Ki.Running;
          case he.StartFailed:
            return Ki.StartFailed;
          default:
            return Ki.Stopped;
        }
      }
      get initializeResult() {
        return this._initializeResult;
      }
      async sendRequest(e, ...t) {
        if (this.$state === he.StartFailed || this.$state === he.Stopping || this.$state === he.Stopped) return Promise.reject(new k.ResponseError(k.ErrorCodes.ConnectionInactive, "Client is not running"));
        let r = await this.$start();
        await this._didOpenTextDocumentFeature.sendPendingOpenNotifications(), this._didChangeTextDocumentFeature.syncKind === k.TextDocumentSyncKind.Full && (await this.sendPendingFullTextDocumentChanges(r));
        let i, s;
        if (t.length === 1 ? k.CancellationToken.is(t[0]) ? s = t[0] : i = t[0] : t.length === 2 && (i = t[0], s = t[1]), s !== void 0 && s.isCancellationRequested) return Promise.reject(new k.ResponseError(k.LSPErrorCodes.RequestCancelled, "Request got cancelled"));
        let o = this._clientOptions.middleware?.sendRequest;
        return o !== void 0 ? o(e, i, s, (a, c, l) => {
          let d = [];
          return c !== void 0 && d.push(c), l !== void 0 && d.push(l), r.sendRequest(a, ...d);
        }) : r.sendRequest(e, ...t);
      }
      onRequest(e, t) {
        let r = typeof e == "string" ? e : e.method;
        this._requestHandlers.set(r, t);
        let i = this.activeConnection(),
          s;
        return i !== void 0 ? (this._requestDisposables.set(r, i.onRequest(e, t)), s = {
          dispose: () => {
            let o = this._requestDisposables.get(r);
            o !== void 0 && (o.dispose(), this._requestDisposables.delete(r));
          }
        }) : (this._pendingRequestHandlers.set(r, t), s = {
          dispose: () => {
            this._pendingRequestHandlers.delete(r);
            let o = this._requestDisposables.get(r);
            o !== void 0 && (o.dispose(), this._requestDisposables.delete(r));
          }
        }), {
          dispose: () => {
            this._requestHandlers.delete(r), s.dispose();
          }
        };
      }
      async sendNotification(e, t) {
        if (this.$state === he.StartFailed || this.$state === he.Stopping || this.$state === he.Stopped) return Promise.reject(new k.ResponseError(k.ErrorCodes.ConnectionInactive, "Client is not running"));
        let r = this._didChangeTextDocumentFeature.syncKind === k.TextDocumentSyncKind.Full,
          i;
        r && typeof e != "string" && e.method === k.DidOpenTextDocumentNotification.method && (i = t?.textDocument.uri, this._inFlightOpenNotifications.add(i));
        let s;
        typeof e != "string" && e.method === k.DidCloseTextDocumentNotification.method && (s = t.textDocument.uri);
        let o = await this.$start();
        if (await this._didOpenTextDocumentFeature.sendPendingOpenNotifications(s)) return;
        r && (await this.sendPendingFullTextDocumentChanges(o)), i !== void 0 && this._inFlightOpenNotifications.delete(i);
        let c = this._clientOptions.middleware?.sendNotification;
        return c ? c(e, o.sendNotification.bind(o), t) : o.sendNotification(e, t);
      }
      onNotification(e, t) {
        let r = typeof e == "string" ? e : e.method;
        this._notificationHandlers.set(r, t);
        let i = this.activeConnection(),
          s;
        return i !== void 0 ? (this._notificationDisposables.set(r, i.onNotification(e, t)), s = {
          dispose: () => {
            let o = this._notificationDisposables.get(r);
            o !== void 0 && (o.dispose(), this._notificationDisposables.delete(r));
          }
        }) : (this._pendingNotificationHandlers.set(r, t), s = {
          dispose: () => {
            this._pendingNotificationHandlers.delete(r);
            let o = this._notificationDisposables.get(r);
            o !== void 0 && (o.dispose(), this._notificationDisposables.delete(r));
          }
        }), {
          dispose: () => {
            this._notificationHandlers.delete(r), s.dispose();
          }
        };
      }
      async sendProgress(e, t, r) {
        if (this.$state === he.StartFailed || this.$state === he.Stopping || this.$state === he.Stopped) return Promise.reject(new k.ResponseError(k.ErrorCodes.ConnectionInactive, "Client is not running"));
        try {
          return (await this.$start()).sendProgress(e, t, r);
        } catch (i) {
          throw this.error(`Sending progress for token ${t} failed.`, i), i;
        }
      }
      onProgress(e, t, r) {
        this._progressHandlers.set(t, {
          type: e,
          handler: r
        });
        let i = this.activeConnection(),
          s,
          o = this._clientOptions.middleware?.handleWorkDoneProgress,
          a = k.WorkDoneProgress.is(e) && o !== void 0 ? c => {
            o(t, c, () => r(c));
          } : r;
        return i !== void 0 ? (this._progressDisposables.set(t, i.onProgress(e, t, a)), s = {
          dispose: () => {
            let c = this._progressDisposables.get(t);
            c !== void 0 && (c.dispose(), this._progressDisposables.delete(t));
          }
        }) : (this._pendingProgressHandlers.set(t, {
          type: e,
          handler: r
        }), s = {
          dispose: () => {
            this._pendingProgressHandlers.delete(t);
            let c = this._progressDisposables.get(t);
            c !== void 0 && (c.dispose(), this._progressDisposables.delete(t));
          }
        }), {
          dispose: () => {
            this._progressHandlers.delete(t), s.dispose();
          }
        };
      }
      createDefaultErrorHandler(e) {
        if (e !== void 0 && e < 0) throw new Error(`Invalid maxRestartCount: ${e}`);
        return new lh(this, e ?? 4);
      }
      async setTrace(e) {
        this._trace = e;
        let t = this.activeConnection();
        t !== void 0 && (await t.trace(this._trace, this._tracer, {
          sendNotification: !1,
          traceFormat: this._traceFormat
        }));
      }
      data2String(e) {
        if (e instanceof k.ResponseError) {
          let t = e;
          return `  Message: ${t.message}
  Code: ${t.code} ${t.data ? `
` + t.data.toString() : ""}`;
        }
        return e instanceof Error ? hn.string(e.stack) ? e.stack : e.message : hn.string(e) ? e : e.toString();
      }
      shouldLogToOutputChannel() {
        return this.$state !== he.Stopped ? !0 : this._outputChannel !== void 0;
      }
      error(e, t, r = !0) {
        this.shouldLogToOutputChannel() && this.outputChannel.error(this.getLogMessage(e, t)), (r === "force" || r && this._clientOptions.revealOutputChannelOn <= ii.Error) && this.showNotificationMessage(k.MessageType.Error, e, t);
      }
      warn(e, t, r = !0) {
        this.shouldLogToOutputChannel() && this.outputChannel.warn(this.getLogMessage(e, t)), r && this._clientOptions.revealOutputChannelOn <= ii.Warn && this.showNotificationMessage(k.MessageType.Warning, e, t);
      }
      info(e, t, r = !0) {
        this.shouldLogToOutputChannel() && this.outputChannel.info(this.getLogMessage(e, t)), r && this._clientOptions.revealOutputChannelOn <= ii.Info && this.showNotificationMessage(k.MessageType.Info, e, t);
      }
      debug(e, t, r = !0) {
        this.shouldLogToOutputChannel() && this.outputChannel.debug(this.getLogMessage(e, t)), r && this._clientOptions.revealOutputChannelOn <= ii.Debug && this.showNotificationMessage(k.MessageType.Debug, e, t);
      }
      trace(e, t) {
        this.traceOutputChannel.trace(this.getLogMessage(e, t));
      }
      traceObject(e) {
        this.traceOutputChannel.trace(JSON.stringify(e));
      }
      showNotificationMessage(e, t, r) {
        t = t ?? "A request has failed. See the output for more information.", r && (t += `
` + this.data2String(r)), (e === k.MessageType.Error ? oe.window.showErrorMessage : e === k.MessageType.Warning ? oe.window.showWarningMessage : oe.window.showInformationMessage)(t, "Go to output").then(s => {
          s !== void 0 && this.outputChannel.show(!0);
        });
      }
      getLogMessage(e, t) {
        return t != null ? `${e}
${this.data2String(t)}` : e;
      }
      needsStart() {
        return this.$state === he.Initial || this.$state === he.Stopping || this.$state === he.Stopped;
      }
      needsStop() {
        return this.$state === he.Starting || this.$state === he.Running;
      }
      activeConnection() {
        return this.$state === he.Running && this._connection !== void 0 ? this._connection : void 0;
      }
      isRunning() {
        return this.$state === he.Running;
      }
      async start() {
        if (this._disposed === "disposing" || this._disposed === "disposed") throw new Error("Client got disposed and can't be restarted.");
        if (this.$state === he.Stopping) throw new Error("Client is currently stopping. Can only restart a full stopped client");
        if (this._onStart !== void 0) return this._onStart;
        let [e, t, r] = this.createOnStartPromise();
        this._onStart = e, this._diagnostics = void 0;
        for (let [i, s] of this._notificationHandlers) this._pendingNotificationHandlers.has(i) || this._pendingNotificationHandlers.set(i, s);
        for (let [i, s] of this._requestHandlers) this._pendingRequestHandlers.has(i) || this._pendingRequestHandlers.set(i, s);
        for (let [i, s] of this._progressHandlers) this._pendingProgressHandlers.has(i) || this._pendingProgressHandlers.set(i, s);
        this.$state = he.Starting;
        try {
          let i = await this.createConnection();
          i.onNotification(k.LogMessageNotification.type, s => {
            switch (s.type) {
              case k.MessageType.Error:
                this.error(s.message, void 0, !1);
                break;
              case k.MessageType.Warning:
                this.warn(s.message, void 0, !1);
                break;
              case k.MessageType.Info:
                this.info(s.message, void 0, !1);
                break;
              case k.MessageType.Debug:
                this.debug(s.message, void 0, !1);
                break;
              default:
                this.outputChannel.appendLine(s.message);
            }
          }), i.onNotification(k.ShowMessageNotification.type, s => {
            switch (s.type) {
              case k.MessageType.Error:
                oe.window.showErrorMessage(s.message);
                break;
              case k.MessageType.Warning:
                oe.window.showWarningMessage(s.message);
                break;
              case k.MessageType.Info:
                oe.window.showInformationMessage(s.message);
                break;
              default:
                oe.window.showInformationMessage(s.message);
            }
          }), i.onRequest(k.ShowMessageRequest.type, s => {
            let o;
            switch (s.type) {
              case k.MessageType.Error:
                o = oe.window.showErrorMessage;
                break;
              case k.MessageType.Warning:
                o = oe.window.showWarningMessage;
                break;
              case k.MessageType.Info:
                o = oe.window.showInformationMessage;
                break;
              default:
                o = oe.window.showInformationMessage;
            }
            let a = s.actions || [];
            return o(s.message, ...a);
          }), i.onNotification(k.TelemetryEventNotification.type, s => {
            this._telemetryEmitter.fire(s);
          }), i.onRequest(k.ShowDocumentRequest.type, async (s, o) => {
            let a = async l => {
                let d = this.protocol2CodeConverter.asUri(l.uri);
                try {
                  if (l.external === !0) return {
                    success: await oe.env.openExternal(d)
                  };
                  {
                    let h = {};
                    return l.selection !== void 0 && (h.selection = this.protocol2CodeConverter.asRange(l.selection)), l.takeFocus === void 0 || l.takeFocus === !1 ? h.preserveFocus = !0 : l.takeFocus === !0 && (h.preserveFocus = !1), await oe.window.showTextDocument(d, h), {
                      success: !0
                    };
                  }
                } catch {
                  return {
                    success: !1
                  };
                }
              },
              c = this._clientOptions.middleware.window?.showDocument;
            return c !== void 0 ? c(s, o, a) : a(s);
          }), i.listen(), await this.initialize(i), t();
        } catch (i) {
          this.$state = he.StartFailed, this.error(`${this._name} client: couldn't create connection to server.`, i, "force"), r(i);
        }
        return this._onStart;
      }
      createOnStartPromise() {
        let e, t;
        return [new Promise((i, s) => {
          e = i, t = s;
        }), e, t];
      }
      async initialize(e) {
        this.refreshTrace(e, !1);
        let t = this._clientOptions.initializationOptions,
          [r, i] = this._clientOptions.workspaceFolder !== void 0 ? [this._clientOptions.workspaceFolder.uri.fsPath, [{
            uri: this._c2p.asUri(this._clientOptions.workspaceFolder.uri),
            name: this._clientOptions.workspaceFolder.name
          }]] : [this._clientGetRootPath(), null],
          s = {
            processId: null,
            clientInfo: {
              name: oe.env.appName,
              version: oe.version
            },
            locale: this.getLocale(),
            rootPath: r || null,
            rootUri: r ? this._c2p.asUri(oe.Uri.file(r)) : null,
            capabilities: this.computeClientCapabilities(),
            initializationOptions: hn.func(t) ? t() : t,
            trace: k.Trace.toString(this._trace),
            workspaceFolders: i
          };
        if (this.fillInitializeParams(s), this._clientOptions.progressOnInitialization) {
          let o = yv.generateUuid(),
            a = new NT.ProgressPart(e, o);
          s.workDoneToken = o;
          try {
            let c = await this.doInitialize(e, s);
            return a.done(), c;
          } catch (c) {
            throw a.cancel(), c;
          }
        } else return this.doInitialize(e, s);
      }
      async doInitialize(e, t) {
        try {
          let r = await e.initialize(t);
          if (r.capabilities.positionEncoding !== void 0 && r.capabilities.positionEncoding !== k.PositionEncodingKind.UTF16) throw new Error(`Unsupported position encoding (${r.capabilities.positionEncoding}) received from server ${this.name}`);
          this._initializeResult = r, this.$state = he.Running;
          let i;
          hn.number(r.capabilities.textDocumentSync) ? r.capabilities.textDocumentSync === k.TextDocumentSyncKind.None ? i = {
            openClose: !1,
            change: k.TextDocumentSyncKind.None,
            save: void 0
          } : i = {
            openClose: !0,
            change: r.capabilities.textDocumentSync,
            save: {
              includeText: !1
            }
          } : r.capabilities.textDocumentSync !== void 0 && r.capabilities.textDocumentSync !== null && (i = r.capabilities.textDocumentSync), this._capabilities = Object.assign({}, r.capabilities, {
            resolvedTextDocumentSync: i
          }), e.onNotification(k.PublishDiagnosticsNotification.type, s => this.handleDiagnostics(s)), e.onRequest(k.RegistrationRequest.type, s => this.handleRegistrationRequest(s)), e.onRequest("client/registerFeature", s => this.handleRegistrationRequest(s)), e.onRequest(k.UnregistrationRequest.type, s => this.handleUnregistrationRequest(s)), e.onRequest("client/unregisterFeature", s => this.handleUnregistrationRequest(s)), e.onRequest(k.ApplyWorkspaceEditRequest.type, s => this.handleApplyWorkspaceEdit(s));
          for (let [s, o] of this._pendingNotificationHandlers) this._notificationDisposables.set(s, e.onNotification(s, o));
          this._pendingNotificationHandlers.clear();
          for (let [s, o] of this._pendingRequestHandlers) this._requestDisposables.set(s, e.onRequest(s, o));
          this._pendingRequestHandlers.clear();
          for (let [s, o] of this._pendingProgressHandlers) this._progressDisposables.set(s, e.onProgress(o.type, s, o.handler));
          return this._pendingProgressHandlers.clear(), await e.sendNotification(k.InitializedNotification.type, {}), this.hookFileEvents(e), this.hookLogLevelChanged(e), this.hookConfigurationChanged(e), this.initializeFeatures(e), r;
        } catch (r) {
          throw this._clientOptions.initializationFailedHandler ? this._clientOptions.initializationFailedHandler(r) ? this.initialize(e) : this.stop() : r instanceof k.ResponseError && r.data && r.data.retry ? oe.window.showErrorMessage(r.message, {
            title: "Retry",
            id: "retry"
          }).then(i => {
            i && i.id === "retry" ? this.initialize(e) : this.stop();
          }) : (r && r.message && oe.window.showErrorMessage(r.message), this.error("Server initialization failed.", r), this.stop()), r;
        }
      }
      _clientGetRootPath() {
        let e = oe.workspace.workspaceFolders;
        if (!e || e.length === 0) return;
        let t = e[0];
        if (t.uri.scheme === "file") return t.uri.fsPath;
      }
      stop(e = 2e3) {
        return this.shutdown(Ar.Stop, e);
      }
      dispose(e = 2e3) {
        try {
          return this._disposed = "disposing", this.stop(e);
        } finally {
          this._disposed = "disposed";
        }
      }
      async shutdown(e, t = 2e3) {
        if (this.$state === he.Stopped || this.$state === he.Initial) return;
        if (this.$state === he.Stopping) {
          if (this._onStop !== void 0) return this._onStop;
          throw new Error("Client is stopping but no stop promise available.");
        }
        let r = this.activeConnection();
        if (r === void 0 || this.$state !== he.Running) throw new Error(`Client is not running and can't be stopped. It's current state is: ${this.$state}`);
        this._initializeResult = void 0, this.$state = he.Stopping, this.cleanUp(e);
        let i = new Promise(o => {
            (0, k.RAL)().timer.setTimeout(o, t);
          }),
          s = (async o => (await o.shutdown(), await o.exit(), o))(r);
        return this._onStop = Promise.race([i, s]).then(o => {
          if (o !== void 0) o.end(), o.dispose();else throw this.error("Stopping server timed out", void 0, !1), new Error("Stopping the server timed out");
        }, o => {
          throw this.error("Stopping server failed", o, !1), o;
        }).finally(() => {
          this.$state = he.Stopped, e === Ar.Stop && this.cleanUpChannel(), this._onStart = void 0, this._onStop = void 0, this._connection = void 0, this._ignoredRegistrations.clear();
        });
      }
      cleanUp(e) {
        this._fileEvents = [], this._fileEventDelayer.cancel();
        let t = this._listeners.splice(0, this._listeners.length);
        for (let r of t) r.dispose();
        this._syncedDocuments && this._syncedDocuments.clear();
        for (let r of Array.from(this._features.entries()).map(i => i[1]).reverse()) r.clear();
        (e === Ar.Stop || e === Ar.Restart) && (this._diagnostics === void 0 && (this._diagnostics = null), this._diagnostics !== null && (this._clientOptions.diagnosticCollectionProvider.dispose(this._diagnostics, Tt.DiagnosticCollectionSource.push), this._diagnostics = null)), this._idleInterval !== void 0 && (this._idleInterval.dispose(), this._idleInterval = void 0);
      }
      cleanUpChannel() {
        this._outputChannel !== void 0 && this._disposeOutputChannel && (this._outputChannel.dispose(), this._outputChannel = void 0);
      }
      notifyFileEvent(e) {
        let t = this;
        async function r(s) {
          return t._fileEvents.push(s), t._fileEventDelayer.trigger(async () => {
            let o = t._fileEvents;
            t._fileEvents = [];
            try {
              await t.sendNotification(k.DidChangeWatchedFilesNotification.type, {
                changes: o
              });
            } catch (a) {
              throw t._fileEvents.push(...o), a;
            }
          });
        }
        let i = this.clientOptions.middleware?.workspace;
        (i?.didChangeWatchedFile ? i.didChangeWatchedFile(e, r) : r(e)).catch(s => {
          t.error("Notifying file events failed.", s);
        });
      }
      async sendPendingFullTextDocumentChanges(e) {
        return this._pendingChangeSemaphore.lock(async () => {
          try {
            let t = this._didChangeTextDocumentFeature.getPendingDocumentChanges(this._inFlightOpenNotifications);
            if (t.length === 0) return;
            for (let r of t) {
              let i = this.code2ProtocolConverter.asChangeTextDocumentParams(r);
              this._didChangeTextDocumentFeature.aboutToSendNotification(r, k.DidChangeTextDocumentNotification.type, i), await e.sendNotification(k.DidChangeTextDocumentNotification.type, i), this._didChangeTextDocumentFeature.notificationSent(r, k.DidChangeTextDocumentNotification.type, i);
            }
          } catch (t) {
            throw this.error("Sending pending changes failed", t, !1), t;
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
      _diagnosticQueue = new Map();
      _diagnosticQueueState = {
        state: "idle"
      };
      handleDiagnostics(e) {
        if (this._diagnostics === null) return;
        let t = e.uri;
        this._diagnosticQueueState.state === "busy" && this._diagnosticQueueState.document === t && this._diagnosticQueueState.tokenSource.cancel(), this._diagnosticQueue.set(e.uri, e.diagnostics), this.triggerDiagnosticQueue();
      }
      triggerDiagnosticQueue() {
        (0, k.RAL)().timer.setImmediate(() => {
          this.workDiagnosticQueue();
        });
      }
      workDiagnosticQueue() {
        if (this._diagnosticQueueState.state === "busy") return;
        let e = this._diagnosticQueue.entries().next();
        if (e.done === !0) return;
        let [t, r] = e.value;
        this._diagnosticQueue.delete(t);
        let i = new oe.CancellationTokenSource();
        this._diagnosticQueueState = {
          state: "busy",
          document: t,
          tokenSource: i
        }, this._p2c.asDiagnostics(r, i.token).then(s => {
          if (!i.token.isCancellationRequested) {
            let o = this._p2c.asUri(t),
              a = this.clientOptions.middleware;
            a.handleDiagnostics ? a.handleDiagnostics(o, s, (c, l) => this.setDiagnostics(c, l)) : this.setDiagnostics(o, s);
          }
        }).catch(s => {
          this.error("Processing diagnostic queue failed.", s);
        }).finally(() => {
          this._diagnosticQueueState = {
            state: "idle"
          }, this.triggerDiagnosticQueue();
        });
      }
      setDiagnostics(e, t) {
        if (this._diagnostics === null) return;
        let r = this.diagnostics;
        r !== void 0 && r.set(e, t);
      }
      getLocale() {
        return oe.env.language;
      }
      async $start() {
        if (this.$state === he.StartFailed) throw new Error("Previous start failed. Can't restart server.");
        await this.start();
        let e = this.activeConnection();
        if (e === void 0) throw new Error("Starting server failed");
        return e;
      }
      async createConnection() {
        let e = (i, s, o) => {
            this.handleConnectionError(i, s, o).catch(a => this.error("Handling connection error failed", a));
          },
          t = () => {
            this.handleConnectionClosed().catch(i => this.error("Handling connection close failed", i));
          },
          r = await this.createMessageTransports(this._clientOptions.stdioEncoding || "utf8");
        return this._connection = hO(r.reader, r.writer, e, t, this._clientOptions.connectionOptions), this._connection;
      }
      async handleConnectionClosed() {
        if (this.$state === he.Stopped) return;
        try {
          this._connection !== void 0 && this._connection.dispose();
        } catch {}
        let e = {
          action: kr.DoNotRestart
        };
        if (this.$state !== he.Stopping) try {
          e = await this._clientOptions.errorHandler.closed();
        } catch {}
        this._connection = void 0, e.action === kr.DoNotRestart ? (this.error(e.message ?? "Connection to server got closed. Server will not be restarted.", void 0, e.handled === !0 ? !1 : "force"), this.cleanUp(Ar.Stop), this.$state === he.Starting ? this.$state = he.StartFailed : this.$state = he.Stopped, this._onStop = Promise.resolve(), this._onStart = void 0) : e.action === kr.Restart && (this.info(e.message ?? "Connection to server got closed. Server will restart.", void 0, !e.handled), this.cleanUp(Ar.Restart), this.$state = he.Initial, this._onStop = Promise.resolve(), this._onStart = void 0, this.start().catch(t => this.error("Restarting server failed", t, "force")));
      }
      async handleConnectionError(e, t, r) {
        let i = await this._clientOptions.errorHandler.error(e, t, r);
        i.action === Hs.Shutdown ? (this.error(i.message ?? `Client ${this._name}: connection to server is erroring.
${e.message}
Shutting down server.`, void 0, i.handled === !0 ? !1 : "force"), this.stop().catch(s => {
          this.error("Stopping server failed", s, !1);
        })) : this.error(i.message ?? `Client ${this._name}: connection to server is erroring.
${e.message}`, void 0, i.handled === !0 ? !1 : "force");
      }
      hookConfigurationChanged(e) {
        this._listeners.push(oe.workspace.onDidChangeConfiguration(() => {
          this.refreshTrace(e, !0);
        }));
      }
      hookLogLevelChanged(e) {
        this._listeners.push(this.traceOutputChannel.onDidChangeLogLevel(t => {
          this._traceLogLevel = t, this.refreshTrace(e, !0);
        }));
      }
      refreshTrace(e, t = !1) {
        let r = oe.workspace.getConfiguration(this._id),
          i = this._traceLogLevel !== oe.LogLevel.Trace ? k.Trace.Off : k.Trace.Messages,
          s = k.TraceFormat.Text;
        if (r && i !== k.Trace.Off) {
          let o = r.get("trace.server", "messages");
          typeof o == "string" ? (i = k.Trace.fromString(o), i === k.Trace.Off && (i = k.Trace.Messages)) : (i = k.Trace.fromString(r.get("trace.server.verbosity", "messages")), i === k.Trace.Off && (i = k.Trace.Messages), s = k.TraceFormat.fromString(r.get("trace.server.format", "text")));
        }
        this._trace = i, this._traceFormat = s, e.trace(this._trace, this._tracer, {
          sendNotification: t,
          traceFormat: this._traceFormat
        }).catch(o => {
          this.error("Updating trace failed with error", o, !1);
        });
      }
      hookFileEvents(e) {
        let t = this._clientOptions.synchronize.fileEvents;
        if (!t) return;
        let r;
        hn.array(t) ? r = t : r = [t], r && this._dynamicFeatures.get(k.DidChangeWatchedFilesNotification.type.method).registerRaw(yv.generateUuid(), r);
      }
      _features = [];
      _dynamicFeatures = new Map();
      registerFeatures(e) {
        for (let t of e) this.registerFeature(t);
      }
      registerFeature(e) {
        if (this._features.push(e), Tt.DynamicFeature.is(e)) {
          let t = e.registrationType;
          this._dynamicFeatures.set(t.method, e);
        }
      }
      getFeature(e) {
        return this._dynamicFeatures.get(e);
      }
      hasDedicatedTextSynchronizationFeature(e) {
        let t = this.getFeature(k.NotebookDocumentSyncRegistrationType.method);
        return t === void 0 || !(t instanceof ch.NotebookDocumentSyncFeature) ? !1 : t.handles(e);
      }
      registerBuiltinFeatures() {
        let e = new Map();
        this.registerFeature(new _v.ConfigurationFeature(this)), this._didOpenTextDocumentFeature = new Wi.DidOpenTextDocumentFeature(this, this._syncedDocuments), this.registerFeature(this._didOpenTextDocumentFeature), this._didChangeTextDocumentFeature = new Wi.DidChangeTextDocumentFeature(this, e), this._didChangeTextDocumentFeature.onPendingChangeAdded(() => {
          this.triggerPendingChangeDelivery();
        }), this.registerFeature(this._didChangeTextDocumentFeature), this.registerFeature(new Wi.WillSaveFeature(this)), this.registerFeature(new Wi.WillSaveWaitUntilFeature(this)), this.registerFeature(new Wi.DidSaveTextDocumentFeature(this)), this.registerFeature(new Wi.DidCloseTextDocumentFeature(this, this._syncedDocuments, e)), this.registerFeature(new dO.FileSystemWatcherFeature(this, t => this.notifyFileEvent(t))), this.registerFeature(new LT.CompletionItemFeature(this)), this.registerFeature(new AT.HoverFeature(this)), this.registerFeature(new $T.SignatureHelpFeature(this)), this.registerFeature(new kT.DefinitionFeature(this)), this.registerFeature(new zT.ReferencesFeature(this)), this.registerFeature(new HT.DocumentHighlightFeature(this)), this.registerFeature(new UT.DocumentSymbolFeature(this)), this.registerFeature(new WT.WorkspaceSymbolFeature(this)), this.registerFeature(new VT.CodeActionFeature(this)), this.registerFeature(new XT.CodeLensFeature(this)), this.registerFeature(new ah.DocumentFormattingFeature(this)), this.registerFeature(new ah.DocumentRangeFormattingFeature(this)), this.registerFeature(new ah.DocumentOnTypeFormattingFeature(this)), this.registerFeature(new JT.RenameFeature(this)), this.registerFeature(new QT.DocumentLinkFeature(this)), this.registerFeature(new YT.ExecuteCommandFeature(this)), this.registerFeature(new _v.SyncConfigurationFeature(this)), this.registerFeature(new KT.TypeDefinitionFeature(this)), this.registerFeature(new BT.ImplementationFeature(this)), this.registerFeature(new GT.ColorProviderFeature(this)), this.clientOptions.workspaceFolder === void 0 && this.registerFeature(new cO.WorkspaceFoldersFeature(this)), this.registerFeature(new ZT.FoldingRangeFeature(this)), this.registerFeature(new eO.DeclarationFeature(this)), this.registerFeature(new tO.SelectionRangeFeature(this)), this.registerFeature(new fO.ProgressFeature(this)), this.registerFeature(new nO.CallHierarchyFeature(this)), this.registerFeature(new rO.SemanticTokensFeature(this)), this.registerFeature(new iO.LinkedEditingFeature(this)), this.registerFeature(new zi.DidCreateFilesFeature(this)), this.registerFeature(new zi.DidRenameFilesFeature(this)), this.registerFeature(new zi.DidDeleteFilesFeature(this)), this.registerFeature(new zi.WillCreateFilesFeature(this)), this.registerFeature(new zi.WillRenameFilesFeature(this)), this.registerFeature(new zi.WillDeleteFilesFeature(this)), this.registerFeature(new sO.TypeHierarchyFeature(this)), this.registerFeature(new oO.InlineValueFeature(this)), this.registerFeature(new aO.InlayHintsFeature(this)), this.registerFeature(new FT.DiagnosticFeature(this)), this.registerFeature(new ch.NotebookDocumentSyncFeature(this)), this.registerFeature(new uO.InlineCompletionItemFeature(this)), this.registerFeature(new lO.TextDocumentContentFeature(this));
      }
      registerProposedFeatures() {
        this.registerFeatures(ph.createAll(this));
      }
      fillInitializeParams(e) {
        for (let t of this._features) hn.func(t.fillInitializeParams) && t.fillInitializeParams(e);
      }
      computeClientCapabilities() {
        let e = {};
        (0, Tt.ensure)(e, "workspace").applyEdit = !0;
        let t = (0, Tt.ensure)((0, Tt.ensure)(e, "workspace"), "workspaceEdit");
        t.documentChanges = !0, t.resourceOperations = [k.ResourceOperationKind.Create, k.ResourceOperationKind.Rename, k.ResourceOperationKind.Delete], t.failureHandling = k.FailureHandlingKind.TextOnlyTransactional, t.normalizesLineEndings = !0, t.changeAnnotationSupport = {
          groupsOnLabel: !0
        }, t.metadataSupport = !0, t.snippetEditSupport = !0;
        let r = (0, Tt.ensure)((0, Tt.ensure)(e, "textDocument"), "publishDiagnostics");
        r.relatedInformation = !0, r.versionSupport = !1, r.tagSupport = {
          valueSet: [k.DiagnosticTag.Unnecessary, k.DiagnosticTag.Deprecated]
        }, r.codeDescriptionSupport = !0, r.dataSupport = !0;
        let i = (0, Tt.ensure)((0, Tt.ensure)(e, "textDocument"), "filters");
        i.relativePatternSupport = !0;
        let s = (0, Tt.ensure)(e, "window"),
          o = (0, Tt.ensure)(s, "showMessage");
        o.messageActionItem = {
          additionalPropertiesSupport: !0
        };
        let a = (0, Tt.ensure)(s, "showDocument");
        a.support = !0;
        let c = (0, Tt.ensure)(e, "general");
        c.staleRequestSupport = {
          cancel: !0,
          retryOnContentModified: Array.from(n.RequestsToCancelOnContentModified)
        }, c.regularExpressions = {
          engine: "ECMAScript",
          version: "ES2020"
        }, c.markdown = {
          parser: "marked",
          version: "1.1.0"
        }, c.positionEncodings = ["utf-16"], this._clientOptions.markdown.supportHtml && (c.markdown.allowedTags = ["ul", "li", "p", "code", "blockquote", "ol", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "em", "pre", "table", "thead", "tbody", "tr", "th", "td", "div", "del", "a", "strong", "br", "img", "span"]);
        for (let l of this._features) l.fillClientCapabilities(e);
        return e;
      }
      initializeFeatures(e) {
        let t = this._clientOptions.documentSelector;
        for (let r of this._features) hn.func(r.preInitialize) && r.preInitialize(this._capabilities, t);
        for (let r of this._features) r.initialize(this._capabilities, t);
      }
      async handleRegistrationRequest(e) {
        let t = this.clientOptions.middleware?.handleRegisterCapability;
        return t ? t(e, r => this.doRegisterCapability(r)) : this.doRegisterCapability(e);
      }
      async doRegisterCapability(e) {
        if (!this.isRunning()) {
          for (let t of e.registrations) this._ignoredRegistrations.add(t.id);
          return;
        }
        for (let t of e.registrations) {
          let r = this._dynamicFeatures.get(t.method);
          if (r === void 0) return Promise.reject(new Error(`No feature implementation for ${t.method} found. Registration failed.`));
          let i = t.registerOptions ?? {};
          i.documentSelector = i.documentSelector ?? this._clientOptions.documentSelector;
          let s = {
            id: t.id,
            registerOptions: i
          };
          try {
            r.register(s);
          } catch (o) {
            return Promise.reject(o);
          }
        }
      }
      async handleUnregistrationRequest(e) {
        let t = this.clientOptions.middleware?.handleUnregisterCapability;
        return t ? t(e, r => this.doUnregisterCapability(r)) : this.doUnregisterCapability(e);
      }
      async doUnregisterCapability(e) {
        for (let t of e.unregisterations) {
          if (this._ignoredRegistrations.has(t.id)) continue;
          let r = this._dynamicFeatures.get(t.method);
          if (!r) return Promise.reject(new Error(`No feature implementation for ${t.method} found. Unregistration failed.`));
          r.unregister(t.id);
        }
      }
      async handleApplyWorkspaceEdit(e) {
        let t = this.clientOptions.middleware?.workspace?.handleApplyEdit;
        if (t) {
          let r = await t(e, i => this.doHandleApplyWorkspaceEdit(i));
          return r instanceof k.ResponseError ? Promise.reject(r) : r;
        } else return this.doHandleApplyWorkspaceEdit(e);
      }
      workspaceEditLock = new Ra.Semaphore(1);
      async doHandleApplyWorkspaceEdit(e) {
        let t = e.edit,
          r = await this.workspaceEditLock.lock(() => this._p2c.asWorkspaceEdit(t));
        return this.validateWorkspaceEdit(t) ? hn.asPromise(oe.workspace.applyEdit(r, {
          isRefactoring: e.metadata?.isRefactoring
        }).then(s => ({
          applied: s
        }))) : Promise.resolve({
          applied: !1
        });
      }
      validateWorkspaceEdit(e) {
        let t = new Map();
        if (oe.workspace.textDocuments.forEach(r => t.set(r.uri.toString(), r)), e.documentChanges) {
          for (let r of e.documentChanges) if (k.TextDocumentEdit.is(r) && r.textDocument.version !== null && r.textDocument.version >= 0) {
            let i = this._p2c.asUri(r.textDocument.uri).toString(),
              s = t.get(i);
            if (s && s.version !== r.textDocument.version) return !1;
          }
        }
        return !0;
      }
      static RequestsToCancelOnContentModified = new Set([k.SemanticTokensRequest.method, k.SemanticTokensRangeRequest.method, k.SemanticTokensDeltaRequest.method]);
      static CancellableResolveCalls = new Set([k.CompletionResolveRequest.method, k.CodeLensResolveRequest.method, k.CodeActionResolveRequest.method, k.InlayHintResolveRequest.method, k.DocumentLinkResolveRequest.method, k.WorkspaceSymbolResolveRequest.method]);
      handleFailedRequest(e, t, r, i, s = !0, o = !1) {
        if (r instanceof k.ResponseError) {
          if (r.code === k.ErrorCodes.PendingResponseRejected || r.code === k.ErrorCodes.ConnectionInactive) return i;
          if (r.code === k.LSPErrorCodes.RequestCancelled || r.code === k.LSPErrorCodes.ServerCancelled) {
            if (t !== void 0 && t.isCancellationRequested && !o) return i;
            throw r.data !== void 0 ? new Tt.LSPCancellationError(r.data) : new oe.CancellationError();
          } else if (r.code === k.LSPErrorCodes.ContentModified) {
            if (n.RequestsToCancelOnContentModified.has(e.method) || n.CancellableResolveCalls.has(e.method)) throw new oe.CancellationError();
            return i;
          }
        }
        throw this.error(`Request ${e.method} failed.`, r, s), r;
      }
    };