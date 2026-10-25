var B_ = E(kn => {
  "use strict";

  var YR = kn && kn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    ZR = kn && kn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    K_ = kn && kn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && YR(t, e, r[i]);
        return ZR(t, e), t;
      };
    })();
  Object.defineProperty(kn, "__esModule", {
    value: !0
  });
  kn.LinkedEditingFeature = void 0;
  var eT = K_(require("vscode")),
    xf = K_(ue()),
    qf = ye(),
    Mf = class extends qf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, xf.LinkedEditingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, qf.ensure)((0, qf.ensure)(e, "textDocument"), "linkedEditingRange");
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
                c = (f, p, h) => a.sendRequest(xf.LinkedEditingRangeRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asLinkedEditingRanges(g, h), g => a.handleFailedRequest(xf.LinkedEditingRangeRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideLinkedEditingRange ? u.provideLinkedEditingRange(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return eT.languages.registerLinkedEditingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  kn.LinkedEditingFeature = Mf;
});
var V_ = E(da => {
  "use strict";

  Object.defineProperty(da, "__esModule", {
    value: !0
  });
  da.TypeHierarchyFeature = void 0;
  var tT = require("vscode"),
    ti = ue(),
    If = ye(),
    Nf = class {
      client;
      middleware;
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareTypeHierarchy(e, t, r) {
        let i = this.client,
          s = this.middleware,
          o = (a, c, u) => {
            let f = i.code2ProtocolConverter.asTextDocumentPositionParams(a, c);
            return i.sendRequest(ti.TypeHierarchyPrepareRequest.type, f, u).then(p => u.isCancellationRequested ? null : i.protocol2CodeConverter.asTypeHierarchyItems(p, u), p => i.handleFailedRequest(ti.TypeHierarchyPrepareRequest.type, u, p, null));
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
            return r.sendRequest(ti.TypeHierarchySupertypesRequest.type, c, a).then(u => a.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(u, a), u => r.handleFailedRequest(ti.TypeHierarchySupertypesRequest.type, a, u, null));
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
            return r.sendRequest(ti.TypeHierarchySubtypesRequest.type, c, a).then(u => a.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(u, a), u => r.handleFailedRequest(ti.TypeHierarchySubtypesRequest.type, a, u, null));
          };
        return i.provideTypeHierarchySubtypes ? i.provideTypeHierarchySubtypes(e, t, s) : s(e, t);
      }
    },
    jf = class extends If.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ti.TypeHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, If.ensure)((0, If.ensure)(e, "textDocument"), "typeHierarchy");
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
          r = new Nf(t);
        return [tT.languages.registerTypeHierarchyProvider(t.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  da.TypeHierarchyFeature = jf;
});
var X_ = E(ha => {
  "use strict";

  Object.defineProperty(ha, "__esModule", {
    value: !0
  });
  ha.InlineValueFeature = void 0;
  var G_ = require("vscode"),
    fa = ue(),
    Ns = ye(),
    Ff = class extends Ns.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, fa.InlineValueRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Ns.ensure)((0, Ns.ensure)(e, "textDocument"), "inlineValue").dynamicRegistration = !0, (0, Ns.ensure)((0, Ns.ensure)(e, "workspace"), "inlineValue").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(fa.InlineValueRefreshRequest.type, async () => {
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
          r = new G_.EventEmitter(),
          i = {
            onDidChangeInlineValues: r.event,
            provideInlineValues: (s, o, a, c) => {
              let u = this._client,
                f = (h, g, y, _) => {
                  let D = {
                    textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h),
                    range: u.code2ProtocolConverter.asRange(g),
                    context: u.code2ProtocolConverter.asInlineValueContext(y)
                  };
                  return u.sendRequest(fa.InlineValueRequest.type, D, _).then(S => _.isCancellationRequested ? null : u.protocol2CodeConverter.asInlineValues(S, _), S => u.handleFailedRequest(fa.InlineValueRequest.type, _, S, null));
                },
                p = u.middleware;
              return p.provideInlineValues ? p.provideInlineValues(s, o, a, c, f) : f(s, o, a, c);
            }
          };
        return [this.registerProvider(t, i), {
          provider: i,
          onDidChangeInlineValues: r
        }];
      }
      registerProvider(e, t) {
        return G_.languages.registerInlineValuesProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ha.InlineValueFeature = Ff;
});
var Q_ = E(pa => {
  "use strict";

  Object.defineProperty(pa, "__esModule", {
    value: !0
  });
  pa.InlayHintsFeature = void 0;
  var J_ = require("vscode"),
    $i = ue(),
    js = ye(),
    Lf = class extends js.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, $i.InlayHintRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, js.ensure)((0, js.ensure)(e, "textDocument"), "inlayHint");
        t.dynamicRegistration = !0, t.resolveSupport = {
          properties: ["tooltip", "textEdits", "label.tooltip", "label.location", "label.command"]
        }, (0, js.ensure)((0, js.ensure)(e, "workspace"), "inlayHint").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest($i.InlayHintRefreshRequest.type, async () => {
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
          r = new J_.EventEmitter(),
          i = {
            onDidChangeInlayHints: r.event,
            provideInlayHints: (s, o, a) => {
              let c = this._client,
                u = async (p, h, g) => {
                  let y = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(p),
                    range: c.code2ProtocolConverter.asRange(h)
                  };
                  try {
                    let _ = await c.sendRequest($i.InlayHintRequest.type, y, g);
                    return g.isCancellationRequested ? null : c.protocol2CodeConverter.asInlayHints(_, g);
                  } catch (_) {
                    return c.handleFailedRequest($i.InlayHintRequest.type, g, _, null);
                  }
                },
                f = c.middleware;
              return f.provideInlayHints ? f.provideInlayHints(s, o, a, u) : u(s, o, a);
            }
          };
        return i.resolveInlayHint = e.resolveProvider === !0 ? (s, o) => {
          let a = this._client,
            c = async (f, p) => {
              try {
                let h = await a.sendRequest($i.InlayHintResolveRequest.type, a.code2ProtocolConverter.asInlayHint(f), p);
                if (p.isCancellationRequested) return null;
                let g = a.protocol2CodeConverter.asInlayHint(h, p);
                return p.isCancellationRequested ? null : g;
              } catch (h) {
                return a.handleFailedRequest($i.InlayHintResolveRequest.type, p, h, null);
              }
            },
            u = a.middleware;
          return u.resolveInlayHint ? u.resolveInlayHint(s, o, c) : c(s, o);
        } : void 0, [this.registerProvider(t, i), {
          provider: i,
          onDidChangeInlayHints: r
        }];
      }
      registerProvider(e, t) {
        return J_.languages.registerInlayHintsProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  pa.InlayHintsFeature = Lf;
});
var Y_ = E(mn => {
  "use strict";

  var nT = mn && mn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    rT = mn && mn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    iT = mn && mn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && nT(t, e, r[i]);
        return rT(t, e), t;
      };
    })();
  Object.defineProperty(mn, "__esModule", {
    value: !0
  });
  mn.WorkspaceFoldersFeature = void 0;
  mn.arrayDiff = kf;
  var sT = iT(Ae()),
    ga = require("vscode"),
    Fs = ue();
  function Af(n, e) {
    if (n != null) return n[e];
  }
  function kf(n, e) {
    return n.filter(t => e.indexOf(t) < 0);
  }
  var $f = class {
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
      return Fs.DidChangeWorkspaceFoldersNotification.type;
    }
    fillInitializeParams(e) {
      let t = ga.workspace.workspaceFolders;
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
      t.onRequest(Fs.WorkspaceFoldersRequest.type, s => {
        let o = () => {
            let c = ga.workspace.workspaceFolders;
            return c === void 0 ? null : c.map(f => this.asProtocol(f));
          },
          a = t.middleware.workspace;
        return a && a.workspaceFolders ? a.workspaceFolders(s, o) : o(s);
      });
      let r = Af(Af(Af(e, "workspace"), "workspaceFolders"), "changeNotifications"),
        i;
      typeof r == "string" ? i = r : r === !0 && (i = sT.generateUuid()), i && this.register({
        id: i,
        registerOptions: void 0
      });
    }
    sendInitialEvent(e) {
      let t;
      if (this._initialFolders && e) {
        let r = kf(this._initialFolders, e),
          i = kf(e, this._initialFolders);
        (i.length > 0 || r.length > 0) && (t = this.doSendEvent(i, r));
      } else this._initialFolders ? t = this.doSendEvent([], this._initialFolders) : e && (t = this.doSendEvent(e, []));
      t !== void 0 && t.catch(r => {
        this._client.error(`Sending notification ${Fs.DidChangeWorkspaceFoldersNotification.type.method} failed`, r);
      });
    }
    doSendEvent(e, t) {
      let r = {
        event: {
          added: e.map(i => this.asProtocol(i)),
          removed: t.map(i => this.asProtocol(i))
        }
      };
      return this._client.sendNotification(Fs.DidChangeWorkspaceFoldersNotification.type, r);
    }
    register(e) {
      let t = e.id,
        r = this._client,
        i = ga.workspace.onDidChangeWorkspaceFolders(s => {
          let o = u => this.doSendEvent(u.added, u.removed),
            a = r.middleware.workspace;
          (a && a.didChangeWorkspaceFolders ? a.didChangeWorkspaceFolders(s, o) : o(s)).catch(u => {
            this._client.error(`Sending notification ${Fs.DidChangeWorkspaceFoldersNotification.type.method} failed`, u);
          });
        });
      this._listeners.set(t, i), this.sendInitialEvent(ga.workspace.workspaceFolders);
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
  mn.WorkspaceFoldersFeature = $f;
});
var tv = E(ot => {
  "use strict";

  var oT = ot && ot.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    aT = ot && ot.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    _a = ot && ot.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && oT(t, e, r[i]);
        return aT(t, e), t;
      };
    })();
  Object.defineProperty(ot, "__esModule", {
    value: !0
  });
  ot.WillDeleteFilesFeature = ot.WillRenameFilesFeature = ot.WillCreateFilesFeature = ot.DidDeleteFilesFeature = ot.DidRenameFilesFeature = ot.DidCreateFilesFeature = void 0;
  var on = _a(require("vscode")),
    cT = _a($l()),
    dr = _a(ue()),
    uT = _a(Ae());
  function Z_(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  function lT(n, e) {
    return n[e];
  }
  function ev(n, e, t) {
    n[e] = t;
  }
  var Ls = class n {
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
        let t = Z_(Z_(e, "workspace"), "fileOperations");
        ev(t, "dynamicRegistration", !0), ev(t, this._clientCapability, !0);
      }
      initialize(e) {
        let t = e.workspace?.fileOperations,
          r = t !== void 0 ? lT(t, this._serverCapability) : void 0;
        if (r?.filters !== void 0) try {
          this.register({
            id: uT.generateUuid(),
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
          let i = new cT.Minimatch(r.pattern.glob, n.asMinimatchOptions(r.pattern.options));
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
            for (let c of this._filters.values()) for (let u of c) if (!(u.scheme !== void 0 && u.scheme !== o.scheme)) {
              if (u.matcher.match(a)) {
                if (u.kind === void 0) return !0;
                let f = await this.getFileType(o);
                if (f === void 0) return this._client.info(`Unable to determine file type for ${o.toString()}. Treating as a match.`), !0;
                if (f === on.FileType.File && u.kind === dr.FileOperationPatternKind.file || f === on.FileType.Directory && u.kind === dr.FileOperationPatternKind.folder) return !0;
              } else if (u.kind === dr.FileOperationPatternKind.folder && (await n.getFileType(o)) === on.FileType.Directory && u.matcher.match(`${a}/`)) return !0;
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
          return (await on.workspace.fs.stat(e)).type;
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
    ma = class extends Ls {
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
    ya = class extends ma {
      _willListener;
      _fsPathFileTypes = new Map();
      async getFileType(e) {
        let t = e.fsPath;
        if (this._fsPathFileTypes.has(t)) return this._fsPathFileTypes.get(t);
        let r = await Ls.getFileType(e);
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
    Hf = class extends ma {
      constructor(e) {
        super(e, on.workspace.onDidCreateFiles, dr.DidCreateFilesNotification.type, "didCreate", "didCreate", t => t, e.code2ProtocolConverter.asDidCreateFilesParams);
      }
      doSend(e, t) {
        let r = this._client.middleware.workspace;
        return r?.didCreateFiles ? r.didCreateFiles(e, t) : t(e);
      }
    };
  ot.DidCreateFilesFeature = Hf;
  var Uf = class extends ya {
    constructor(e) {
      super(e, on.workspace.onDidRenameFiles, dr.DidRenameFilesNotification.type, "didRename", "didRename", t => t.oldUri, e.code2ProtocolConverter.asDidRenameFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = on.workspace.onWillRenameFiles(this.willRename, this)), super.register(e);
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
  ot.DidRenameFilesFeature = Uf;
  var Wf = class extends ya {
    constructor(e) {
      super(e, on.workspace.onDidDeleteFiles, dr.DidDeleteFilesNotification.type, "didDelete", "didDelete", t => t, e.code2ProtocolConverter.asDidDeleteFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = on.workspace.onWillDeleteFiles(this.willDelete, this)), super.register(e);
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
  ot.DidDeleteFilesFeature = Wf;
  var As = class extends Ls {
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
    zf = class extends As {
      constructor(e) {
        super(e, on.workspace.onWillCreateFiles, dr.WillCreateFilesRequest.type, "willCreate", "willCreate", t => t, e.code2ProtocolConverter.asWillCreateFilesParams);
      }
      doSend(e, t) {
        let r = this._client.middleware.workspace;
        return r?.willCreateFiles ? r.willCreateFiles(e, t) : t(e);
      }
    };
  ot.WillCreateFilesFeature = zf;
  var Kf = class extends As {
    constructor(e) {
      super(e, on.workspace.onWillRenameFiles, dr.WillRenameFilesRequest.type, "willRename", "willRename", t => t.oldUri, e.code2ProtocolConverter.asWillRenameFilesParams);
    }
    doSend(e, t) {
      let r = this._client.middleware.workspace;
      return r?.willRenameFiles ? r.willRenameFiles(e, t) : t(e);
    }
  };
  ot.WillRenameFilesFeature = Kf;
  var Bf = class extends As {
    constructor(e) {
      super(e, on.workspace.onWillDeleteFiles, dr.WillDeleteFilesRequest.type, "willDelete", "willDelete", t => t, e.code2ProtocolConverter.asWillDeleteFilesParams);
    }
    doSend(e, t) {
      let r = this._client.middleware.workspace;
      return r?.willDeleteFiles ? r.willDeleteFiles(e, t) : t(e);
    }
  };
  ot.WillDeleteFilesFeature = Bf;
});
var nv = E($n => {
  "use strict";

  var dT = $n && $n.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    fT = $n && $n.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    hT = $n && $n.__importStar || (function () {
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
  Object.defineProperty($n, "__esModule", {
    value: !0
  });
  $n.InlineCompletionItemFeature = void 0;
  var pT = require("vscode"),
    Vf = ue(),
    Gf = ye(),
    gT = hT(Ae()),
    Xf = class extends Gf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Vf.InlineCompletionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Gf.ensure)((0, Gf.ensure)(e, "textDocument"), "inlineCompletion");
        t.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.inlineCompletionProvider);
        r && this.register({
          id: gT.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideInlineCompletionItems: (i, s, o, a) => {
              let c = this._client,
                u = this._client.middleware,
                f = (p, h, g, y) => c.sendRequest(Vf.InlineCompletionRequest.type, c.code2ProtocolConverter.asInlineCompletionParams(p, h, g), y).then(_ => y.isCancellationRequested ? null : c.protocol2CodeConverter.asInlineCompletionResult(_, y), _ => c.handleFailedRequest(Vf.InlineCompletionRequest.type, y, _, null));
              return u.provideInlineCompletionItems ? u.provideInlineCompletionItems(i, s, o, a, f) : f(i, s, o, a);
            }
          };
        return [pT.languages.registerInlineCompletionItemProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  $n.InlineCompletionItemFeature = Xf;
});
var sv = E(Hn => {
  "use strict";

  var mT = Hn && Hn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    yT = Hn && Hn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    iv = Hn && Hn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && mT(t, e, r[i]);
        return yT(t, e), t;
      };
    })();
  Object.defineProperty(Hn, "__esModule", {
    value: !0
  });
  Hn.TextDocumentContentFeature = void 0;
  var Jf = iv(require("vscode")),
    Hi = ue(),
    rv = ye(),
    _T = iv(Ae()),
    Qf = class {
      _client;
      _registrations = new Map();
      constructor(e) {
        this._client = e;
      }
      getState() {
        let e = this._registrations.size > 0;
        return {
          kind: "workspace",
          id: Hi.TextDocumentContentRequest.method,
          registrations: e
        };
      }
      get registrationType() {
        return Hi.TextDocumentContentRequest.type;
      }
      getProviders() {
        let e = [];
        for (let t of this._registrations.values()) e.push(...t.providers);
        return e;
      }
      fillClientCapabilities(e) {
        let t = (0, rv.ensure)((0, rv.ensure)(e, "workspace"), "textDocumentContent");
        t.dynamicRegistration = !0;
      }
      initialize(e) {
        let t = this._client;
        if (t.onRequest(Hi.TextDocumentContentRefreshRequest.type, async s => {
          let o = t.protocol2CodeConverter.asUri(s.uri);
          for (let a of this._registrations.values()) for (let c of a.providers) c.scheme === o.scheme && c.onDidChangeEmitter.fire(o);
        }), !e?.workspace?.textDocumentContent) return;
        let r = e.workspace.textDocumentContent,
          i = Hi.StaticRegistrationOptions.hasId(r) ? r.id : _T.generateUuid();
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
          disposable: Jf.Disposable.from(...r),
          providers: t
        });
      }
      registerTextDocumentContentProvider(e) {
        let t = new Jf.EventEmitter(),
          r = {
            onDidChange: t.event,
            provideTextDocumentContent: (i, s) => {
              let o = this._client,
                a = (u, f) => {
                  let p = {
                    uri: o.code2ProtocolConverter.asUri(u)
                  };
                  return o.sendRequest(Hi.TextDocumentContentRequest.type, p, f).then(h => f.isCancellationRequested ? null : h.text, h => o.handleFailedRequest(Hi.TextDocumentContentRequest.type, f, h, null));
                },
                c = o.middleware;
              return c.provideTextDocumentContent ? c.provideTextDocumentContent(i, s, a) : a(i, s);
            }
          };
        return [Jf.workspace.registerTextDocumentContentProvider(e, r), {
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
  Hn.TextDocumentContentFeature = Qf;
});
var ov = E(ba => {
  "use strict";

  Object.defineProperty(ba, "__esModule", {
    value: !0
  });
  ba.FileSystemWatcherFeature = void 0;
  var vT = require("vscode"),
    ni = ue(),
    va = ye(),
    Yf = class {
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
        return ni.DidChangeWatchedFilesNotification.type;
      }
      fillClientCapabilities(e) {
        (0, va.ensure)((0, va.ensure)(e, "workspace"), "didChangeWatchedFiles").dynamicRegistration = !0, (0, va.ensure)((0, va.ensure)(e, "workspace"), "didChangeWatchedFiles").relativePatternSupport = !0;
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
          r.kind !== void 0 && r.kind !== null && (s = (r.kind & ni.WatchKind.Create) !== 0, o = (r.kind & ni.WatchKind.Change) !== 0, a = (r.kind & ni.WatchKind.Delete) !== 0);
          let c = vT.workspace.createFileSystemWatcher(i, !s, !o, !a);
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
          type: ni.FileChangeType.Created
        }), null, s), r && e.onDidChange(o => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(o),
          type: ni.FileChangeType.Changed
        }), null, s), i && e.onDidDelete(o => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(o),
          type: ni.FileChangeType.Deleted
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
  ba.FileSystemWatcherFeature = Yf;
});