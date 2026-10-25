var xh = f(nc => {
  "use strict";

  Object.defineProperty(nc, "__esModule", {
    value: !0
  });
  nc.SemanticTokensFeature = void 0;
  var tc = require("vscode"),
    ye = Re(),
    ia = qe(),
    W0 = An(),
    Im = class extends ia.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ye.SemanticTokensRegistrationType.type);
      }
      fillClientCapabilities(e) {
        let n = (0, ia.ensure)((0, ia.ensure)(e, "textDocument"), "semanticTokens");
        n.dynamicRegistration = !0, n.tokenTypes = [ye.SemanticTokenTypes.namespace, ye.SemanticTokenTypes.type, ye.SemanticTokenTypes.class, ye.SemanticTokenTypes.enum, ye.SemanticTokenTypes.interface, ye.SemanticTokenTypes.struct, ye.SemanticTokenTypes.typeParameter, ye.SemanticTokenTypes.parameter, ye.SemanticTokenTypes.variable, ye.SemanticTokenTypes.property, ye.SemanticTokenTypes.enumMember, ye.SemanticTokenTypes.event, ye.SemanticTokenTypes.function, ye.SemanticTokenTypes.method, ye.SemanticTokenTypes.macro, ye.SemanticTokenTypes.keyword, ye.SemanticTokenTypes.modifier, ye.SemanticTokenTypes.comment, ye.SemanticTokenTypes.string, ye.SemanticTokenTypes.number, ye.SemanticTokenTypes.regexp, ye.SemanticTokenTypes.operator, ye.SemanticTokenTypes.decorator], n.tokenModifiers = [ye.SemanticTokenModifiers.declaration, ye.SemanticTokenModifiers.definition, ye.SemanticTokenModifiers.readonly, ye.SemanticTokenModifiers.static, ye.SemanticTokenModifiers.deprecated, ye.SemanticTokenModifiers.abstract, ye.SemanticTokenModifiers.async, ye.SemanticTokenModifiers.modification, ye.SemanticTokenModifiers.documentation, ye.SemanticTokenModifiers.defaultLibrary], n.formats = [ye.TokenFormat.Relative], n.requests = {
          range: !0,
          full: {
            delta: !0
          }
        }, n.multilineTokenSupport = !1, n.overlappingTokenSupport = !1, n.serverCancelSupport = !0, n.augmentsSyntaxTokens = !0, (0, ia.ensure)((0, ia.ensure)(e, "workspace"), "semanticTokens").refreshSupport = !0;
      }
      initialize(e, n) {
        this._client.onRequest(ye.SemanticTokensRefreshRequest.type, async () => {
          for (let a of this.getAllProviders()) a.onDidChangeSemanticTokensEmitter.fire();
        });
        let [i, o] = this.getRegistration(n, e.semanticTokensProvider);
        !i || !o || this.register({
          id: i,
          registerOptions: o
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = W0.boolean(e.full) ? e.full : e.full !== void 0,
          i = e.full !== void 0 && typeof e.full != "boolean" && e.full.delta === !0,
          o = new tc.EventEmitter(),
          a = r ? {
            onDidChangeSemanticTokens: o.event,
            provideDocumentSemanticTokens: (p, g) => {
              let S = this._client,
                T = S.middleware,
                N = (v, y) => {
                  let A = {
                    textDocument: S.code2ProtocolConverter.asTextDocumentIdentifier(v)
                  };
                  return S.sendRequest(ye.SemanticTokensRequest.type, A, y).then(P => y.isCancellationRequested ? null : S.protocol2CodeConverter.asSemanticTokens(P, y), P => S.handleFailedRequest(ye.SemanticTokensRequest.type, y, P, null));
                };
              return T.provideDocumentSemanticTokens ? T.provideDocumentSemanticTokens(p, g, N) : N(p, g);
            },
            provideDocumentSemanticTokensEdits: i ? (p, g, S) => {
              let T = this._client,
                N = T.middleware,
                v = (y, A, P) => {
                  let F = {
                    textDocument: T.code2ProtocolConverter.asTextDocumentIdentifier(y),
                    previousResultId: A
                  };
                  return T.sendRequest(ye.SemanticTokensDeltaRequest.type, F, P).then(async G => P.isCancellationRequested ? null : ye.SemanticTokens.is(G) ? await T.protocol2CodeConverter.asSemanticTokens(G, P) : await T.protocol2CodeConverter.asSemanticTokensEdits(G, P), G => T.handleFailedRequest(ye.SemanticTokensDeltaRequest.type, P, G, null));
                };
              return N.provideDocumentSemanticTokensEdits ? N.provideDocumentSemanticTokensEdits(p, g, S, v) : v(p, g, S);
            } : void 0
          } : void 0,
          c = e.range === !0 ? {
            provideDocumentRangeSemanticTokens: (p, g, S) => {
              let T = this._client,
                N = T.middleware,
                v = (y, A, P) => {
                  let F = {
                    textDocument: T.code2ProtocolConverter.asTextDocumentIdentifier(y),
                    range: T.code2ProtocolConverter.asRange(A)
                  };
                  return T.sendRequest(ye.SemanticTokensRangeRequest.type, F, P).then(G => P.isCancellationRequested ? null : T.protocol2CodeConverter.asSemanticTokens(G, P), G => T.handleFailedRequest(ye.SemanticTokensRangeRequest.type, P, G, null));
                };
              return N.provideDocumentRangeSemanticTokens ? N.provideDocumentRangeSemanticTokens(p, g, S, v) : v(p, g, S);
            }
          } : void 0,
          l = [],
          d = this._client,
          _ = d.protocol2CodeConverter.asSemanticTokensLegend(e.legend),
          u = d.protocol2CodeConverter.asDocumentSelector(n);
        return a !== void 0 && l.push(tc.languages.registerDocumentSemanticTokensProvider(u, a, _)), c !== void 0 && l.push(tc.languages.registerDocumentRangeSemanticTokensProvider(u, c, _)), [new tc.Disposable(() => l.forEach(p => p.dispose())), {
          range: c,
          full: a,
          onDidChangeSemanticTokensEmitter: o
        }];
      }
    };
  nc.SemanticTokensFeature = Im;
});
var Lh = f(fn => {
  "use strict";

  Object.defineProperty(fn, "__esModule", {
    value: !0
  });
  fn.WillDeleteFilesFeature = fn.WillRenameFilesFeature = fn.WillCreateFilesFeature = fn.DidDeleteFilesFeature = fn.DidRenameFilesFeature = fn.DidCreateFilesFeature = void 0;
  var Pn = require("vscode"),
    z0 = ys(),
    Rr = Re(),
    K0 = St();
  function Mh(t, e) {
    return t[e] === void 0 && (t[e] = {}), t[e];
  }
  function Q0(t, e) {
    return t[e];
  }
  function Ph(t, e, n) {
    t[e] = n;
  }
  var oa = class t {
      constructor(e, n, r, i, o) {
        this._client = e, this._event = n, this._registrationType = r, this._clientCapability = i, this._serverCapability = o, this._filters = new Map();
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
        let n = Mh(Mh(e, "workspace"), "fileOperations");
        Ph(n, "dynamicRegistration", !0), Ph(n, this._clientCapability, !0);
      }
      initialize(e) {
        let n = e.workspace?.fileOperations,
          r = n !== void 0 ? Q0(n, this._serverCapability) : void 0;
        if (r?.filters !== void 0) try {
          this.register({
            id: K0.generateUuid(),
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
        let n = e.registerOptions.filters.map(r => {
          let i = new z0.Minimatch(r.pattern.glob, t.asMinimatchOptions(r.pattern.options));
          if (!i.makeRe()) throw new Error(`Invalid pattern ${r.pattern.glob}!`);
          return {
            scheme: r.scheme,
            matcher: i,
            kind: r.pattern.matches
          };
        });
        this._filters.set(e.id, n);
      }
      unregister(e) {
        this._filters.delete(e), this._filters.size === 0 && this._listener && (this._listener.dispose(), this._listener = void 0);
      }
      dispose() {
        this._filters.clear(), this._listener && (this._listener.dispose(), this._listener = void 0);
      }
      getFileType(e) {
        return t.getFileType(e);
      }
      async filter(e, n) {
        let r = await Promise.all(e.files.map(async o => {
            let a = n(o),
              s = a.fsPath.replace(/\\/g, "/");
            for (let c of this._filters.values()) for (let l of c) if (!(l.scheme !== void 0 && l.scheme !== a.scheme)) {
              if (l.matcher.match(s)) {
                if (l.kind === void 0) return !0;
                let d = await this.getFileType(a);
                if (d === void 0) return this._client.error(`Failed to determine file type for ${a.toString()}.`), !0;
                if (d === Pn.FileType.File && l.kind === Rr.FileOperationPatternKind.file || d === Pn.FileType.Directory && l.kind === Rr.FileOperationPatternKind.folder) return !0;
              } else if (l.kind === Rr.FileOperationPatternKind.folder && (await t.getFileType(a)) === Pn.FileType.Directory && l.matcher.match(`${s}/`)) return !0;
            }
            return !1;
          })),
          i = e.files.filter((o, a) => r[a]);
        return {
          ...e,
          files: i
        };
      }
      static async getFileType(e) {
        try {
          return (await Pn.workspace.fs.stat(e)).type;
        } catch {
          return;
        }
      }
      static asMinimatchOptions(e) {
        if (e !== void 0 && e.ignoreCase === !0) return {
          nocase: !0
        };
      }
    },
    rc = class extends oa {
      constructor(e, n, r, i, o, a, s) {
        super(e, n, r, i, o), this._notificationType = r, this._accessUri = a, this._createParams = s;
      }
      async send(e) {
        let n = await this.filter(e, this._accessUri);
        if (n.files.length) {
          let r = async i => this._client.sendNotification(this._notificationType, this._createParams(i));
          return this.doSend(n, r);
        }
      }
    },
    ic = class extends rc {
      constructor() {
        super(...arguments), this._fsPathFileTypes = new Map();
      }
      async getFileType(e) {
        let n = e.fsPath;
        if (this._fsPathFileTypes.has(n)) return this._fsPathFileTypes.get(n);
        let r = await oa.getFileType(e);
        return r && this._fsPathFileTypes.set(n, r), r;
      }
      async cacheFileTypes(e, n) {
        await this.filter(e, n);
      }
      clearFileTypeCache() {
        this._fsPathFileTypes.clear();
      }
      unregister(e) {
        super.unregister(e), this.filterSize() === 0 && this._willListener && (this._willListener.dispose(), this._willListener = void 0);
      }
      dispose() {
        super.dispose(), this._willListener && (this._willListener.dispose(), this._willListener = void 0);
      }
    },
    Am = class extends rc {
      constructor(e) {
        super(e, Pn.workspace.onDidCreateFiles, Rr.DidCreateFilesNotification.type, "didCreate", "didCreate", n => n, e.code2ProtocolConverter.asDidCreateFilesParams);
      }
      doSend(e, n) {
        let r = this._client.middleware.workspace;
        return r?.didCreateFiles ? r.didCreateFiles(e, n) : n(e);
      }
    };
  fn.DidCreateFilesFeature = Am;
  var Dm = class extends ic {
    constructor(e) {
      super(e, Pn.workspace.onDidRenameFiles, Rr.DidRenameFilesNotification.type, "didRename", "didRename", n => n.oldUri, e.code2ProtocolConverter.asDidRenameFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = Pn.workspace.onWillRenameFiles(this.willRename, this)), super.register(e);
    }
    willRename(e) {
      e.waitUntil(this.cacheFileTypes(e, n => n.oldUri));
    }
    doSend(e, n) {
      this.clearFileTypeCache();
      let r = this._client.middleware.workspace;
      return r?.didRenameFiles ? r.didRenameFiles(e, n) : n(e);
    }
  };
  fn.DidRenameFilesFeature = Dm;
  var wm = class extends ic {
    constructor(e) {
      super(e, Pn.workspace.onDidDeleteFiles, Rr.DidDeleteFilesNotification.type, "didDelete", "didDelete", n => n, e.code2ProtocolConverter.asDidDeleteFilesParams);
    }
    register(e) {
      this._willListener || (this._willListener = Pn.workspace.onWillDeleteFiles(this.willDelete, this)), super.register(e);
    }
    willDelete(e) {
      e.waitUntil(this.cacheFileTypes(e, n => n));
    }
    doSend(e, n) {
      this.clearFileTypeCache();
      let r = this._client.middleware.workspace;
      return r?.didDeleteFiles ? r.didDeleteFiles(e, n) : n(e);
    }
  };
  fn.DidDeleteFilesFeature = wm;
  var aa = class extends oa {
      constructor(e, n, r, i, o, a, s) {
        super(e, n, r, i, o), this._requestType = r, this._accessUri = a, this._createParams = s;
      }
      async send(e) {
        let n = this.waitUntil(e);
        e.waitUntil(n);
      }
      async waitUntil(e) {
        let n = await this.filter(e, this._accessUri);
        if (n.files.length) {
          let r = i => this._client.sendRequest(this._requestType, this._createParams(i), i.token).then(this._client.protocol2CodeConverter.asWorkspaceEdit);
          return this.doSend(n, r);
        } else return;
      }
    },
    xm = class extends aa {
      constructor(e) {
        super(e, Pn.workspace.onWillCreateFiles, Rr.WillCreateFilesRequest.type, "willCreate", "willCreate", n => n, e.code2ProtocolConverter.asWillCreateFilesParams);
      }
      doSend(e, n) {
        let r = this._client.middleware.workspace;
        return r?.willCreateFiles ? r.willCreateFiles(e, n) : n(e);
      }
    };
  fn.WillCreateFilesFeature = xm;
  var Mm = class extends aa {
    constructor(e) {
      super(e, Pn.workspace.onWillRenameFiles, Rr.WillRenameFilesRequest.type, "willRename", "willRename", n => n.oldUri, e.code2ProtocolConverter.asWillRenameFilesParams);
    }
    doSend(e, n) {
      let r = this._client.middleware.workspace;
      return r?.willRenameFiles ? r.willRenameFiles(e, n) : n(e);
    }
  };
  fn.WillRenameFilesFeature = Mm;
  var Pm = class extends aa {
    constructor(e) {
      super(e, Pn.workspace.onWillDeleteFiles, Rr.WillDeleteFilesRequest.type, "willDelete", "willDelete", n => n, e.code2ProtocolConverter.asWillDeleteFilesParams);
    }
    doSend(e, n) {
      let r = this._client.middleware.workspace;
      return r?.willDeleteFiles ? r.willDeleteFiles(e, n) : n(e);
    }
  };
  fn.WillDeleteFilesFeature = Pm;
});
var kh = f(oc => {
  "use strict";

  Object.defineProperty(oc, "__esModule", {
    value: !0
  });
  oc.LinkedEditingFeature = void 0;
  var X0 = require("vscode"),
    Lm = Re(),
    km = qe(),
    Fm = class extends km.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Lm.LinkedEditingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, km.ensure)((0, km.ensure)(e, "textDocument"), "linkedEditingRange");
        n.dynamicRegistration = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.linkedEditingRangeProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = {
            provideLinkedEditingRanges: (i, o, a) => {
              let s = this._client,
                c = (d, _, u) => s.sendRequest(Lm.LinkedEditingRangeRequest.type, s.code2ProtocolConverter.asTextDocumentPositionParams(d, _), u).then(p => u.isCancellationRequested ? null : s.protocol2CodeConverter.asLinkedEditingRanges(p, u), p => s.handleFailedRequest(Lm.LinkedEditingRangeRequest.type, u, p, null)),
                l = s.middleware;
              return l.provideLinkedEditingRange ? l.provideLinkedEditingRange(i, o, a, c) : c(i, o, a);
            }
          };
        return [this.registerProvider(n, r), r];
      }
      registerProvider(e, n) {
        return X0.languages.registerLinkedEditingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  oc.LinkedEditingFeature = Fm;
});
var Fh = f(ac => {
  "use strict";

  Object.defineProperty(ac, "__esModule", {
    value: !0
  });
  ac.TypeHierarchyFeature = void 0;
  var Z0 = require("vscode"),
    ii = Re(),
    Um = qe(),
    Bm = class {
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareTypeHierarchy(e, n, r) {
        let i = this.client,
          o = this.middleware,
          a = (s, c, l) => {
            let d = i.code2ProtocolConverter.asTextDocumentPositionParams(s, c);
            return i.sendRequest(ii.TypeHierarchyPrepareRequest.type, d, l).then(_ => l.isCancellationRequested ? null : i.protocol2CodeConverter.asTypeHierarchyItems(_, l), _ => i.handleFailedRequest(ii.TypeHierarchyPrepareRequest.type, l, _, null));
          };
        return o.prepareTypeHierarchy ? o.prepareTypeHierarchy(e, n, r, a) : a(e, n, r);
      }
      provideTypeHierarchySupertypes(e, n) {
        let r = this.client,
          i = this.middleware,
          o = (a, s) => {
            let c = {
              item: r.code2ProtocolConverter.asTypeHierarchyItem(a)
            };
            return r.sendRequest(ii.TypeHierarchySupertypesRequest.type, c, s).then(l => s.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(l, s), l => r.handleFailedRequest(ii.TypeHierarchySupertypesRequest.type, s, l, null));
          };
        return i.provideTypeHierarchySupertypes ? i.provideTypeHierarchySupertypes(e, n, o) : o(e, n);
      }
      provideTypeHierarchySubtypes(e, n) {
        let r = this.client,
          i = this.middleware,
          o = (a, s) => {
            let c = {
              item: r.code2ProtocolConverter.asTypeHierarchyItem(a)
            };
            return r.sendRequest(ii.TypeHierarchySubtypesRequest.type, c, s).then(l => s.isCancellationRequested ? null : r.protocol2CodeConverter.asTypeHierarchyItems(l, s), l => r.handleFailedRequest(ii.TypeHierarchySubtypesRequest.type, s, l, null));
          };
        return i.provideTypeHierarchySubtypes ? i.provideTypeHierarchySubtypes(e, n, o) : o(e, n);
      }
    },
    qm = class extends Um.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ii.TypeHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, Um.ensure)((0, Um.ensure)(e, "textDocument"), "typeHierarchy");
        n.dynamicRegistration = !0;
      }
      initialize(e, n) {
        let [r, i] = this.getRegistration(n, e.typeHierarchyProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = this._client,
          r = new Bm(n);
        return [Z0.languages.registerTypeHierarchyProvider(n.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  ac.TypeHierarchyFeature = qm;
});
var Bh = f(cc => {
  "use strict";

  Object.defineProperty(cc, "__esModule", {
    value: !0
  });
  cc.InlineValueFeature = void 0;
  var Uh = require("vscode"),
    sc = Re(),
    sa = qe(),
    Gm = class extends sa.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, sc.InlineValueRequest.type);
      }
      fillClientCapabilities(e) {
        (0, sa.ensure)((0, sa.ensure)(e, "textDocument"), "inlineValue").dynamicRegistration = !0, (0, sa.ensure)((0, sa.ensure)(e, "workspace"), "inlineValue").refreshSupport = !0;
      }
      initialize(e, n) {
        this._client.onRequest(sc.InlineValueRefreshRequest.type, async () => {
          for (let o of this.getAllProviders()) o.onDidChangeInlineValues.fire();
        });
        let [r, i] = this.getRegistration(n, e.inlineValueProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = new Uh.EventEmitter(),
          i = {
            onDidChangeInlineValues: r.event,
            provideInlineValues: (o, a, s, c) => {
              let l = this._client,
                d = (u, p, g, S) => {
                  let T = {
                    textDocument: l.code2ProtocolConverter.asTextDocumentIdentifier(u),
                    range: l.code2ProtocolConverter.asRange(p),
                    context: l.code2ProtocolConverter.asInlineValueContext(g)
                  };
                  return l.sendRequest(sc.InlineValueRequest.type, T, S).then(N => S.isCancellationRequested ? null : l.protocol2CodeConverter.asInlineValues(N, S), N => l.handleFailedRequest(sc.InlineValueRequest.type, S, N, null));
                },
                _ = l.middleware;
              return _.provideInlineValues ? _.provideInlineValues(o, a, s, c, d) : d(o, a, s, c);
            }
          };
        return [this.registerProvider(n, i), {
          provider: i,
          onDidChangeInlineValues: r
        }];
      }
      registerProvider(e, n) {
        return Uh.languages.registerInlineValuesProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  cc.InlineValueFeature = Gm;
});
var Gh = f(lc => {
  "use strict";

  Object.defineProperty(lc, "__esModule", {
    value: !0
  });
  lc.InlayHintsFeature = void 0;
  var qh = require("vscode"),
    Hi = Re(),
    ca = qe(),
    Ym = class extends ca.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Hi.InlayHintRequest.type);
      }
      fillClientCapabilities(e) {
        let n = (0, ca.ensure)((0, ca.ensure)(e, "textDocument"), "inlayHint");
        n.dynamicRegistration = !0, n.resolveSupport = {
          properties: ["tooltip", "textEdits", "label.tooltip", "label.location", "label.command"]
        }, (0, ca.ensure)((0, ca.ensure)(e, "workspace"), "inlayHint").refreshSupport = !0;
      }
      initialize(e, n) {
        this._client.onRequest(Hi.InlayHintRefreshRequest.type, async () => {
          for (let o of this.getAllProviders()) o.onDidChangeInlayHints.fire();
        });
        let [r, i] = this.getRegistration(n, e.inlayHintProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let n = e.documentSelector,
          r = new qh.EventEmitter(),
          i = {
            onDidChangeInlayHints: r.event,
            provideInlayHints: (o, a, s) => {
              let c = this._client,
                l = async (_, u, p) => {
                  let g = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(_),
                    range: c.code2ProtocolConverter.asRange(u)
                  };
                  try {
                    let S = await c.sendRequest(Hi.InlayHintRequest.type, g, p);
                    return p.isCancellationRequested ? null : c.protocol2CodeConverter.asInlayHints(S, p);
                  } catch (S) {
                    return c.handleFailedRequest(Hi.InlayHintRequest.type, p, S, null);
                  }
                },
                d = c.middleware;
              return d.provideInlayHints ? d.provideInlayHints(o, a, s, l) : l(o, a, s);
            }
          };
        return i.resolveInlayHint = e.resolveProvider === !0 ? (o, a) => {
          let s = this._client,
            c = async (d, _) => {
              try {
                let u = await s.sendRequest(Hi.InlayHintResolveRequest.type, s.code2ProtocolConverter.asInlayHint(d), _);
                if (_.isCancellationRequested) return null;
                let p = s.protocol2CodeConverter.asInlayHint(u, _);
                return _.isCancellationRequested ? null : p;
              } catch (u) {
                return s.handleFailedRequest(Hi.InlayHintResolveRequest.type, _, u, null);
              }
            },
            l = s.middleware;
          return l.resolveInlayHint ? l.resolveInlayHint(o, a, c) : c(o, a);
        } : void 0, [this.registerProvider(n, i), {
          provider: i,
          onDidChangeInlayHints: r
        }];
      }
      registerProvider(e, n) {
        return qh.languages.registerInlayHintsProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), n);
      }
    };
  lc.InlayHintsFeature = Ym;
});