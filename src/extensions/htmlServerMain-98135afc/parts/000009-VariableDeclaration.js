var Fd = ne(Ae => {
  "use strict";

  var $v = Ae && Ae.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Vv = Ae && Ae.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    cb = Ae && Ae.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && $v(n, e, i[r]);
        return Vv(n, e), n;
      };
    })();
  Object.defineProperty(Ae, "__esModule", {
    value: !0
  });
  Ae._NotebooksImpl = Ae._LanguagesImpl = Ae.BulkUnregistration = Ae.BulkRegistration = Ae.ErrorMessageTracker = void 0;
  Ae.combineConsoleFeatures = hb;
  Ae.combineTelemetryFeatures = db;
  Ae.combineTracerFeatures = ub;
  Ae.combineClientFeatures = pb;
  Ae.combineWindowFeatures = mb;
  Ae.combineWorkspaceFeatures = fb;
  Ae.combineLanguagesFeatures = gb;
  Ae.combineNotebooksFeatures = bb;
  Ae.combineFeatures = cS;
  Ae.createConnection = hS;
  var Q = qe(),
    zt = cb(ha()),
    _d = cb(sd()),
    de = Lg(),
    Gv = Wg(),
    Kv = Ug(),
    Jv = qg(),
    Yv = hd(),
    Xv = Hg(),
    Zv = Bg(),
    Qv = jg(),
    eS = $g(),
    tS = Gg(),
    nS = Jg(),
    iS = Yg(),
    rS = Xg(),
    sS = bd(),
    aS = Qg(),
    oS = eb(),
    lS = nb();
  function wd(t) {
    if (t !== null) return t;
  }
  var vd = class {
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
  Ae.ErrorMessageTracker = vd;
  var mo = class {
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
        this.send(Q.MessageType.Error, e);
      }
      warn(e) {
        this.send(Q.MessageType.Warning, e);
      }
      info(e) {
        this.send(Q.MessageType.Info, e);
      }
      log(e) {
        this.send(Q.MessageType.Log, e);
      }
      debug(e) {
        this.send(Q.MessageType.Debug, e);
      }
      send(e, n) {
        this._rawConnection && this._rawConnection.sendNotification(Q.LogMessageNotification.type, {
          type: e,
          message: n
        }).catch(() => {
          (0, Q.RAL)().console.error("Sending log message failed");
        });
      }
    },
    Sd = class {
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
          type: Q.MessageType.Error,
          message: e,
          actions: n
        };
        return this.connection.sendRequest(Q.ShowMessageRequest.type, i).then(wd);
      }
      showWarningMessage(e, ...n) {
        let i = {
          type: Q.MessageType.Warning,
          message: e,
          actions: n
        };
        return this.connection.sendRequest(Q.ShowMessageRequest.type, i).then(wd);
      }
      showInformationMessage(e, ...n) {
        let i = {
          type: Q.MessageType.Info,
          message: e,
          actions: n
        };
        return this.connection.sendRequest(Q.ShowMessageRequest.type, i).then(wd);
      }
    },
    ib = (0, Xv.ShowDocumentFeature)((0, de.ProgressFeature)(Sd)),
    rb;
  (function (t) {
    function e() {
      return new fo();
    }
    t.create = e;
  })(rb || (Ae.BulkRegistration = rb = {}));
  var fo = class {
      _registrations = [];
      _registered = new Set();
      add(e, n) {
        let i = zt.string(e) ? e : e.method;
        if (this._registered.has(i)) throw new Error(`${i} is already added to this registration`);
        let r = _d.generateUuid();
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
    sb;
  (function (t) {
    function e() {
      return new Es(void 0, []);
    }
    t.create = e;
  })(sb || (Ae.BulkUnregistration = sb = {}));
  var Es = class {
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
        this._connection.sendRequest(Q.UnregistrationRequest.type, n).catch(() => {
          this._connection.console.info("Bulk unregistration failed.");
        });
      }
      disposeSingle(e) {
        let n = zt.string(e) ? e : e.method,
          i = this._unregistrations.get(n);
        if (!i) return !1;
        let r = {
          unregisterations: [i]
        };
        return this._connection.sendRequest(Q.UnregistrationRequest.type, r).then(() => {
          this._unregistrations.delete(n);
        }, s => {
          this._connection.console.info(`Un-registering request handler for ${i.id} failed.`);
        }), !0;
      }
    },
    go = class {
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
        return e instanceof fo ? this.registerMany(e) : e instanceof Es ? this.registerSingle1(e, n, i) : this.registerSingle2(e, n);
      }
      registerSingle1(e, n, i) {
        let r = zt.string(n) ? n : n.method,
          s = _d.generateUuid(),
          a = {
            registrations: [{
              id: s,
              method: r,
              registerOptions: i || {}
            }]
          };
        return e.isAttached || e.attach(this.connection), this.connection.sendRequest(Q.RegistrationRequest.type, a).then(l => (e.add({
          id: s,
          method: r
        }), e), l => (this.connection.console.info(`Registering request handler for ${r} failed.`), Promise.reject(l)));
      }
      registerSingle2(e, n) {
        let i = zt.string(e) ? e : e.method,
          r = _d.generateUuid(),
          s = {
            registrations: [{
              id: r,
              method: i,
              registerOptions: n || {}
            }]
          };
        return this.connection.sendRequest(Q.RegistrationRequest.type, s).then(a => Q.Disposable.create(() => {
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
        return this.connection.sendRequest(Q.UnregistrationRequest.type, i).catch(() => {
          this.connection.console.info(`Un-registering request handler for ${e} failed.`);
        });
      }
      registerMany(e) {
        let n = e.asRegistrationParams();
        return this.connection.sendRequest(Q.RegistrationRequest.type, n).then(() => new Es(this._connection, n.registrations.map(i => ({
          id: i.id,
          method: i.method
        }))), i => (this.connection.console.info("Bulk registration failed."), Promise.reject(i)));
      }
    },
    yd = class {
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
        return this.connection.sendRequest(Q.ApplyWorkspaceEditRequest.type, i);
      }
    },
    ab = (0, lS.TextDocumentContentFeature)((0, Zv.FileOperationsFeature)((0, Kv.WorkspaceFoldersFeature)((0, Gv.ConfigurationFeature)(yd)))),
    bo = class {
      _trace;
      _connection;
      constructor() {
        this._trace = Q.Trace.Off;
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
        this._trace !== Q.Trace.Off && this.connection.sendNotification(Q.LogTraceNotification.type, {
          message: e,
          verbose: this._trace === Q.Trace.Verbose ? n : void 0
        }).catch(() => {});
      }
    },
    wo = class {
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
        this.connection.sendNotification(Q.TelemetryEventNotification.type, e).catch(() => {
          this.connection.console.log("Sending TelemetryEventNotification failed");
        });
      }
    },
    _o = class {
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
        return (0, de.attachWorkDone)(this.connection, e);
      }
      attachPartialResultProgress(e, n) {
        return (0, de.attachPartialResult)(this.connection, n);
      }
    };
  Ae._LanguagesImpl = _o;
  var ob = (0, oS.InlineCompletionFeature)((0, nS.FoldingRangeFeature)((0, aS.MonikerFeature)((0, rS.DiagnosticFeature)((0, iS.InlayHintFeature)((0, tS.InlineValueFeature)((0, eS.TypeHierarchyFeature)((0, Qv.LinkedEditingRangeFeature)((0, Yv.SemanticTokensFeature)((0, Jv.CallHierarchyFeature)(_o)))))))))),
    vo = class {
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
        return (0, de.attachWorkDone)(this.connection, e);
      }
      attachPartialResultProgress(e, n) {
        return (0, de.attachPartialResult)(this.connection, n);
      }
    };
  Ae._NotebooksImpl = vo;
  var lb = (0, sS.NotebookSyncFeature)(vo);
  function hb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function db(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function ub(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function pb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function mb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function fb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function gb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function bb(t, e) {
    return function (n) {
      return e(t(n));
    };
  }
  function cS(t, e) {
    function n(r, s, a) {
      return r && s ? a(r, s) : r || s;
    }
    return {
      __brand: "features",
      console: n(t.console, e.console, hb),
      tracer: n(t.tracer, e.tracer, ub),
      telemetry: n(t.telemetry, e.telemetry, db),
      client: n(t.client, e.client, pb),
      window: n(t.window, e.window, mb),
      workspace: n(t.workspace, e.workspace, fb),
      languages: n(t.languages, e.languages, gb),
      notebooks: n(t.notebooks, e.notebooks, bb)
    };
  }
  function hS(t, e, n) {
    let i = n && n.console ? new (n.console(mo))() : new mo(),
      r = t(i);
    i.rawAttach(r);
    let s = n && n.tracer ? new (n.tracer(bo))() : new bo(),
      a = n && n.telemetry ? new (n.telemetry(wo))() : new wo(),
      l = n && n.client ? new (n.client(go))() : new go(),
      o = n && n.window ? new (n.window(ib))() : new ib(),
      c = n && n.workspace ? new (n.workspace(ab))() : new ab(),
      h = n && n.languages ? new (n.languages(ob))() : new ob(),
      d = n && n.notebooks ? new (n.notebooks(lb))() : new lb(),
      u = [i, s, a, l, o, c, h, d];
    function b(m) {
      return m instanceof Promise ? m : zt.thenable(m) ? new Promise((v, I) => {
        m.then($ => v($), $ => I($));
      }) : Promise.resolve(m);
    }
    let M,
      y,
      P,
      T = {
        listen: () => r.listen(),
        sendRequest: (m, ...v) => r.sendRequest(zt.string(m) ? m : m.method, ...v),
        onRequest: (m, v) => r.onRequest(m, v),
        sendNotification: (m, v) => {
          let I = zt.string(m) ? m : m.method;
          return r.sendNotification(I, v);
        },
        onNotification: (m, v) => r.onNotification(m, v),
        onProgress: r.onProgress,
        sendProgress: r.sendProgress,
        onInitialize: m => (y = m, {
          dispose: () => {
            y = void 0;
          }
        }),
        onInitialized: m => r.onNotification(Q.InitializedNotification.type, m),
        onShutdown: m => (M = m, {
          dispose: () => {
            M = void 0;
          }
        }),
        onExit: m => (P = m, {
          dispose: () => {
            P = void 0;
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
          return l;
        },
        get window() {
          return o;
        },
        get workspace() {
          return c;
        },
        get languages() {
          return h;
        },
        get notebooks() {
          return d;
        },
        onDidChangeConfiguration: m => r.onNotification(Q.DidChangeConfigurationNotification.type, m),
        onDidChangeWatchedFiles: m => r.onNotification(Q.DidChangeWatchedFilesNotification.type, m),
        __textDocumentSync: void 0,
        onDidOpenTextDocument: m => r.onNotification(Q.DidOpenTextDocumentNotification.type, m),
        onDidChangeTextDocument: m => r.onNotification(Q.DidChangeTextDocumentNotification.type, m),
        onDidCloseTextDocument: m => r.onNotification(Q.DidCloseTextDocumentNotification.type, m),
        onWillSaveTextDocument: m => r.onNotification(Q.WillSaveTextDocumentNotification.type, m),
        onWillSaveTextDocumentWaitUntil: m => r.onRequest(Q.WillSaveTextDocumentWaitUntilRequest.type, m),
        onDidSaveTextDocument: m => r.onNotification(Q.DidSaveTextDocumentNotification.type, m),
        sendDiagnostics: m => r.sendNotification(Q.PublishDiagnosticsNotification.type, m),
        onHover: m => r.onRequest(Q.HoverRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        onCompletion: m => r.onRequest(Q.CompletionRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onCompletionResolve: m => r.onRequest(Q.CompletionResolveRequest.type, m),
        onSignatureHelp: m => r.onRequest(Q.SignatureHelpRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        onDeclaration: m => r.onRequest(Q.DeclarationRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onDefinition: m => r.onRequest(Q.DefinitionRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onTypeDefinition: m => r.onRequest(Q.TypeDefinitionRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onImplementation: m => r.onRequest(Q.ImplementationRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onReferences: m => r.onRequest(Q.ReferencesRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onDocumentHighlight: m => r.onRequest(Q.DocumentHighlightRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onDocumentSymbol: m => r.onRequest(Q.DocumentSymbolRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onWorkspaceSymbol: m => r.onRequest(Q.WorkspaceSymbolRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onWorkspaceSymbolResolve: m => r.onRequest(Q.WorkspaceSymbolResolveRequest.type, m),
        onCodeAction: m => r.onRequest(Q.CodeActionRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onCodeActionResolve: m => r.onRequest(Q.CodeActionResolveRequest.type, (v, I) => m(v, I)),
        onCodeLens: m => r.onRequest(Q.CodeLensRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onCodeLensResolve: m => r.onRequest(Q.CodeLensResolveRequest.type, (v, I) => m(v, I)),
        onDocumentFormatting: m => r.onRequest(Q.DocumentFormattingRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        onDocumentRangeFormatting: m => r.onRequest(Q.DocumentRangeFormattingRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        onDocumentRangesFormatting: m => r.onRequest(Q.DocumentRangesFormattingRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        onDocumentOnTypeFormatting: m => r.onRequest(Q.DocumentOnTypeFormattingRequest.type, (v, I) => m(v, I)),
        onRenameRequest: m => r.onRequest(Q.RenameRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        onPrepareRename: m => r.onRequest(Q.PrepareRenameRequest.type, (v, I) => m(v, I)),
        onDocumentLinks: m => r.onRequest(Q.DocumentLinkRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onDocumentLinkResolve: m => r.onRequest(Q.DocumentLinkResolveRequest.type, (v, I) => m(v, I)),
        onDocumentColor: m => r.onRequest(Q.DocumentColorRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onColorPresentation: m => r.onRequest(Q.ColorPresentationRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onFoldingRanges: m => r.onRequest(Q.FoldingRangeRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onSelectionRanges: m => r.onRequest(Q.SelectionRangeRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), (0, de.attachPartialResult)(r, v))),
        onExecuteCommand: m => r.onRequest(Q.ExecuteCommandRequest.type, (v, I) => m(v, I, (0, de.attachWorkDone)(r, v), void 0)),
        dispose: () => r.dispose()
      };
    for (let m of u) m.attach(T);
    return r.onRequest(Q.InitializeRequest.type, m => {
      e.initialize(m), zt.string(m.trace) && (s.trace = Q.Trace.fromString(m.trace));
      for (let v of u) v.initialize(m.capabilities);
      if (y) {
        let v = y(m, new Q.CancellationTokenSource().token, (0, de.attachWorkDone)(r, m), void 0);
        return b(v).then(I => {
          if (I instanceof Q.ResponseError) return I;
          let $ = I;
          $ || ($ = {
            capabilities: {}
          });
          let k = $.capabilities;
          k || (k = {}, $.capabilities = k), k.textDocumentSync === void 0 || k.textDocumentSync === null ? k.textDocumentSync = zt.number(T.__textDocumentSync) ? T.__textDocumentSync : Q.TextDocumentSyncKind.None : !zt.number(k.textDocumentSync) && !zt.number(k.textDocumentSync.change) && (k.textDocumentSync.change = zt.number(T.__textDocumentSync) ? T.__textDocumentSync : Q.TextDocumentSyncKind.None);
          for (let f of u) f.fillServerCapabilities(k);
          return $;
        });
      } else {
        let v = {
          capabilities: {
            textDocumentSync: Q.TextDocumentSyncKind.None
          }
        };
        for (let I of u) I.fillServerCapabilities(v.capabilities);
        return v;
      }
    }), r.onRequest(Q.ShutdownRequest.type, () => {
      if (e.shutdownReceived = !0, M) return M(new Q.CancellationTokenSource().token);
    }), r.onNotification(Q.ExitNotification.type, () => {
      try {
        if (P) return P();
      } finally {
        e.shutdownReceived ? e.exit(0) : e.exit(1);
      }
    }), r.onNotification(Q.SetTraceNotification.type, m => {
      s.trace = Q.Trace.fromString(m.value);
    }), T;
  }
});
var wb = ne(gt => {
  "use strict";

  var dS = gt && gt.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    uS = gt && gt.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    Ed = gt && gt.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && dS(n, e, i[r]);
        return uS(n, e), n;
      };
    })();
  Object.defineProperty(gt, "__esModule", {
    value: !0
  });
  gt.FileSystem = void 0;
  gt.uriToFilePath = mS;
  gt.resolve = So;
  gt.resolveGlobalNodePath = xd;
  gt.resolveGlobalYarnPath = fS;
  gt.resolveModulePath = gS;
  var pS = Ed(xt("url")),
    Jt = Ed(xt("path")),
    Cd = Ed(xt("fs")),
    Md = xt("child_process");
  function mS(t) {
    let e = pS.parse(t);
    if (e.protocol !== "file:" || !e.path) return;
    let n = e.path.split("/");
    for (let i = 0, r = n.length; i < r; i++) n[i] = decodeURIComponent(n[i]);
    if (process.platform === "win32" && n.length > 1) {
      let i = n[0],
        r = n[1];
      i.length === 0 && r.length > 1 && r[1] === ":" && n.shift();
    }
    return Jt.normalize(n.join("/"));
  }
  function Ad() {
    return process.platform === "win32";
  }
  function So(t, e, n, i) {
    let r = "NODE_PATH",
      s = ["var p = process;", "p.on('message',function(m){", "if(m.c==='e'){", "p.exit(0);", "}", "else if(m.c==='rs'){", "try{", "var r=require.resolve(m.a);", "p.send({c:'r',s:true,r:r});", "}", "catch(err){", "p.send({c:'r',s:false});", "}", "}", "});"].join("");
    return new Promise((a, l) => {
      let o = process.env,
        c = Object.create(null);
      Object.keys(o).forEach(h => c[h] = o[h]), e && Cd.existsSync(e) && (c[r] ? c[r] = e + Jt.delimiter + c[r] : c[r] = e, i && i(`NODE_PATH value is: ${c[r]}`)), c.ELECTRON_RUN_AS_NODE = "1";
      try {
        let h = (0, Md.fork)("", [], {
          cwd: n,
          env: c,
          execArgv: ["-e", s]
        });
        if (h.pid === void 0) {
          l(new Error(`Starting process to resolve node module  ${t} failed`));
          return;
        }
        h.on("error", u => {
          l(u);
        }), h.on("message", u => {
          u.c === "r" && (h.send({
            c: "e"
          }), u.s ? a(u.r) : l(new Error(`Failed to resolve module: ${t}`)));
        });
        let d = {
          c: "rs",
          a: t
        };
        h.send(d);
      } catch (h) {
        l(h);
      }
    });
  }
  function xd(t) {
    let e = "npm",
      n = Object.create(null);
    Object.keys(process.env).forEach(s => n[s] = process.env[s]), n.NO_UPDATE_NOTIFIER = "true";
    let i = {
      encoding: "utf8",
      env: n
    };
    Ad() && (e = "npm.cmd", i.shell = !0);
    let r = () => {};
    try {
      process.on("SIGPIPE", r);
      let s = (0, Md.spawnSync)(e, ["config", "get", "prefix"], i).stdout;
      if (!s) {
        t && t("'npm config get prefix' didn't return a value.");
        return;
      }
      let a = s.trim();
      return t && t(`'npm config get prefix' value is: ${a}`), a.length > 0 ? Ad() ? Jt.join(a, "node_modules") : Jt.join(a, "lib", "node_modules") : void 0;
    } catch {
      return;
    } finally {
      process.removeListener("SIGPIPE", r);
    }
  }
  function fS(t) {
    let e = "yarn",
      n = {
        encoding: "utf8"
      };
    Ad() && (e = "yarn.cmd", n.shell = !0);
    let i = () => {};
    try {
      process.on("SIGPIPE", i);
      let r = (0, Md.spawnSync)(e, ["global", "dir", "--json"], n),
        s = r.stdout;
      if (!s) {
        t && (t("'yarn global dir' didn't return a value."), r.stderr && t(r.stderr));
        return;
      }
      let a = s.trim().split(/\r?\n/);
      for (let l of a) try {
        let o = JSON.parse(l);
        if (o.type === "log") return Jt.join(o.data, "node_modules");
      } catch {}
      return;
    } catch {
      return;
    } finally {
      process.removeListener("SIGPIPE", i);
    }
  }
  var kd;
  (function (t) {
    let e;
    function n() {
      return e !== void 0 || (process.platform === "win32" ? e = !1 : e = !Cd.existsSync(__filename.toUpperCase()) || !Cd.existsSync(__filename.toLowerCase())), e;
    }
    t.isCaseSensitive = n;
    function i(r, s) {
      return n() ? Jt.normalize(s).indexOf(Jt.normalize(r)) === 0 : Jt.normalize(s).toLowerCase().indexOf(Jt.normalize(r).toLowerCase()) === 0;
    }
    t.isParent = i;
  })(kd || (gt.FileSystem = kd = {}));
  function gS(t, e, n, i) {
    return n ? (Jt.isAbsolute(n) || (n = Jt.join(t, n)), So(e, n, n, i).then(r => kd.isParent(n, r) ? r : Promise.reject(new Error(`Failed to load ${e} from node path location.`))).then(void 0, r => So(e, xd(i), t, i))) : So(e, xd(i), t, i);
  }
});
var Sb = ne(Pd => {
  "use strict";

  Object.defineProperty(Pd, "__esModule", {
    value: !0
  });
  var _b = xt("util"),
    Fn = bn(),
    Td = class t extends Fn.AbstractMessageBuffer {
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
        return e instanceof Buffer ? e.toString(n) : new _b.TextDecoder(n).decode(e);
      }
      asNative(e, n) {
        return n === void 0 ? e instanceof Buffer ? e : Buffer.from(e) : e instanceof Buffer ? e.slice(0, n) : Buffer.from(e, 0, n);
      }
      allocNative(e) {
        return Buffer.allocUnsafe(e);
      }
    },
    Dd = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), Fn.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), Fn.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), Fn.Disposable.create(() => this.stream.off("end", e));
      }
      onData(e) {
        return this.stream.on("data", e), Fn.Disposable.create(() => this.stream.off("data", e));
      }
    },
    Rd = class {
      stream;
      constructor(e) {
        this.stream = e;
      }
      onClose(e) {
        return this.stream.on("close", e), Fn.Disposable.create(() => this.stream.off("close", e));
      }
      onError(e) {
        return this.stream.on("error", e), Fn.Disposable.create(() => this.stream.off("error", e));
      }
      onEnd(e) {
        return this.stream.on("end", e), Fn.Disposable.create(() => this.stream.off("end", e));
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
    vb = Object.freeze({
      messageBuffer: Object.freeze({
        create: t => new Td(t)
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
              return t instanceof Buffer ? Promise.resolve(JSON.parse(t.toString(e.charset))) : Promise.resolve(JSON.parse(new _b.TextDecoder(e.charset).decode(t)));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: t => new Dd(t),
        asWritableStream: t => new Rd(t)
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
  function Id() {
    return vb;
  }
  (function (t) {
    function e() {
      Fn.RAL.install(vb);
    }
    t.install = e;
  })(Id || (Id = {}));
  Pd.default = Id;
});