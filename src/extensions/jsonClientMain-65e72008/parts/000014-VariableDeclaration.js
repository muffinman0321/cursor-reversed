var R_ = I(Rn => {
  "use strict";

  var QP = Rn && Rn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    YP = Rn && Rn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ZP = Rn && Rn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && QP(t, e, r[i]);
        return YP(t, e), t;
      };
    })();
  Object.defineProperty(Rn, "__esModule", {
    value: !0
  });
  Rn.DefinitionFeature = void 0;
  var eR = require("vscode"),
    Wd = ae(),
    zd = ye(),
    tR = ZP(Fe()),
    Kd = class extends zd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Wd.DefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, zd.ensure)((0, zd.ensure)(e, "textDocument"), "definition");
        t.dynamicRegistration = !0, t.linkSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.definitionProvider);
        r && this.register({
          id: tR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDefinition: (i, s, o) => {
              let a = this._client,
                c = (d, h, p) => a.sendRequest(Wd.DefinitionRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(m, p), m => a.handleFailedRequest(Wd.DefinitionRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideDefinition ? l.provideDefinition(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return eR.languages.registerDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  Rn.DefinitionFeature = Kd;
});
var O_ = I(Tn => {
  "use strict";

  var nR = Tn && Tn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    rR = Tn && Tn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    iR = Tn && Tn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && nR(t, e, r[i]);
        return rR(t, e), t;
      };
    })();
  Object.defineProperty(Tn, "__esModule", {
    value: !0
  });
  Tn.SignatureHelpFeature = void 0;
  var T_ = require("vscode"),
    Os = ae(),
    Bd = ye(),
    sR = iR(Fe()),
    Gd = class extends Bd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Os.SignatureHelpRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Bd.ensure)((0, Bd.ensure)(e, "textDocument"), "signatureHelp");
        t.dynamicRegistration = !0, t.signatureInformation = {
          documentationFormat: [Os.MarkupKind.Markdown, Os.MarkupKind.PlainText]
        }, t.signatureInformation.parameterInformation = {
          labelOffsetSupport: !0
        }, t.signatureInformation.activeParameterSupport = !0, t.signatureInformation.noActiveParameterSupport = !0, t.contextSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.signatureHelpProvider);
        r && this.register({
          id: sR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = {
          provideSignatureHelp: (r, i, s, o) => {
            let a = this._client,
              c = (d, h, p, m) => a.sendRequest(Os.SignatureHelpRequest.type, a.code2ProtocolConverter.asSignatureHelpParams(d, h, p), m).then(g => m.isCancellationRequested ? null : a.protocol2CodeConverter.asSignatureHelp(g, m), g => a.handleFailedRequest(Os.SignatureHelpRequest.type, m, g, null)),
              l = a.middleware;
            return l.provideSignatureHelp ? l.provideSignatureHelp(r, i, o, s, c) : c(r, i, o, s);
          }
        };
        return [this.registerProvider(e, t), t];
      }
      registerProvider(e, t) {
        let r = this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector);
        if (e.retriggerCharacters === void 0) {
          let i = e.triggerCharacters || [];
          return T_.languages.registerSignatureHelpProvider(r, t, ...i);
        } else {
          let i = {
            triggerCharacters: e.triggerCharacters || [],
            retriggerCharacters: e.retriggerCharacters || []
          };
          return T_.languages.registerSignatureHelpProvider(r, t, i);
        }
      }
    };
  Tn.SignatureHelpFeature = Gd;
});
var E_ = I(On => {
  "use strict";

  var oR = On && On.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    aR = On && On.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    cR = On && On.__importStar || (function () {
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
  Object.defineProperty(On, "__esModule", {
    value: !0
  });
  On.DocumentHighlightFeature = void 0;
  var uR = require("vscode"),
    Vd = ae(),
    Xd = ye(),
    lR = cR(Fe()),
    Jd = class extends Xd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Vd.DocumentHighlightRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Xd.ensure)((0, Xd.ensure)(e, "textDocument"), "documentHighlight").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.documentHighlightProvider);
        r && this.register({
          id: lR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDocumentHighlights: (i, s, o) => {
              let a = this._client,
                c = (d, h, p) => a.sendRequest(Vd.DocumentHighlightRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDocumentHighlights(m, p), m => a.handleFailedRequest(Vd.DocumentHighlightRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideDocumentHighlights ? l.provideDocumentHighlights(i, s, o, c) : c(i, s, o);
            }
          };
        return [uR.languages.registerDocumentHighlightProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  On.DocumentHighlightFeature = Jd;
});
var Zd = I(Pt => {
  "use strict";

  var dR = Pt && Pt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    fR = Pt && Pt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    hR = Pt && Pt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && dR(t, e, r[i]);
        return fR(t, e), t;
      };
    })();
  Object.defineProperty(Pt, "__esModule", {
    value: !0
  });
  Pt.DocumentSymbolFeature = Pt.SupportedSymbolTags = Pt.SupportedSymbolKinds = void 0;
  var pR = require("vscode"),
    De = ae(),
    Qd = ye(),
    gR = hR(Fe());
  Pt.SupportedSymbolKinds = [De.SymbolKind.File, De.SymbolKind.Module, De.SymbolKind.Namespace, De.SymbolKind.Package, De.SymbolKind.Class, De.SymbolKind.Method, De.SymbolKind.Property, De.SymbolKind.Field, De.SymbolKind.Constructor, De.SymbolKind.Enum, De.SymbolKind.Interface, De.SymbolKind.Function, De.SymbolKind.Variable, De.SymbolKind.Constant, De.SymbolKind.String, De.SymbolKind.Number, De.SymbolKind.Boolean, De.SymbolKind.Array, De.SymbolKind.Object, De.SymbolKind.Key, De.SymbolKind.Null, De.SymbolKind.EnumMember, De.SymbolKind.Struct, De.SymbolKind.Event, De.SymbolKind.Operator, De.SymbolKind.TypeParameter];
  Pt.SupportedSymbolTags = [De.SymbolTag.Deprecated];
  var Yd = class extends Qd.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, De.DocumentSymbolRequest.type);
    }
    fillClientCapabilities(e) {
      let t = (0, Qd.ensure)((0, Qd.ensure)(e, "textDocument"), "documentSymbol");
      t.dynamicRegistration = !0, t.symbolKind = {
        valueSet: Pt.SupportedSymbolKinds
      }, t.hierarchicalDocumentSymbolSupport = !0, t.tagSupport = {
        valueSet: Pt.SupportedSymbolTags
      }, t.labelSupport = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentSymbolProvider);
      r && this.register({
        id: gR.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentSymbols: (s, o) => {
            let a = this._client,
              c = async (d, h) => {
                try {
                  let p = await a.sendRequest(De.DocumentSymbolRequest.type, a.code2ProtocolConverter.asDocumentSymbolParams(d), h);
                  if (h.isCancellationRequested || p === void 0 || p === null) return null;
                  if (p.length === 0) return [];
                  {
                    let m = p[0];
                    return De.DocumentSymbol.is(m) ? await a.protocol2CodeConverter.asDocumentSymbols(p, h) : await a.protocol2CodeConverter.asSymbolInformations(p, h);
                  }
                } catch (p) {
                  return a.handleFailedRequest(De.DocumentSymbolRequest.type, h, p, null);
                }
              },
              l = a.middleware;
            return l.provideDocumentSymbols ? l.provideDocumentSymbols(s, o, c) : c(s, o);
          }
        },
        i = e.label !== void 0 ? {
          label: e.label
        } : void 0;
      return [pR.languages.registerDocumentSymbolProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, i), r];
    }
  };
  Pt.DocumentSymbolFeature = Yd;
});
var q_ = I(En => {
  "use strict";

  var mR = En && En.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    yR = En && En.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    _R = En && En.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && mR(t, e, r[i]);
        return yR(t, e), t;
      };
    })();
  Object.defineProperty(En, "__esModule", {
    value: !0
  });
  En.WorkspaceSymbolFeature = void 0;
  var vR = require("vscode"),
    Es = ae(),
    ef = ye(),
    x_ = Zd(),
    bR = _R(Fe()),
    tf = class extends ef.WorkspaceFeature {
      constructor(e) {
        super(e, Es.WorkspaceSymbolRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, ef.ensure)((0, ef.ensure)(e, "workspace"), "symbol");
        t.dynamicRegistration = !0, t.symbolKind = {
          valueSet: x_.SupportedSymbolKinds
        }, t.tagSupport = {
          valueSet: x_.SupportedSymbolTags
        }, t.resolveSupport = {
          properties: ["location.range"]
        };
      }
      initialize(e) {
        e.workspaceSymbolProvider && this.register({
          id: bR.generateUuid(),
          registerOptions: e.workspaceSymbolProvider === !0 ? {
            workDoneProgress: !1
          } : e.workspaceSymbolProvider
        });
      }
      registerLanguageProvider(e) {
        let t = {
          provideWorkspaceSymbols: (r, i) => {
            let s = this._client,
              o = (c, l) => s.sendRequest(Es.WorkspaceSymbolRequest.type, {
                query: c
              }, l).then(d => l.isCancellationRequested ? null : s.protocol2CodeConverter.asSymbolInformations(d, l), d => s.handleFailedRequest(Es.WorkspaceSymbolRequest.type, l, d, null)),
              a = s.middleware;
            return a.provideWorkspaceSymbols ? a.provideWorkspaceSymbols(r, i, o) : o(r, i);
          },
          resolveWorkspaceSymbol: e.resolveProvider === !0 ? (r, i) => {
            let s = this._client,
              o = (c, l) => s.sendRequest(Es.WorkspaceSymbolResolveRequest.type, s.code2ProtocolConverter.asWorkspaceSymbol(c), l).then(d => l.isCancellationRequested ? null : s.protocol2CodeConverter.asSymbolInformation(d), d => s.handleFailedRequest(Es.WorkspaceSymbolResolveRequest.type, l, d, null)),
              a = s.middleware;
            return a.resolveWorkspaceSymbol ? a.resolveWorkspaceSymbol(r, i, o) : o(r, i);
          } : void 0
        };
        return [vR.languages.registerWorkspaceSymbolProvider(t), t];
      }
    };
  En.WorkspaceSymbolFeature = tf;
});
var M_ = I(xn => {
  "use strict";

  var CR = xn && xn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    wR = xn && xn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    SR = xn && xn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && CR(t, e, r[i]);
        return wR(t, e), t;
      };
    })();
  Object.defineProperty(xn, "__esModule", {
    value: !0
  });
  xn.ReferencesFeature = void 0;
  var DR = require("vscode"),
    nf = ae(),
    rf = ye(),
    PR = SR(Fe()),
    sf = class extends rf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, nf.ReferencesRequest.type);
      }
      fillClientCapabilities(e) {
        (0, rf.ensure)((0, rf.ensure)(e, "textDocument"), "references").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.referencesProvider);
        r && this.register({
          id: PR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideReferences: (i, s, o, a) => {
              let c = this._client,
                l = (h, p, m, g) => c.sendRequest(nf.ReferencesRequest.type, c.code2ProtocolConverter.asReferenceParams(h, p, m), g).then(y => g.isCancellationRequested ? null : c.protocol2CodeConverter.asReferences(y, g), y => c.handleFailedRequest(nf.ReferencesRequest.type, g, y, null)),
                d = c.middleware;
              return d.provideReferences ? d.provideReferences(i, s, o, a, l) : l(i, s, o, a);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return DR.languages.registerReferenceProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  xn.ReferencesFeature = sf;
});
var I_ = I(oa => {
  "use strict";

  Object.defineProperty(oa, "__esModule", {
    value: !0
  });
  oa.TypeDefinitionFeature = void 0;
  var RR = require("vscode"),
    of = ae(),
    xs = ye(),
    af = class extends xs.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, of.TypeDefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        (0, xs.ensure)((0, xs.ensure)(e, "textDocument"), "typeDefinition").dynamicRegistration = !0;
        let t = (0, xs.ensure)((0, xs.ensure)(e, "textDocument"), "typeDefinition");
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
                c = (d, h, p) => a.sendRequest(of.TypeDefinitionRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(m, p), m => a.handleFailedRequest(of.TypeDefinitionRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideTypeDefinition ? l.provideTypeDefinition(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return RR.languages.registerTypeDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  oa.TypeDefinitionFeature = af;
});
var j_ = I(aa => {
  "use strict";

  Object.defineProperty(aa, "__esModule", {
    value: !0
  });
  aa.ImplementationFeature = void 0;
  var TR = require("vscode"),
    cf = ae(),
    uf = ye(),
    lf = class extends uf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, cf.ImplementationRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, uf.ensure)((0, uf.ensure)(e, "textDocument"), "implementation");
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
                c = (d, h, p) => a.sendRequest(cf.ImplementationRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(m, p), m => a.handleFailedRequest(cf.ImplementationRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideImplementation ? l.provideImplementation(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return TR.languages.registerImplementationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  aa.ImplementationFeature = lf;
});
var N_ = I(ca => {
  "use strict";

  Object.defineProperty(ca, "__esModule", {
    value: !0
  });
  ca.ColorProviderFeature = void 0;
  var OR = require("vscode"),
    qs = ae(),
    df = ye(),
    ff = class extends df.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, qs.DocumentColorRequest.type);
      }
      fillClientCapabilities(e) {
        (0, df.ensure)((0, df.ensure)(e, "textDocument"), "colorProvider").dynamicRegistration = !0;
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
                c = (d, h, p) => {
                  let m = {
                    color: d,
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(h.document),
                    range: a.code2ProtocolConverter.asRange(h.range)
                  };
                  return a.sendRequest(qs.ColorPresentationRequest.type, m, p).then(g => p.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorPresentations(g, p), g => a.handleFailedRequest(qs.ColorPresentationRequest.type, p, g, null));
                },
                l = a.middleware;
              return l.provideColorPresentations ? l.provideColorPresentations(i, s, o, c) : c(i, s, o);
            },
            provideDocumentColors: (i, s) => {
              let o = this._client,
                a = (l, d) => {
                  let h = {
                    textDocument: o.code2ProtocolConverter.asTextDocumentIdentifier(l)
                  };
                  return o.sendRequest(qs.DocumentColorRequest.type, h, d).then(p => d.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorInformations(p, d), p => o.handleFailedRequest(qs.DocumentColorRequest.type, d, p, null));
                },
                c = o.middleware;
              return c.provideDocumentColors ? c.provideDocumentColors(i, s, a) : a(i, s);
            }
          };
        return [OR.languages.registerColorProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  ca.ColorProviderFeature = ff;
});
var F_ = I(qn => {
  "use strict";

  var ER = qn && qn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    xR = qn && qn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    qR = qn && qn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && ER(t, e, r[i]);
        return xR(t, e), t;
      };
    })();
  Object.defineProperty(qn, "__esModule", {
    value: !0
  });
  qn.CodeActionFeature = void 0;
  var MR = require("vscode"),
    Rt = ae(),
    IR = qR(Fe()),
    hf = ye(),
    pf = class extends hf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Rt.CodeActionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, hf.ensure)((0, hf.ensure)(e, "textDocument"), "codeAction");
        t.dynamicRegistration = !0, t.isPreferredSupport = !0, t.disabledSupport = !0, t.dataSupport = !0, t.resolveSupport = {
          properties: ["edit", "command"]
        }, t.codeActionLiteralSupport = {
          codeActionKind: {
            valueSet: [Rt.CodeActionKind.Empty, Rt.CodeActionKind.QuickFix, Rt.CodeActionKind.Refactor, Rt.CodeActionKind.RefactorExtract, Rt.CodeActionKind.RefactorInline, Rt.CodeActionKind.RefactorMove, Rt.CodeActionKind.RefactorRewrite, Rt.CodeActionKind.Source, Rt.CodeActionKind.SourceOrganizeImports, Rt.CodeActionKind.Notebook]
          }
        }, t.honorsChangeAnnotations = !0, t.documentationSupport = !0, t.tagSupport = {
          valueSet: [Rt.CodeActionTag.LLMGenerated]
        };
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.codeActionProvider);
        r && this.register({
          id: IR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideCodeActions: (i, s, o, a) => {
              let c = this._client,
                l = async (h, p, m, g) => {
                  let y = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(h),
                    range: c.code2ProtocolConverter.asRange(p),
                    context: c.code2ProtocolConverter.asCodeActionContextSync(m)
                  };
                  return c.sendRequest(Rt.CodeActionRequest.type, y, g).then(R => g.isCancellationRequested || R === null || R === void 0 ? null : c.protocol2CodeConverter.asCodeActionResult(R, g), R => c.handleFailedRequest(Rt.CodeActionRequest.type, g, R, null));
                },
                d = c.middleware;
              return d.provideCodeActions ? d.provideCodeActions(i, s, o, a, l) : l(i, s, o, a);
            },
            resolveCodeAction: e.resolveProvider ? (i, s) => {
              let o = this._client,
                a = this._client.middleware,
                c = async (l, d) => o.sendRequest(Rt.CodeActionResolveRequest.type, o.code2ProtocolConverter.asCodeActionSync(l), d).then(h => d.isCancellationRequested ? l : o.protocol2CodeConverter.asCodeAction(h, d), h => o.handleFailedRequest(Rt.CodeActionResolveRequest.type, d, h, l));
              return a.resolveCodeAction ? a.resolveCodeAction(i, s, c) : c(i, s);
            } : void 0
          };
        return [MR.languages.registerCodeActionsProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, this.getMetadata(e)), r];
      }
      getMetadata(e) {
        if (!(e.codeActionKinds === void 0 && e.documentation === void 0)) return {
          providedCodeActionKinds: this._client.protocol2CodeConverter.asCodeActionKinds(e.codeActionKinds),
          documentation: this._client.protocol2CodeConverter.asCodeActionDocumentations(e.documentation)
        };
      }
    };
  qn.CodeActionFeature = pf;
});
var A_ = I(Mn => {
  "use strict";

  var jR = Mn && Mn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    NR = Mn && Mn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    FR = Mn && Mn.__importStar || (function () {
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
        return NR(t, e), t;
      };
    })();
  Object.defineProperty(Mn, "__esModule", {
    value: !0
  });
  Mn.CodeLensFeature = void 0;
  var L_ = require("vscode"),
    ki = ae(),
    LR = FR(Fe()),
    Ms = ye(),
    gf = class extends Ms.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ki.CodeLensRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ms.ensure)((0, Ms.ensure)(e, "textDocument"), "codeLens");
        t.dynamicRegistration = !0, t.resolveSupport = {
          properties: ["command"]
        }, (0, Ms.ensure)((0, Ms.ensure)(e, "workspace"), "codeLens").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(ki.CodeLensRefreshRequest.type, async () => {
          for (let s of this.getAllProviders()) s.onDidChangeCodeLensEmitter.fire();
        });
        let i = this.getRegistrationOptions(t, e.codeLensProvider);
        i && this.register({
          id: LR.generateUuid(),
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = new L_.EventEmitter(),
          i = {
            onDidChangeCodeLenses: r.event,
            provideCodeLenses: (s, o) => {
              let a = this._client,
                c = (d, h) => a.sendRequest(ki.CodeLensRequest.type, a.code2ProtocolConverter.asCodeLensParams(d), h).then(p => h.isCancellationRequested ? null : a.protocol2CodeConverter.asCodeLenses(p, h), p => a.handleFailedRequest(ki.CodeLensRequest.type, h, p, null)),
                l = a.middleware;
              return l.provideCodeLenses ? l.provideCodeLenses(s, o, c) : c(s, o);
            },
            resolveCodeLens: e.resolveProvider ? (s, o) => {
              let a = this._client,
                c = (d, h) => a.sendRequest(ki.CodeLensResolveRequest.type, a.code2ProtocolConverter.asCodeLens(d), h).then(p => h.isCancellationRequested ? d : a.protocol2CodeConverter.asCodeLens(p), p => a.handleFailedRequest(ki.CodeLensResolveRequest.type, h, p, d)),
                l = a.middleware;
              return l.resolveCodeLens ? l.resolveCodeLens(s, o, c) : c(s, o);
            } : void 0
          };
        return [L_.languages.registerCodeLensProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), i), {
          provider: i,
          onDidChangeCodeLensEmitter: r
        }];
      }
    };
  Mn.CodeLensFeature = gf;
});