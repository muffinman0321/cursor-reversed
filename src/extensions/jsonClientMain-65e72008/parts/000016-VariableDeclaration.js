var ev = I(Ln => {
  "use strict";

  var aT = Ln && Ln.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    cT = Ln && Ln.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Z_ = Ln && Ln.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && aT(t, e, r[i]);
        return cT(t, e), t;
      };
    })();
  Object.defineProperty(Ln, "__esModule", {
    value: !0
  });
  Ln.LinkedEditingFeature = void 0;
  var uT = Z_(require("vscode")),
    Lf = Z_(ae()),
    Af = ye(),
    kf = class extends Af.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Lf.LinkedEditingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Af.ensure)((0, Af.ensure)(e, "textDocument"), "linkedEditingRange");
        t.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.linkedEditingRangeProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideLinkedEditingRanges: (i, s, o) => {
              let a = this._client,
                c = (d, h, p) => a.sendRequest(Lf.LinkedEditingRangeRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asLinkedEditingRanges(m, p), m => a.handleFailedRequest(Lf.LinkedEditingRangeRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideLinkedEditingRange ? l.provideLinkedEditingRange(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return uT.languages.registerLinkedEditingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  Ln.LinkedEditingFeature = kf;
});
var tv = I(ga => {
  "use strict";

  Object.defineProperty(ga, "__esModule", {
    value: !0
  });
  ga.TypeHierarchyFeature = void 0;
  var lT = require("vscode"),
    ni = ae(),
    $f = ye(),
    Hf = class {
      client;
      middleware;
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareTypeHierarchy(e, t, r) {
        let i = this.client,
          s = this.middleware,
          o = (a, c, l) => {
            let d = i.code2ProtocolConverter.asTextDocumentPositionParams(a, c);
            return i.sendRequest(ni.TypeHierarchyPrepareRequest.type, d, l).then(h => l.isCancellationRequested ? null : i.protocol2CodeConverter.asTypeHierarchyItems(h, l), h => i.handleFailedRequest(ni.TypeHierarchyPrepareRequest.type, l, h, null));
          };
        return s.prepareTypeHierarchy ? s.prepareTypeHierarchy(e, t, r, o) : o(e, t, r);
      }
      provideTypeHierarchySupertypes(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let c = {
              item: r.code2ProtocolConverter.asTypeHierarchyItem(o)
            };
            return r.sendRequest(ni.TypeHierarchySupertypesRequest.type, c, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(l, a), l => r.handleFailedRequest(ni.TypeHierarchySupertypesRequest.type, a, l, null));
          };
        return i.provideTypeHierarchySupertypes ? i.provideTypeHierarchySupertypes(e, t, s) : s(e, t);
      }
      provideTypeHierarchySubtypes(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let c = {
              item: r.code2ProtocolConverter.asTypeHierarchyItem(o)
            };
            return r.sendRequest(ni.TypeHierarchySubtypesRequest.type, c, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(l, a), l => r.handleFailedRequest(ni.TypeHierarchySubtypesRequest.type, a, l, null));
          };
        return i.provideTypeHierarchySubtypes ? i.provideTypeHierarchySubtypes(e, t, s) : s(e, t);
      }
    },
    Uf = class extends $f.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ni.TypeHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, $f.ensure)((0, $f.ensure)(e, "textDocument"), "typeHierarchy");
        t.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.typeHierarchyProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = this._client,
          r = new Hf(t);
        return [lT.languages.registerTypeHierarchyProvider(t.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  ga.TypeHierarchyFeature = Uf;
});
var rv = I(ya => {
  "use strict";

  Object.defineProperty(ya, "__esModule", {
    value: !0
  });
  ya.InlineValueFeature = void 0;
  var nv = require("vscode"),
    ma = ae(),
    Fs = ye(),
    Wf = class extends Fs.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ma.InlineValueRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Fs.ensure)((0, Fs.ensure)(e, "textDocument"), "inlineValue").dynamicRegistration = !0, (0, Fs.ensure)((0, Fs.ensure)(e, "workspace"), "inlineValue").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(ma.InlineValueRefreshRequest.type, async () => {
          for (let s of this.getAllProviders()) s.onDidChangeInlineValues.fire();
        });
        let [r, i] = this.getRegistration(t, e.inlineValueProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = new nv.EventEmitter(),
          i = {
            onDidChangeInlineValues: r.event,
            provideInlineValues: (s, o, a, c) => {
              let l = this._client,
                d = (p, m, g, y) => {
                  let R = {
                    textDocument: l.code2ProtocolConverter.asTextDocumentIdentifier(p),
                    range: l.code2ProtocolConverter.asRange(m),
                    context: l.code2ProtocolConverter.asInlineValueContext(g)
                  };
                  return l.sendRequest(ma.InlineValueRequest.type, R, y).then(T => y.isCancellationRequested ? null : l.protocol2CodeConverter.asInlineValues(T, y), T => l.handleFailedRequest(ma.InlineValueRequest.type, y, T, null));
                },
                h = l.middleware;
              return h.provideInlineValues ? h.provideInlineValues(s, o, a, c, d) : d(s, o, a, c);
            }
          };
        return [this.registerProvider(t, i), {
          provider: i,
          onDidChangeInlineValues: r
        }];
      }
      registerProvider(e, t) {
        return nv.languages.registerInlineValuesProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ya.InlineValueFeature = Wf;
});
var sv = I(_a => {
  "use strict";

  Object.defineProperty(_a, "__esModule", {
    value: !0
  });
  _a.InlayHintsFeature = void 0;
  var iv = require("vscode"),
    Hi = ae(),
    Ls = ye(),
    zf = class extends Ls.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Hi.InlayHintRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ls.ensure)((0, Ls.ensure)(e, "textDocument"), "inlayHint");
        t.dynamicRegistration = !0, t.resolveSupport = {
          properties: ["tooltip", "textEdits", "label.tooltip", "label.location", "label.command"]
        }, (0, Ls.ensure)((0, Ls.ensure)(e, "workspace"), "inlayHint").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(Hi.InlayHintRefreshRequest.type, async () => {
          for (let s of this.getAllProviders()) s.onDidChangeInlayHints.fire();
        });
        let [r, i] = this.getRegistration(t, e.inlayHintProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = new iv.EventEmitter(),
          i = {
            onDidChangeInlayHints: r.event,
            provideInlayHints: (s, o, a) => {
              let c = this._client,
                l = async (h, p, m) => {
                  let g = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(h),
                    range: c.code2ProtocolConverter.asRange(p)
                  };
                  try {
                    let y = await c.sendRequest(Hi.InlayHintRequest.type, g, m);
                    return m.isCancellationRequested ? null : c.protocol2CodeConverter.asInlayHints(y, m);
                  } catch (y) {
                    return c.handleFailedRequest(Hi.InlayHintRequest.type, m, y, null);
                  }
                },
                d = c.middleware;
              return d.provideInlayHints ? d.provideInlayHints(s, o, a, l) : l(s, o, a);
            }
          };
        return i.resolveInlayHint = e.resolveProvider === !0 ? (s, o) => {
          let a = this._client,
            c = async (d, h) => {
              try {
                let p = await a.sendRequest(Hi.InlayHintResolveRequest.type, a.code2ProtocolConverter.asInlayHint(d), h);
                if (h.isCancellationRequested) return null;
                let m = a.protocol2CodeConverter.asInlayHint(p, h);
                return h.isCancellationRequested ? null : m;
              } catch (p) {
                return a.handleFailedRequest(Hi.InlayHintResolveRequest.type, h, p, null);
              }
            },
            l = a.middleware;
          return l.resolveInlayHint ? l.resolveInlayHint(s, o, c) : c(s, o);
        } : void 0, [this.registerProvider(t, i), {
          provider: i,
          onDidChangeInlayHints: r
        }];
      }
      registerProvider(e, t) {
        return iv.languages.registerInlayHintsProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  _a.InlayHintsFeature = zf;
});
var ov = I(fn => {
  "use strict";

  var dT = fn && fn.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    fT = fn && fn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    hT = fn && fn.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && dT(t, e, r[i]);
        return fT(t, e), t;
      };
    })();
  Object.defineProperty(fn, "__esModule", {
    value: !0
  });
  fn.WorkspaceFoldersFeature = void 0;
  fn.arrayDiff = Bf;
  var pT = hT(Fe()),
    va = require("vscode"),
    As = ae();
  function Kf(n, e) {
    if (n != null) return n[e];
  }
  function Bf(n, e) {
    return n.filter(t => e.indexOf(t) < 0);
  }
  var Gf = class {
    _client;
    _listeners;
    _initialFolders;
    constructor(e) {
      this._client = e, this._listeners = new Map();
    }
    getState() {
      return {
        kind: "workspace",
        id: this.registrationType.method,
        registrations: this._listeners.size > 0
      };
    }
    get registrationType() {
      return As.DidChangeWorkspaceFoldersNotification.type;
    }
    fillInitializeParams(e) {
      let t = va.workspace.workspaceFolders;
      this.initializeWithFolders(t), t === void 0 ? e.workspaceFolders = null : e.workspaceFolders = t.map(r => this.asProtocol(r));
    }
    initializeWithFolders(e) {
      this._initialFolders = e;
    }
    fillClientCapabilities(e) {
      e.workspace = e.workspace || {}, e.workspace.workspaceFolders = !0;
    }
    initialize(e) {
      let t = this._client;
      t.onRequest(As.WorkspaceFoldersRequest.type, s => {
        let o = () => {
            let c = va.workspace.workspaceFolders;
            return c === void 0 ? null : c.map(d => this.asProtocol(d));
          },
          a = t.middleware.workspace;
        return a && a.workspaceFolders ? a.workspaceFolders(s, o) : o(s);
      });
      let r = Kf(Kf(Kf(e, "workspace"), "workspaceFolders"), "changeNotifications"),
        i;
      typeof r == "string" ? i = r : r === !0 && (i = pT.generateUuid()), i && this.register({
        id: i,
        registerOptions: void 0
      });
    }
    sendInitialEvent(e) {
      let t;
      if (this._initialFolders && e) {
        let r = Bf(this._initialFolders, e),
          i = Bf(e, this._initialFolders);
        (i.length > 0 || r.length > 0) && (t = this.doSendEvent(i, r));
      } else this._initialFolders ? t = this.doSendEvent([], this._initialFolders) : e && (t = this.doSendEvent(e, []));
      t !== void 0 && t.catch(r => {
        this._client.error(`Sending notification ${As.DidChangeWorkspaceFoldersNotification.type.method} failed`, r);
      });
    }
    doSendEvent(e, t) {
      let r = {
        event: {
          added: e.map(i => this.asProtocol(i)),
          removed: t.map(i => this.asProtocol(i))
        }
      };
      return this._client.sendNotification(As.DidChangeWorkspaceFoldersNotification.type, r);
    }
    register(e) {
      let t = e.id,
        r = this._client,
        i = va.workspace.onDidChangeWorkspaceFolders(s => {
          let o = l => this.doSendEvent(l.added, l.removed),
            a = r.middleware.workspace;
          (a && a.didChangeWorkspaceFolders ? a.didChangeWorkspaceFolders(s, o) : o(s)).catch(l => {
            this._client.error(`Sending notification ${As.DidChangeWorkspaceFoldersNotification.type.method} failed`, l);
          });
        });
      this._listeners.set(t, i), this.sendInitialEvent(va.workspace.workspaceFolders);
    }
    unregister(e) {
      let t = this._listeners.get(e);
      t !== void 0 && (this._listeners.delete(e), t.dispose());
    }
    clear() {
      for (let e of this._listeners.values()) e.dispose();
      this._listeners.clear();
    }
    asProtocol(e) {
      return e === void 0 ? null : {
        uri: this._client.code2ProtocolConverter.asUri(e.uri),
        name: e.name
      };
    }
  };
  fn.WorkspaceFoldersFeature = Gf;
});
var uv = I(rt => {
  "use strict";

  var gT = rt && rt.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    mT = rt && rt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    wa = rt && rt.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && gT(t, e, r[i]);
        return mT(t, e), t;
      };
    })();
  Object.defineProperty(rt, "__esModule", {
    value: !0
  });
  rt.WillDeleteFilesFeature = rt.WillRenameFilesFeature = rt.WillCreateFilesFeature = rt.DidDeleteFilesFeature = rt.DidRenameFilesFeature = rt.DidCreateFilesFeature = void 0;
  var tn = wa(require("vscode")),
    yT = wa(Gl()),
    lr = wa(ae()),
    _T = wa(Fe());
  function av(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  function vT(n, e) {
    return n[e];
  }
  function cv(n, e, t) {
    n[e] = t;
  }
  var ks = class n {
      _client;
      _event;
      _registrationType;
      _clientCapability;
      _serverCapability;
      _listener;
      _filters;
      constructor(e, t, r, i, s) {
        this._client = e, this._event = t, this._registrationType = r, this._clientCapability = i, this._serverCapability = s, this._filters = new Map();
      }
      getState() {
        return {
          kind: "workspace",
          id: this._registrationType.method,
          registrations: this._filters.size > 0
        };
      }
      filterSize() {
        return this._filters.size;
      }
      get registrationType() {
        return this._registrationType;
      }
      fillClientCapabilities(e) {
        let t = av(av(e, "workspace"), "fileOperations");
        cv(t, "dynamicRegistration", !0), cv(t, this._clientCapability, !0);
      }
      initialize(e) {
        let t = e.workspace?.fileOperations,
          r = t !== void 0 ? vT(t, this._serverCapability) : void 0;
        if (r?.filters !== void 0) try {
          this.register({
            id: _T.generateUuid(),
            registerOptions: {
              filters: r.filters
            }
          });
        } catch (i) {
          this._client.warn(`Ignoring invalid glob pattern for ${this._serverCapability} registration: ${i}`);
        }
      }
      register(e) {
        this._listener || (this._listener = this._event(this.send, this));
        let t = e.registerOptions.filters.map(r => {
          let i = new yT.Minimatch(r.pattern.glob, n.asMinimatchOptions(r.pattern.options));
          if (!i.makeRe()) throw new Error(`Invalid pattern ${r.pattern.glob}!`);
          return {
            scheme: r.scheme,
            matcher: i,
            kind: r.pattern.matches
          };
        });
        this._filters.set(e.id, t);
      }
      unregister(e) {
        this._filters.delete(e), this._filters.size === 0 && this._listener && (this._listener.dispose(), this._listener = void 0);
      }
      clear() {
        this._filters.clear(), this._listener && (this._listener.dispose(), this._listener = void 0);
      }
      getFileType(e) {
        return n.getFileType(e);
      }
      async filter(e, t) {
        let r = await Promise.all(e.files.map(async s => {
            let o = t(s),
              a = o.fsPath.replace(/\\/g, "/");
            for (let c of this._filters.values()) for (let l of c) if (!(l.scheme !== void 0 && l.scheme !== o.scheme)) {
              if (l.matcher.match(a)) {
                if (l.kind === void 0) return !0;
                let d = await this.getFileType(o);
                if (d === void 0) return this._client.info(`Unable to determine file type for ${o.toString()}. Treating as a match.`), !0;
                if (d === tn.FileType.File && l.kind === lr.FileOperationPatternKind.file || d === tn.FileType.Directory && l.kind === lr.FileOperationPatternKind.folder) return !0;
              } else if (l.kind === lr.FileOperationPatternKind.folder && (await n.getFileType(o)) === tn.FileType.Directory && l.matcher.match(`${a}/`)) return !0;
            }
            return !1;
          })),
          i = e.files.filter((s, o) => r[o]);
        return {
          ...e,
          files: i
        };
      }
      static async getFileType(e) {
        try {
          return (await tn.workspace.fs.stat(e)).type;
        } catch {
          return;
        }
      }
      static asMinimatchOptions(e) {
        let t = {
          dot: !0
        };
        return e?.ignoreCase === !0 && (t.nocase = !0), t;
      }
    },
    ba = class extends ks {
      _notificationType;
      _accessUri;
      _createParams;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s), this._notificationType = r, this._accessUri = o, this._createParams = a;
      }
      async send(e) {
        let t = await this.filter(e, this._accessUri);
        if (t.files.length) {
          let r = async i => this._client.sendNotification(this._notificationType, this._createParams(i));
          return this.doSend(t, r);
        }
      }
    },
    Ca = class extends ba {
      _willListener;
      _fsPathFileTypes = new Map();
      async getFileType(e) {
        let t = e.fsPath;
        if (this._fsPathFileTypes.has(t)) return this._fsPathFileTypes.get(t);
        let r = await ks.getFileType(e);
        return r && this._fsPathFileTypes.set(t, r), r;
      }
      async cacheFileTypes(e, t) {
        await this.filter(e, t);
      }
      clearFileTypeCache() {
        this._fsPathFileTypes.clear();
      }
      unregister(e) {
        super.unregister(e), this.filterSize() === 0 && this._willListener && (this._willListener.dispose(), this._willListener = void 0);
      }
      clear() {
        super.clear(), this._willListener && (this._willListener.dispose(), this._willListener = void 0);
      }
    },
    Vf = class extends ba {
      constructor(e) {
        super(e, tn.workspace.onDidCreateFiles, lr.DidCreateFilesNotification.type, "didCreate", "didCreate", t => t, e.code2ProtocolConverter.asDidCreateFilesParams);
      }
      doSend(e, t) {
        let r = this._client.middleware.workspace;
        return r?.didCreateFiles ? r.didCreateFiles(e, t) : t(e);
      }
    };
  rt.DidCreateFilesFeature = Vf;
  var Xf = class extends Ca {
    constructor(e) {
      super(e, tn.workspace.onDidRenameFiles, lr.DidRenameFilesNotification.type, "didRename", "didRename", t => t.oldUri, e.code2ProtocolConverter.asDidRenameFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = tn.workspace.onWillRenameFiles(this.willRename, this)), super.register(e);
    }
    willRename(e) {
      e.waitUntil(this.cacheFileTypes(e, t => t.oldUri));
    }
    doSend(e, t) {
      this.clearFileTypeCache();
      let r = this._client.middleware.workspace;
      return r?.didRenameFiles ? r.didRenameFiles(e, t) : t(e);
    }
  };
  rt.DidRenameFilesFeature = Xf;
  var Jf = class extends Ca {
    constructor(e) {
      super(e, tn.workspace.onDidDeleteFiles, lr.DidDeleteFilesNotification.type, "didDelete", "didDelete", t => t, e.code2ProtocolConverter.asDidDeleteFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = tn.workspace.onWillDeleteFiles(this.willDelete, this)), super.register(e);
    }
    willDelete(e) {
      e.waitUntil(this.cacheFileTypes(e, t => t));
    }
    doSend(e, t) {
      this.clearFileTypeCache();
      let r = this._client.middleware.workspace;
      return r?.didDeleteFiles ? r.didDeleteFiles(e, t) : t(e);
    }
  };
  rt.DidDeleteFilesFeature = Jf;
  var $s = class extends ks {
      _requestType;
      _accessUri;
      _createParams;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s), this._requestType = r, this._accessUri = o, this._createParams = a;
      }
      async send(e) {
        let t = this.waitUntil(e);
        e.waitUntil(t);
      }
      async waitUntil(e) {
        let t = await this.filter(e, this._accessUri);
        if (t.files.length) {
          let r = i => this._client.sendRequest(this._requestType, this._createParams(i), i.token).then(this._client.protocol2CodeConverter.asWorkspaceEdit);
          return this.doSend(t, r);
        } else return;
      }
    },
    Qf = class extends $s {
      constructor(e) {
        super(e, tn.workspace.onWillCreateFiles, lr.WillCreateFilesRequest.type, "willCreate", "willCreate", t => t, e.code2ProtocolConverter.asWillCreateFilesParams);
      }
      doSend(e, t) {
        let r = this._client.middleware.workspace;
        return r?.willCreateFiles ? r.willCreateFiles(e, t) : t(e);
      }
    };
  rt.WillCreateFilesFeature = Qf;
  var Yf = class extends $s {
    constructor(e) {
      super(e, tn.workspace.onWillRenameFiles, lr.WillRenameFilesRequest.type, "willRename", "willRename", t => t.oldUri, e.code2ProtocolConverter.asWillRenameFilesParams);
    }
    doSend(e, t) {
      let r = this._client.middleware.workspace;
      return r?.willRenameFiles ? r.willRenameFiles(e, t) : t(e);
    }
  };
  rt.WillRenameFilesFeature = Yf;
  var Zf = class extends $s {
    constructor(e) {
      super(e, tn.workspace.onWillDeleteFiles, lr.WillDeleteFilesRequest.type, "willDelete", "willDelete", t => t, e.code2ProtocolConverter.asWillDeleteFilesParams);
    }
    doSend(e, t) {
      let r = this._client.middleware.workspace;
      return r?.willDeleteFiles ? r.willDeleteFiles(e, t) : t(e);
    }
  };
  rt.WillDeleteFilesFeature = Zf;
});
var lv = I(An => {
  "use strict";

  var bT = An && An.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    CT = An && An.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    wT = An && An.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && bT(t, e, r[i]);
        return CT(t, e), t;
      };
    })();
  Object.defineProperty(An, "__esModule", {
    value: !0
  });
  An.InlineCompletionItemFeature = void 0;
  var ST = require("vscode"),
    eh = ae(),
    th = ye(),
    DT = wT(Fe()),
    nh = class extends th.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, eh.InlineCompletionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, th.ensure)((0, th.ensure)(e, "textDocument"), "inlineCompletion");
        t.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.inlineCompletionProvider);
        r && this.register({
          id: DT.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideInlineCompletionItems: (i, s, o, a) => {
              let c = this._client,
                l = this._client.middleware,
                d = (h, p, m, g) => c.sendRequest(eh.InlineCompletionRequest.type, c.code2ProtocolConverter.asInlineCompletionParams(h, p, m), g).then(y => g.isCancellationRequested ? null : c.protocol2CodeConverter.asInlineCompletionResult(y, g), y => c.handleFailedRequest(eh.InlineCompletionRequest.type, g, y, null));
              return l.provideInlineCompletionItems ? l.provideInlineCompletionItems(i, s, o, a, d) : d(i, s, o, a);
            }
          };
        return [ST.languages.registerInlineCompletionItemProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  An.InlineCompletionItemFeature = nh;
});
var hv = I(kn => {
  "use strict";

  var PT = kn && kn.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    RT = kn && kn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    fv = kn && kn.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && PT(t, e, r[i]);
        return RT(t, e), t;
      };
    })();
  Object.defineProperty(kn, "__esModule", {
    value: !0
  });
  kn.TextDocumentContentFeature = void 0;
  var rh = fv(require("vscode")),
    Ui = ae(),
    dv = ye(),
    TT = fv(Fe()),
    ih = class {
      _client;
      _registrations = new Map();
      constructor(e) {
        this._client = e;
      }
      getState() {
        let e = this._registrations.size > 0;
        return {
          kind: "workspace",
          id: Ui.TextDocumentContentRequest.method,
          registrations: e
        };
      }
      get registrationType() {
        return Ui.TextDocumentContentRequest.type;
      }
      getProviders() {
        let e = [];
        for (let t of this._registrations.values()) e.push(...t.providers);
        return e;
      }
      fillClientCapabilities(e) {
        let t = (0, dv.ensure)((0, dv.ensure)(e, "workspace"), "textDocumentContent");
        t.dynamicRegistration = !0;
      }
      initialize(e) {
        let t = this._client;
        if (t.onRequest(Ui.TextDocumentContentRefreshRequest.type, async s => {
          let o = t.protocol2CodeConverter.asUri(s.uri);
          for (let a of this._registrations.values()) for (let c of a.providers) c.scheme === o.scheme && c.onDidChangeEmitter.fire(o);
        }), !e?.workspace?.textDocumentContent) return;
        let r = e.workspace.textDocumentContent,
          i = Ui.StaticRegistrationOptions.hasId(r) ? r.id : TT.generateUuid();
        this.register({
          id: i,
          registerOptions: r
        });
      }
      register(e) {
        let t = [],
          r = [];
        for (let i of e.registerOptions.schemes) {
          let [s, o] = this.registerTextDocumentContentProvider(i);
          t.push(o), r.push(s);
        }
        this._registrations.set(e.id, {
          disposable: rh.Disposable.from(...r),
          providers: t
        });
      }
      registerTextDocumentContentProvider(e) {
        let t = new rh.EventEmitter(),
          r = {
            onDidChange: t.event,
            provideTextDocumentContent: (i, s) => {
              let o = this._client,
                a = (l, d) => {
                  let h = {
                    uri: o.code2ProtocolConverter.asUri(l)
                  };
                  return o.sendRequest(Ui.TextDocumentContentRequest.type, h, d).then(p => d.isCancellationRequested ? null : p.text, p => o.handleFailedRequest(Ui.TextDocumentContentRequest.type, d, p, null));
                },
                c = o.middleware;
              return c.provideTextDocumentContent ? c.provideTextDocumentContent(i, s, a) : a(i, s);
            }
          };
        return [rh.workspace.registerTextDocumentContentProvider(e, r), {
          scheme: e,
          onDidChangeEmitter: t,
          provider: r
        }];
      }
      unregister(e) {
        let t = this._registrations.get(e);
        t !== void 0 && (this._registrations.delete(e), t.disposable.dispose());
      }
      clear() {
        this._registrations.forEach(e => {
          e.disposable.dispose();
        }), this._registrations.clear();
      }
    };
  kn.TextDocumentContentFeature = ih;
});
var pv = I(Da => {
  "use strict";

  Object.defineProperty(Da, "__esModule", {
    value: !0
  });
  Da.FileSystemWatcherFeature = void 0;
  var OT = require("vscode"),
    ri = ae(),
    Sa = ye(),
    sh = class {
      _client;
      _notifyFileEvent;
      _watchers;
      constructor(e, t) {
        this._client = e, this._notifyFileEvent = t, this._watchers = new Map();
      }
      getState() {
        return {
          kind: "workspace",
          id: this.registrationType.method,
          registrations: this._watchers.size > 0
        };
      }
      get registrationType() {
        return ri.DidChangeWatchedFilesNotification.type;
      }
      fillClientCapabilities(e) {
        (0, Sa.ensure)((0, Sa.ensure)(e, "workspace"), "didChangeWatchedFiles").dynamicRegistration = !0, (0, Sa.ensure)((0, Sa.ensure)(e, "workspace"), "didChangeWatchedFiles").relativePatternSupport = !0;
      }
      initialize(e, t) {}
      register(e) {
        if (!Array.isArray(e.registerOptions.watchers)) return;
        let t = [];
        for (let r of e.registerOptions.watchers) {
          let i = this._client.protocol2CodeConverter.asGlobPattern(r.globPattern);
          if (i === void 0) continue;
          let s = !0,
            o = !0,
            a = !0;
          r.kind !== void 0 && r.kind !== null && (s = (r.kind & ri.WatchKind.Create) !== 0, o = (r.kind & ri.WatchKind.Change) !== 0, a = (r.kind & ri.WatchKind.Delete) !== 0);
          let c = OT.workspace.createFileSystemWatcher(i, !s, !o, !a);
          this.hookListeners(c, s, o, a, t), t.push(c);
        }
        this._watchers.set(e.id, t);
      }
      registerRaw(e, t) {
        let r = [];
        for (let i of t) this.hookListeners(i, !0, !0, !0, r);
        this._watchers.set(e, r);
      }
      hookListeners(e, t, r, i, s) {
        t && e.onDidCreate(o => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(o),
          type: ri.FileChangeType.Created
        }), null, s), r && e.onDidChange(o => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(o),
          type: ri.FileChangeType.Changed
        }), null, s), i && e.onDidDelete(o => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(o),
          type: ri.FileChangeType.Deleted
        }), null, s);
      }
      unregister(e) {
        let t = this._watchers.get(e);
        if (t) {
          this._watchers.delete(e);
          for (let r of t) r.dispose();
        }
      }
      clear() {
        this._watchers.forEach(e => {
          for (let t of e) t.dispose();
        }), this._watchers.clear();
      }
    };
  Da.FileSystemWatcherFeature = sh;
});