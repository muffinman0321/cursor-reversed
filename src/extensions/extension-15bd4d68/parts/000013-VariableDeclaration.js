var gh = f(kr => {
  "use strict";

  Object.defineProperty(kr, "__esModule", {
    value: !0
  });
  kr.DocumentOnTypeFormattingFeature = kr.DocumentRangeFormattingFeature = kr.DocumentFormattingFeature = void 0;
  var qs = require("vscode"),
    Cr = Re(),
    jp = St(),
    vr = qe(),
    Jo;
  (function (t) {
    function e(n) {
      let r = qs.workspace.getConfiguration("files", n);
      return {
        trimTrailingWhitespace: r.get("trimTrailingWhitespace"),
        trimFinalNewlines: r.get("trimFinalNewlines"),
        insertFinalNewline: r.get("insertFinalNewline")
      };
    }
    t.fromConfiguration = e;
  })(Jo || (Jo = {}));
  var Qp = class extends vr.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, Cr.DocumentFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, vr.ensure)((0, vr.ensure)(e, "textDocument"), "formatting").dynamicRegistration = !0;
    }
    initialize(e, n) {
      let r = this.getRegistrationOptions(n, e.documentFormattingProvider);
      r && this.register({
        id: jp.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let n = e.documentSelector,
        r = {
          provideDocumentFormattingEdits: (i, o, a) => {
            let s = this._client,
              c = (d, _, u) => {
                let p = {
                  textDocument: s.code2ProtocolConverter.asTextDocumentIdentifier(d),
                  options: s.code2ProtocolConverter.asFormattingOptions(_, Jo.fromConfiguration(d))
                };
                return s.sendRequest(Cr.DocumentFormattingRequest.type, p, u).then(g => u.isCancellationRequested ? null : s.protocol2CodeConverter.asTextEdits(g, u), g => s.handleFailedRequest(Cr.DocumentFormattingRequest.type, u, g, null));
              },
              l = s.middleware;
            return l.provideDocumentFormattingEdits ? l.provideDocumentFormattingEdits(i, o, a, c) : c(i, o, a);
          }
        };
      return [qs.languages.registerDocumentFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r), r];
    }
  };
  kr.DocumentFormattingFeature = Qp;
  var Xp = class extends vr.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, Cr.DocumentRangeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, vr.ensure)((0, vr.ensure)(e, "textDocument"), "rangeFormatting").dynamicRegistration = !0;
    }
    initialize(e, n) {
      let r = this.getRegistrationOptions(n, e.documentRangeFormattingProvider);
      r && this.register({
        id: jp.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let n = e.documentSelector,
        r = {
          provideDocumentRangeFormattingEdits: (i, o, a, s) => {
            let c = this._client,
              l = (_, u, p, g) => {
                let S = {
                  textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(_),
                  range: c.code2ProtocolConverter.asRange(u),
                  options: c.code2ProtocolConverter.asFormattingOptions(p, Jo.fromConfiguration(_))
                };
                return c.sendRequest(Cr.DocumentRangeFormattingRequest.type, S, g).then(T => g.isCancellationRequested ? null : c.protocol2CodeConverter.asTextEdits(T, g), T => c.handleFailedRequest(Cr.DocumentRangeFormattingRequest.type, g, T, null));
              },
              d = c.middleware;
            return d.provideDocumentRangeFormattingEdits ? d.provideDocumentRangeFormattingEdits(i, o, a, s, l) : l(i, o, a, s);
          }
        };
      return [qs.languages.registerDocumentRangeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r), r];
    }
  };
  kr.DocumentRangeFormattingFeature = Xp;
  var Zp = class extends vr.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, Cr.DocumentOnTypeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, vr.ensure)((0, vr.ensure)(e, "textDocument"), "onTypeFormatting").dynamicRegistration = !0;
    }
    initialize(e, n) {
      let r = this.getRegistrationOptions(n, e.documentOnTypeFormattingProvider);
      r && this.register({
        id: jp.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let n = e.documentSelector,
        r = {
          provideOnTypeFormattingEdits: (o, a, s, c, l) => {
            let d = this._client,
              _ = (p, g, S, T, N) => {
                let v = {
                  textDocument: d.code2ProtocolConverter.asTextDocumentIdentifier(p),
                  position: d.code2ProtocolConverter.asPosition(g),
                  ch: S,
                  options: d.code2ProtocolConverter.asFormattingOptions(T, Jo.fromConfiguration(p))
                };
                return d.sendRequest(Cr.DocumentOnTypeFormattingRequest.type, v, N).then(y => N.isCancellationRequested ? null : d.protocol2CodeConverter.asTextEdits(y, N), y => d.handleFailedRequest(Cr.DocumentOnTypeFormattingRequest.type, N, y, null));
              },
              u = d.middleware;
            return u.provideOnTypeFormattingEdits ? u.provideOnTypeFormattingEdits(o, a, s, c, l, _) : _(o, a, s, c, l);
          }
        },
        i = e.moreTriggerCharacter || [];
      return [qs.languages.registerOnTypeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r, e.firstTriggerCharacter, ...i), r];
    }
  };
  kr.DocumentOnTypeFormattingFeature = Zp;
});
var Eh = f(Gs => {
  "use strict";

  Object.defineProperty(Gs, "__esModule", {
    value: !0
  });
  Gs.RenameFeature = void 0;
  var A0 = require("vscode"),
    ti = Re(),
    D0 = St(),
    fh = An(),
    Jp = qe(),
    em = class extends Jp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ti.RenameRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Jp.ensure)((0, Jp.ensure)(e, "textDocument"), "rename");
        n.dynamicRegistration = !0, n.prepareSupport = !0, n.prepareSupportDefaultBehavior = ti.PrepareSupportDefaultBehavior.Identifier, n.honorsChangeAnnotations = !0;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.renameProvider);
        r && (fh.boolean(e.renameProvider) && (r.prepareProvider = !1), this.register({
          id: D0.generateUuid(),
          registerOptions: r
        }));
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideRenameEdits: (i, o, a, s) => {
              let c = this._client,
                l = (_, u, p, g) => {
                  let S = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(_),
                    position: c.code2ProtocolConverter.asPosition(u),
                    newName: p
                  };
                  return c.sendRequest(ti.RenameRequest.type, S, g).then(T => g.isCancellationRequested ? null : c.protocol2CodeConverter.asWorkspaceEdit(T, g), T => c.handleFailedRequest(ti.RenameRequest.type, g, T, null, !1));
                },
                d = c.middleware;
              return d.provideRenameEdits ? d.provideRenameEdits(i, o, a, s, l) : l(i, o, a, s);
            },
            prepareRename: e.prepareProvider ? (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => {
                  let p = {
                    textDocument: s.code2ProtocolConverter.asTextDocumentIdentifier(d),
                    position: s.code2ProtocolConverter.asPosition(_)
                  };
                  return s.sendRequest(ti.PrepareRenameRequest.type, p, u).then(g => u.isCancellationRequested ? null : ti.Range.is(g) ? s.protocol2CodeConverter.asRange(g) : this.isDefaultBehavior(g) ? g.defaultBehavior === !0 ? null : Promise.reject(new Error("The element can't be renamed.")) : g && ti.Range.is(g.range) ? {
                    range: s.protocol2CodeConverter.asRange(g.range),
                    placeholder: g.placeholder
                  } : Promise.reject(new Error("The element can't be renamed.")), g => {
                    throw typeof g.message == "string" ? new Error(g.message) : new Error("The element can't be renamed.");
                  });
                },
                l = s.middleware;
              return l.prepareRename ? l.prepareRename(i, o, a, c) : c(i, o, a);
            } : void 0
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return A0.languages.registerRenameProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
      isDefaultBehavior(e) {
        let n = e;
        return n && fh.boolean(n.defaultBehavior);
      }
    };
  Gs.RenameFeature = em;
});
var Sh = f(Ys => {
  "use strict";

  Object.defineProperty(Ys, "__esModule", {
    value: !0
  });
  Ys.DocumentLinkFeature = void 0;
  var w0 = require("vscode"),
    ea = Re(),
    tm = qe(),
    x0 = St(),
    nm = class extends tm.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ea.DocumentLinkRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, tm.ensure)((0, tm.ensure)(e, "textDocument"), "documentLink");
        n.dynamicRegistration = !0, n.tooltipSupport = !0;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.documentLinkProvider);
        r && this.register({
          id: x0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideDocumentLinks: (i, o) => {
              let a = this._client,
                s = (l, d) => a.sendRequest(ea.DocumentLinkRequest.type, a.code2ProtocolConverter.asDocumentLinkParams(l), d).then(_ => d.isCancellationRequested ? null : a.protocol2CodeConverter.asDocumentLinks(_, d), _ => a.handleFailedRequest(ea.DocumentLinkRequest.type, d, _, null)),
                c = a.middleware;
              return c.provideDocumentLinks ? c.provideDocumentLinks(i, o, s) : s(i, o);
            },
            resolveDocumentLink: e.resolveProvider ? (i, o) => {
              let a = this._client,
                s = (l, d) => a.sendRequest(ea.DocumentLinkResolveRequest.type, a.code2ProtocolConverter.asDocumentLink(l), d).then(_ => d.isCancellationRequested ? l : a.protocol2CodeConverter.asDocumentLink(_), _ => a.handleFailedRequest(ea.DocumentLinkResolveRequest.type, d, _, l)),
                c = a.middleware;
              return c.resolveDocumentLink ? c.resolveDocumentLink(i, o, s) : s(i, o);
            } : void 0
          };
        return [w0.languages.registerDocumentLinkProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r), r];
      }
    };
  Ys.DocumentLinkFeature = nm;
});
var Th = f(Hs => {
  "use strict";

  Object.defineProperty(Hs, "__esModule", {
    value: !0
  });
  Hs.ExecuteCommandFeature = void 0;
  var M0 = require("vscode"),
    rm = Re(),
    P0 = St(),
    hh = qe(),
    im = class {
      constructor(e) {
        this._client = e, this._commands = new Map();
      }
      getState() {
        return {
          kind: "workspace",
          id: this.registrationType.method,
          registrations: this._commands.size > 0
        };
      }
      get registrationType() {
        return rm.ExecuteCommandRequest.type;
      }
      fillClientCapabilities(e) {
        (0, hh.ensure)((0, hh.ensure)(e, "workspace"), "executeCommand").dynamicRegistration = !0;
      }
      initialize(e) {
        e.executeCommandProvider && this.register({
          id: P0.generateUuid(),
          registerOptions: Object.assign({}, e.executeCommandProvider)
        });
      }
      register(e) {
        let n = this._client,
          r = n.middleware,
          i = (o, a) => {
            let s = {
              command: o,
              arguments: a
            };
            return n.sendRequest(rm.ExecuteCommandRequest.type, s).then(void 0, c => n.handleFailedRequest(rm.ExecuteCommandRequest.type, void 0, c, void 0));
          };
        if (e.registerOptions.commands) {
          let o = [];
          for (let a of e.registerOptions.commands) o.push(M0.commands.registerCommand(a, (...s) => r.executeCommand ? r.executeCommand(a, s, i) : i(a, s)));
          this._commands.set(e.id, o);
        }
      }
      unregister(e) {
        let n = this._commands.get(e);
        n && n.forEach(r => r.dispose());
      }
      dispose() {
        this._commands.forEach(e => {
          e.forEach(n => n.dispose());
        }), this._commands.clear();
      }
    };
  Hs.ExecuteCommandFeature = im;
});
var bh = f($s => {
  "use strict";

  Object.defineProperty($s, "__esModule", {
    value: !0
  });
  $s.FileSystemWatcherFeature = void 0;
  var L0 = require("vscode"),
    ni = Re(),
    Vs = qe(),
    om = class {
      constructor(e, n) {
        this._client = e, this._notifyFileEvent = n, this._watchers = new Map();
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
        (0, Vs.ensure)((0, Vs.ensure)(e, "workspace"), "didChangeWatchedFiles").dynamicRegistration = !0, (0, Vs.ensure)((0, Vs.ensure)(e, "workspace"), "didChangeWatchedFiles").relativePatternSupport = !0;
      }
      initialize(e, n) {}
      register(e) {
        if (!Array.isArray(e.registerOptions.watchers)) return;
        let n = [];
        for (let r of e.registerOptions.watchers) {
          let i = this._client.protocol2CodeConverter.asGlobPattern(r.globPattern);
          if (i === void 0) continue;
          let o = !0,
            a = !0,
            s = !0;
          r.kind !== void 0 && r.kind !== null && (o = (r.kind & ni.WatchKind.Create) !== 0, a = (r.kind & ni.WatchKind.Change) !== 0, s = (r.kind & ni.WatchKind.Delete) !== 0);
          let c = L0.workspace.createFileSystemWatcher(i, !o, !a, !s);
          this.hookListeners(c, o, a, s, n), n.push(c);
        }
        this._watchers.set(e.id, n);
      }
      registerRaw(e, n) {
        let r = [];
        for (let i of n) this.hookListeners(i, !0, !0, !0, r);
        this._watchers.set(e, r);
      }
      hookListeners(e, n, r, i, o) {
        n && e.onDidCreate(a => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(a),
          type: ni.FileChangeType.Created
        }), null, o), r && e.onDidChange(a => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(a),
          type: ni.FileChangeType.Changed
        }), null, o), i && e.onDidDelete(a => this._notifyFileEvent({
          uri: this._client.code2ProtocolConverter.asUri(a),
          type: ni.FileChangeType.Deleted
        }), null, o);
      }
      unregister(e) {
        let n = this._watchers.get(e);
        if (n) for (let r of n) r.dispose();
      }
      dispose() {
        this._watchers.forEach(e => {
          for (let n of e) n.dispose();
        }), this._watchers.clear();
      }
    };
  $s.FileSystemWatcherFeature = om;
});
var Ch = f(Ws => {
  "use strict";

  Object.defineProperty(Ws, "__esModule", {
    value: !0
  });
  Ws.ColorProviderFeature = void 0;
  var k0 = require("vscode"),
    ta = Re(),
    am = qe(),
    sm = class extends am.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ta.DocumentColorRequest.type);
      }
      fillClientCapabilities(e) {
        (0, am.ensure)((0, am.ensure)(e, "textDocument"), "colorProvider").dynamicRegistration = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.colorProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideColorPresentations: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => {
                  let p = {
                    color: d,
                    textDocument: s.code2ProtocolConverter.asTextDocumentIdentifier(_.document),
                    range: s.code2ProtocolConverter.asRange(_.range)
                  };
                  return s.sendRequest(ta.ColorPresentationRequest.type, p, u).then(g => u.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorPresentations(g, u), g => s.handleFailedRequest(ta.ColorPresentationRequest.type, u, g, null));
                },
                l = s.middleware;
              return l.provideColorPresentations ? l.provideColorPresentations(i, o, a, c) : c(i, o, a);
            },
            provideDocumentColors: (i, o) => {
              let a = this._client,
                s = (l, d) => {
                  let _ = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(l)
                  };
                  return a.sendRequest(ta.DocumentColorRequest.type, _, d).then(u => d.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorInformations(u, d), u => a.handleFailedRequest(ta.DocumentColorRequest.type, d, u, null));
                },
                c = a.middleware;
              return c.provideDocumentColors ? c.provideDocumentColors(i, o, s) : s(i, o);
            }
          };
        return [k0.languages.registerColorProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r), r];
      }
    };
  Ws.ColorProviderFeature = sm;
});
var vh = f(zs => {
  "use strict";

  Object.defineProperty(zs, "__esModule", {
    value: !0
  });
  zs.ImplementationFeature = void 0;
  var F0 = require("vscode"),
    cm = Re(),
    lm = qe(),
    dm = class extends lm.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, cm.ImplementationRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, lm.ensure)((0, lm.ensure)(e, "textDocument"), "implementation");
        n.dynamicRegistration = !0, n.linkSupport = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.implementationProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideImplementation: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(cm.ImplementationRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asDefinitionResult(p, u), p => s.handleFailedRequest(cm.ImplementationRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideImplementation ? l.provideImplementation(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return F0.languages.registerImplementationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  zs.ImplementationFeature = dm;
});
var Rh = f(Ks => {
  "use strict";

  Object.defineProperty(Ks, "__esModule", {
    value: !0
  });
  Ks.TypeDefinitionFeature = void 0;
  var U0 = require("vscode"),
    um = Re(),
    na = qe(),
    _m = class extends na.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, um.TypeDefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        (0, na.ensure)((0, na.ensure)(e, "textDocument"), "typeDefinition").dynamicRegistration = !0;
        let n = (0, na.ensure)((0, na.ensure)(e, "textDocument"), "typeDefinition");
        n.dynamicRegistration = !0, n.linkSupport = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.typeDefinitionProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideTypeDefinition: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(um.TypeDefinitionRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asDefinitionResult(p, u), p => s.handleFailedRequest(um.TypeDefinitionRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideTypeDefinition ? l.provideTypeDefinition(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return U0.languages.registerTypeDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  Ks.TypeDefinitionFeature = _m;
});
var yh = f(Gi => {
  "use strict";

  Object.defineProperty(Gi, "__esModule", {
    value: !0
  });
  Gi.WorkspaceFoldersFeature = Gi.arrayDiff = void 0;
  var B0 = St(),
    Qs = require("vscode"),
    ra = Re();
  function pm(t, e) {
    if (t != null) return t[e];
  }
  function mm(t, e) {
    return t.filter(n => e.indexOf(n) < 0);
  }
  Gi.arrayDiff = mm;
  var gm = class {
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
      return ra.DidChangeWorkspaceFoldersNotification.type;
    }
    fillInitializeParams(e) {
      let n = Qs.workspace.workspaceFolders;
      this.initializeWithFolders(n), n === void 0 ? e.workspaceFolders = null : e.workspaceFolders = n.map(r => this.asProtocol(r));
    }
    initializeWithFolders(e) {
      this._initialFolders = e;
    }
    fillClientCapabilities(e) {
      e.workspace = e.workspace || {}, e.workspace.workspaceFolders = !0;
    }
    initialize(e) {
      let n = this._client;
      n.onRequest(ra.WorkspaceFoldersRequest.type, o => {
        let a = () => {
            let c = Qs.workspace.workspaceFolders;
            return c === void 0 ? null : c.map(d => this.asProtocol(d));
          },
          s = n.middleware.workspace;
        return s && s.workspaceFolders ? s.workspaceFolders(o, a) : a(o);
      });
      let r = pm(pm(pm(e, "workspace"), "workspaceFolders"), "changeNotifications"),
        i;
      typeof r == "string" ? i = r : r === !0 && (i = B0.generateUuid()), i && this.register({
        id: i,
        registerOptions: void 0
      });
    }
    sendInitialEvent(e) {
      let n;
      if (this._initialFolders && e) {
        let r = mm(this._initialFolders, e),
          i = mm(e, this._initialFolders);
        (i.length > 0 || r.length > 0) && (n = this.doSendEvent(i, r));
      } else this._initialFolders ? n = this.doSendEvent([], this._initialFolders) : e && (n = this.doSendEvent(e, []));
      n !== void 0 && n.catch(r => {
        this._client.error(`Sending notification ${ra.DidChangeWorkspaceFoldersNotification.type.method} failed`, r);
      });
    }
    doSendEvent(e, n) {
      let r = {
        event: {
          added: e.map(i => this.asProtocol(i)),
          removed: n.map(i => this.asProtocol(i))
        }
      };
      return this._client.sendNotification(ra.DidChangeWorkspaceFoldersNotification.type, r);
    }
    register(e) {
      let n = e.id,
        r = this._client,
        i = Qs.workspace.onDidChangeWorkspaceFolders(o => {
          let a = l => this.doSendEvent(l.added, l.removed),
            s = r.middleware.workspace;
          (s && s.didChangeWorkspaceFolders ? s.didChangeWorkspaceFolders(o, a) : a(o)).catch(l => {
            this._client.error(`Sending notification ${ra.DidChangeWorkspaceFoldersNotification.type.method} failed`, l);
          });
        });
      this._listeners.set(n, i), this.sendInitialEvent(Qs.workspace.workspaceFolders);
    }
    unregister(e) {
      let n = this._listeners.get(e);
      n !== void 0 && (this._listeners.delete(e), n.dispose());
    }
    dispose() {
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
  Gi.WorkspaceFoldersFeature = gm;
});
var Oh = f(Xs => {
  "use strict";

  Object.defineProperty(Xs, "__esModule", {
    value: !0
  });
  Xs.FoldingRangeFeature = void 0;
  var q0 = require("vscode"),
    Yi = Re(),
    fm = qe(),
    Em = class extends fm.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Yi.FoldingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, fm.ensure)((0, fm.ensure)(e, "textDocument"), "foldingRange");
        n.dynamicRegistration = !0, n.rangeLimit = 5e3, n.lineFoldingOnly = !0, n.foldingRangeKind = {
          valueSet: [Yi.FoldingRangeKind.Comment, Yi.FoldingRangeKind.Imports, Yi.FoldingRangeKind.Region]
        }, n.foldingRange = {
          collapsedText: !1
        };
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.foldingRangeProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideFoldingRanges: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => {
                  let p = {
                    textDocument: s.code2ProtocolConverter.asTextDocumentIdentifier(d)
                  };
                  return s.sendRequest(Yi.FoldingRangeRequest.type, p, u).then(g => u.isCancellationRequested ? null : s.protocol2CodeConverter.asFoldingRanges(g, u), g => s.handleFailedRequest(Yi.FoldingRangeRequest.type, u, g, null));
                },
                l = s.middleware;
              return l.provideFoldingRanges ? l.provideFoldingRanges(i, o, a, c) : c(i, o, a);
            }
          };
        return [q0.languages.registerFoldingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r), r];
      }
    };
  Xs.FoldingRangeFeature = Em;
});
var Nh = f(Zs => {
  "use strict";

  Object.defineProperty(Zs, "__esModule", {
    value: !0
  });
  Zs.DeclarationFeature = void 0;
  var G0 = require("vscode"),
    Sm = Re(),
    hm = qe(),
    Tm = class extends hm.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Sm.DeclarationRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, hm.ensure)((0, hm.ensure)(e, "textDocument"), "declaration");
        n.dynamicRegistration = !0, n.linkSupport = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.declarationProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideDeclaration: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(Sm.DeclarationRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asDeclarationResult(p, u), p => s.handleFailedRequest(Sm.DeclarationRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideDeclaration ? l.provideDeclaration(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return G0.languages.registerDeclarationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  Zs.DeclarationFeature = Tm;
});
var Ih = f(js => {
  "use strict";

  Object.defineProperty(js, "__esModule", {
    value: !0
  });
  js.SelectionRangeFeature = void 0;
  var Y0 = require("vscode"),
    bm = Re(),
    Cm = qe(),
    vm = class extends Cm.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, bm.SelectionRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Cm.ensure)((0, Cm.ensure)(e, "textDocument"), "selectionRange");
        n.dynamicRegistration = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.selectionRangeProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideSelectionRanges: (i, o, a) => {
              let s = this._client,
                c = async (d, _, u) => {
                  let p = {
                    textDocument: s.code2ProtocolConverter.asTextDocumentIdentifier(d),
                    positions: await s.code2ProtocolConverter.asPositions(_, u)
                  };
                  return s.sendRequest(bm.SelectionRangeRequest.type, p, u).then(g => u.isCancellationRequested ? null : s.protocol2CodeConverter.asSelectionRanges(g, u), g => s.handleFailedRequest(bm.SelectionRangeRequest.type, u, g, null));
                },
                l = s.middleware;
              return l.provideSelectionRanges ? l.provideSelectionRanges(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return Y0.languages.registerSelectionRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  js.SelectionRangeFeature = vm;
});
var Dh = f(Js => {
  "use strict";

  Object.defineProperty(Js, "__esModule", {
    value: !0
  });
  Js.ProgressFeature = void 0;
  var Ah = Re(),
    H0 = W_();
  function V0(t, e) {
    return t[e] === void 0 && (t[e] = Object.create(null)), t[e];
  }
  var Rm = class {
    constructor(e) {
      this._client = e, this.activeParts = new Set();
    }
    getState() {
      return {
        kind: "window",
        id: Ah.WorkDoneProgressCreateRequest.method,
        registrations: this.activeParts.size > 0
      };
    }
    fillClientCapabilities(e) {
      V0(e, "window").workDoneProgress = !0;
    }
    initialize() {
      let e = this._client,
        n = i => {
          this.activeParts.delete(i);
        },
        r = i => {
          this.activeParts.add(new H0.ProgressPart(this._client, i.token, n));
        };
      e.onRequest(Ah.WorkDoneProgressCreateRequest.type, r);
    }
    dispose() {
      for (let e of this.activeParts) e.done();
      this.activeParts.clear();
    }
  };
  Js.ProgressFeature = Rm;
});
var wh = f(ec => {
  "use strict";

  Object.defineProperty(ec, "__esModule", {
    value: !0
  });
  ec.CallHierarchyFeature = void 0;
  var $0 = require("vscode"),
    ri = Re(),
    ym = qe(),
    Om = class {
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareCallHierarchy(e, n, r) {
        let i = this.client,
          o = this.middleware,
          a = (s, c, l) => {
            let d = i.code2ProtocolConverter.asTextDocumentPositionParams(s, c);
            return i.sendRequest(ri.CallHierarchyPrepareRequest.type, d, l).then(_ => l.isCancellationRequested ? null : i.protocol2CodeConverter.asCallHierarchyItems(_, l), _ => i.handleFailedRequest(ri.CallHierarchyPrepareRequest.type, l, _, null));
          };
        return o.prepareCallHierarchy ? o.prepareCallHierarchy(e, n, r, a) : a(e, n, r);
      }
      provideCallHierarchyIncomingCalls(e, n) {
        let r = this.client,
          i = this.middleware,
          o = (a, s) => {
            let c = {
              item: r.code2ProtocolConverter.asCallHierarchyItem(a)
            };
            return r.sendRequest(ri.CallHierarchyIncomingCallsRequest.type, c, s).then(l => s.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyIncomingCalls(l, s), l => r.handleFailedRequest(ri.CallHierarchyIncomingCallsRequest.type, s, l, null));
          };
        return i.provideCallHierarchyIncomingCalls ? i.provideCallHierarchyIncomingCalls(e, n, o) : o(e, n);
      }
      provideCallHierarchyOutgoingCalls(e, n) {
        let r = this.client,
          i = this.middleware,
          o = (a, s) => {
            let c = {
              item: r.code2ProtocolConverter.asCallHierarchyItem(a)
            };
            return r.sendRequest(ri.CallHierarchyOutgoingCallsRequest.type, c, s).then(l => s.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyOutgoingCalls(l, s), l => r.handleFailedRequest(ri.CallHierarchyOutgoingCallsRequest.type, s, l, null));
          };
        return i.provideCallHierarchyOutgoingCalls ? i.provideCallHierarchyOutgoingCalls(e, n, o) : o(e, n);
      }
    },
    Nm = class extends ym.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ri.CallHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let n = e,
          r = (0, ym.ensure)((0, ym.ensure)(n, "textDocument"), "callHierarchy");
        r.dynamicRegistration = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.callHierarchyProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = this._client,
          r = new Om(n);
        return [$0.languages.registerCallHierarchyProvider(this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  ec.CallHierarchyFeature = Nm;
});