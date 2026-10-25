var __ = E(On => {
  "use strict";

  var UP = On && On.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    WP = On && On.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    zP = On && On.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && UP(t, e, r[i]);
        return WP(t, e), t;
      };
    })();
  Object.defineProperty(On, "__esModule", {
    value: !0
  });
  On.DefinitionFeature = void 0;
  var KP = require("vscode"),
    Fd = ue(),
    Ld = ye(),
    BP = zP(Ae()),
    Ad = class extends Ld.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Fd.DefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ld.ensure)((0, Ld.ensure)(e, "textDocument"), "definition");
        t.dynamicRegistration = !0, t.linkSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.definitionProvider);
        r && this.register({
          id: BP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDefinition: (i, s, o) => {
              let a = this._client,
                c = (f, p, h) => a.sendRequest(Fd.DefinitionRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(g, h), g => a.handleFailedRequest(Fd.DefinitionRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideDefinition ? u.provideDefinition(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return KP.languages.registerDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  On.DefinitionFeature = Ad;
});
var b_ = E(En => {
  "use strict";

  var VP = En && En.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    GP = En && En.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    XP = En && En.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && VP(t, e, r[i]);
        return GP(t, e), t;
      };
    })();
  Object.defineProperty(En, "__esModule", {
    value: !0
  });
  En.SignatureHelpFeature = void 0;
  var v_ = require("vscode"),
    Rs = ue(),
    kd = ye(),
    JP = XP(Ae()),
    $d = class extends kd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Rs.SignatureHelpRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, kd.ensure)((0, kd.ensure)(e, "textDocument"), "signatureHelp");
        t.dynamicRegistration = !0, t.signatureInformation = {
          documentationFormat: [Rs.MarkupKind.Markdown, Rs.MarkupKind.PlainText]
        }, t.signatureInformation.parameterInformation = {
          labelOffsetSupport: !0
        }, t.signatureInformation.activeParameterSupport = !0, t.signatureInformation.noActiveParameterSupport = !0, t.contextSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.signatureHelpProvider);
        r && this.register({
          id: JP.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = {
          provideSignatureHelp: (r, i, s, o) => {
            let a = this._client,
              c = (f, p, h, g) => a.sendRequest(Rs.SignatureHelpRequest.type, a.code2ProtocolConverter.asSignatureHelpParams(f, p, h), g).then(y => g.isCancellationRequested ? null : a.protocol2CodeConverter.asSignatureHelp(y, g), y => a.handleFailedRequest(Rs.SignatureHelpRequest.type, g, y, null)),
              u = a.middleware;
            return u.provideSignatureHelp ? u.provideSignatureHelp(r, i, o, s, c) : c(r, i, o, s);
          }
        };
        return [this.registerProvider(e, t), t];
      }
      registerProvider(e, t) {
        let r = this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector);
        if (e.retriggerCharacters === void 0) {
          let i = e.triggerCharacters || [];
          return v_.languages.registerSignatureHelpProvider(r, t, ...i);
        } else {
          let i = {
            triggerCharacters: e.triggerCharacters || [],
            retriggerCharacters: e.retriggerCharacters || []
          };
          return v_.languages.registerSignatureHelpProvider(r, t, i);
        }
      }
    };
  En.SignatureHelpFeature = $d;
});
var C_ = E(xn => {
  "use strict";

  var QP = xn && xn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    YP = xn && xn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ZP = xn && xn.__importStar || (function () {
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
  Object.defineProperty(xn, "__esModule", {
    value: !0
  });
  xn.DocumentHighlightFeature = void 0;
  var eR = require("vscode"),
    Hd = ue(),
    Ud = ye(),
    tR = ZP(Ae()),
    Wd = class extends Ud.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Hd.DocumentHighlightRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Ud.ensure)((0, Ud.ensure)(e, "textDocument"), "documentHighlight").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.documentHighlightProvider);
        r && this.register({
          id: tR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDocumentHighlights: (i, s, o) => {
              let a = this._client,
                c = (f, p, h) => a.sendRequest(Hd.DocumentHighlightRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asDocumentHighlights(g, h), g => a.handleFailedRequest(Hd.DocumentHighlightRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideDocumentHighlights ? u.provideDocumentHighlights(i, s, o, c) : c(i, s, o);
            }
          };
        return [eR.languages.registerDocumentHighlightProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  xn.DocumentHighlightFeature = Wd;
});
var Bd = E(Ot => {
  "use strict";

  var nR = Ot && Ot.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    rR = Ot && Ot.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    iR = Ot && Ot.__importStar || (function () {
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
  Object.defineProperty(Ot, "__esModule", {
    value: !0
  });
  Ot.DocumentSymbolFeature = Ot.SupportedSymbolTags = Ot.SupportedSymbolKinds = void 0;
  var sR = require("vscode"),
    Pe = ue(),
    zd = ye(),
    oR = iR(Ae());
  Ot.SupportedSymbolKinds = [Pe.SymbolKind.File, Pe.SymbolKind.Module, Pe.SymbolKind.Namespace, Pe.SymbolKind.Package, Pe.SymbolKind.Class, Pe.SymbolKind.Method, Pe.SymbolKind.Property, Pe.SymbolKind.Field, Pe.SymbolKind.Constructor, Pe.SymbolKind.Enum, Pe.SymbolKind.Interface, Pe.SymbolKind.Function, Pe.SymbolKind.Variable, Pe.SymbolKind.Constant, Pe.SymbolKind.String, Pe.SymbolKind.Number, Pe.SymbolKind.Boolean, Pe.SymbolKind.Array, Pe.SymbolKind.Object, Pe.SymbolKind.Key, Pe.SymbolKind.Null, Pe.SymbolKind.EnumMember, Pe.SymbolKind.Struct, Pe.SymbolKind.Event, Pe.SymbolKind.Operator, Pe.SymbolKind.TypeParameter];
  Ot.SupportedSymbolTags = [Pe.SymbolTag.Deprecated];
  var Kd = class extends zd.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, Pe.DocumentSymbolRequest.type);
    }
    fillClientCapabilities(e) {
      let t = (0, zd.ensure)((0, zd.ensure)(e, "textDocument"), "documentSymbol");
      t.dynamicRegistration = !0, t.symbolKind = {
        valueSet: Ot.SupportedSymbolKinds
      }, t.hierarchicalDocumentSymbolSupport = !0, t.tagSupport = {
        valueSet: Ot.SupportedSymbolTags
      }, t.labelSupport = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentSymbolProvider);
      r && this.register({
        id: oR.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentSymbols: (s, o) => {
            let a = this._client,
              c = async (f, p) => {
                try {
                  let h = await a.sendRequest(Pe.DocumentSymbolRequest.type, a.code2ProtocolConverter.asDocumentSymbolParams(f), p);
                  if (p.isCancellationRequested || h === void 0 || h === null) return null;
                  if (h.length === 0) return [];
                  {
                    let g = h[0];
                    return Pe.DocumentSymbol.is(g) ? await a.protocol2CodeConverter.asDocumentSymbols(h, p) : await a.protocol2CodeConverter.asSymbolInformations(h, p);
                  }
                } catch (h) {
                  return a.handleFailedRequest(Pe.DocumentSymbolRequest.type, p, h, null);
                }
              },
              u = a.middleware;
            return u.provideDocumentSymbols ? u.provideDocumentSymbols(s, o, c) : c(s, o);
          }
        },
        i = e.label !== void 0 ? {
          label: e.label
        } : void 0;
      return [sR.languages.registerDocumentSymbolProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, i), r];
    }
  };
  Ot.DocumentSymbolFeature = Kd;
});
var D_ = E(qn => {
  "use strict";

  var aR = qn && qn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    cR = qn && qn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    uR = qn && qn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && aR(t, e, r[i]);
        return cR(t, e), t;
      };
    })();
  Object.defineProperty(qn, "__esModule", {
    value: !0
  });
  qn.WorkspaceSymbolFeature = void 0;
  var lR = require("vscode"),
    Ts = ue(),
    Vd = ye(),
    w_ = Bd(),
    dR = uR(Ae()),
    Gd = class extends Vd.WorkspaceFeature {
      constructor(e) {
        super(e, Ts.WorkspaceSymbolRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Vd.ensure)((0, Vd.ensure)(e, "workspace"), "symbol");
        t.dynamicRegistration = !0, t.symbolKind = {
          valueSet: w_.SupportedSymbolKinds
        }, t.tagSupport = {
          valueSet: w_.SupportedSymbolTags
        }, t.resolveSupport = {
          properties: ["location.range"]
        };
      }
      initialize(e) {
        e.workspaceSymbolProvider && this.register({
          id: dR.generateUuid(),
          registerOptions: e.workspaceSymbolProvider === !0 ? {
            workDoneProgress: !1
          } : e.workspaceSymbolProvider
        });
      }
      registerLanguageProvider(e) {
        let t = {
          provideWorkspaceSymbols: (r, i) => {
            let s = this._client,
              o = (c, u) => s.sendRequest(Ts.WorkspaceSymbolRequest.type, {
                query: c
              }, u).then(f => u.isCancellationRequested ? null : s.protocol2CodeConverter.asSymbolInformations(f, u), f => s.handleFailedRequest(Ts.WorkspaceSymbolRequest.type, u, f, null)),
              a = s.middleware;
            return a.provideWorkspaceSymbols ? a.provideWorkspaceSymbols(r, i, o) : o(r, i);
          },
          resolveWorkspaceSymbol: e.resolveProvider === !0 ? (r, i) => {
            let s = this._client,
              o = (c, u) => s.sendRequest(Ts.WorkspaceSymbolResolveRequest.type, s.code2ProtocolConverter.asWorkspaceSymbol(c), u).then(f => u.isCancellationRequested ? null : s.protocol2CodeConverter.asSymbolInformation(f), f => s.handleFailedRequest(Ts.WorkspaceSymbolResolveRequest.type, u, f, null)),
              a = s.middleware;
            return a.resolveWorkspaceSymbol ? a.resolveWorkspaceSymbol(r, i, o) : o(r, i);
          } : void 0
        };
        return [lR.languages.registerWorkspaceSymbolProvider(t), t];
      }
    };
  qn.WorkspaceSymbolFeature = Gd;
});
var S_ = E(Mn => {
  "use strict";

  var fR = Mn && Mn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    hR = Mn && Mn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    pR = Mn && Mn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && fR(t, e, r[i]);
        return hR(t, e), t;
      };
    })();
  Object.defineProperty(Mn, "__esModule", {
    value: !0
  });
  Mn.ReferencesFeature = void 0;
  var gR = require("vscode"),
    Xd = ue(),
    Jd = ye(),
    mR = pR(Ae()),
    Qd = class extends Jd.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Xd.ReferencesRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Jd.ensure)((0, Jd.ensure)(e, "textDocument"), "references").dynamicRegistration = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.referencesProvider);
        r && this.register({
          id: mR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideReferences: (i, s, o, a) => {
              let c = this._client,
                u = (p, h, g, y) => c.sendRequest(Xd.ReferencesRequest.type, c.code2ProtocolConverter.asReferenceParams(p, h, g), y).then(_ => y.isCancellationRequested ? null : c.protocol2CodeConverter.asReferences(_, y), _ => c.handleFailedRequest(Xd.ReferencesRequest.type, y, _, null)),
                f = c.middleware;
              return f.provideReferences ? f.provideReferences(i, s, o, a, u) : u(i, s, o, a);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return gR.languages.registerReferenceProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  Mn.ReferencesFeature = Qd;
});
var P_ = E(na => {
  "use strict";

  Object.defineProperty(na, "__esModule", {
    value: !0
  });
  na.TypeDefinitionFeature = void 0;
  var yR = require("vscode"),
    Yd = ue(),
    Os = ye(),
    Zd = class extends Os.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Yd.TypeDefinitionRequest.type);
      }
      fillClientCapabilities(e) {
        (0, Os.ensure)((0, Os.ensure)(e, "textDocument"), "typeDefinition").dynamicRegistration = !0;
        let t = (0, Os.ensure)((0, Os.ensure)(e, "textDocument"), "typeDefinition");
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
                c = (f, p, h) => a.sendRequest(Yd.TypeDefinitionRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(g, h), g => a.handleFailedRequest(Yd.TypeDefinitionRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideTypeDefinition ? u.provideTypeDefinition(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return yR.languages.registerTypeDefinitionProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  na.TypeDefinitionFeature = Zd;
});
var R_ = E(ra => {
  "use strict";

  Object.defineProperty(ra, "__esModule", {
    value: !0
  });
  ra.ImplementationFeature = void 0;
  var _R = require("vscode"),
    ef = ue(),
    tf = ye(),
    nf = class extends tf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ef.ImplementationRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, tf.ensure)((0, tf.ensure)(e, "textDocument"), "implementation");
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
                c = (f, p, h) => a.sendRequest(ef.ImplementationRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asDefinitionResult(g, h), g => a.handleFailedRequest(ef.ImplementationRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideImplementation ? u.provideImplementation(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return _R.languages.registerImplementationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ra.ImplementationFeature = nf;
});
var T_ = E(ia => {
  "use strict";

  Object.defineProperty(ia, "__esModule", {
    value: !0
  });
  ia.ColorProviderFeature = void 0;
  var vR = require("vscode"),
    Es = ue(),
    rf = ye(),
    sf = class extends rf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Es.DocumentColorRequest.type);
      }
      fillClientCapabilities(e) {
        (0, rf.ensure)((0, rf.ensure)(e, "textDocument"), "colorProvider").dynamicRegistration = !0;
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
                c = (f, p, h) => {
                  let g = {
                    color: f,
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(p.document),
                    range: a.code2ProtocolConverter.asRange(p.range)
                  };
                  return a.sendRequest(Es.ColorPresentationRequest.type, g, h).then(y => h.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorPresentations(y, h), y => a.handleFailedRequest(Es.ColorPresentationRequest.type, h, y, null));
                },
                u = a.middleware;
              return u.provideColorPresentations ? u.provideColorPresentations(i, s, o, c) : c(i, s, o);
            },
            provideDocumentColors: (i, s) => {
              let o = this._client,
                a = (u, f) => {
                  let p = {
                    textDocument: o.code2ProtocolConverter.asTextDocumentIdentifier(u)
                  };
                  return o.sendRequest(Es.DocumentColorRequest.type, p, f).then(h => f.isCancellationRequested ? null : this._client.protocol2CodeConverter.asColorInformations(h, f), h => o.handleFailedRequest(Es.DocumentColorRequest.type, f, h, null));
                },
                c = o.middleware;
              return c.provideDocumentColors ? c.provideDocumentColors(i, s, a) : a(i, s);
            }
          };
        return [vR.languages.registerColorProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  ia.ColorProviderFeature = sf;
});
var O_ = E(In => {
  "use strict";

  var bR = In && In.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    CR = In && In.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    wR = In && In.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && bR(t, e, r[i]);
        return CR(t, e), t;
      };
    })();
  Object.defineProperty(In, "__esModule", {
    value: !0
  });
  In.CodeActionFeature = void 0;
  var DR = require("vscode"),
    Et = ue(),
    SR = wR(Ae()),
    of = ye(),
    af = class extends of.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Et.CodeActionRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, of.ensure)((0, of.ensure)(e, "textDocument"), "codeAction");
        t.dynamicRegistration = !0, t.isPreferredSupport = !0, t.disabledSupport = !0, t.dataSupport = !0, t.resolveSupport = {
          properties: ["edit", "command"]
        }, t.codeActionLiteralSupport = {
          codeActionKind: {
            valueSet: [Et.CodeActionKind.Empty, Et.CodeActionKind.QuickFix, Et.CodeActionKind.Refactor, Et.CodeActionKind.RefactorExtract, Et.CodeActionKind.RefactorInline, Et.CodeActionKind.RefactorMove, Et.CodeActionKind.RefactorRewrite, Et.CodeActionKind.Source, Et.CodeActionKind.SourceOrganizeImports, Et.CodeActionKind.Notebook]
          }
        }, t.honorsChangeAnnotations = !0, t.documentationSupport = !0, t.tagSupport = {
          valueSet: [Et.CodeActionTag.LLMGenerated]
        };
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.codeActionProvider);
        r && this.register({
          id: SR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideCodeActions: (i, s, o, a) => {
              let c = this._client,
                u = async (p, h, g, y) => {
                  let _ = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(p),
                    range: c.code2ProtocolConverter.asRange(h),
                    context: c.code2ProtocolConverter.asCodeActionContextSync(g)
                  };
                  return c.sendRequest(Et.CodeActionRequest.type, _, y).then(D => y.isCancellationRequested || D === null || D === void 0 ? null : c.protocol2CodeConverter.asCodeActionResult(D, y), D => c.handleFailedRequest(Et.CodeActionRequest.type, y, D, null));
                },
                f = c.middleware;
              return f.provideCodeActions ? f.provideCodeActions(i, s, o, a, u) : u(i, s, o, a);
            },
            resolveCodeAction: e.resolveProvider ? (i, s) => {
              let o = this._client,
                a = this._client.middleware,
                c = async (u, f) => o.sendRequest(Et.CodeActionResolveRequest.type, o.code2ProtocolConverter.asCodeActionSync(u), f).then(p => f.isCancellationRequested ? u : o.protocol2CodeConverter.asCodeAction(p, f), p => o.handleFailedRequest(Et.CodeActionResolveRequest.type, f, p, u));
              return a.resolveCodeAction ? a.resolveCodeAction(i, s, c) : c(i, s);
            } : void 0
          };
        return [DR.languages.registerCodeActionsProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, this.getMetadata(e)), r];
      }
      getMetadata(e) {
        if (!(e.codeActionKinds === void 0 && e.documentation === void 0)) return {
          providedCodeActionKinds: this._client.protocol2CodeConverter.asCodeActionKinds(e.codeActionKinds),
          documentation: this._client.protocol2CodeConverter.asCodeActionDocumentations(e.documentation)
        };
      }
    };
  In.CodeActionFeature = af;
});
var x_ = E(Nn => {
  "use strict";

  var PR = Nn && Nn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    RR = Nn && Nn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    TR = Nn && Nn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && PR(t, e, r[i]);
        return RR(t, e), t;
      };
    })();
  Object.defineProperty(Nn, "__esModule", {
    value: !0
  });
  Nn.CodeLensFeature = void 0;
  var E_ = require("vscode"),
    Ai = ue(),
    OR = TR(Ae()),
    xs = ye(),
    cf = class extends xs.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Ai.CodeLensRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, xs.ensure)((0, xs.ensure)(e, "textDocument"), "codeLens");
        t.dynamicRegistration = !0, t.resolveSupport = {
          properties: ["command"]
        }, (0, xs.ensure)((0, xs.ensure)(e, "workspace"), "codeLens").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(Ai.CodeLensRefreshRequest.type, async () => {
          for (let s of this.getAllProviders()) s.onDidChangeCodeLensEmitter.fire();
        });
        let i = this.getRegistrationOptions(t, e.codeLensProvider);
        i && this.register({
          id: OR.generateUuid(),
          registerOptions: i
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = new E_.EventEmitter(),
          i = {
            onDidChangeCodeLenses: r.event,
            provideCodeLenses: (s, o) => {
              let a = this._client,
                c = (f, p) => a.sendRequest(Ai.CodeLensRequest.type, a.code2ProtocolConverter.asCodeLensParams(f), p).then(h => p.isCancellationRequested ? null : a.protocol2CodeConverter.asCodeLenses(h, p), h => a.handleFailedRequest(Ai.CodeLensRequest.type, p, h, null)),
                u = a.middleware;
              return u.provideCodeLenses ? u.provideCodeLenses(s, o, c) : c(s, o);
            },
            resolveCodeLens: e.resolveProvider ? (s, o) => {
              let a = this._client,
                c = (f, p) => a.sendRequest(Ai.CodeLensResolveRequest.type, a.code2ProtocolConverter.asCodeLens(f), p).then(h => p.isCancellationRequested ? f : a.protocol2CodeConverter.asCodeLens(h), h => a.handleFailedRequest(Ai.CodeLensResolveRequest.type, p, h, f)),
                u = a.middleware;
              return u.resolveCodeLens ? u.resolveCodeLens(s, o, c) : c(s, o);
            } : void 0
          };
        return [E_.languages.registerCodeLensProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), i), {
          provider: i,
          onDidChangeCodeLensEmitter: r
        }];
      }
    };
  Nn.CodeLensFeature = cf;
});