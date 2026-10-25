var ih = $(we => {
  "use strict";

  var j_ = we && we.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    $_ = we && we.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Fb = we && we.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && j_(n, e, i[r]);
        return $_(n, e), n;
      };
    })();
  Object.defineProperty(we, "__esModule", {
    value: !0
  });
  we._NotebooksImpl = we._LanguagesImpl = we.BulkUnregistration = we.BulkRegistration = we.ErrorMessageTracker = void 0;
  we.combineConsoleFeatures = Cb;
  we.combineTelemetryFeatures = xb;
  we.combineTracerFeatures = Ab;
  we.combineClientFeatures = Eb;
  we.combineWindowFeatures = kb;
  we.combineWorkspaceFeatures = Mb;
  we.combineLanguagesFeatures = Rb;
  we.combineNotebooksFeatures = Db;
  we.combineFeatures = s2;
  we.createConnection = a2;
  var q = Re(),
    Rt = Fb(Ps()),
    Qd = Fb(Ld()),
    ne = Zf(),
    U_ = Qf(),
    B_ = eb(),
    V_ = tb(),
    H_ = Bd(),
    G_ = nb(),
    K_ = ib(),
    J_ = rb(),
    Y_ = sb(),
    X_ = ob(),
    Z_ = cb(),
    Q_ = db(),
    e2 = hb(),
    t2 = Xd(),
    n2 = ub(),
    i2 = mb(),
    r2 = bb();
  function Zd(t) {
    if (t !== null) return t;
  }
  var eh = class {
    _messages;
    constructor() {
      this._messages = Object.create(null);
    }
    add(e) {
      let n = this._messages[e];
      n || (n = 0), n++, this._messages[e] = n;
    }
    sendErrors(e) {
      Object.keys(this._messages).forEach(n => {
        e.window.showErrorMessage(n);
      });
    }
  };
  we.ErrorMessageTracker = eh;
  var Ba = class {
      _rawConnection;
      _connection;
      constructor() {}
      rawAttach(e) {
        this._rawConnection = e;
      }
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      fillServerCapabilities(e) {}
      initialize(e) {}
      error(e) {
        this.send(q.MessageType.Error, e);
      }
      warn(e) {
        this.send(q.MessageType.Warning, e);
      }
      info(e) {
        this.send(q.MessageType.Info, e);
      }
      log(e) {
        this.send(q.MessageType.Log, e);
      }
      debug(e) {
        this.send(q.MessageType.Debug, e);
      }
      send(e, n) {
        this._rawConnection && this._rawConnection.sendNotification(q.LogMessageNotification.type, {
          type: e,
          message: n
        }).catch(() => {
          (0, q.RAL)().console.error("Sending log message failed");
        });
      }
    },
    th = class {
      _connection;
      constructor() {}
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      showErrorMessage(e, ...n) {
        let i = {
          type: q.MessageType.Error,
          message: e,
          actions: n
        };
        return this.connection.sendRequest(q.ShowMessageRequest.type, i).then(Zd);
      }
      showWarningMessage(e, ...n) {
        let i = {
          type: q.MessageType.Warning,
          message: e,
          actions: n
        };
        return this.connection.sendRequest(q.ShowMessageRequest.type, i).then(Zd);
      }
      showInformationMessage(e, ...n) {
        let i = {
          type: q.MessageType.Info,
          message: e,
          actions: n
        };
        return this.connection.sendRequest(q.ShowMessageRequest.type, i).then(Zd);
      }
    },
    gb = (0, G_.ShowDocumentFeature)((0, ne.ProgressFeature)(th)),
    wb;
  (function (t) {
    function e() {
      return new Va();
    }
    t.create = e;
  })(wb || (we.BulkRegistration = wb = {}));
  var Va = class {
      _registrations = [];
      _registered = new Set();
      add(e, n) {
        let i = Rt.string(e) ? e : e.method;
        if (this._registered.has(i)) throw new Error(`${i} is already added to this registration`);
        let r = Qd.generateUuid();
        this._registrations.push({
          id: r,
          method: i,
          registerOptions: n || {}
        }), this._registered.add(i);
      }
      asRegistrationParams() {
        return {
          registrations: this._registrations
        };
      }
    },
    _b;
  (function (t) {
    function e() {
      return new is(void 0, []);
    }
    t.create = e;
  })(_b || (we.BulkUnregistration = _b = {}));
  var is = class {
      _connection;
      _unregistrations = new Map();
      constructor(e, n) {
        this._connection = e, n.forEach(i => {
          this._unregistrations.set(i.method, i);
        });
      }
      get isAttached() {
        return !!this._connection;
      }
      attach(e) {
        this._connection = e;
      }
      add(e) {
        this._unregistrations.set(e.method, e);
      }
      dispose() {
        let e = [];
        for (let i of this._unregistrations.values()) e.push(i);
        let n = {
          unregisterations: e
        };
        this._connection.sendRequest(q.UnregistrationRequest.type, n).catch(() => {
          this._connection.console.info("Bulk unregistration failed.");
        });
      }
      disposeSingle(e) {
        let n = Rt.string(e) ? e : e.method,
          i = this._unregistrations.get(n);
        if (!i) return !1;
        let r = {
          unregisterations: [i]
        };
        return this._connection.sendRequest(q.UnregistrationRequest.type, r).then(() => {
          this._unregistrations.delete(n);
        }, s => {
          this._connection.console.info(`Un-registering request handler for ${i.id} failed.`);
        }), !0;
      }
    },
    Ha = class {
      _connection;
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      register(e, n, i) {
        return e instanceof Va ? this.registerMany(e) : e instanceof is ? this.registerSingle1(e, n, i) : this.registerSingle2(e, n);
      }
      registerSingle1(e, n, i) {
        let r = Rt.string(n) ? n : n.method,
          s = Qd.generateUuid(),
          a = {
            registrations: [{
              id: s,
              method: r,
              registerOptions: i || {}
            }]
          };
        return e.isAttached || e.attach(this.connection), this.connection.sendRequest(q.RegistrationRequest.type, a).then(o => (e.add({
          id: s,
          method: r
        }), e), o => (this.connection.console.info(`Registering request handler for ${r} failed.`), Promise.reject(o)));
      }
      registerSingle2(e, n) {
        let i = Rt.string(e) ? e : e.method,
          r = Qd.generateUuid(),
          s = {
            registrations: [{
              id: r,
              method: i,
              registerOptions: n || {}
            }]
          };
        return this.connection.sendRequest(q.RegistrationRequest.type, s).then(a => q.Disposable.create(() => {
          this.unregisterSingle(r, i).catch(() => {
            this.connection.console.info(`Un-registering capability with id ${r} failed.`);
          });
        }), a => (this.connection.console.info(`Registering request handler for ${i} failed.`), Promise.reject(a)));
      }
      unregisterSingle(e, n) {
        let i = {
          unregisterations: [{
            id: e,
            method: n
          }]
        };
        return this.connection.sendRequest(q.UnregistrationRequest.type, i).catch(() => {
          this.connection.console.info(`Un-registering request handler for ${e} failed.`);
        });
      }
      registerMany(e) {
        let n = e.asRegistrationParams();
        return this.connection.sendRequest(q.RegistrationRequest.type, n).then(() => new is(this._connection, n.registrations.map(i => ({
          id: i.id,
          method: i.method
        }))), i => (this.connection.console.info("Bulk registration failed."), Promise.reject(i)));
      }
    },
    nh = class {
      _connection;
      constructor() {}
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      applyEdit(e) {
        function n(r) {
          return r && !!r.edit;
        }
        let i = n(e) ? e : {
          edit: e
        };
        return this.connection.sendRequest(q.ApplyWorkspaceEditRequest.type, i);
      }
    },
    Sb = (0, r2.TextDocumentContentFeature)((0, K_.FileOperationsFeature)((0, B_.WorkspaceFoldersFeature)((0, U_.ConfigurationFeature)(nh)))),
    Ga = class {
      _trace;
      _connection;
      constructor() {
        this._trace = q.Trace.Off;
      }
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      set trace(e) {
        this._trace = e;
      }
      log(e, n) {
        this._trace !== q.Trace.Off && this.connection.sendNotification(q.LogTraceNotification.type, {
          message: e,
          verbose: this._trace === q.Trace.Verbose ? n : void 0
        }).catch(() => {});
      }
    },
    Ka = class {
      _connection;
      constructor() {}
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      logEvent(e) {
        this.connection.sendNotification(q.TelemetryEventNotification.type, e).catch(() => {
          this.connection.console.log("Sending TelemetryEventNotification failed");
        });
      }
    },
    Ja = class {
      _connection;
      constructor() {}
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      attachWorkDoneProgress(e) {
        return (0, ne.attachWorkDone)(this.connection, e);
      }
      attachPartialResultProgress(e, n) {
        return (0, ne.attachPartialResult)(this.connection, n);
      }
    };
  we._LanguagesImpl = Ja;
  var yb = (0, i2.InlineCompletionFeature)((0, Z_.FoldingRangeFeature)((0, n2.MonikerFeature)((0, e2.DiagnosticFeature)((0, Q_.InlayHintFeature)((0, X_.InlineValueFeature)((0, Y_.TypeHierarchyFeature)((0, J_.LinkedEditingRangeFeature)((0, H_.SemanticTokensFeature)((0, V_.CallHierarchyFeature)(Ja)))))))))),
    Ya = class {
      _connection;
      constructor() {}
      attach(e) {
        this._connection = e;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(e) {}
      fillServerCapabilities(e) {}
      attachWorkDoneProgress(e) {
        return (0, ne.attachWorkDone)(this.connection, e);
      }
      attachPartialResultProgress(e, n) {
        return (0, ne.attachPartialResult)(this.connection, n);
      }
    };
  we._NotebooksImpl = Ya;
  var vb = (0, t2.NotebookSyncFeature)(Ya);
  function Cb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function xb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function Ab(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function Eb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function kb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function Mb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function Rb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function Db(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function s2(t, e) {
    function n(r, s, a) {
      return r && s ? a(r, s) : r || s;
    }
    return {
      __brand: "features",
      console: n(t.console, e.console, Cb),
      tracer: n(t.tracer, e.tracer, Ab),
      telemetry: n(t.telemetry, e.telemetry, xb),
      client: n(t.client, e.client, Eb),
      window: n(t.window, e.window, kb),
      workspace: n(t.workspace, e.workspace, Mb),
      languages: n(t.languages, e.languages, Rb),
      notebooks: n(t.notebooks, e.notebooks, Db)
    };
  }
  function a2(t, e, n) {
    let i = n && n.console ? new (n.console(Ba))() : new Ba(),
      r = t(i);
    i.rawAttach(r);
    let s = n && n.tracer ? new (n.tracer(Ga))() : new Ga(),
      a = n && n.telemetry ? new (n.telemetry(Ka))() : new Ka(),
      o = n && n.client ? new (n.client(Ha))() : new Ha(),
      l = n && n.window ? new (n.window(gb))() : new gb(),
      c = n && n.workspace ? new (n.workspace(Sb))() : new Sb(),
      h = n && n.languages ? new (n.languages(yb))() : new yb(),
      m = n && n.notebooks ? new (n.notebooks(vb))() : new vb(),
      w = [i, s, a, o, l, c, h, m];
    function y(S) {
      return S instanceof Promise ? S : Rt.thenable(S) ? new Promise((_, b) => {
        S.then(R => _(R), R => b(R));
      }) : Promise.resolve(S);
    }
    let O,
      H,
      oe,
      X = {
        listen: () => r.listen(),
        sendRequest: (S, ..._) => r.sendRequest(Rt.string(S) ? S : S.method, ..._),
        onRequest: (S, _) => r.onRequest(S, _),
        sendNotification: (S, _) => {
          let b = Rt.string(S) ? S : S.method;
          return r.sendNotification(b, _);
        },
        onNotification: (S, _) => r.onNotification(S, _),
        onProgress: r.onProgress,
        sendProgress: r.sendProgress,
        onInitialize: S => (H = S, {
          dispose: () => {
            H = void 0;
          }
        }),
        onInitialized: S => r.onNotification(q.InitializedNotification.type, S),
        onShutdown: S => (O = S, {
          dispose: () => {
            O = void 0;
          }
        }),
        onExit: S => (oe = S, {
          dispose: () => {
            oe = void 0;
          }
        }),
        get console() {
          return i;
        },
        get telemetry() {
          return a;
        },
        get tracer() {
          return s;
        },
        get client() {
          return o;
        },
        get window() {
          return l;
        },
        get workspace() {
          return c;
        },
        get languages() {
          return h;
        },
        get notebooks() {
          return m;
        },
        onDidChangeConfiguration: S => r.onNotification(q.DidChangeConfigurationNotification.type, S),
        onDidChangeWatchedFiles: S => r.onNotification(q.DidChangeWatchedFilesNotification.type, S),
        __textDocumentSync: void 0,
        onDidOpenTextDocument: S => r.onNotification(q.DidOpenTextDocumentNotification.type, S),
        onDidChangeTextDocument: S => r.onNotification(q.DidChangeTextDocumentNotification.type, S),
        onDidCloseTextDocument: S => r.onNotification(q.DidCloseTextDocumentNotification.type, S),
        onWillSaveTextDocument: S => r.onNotification(q.WillSaveTextDocumentNotification.type, S),
        onWillSaveTextDocumentWaitUntil: S => r.onRequest(q.WillSaveTextDocumentWaitUntilRequest.type, S),
        onDidSaveTextDocument: S => r.onNotification(q.DidSaveTextDocumentNotification.type, S),
        sendDiagnostics: S => r.sendNotification(q.PublishDiagnosticsNotification.type, S),
        onHover: S => r.onRequest(q.HoverRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        onCompletion: S => r.onRequest(q.CompletionRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onCompletionResolve: S => r.onRequest(q.CompletionResolveRequest.type, S),
        onSignatureHelp: S => r.onRequest(q.SignatureHelpRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        onDeclaration: S => r.onRequest(q.DeclarationRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onDefinition: S => r.onRequest(q.DefinitionRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onTypeDefinition: S => r.onRequest(q.TypeDefinitionRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onImplementation: S => r.onRequest(q.ImplementationRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onReferences: S => r.onRequest(q.ReferencesRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onDocumentHighlight: S => r.onRequest(q.DocumentHighlightRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onDocumentSymbol: S => r.onRequest(q.DocumentSymbolRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onWorkspaceSymbol: S => r.onRequest(q.WorkspaceSymbolRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onWorkspaceSymbolResolve: S => r.onRequest(q.WorkspaceSymbolResolveRequest.type, S),
        onCodeAction: S => r.onRequest(q.CodeActionRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onCodeActionResolve: S => r.onRequest(q.CodeActionResolveRequest.type, (_, b) => S(_, b)),
        onCodeLens: S => r.onRequest(q.CodeLensRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onCodeLensResolve: S => r.onRequest(q.CodeLensResolveRequest.type, (_, b) => S(_, b)),
        onDocumentFormatting: S => r.onRequest(q.DocumentFormattingRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        onDocumentRangeFormatting: S => r.onRequest(q.DocumentRangeFormattingRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        onDocumentRangesFormatting: S => r.onRequest(q.DocumentRangesFormattingRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        onDocumentOnTypeFormatting: S => r.onRequest(q.DocumentOnTypeFormattingRequest.type, (_, b) => S(_, b)),
        onRenameRequest: S => r.onRequest(q.RenameRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        onPrepareRename: S => r.onRequest(q.PrepareRenameRequest.type, (_, b) => S(_, b)),
        onDocumentLinks: S => r.onRequest(q.DocumentLinkRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onDocumentLinkResolve: S => r.onRequest(q.DocumentLinkResolveRequest.type, (_, b) => S(_, b)),
        onDocumentColor: S => r.onRequest(q.DocumentColorRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onColorPresentation: S => r.onRequest(q.ColorPresentationRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onFoldingRanges: S => r.onRequest(q.FoldingRangeRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onSelectionRanges: S => r.onRequest(q.SelectionRangeRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), (0, ne.attachPartialResult)(r, _))),
        onExecuteCommand: S => r.onRequest(q.ExecuteCommandRequest.type, (_, b) => S(_, b, (0, ne.attachWorkDone)(r, _), void 0)),
        dispose: () => r.dispose()
      };
    for (let S of w) S.attach(X);
    return r.onRequest(q.InitializeRequest.type, S => {
      e.initialize(S), Rt.string(S.trace) && (s.trace = q.Trace.fromString(S.trace));
      for (let _ of w) _.initialize(S.capabilities);
      if (H) {
        let _ = H(S, new q.CancellationTokenSource().token, (0, ne.attachWorkDone)(r, S), void 0);
        return y(_).then(b => {
          if (b instanceof q.ResponseError) return b;
          let R = b;
          R || (R = {
            capabilities: {}
          });
          let E = R.capabilities;
          E || (E = {}, R.capabilities = E), E.textDocumentSync === void 0 || E.textDocumentSync === null ? E.textDocumentSync = Rt.number(X.__textDocumentSync) ? X.__textDocumentSync : q.TextDocumentSyncKind.None : !Rt.number(E.textDocumentSync) && !Rt.number(E.textDocumentSync.change) && (E.textDocumentSync.change = Rt.number(X.__textDocumentSync) ? X.__textDocumentSync : q.TextDocumentSyncKind.None);
          for (let U of w) U.fillServerCapabilities(E);
          return R;
        });
      } else {
        let _ = {
          capabilities: {
            textDocumentSync: q.TextDocumentSyncKind.None
          }
        };
        for (let b of w) b.fillServerCapabilities(_.capabilities);
        return _;
      }
    }), r.onRequest(q.ShutdownRequest.type, () => {
      if (e.shutdownReceived = !0, O) return O(new q.CancellationTokenSource().token);
    }), r.onNotification(q.ExitNotification.type, () => {
      try {
        if (oe) return oe();
      } finally {
        e.shutdownReceived ? e.exit(0) : e.exit(1);
      }
    }), r.onNotification(q.SetTraceNotification.type, S => {
      s.trace = q.Trace.fromString(S.value);
    }), X;
  }
});
var Pb = $(ot => {
  "use strict";

  var o2 = ot && ot.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    l2 = ot && ot.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    lh = ot && ot.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && o2(n, e, i[r]);
        return l2(n, e), n;
      };
    })();
  Object.defineProperty(ot, "__esModule", {
    value: !0
  });
  ot.FileSystem = void 0;
  ot.uriToFilePath = d2;
  ot.resolve = Xa;
  ot.resolveGlobalNodePath = ah;
  ot.resolveGlobalYarnPath = h2;
  ot.resolveModulePath = p2;
  var c2 = lh(bt("url")),
    $t = lh(bt("path")),
    rh = lh(bt("fs")),
    ch = bt("child_process");
  function d2(t) {
    let e = c2.parse(t);
    if (e.protocol !== "file:" || !e.path) return;
    let n = e.path.split("/");
    for (let i = 0, r = n.length; i < r; i++) n[i] = decodeURIComponent(n[i]);
    if (process.platform === "win32" && n.length > 1) {
      let i = n[0],
        r = n[1];
      i.length === 0 && r.length > 1 && r[1] === ":" && n.shift();
    }
    return $t.normalize(n.join("/"));
  }
  function sh() {
    return process.platform === "win32";
  }
  function Xa(t, e, n, i) {
    let r = "NODE_PATH",
      s = ["var p = process;", "p.on('message',function(m){", "if(m.c==='e'){", "p.exit(0);", "}", "else if(m.c==='rs'){", "try{", "var r=require.resolve(m.a);", "p.send({c:'r',s:true,r:r});", "}", "catch(err){", "p.send({c:'r',s:false});", "}", "}", "});"].join("");
    return new Promise((a, o) => {
      let l = process.env,
        c = Object.create(null);
      Object.keys(l).forEach(h => c[h] = l[h]), e && rh.existsSync(e) && (c[r] ? c[r] = e + $t.delimiter + c[r] : c[r] = e, i && i(`NODE_PATH value is: ${c[r]}`)), c.ELECTRON_RUN_AS_NODE = "1";
      try {
        let h = (0, ch.fork)("", [], {
          cwd: n,
          env: c,
          execArgv: ["-e", s]
        });
        if (h.pid === void 0) {
          o(new Error(`Starting process to resolve node module  ${t} failed`));
          return;
        }
        h.on("error", w => {
          o(w);
        }), h.on("message", w => {
          w.c === "r" && (h.send({
            c: "e"
          }), w.s ? a(w.r) : o(new Error(`Failed to resolve module: ${t}`)));
        });
        let m = {
          c: "rs",
          a: t
        };
        h.send(m);
      } catch (h) {
        o(h);
      }
    });
  }
  function ah(t) {
    let e = "npm",
      n = Object.create(null);
    Object.keys(process.env).forEach(s => n[s] = process.env[s]), n.NO_UPDATE_NOTIFIER = "true";
    let i = {
      encoding: "utf8",
      env: n
    };
    sh() && (e = "npm.cmd", i.shell = !0);
    let r = () => {};
    try {
      process.on("SIGPIPE", r);
      let s = (0, ch.spawnSync)(e, ["config", "get", "prefix"], i).stdout;
      if (!s) {
        t && t("'npm config get prefix' didn't return a value.");
        return;
      }
      let a = s.trim();
      return t && t(`'npm config get prefix' value is: ${a}`), a.length > 0 ? sh() ? $t.join(a, "node_modules") : $t.join(a, "lib", "node_modules") : void 0;
    } catch {
      return;
    } finally {
      process.removeListener("SIGPIPE", r);
    }
  }
  function h2(t) {
    let e = "yarn",
      n = {
        encoding: "utf8"
      };
    sh() && (e = "yarn.cmd", n.shell = !0);
    let i = () => {};
    try {
      process.on("SIGPIPE", i);
      let r = (0, ch.spawnSync)(e, ["global", "dir", "--json"], n),
        s = r.stdout;
      if (!s) {
        t && (t("'yarn global dir' didn't return a value."), r.stderr && t(r.stderr));
        return;
      }
      let a = s.trim().split(/\r?\n/);
      for (let o of a) try {
        let l = JSON.parse(o);
        if (l.type === "log") return $t.join(l.data, "node_modules");
      } catch {}
      return;
    } catch {
      return;
    } finally {
      process.removeListener("SIGPIPE", i);
    }
  }
  var oh;
  (function (t) {
    let e;
    function n() {
      return e !== void 0 || (process.platform === "win32" ? e = !1 : e = !rh.existsSync(__filename.toUpperCase()) || !rh.existsSync(__filename.toLowerCase())), e;
    }
    t.isCaseSensitive = n;
    function i(r, s) {
      return n() ? $t.normalize(s).indexOf($t.normalize(r)) === 0 : $t.normalize(s).toLowerCase().indexOf($t.normalize(r).toLowerCase()) === 0;
    }
    t.isParent = i;
  })(oh || (ot.FileSystem = oh = {}));
  function p2(t, e, n, i) {
    return n ? ($t.isAbsolute(n) || (n = $t.join(t, n)), Xa(e, n, n, i).then(r => oh.isParent(n, r) ? r : Promise.reject(new Error(`Failed to load ${e} from node path location.`))).then(void 0, r => Xa(e, ah(i), t, i))) : Xa(e, ah(i), t, i);
  }
});
var Tb = $(mh => {
  "use strict";

  Object.defineProperty(mh, "__esModule", {
    value: !0
  });
  var Ob = bt("util"),
    bn = cn(),
    dh = class t extends bn.AbstractMessageBuffer {
      static emptyBuffer = Buffer.allocUnsafe(0);
      constructor(e = "utf-8") {
        super(e);
      }
      emptyBuffer() {
        return t.emptyBuffer;
      }
      fromString(e, n) {
        return Buffer.from(e, n);
      }
      toString(e, n) {
        return e instanceof Buffer ? e.toString(n) : new Ob.TextDecoder(n).decode(e);
      }
      asNative(e, n) {
        return n === void 0 ? e instanceof Buffer ? e : Buffer.from(e) : e instanceof Buffer ? e.slice(0, n) : Buffer.from(e, 0, n);
      }
      allocNative(e) {
        return Buffer.allocUnsafe(e);
      }
    },
    hh = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), bn.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), bn.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), bn.Disposable.create(() => this.stream.off("end", e));
      }
      onData(e) {
        return this.stream.on("data", e), bn.Disposable.create(() => this.stream.off("data", e));
      }
    },
    ph = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), bn.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), bn.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), bn.Disposable.create(() => this.stream.off("end", e));
      }
      write(e, n) {
        return new Promise((i, r) => {
          let s = a => {
            a == null ? i() : r(a);
          };
          typeof e == "string" ? this.stream.write(e, n, s) : this.stream.write(e, s);
        });
      }
      end() {
        this.stream.end();
      }
    },
    Ib = Object.freeze({
      messageBuffer: Object.freeze({
        create: t => new dh(t)
      }),
      applicationJson: Object.freeze({
        encoder: Object.freeze({
          name: "application/json",
          encode: (t, e) => {
            try {
              return Promise.resolve(Buffer.from(JSON.stringify(t, void 0, 0), e.charset));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        }),
        decoder: Object.freeze({
          name: "application/json",
          decode: (t, e) => {
            try {
              return t instanceof Buffer ? Promise.resolve(JSON.parse(t.toString(e.charset))) : Promise.resolve(JSON.parse(new Ob.TextDecoder(e.charset).decode(t)));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: t => new hh(t),
        asWritableStream: t => new ph(t)
      }),
      console,
      timer: Object.freeze({
        setTimeout(t, e, ...n) {
          let i = setTimeout(t, e, ...n);
          return {
            dispose: () => clearTimeout(i)
          };
        },
        setImmediate(t, ...e) {
          let n = setImmediate(t, ...e);
          return {
            dispose: () => clearImmediate(n)
          };
        },
        setInterval(t, e, ...n) {
          let i = setInterval(t, e, ...n);
          return {
            dispose: () => clearInterval(i)
          };
        }
      })
    });
  function uh() {
    return Ib;
  }
  (function (t) {
    function e() {
      bn.RAL.install(Ib);
    }
    t.install = e;
  })(uh || (uh = {}));
  mh.default = uh;
});