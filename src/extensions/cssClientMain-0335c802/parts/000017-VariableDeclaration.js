var Jy = T(An => {
  "use strict";

  var BR = An && An.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    VR = An && An.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Xy = An && An.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && BR(t, e, r[i]);
        return VR(t, e), t;
      };
    })();
  Object.defineProperty(An, "__esModule", {
    value: !0
  });
  An.LinkedEditingFeature = void 0;
  var GR = Xy(require("vscode")),
    jf = Xy(oe()),
    Ff = me(),
    Lf = class extends Ff.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, jf.LinkedEditingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ff.ensure)((0, Ff.ensure)(e, "textDocument"), "linkedEditingRange");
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
                u = (f, h, p) => a.sendRequest(jf.LinkedEditingRangeRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, h), p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asLinkedEditingRanges(g, p), g => a.handleFailedRequest(jf.LinkedEditingRangeRequest.type, p, g, null)),
                l = a.middleware;
              return l.provideLinkedEditingRange ? l.provideLinkedEditingRange(i, s, o, u) : u(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return GR.languages.registerLinkedEditingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  An.LinkedEditingFeature = Lf;
});
var Qy = T(ha => {
  "use strict";

  Object.defineProperty(ha, "__esModule", {
    value: !0
  });
  ha.TypeHierarchyFeature = void 0;
  var XR = require("vscode"),
    ni = oe(),
    Af = me(),
    kf = class {
      client;
      middleware;
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareTypeHierarchy(e, t, r) {
        let i = this.client,
          s = this.middleware,
          o = (a, u, l) => {
            let f = i.code2ProtocolConverter.asTextDocumentPositionParams(a, u);
            return i.sendRequest(ni.TypeHierarchyPrepareRequest.type, f, l).then(h => l.isCancellationRequested ? null : i.protocol2CodeConverter.asTypeHierarchyItems(h, l), h => i.handleFailedRequest(ni.TypeHierarchyPrepareRequest.type, l, h, null));
          };
        return s.prepareTypeHierarchy ? s.prepareTypeHierarchy(e, t, r, o) : o(e, t, r);
      }
      provideTypeHierarchySupertypes(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let u = {
              item: r.code2ProtocolConverter.asTypeHierarchyItem(o)
            };
            return r.sendRequest(ni.TypeHierarchySupertypesRequest.type, u, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(l, a), l => r.handleFailedRequest(ni.TypeHierarchySupertypesRequest.type, a, l, null));
          };
        return i.provideTypeHierarchySupertypes ? i.provideTypeHierarchySupertypes(e, t, s) : s(e, t);
      }
      provideTypeHierarchySubtypes(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let u = {
              item: r.code2ProtocolConverter.asTypeHierarchyItem(o)
            };
            return r.sendRequest(ni.TypeHierarchySubtypesRequest.type, u, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(l, a), l => r.handleFailedRequest(ni.TypeHierarchySubtypesRequest.type, a, l, null));
          };
        return i.provideTypeHierarchySubtypes ? i.provideTypeHierarchySubtypes(e, t, s) : s(e, t);
      }
    },
    $f = class extends Af.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ni.TypeHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Af.ensure)((0, Af.ensure)(e, "textDocument"), "typeHierarchy");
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
          r = new kf(t);
        return [XR.languages.registerTypeHierarchyProvider(t.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  ha.TypeHierarchyFeature = $f;
});
var Zy = T(ga => {
  "use strict";

  Object.defineProperty(ga, "__esModule", {
    value: !0
  });
  ga.InlineValueFeature = void 0;
  var Yy = require("vscode"),
    pa = oe(),
    js = me(),
    Hf = class extends js.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, pa.InlineValueRequest.type);
      }
      fillClientCapabilities(e) {
        (0, js.ensure)((0, js.ensure)(e, "textDocument"), "inlineValue").dynamicRegistration = !0, (0, js.ensure)((0, js.ensure)(e, "workspace"), "inlineValue").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(pa.InlineValueRefreshRequest.type, async () => {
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
          r = new Yy.EventEmitter(),
          i = {
            onDidChangeInlineValues: r.event,
            provideInlineValues: (s, o, a, u) => {
              let l = this._client,
                f = (p, g, _, y) => {
                  let D = {
                    textDocument: l.code2ProtocolConverter.asTextDocumentIdentifier(p),
                    range: l.code2ProtocolConverter.asRange(g),
                    context: l.code2ProtocolConverter.asInlineValueContext(_)
                  };
                  return l.sendRequest(pa.InlineValueRequest.type, D, y).then(E => y.isCancellationRequested ? null : l.protocol2CodeConverter.asInlineValues(E, y), E => l.handleFailedRequest(pa.InlineValueRequest.type, y, E, null));
                },
                h = l.middleware;
              return h.provideInlineValues ? h.provideInlineValues(s, o, a, u, f) : f(s, o, a, u);
            }
          };
        return [this.registerProvider(t, i), {
          provider: i,
          onDidChangeInlineValues: r
        }];
      }
      registerProvider(e, t) {
        return Yy.languages.registerInlineValuesProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ga.InlineValueFeature = Hf;
});
var tv = T(ma => {
  "use strict";

  Object.defineProperty(ma, "__esModule", {
    value: !0
  });
  ma.InlayHintsFeature = void 0;
  var ev = require("vscode"),
    Hi = oe(),
    Fs = me(),
    Uf = class extends Fs.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Hi.InlayHintRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Fs.ensure)((0, Fs.ensure)(e, "textDocument"), "inlayHint");
        t.dynamicRegistration = !0, t.resolveSupport = {
          properties: ["tooltip", "textEdits", "label.tooltip", "label.location", "label.command"]
        }, (0, Fs.ensure)((0, Fs.ensure)(e, "workspace"), "inlayHint").refreshSupport = !0;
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
          r = new ev.EventEmitter(),
          i = {
            onDidChangeInlayHints: r.event,
            provideInlayHints: (s, o, a) => {
              let u = this._client,
                l = async (h, p, g) => {
                  let _ = {
                    textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h),
                    range: u.code2ProtocolConverter.asRange(p)
                  };
                  try {
                    let y = await u.sendRequest(Hi.InlayHintRequest.type, _, g);
                    return g.isCancellationRequested ? null : u.protocol2CodeConverter.asInlayHints(y, g);
                  } catch (y) {
                    return u.handleFailedRequest(Hi.InlayHintRequest.type, g, y, null);
                  }
                },
                f = u.middleware;
              return f.provideInlayHints ? f.provideInlayHints(s, o, a, l) : l(s, o, a);
            }
          };
        return i.resolveInlayHint = e.resolveProvider === !0 ? (s, o) => {
          let a = this._client,
            u = async (f, h) => {
              try {
                let p = await a.sendRequest(Hi.InlayHintResolveRequest.type, a.code2ProtocolConverter.asInlayHint(f), h);
                if (h.isCancellationRequested) return null;
                let g = a.protocol2CodeConverter.asInlayHint(p, h);
                return h.isCancellationRequested ? null : g;
              } catch (p) {
                return a.handleFailedRequest(Hi.InlayHintResolveRequest.type, h, p, null);
              }
            },
            l = a.middleware;
          return l.resolveInlayHint ? l.resolveInlayHint(s, o, u) : u(s, o);
        } : void 0, [this.registerProvider(t, i), {
          provider: i,
          onDidChangeInlayHints: r
        }];
      }
      registerProvider(e, t) {
        return ev.languages.registerInlayHintsProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ma.InlayHintsFeature = Uf;
});
var nv = T(pn => {
  "use strict";

  var JR = pn && pn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    QR = pn && pn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    YR = pn && pn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && JR(t, e, r[i]);
        return QR(t, e), t;
      };
    })();
  Object.defineProperty(pn, "__esModule", {
    value: !0
  });
  pn.WorkspaceFoldersFeature = void 0;
  pn.arrayDiff = zf;
  var ZR = YR(Le()),
    _a = require("vscode"),
    Ls = oe();
  function Wf(n, e) {
    if (n != null) return n[e];
  }
  function zf(n, e) {
    return n.filter(t => e.indexOf(t) < 0);
  }
  var Kf = class {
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
      return Ls.DidChangeWorkspaceFoldersNotification.type;
    }
    fillInitializeParams(e) {
      let t = _a.workspace.workspaceFolders;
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
      t.onRequest(Ls.WorkspaceFoldersRequest.type, s => {
        let o = () => {
            let u = _a.workspace.workspaceFolders;
            return u === void 0 ? null : u.map(f => this.asProtocol(f));
          },
          a = t.middleware.workspace;
        return a && a.workspaceFolders ? a.workspaceFolders(s, o) : o(s);
      });
      let r = Wf(Wf(Wf(e, "workspace"), "workspaceFolders"), "changeNotifications"),
        i;
      typeof r == "string" ? i = r : r === !0 && (i = ZR.generateUuid()), i && this.register({
        id: i,
        registerOptions: void 0
      });
    }
    sendInitialEvent(e) {
      let t;
      if (this._initialFolders && e) {
        let r = zf(this._initialFolders, e),
          i = zf(e, this._initialFolders);
        (i.length > 0 || r.length > 0) && (t = this.doSendEvent(i, r));
      } else this._initialFolders ? t = this.doSendEvent([], this._initialFolders) : e && (t = this.doSendEvent(e, []));
      t !== void 0 && t.catch(r => {
        this._client.error(`Sending notification ${Ls.DidChangeWorkspaceFoldersNotification.type.method} failed`, r);
      });
    }
    doSendEvent(e, t) {
      let r = {
        event: {
          added: e.map(i => this.asProtocol(i)),
          removed: t.map(i => this.asProtocol(i))
        }
      };
      return this._client.sendNotification(Ls.DidChangeWorkspaceFoldersNotification.type, r);
    }
    register(e) {
      let t = e.id,
        r = this._client,
        i = _a.workspace.onDidChangeWorkspaceFolders(s => {
          let o = l => this.doSendEvent(l.added, l.removed),
            a = r.middleware.workspace;
          (a && a.didChangeWorkspaceFolders ? a.didChangeWorkspaceFolders(s, o) : o(s)).catch(l => {
            this._client.error(`Sending notification ${Ls.DidChangeWorkspaceFoldersNotification.type.method} failed`, l);
          });
        });
      this._listeners.set(t, i), this.sendInitialEvent(_a.workspace.workspaceFolders);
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
  pn.WorkspaceFoldersFeature = Kf;
});
var sv = T(it => {
  "use strict";

  var eT = it && it.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    tT = it && it.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ba = it && it.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && eT(t, e, r[i]);
        return tT(t, e), t;
      };
    })();
  Object.defineProperty(it, "__esModule", {
    value: !0
  });
  it.WillDeleteFilesFeature = it.WillRenameFilesFeature = it.WillCreateFilesFeature = it.DidDeleteFilesFeature = it.DidRenameFilesFeature = it.DidCreateFilesFeature = void 0;
  var rn = ba(require("vscode")),
    nT = ba(md()),
    lr = ba(oe()),
    rT = ba(Le());
  function rv(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  function iT(n, e) {
    return n[e];
  }
  function iv(n, e, t) {
    n[e] = t;
  }
  var As = class n {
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
        let t = rv(rv(e, "workspace"), "fileOperations");
        iv(t, "dynamicRegistration", !0), iv(t, this._clientCapability, !0);
      }
      initialize(e) {
        let t = e.workspace?.fileOperations,
          r = t !== void 0 ? iT(t, this._serverCapability) : void 0;
        if (r?.filters !== void 0) try {
          this.register({
            id: rT.generateUuid(),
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
          let i = new nT.Minimatch(r.pattern.glob, n.asMinimatchOptions(r.pattern.options));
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
            for (let u of this._filters.values()) for (let l of u) if (!(l.scheme !== void 0 && l.scheme !== o.scheme)) {
              if (l.matcher.match(a)) {
                if (l.kind === void 0) return !0;
                let f = await this.getFileType(o);
                if (f === void 0) return this._client.info(`Unable to determine file type for ${o.toString()}. Treating as a match.`), !0;
                if (f === rn.FileType.File && l.kind === lr.FileOperationPatternKind.file || f === rn.FileType.Directory && l.kind === lr.FileOperationPatternKind.folder) return !0;
              } else if (l.kind === lr.FileOperationPatternKind.folder && (await n.getFileType(o)) === rn.FileType.Directory && l.matcher.match(`${a}/`)) return !0;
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
          return (await rn.workspace.fs.stat(e)).type;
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
    ya = class extends As {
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
    va = class extends ya {
      _willListener;
      _fsPathFileTypes = new Map();
      async getFileType(e) {
        let t = e.fsPath;
        if (this._fsPathFileTypes.has(t)) return this._fsPathFileTypes.get(t);
        let r = await As.getFileType(e);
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
    Bf = class extends ya {
      constructor(e) {
        super(e, rn.workspace.onDidCreateFiles, lr.DidCreateFilesNotification.type, "didCreate", "didCreate", t => t, e.code2ProtocolConverter.asDidCreateFilesParams);
      }
      doSend(e, t) {
        let r = this._client.middleware.workspace;
        return r?.didCreateFiles ? r.didCreateFiles(e, t) : t(e);
      }
    };
  it.DidCreateFilesFeature = Bf;
  var Vf = class extends va {
    constructor(e) {
      super(e, rn.workspace.onDidRenameFiles, lr.DidRenameFilesNotification.type, "didRename", "didRename", t => t.oldUri, e.code2ProtocolConverter.asDidRenameFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = rn.workspace.onWillRenameFiles(this.willRename, this)), super.register(e);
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
  it.DidRenameFilesFeature = Vf;
  var Gf = class extends va {
    constructor(e) {
      super(e, rn.workspace.onDidDeleteFiles, lr.DidDeleteFilesNotification.type, "didDelete", "didDelete", t => t, e.code2ProtocolConverter.asDidDeleteFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = rn.workspace.onWillDeleteFiles(this.willDelete, this)), super.register(e);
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
  it.DidDeleteFilesFeature = Gf;
  var ks = class extends As {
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
    Xf = class extends ks {
      constructor(e) {
        super(e, rn.workspace.onWillCreateFiles, lr.WillCreateFilesRequest.type, "willCreate", "willCreate", t => t, e.code2ProtocolConverter.asWillCreateFilesParams);
      }
      doSend(e, t) {
        let r = this._client.middleware.workspace;
        return r?.willCreateFiles ? r.willCreateFiles(e, t) : t(e);
      }
    };
  it.WillCreateFilesFeature = Xf;
  var Jf = class extends ks {
    constructor(e) {
      super(e, rn.workspace.onWillRenameFiles, lr.WillRenameFilesRequest.type, "willRename", "willRename", t => t.oldUri, e.code2ProtocolConverter.asWillRenameFilesParams);
    }
    doSend(e, t) {
      let r = this._client.middleware.workspace;
      return r?.willRenameFiles ? r.willRenameFiles(e, t) : t(e);
    }
  };
  it.WillRenameFilesFeature = Jf;
  var Qf = class extends ks {
    constructor(e) {
      super(e, rn.workspace.onWillDeleteFiles, lr.WillDeleteFilesRequest.type, "willDelete", "willDelete", t => t, e.code2ProtocolConverter.asWillDeleteFilesParams);
    }
    doSend(e, t) {
      let r = this._client.middleware.workspace;
      return r?.willDeleteFiles ? r.willDeleteFiles(e, t) : t(e);
    }
  };
  it.WillDeleteFilesFeature = Qf;
});
var ov = T(kn => {
  "use strict";

  var sT = kn && kn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    oT = kn && kn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    aT = kn && kn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && sT(t, e, r[i]);
        return oT(t, e), t;
      };
    })();
  Object.defineProperty(kn, "__esModule", {
    value: !0
  });
  kn.InlineCompletionItemFeature = void 0;
  var cT = require("vscode"),
    Yf = oe(),
    Zf = me(),
    uT = aT(Le()),
    eh = class extends Zf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Yf.InlineCompletionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Zf.ensure)((0, Zf.ensure)(e, "textDocument"), "inlineCompletion");
        t.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.inlineCompletionProvider);
        r && this.register({
          id: uT.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideInlineCompletionItems: (i, s, o, a) => {
              let u = this._client,
                l = this._client.middleware,
                f = (h, p, g, _) => u.sendRequest(Yf.InlineCompletionRequest.type, u.code2ProtocolConverter.asInlineCompletionParams(h, p, g), _).then(y => _.isCancellationRequested ? null : u.protocol2CodeConverter.asInlineCompletionResult(y, _), y => u.handleFailedRequest(Yf.InlineCompletionRequest.type, _, y, null));
              return l.provideInlineCompletionItems ? l.provideInlineCompletionItems(i, s, o, a, f) : f(i, s, o, a);
            }
          };
        return [cT.languages.registerInlineCompletionItemProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  kn.InlineCompletionItemFeature = eh;
});
var uv = T($n => {
  "use strict";

  var lT = $n && $n.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    dT = $n && $n.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    cv = $n && $n.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && lT(t, e, r[i]);
        return dT(t, e), t;
      };
    })();
  Object.defineProperty($n, "__esModule", {
    value: !0
  });
  $n.TextDocumentContentFeature = void 0;
  var th = cv(require("vscode")),
    Ui = oe(),
    av = me(),
    fT = cv(Le()),
    nh = class {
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
        let t = (0, av.ensure)((0, av.ensure)(e, "workspace"), "textDocumentContent");
        t.dynamicRegistration = !0;
      }
      initialize(e) {
        let t = this._client;
        if (t.onRequest(Ui.TextDocumentContentRefreshRequest.type, async s => {
          let o = t.protocol2CodeConverter.asUri(s.uri);
          for (let a of this._registrations.values()) for (let u of a.providers) u.scheme === o.scheme && u.onDidChangeEmitter.fire(o);
        }), !e?.workspace?.textDocumentContent) return;
        let r = e.workspace.textDocumentContent,
          i = Ui.StaticRegistrationOptions.hasId(r) ? r.id : fT.generateUuid();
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
          disposable: th.Disposable.from(...r),
          providers: t
        });
      }
      registerTextDocumentContentProvider(e) {
        let t = new th.EventEmitter(),
          r = {
            onDidChange: t.event,
            provideTextDocumentContent: (i, s) => {
              let o = this._client,
                a = (l, f) => {
                  let h = {
                    uri: o.code2ProtocolConverter.asUri(l)
                  };
                  return o.sendRequest(Ui.TextDocumentContentRequest.type, h, f).then(p => f.isCancellationRequested ? null : p.text, p => o.handleFailedRequest(Ui.TextDocumentContentRequest.type, f, p, null));
                },
                u = o.middleware;
              return u.provideTextDocumentContent ? u.provideTextDocumentContent(i, s, a) : a(i, s);
            }
          };
        return [th.workspace.registerTextDocumentContentProvider(e, r), {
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
  $n.TextDocumentContentFeature = nh;
});
var lv = T(wa => {
  "use strict";

  Object.defineProperty(wa, "__esModule", {
    value: !0
  });
  wa.FileSystemWatcherFeature = void 0;
  var hT = require("vscode"),
    ri = oe(),
    Ca = me(),
    rh = class {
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
        (0, Ca.ensure)((0, Ca.ensure)(e, "workspace"), "didChangeWatchedFiles").dynamicRegistration = !0, (0, Ca.ensure)((0, Ca.ensure)(e, "workspace"), "didChangeWatchedFiles").relativePatternSupport = !0;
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
          let u = hT.workspace.createFileSystemWatcher(i, !s, !o, !a);
          this.hookListeners(u, s, o, a, t), t.push(u);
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
  wa.FileSystemWatcherFeature = rh;
});