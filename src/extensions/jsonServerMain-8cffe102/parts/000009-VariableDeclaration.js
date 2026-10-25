var Mc = B(fe => {
  "use strict";

  var nb = fe && fe.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    rb = fe && fe.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    Pp = fe && fe.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && nb(n, t, r[i]);
        return rb(n, t), n;
      };
    })();
  Object.defineProperty(fe, "__esModule", {
    value: !0
  });
  fe._NotebooksImpl = fe._LanguagesImpl = fe.BulkUnregistration = fe.BulkRegistration = fe.ErrorMessageTracker = void 0;
  fe.combineConsoleFeatures = xp;
  fe.combineTelemetryFeatures = Tp;
  fe.combineTracerFeatures = kp;
  fe.combineClientFeatures = Op;
  fe.combineWindowFeatures = Rp;
  fe.combineWorkspaceFeatures = Mp;
  fe.combineLanguagesFeatures = Np;
  fe.combineNotebooksFeatures = Cp;
  fe.combineFeatures = _b;
  fe.createConnection = wb;
  var H = De(),
    ut = Pp(Qr()),
    Tc = Pp(dc()),
    K = Kd(),
    ib = ep(),
    ob = tp(),
    sb = np(),
    ab = yc(),
    cb = rp(),
    ub = ip(),
    lb = op(),
    fb = sp(),
    db = cp(),
    pb = lp(),
    hb = fp(),
    mb = dp(),
    gb = Pc(),
    yb = hp(),
    bb = mp(),
    vb = yp();
  function xc(e) {
    if (e !== null) return e;
  }
  var kc = class {
    _messages;
    constructor() {
      this._messages = Object.create(null);
    }
    add(t) {
      let n = this._messages[t];
      n || (n = 0), n++, this._messages[t] = n;
    }
    sendErrors(t) {
      Object.keys(this._messages).forEach(n => {
        t.window.showErrorMessage(n);
      });
    }
  };
  fe.ErrorMessageTracker = kc;
  var po = class {
      _rawConnection;
      _connection;
      constructor() {}
      rawAttach(t) {
        this._rawConnection = t;
      }
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      fillServerCapabilities(t) {}
      initialize(t) {}
      error(t) {
        this.send(H.MessageType.Error, t);
      }
      warn(t) {
        this.send(H.MessageType.Warning, t);
      }
      info(t) {
        this.send(H.MessageType.Info, t);
      }
      log(t) {
        this.send(H.MessageType.Log, t);
      }
      debug(t) {
        this.send(H.MessageType.Debug, t);
      }
      send(t, n) {
        this._rawConnection && this._rawConnection.sendNotification(H.LogMessageNotification.type, {
          type: t,
          message: n
        }).catch(() => {
          (0, H.RAL)().console.error("Sending log message failed");
        });
      }
    },
    Oc = class {
      _connection;
      constructor() {}
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      showErrorMessage(t, ...n) {
        let r = {
          type: H.MessageType.Error,
          message: t,
          actions: n
        };
        return this.connection.sendRequest(H.ShowMessageRequest.type, r).then(xc);
      }
      showWarningMessage(t, ...n) {
        let r = {
          type: H.MessageType.Warning,
          message: t,
          actions: n
        };
        return this.connection.sendRequest(H.ShowMessageRequest.type, r).then(xc);
      }
      showInformationMessage(t, ...n) {
        let r = {
          type: H.MessageType.Info,
          message: t,
          actions: n
        };
        return this.connection.sendRequest(H.ShowMessageRequest.type, r).then(xc);
      }
    },
    bp = (0, cb.ShowDocumentFeature)((0, K.ProgressFeature)(Oc)),
    vp;
  (function (e) {
    function t() {
      return new ho();
    }
    e.create = t;
  })(vp || (fe.BulkRegistration = vp = {}));
  var ho = class {
      _registrations = [];
      _registered = new Set();
      add(t, n) {
        let r = ut.string(t) ? t : t.method;
        if (this._registered.has(r)) throw new Error(`${r} is already added to this registration`);
        let i = Tc.generateUuid();
        this._registrations.push({
          id: i,
          method: r,
          registerOptions: n || {}
        }), this._registered.add(r);
      }
      asRegistrationParams() {
        return {
          registrations: this._registrations
        };
      }
    },
    _p;
  (function (e) {
    function t() {
      return new qr(void 0, []);
    }
    e.create = t;
  })(_p || (fe.BulkUnregistration = _p = {}));
  var qr = class {
      _connection;
      _unregistrations = new Map();
      constructor(t, n) {
        this._connection = t, n.forEach(r => {
          this._unregistrations.set(r.method, r);
        });
      }
      get isAttached() {
        return !!this._connection;
      }
      attach(t) {
        this._connection = t;
      }
      add(t) {
        this._unregistrations.set(t.method, t);
      }
      dispose() {
        let t = [];
        for (let r of this._unregistrations.values()) t.push(r);
        let n = {
          unregisterations: t
        };
        this._connection.sendRequest(H.UnregistrationRequest.type, n).catch(() => {
          this._connection.console.info("Bulk unregistration failed.");
        });
      }
      disposeSingle(t) {
        let n = ut.string(t) ? t : t.method,
          r = this._unregistrations.get(n);
        if (!r) return !1;
        let i = {
          unregisterations: [r]
        };
        return this._connection.sendRequest(H.UnregistrationRequest.type, i).then(() => {
          this._unregistrations.delete(n);
        }, o => {
          this._connection.console.info(`Un-registering request handler for ${r.id} failed.`);
        }), !0;
      }
    },
    mo = class {
      _connection;
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      register(t, n, r) {
        return t instanceof ho ? this.registerMany(t) : t instanceof qr ? this.registerSingle1(t, n, r) : this.registerSingle2(t, n);
      }
      registerSingle1(t, n, r) {
        let i = ut.string(n) ? n : n.method,
          o = Tc.generateUuid(),
          s = {
            registrations: [{
              id: o,
              method: i,
              registerOptions: r || {}
            }]
          };
        return t.isAttached || t.attach(this.connection), this.connection.sendRequest(H.RegistrationRequest.type, s).then(a => (t.add({
          id: o,
          method: i
        }), t), a => (this.connection.console.info(`Registering request handler for ${i} failed.`), Promise.reject(a)));
      }
      registerSingle2(t, n) {
        let r = ut.string(t) ? t : t.method,
          i = Tc.generateUuid(),
          o = {
            registrations: [{
              id: i,
              method: r,
              registerOptions: n || {}
            }]
          };
        return this.connection.sendRequest(H.RegistrationRequest.type, o).then(s => H.Disposable.create(() => {
          this.unregisterSingle(i, r).catch(() => {
            this.connection.console.info(`Un-registering capability with id ${i} failed.`);
          });
        }), s => (this.connection.console.info(`Registering request handler for ${r} failed.`), Promise.reject(s)));
      }
      unregisterSingle(t, n) {
        let r = {
          unregisterations: [{
            id: t,
            method: n
          }]
        };
        return this.connection.sendRequest(H.UnregistrationRequest.type, r).catch(() => {
          this.connection.console.info(`Un-registering request handler for ${t} failed.`);
        });
      }
      registerMany(t) {
        let n = t.asRegistrationParams();
        return this.connection.sendRequest(H.RegistrationRequest.type, n).then(() => new qr(this._connection, n.registrations.map(r => ({
          id: r.id,
          method: r.method
        }))), r => (this.connection.console.info("Bulk registration failed."), Promise.reject(r)));
      }
    },
    Rc = class {
      _connection;
      constructor() {}
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      applyEdit(t) {
        function n(i) {
          return i && !!i.edit;
        }
        let r = n(t) ? t : {
          edit: t
        };
        return this.connection.sendRequest(H.ApplyWorkspaceEditRequest.type, r);
      }
    },
    wp = (0, vb.TextDocumentContentFeature)((0, ub.FileOperationsFeature)((0, ob.WorkspaceFoldersFeature)((0, ib.ConfigurationFeature)(Rc)))),
    go = class {
      _trace;
      _connection;
      constructor() {
        this._trace = H.Trace.Off;
      }
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      set trace(t) {
        this._trace = t;
      }
      log(t, n) {
        this._trace !== H.Trace.Off && this.connection.sendNotification(H.LogTraceNotification.type, {
          message: t,
          verbose: this._trace === H.Trace.Verbose ? n : void 0
        }).catch(() => {});
      }
    },
    yo = class {
      _connection;
      constructor() {}
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      logEvent(t) {
        this.connection.sendNotification(H.TelemetryEventNotification.type, t).catch(() => {
          this.connection.console.log("Sending TelemetryEventNotification failed");
        });
      }
    },
    bo = class {
      _connection;
      constructor() {}
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      attachWorkDoneProgress(t) {
        return (0, K.attachWorkDone)(this.connection, t);
      }
      attachPartialResultProgress(t, n) {
        return (0, K.attachPartialResult)(this.connection, n);
      }
    };
  fe._LanguagesImpl = bo;
  var Dp = (0, bb.InlineCompletionFeature)((0, pb.FoldingRangeFeature)((0, yb.MonikerFeature)((0, mb.DiagnosticFeature)((0, hb.InlayHintFeature)((0, db.InlineValueFeature)((0, fb.TypeHierarchyFeature)((0, lb.LinkedEditingRangeFeature)((0, ab.SemanticTokensFeature)((0, sb.CallHierarchyFeature)(bo)))))))))),
    vo = class {
      _connection;
      constructor() {}
      attach(t) {
        this._connection = t;
      }
      get connection() {
        if (!this._connection) throw new Error("Remote is not attached to a connection yet.");
        return this._connection;
      }
      initialize(t) {}
      fillServerCapabilities(t) {}
      attachWorkDoneProgress(t) {
        return (0, K.attachWorkDone)(this.connection, t);
      }
      attachPartialResultProgress(t, n) {
        return (0, K.attachPartialResult)(this.connection, n);
      }
    };
  fe._NotebooksImpl = vo;
  var Sp = (0, gb.NotebookSyncFeature)(vo);
  function xp(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function Tp(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function kp(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function Op(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function Rp(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function Mp(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function Np(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function Cp(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function _b(e, t) {
    function n(i, o, s) {
      return i && o ? s(i, o) : i || o;
    }
    return {
      __brand: "features",
      console: n(e.console, t.console, xp),
      tracer: n(e.tracer, t.tracer, kp),
      telemetry: n(e.telemetry, t.telemetry, Tp),
      client: n(e.client, t.client, Op),
      window: n(e.window, t.window, Rp),
      workspace: n(e.workspace, t.workspace, Mp),
      languages: n(e.languages, t.languages, Np),
      notebooks: n(e.notebooks, t.notebooks, Cp)
    };
  }
  function wb(e, t, n) {
    let r = n && n.console ? new (n.console(po))() : new po(),
      i = e(r);
    r.rawAttach(i);
    let o = n && n.tracer ? new (n.tracer(go))() : new go(),
      s = n && n.telemetry ? new (n.telemetry(yo))() : new yo(),
      a = n && n.client ? new (n.client(mo))() : new mo(),
      p = n && n.window ? new (n.window(bp))() : new bp(),
      c = n && n.workspace ? new (n.workspace(wp))() : new wp(),
      l = n && n.languages ? new (n.languages(Dp))() : new Dp(),
      x = n && n.notebooks ? new (n.notebooks(Sp))() : new Sp(),
      f = [r, o, s, a, p, c, l, x];
    function _(m) {
      return m instanceof Promise ? m : ut.thenable(m) ? new Promise((u, v) => {
        m.then(D => u(D), D => v(D));
      }) : Promise.resolve(m);
    }
    let y,
      w,
      S,
      T = {
        listen: () => i.listen(),
        sendRequest: (m, ...u) => i.sendRequest(ut.string(m) ? m : m.method, ...u),
        onRequest: (m, u) => i.onRequest(m, u),
        sendNotification: (m, u) => {
          let v = ut.string(m) ? m : m.method;
          return i.sendNotification(v, u);
        },
        onNotification: (m, u) => i.onNotification(m, u),
        onProgress: i.onProgress,
        sendProgress: i.sendProgress,
        onInitialize: m => (w = m, {
          dispose: () => {
            w = void 0;
          }
        }),
        onInitialized: m => i.onNotification(H.InitializedNotification.type, m),
        onShutdown: m => (y = m, {
          dispose: () => {
            y = void 0;
          }
        }),
        onExit: m => (S = m, {
          dispose: () => {
            S = void 0;
          }
        }),
        get console() {
          return r;
        },
        get telemetry() {
          return s;
        },
        get tracer() {
          return o;
        },
        get client() {
          return a;
        },
        get window() {
          return p;
        },
        get workspace() {
          return c;
        },
        get languages() {
          return l;
        },
        get notebooks() {
          return x;
        },
        onDidChangeConfiguration: m => i.onNotification(H.DidChangeConfigurationNotification.type, m),
        onDidChangeWatchedFiles: m => i.onNotification(H.DidChangeWatchedFilesNotification.type, m),
        __textDocumentSync: void 0,
        onDidOpenTextDocument: m => i.onNotification(H.DidOpenTextDocumentNotification.type, m),
        onDidChangeTextDocument: m => i.onNotification(H.DidChangeTextDocumentNotification.type, m),
        onDidCloseTextDocument: m => i.onNotification(H.DidCloseTextDocumentNotification.type, m),
        onWillSaveTextDocument: m => i.onNotification(H.WillSaveTextDocumentNotification.type, m),
        onWillSaveTextDocumentWaitUntil: m => i.onRequest(H.WillSaveTextDocumentWaitUntilRequest.type, m),
        onDidSaveTextDocument: m => i.onNotification(H.DidSaveTextDocumentNotification.type, m),
        sendDiagnostics: m => i.sendNotification(H.PublishDiagnosticsNotification.type, m),
        onHover: m => i.onRequest(H.HoverRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        onCompletion: m => i.onRequest(H.CompletionRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onCompletionResolve: m => i.onRequest(H.CompletionResolveRequest.type, m),
        onSignatureHelp: m => i.onRequest(H.SignatureHelpRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        onDeclaration: m => i.onRequest(H.DeclarationRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onDefinition: m => i.onRequest(H.DefinitionRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onTypeDefinition: m => i.onRequest(H.TypeDefinitionRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onImplementation: m => i.onRequest(H.ImplementationRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onReferences: m => i.onRequest(H.ReferencesRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onDocumentHighlight: m => i.onRequest(H.DocumentHighlightRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onDocumentSymbol: m => i.onRequest(H.DocumentSymbolRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onWorkspaceSymbol: m => i.onRequest(H.WorkspaceSymbolRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onWorkspaceSymbolResolve: m => i.onRequest(H.WorkspaceSymbolResolveRequest.type, m),
        onCodeAction: m => i.onRequest(H.CodeActionRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onCodeActionResolve: m => i.onRequest(H.CodeActionResolveRequest.type, (u, v) => m(u, v)),
        onCodeLens: m => i.onRequest(H.CodeLensRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onCodeLensResolve: m => i.onRequest(H.CodeLensResolveRequest.type, (u, v) => m(u, v)),
        onDocumentFormatting: m => i.onRequest(H.DocumentFormattingRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        onDocumentRangeFormatting: m => i.onRequest(H.DocumentRangeFormattingRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        onDocumentRangesFormatting: m => i.onRequest(H.DocumentRangesFormattingRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        onDocumentOnTypeFormatting: m => i.onRequest(H.DocumentOnTypeFormattingRequest.type, (u, v) => m(u, v)),
        onRenameRequest: m => i.onRequest(H.RenameRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        onPrepareRename: m => i.onRequest(H.PrepareRenameRequest.type, (u, v) => m(u, v)),
        onDocumentLinks: m => i.onRequest(H.DocumentLinkRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onDocumentLinkResolve: m => i.onRequest(H.DocumentLinkResolveRequest.type, (u, v) => m(u, v)),
        onDocumentColor: m => i.onRequest(H.DocumentColorRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onColorPresentation: m => i.onRequest(H.ColorPresentationRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onFoldingRanges: m => i.onRequest(H.FoldingRangeRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onSelectionRanges: m => i.onRequest(H.SelectionRangeRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), (0, K.attachPartialResult)(i, u))),
        onExecuteCommand: m => i.onRequest(H.ExecuteCommandRequest.type, (u, v) => m(u, v, (0, K.attachWorkDone)(i, u), void 0)),
        dispose: () => i.dispose()
      };
    for (let m of f) m.attach(T);
    return i.onRequest(H.InitializeRequest.type, m => {
      t.initialize(m), ut.string(m.trace) && (o.trace = H.Trace.fromString(m.trace));
      for (let u of f) u.initialize(m.capabilities);
      if (w) {
        let u = w(m, new H.CancellationTokenSource().token, (0, K.attachWorkDone)(i, m), void 0);
        return _(u).then(v => {
          if (v instanceof H.ResponseError) return v;
          let D = v;
          D || (D = {
            capabilities: {}
          });
          let h = D.capabilities;
          h || (h = {}, D.capabilities = h), h.textDocumentSync === void 0 || h.textDocumentSync === null ? h.textDocumentSync = ut.number(T.__textDocumentSync) ? T.__textDocumentSync : H.TextDocumentSyncKind.None : !ut.number(h.textDocumentSync) && !ut.number(h.textDocumentSync.change) && (h.textDocumentSync.change = ut.number(T.__textDocumentSync) ? T.__textDocumentSync : H.TextDocumentSyncKind.None);
          for (let d of f) d.fillServerCapabilities(h);
          return D;
        });
      } else {
        let u = {
          capabilities: {
            textDocumentSync: H.TextDocumentSyncKind.None
          }
        };
        for (let v of f) v.fillServerCapabilities(u.capabilities);
        return u;
      }
    }), i.onRequest(H.ShutdownRequest.type, () => {
      if (t.shutdownReceived = !0, y) return y(new H.CancellationTokenSource().token);
    }), i.onNotification(H.ExitNotification.type, () => {
      try {
        if (S) return S();
      } finally {
        t.shutdownReceived ? t.exit(0) : t.exit(1);
      }
    }), i.onNotification(H.SetTraceNotification.type, m => {
      o.trace = H.Trace.fromString(m.value);
    }), T;
  }
});
var jp = B(Je => {
  "use strict";

  var Db = Je && Je.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    Sb = Je && Je.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    Ac = Je && Je.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && Db(n, t, r[i]);
        return Sb(n, t), n;
      };
    })();
  Object.defineProperty(Je, "__esModule", {
    value: !0
  });
  Je.FileSystem = void 0;
  Je.uriToFilePath = xb;
  Je.resolve = _o;
  Je.resolveGlobalNodePath = jc;
  Je.resolveGlobalYarnPath = Tb;
  Je.resolveModulePath = kb;
  var Pb = Ac(ge("url")),
    yt = Ac(ge("path")),
    Nc = Ac(ge("fs")),
    qc = ge("child_process");
  function xb(e) {
    let t = Pb.parse(e);
    if (t.protocol !== "file:" || !t.path) return;
    let n = t.path.split("/");
    for (let r = 0, i = n.length; r < i; r++) n[r] = decodeURIComponent(n[r]);
    if (process.platform === "win32" && n.length > 1) {
      let r = n[0],
        i = n[1];
      r.length === 0 && i.length > 1 && i[1] === ":" && n.shift();
    }
    return yt.normalize(n.join("/"));
  }
  function Cc() {
    return process.platform === "win32";
  }
  function _o(e, t, n, r) {
    let i = "NODE_PATH",
      o = ["var p = process;", "p.on('message',function(m){", "if(m.c==='e'){", "p.exit(0);", "}", "else if(m.c==='rs'){", "try{", "var r=require.resolve(m.a);", "p.send({c:'r',s:true,r:r});", "}", "catch(err){", "p.send({c:'r',s:false});", "}", "}", "});"].join("");
    return new Promise((s, a) => {
      let p = process.env,
        c = Object.create(null);
      Object.keys(p).forEach(l => c[l] = p[l]), t && Nc.existsSync(t) && (c[i] ? c[i] = t + yt.delimiter + c[i] : c[i] = t, r && r(`NODE_PATH value is: ${c[i]}`)), c.ELECTRON_RUN_AS_NODE = "1";
      try {
        let l = (0, qc.fork)("", [], {
          cwd: n,
          env: c,
          execArgv: ["-e", o]
        });
        if (l.pid === void 0) {
          a(new Error(`Starting process to resolve node module  ${e} failed`));
          return;
        }
        l.on("error", f => {
          a(f);
        }), l.on("message", f => {
          f.c === "r" && (l.send({
            c: "e"
          }), f.s ? s(f.r) : a(new Error(`Failed to resolve module: ${e}`)));
        });
        let x = {
          c: "rs",
          a: e
        };
        l.send(x);
      } catch (l) {
        a(l);
      }
    });
  }
  function jc(e) {
    let t = "npm",
      n = Object.create(null);
    Object.keys(process.env).forEach(o => n[o] = process.env[o]), n.NO_UPDATE_NOTIFIER = "true";
    let r = {
      encoding: "utf8",
      env: n
    };
    Cc() && (t = "npm.cmd", r.shell = !0);
    let i = () => {};
    try {
      process.on("SIGPIPE", i);
      let o = (0, qc.spawnSync)(t, ["config", "get", "prefix"], r).stdout;
      if (!o) {
        e && e("'npm config get prefix' didn't return a value.");
        return;
      }
      let s = o.trim();
      return e && e(`'npm config get prefix' value is: ${s}`), s.length > 0 ? Cc() ? yt.join(s, "node_modules") : yt.join(s, "lib", "node_modules") : void 0;
    } catch {
      return;
    } finally {
      process.removeListener("SIGPIPE", i);
    }
  }
  function Tb(e) {
    let t = "yarn",
      n = {
        encoding: "utf8"
      };
    Cc() && (t = "yarn.cmd", n.shell = !0);
    let r = () => {};
    try {
      process.on("SIGPIPE", r);
      let i = (0, qc.spawnSync)(t, ["global", "dir", "--json"], n),
        o = i.stdout;
      if (!o) {
        e && (e("'yarn global dir' didn't return a value."), i.stderr && e(i.stderr));
        return;
      }
      let s = o.trim().split(/\r?\n/);
      for (let a of s) try {
        let p = JSON.parse(a);
        if (p.type === "log") return yt.join(p.data, "node_modules");
      } catch {}
      return;
    } catch {
      return;
    } finally {
      process.removeListener("SIGPIPE", r);
    }
  }
  var Ec;
  (function (e) {
    let t;
    function n() {
      return t !== void 0 || (process.platform === "win32" ? t = !1 : t = !Nc.existsSync(__filename.toUpperCase()) || !Nc.existsSync(__filename.toLowerCase())), t;
    }
    e.isCaseSensitive = n;
    function r(i, o) {
      return n() ? yt.normalize(o).indexOf(yt.normalize(i)) === 0 : yt.normalize(o).toLowerCase().indexOf(yt.normalize(i).toLowerCase()) === 0;
    }
    e.isParent = r;
  })(Ec || (Je.FileSystem = Ec = {}));
  function kb(e, t, n, r) {
    return n ? (yt.isAbsolute(n) || (n = yt.join(e, n)), _o(t, n, n, r).then(i => Ec.isParent(n, i) ? i : Promise.reject(new Error(`Failed to load ${t} from node path location.`))).then(void 0, i => _o(t, jc(r), e, r))) : _o(t, jc(r), e, r);
  }
});
var qp = B(Vc => {
  "use strict";

  Object.defineProperty(Vc, "__esModule", {
    value: !0
  });
  var Ep = ge("util"),
    $t = jt(),
    Ic = class e extends $t.AbstractMessageBuffer {
      static emptyBuffer = Buffer.allocUnsafe(0);
      constructor(t = "utf-8") {
        super(t);
      }
      emptyBuffer() {
        return e.emptyBuffer;
      }
      fromString(t, n) {
        return Buffer.from(t, n);
      }
      toString(t, n) {
        return t instanceof Buffer ? t.toString(n) : new Ep.TextDecoder(n).decode(t);
      }
      asNative(t, n) {
        return n === void 0 ? t instanceof Buffer ? t : Buffer.from(t) : t instanceof Buffer ? t.slice(0, n) : Buffer.from(t, 0, n);
      }
      allocNative(t) {
        return Buffer.allocUnsafe(t);
      }
    },
    Lc = class {
      stream;
      constructor(t) {
        this.stream = t;
      }
      onClose(t) {
        return this.stream.on("close", t), $t.Disposable.create(() => this.stream.off("close", t));
      }
      onError(t) {
        return this.stream.on("error", t), $t.Disposable.create(() => this.stream.off("error", t));
      }
      onEnd(t) {
        return this.stream.on("end", t), $t.Disposable.create(() => this.stream.off("end", t));
      }
      onData(t) {
        return this.stream.on("data", t), $t.Disposable.create(() => this.stream.off("data", t));
      }
    },
    Fc = class {
      stream;
      constructor(t) {
        this.stream = t;
      }
      onClose(t) {
        return this.stream.on("close", t), $t.Disposable.create(() => this.stream.off("close", t));
      }
      onError(t) {
        return this.stream.on("error", t), $t.Disposable.create(() => this.stream.off("error", t));
      }
      onEnd(t) {
        return this.stream.on("end", t), $t.Disposable.create(() => this.stream.off("end", t));
      }
      write(t, n) {
        return new Promise((r, i) => {
          let o = s => {
            s == null ? r() : i(s);
          };
          typeof t == "string" ? this.stream.write(t, n, o) : this.stream.write(t, o);
        });
      }
      end() {
        this.stream.end();
      }
    },
    Ap = Object.freeze({
      messageBuffer: Object.freeze({
        create: e => new Ic(e)
      }),
      applicationJson: Object.freeze({
        encoder: Object.freeze({
          name: "application/json",
          encode: (e, t) => {
            try {
              return Promise.resolve(Buffer.from(JSON.stringify(e, void 0, 0), t.charset));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        }),
        decoder: Object.freeze({
          name: "application/json",
          decode: (e, t) => {
            try {
              return e instanceof Buffer ? Promise.resolve(JSON.parse(e.toString(t.charset))) : Promise.resolve(JSON.parse(new Ep.TextDecoder(t.charset).decode(e)));
            } catch (n) {
              return Promise.reject(n);
            }
          }
        })
      }),
      stream: Object.freeze({
        asReadableStream: e => new Lc(e),
        asWritableStream: e => new Fc(e)
      }),
      console,
      timer: Object.freeze({
        setTimeout(e, t, ...n) {
          let r = setTimeout(e, t, ...n);
          return {
            dispose: () => clearTimeout(r)
          };
        },
        setImmediate(e, ...t) {
          let n = setImmediate(e, ...t);
          return {
            dispose: () => clearImmediate(n)
          };
        },
        setInterval(e, t, ...n) {
          let r = setInterval(e, t, ...n);
          return {
            dispose: () => clearInterval(r)
          };
        }
      })
    });
  function $c() {
    return Ap;
  }
  (function (e) {
    function t() {
      $t.RAL.install(Ap);
    }
    e.install = t;
  })($c || ($c = {}));
  Vc.default = $c;
});