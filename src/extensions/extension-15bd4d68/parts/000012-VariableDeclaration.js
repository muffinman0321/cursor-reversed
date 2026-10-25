var nh = f(gn => {
  "use strict";

  Object.defineProperty(gn, "__esModule", {
    value: !0
  });
  gn.DidSaveTextDocumentFeature = gn.WillSaveWaitUntilFeature = gn.WillSaveFeature = gn.DidChangeTextDocumentFeature = gn.DidCloseTextDocumentFeature = gn.DidOpenTextDocumentFeature = void 0;
  var Rn = require("vscode"),
    it = Re(),
    ht = qe(),
    Bi = St(),
    Tp = class extends ht.TextDocumentEventFeature {
      constructor(e, n) {
        super(e, Rn.workspace.onDidOpenTextDocument, it.DidOpenTextDocumentNotification.type, () => e.middleware.didOpen, r => e.code2ProtocolConverter.asOpenTextDocumentParams(r), r => r, ht.TextDocumentEventFeature.textDocumentFilter), this._syncedDocuments = n;
      }
      get openDocuments() {
        return this._syncedDocuments.values();
      }
      fillClientCapabilities(e) {
        (0, ht.ensure)((0, ht.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
      }
      initialize(e, n) {
        let r = e.resolvedTextDocumentSync;
        n && r && r.openClose && this.register({
          id: Bi.generateUuid(),
          registerOptions: {
            documentSelector: n
          }
        });
      }
      get registrationType() {
        return it.DidOpenTextDocumentNotification.type;
      }
      register(e) {
        if (super.register(e), !e.registerOptions.documentSelector) return;
        let n = this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector);
        Rn.workspace.textDocuments.forEach(r => {
          let i = r.uri.toString();
          if (!this._syncedDocuments.has(i) && Rn.languages.match(n, r) > 0 && !this._client.hasDedicatedTextSynchronizationFeature(r)) {
            let o = this._client.middleware,
              a = s => this._client.sendNotification(this._type, this._createParams(s));
            (o.didOpen ? o.didOpen(r, a) : a(r)).catch(s => {
              this._client.error(`Sending document notification ${this._type.method} failed`, s);
            }), this._syncedDocuments.set(i, r);
          }
        });
      }
      getTextDocument(e) {
        return e;
      }
      notificationSent(e, n, r) {
        this._syncedDocuments.set(e.uri.toString(), e), super.notificationSent(e, n, r);
      }
    };
  gn.DidOpenTextDocumentFeature = Tp;
  var bp = class extends ht.TextDocumentEventFeature {
    constructor(e, n, r) {
      super(e, Rn.workspace.onDidCloseTextDocument, it.DidCloseTextDocumentNotification.type, () => e.middleware.didClose, i => e.code2ProtocolConverter.asCloseTextDocumentParams(i), i => i, ht.TextDocumentEventFeature.textDocumentFilter), this._syncedDocuments = n, this._pendingTextDocumentChanges = r;
    }
    get registrationType() {
      return it.DidCloseTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, ht.ensure)((0, ht.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
    }
    initialize(e, n) {
      let r = e.resolvedTextDocumentSync;
      n && r && r.openClose && this.register({
        id: Bi.generateUuid(),
        registerOptions: {
          documentSelector: n
        }
      });
    }
    async callback(e) {
      await super.callback(e), this._pendingTextDocumentChanges.delete(e.uri.toString());
    }
    getTextDocument(e) {
      return e;
    }
    notificationSent(e, n, r) {
      this._syncedDocuments.delete(e.uri.toString()), super.notificationSent(e, n, r);
    }
    unregister(e) {
      let n = this._selectors.get(e);
      super.unregister(e);
      let r = this._selectors.values();
      this._syncedDocuments.forEach(i => {
        if (Rn.languages.match(n, i) > 0 && !this._selectorFilter(r, i) && !this._client.hasDedicatedTextSynchronizationFeature(i)) {
          let o = this._client.middleware,
            a = s => this._client.sendNotification(this._type, this._createParams(s));
          this._syncedDocuments.delete(i.uri.toString()), (o.didClose ? o.didClose(i, a) : a(i)).catch(s => {
            this._client.error(`Sending document notification ${this._type.method} failed`, s);
          });
        }
      });
    }
  };
  gn.DidCloseTextDocumentFeature = bp;
  var Cp = class extends ht.DynamicDocumentFeature {
    constructor(e, n) {
      super(e), this._changeData = new Map(), this._onNotificationSent = new Rn.EventEmitter(), this._onPendingChangeAdded = new Rn.EventEmitter(), this._pendingTextDocumentChanges = n, this._syncKind = it.TextDocumentSyncKind.None;
    }
    get onNotificationSent() {
      return this._onNotificationSent.event;
    }
    get onPendingChangeAdded() {
      return this._onPendingChangeAdded.event;
    }
    get syncKind() {
      return this._syncKind;
    }
    get registrationType() {
      return it.DidChangeTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, ht.ensure)((0, ht.ensure)(e, "textDocument"), "synchronization").dynamicRegistration = !0;
    }
    initialize(e, n) {
      let r = e.resolvedTextDocumentSync;
      n && r && r.change !== void 0 && r.change !== it.TextDocumentSyncKind.None && this.register({
        id: Bi.generateUuid(),
        registerOptions: Object.assign({}, {
          documentSelector: n
        }, {
          syncKind: r.change
        })
      });
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = Rn.workspace.onDidChangeTextDocument(this.callback, this)), this._changeData.set(e.id, {
        syncKind: e.registerOptions.syncKind,
        documentSelector: this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)
      }), this.updateSyncKind(e.registerOptions.syncKind));
    }
    *getDocumentSelectors() {
      for (let e of this._changeData.values()) yield e.documentSelector;
    }
    async callback(e) {
      if (e.contentChanges.length === 0) return;
      let n = e.document.uri,
        r = e.document.version,
        i = [];
      for (let o of this._changeData.values()) if (Rn.languages.match(o.documentSelector, e.document) > 0 && !this._client.hasDedicatedTextSynchronizationFeature(e.document)) {
        let a = this._client.middleware;
        if (o.syncKind === it.TextDocumentSyncKind.Incremental) {
          let s = async c => {
            let l = this._client.code2ProtocolConverter.asChangeTextDocumentParams(c, n, r);
            await this._client.sendNotification(it.DidChangeTextDocumentNotification.type, l), this.notificationSent(c.document, it.DidChangeTextDocumentNotification.type, l);
          };
          i.push(a.didChange ? a.didChange(e, c => s(c)) : s(e));
        } else if (o.syncKind === it.TextDocumentSyncKind.Full) {
          let s = async c => {
            let l = c.document.uri.toString();
            this._pendingTextDocumentChanges.set(l, c.document), this._onPendingChangeAdded.fire();
          };
          i.push(a.didChange ? a.didChange(e, c => s(c)) : s(e));
        }
      }
      return Promise.all(i).then(void 0, o => {
        throw this._client.error(`Sending document notification ${it.DidChangeTextDocumentNotification.type.method} failed`, o), o;
      });
    }
    notificationSent(e, n, r) {
      this._onNotificationSent.fire({
        textDocument: e,
        type: n,
        params: r
      });
    }
    unregister(e) {
      if (this._changeData.delete(e), this._changeData.size === 0) this._listener && (this._listener.dispose(), this._listener = void 0), this._syncKind = it.TextDocumentSyncKind.None;else {
        this._syncKind = it.TextDocumentSyncKind.None;
        for (let n of this._changeData.values()) if (this.updateSyncKind(n.syncKind), this._syncKind === it.TextDocumentSyncKind.Full) break;
      }
    }
    dispose() {
      this._pendingTextDocumentChanges.clear(), this._changeData.clear(), this._syncKind = it.TextDocumentSyncKind.None, this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    getPendingDocumentChanges(e) {
      if (this._pendingTextDocumentChanges.size === 0) return [];
      let n;
      if (e.size === 0) n = Array.from(this._pendingTextDocumentChanges.values()), this._pendingTextDocumentChanges.clear();else {
        n = [];
        for (let r of this._pendingTextDocumentChanges) e.has(r[0]) || (n.push(r[1]), this._pendingTextDocumentChanges.delete(r[0]));
      }
      return n;
    }
    getProvider(e) {
      for (let n of this._changeData.values()) if (Rn.languages.match(n.documentSelector, e) > 0) return {
        send: r => this.callback(r)
      };
    }
    updateSyncKind(e) {
      if (this._syncKind !== it.TextDocumentSyncKind.Full) switch (e) {
        case it.TextDocumentSyncKind.Full:
          this._syncKind = e;
          break;
        case it.TextDocumentSyncKind.Incremental:
          this._syncKind === it.TextDocumentSyncKind.None && (this._syncKind = it.TextDocumentSyncKind.Incremental);
          break;
      }
    }
  };
  gn.DidChangeTextDocumentFeature = Cp;
  var vp = class extends ht.TextDocumentEventFeature {
    constructor(e) {
      super(e, Rn.workspace.onWillSaveTextDocument, it.WillSaveTextDocumentNotification.type, () => e.middleware.willSave, n => e.code2ProtocolConverter.asWillSaveTextDocumentParams(n), n => n.document, (n, r) => ht.TextDocumentEventFeature.textDocumentFilter(n, r.document));
    }
    get registrationType() {
      return it.WillSaveTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      let n = (0, ht.ensure)((0, ht.ensure)(e, "textDocument"), "synchronization");
      n.willSave = !0;
    }
    initialize(e, n) {
      let r = e.resolvedTextDocumentSync;
      n && r && r.willSave && this.register({
        id: Bi.generateUuid(),
        registerOptions: {
          documentSelector: n
        }
      });
    }
    getTextDocument(e) {
      return e.document;
    }
  };
  gn.WillSaveFeature = vp;
  var Rp = class extends ht.DynamicDocumentFeature {
    constructor(e) {
      super(e), this._selectors = new Map();
    }
    getDocumentSelectors() {
      return this._selectors.values();
    }
    get registrationType() {
      return it.WillSaveTextDocumentWaitUntilRequest.type;
    }
    fillClientCapabilities(e) {
      let n = (0, ht.ensure)((0, ht.ensure)(e, "textDocument"), "synchronization");
      n.willSaveWaitUntil = !0;
    }
    initialize(e, n) {
      let r = e.resolvedTextDocumentSync;
      n && r && r.willSaveWaitUntil && this.register({
        id: Bi.generateUuid(),
        registerOptions: {
          documentSelector: n
        }
      });
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = Rn.workspace.onWillSaveTextDocument(this.callback, this)), this._selectors.set(e.id, this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)));
    }
    callback(e) {
      if (ht.TextDocumentEventFeature.textDocumentFilter(this._selectors.values(), e.document) && !this._client.hasDedicatedTextSynchronizationFeature(e.document)) {
        let n = this._client.middleware,
          r = i => this._client.sendRequest(it.WillSaveTextDocumentWaitUntilRequest.type, this._client.code2ProtocolConverter.asWillSaveTextDocumentParams(i)).then(async o => {
            let a = await this._client.protocol2CodeConverter.asTextEdits(o);
            return a === void 0 ? [] : a;
          });
        e.waitUntil(n.willSaveWaitUntil ? n.willSaveWaitUntil(e, r) : r(e));
      }
    }
    unregister(e) {
      this._selectors.delete(e), this._selectors.size === 0 && this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    dispose() {
      this._selectors.clear(), this._listener && (this._listener.dispose(), this._listener = void 0);
    }
  };
  gn.WillSaveWaitUntilFeature = Rp;
  var yp = class extends ht.TextDocumentEventFeature {
    constructor(e) {
      super(e, Rn.workspace.onDidSaveTextDocument, it.DidSaveTextDocumentNotification.type, () => e.middleware.didSave, n => e.code2ProtocolConverter.asSaveTextDocumentParams(n, this._includeText), n => n, ht.TextDocumentEventFeature.textDocumentFilter), this._includeText = !1;
    }
    get registrationType() {
      return it.DidSaveTextDocumentNotification.type;
    }
    fillClientCapabilities(e) {
      (0, ht.ensure)((0, ht.ensure)(e, "textDocument"), "synchronization").didSave = !0;
    }
    initialize(e, n) {
      let r = e.resolvedTextDocumentSync;
      if (n && r && r.save) {
        let i = typeof r.save == "boolean" ? {
          includeText: !1
        } : {
          includeText: !!r.save.includeText
        };
        this.register({
          id: Bi.generateUuid(),
          registerOptions: Object.assign({}, {
            documentSelector: n
          }, i)
        });
      }
    }
    register(e) {
      this._includeText = !!e.registerOptions.includeText, super.register(e);
    }
    getTextDocument(e) {
      return e;
    }
  };
  gn.DidSaveTextDocumentFeature = yp;
});
var rh = f(ws => {
  "use strict";

  Object.defineProperty(ws, "__esModule", {
    value: !0
  });
  ws.CompletionItemFeature = void 0;
  var d0 = require("vscode"),
    Me = Re(),
    Op = qe(),
    u0 = St(),
    _0 = [Me.CompletionItemKind.Text, Me.CompletionItemKind.Method, Me.CompletionItemKind.Function, Me.CompletionItemKind.Constructor, Me.CompletionItemKind.Field, Me.CompletionItemKind.Variable, Me.CompletionItemKind.Class, Me.CompletionItemKind.Interface, Me.CompletionItemKind.Module, Me.CompletionItemKind.Property, Me.CompletionItemKind.Unit, Me.CompletionItemKind.Value, Me.CompletionItemKind.Enum, Me.CompletionItemKind.Keyword, Me.CompletionItemKind.Snippet, Me.CompletionItemKind.Color, Me.CompletionItemKind.File, Me.CompletionItemKind.Reference, Me.CompletionItemKind.Folder, Me.CompletionItemKind.EnumMember, Me.CompletionItemKind.Constant, Me.CompletionItemKind.Struct, Me.CompletionItemKind.Event, Me.CompletionItemKind.Operator, Me.CompletionItemKind.TypeParameter],
    Np = class extends Op.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Me.CompletionRequest.type), this.labelDetailsSupport = new Map();
      }
      fillClientCapabilities(e) {
        let n = (0, Op.ensure)((0, Op.ensure)(e, "textDocument"), "completion");
        n.dynamicRegistration = !0, n.contextSupport = !0, n.completionItem = {
          snippetSupport: !0,
          commitCharactersSupport: !0,
          documentationFormat: [Me.MarkupKind.Markdown, Me.MarkupKind.PlainText],
          deprecatedSupport: !0,
          preselectSupport: !0,
          tagSupport: {
            valueSet: [Me.CompletionItemTag.Deprecated]
          },
          insertReplaceSupport: !0,
          resolveSupport: {
            properties: ["documentation", "detail", "additionalTextEdits"]
          },
          insertTextModeSupport: {
            valueSet: [Me.InsertTextMode.asIs, Me.InsertTextMode.adjustIndentation]
          },
          labelDetailsSupport: !0
        }, n.insertTextMode = Me.InsertTextMode.adjustIndentation, n.completionItemKind = {
          valueSet: _0
        }, n.completionList = {
          itemDefaults: ["commitCharacters", "editRange", "insertTextFormat", "insertTextMode"]
        };
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.completionProvider);
        r && this.register({
          id: u0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e, n) {
        this.labelDetailsSupport.set(n, !!e.completionItem?.labelDetailsSupport);
        let r = e.triggerCharacters ?? [],
          i = e.allCommitCharacters,
          o = e.documentSelector,
          a = {
            provideCompletionItems: (s, c, l, d) => {
              let _ = this._client,
                u = this._client.middleware,
                p = (g, S, T, N) => _.sendRequest(Me.CompletionRequest.type, _.code2ProtocolConverter.asCompletionParams(g, S, T), N).then(v => N.isCancellationRequested ? null : _.protocol2CodeConverter.asCompletionResult(v, i, N), v => _.handleFailedRequest(Me.CompletionRequest.type, N, v, null));
              return u.provideCompletionItem ? u.provideCompletionItem(s, c, d, l, p) : p(s, c, d, l);
            },
            resolveCompletionItem: e.resolveProvider ? (s, c) => {
              let l = this._client,
                d = this._client.middleware,
                _ = (u, p) => l.sendRequest(Me.CompletionResolveRequest.type, l.code2ProtocolConverter.asCompletionItem(u, !!this.labelDetailsSupport.get(n)), p).then(g => p.isCancellationRequested ? null : l.protocol2CodeConverter.asCompletionItem(g), g => l.handleFailedRequest(Me.CompletionResolveRequest.type, p, g, u));
              return d.resolveCompletionItem ? d.resolveCompletionItem(s, c, _) : _(s, c);
            } : void 0
          };
        return [d0.languages.registerCompletionItemProvider(this._client.protocol2CodeConverter.asDocumentSelector(o), a, ...r), a];
      }
    };
  ws.CompletionItemFeature = Np;
});
var ih = f(xs => {
  "use strict";

  Object.defineProperty(xs, "__esModule", {
    value: !0
  });
  xs.HoverFeature = void 0;
  var p0 = require("vscode"),
    Qo = Re(),
    Ip = qe(),
    m0 = St(),
    Ap = class extends Ip.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Qo.HoverRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Ip.ensure)((0, Ip.ensure)(e, "textDocument"), "hover");
        n.dynamicRegistration = !0, n.contentFormat = [Qo.MarkupKind.Markdown, Qo.MarkupKind.PlainText];
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.hoverProvider);
        r && this.register({
          id: m0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideHover: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(Qo.HoverRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asHover(p), p => s.handleFailedRequest(Qo.HoverRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideHover ? l.provideHover(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return p0.languages.registerHoverProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  xs.HoverFeature = Ap;
});
var oh = f(Ms => {
  "use strict";

  Object.defineProperty(Ms, "__esModule", {
    value: !0
  });
  Ms.DefinitionFeature = void 0;
  var g0 = require("vscode"),
    Dp = Re(),
    wp = qe(),
    f0 = St(),
    xp = class extends wp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Dp.DefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, wp.ensure)((0, wp.ensure)(e, "textDocument"), "definition");
        n.dynamicRegistration = !0, n.linkSupport = !0;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.definitionProvider);
        r && this.register({
          id: f0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideDefinition: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(Dp.DefinitionRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asDefinitionResult(p, u), p => s.handleFailedRequest(Dp.DefinitionRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideDefinition ? l.provideDefinition(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return g0.languages.registerDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  Ms.DefinitionFeature = xp;
});
var sh = f(Ps => {
  "use strict";

  Object.defineProperty(Ps, "__esModule", {
    value: !0
  });
  Ps.SignatureHelpFeature = void 0;
  var ah = require("vscode"),
    Xo = Re(),
    Mp = qe(),
    E0 = St(),
    Pp = class extends Mp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Xo.SignatureHelpRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Mp.ensure)((0, Mp.ensure)(e, "textDocument"), "signatureHelp");
        n.dynamicRegistration = !0, n.signatureInformation = {
          documentationFormat: [Xo.MarkupKind.Markdown, Xo.MarkupKind.PlainText]
        }, n.signatureInformation.parameterInformation = {
          labelOffsetSupport: !0
        }, n.signatureInformation.activeParameterSupport = !0, n.contextSupport = !0;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.signatureHelpProvider);
        r && this.register({
          id: E0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = {
          provideSignatureHelp: (r, i, o, a) => {
            let s = this._client,
              c = (d, _, u, p) => s.sendRequest(Xo.SignatureHelpRequest.type, s.code2ProtocolConverter.asSignatureHelpParams(d, _, u), p).then(g => p.isCancellationRequested ? null : s.protocol2CodeConverter.asSignatureHelp(g, p), g => s.handleFailedRequest(Xo.SignatureHelpRequest.type, p, g, null)),
              l = s.middleware;
            return l.provideSignatureHelp ? l.provideSignatureHelp(r, i, a, o, c) : c(r, i, a, o);
          }
        };
        return [this.registerProvider(e, n), n];
      }
      registerProvider(e, n) {
        let r = this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector);
        if (e.retriggerCharacters === void 0) {
          let i = e.triggerCharacters || [];
          return ah.languages.registerSignatureHelpProvider(r, n, ...i);
        } else {
          let i = {
            triggerCharacters: e.triggerCharacters || [],
            retriggerCharacters: e.retriggerCharacters || []
          };
          return ah.languages.registerSignatureHelpProvider(r, n, i);
        }
      }
    };
  Ps.SignatureHelpFeature = Pp;
});
var ch = f(Ls => {
  "use strict";

  Object.defineProperty(Ls, "__esModule", {
    value: !0
  });
  Ls.DocumentHighlightFeature = void 0;
  var S0 = require("vscode"),
    Lp = Re(),
    kp = qe(),
    h0 = St(),
    Fp = class extends kp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Lp.DocumentHighlightRequest.type);
      }
      fillClientCapabilities(e) {
        (0, kp.ensure)((0, kp.ensure)(e, "textDocument"), "documentHighlight").dynamicRegistration = !0;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.documentHighlightProvider);
        r && this.register({
          id: h0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideDocumentHighlights: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(Lp.DocumentHighlightRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asDocumentHighlights(p, u), p => s.handleFailedRequest(Lp.DocumentHighlightRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideDocumentHighlights ? l.provideDocumentHighlights(i, o, a, c) : c(i, o, a);
            }
          };
        return [S0.languages.registerDocumentHighlightProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r), r];
      }
    };
  Ls.DocumentHighlightFeature = Fp;
});
var qp = f(or => {
  "use strict";

  Object.defineProperty(or, "__esModule", {
    value: !0
  });
  or.DocumentSymbolFeature = or.SupportedSymbolTags = or.SupportedSymbolKinds = void 0;
  var T0 = require("vscode"),
    We = Re(),
    Up = qe(),
    b0 = St();
  or.SupportedSymbolKinds = [We.SymbolKind.File, We.SymbolKind.Module, We.SymbolKind.Namespace, We.SymbolKind.Package, We.SymbolKind.Class, We.SymbolKind.Method, We.SymbolKind.Property, We.SymbolKind.Field, We.SymbolKind.Constructor, We.SymbolKind.Enum, We.SymbolKind.Interface, We.SymbolKind.Function, We.SymbolKind.Variable, We.SymbolKind.Constant, We.SymbolKind.String, We.SymbolKind.Number, We.SymbolKind.Boolean, We.SymbolKind.Array, We.SymbolKind.Object, We.SymbolKind.Key, We.SymbolKind.Null, We.SymbolKind.EnumMember, We.SymbolKind.Struct, We.SymbolKind.Event, We.SymbolKind.Operator, We.SymbolKind.TypeParameter];
  or.SupportedSymbolTags = [We.SymbolTag.Deprecated];
  var Bp = class extends Up.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, We.DocumentSymbolRequest.type);
    }
    fillClientCapabilities(e) {
      let n = (0, Up.ensure)((0, Up.ensure)(e, "textDocument"), "documentSymbol");
      n.dynamicRegistration = !0, n.symbolKind = {
        valueSet: or.SupportedSymbolKinds
      }, n.hierarchicalDocumentSymbolSupport = !0, n.tagSupport = {
        valueSet: or.SupportedSymbolTags
      }, n.labelSupport = !0;
    }
    initialize(e, n) {
      let r = this.getRegistrationOptions(n, e.documentSymbolProvider);
      r && this.register({
        id: b0.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let n = e.documentSelector,
        r = {
          provideDocumentSymbols: (o, a) => {
            let s = this._client,
              c = async (d, _) => {
                try {
                  let u = await s.sendRequest(We.DocumentSymbolRequest.type, s.code2ProtocolConverter.asDocumentSymbolParams(d), _);
                  if (_.isCancellationRequested || u === void 0 || u === null) return null;
                  if (u.length === 0) return [];
                  {
                    let p = u[0];
                    return We.DocumentSymbol.is(p) ? await s.protocol2CodeConverter.asDocumentSymbols(u, _) : await s.protocol2CodeConverter.asSymbolInformations(u, _);
                  }
                } catch (u) {
                  return s.handleFailedRequest(We.DocumentSymbolRequest.type, _, u, null);
                }
              },
              l = s.middleware;
            return l.provideDocumentSymbols ? l.provideDocumentSymbols(o, a, c) : c(o, a);
          }
        },
        i = e.label !== void 0 ? {
          label: e.label
        } : void 0;
      return [T0.languages.registerDocumentSymbolProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r, i), r];
    }
  };
  or.DocumentSymbolFeature = Bp;
});
var dh = f(ks => {
  "use strict";

  Object.defineProperty(ks, "__esModule", {
    value: !0
  });
  ks.WorkspaceSymbolFeature = void 0;
  var C0 = require("vscode"),
    Zo = Re(),
    Gp = qe(),
    lh = qp(),
    v0 = St(),
    Yp = class extends Gp.WorkspaceFeature {
      constructor(e) {
        super(e, Zo.WorkspaceSymbolRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Gp.ensure)((0, Gp.ensure)(e, "workspace"), "symbol");
        n.dynamicRegistration = !0, n.symbolKind = {
          valueSet: lh.SupportedSymbolKinds
        }, n.tagSupport = {
          valueSet: lh.SupportedSymbolTags
        }, n.resolveSupport = {
          properties: ["location.range"]
        };
      }
      initialize(e) {
        e.workspaceSymbolProvider && this.register({
          id: v0.generateUuid(),
          registerOptions: e.workspaceSymbolProvider === !0 ? {
            workDoneProgress: !1
          } : e.workspaceSymbolProvider
        });
      }
      registerLanguageProvider(e) {
        let n = {
          provideWorkspaceSymbols: (r, i) => {
            let o = this._client,
              a = (c, l) => o.sendRequest(Zo.WorkspaceSymbolRequest.type, {
                query: c
              }, l).then(d => l.isCancellationRequested ? null : o.protocol2CodeConverter.asSymbolInformations(d, l), d => o.handleFailedRequest(Zo.WorkspaceSymbolRequest.type, l, d, null)),
              s = o.middleware;
            return s.provideWorkspaceSymbols ? s.provideWorkspaceSymbols(r, i, a) : a(r, i);
          },
          resolveWorkspaceSymbol: e.resolveProvider === !0 ? (r, i) => {
            let o = this._client,
              a = (c, l) => o.sendRequest(Zo.WorkspaceSymbolResolveRequest.type, o.code2ProtocolConverter.asWorkspaceSymbol(c), l).then(d => l.isCancellationRequested ? null : o.protocol2CodeConverter.asSymbolInformation(d), d => o.handleFailedRequest(Zo.WorkspaceSymbolResolveRequest.type, l, d, null)),
              s = o.middleware;
            return s.resolveWorkspaceSymbol ? s.resolveWorkspaceSymbol(r, i, a) : a(r, i);
          } : void 0
        };
        return [C0.languages.registerWorkspaceSymbolProvider(n), n];
      }
    };
  ks.WorkspaceSymbolFeature = Yp;
});
var uh = f(Fs => {
  "use strict";

  Object.defineProperty(Fs, "__esModule", {
    value: !0
  });
  Fs.ReferencesFeature = void 0;
  var R0 = require("vscode"),
    Hp = Re(),
    Vp = qe(),
    y0 = St(),
    $p = class extends Vp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Hp.ReferencesRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Vp.ensure)((0, Vp.ensure)(e, "textDocument"), "references").dynamicRegistration = !0;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.referencesProvider);
        r && this.register({
          id: y0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideReferences: (i, o, a, s) => {
              let c = this._client,
                l = (_, u, p, g) => c.sendRequest(Hp.ReferencesRequest.type, c.code2ProtocolConverter.asReferenceParams(_, u, p), g).then(S => g.isCancellationRequested ? null : c.protocol2CodeConverter.asReferences(S, g), S => c.handleFailedRequest(Hp.ReferencesRequest.type, g, S, null)),
                d = c.middleware;
              return d.provideReferences ? d.provideReferences(i, o, a, s, l) : l(i, o, a, s);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return R0.languages.registerReferenceProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  Fs.ReferencesFeature = $p;
});
var _h = f(Us => {
  "use strict";

  Object.defineProperty(Us, "__esModule", {
    value: !0
  });
  Us.CodeActionFeature = void 0;
  var O0 = require("vscode"),
    yn = Re(),
    N0 = St(),
    Wp = qe(),
    zp = class extends Wp.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, yn.CodeActionRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Wp.ensure)((0, Wp.ensure)(e, "textDocument"), "codeAction");
        n.dynamicRegistration = !0, n.isPreferredSupport = !0, n.disabledSupport = !0, n.dataSupport = !0, n.resolveSupport = {
          properties: ["edit"]
        }, n.codeActionLiteralSupport = {
          codeActionKind: {
            valueSet: [yn.CodeActionKind.Empty, yn.CodeActionKind.QuickFix, yn.CodeActionKind.Refactor, yn.CodeActionKind.RefactorExtract, yn.CodeActionKind.RefactorInline, yn.CodeActionKind.RefactorRewrite, yn.CodeActionKind.Source, yn.CodeActionKind.SourceOrganizeImports]
          }
        }, n.honorsChangeAnnotations = !1;
      }
      initialize(e, n) {
        let r = this.getRegistrationOptions(n, e.codeActionProvider);
        r && this.register({
          id: N0.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideCodeActions: (i, o, a, s) => {
              let c = this._client,
                l = async (_, u, p, g) => {
                  let S = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(_),
                    range: c.code2ProtocolConverter.asRange(u),
                    context: await c.code2ProtocolConverter.asCodeActionContext(p, g)
                  };
                  return c.sendRequest(yn.CodeActionRequest.type, S, g).then(T => g.isCancellationRequested || T === null || T === void 0 ? null : c.protocol2CodeConverter.asCodeActionResult(T, g), T => c.handleFailedRequest(yn.CodeActionRequest.type, g, T, null));
                },
                d = c.middleware;
              return d.provideCodeActions ? d.provideCodeActions(i, o, a, s, l) : l(i, o, a, s);
            },
            resolveCodeAction: e.resolveProvider ? (i, o) => {
              let a = this._client,
                s = this._client.middleware,
                c = async (l, d) => a.sendRequest(yn.CodeActionResolveRequest.type, await a.code2ProtocolConverter.asCodeAction(l, d), d).then(_ => d.isCancellationRequested ? l : a.protocol2CodeConverter.asCodeAction(_, d), _ => a.handleFailedRequest(yn.CodeActionResolveRequest.type, d, _, l));
              return s.resolveCodeAction ? s.resolveCodeAction(i, o, c) : c(i, o);
            } : void 0
          };
        return [O0.languages.registerCodeActionsProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), r, e.codeActionKinds ? {
          providedCodeActionKinds: this._client.protocol2CodeConverter.asCodeActionKinds(e.codeActionKinds)
        } : void 0), r];
      }
    };
  Us.CodeActionFeature = zp;
});
var mh = f(Bs => {
  "use strict";

  Object.defineProperty(Bs, "__esModule", {
    value: !0
  });
  Bs.CodeLensFeature = void 0;
  var ph = require("vscode"),
    qi = Re(),
    I0 = St(),
    jo = qe(),
    Kp = class extends jo.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, qi.CodeLensRequest.type);
      }
      fillClientCapabilities(e) {
        (0, jo.ensure)((0, jo.ensure)(e, "textDocument"), "codeLens").dynamicRegistration = !0, (0, jo.ensure)((0, jo.ensure)(e, "workspace"), "codeLens").refreshSupport = !0;
      }
      initialize(e, n) {
        this._client.onRequest(qi.CodeLensRefreshRequest.type, async () => {
          for (let o of this.getAllProviders()) o.onDidChangeCodeLensEmitter.fire();
        });
        let i = this.getRegistrationOptions(n, e.codeLensProvider);
        i && this.register({
          id: I0.generateUuid(),
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = new ph.EventEmitter(),
          i = {
            onDidChangeCodeLenses: r.event,
            provideCodeLenses: (o, a) => {
              let s = this._client,
                c = (d, _) => s.sendRequest(qi.CodeLensRequest.type, s.code2ProtocolConverter.asCodeLensParams(d), _).then(u => _.isCancellationRequested ? null : s.protocol2CodeConverter.asCodeLenses(u, _), u => s.handleFailedRequest(qi.CodeLensRequest.type, _, u, null)),
                l = s.middleware;
              return l.provideCodeLenses ? l.provideCodeLenses(o, a, c) : c(o, a);
            },
            resolveCodeLens: e.resolveProvider ? (o, a) => {
              let s = this._client,
                c = (d, _) => s.sendRequest(qi.CodeLensResolveRequest.type, s.code2ProtocolConverter.asCodeLens(d), _).then(u => _.isCancellationRequested ? d : s.protocol2CodeConverter.asCodeLens(u), u => s.handleFailedRequest(qi.CodeLensResolveRequest.type, _, u, d)),
                l = s.middleware;
              return l.resolveCodeLens ? l.resolveCodeLens(o, a, c) : c(o, a);
            } : void 0
          };
        return [ph.languages.registerCodeLensProvider(this._client.protocol2CodeConverter.asDocumentSelector(n), i), {
          provider: i,
          onDidChangeCodeLensEmitter: r
        }];
      }
    };
  Bs.CodeLensFeature = Kp;
});