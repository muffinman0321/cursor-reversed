var jy = T(At => {
  "use strict";

  var DR = At && At.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    SR = At && At.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    PR = At && At.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && DR(t, e, r[i]);
        return SR(t, e), t;
      };
    })();
  Object.defineProperty(At, "__esModule", {
    value: !0
  });
  At.DocumentOnTypeFormattingFeature = At.DocumentRangeFormattingFeature = At.DocumentFormattingFeature = void 0;
  var aa = require("vscode"),
    hn = oe(),
    _f = PR(Le()),
    ur = me(),
    $i;
  (function (n) {
    function e(t) {
      let r = aa.workspace.getConfiguration("files", t);
      return {
        trimTrailingWhitespace: r.get("trimTrailingWhitespace"),
        trimFinalNewlines: r.get("trimFinalNewlines"),
        insertFinalNewline: r.get("insertFinalNewline")
      };
    }
    n.fromConfiguration = e;
  })($i || ($i = {}));
  var pf = class extends ur.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, hn.DocumentFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, ur.ensure)((0, ur.ensure)(e, "textDocument"), "formatting").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentFormattingProvider);
      r && this.register({
        id: _f.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentFormattingEdits: (i, s, o) => {
            let a = this._client,
              u = (f, h, p) => {
                let g = {
                  textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(f),
                  options: a.code2ProtocolConverter.asFormattingOptions(h, $i.fromConfiguration(f))
                };
                return a.sendRequest(hn.DocumentFormattingRequest.type, g, p).then(_ => p.isCancellationRequested ? null : a.protocol2CodeConverter.asTextEdits(_, p), _ => a.handleFailedRequest(hn.DocumentFormattingRequest.type, p, _, null));
              },
              l = a.middleware;
            return l.provideDocumentFormattingEdits ? l.provideDocumentFormattingEdits(i, s, o, u) : u(i, s, o);
          }
        };
      return [aa.languages.registerDocumentFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
    }
  };
  At.DocumentFormattingFeature = pf;
  var gf = class extends ur.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, hn.DocumentRangeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      let t = (0, ur.ensure)((0, ur.ensure)(e, "textDocument"), "rangeFormatting");
      t.dynamicRegistration = !0, t.rangesSupport = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentRangeFormattingProvider);
      r && this.register({
        id: _f.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentRangeFormattingEdits: (i, s, o, a) => {
            let u = this._client,
              l = (h, p, g, _) => {
                let y = {
                  textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h),
                  range: u.code2ProtocolConverter.asRange(p),
                  options: u.code2ProtocolConverter.asFormattingOptions(g, $i.fromConfiguration(h))
                };
                return u.sendRequest(hn.DocumentRangeFormattingRequest.type, y, _).then(D => _.isCancellationRequested ? null : u.protocol2CodeConverter.asTextEdits(D, _), D => u.handleFailedRequest(hn.DocumentRangeFormattingRequest.type, _, D, null));
              },
              f = u.middleware;
            return f.provideDocumentRangeFormattingEdits ? f.provideDocumentRangeFormattingEdits(i, s, o, a, l) : l(i, s, o, a);
          }
        };
      return e.rangesSupport && (r.provideDocumentRangesFormattingEdits = (i, s, o, a) => {
        let u = this._client,
          l = (h, p, g, _) => {
            let y = {
              textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h),
              ranges: u.code2ProtocolConverter.asRanges(p),
              options: u.code2ProtocolConverter.asFormattingOptions(g, $i.fromConfiguration(h))
            };
            return u.sendRequest(hn.DocumentRangesFormattingRequest.type, y, _).then(D => _.isCancellationRequested ? null : u.protocol2CodeConverter.asTextEdits(D, _), D => u.handleFailedRequest(hn.DocumentRangesFormattingRequest.type, _, D, null));
          },
          f = u.middleware;
        return f.provideDocumentRangesFormattingEdits ? f.provideDocumentRangesFormattingEdits(i, s, o, a, l) : l(i, s, o, a);
      }), [aa.languages.registerDocumentRangeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
    }
  };
  At.DocumentRangeFormattingFeature = gf;
  var mf = class extends ur.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, hn.DocumentOnTypeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, ur.ensure)((0, ur.ensure)(e, "textDocument"), "onTypeFormatting").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentOnTypeFormattingProvider);
      r && this.register({
        id: _f.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideOnTypeFormattingEdits: (s, o, a, u, l) => {
            let f = this._client,
              h = (g, _, y, D, E) => {
                let C = {
                  textDocument: f.code2ProtocolConverter.asTextDocumentIdentifier(g),
                  position: f.code2ProtocolConverter.asPosition(_),
                  ch: y,
                  options: f.code2ProtocolConverter.asFormattingOptions(D, $i.fromConfiguration(g))
                };
                return f.sendRequest(hn.DocumentOnTypeFormattingRequest.type, C, E).then(I => E.isCancellationRequested ? null : f.protocol2CodeConverter.asTextEdits(I, E), I => f.handleFailedRequest(hn.DocumentOnTypeFormattingRequest.type, E, I, null));
              },
              p = f.middleware;
            return p.provideOnTypeFormattingEdits ? p.provideOnTypeFormattingEdits(s, o, a, u, l, h) : h(s, o, a, u, l);
          }
        },
        i = e.moreTriggerCharacter || [];
      return [aa.languages.registerOnTypeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, e.firstTriggerCharacter, ...i), r];
    }
  };
  At.DocumentOnTypeFormattingFeature = mf;
});
var Ay = T(Nn => {
  "use strict";

  var RR = Nn && Nn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    TR = Nn && Nn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Ly = Nn && Nn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && RR(t, e, r[i]);
        return TR(t, e), t;
      };
    })();
  Object.defineProperty(Nn, "__esModule", {
    value: !0
  });
  Nn.RenameFeature = void 0;
  var OR = require("vscode"),
    Zr = oe(),
    ER = Ly(Le()),
    Fy = Ly(Zt()),
    yf = me(),
    vf = class extends yf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Zr.RenameRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, yf.ensure)((0, yf.ensure)(e, "textDocument"), "rename");
        t.dynamicRegistration = !0, t.prepareSupport = !0, t.prepareSupportDefaultBehavior = Zr.PrepareSupportDefaultBehavior.Identifier, t.honorsChangeAnnotations = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.renameProvider);
        r && (Fy.boolean(e.renameProvider) && (r.prepareProvider = !1), this.register({
          id: ER.generateUuid(),
          registerOptions: r
        }));
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideRenameEdits: (i, s, o, a) => {
              let u = this._client,
                l = async (h, p, g, _) => {
                  let y = {
                      textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h),
                      position: u.code2ProtocolConverter.asPosition(p),
                      newName: g
                    },
                    D = null;
                  try {
                    D = await u.sendRequest(Zr.RenameRequest.type, y, _);
                  } catch (C) {
                    return u.handleFailedRequest(Zr.RenameRequest.type, _, C, null, !1);
                  }
                  if (_.isCancellationRequested || D === null) return null;
                  let E = await u.protocol2CodeConverter.asWorkspaceEdit(D, _);
                  if (_.isCancellationRequested) return null;
                  if (!u.validateWorkspaceEdit(D)) throw new Error("The rename edit returned from the server is not valid anymore and cannot be applied.");
                  return E;
                },
                f = u.middleware;
              return f.provideRenameEdits ? f.provideRenameEdits(i, s, o, a, l) : l(i, s, o, a);
            },
            prepareRename: e.prepareProvider ? (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => {
                  let g = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(f),
                    position: a.code2ProtocolConverter.asPosition(h)
                  };
                  return a.sendRequest(Zr.PrepareRenameRequest.type, g, p).then(_ => p.isCancellationRequested ? null : Zr.Range.is(_) ? a.protocol2CodeConverter.asRange(_) : this.isDefaultBehavior(_) ? _.defaultBehavior === !0 ? null : Promise.reject(new Error("The element can't be renamed.")) : _ && Zr.Range.is(_.range) ? {
                    range: a.protocol2CodeConverter.asRange(_.range),
                    placeholder: _.placeholder
                  } : Promise.reject(new Error("The element can't be renamed.")), _ => {
                    throw typeof _.message == "string" ? new Error(_.message) : new Error("The element can't be renamed.");
                  });
                },
                l = a.middleware;
              return l.prepareRename ? l.prepareRename(i, s, o, u) : u(i, s, o);
            } : void 0
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return OR.languages.registerRenameProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
      isDefaultBehavior(e) {
        let t = e;
        return t && Fy.boolean(t.defaultBehavior);
      }
    };
  Nn.RenameFeature = vf;
});
var ky = T(jn => {
  "use strict";

  var qR = jn && jn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    xR = jn && jn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    MR = jn && jn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && qR(t, e, r[i]);
        return xR(t, e), t;
      };
    })();
  Object.defineProperty(jn, "__esModule", {
    value: !0
  });
  jn.DocumentLinkFeature = void 0;
  var IR = require("vscode"),
    Ms = oe(),
    bf = me(),
    NR = MR(Le()),
    Cf = class extends bf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Ms.DocumentLinkRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, bf.ensure)((0, bf.ensure)(e, "textDocument"), "documentLink");
        t.dynamicRegistration = !0, t.tooltipSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.documentLinkProvider);
        r && this.register({
          id: NR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDocumentLinks: (i, s) => {
              let o = this._client,
                a = (l, f) => o.sendRequest(Ms.DocumentLinkRequest.type, o.code2ProtocolConverter.asDocumentLinkParams(l), f).then(h => f.isCancellationRequested ? null : o.protocol2CodeConverter.asDocumentLinks(h, f), h => o.handleFailedRequest(Ms.DocumentLinkRequest.type, f, h, null)),
                u = o.middleware;
              return u.provideDocumentLinks ? u.provideDocumentLinks(i, s, a) : a(i, s);
            },
            resolveDocumentLink: e.resolveProvider ? (i, s) => {
              let o = this._client,
                a = (l, f) => o.sendRequest(Ms.DocumentLinkResolveRequest.type, o.code2ProtocolConverter.asDocumentLink(l), f).then(h => f.isCancellationRequested ? l : o.protocol2CodeConverter.asDocumentLink(h), h => o.handleFailedRequest(Ms.DocumentLinkResolveRequest.type, f, h, l)),
                u = o.middleware;
              return u.resolveDocumentLink ? u.resolveDocumentLink(i, s, a) : a(i, s);
            } : void 0
          };
        return [IR.languages.registerDocumentLinkProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  jn.DocumentLinkFeature = Cf;
});
var Hy = T(Fn => {
  "use strict";

  var jR = Fn && Fn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    FR = Fn && Fn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    LR = Fn && Fn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && jR(t, e, r[i]);
        return FR(t, e), t;
      };
    })();
  Object.defineProperty(Fn, "__esModule", {
    value: !0
  });
  Fn.ExecuteCommandFeature = void 0;
  var AR = require("vscode"),
    wf = oe(),
    kR = LR(Le()),
    $y = me(),
    Df = class {
      _client;
      _commands;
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
        return wf.ExecuteCommandRequest.type;
      }
      fillClientCapabilities(e) {
        (0, $y.ensure)((0, $y.ensure)(e, "workspace"), "executeCommand").dynamicRegistration = !0;
      }
      initialize(e) {
        e.executeCommandProvider && this.register({
          id: kR.generateUuid(),
          registerOptions: Object.assign({}, e.executeCommandProvider)
        });
      }
      register(e) {
        let t = this._client,
          r = t.middleware,
          i = (s, o) => {
            let a = {
              command: s,
              arguments: o
            };
            return t.sendRequest(wf.ExecuteCommandRequest.type, a).then(void 0, u => t.handleFailedRequest(wf.ExecuteCommandRequest.type, void 0, u, void 0));
          };
        if (e.registerOptions.commands) {
          let s = [];
          for (let o of e.registerOptions.commands) s.push(AR.commands.registerCommand(o, (...a) => r.executeCommand ? r.executeCommand(o, a, i) : i(o, a)));
          this._commands.set(e.id, s);
        }
      }
      unregister(e) {
        let t = this._commands.get(e);
        t && (this._commands.delete(e), t.forEach(r => r.dispose()));
      }
      clear() {
        this._commands.forEach(e => {
          e.forEach(t => t.dispose());
        }), this._commands.clear();
      }
    };
  Fn.ExecuteCommandFeature = Df;
});
var Wy = T(ca => {
  "use strict";

  Object.defineProperty(ca, "__esModule", {
    value: !0
  });
  ca.FoldingRangeFeature = void 0;
  var Uy = require("vscode"),
    ei = oe(),
    Is = me(),
    Sf = class extends Is.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ei.FoldingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Is.ensure)((0, Is.ensure)(e, "textDocument"), "foldingRange");
        t.dynamicRegistration = !0, t.rangeLimit = 5e3, t.lineFoldingOnly = !0, t.foldingRangeKind = {
          valueSet: [ei.FoldingRangeKind.Comment, ei.FoldingRangeKind.Imports, ei.FoldingRangeKind.Region]
        }, t.foldingRange = {
          collapsedText: !1
        }, (0, Is.ensure)((0, Is.ensure)(e, "workspace"), "foldingRange").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(ei.FoldingRangeRefreshRequest.type, async () => {
          for (let s of this.getAllProviders()) s.onDidChangeFoldingRange.fire();
        });
        let [r, i] = this.getRegistration(t, e.foldingRangeProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = new Uy.EventEmitter(),
          i = {
            onDidChangeFoldingRanges: r.event,
            provideFoldingRanges: (s, o, a) => {
              let u = this._client,
                l = (h, p, g) => {
                  let _ = {
                    textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h)
                  };
                  return u.sendRequest(ei.FoldingRangeRequest.type, _, g).then(y => g.isCancellationRequested ? null : u.protocol2CodeConverter.asFoldingRanges(y, g), y => u.handleFailedRequest(ei.FoldingRangeRequest.type, g, y, null));
                },
                f = u.middleware;
              return f.provideFoldingRanges ? f.provideFoldingRanges(s, o, a, l) : l(s, o, a);
            }
          };
        return [Uy.languages.registerFoldingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), i), {
          provider: i,
          onDidChangeFoldingRange: r
        }];
      }
    };
  ca.FoldingRangeFeature = Sf;
});
var zy = T(ua => {
  "use strict";

  Object.defineProperty(ua, "__esModule", {
    value: !0
  });
  ua.DeclarationFeature = void 0;
  var $R = require("vscode"),
    Pf = oe(),
    Rf = me(),
    Tf = class extends Rf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Pf.DeclarationRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Rf.ensure)((0, Rf.ensure)(e, "textDocument"), "declaration");
        t.dynamicRegistration = !0, t.linkSupport = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.declarationProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDeclaration: (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => a.sendRequest(Pf.DeclarationRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, h), p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDeclarationResult(g, p), g => a.handleFailedRequest(Pf.DeclarationRequest.type, p, g, null)),
                l = a.middleware;
              return l.provideDeclaration ? l.provideDeclaration(i, s, o, u) : u(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return $R.languages.registerDeclarationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ua.DeclarationFeature = Tf;
});
var Ky = T(la => {
  "use strict";

  Object.defineProperty(la, "__esModule", {
    value: !0
  });
  la.SelectionRangeFeature = void 0;
  var HR = require("vscode"),
    Of = oe(),
    Ef = me(),
    qf = class extends Ef.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Of.SelectionRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ef.ensure)((0, Ef.ensure)(e, "textDocument"), "selectionRange");
        t.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.selectionRangeProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideSelectionRanges: (i, s, o) => {
              let a = this._client,
                u = async (f, h, p) => {
                  let g = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(f),
                    positions: a.code2ProtocolConverter.asPositionsSync(h, p)
                  };
                  return a.sendRequest(Of.SelectionRangeRequest.type, g, p).then(_ => p.isCancellationRequested ? null : a.protocol2CodeConverter.asSelectionRanges(_, p), _ => a.handleFailedRequest(Of.SelectionRangeRequest.type, p, _, null));
                },
                l = a.middleware;
              return l.provideSelectionRanges ? l.provideSelectionRanges(i, s, o, u) : u(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return HR.languages.registerSelectionRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  la.SelectionRangeFeature = qf;
});
var By = T(da => {
  "use strict";

  Object.defineProperty(da, "__esModule", {
    value: !0
  });
  da.CallHierarchyFeature = void 0;
  var UR = require("vscode"),
    ti = oe(),
    xf = me(),
    Mf = class {
      client;
      middleware;
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareCallHierarchy(e, t, r) {
        let i = this.client,
          s = this.middleware,
          o = (a, u, l) => {
            let f = i.code2ProtocolConverter.asTextDocumentPositionParams(a, u);
            return i.sendRequest(ti.CallHierarchyPrepareRequest.type, f, l).then(h => l.isCancellationRequested ? null : i.protocol2CodeConverter.asCallHierarchyItems(h, l), h => i.handleFailedRequest(ti.CallHierarchyPrepareRequest.type, l, h, null));
          };
        return s.prepareCallHierarchy ? s.prepareCallHierarchy(e, t, r, o) : o(e, t, r);
      }
      provideCallHierarchyIncomingCalls(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let u = {
              item: r.code2ProtocolConverter.asCallHierarchyItem(o)
            };
            return r.sendRequest(ti.CallHierarchyIncomingCallsRequest.type, u, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyIncomingCalls(l, a), l => r.handleFailedRequest(ti.CallHierarchyIncomingCallsRequest.type, a, l, null));
          };
        return i.provideCallHierarchyIncomingCalls ? i.provideCallHierarchyIncomingCalls(e, t, s) : s(e, t);
      }
      provideCallHierarchyOutgoingCalls(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let u = {
              item: r.code2ProtocolConverter.asCallHierarchyItem(o)
            };
            return r.sendRequest(ti.CallHierarchyOutgoingCallsRequest.type, u, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyOutgoingCalls(l, a), l => r.handleFailedRequest(ti.CallHierarchyOutgoingCallsRequest.type, a, l, null));
          };
        return i.provideCallHierarchyOutgoingCalls ? i.provideCallHierarchyOutgoingCalls(e, t, s) : s(e, t);
      }
    },
    If = class extends xf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ti.CallHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let t = e,
          r = (0, xf.ensure)((0, xf.ensure)(t, "textDocument"), "callHierarchy");
        r.dynamicRegistration = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.callHierarchyProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = this._client,
          r = new Mf(t);
        return [UR.languages.registerCallHierarchyProvider(this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  da.CallHierarchyFeature = If;
});
var Gy = T(Ln => {
  "use strict";

  var WR = Ln && Ln.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    zR = Ln && Ln.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Vy = Ln && Ln.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && WR(t, e, r[i]);
        return zR(t, e), t;
      };
    })();
  Object.defineProperty(Ln, "__esModule", {
    value: !0
  });
  Ln.SemanticTokensFeature = void 0;
  var fa = Vy(require("vscode")),
    ue = oe(),
    Ns = me(),
    KR = Vy(Zt()),
    Nf = class extends Ns.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ue.SemanticTokensRegistrationType.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ns.ensure)((0, Ns.ensure)(e, "textDocument"), "semanticTokens");
        t.dynamicRegistration = !0, t.tokenTypes = [ue.SemanticTokenTypes.namespace, ue.SemanticTokenTypes.type, ue.SemanticTokenTypes.class, ue.SemanticTokenTypes.enum, ue.SemanticTokenTypes.interface, ue.SemanticTokenTypes.struct, ue.SemanticTokenTypes.typeParameter, ue.SemanticTokenTypes.parameter, ue.SemanticTokenTypes.variable, ue.SemanticTokenTypes.property, ue.SemanticTokenTypes.enumMember, ue.SemanticTokenTypes.event, ue.SemanticTokenTypes.function, ue.SemanticTokenTypes.method, ue.SemanticTokenTypes.macro, ue.SemanticTokenTypes.keyword, ue.SemanticTokenTypes.comment, ue.SemanticTokenTypes.string, ue.SemanticTokenTypes.number, ue.SemanticTokenTypes.regexp, ue.SemanticTokenTypes.operator, ue.SemanticTokenTypes.decorator, ue.SemanticTokenTypes.label], t.tokenModifiers = [ue.SemanticTokenModifiers.declaration, ue.SemanticTokenModifiers.definition, ue.SemanticTokenModifiers.readonly, ue.SemanticTokenModifiers.static, ue.SemanticTokenModifiers.deprecated, ue.SemanticTokenModifiers.abstract, ue.SemanticTokenModifiers.async, ue.SemanticTokenModifiers.modification, ue.SemanticTokenModifiers.documentation, ue.SemanticTokenModifiers.defaultLibrary], t.formats = [ue.TokenFormat.Relative], t.requests = {
          range: !0,
          full: {
            delta: !0
          }
        }, t.multilineTokenSupport = !1, t.overlappingTokenSupport = !1, t.serverCancelSupport = !0, t.augmentsSyntaxTokens = !0, (0, Ns.ensure)((0, Ns.ensure)(e, "workspace"), "semanticTokens").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(ue.SemanticTokensRefreshRequest.type, async () => {
          for (let o of this.getAllProviders()) o.onDidChangeSemanticTokensEmitter.fire();
        });
        let [i, s] = this.getRegistration(t, e.semanticTokensProvider);
        !i || !s || this.register({
          id: i,
          registerOptions: s
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = KR.boolean(e.full) ? e.full : e.full !== void 0,
          i = e.full !== void 0 && typeof e.full != "boolean" && e.full.delta === !0,
          s = new fa.EventEmitter(),
          o = r ? {
            onDidChangeSemanticTokens: s.event,
            provideDocumentSemanticTokens: (g, _) => {
              let y = this._client,
                D = y.middleware,
                E = (C, I) => {
                  let k = {
                    textDocument: y.code2ProtocolConverter.asTextDocumentIdentifier(C)
                  };
                  return y.sendRequest(ue.SemanticTokensRequest.type, k, I).then(j => I.isCancellationRequested ? null : y.protocol2CodeConverter.asSemanticTokens(j, I), j => y.handleFailedRequest(ue.SemanticTokensRequest.type, I, j, null));
                };
              return D.provideDocumentSemanticTokens ? D.provideDocumentSemanticTokens(g, _, E) : E(g, _);
            },
            provideDocumentSemanticTokensEdits: i ? (g, _, y) => {
              let D = this._client,
                E = D.middleware,
                C = (I, k, j) => {
                  let ne = {
                    textDocument: D.code2ProtocolConverter.asTextDocumentIdentifier(I),
                    previousResultId: k
                  };
                  return D.sendRequest(ue.SemanticTokensDeltaRequest.type, ne, j).then(async de => j.isCancellationRequested ? null : ue.SemanticTokens.is(de) ? await D.protocol2CodeConverter.asSemanticTokens(de, j) : await D.protocol2CodeConverter.asSemanticTokensEdits(de, j), de => D.handleFailedRequest(ue.SemanticTokensDeltaRequest.type, j, de, null));
                };
              return E.provideDocumentSemanticTokensEdits ? E.provideDocumentSemanticTokensEdits(g, _, y, C) : C(g, _, y);
            } : void 0
          } : void 0,
          u = e.range === !0 ? {
            onDidChangeSemanticTokens: s.event,
            provideDocumentRangeSemanticTokens: (g, _, y) => {
              let D = this._client,
                E = D.middleware,
                C = (I, k, j) => {
                  let ne = {
                    textDocument: D.code2ProtocolConverter.asTextDocumentIdentifier(I),
                    range: D.code2ProtocolConverter.asRange(k)
                  };
                  return D.sendRequest(ue.SemanticTokensRangeRequest.type, ne, j).then(de => j.isCancellationRequested ? null : D.protocol2CodeConverter.asSemanticTokens(de, j), de => D.handleFailedRequest(ue.SemanticTokensRangeRequest.type, j, de, null));
                };
              return E.provideDocumentRangeSemanticTokens ? E.provideDocumentRangeSemanticTokens(g, _, y, C) : C(g, _, y);
            }
          } : void 0,
          l = [],
          f = this._client,
          h = f.protocol2CodeConverter.asSemanticTokensLegend(e.legend),
          p = f.protocol2CodeConverter.asDocumentSelector(t);
        return o !== void 0 && l.push(fa.languages.registerDocumentSemanticTokensProvider(p, o, h)), u !== void 0 && l.push(fa.languages.registerDocumentRangeSemanticTokensProvider(p, u, h)), [new fa.Disposable(() => l.forEach(g => g.dispose())), {
          range: u,
          full: o,
          onDidChangeSemanticTokensEmitter: s
        }];
      }
    };
  Ln.SemanticTokensFeature = Nf;
});