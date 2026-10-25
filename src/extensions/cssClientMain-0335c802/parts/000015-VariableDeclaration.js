var wy = T(Tn => {
  "use strict";

  var FP = Tn && Tn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    LP = Tn && Tn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    AP = Tn && Tn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && FP(t, e, r[i]);
        return LP(t, e), t;
      };
    })();
  Object.defineProperty(Tn, "__esModule", {
    value: !0
  });
  Tn.DefinitionFeature = void 0;
  var kP = require("vscode"),
    Hd = oe(),
    Ud = me(),
    $P = AP(Le()),
    Wd = class extends Ud.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Hd.DefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ud.ensure)((0, Ud.ensure)(e, "textDocument"), "definition");
        t.dynamicRegistration = !0, t.linkSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.definitionProvider);
        r && this.register({
          id: $P.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDefinition: (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => a.sendRequest(Hd.DefinitionRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, h), p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(g, p), g => a.handleFailedRequest(Hd.DefinitionRequest.type, p, g, null)),
                l = a.middleware;
              return l.provideDefinition ? l.provideDefinition(i, s, o, u) : u(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return kP.languages.registerDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  Tn.DefinitionFeature = Wd;
});
var Sy = T(On => {
  "use strict";

  var HP = On && On.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    UP = On && On.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    WP = On && On.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && HP(t, e, r[i]);
        return UP(t, e), t;
      };
    })();
  Object.defineProperty(On, "__esModule", {
    value: !0
  });
  On.SignatureHelpFeature = void 0;
  var Dy = require("vscode"),
    Ts = oe(),
    zd = me(),
    zP = WP(Le()),
    Kd = class extends zd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Ts.SignatureHelpRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, zd.ensure)((0, zd.ensure)(e, "textDocument"), "signatureHelp");
        t.dynamicRegistration = !0, t.signatureInformation = {
          documentationFormat: [Ts.MarkupKind.Markdown, Ts.MarkupKind.PlainText]
        }, t.signatureInformation.parameterInformation = {
          labelOffsetSupport: !0
        }, t.signatureInformation.activeParameterSupport = !0, t.signatureInformation.noActiveParameterSupport = !0, t.contextSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.signatureHelpProvider);
        r && this.register({
          id: zP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = {
          provideSignatureHelp: (r, i, s, o) => {
            let a = this._client,
              u = (f, h, p, g) => a.sendRequest(Ts.SignatureHelpRequest.type, a.code2ProtocolConverter.asSignatureHelpParams(f, h, p), g).then(_ => g.isCancellationRequested ? null : a.protocol2CodeConverter.asSignatureHelp(_, g), _ => a.handleFailedRequest(Ts.SignatureHelpRequest.type, g, _, null)),
              l = a.middleware;
            return l.provideSignatureHelp ? l.provideSignatureHelp(r, i, o, s, u) : u(r, i, o, s);
          }
        };
        return [this.registerProvider(e, t), t];
      }
      registerProvider(e, t) {
        let r = this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector);
        if (e.retriggerCharacters === void 0) {
          let i = e.triggerCharacters || [];
          return Dy.languages.registerSignatureHelpProvider(r, t, ...i);
        } else {
          let i = {
            triggerCharacters: e.triggerCharacters || [],
            retriggerCharacters: e.retriggerCharacters || []
          };
          return Dy.languages.registerSignatureHelpProvider(r, t, i);
        }
      }
    };
  On.SignatureHelpFeature = Kd;
});
var Py = T(En => {
  "use strict";

  var KP = En && En.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    BP = En && En.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    VP = En && En.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && KP(t, e, r[i]);
        return BP(t, e), t;
      };
    })();
  Object.defineProperty(En, "__esModule", {
    value: !0
  });
  En.DocumentHighlightFeature = void 0;
  var GP = require("vscode"),
    Bd = oe(),
    Vd = me(),
    XP = VP(Le()),
    Gd = class extends Vd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Bd.DocumentHighlightRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Vd.ensure)((0, Vd.ensure)(e, "textDocument"), "documentHighlight").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.documentHighlightProvider);
        r && this.register({
          id: XP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDocumentHighlights: (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => a.sendRequest(Bd.DocumentHighlightRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, h), p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDocumentHighlights(g, p), g => a.handleFailedRequest(Bd.DocumentHighlightRequest.type, p, g, null)),
                l = a.middleware;
              return l.provideDocumentHighlights ? l.provideDocumentHighlights(i, s, o, u) : u(i, s, o);
            }
          };
        return [GP.languages.registerDocumentHighlightProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  En.DocumentHighlightFeature = Gd;
});
var Qd = T(St => {
  "use strict";

  var JP = St && St.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    QP = St && St.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    YP = St && St.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && JP(t, e, r[i]);
        return QP(t, e), t;
      };
    })();
  Object.defineProperty(St, "__esModule", {
    value: !0
  });
  St.DocumentSymbolFeature = St.SupportedSymbolTags = St.SupportedSymbolKinds = void 0;
  var ZP = require("vscode"),
    Pe = oe(),
    Xd = me(),
    eR = YP(Le());
  St.SupportedSymbolKinds = [Pe.SymbolKind.File, Pe.SymbolKind.Module, Pe.SymbolKind.Namespace, Pe.SymbolKind.Package, Pe.SymbolKind.Class, Pe.SymbolKind.Method, Pe.SymbolKind.Property, Pe.SymbolKind.Field, Pe.SymbolKind.Constructor, Pe.SymbolKind.Enum, Pe.SymbolKind.Interface, Pe.SymbolKind.Function, Pe.SymbolKind.Variable, Pe.SymbolKind.Constant, Pe.SymbolKind.String, Pe.SymbolKind.Number, Pe.SymbolKind.Boolean, Pe.SymbolKind.Array, Pe.SymbolKind.Object, Pe.SymbolKind.Key, Pe.SymbolKind.Null, Pe.SymbolKind.EnumMember, Pe.SymbolKind.Struct, Pe.SymbolKind.Event, Pe.SymbolKind.Operator, Pe.SymbolKind.TypeParameter];
  St.SupportedSymbolTags = [Pe.SymbolTag.Deprecated];
  var Jd = class extends Xd.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, Pe.DocumentSymbolRequest.type);
    }
    fillClientCapabilities(e) {
      let t = (0, Xd.ensure)((0, Xd.ensure)(e, "textDocument"), "documentSymbol");
      t.dynamicRegistration = !0, t.symbolKind = {
        valueSet: St.SupportedSymbolKinds
      }, t.hierarchicalDocumentSymbolSupport = !0, t.tagSupport = {
        valueSet: St.SupportedSymbolTags
      }, t.labelSupport = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentSymbolProvider);
      r && this.register({
        id: eR.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentSymbols: (s, o) => {
            let a = this._client,
              u = async (f, h) => {
                try {
                  let p = await a.sendRequest(Pe.DocumentSymbolRequest.type, a.code2ProtocolConverter.asDocumentSymbolParams(f), h);
                  if (h.isCancellationRequested || p === void 0 || p === null) return null;
                  if (p.length === 0) return [];
                  {
                    let g = p[0];
                    return Pe.DocumentSymbol.is(g) ? await a.protocol2CodeConverter.asDocumentSymbols(p, h) : await a.protocol2CodeConverter.asSymbolInformations(p, h);
                  }
                } catch (p) {
                  return a.handleFailedRequest(Pe.DocumentSymbolRequest.type, h, p, null);
                }
              },
              l = a.middleware;
            return l.provideDocumentSymbols ? l.provideDocumentSymbols(s, o, u) : u(s, o);
          }
        },
        i = e.label !== void 0 ? {
          label: e.label
        } : void 0;
      return [ZP.languages.registerDocumentSymbolProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, i), r];
    }
  };
  St.DocumentSymbolFeature = Jd;
});
var Ty = T(qn => {
  "use strict";

  var tR = qn && qn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    nR = qn && qn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    rR = qn && qn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && tR(t, e, r[i]);
        return nR(t, e), t;
      };
    })();
  Object.defineProperty(qn, "__esModule", {
    value: !0
  });
  qn.WorkspaceSymbolFeature = void 0;
  var iR = require("vscode"),
    Os = oe(),
    Yd = me(),
    Ry = Qd(),
    sR = rR(Le()),
    Zd = class extends Yd.WorkspaceFeature {
      constructor(e) {
        super(e, Os.WorkspaceSymbolRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Yd.ensure)((0, Yd.ensure)(e, "workspace"), "symbol");
        t.dynamicRegistration = !0, t.symbolKind = {
          valueSet: Ry.SupportedSymbolKinds
        }, t.tagSupport = {
          valueSet: Ry.SupportedSymbolTags
        }, t.resolveSupport = {
          properties: ["location.range"]
        };
      }
      initialize(e) {
        e.workspaceSymbolProvider && this.register({
          id: sR.generateUuid(),
          registerOptions: e.workspaceSymbolProvider === !0 ? {
            workDoneProgress: !1
          } : e.workspaceSymbolProvider
        });
      }
      registerLanguageProvider(e) {
        let t = {
          provideWorkspaceSymbols: (r, i) => {
            let s = this._client,
              o = (u, l) => s.sendRequest(Os.WorkspaceSymbolRequest.type, {
                query: u
              }, l).then(f => l.isCancellationRequested ? null : s.protocol2CodeConverter.asSymbolInformations(f, l), f => s.handleFailedRequest(Os.WorkspaceSymbolRequest.type, l, f, null)),
              a = s.middleware;
            return a.provideWorkspaceSymbols ? a.provideWorkspaceSymbols(r, i, o) : o(r, i);
          },
          resolveWorkspaceSymbol: e.resolveProvider === !0 ? (r, i) => {
            let s = this._client,
              o = (u, l) => s.sendRequest(Os.WorkspaceSymbolResolveRequest.type, s.code2ProtocolConverter.asWorkspaceSymbol(u), l).then(f => l.isCancellationRequested ? null : s.protocol2CodeConverter.asSymbolInformation(f), f => s.handleFailedRequest(Os.WorkspaceSymbolResolveRequest.type, l, f, null)),
              a = s.middleware;
            return a.resolveWorkspaceSymbol ? a.resolveWorkspaceSymbol(r, i, o) : o(r, i);
          } : void 0
        };
        return [iR.languages.registerWorkspaceSymbolProvider(t), t];
      }
    };
  qn.WorkspaceSymbolFeature = Zd;
});
var Oy = T(xn => {
  "use strict";

  var oR = xn && xn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    aR = xn && xn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    cR = xn && xn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && oR(t, e, r[i]);
        return aR(t, e), t;
      };
    })();
  Object.defineProperty(xn, "__esModule", {
    value: !0
  });
  xn.ReferencesFeature = void 0;
  var uR = require("vscode"),
    ef = oe(),
    tf = me(),
    lR = cR(Le()),
    nf = class extends tf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ef.ReferencesRequest.type);
      }
      fillClientCapabilities(e) {
        (0, tf.ensure)((0, tf.ensure)(e, "textDocument"), "references").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.referencesProvider);
        r && this.register({
          id: lR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideReferences: (i, s, o, a) => {
              let u = this._client,
                l = (h, p, g, _) => u.sendRequest(ef.ReferencesRequest.type, u.code2ProtocolConverter.asReferenceParams(h, p, g), _).then(y => _.isCancellationRequested ? null : u.protocol2CodeConverter.asReferences(y, _), y => u.handleFailedRequest(ef.ReferencesRequest.type, _, y, null)),
                f = u.middleware;
              return f.provideReferences ? f.provideReferences(i, s, o, a, l) : l(i, s, o, a);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return uR.languages.registerReferenceProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  xn.ReferencesFeature = nf;
});
var Ey = T(ia => {
  "use strict";

  Object.defineProperty(ia, "__esModule", {
    value: !0
  });
  ia.TypeDefinitionFeature = void 0;
  var dR = require("vscode"),
    rf = oe(),
    Es = me(),
    sf = class extends Es.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, rf.TypeDefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Es.ensure)((0, Es.ensure)(e, "textDocument"), "typeDefinition").dynamicRegistration = !0;
        let t = (0, Es.ensure)((0, Es.ensure)(e, "textDocument"), "typeDefinition");
        t.dynamicRegistration = !0, t.linkSupport = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.typeDefinitionProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideTypeDefinition: (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => a.sendRequest(rf.TypeDefinitionRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, h), p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(g, p), g => a.handleFailedRequest(rf.TypeDefinitionRequest.type, p, g, null)),
                l = a.middleware;
              return l.provideTypeDefinition ? l.provideTypeDefinition(i, s, o, u) : u(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return dR.languages.registerTypeDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ia.TypeDefinitionFeature = sf;
});
var qy = T(sa => {
  "use strict";

  Object.defineProperty(sa, "__esModule", {
    value: !0
  });
  sa.ImplementationFeature = void 0;
  var fR = require("vscode"),
    of = oe(),
    af = me(),
    cf = class extends af.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, of.ImplementationRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, af.ensure)((0, af.ensure)(e, "textDocument"), "implementation");
        t.dynamicRegistration = !0, t.linkSupport = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.implementationProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideImplementation: (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => a.sendRequest(of.ImplementationRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, h), p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(g, p), g => a.handleFailedRequest(of.ImplementationRequest.type, p, g, null)),
                l = a.middleware;
              return l.provideImplementation ? l.provideImplementation(i, s, o, u) : u(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return fR.languages.registerImplementationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  sa.ImplementationFeature = cf;
});
var xy = T(oa => {
  "use strict";

  Object.defineProperty(oa, "__esModule", {
    value: !0
  });
  oa.ColorProviderFeature = void 0;
  var hR = require("vscode"),
    qs = oe(),
    uf = me(),
    lf = class extends uf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, qs.DocumentColorRequest.type);
      }
      fillClientCapabilities(e) {
        (0, uf.ensure)((0, uf.ensure)(e, "textDocument"), "colorProvider").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let [r, i] = this.getRegistration(t, e.colorProvider);
        !r || !i || this.register({
          id: r,
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideColorPresentations: (i, s, o) => {
              let a = this._client,
                u = (f, h, p) => {
                  let g = {
                    color: f,
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(h.document),
                    range: a.code2ProtocolConverter.asRange(h.range)
                  };
                  return a.sendRequest(qs.ColorPresentationRequest.type, g, p).then(_ => p.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorPresentations(_, p), _ => a.handleFailedRequest(qs.ColorPresentationRequest.type, p, _, null));
                },
                l = a.middleware;
              return l.provideColorPresentations ? l.provideColorPresentations(i, s, o, u) : u(i, s, o);
            },
            provideDocumentColors: (i, s) => {
              let o = this._client,
                a = (l, f) => {
                  let h = {
                    textDocument: o.code2ProtocolConverter.asTextDocumentIdentifier(l)
                  };
                  return o.sendRequest(qs.DocumentColorRequest.type, h, f).then(p => f.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorInformations(p, f), p => o.handleFailedRequest(qs.DocumentColorRequest.type, f, p, null));
                },
                u = o.middleware;
              return u.provideDocumentColors ? u.provideDocumentColors(i, s, a) : a(i, s);
            }
          };
        return [hR.languages.registerColorProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  oa.ColorProviderFeature = lf;
});
var My = T(Mn => {
  "use strict";

  var pR = Mn && Mn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    gR = Mn && Mn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    mR = Mn && Mn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && pR(t, e, r[i]);
        return gR(t, e), t;
      };
    })();
  Object.defineProperty(Mn, "__esModule", {
    value: !0
  });
  Mn.CodeActionFeature = void 0;
  var _R = require("vscode"),
    Pt = oe(),
    yR = mR(Le()),
    df = me(),
    ff = class extends df.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Pt.CodeActionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, df.ensure)((0, df.ensure)(e, "textDocument"), "codeAction");
        t.dynamicRegistration = !0, t.isPreferredSupport = !0, t.disabledSupport = !0, t.dataSupport = !0, t.resolveSupport = {
          properties: ["edit", "command"]
        }, t.codeActionLiteralSupport = {
          codeActionKind: {
            valueSet: [Pt.CodeActionKind.Empty, Pt.CodeActionKind.QuickFix, Pt.CodeActionKind.Refactor, Pt.CodeActionKind.RefactorExtract, Pt.CodeActionKind.RefactorInline, Pt.CodeActionKind.RefactorMove, Pt.CodeActionKind.RefactorRewrite, Pt.CodeActionKind.Source, Pt.CodeActionKind.SourceOrganizeImports, Pt.CodeActionKind.Notebook]
          }
        }, t.honorsChangeAnnotations = !0, t.documentationSupport = !0, t.tagSupport = {
          valueSet: [Pt.CodeActionTag.LLMGenerated]
        };
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.codeActionProvider);
        r && this.register({
          id: yR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideCodeActions: (i, s, o, a) => {
              let u = this._client,
                l = async (h, p, g, _) => {
                  let y = {
                    textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(h),
                    range: u.code2ProtocolConverter.asRange(p),
                    context: u.code2ProtocolConverter.asCodeActionContextSync(g)
                  };
                  return u.sendRequest(Pt.CodeActionRequest.type, y, _).then(D => _.isCancellationRequested || D === null || D === void 0 ? null : u.protocol2CodeConverter.asCodeActionResult(D, _), D => u.handleFailedRequest(Pt.CodeActionRequest.type, _, D, null));
                },
                f = u.middleware;
              return f.provideCodeActions ? f.provideCodeActions(i, s, o, a, l) : l(i, s, o, a);
            },
            resolveCodeAction: e.resolveProvider ? (i, s) => {
              let o = this._client,
                a = this._client.middleware,
                u = async (l, f) => o.sendRequest(Pt.CodeActionResolveRequest.type, o.code2ProtocolConverter.asCodeActionSync(l), f).then(h => f.isCancellationRequested ? l : o.protocol2CodeConverter.asCodeAction(h, f), h => o.handleFailedRequest(Pt.CodeActionResolveRequest.type, f, h, l));
              return a.resolveCodeAction ? a.resolveCodeAction(i, s, u) : u(i, s);
            } : void 0
          };
        return [_R.languages.registerCodeActionsProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, this.getMetadata(e)), r];
      }
      getMetadata(e) {
        if (!(e.codeActionKinds === void 0 && e.documentation === void 0)) return {
          providedCodeActionKinds: this._client.protocol2CodeConverter.asCodeActionKinds(e.codeActionKinds),
          documentation: this._client.protocol2CodeConverter.asCodeActionDocumentations(e.documentation)
        };
      }
    };
  Mn.CodeActionFeature = ff;
});
var Ny = T(In => {
  "use strict";

  var vR = In && In.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    bR = In && In.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    CR = In && In.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && vR(t, e, r[i]);
        return bR(t, e), t;
      };
    })();
  Object.defineProperty(In, "__esModule", {
    value: !0
  });
  In.CodeLensFeature = void 0;
  var Iy = require("vscode"),
    ki = oe(),
    wR = CR(Le()),
    xs = me(),
    hf = class extends xs.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ki.CodeLensRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, xs.ensure)((0, xs.ensure)(e, "textDocument"), "codeLens");
        t.dynamicRegistration = !0, t.resolveSupport = {
          properties: ["command"]
        }, (0, xs.ensure)((0, xs.ensure)(e, "workspace"), "codeLens").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(ki.CodeLensRefreshRequest.type, async () => {
          for (let s of this.getAllProviders()) s.onDidChangeCodeLensEmitter.fire();
        });
        let i = this.getRegistrationOptions(t, e.codeLensProvider);
        i && this.register({
          id: wR.generateUuid(),
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = new Iy.EventEmitter(),
          i = {
            onDidChangeCodeLenses: r.event,
            provideCodeLenses: (s, o) => {
              let a = this._client,
                u = (f, h) => a.sendRequest(ki.CodeLensRequest.type, a.code2ProtocolConverter.asCodeLensParams(f), h).then(p => h.isCancellationRequested ? null : a.protocol2CodeConverter.asCodeLenses(p, h), p => a.handleFailedRequest(ki.CodeLensRequest.type, h, p, null)),
                l = a.middleware;
              return l.provideCodeLenses ? l.provideCodeLenses(s, o, u) : u(s, o);
            },
            resolveCodeLens: e.resolveProvider ? (s, o) => {
              let a = this._client,
                u = (f, h) => a.sendRequest(ki.CodeLensResolveRequest.type, a.code2ProtocolConverter.asCodeLens(f), h).then(p => h.isCancellationRequested ? f : a.protocol2CodeConverter.asCodeLens(p), p => a.handleFailedRequest(ki.CodeLensResolveRequest.type, h, p, f)),
                l = a.middleware;
              return l.resolveCodeLens ? l.resolveCodeLens(s, o, u) : u(s, o);
            } : void 0
          };
        return [Iy.languages.registerCodeLensProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), i), {
          provider: i,
          onDidChangeCodeLensEmitter: r
        }];
      }
    };
  In.CodeLensFeature = hf;
});