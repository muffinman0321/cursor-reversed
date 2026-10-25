var k_ = I(At => {
  "use strict";

  var AR = At && At.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    kR = At && At.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    $R = At && At.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && AR(t, e, r[i]);
        return kR(t, e), t;
      };
    })();
  Object.defineProperty(At, "__esModule", {
    value: !0
  });
  At.DocumentOnTypeFormattingFeature = At.DocumentRangeFormattingFeature = At.DocumentFormattingFeature = void 0;
  var ua = require("vscode"),
    dn = ae(),
    vf = $R(Fe()),
    ur = ye(),
    $i;
  (function (n) {
    function e(t) {
      let r = ua.workspace.getConfiguration("files", t);
      return {
        trimTrailingWhitespace: r.get("trimTrailingWhitespace"),
        trimFinalNewlines: r.get("trimFinalNewlines"),
        insertFinalNewline: r.get("insertFinalNewline")
      };
    }
    n.fromConfiguration = e;
  })($i || ($i = {}));
  var mf = class extends ur.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, dn.DocumentFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, ur.ensure)((0, ur.ensure)(e, "textDocument"), "formatting").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentFormattingProvider);
      r && this.register({
        id: vf.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentFormattingEdits: (i, s, o) => {
            let a = this._client,
              c = (d, h, p) => {
                let m = {
                  textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(d),
                  options: a.code2ProtocolConverter.asFormattingOptions(h, $i.fromConfiguration(d))
                };
                return a.sendRequest(dn.DocumentFormattingRequest.type, m, p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asTextEdits(g, p), g => a.handleFailedRequest(dn.DocumentFormattingRequest.type, p, g, null));
              },
              l = a.middleware;
            return l.provideDocumentFormattingEdits ? l.provideDocumentFormattingEdits(i, s, o, c) : c(i, s, o);
          }
        };
      return [ua.languages.registerDocumentFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
    }
  };
  At.DocumentFormattingFeature = mf;
  var yf = class extends ur.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, dn.DocumentRangeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      let t = (0, ur.ensure)((0, ur.ensure)(e, "textDocument"), "rangeFormatting");
      t.dynamicRegistration = !0, t.rangesSupport = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentRangeFormattingProvider);
      r && this.register({
        id: vf.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentRangeFormattingEdits: (i, s, o, a) => {
            let c = this._client,
              l = (h, p, m, g) => {
                let y = {
                  textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(h),
                  range: c.code2ProtocolConverter.asRange(p),
                  options: c.code2ProtocolConverter.asFormattingOptions(m, $i.fromConfiguration(h))
                };
                return c.sendRequest(dn.DocumentRangeFormattingRequest.type, y, g).then(R => g.isCancellationRequested ? null : c.protocol2CodeConverter.asTextEdits(R, g), R => c.handleFailedRequest(dn.DocumentRangeFormattingRequest.type, g, R, null));
              },
              d = c.middleware;
            return d.provideDocumentRangeFormattingEdits ? d.provideDocumentRangeFormattingEdits(i, s, o, a, l) : l(i, s, o, a);
          }
        };
      return e.rangesSupport && (r.provideDocumentRangesFormattingEdits = (i, s, o, a) => {
        let c = this._client,
          l = (h, p, m, g) => {
            let y = {
              textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(h),
              ranges: c.code2ProtocolConverter.asRanges(p),
              options: c.code2ProtocolConverter.asFormattingOptions(m, $i.fromConfiguration(h))
            };
            return c.sendRequest(dn.DocumentRangesFormattingRequest.type, y, g).then(R => g.isCancellationRequested ? null : c.protocol2CodeConverter.asTextEdits(R, g), R => c.handleFailedRequest(dn.DocumentRangesFormattingRequest.type, g, R, null));
          },
          d = c.middleware;
        return d.provideDocumentRangesFormattingEdits ? d.provideDocumentRangesFormattingEdits(i, s, o, a, l) : l(i, s, o, a);
      }), [ua.languages.registerDocumentRangeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
    }
  };
  At.DocumentRangeFormattingFeature = yf;
  var _f = class extends ur.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, dn.DocumentOnTypeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, ur.ensure)((0, ur.ensure)(e, "textDocument"), "onTypeFormatting").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentOnTypeFormattingProvider);
      r && this.register({
        id: vf.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideOnTypeFormattingEdits: (s, o, a, c, l) => {
            let d = this._client,
              h = (m, g, y, R, T) => {
                let v = {
                  textDocument: d.code2ProtocolConverter.asTextDocumentIdentifier(m),
                  position: d.code2ProtocolConverter.asPosition(g),
                  ch: y,
                  options: d.code2ProtocolConverter.asFormattingOptions(R, $i.fromConfiguration(m))
                };
                return d.sendRequest(dn.DocumentOnTypeFormattingRequest.type, v, T).then(D => T.isCancellationRequested ? null : d.protocol2CodeConverter.asTextEdits(D, T), D => d.handleFailedRequest(dn.DocumentOnTypeFormattingRequest.type, T, D, null));
              },
              p = d.middleware;
            return p.provideOnTypeFormattingEdits ? p.provideOnTypeFormattingEdits(s, o, a, c, l, h) : h(s, o, a, c, l);
          }
        },
        i = e.moreTriggerCharacter || [];
      return [ua.languages.registerOnTypeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, e.firstTriggerCharacter, ...i), r];
    }
  };
  At.DocumentOnTypeFormattingFeature = _f;
});
var U_ = I(In => {
  "use strict";

  var HR = In && In.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    UR = In && In.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    H_ = In && In.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && HR(t, e, r[i]);
        return UR(t, e), t;
      };
    })();
  Object.defineProperty(In, "__esModule", {
    value: !0
  });
  In.RenameFeature = void 0;
  var WR = require("vscode"),
    Zr = ae(),
    zR = H_(Fe()),
    $_ = H_(Yt()),
    bf = ye(),
    Cf = class extends bf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Zr.RenameRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, bf.ensure)((0, bf.ensure)(e, "textDocument"), "rename");
        t.dynamicRegistration = !0, t.prepareSupport = !0, t.prepareSupportDefaultBehavior = Zr.PrepareSupportDefaultBehavior.Identifier, t.honorsChangeAnnotations = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.renameProvider);
        r && ($_.boolean(e.renameProvider) && (r.prepareProvider = !1), this.register({
          id: zR.generateUuid(),
          registerOptions: r
        }));
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideRenameEdits: (i, s, o, a) => {
              let c = this._client,
                l = async (h, p, m, g) => {
                  let y = {
                      textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(h),
                      position: c.code2ProtocolConverter.asPosition(p),
                      newName: m
                    },
                    R = null;
                  try {
                    R = await c.sendRequest(Zr.RenameRequest.type, y, g);
                  } catch (v) {
                    return c.handleFailedRequest(Zr.RenameRequest.type, g, v, null, !1);
                  }
                  if (g.isCancellationRequested || R === null) return null;
                  let T = await c.protocol2CodeConverter.asWorkspaceEdit(R, g);
                  if (g.isCancellationRequested) return null;
                  if (!c.validateWorkspaceEdit(R)) throw new Error("The rename edit returned from the server is not valid anymore and cannot be applied.");
                  return T;
                },
                d = c.middleware;
              return d.provideRenameEdits ? d.provideRenameEdits(i, s, o, a, l) : l(i, s, o, a);
            },
            prepareRename: e.prepareProvider ? (i, s, o) => {
              let a = this._client,
                c = (d, h, p) => {
                  let m = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(d),
                    position: a.code2ProtocolConverter.asPosition(h)
                  };
                  return a.sendRequest(Zr.PrepareRenameRequest.type, m, p).then(g => p.isCancellationRequested ? null : Zr.Range.is(g) ? a.protocol2CodeConverter.asRange(g) : this.isDefaultBehavior(g) ? g.defaultBehavior === !0 ? null : Promise.reject(new Error("The element can't be renamed.")) : g && Zr.Range.is(g.range) ? {
                    range: a.protocol2CodeConverter.asRange(g.range),
                    placeholder: g.placeholder
                  } : Promise.reject(new Error("The element can't be renamed.")), g => {
                    throw typeof g.message == "string" ? new Error(g.message) : new Error("The element can't be renamed.");
                  });
                },
                l = a.middleware;
              return l.prepareRename ? l.prepareRename(i, s, o, c) : c(i, s, o);
            } : void 0
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return WR.languages.registerRenameProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
      isDefaultBehavior(e) {
        let t = e;
        return t && $_.boolean(t.defaultBehavior);
      }
    };
  In.RenameFeature = Cf;
});
var W_ = I(jn => {
  "use strict";

  var KR = jn && jn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    BR = jn && jn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    GR = jn && jn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && KR(t, e, r[i]);
        return BR(t, e), t;
      };
    })();
  Object.defineProperty(jn, "__esModule", {
    value: !0
  });
  jn.DocumentLinkFeature = void 0;
  var VR = require("vscode"),
    Is = ae(),
    wf = ye(),
    XR = GR(Fe()),
    Sf = class extends wf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Is.DocumentLinkRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, wf.ensure)((0, wf.ensure)(e, "textDocument"), "documentLink");
        t.dynamicRegistration = !0, t.tooltipSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.documentLinkProvider);
        r && this.register({
          id: XR.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDocumentLinks: (i, s) => {
              let o = this._client,
                a = (l, d) => o.sendRequest(Is.DocumentLinkRequest.type, o.code2ProtocolConverter.asDocumentLinkParams(l), d).then(h => d.isCancellationRequested ? null : o.protocol2CodeConverter.asDocumentLinks(h, d), h => o.handleFailedRequest(Is.DocumentLinkRequest.type, d, h, null)),
                c = o.middleware;
              return c.provideDocumentLinks ? c.provideDocumentLinks(i, s, a) : a(i, s);
            },
            resolveDocumentLink: e.resolveProvider ? (i, s) => {
              let o = this._client,
                a = (l, d) => o.sendRequest(Is.DocumentLinkResolveRequest.type, o.code2ProtocolConverter.asDocumentLink(l), d).then(h => d.isCancellationRequested ? l : o.protocol2CodeConverter.asDocumentLink(h), h => o.handleFailedRequest(Is.DocumentLinkResolveRequest.type, d, h, l)),
                c = o.middleware;
              return c.resolveDocumentLink ? c.resolveDocumentLink(i, s, a) : a(i, s);
            } : void 0
          };
        return [VR.languages.registerDocumentLinkProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  jn.DocumentLinkFeature = Sf;
});
var K_ = I(Nn => {
  "use strict";

  var JR = Nn && Nn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    QR = Nn && Nn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    YR = Nn && Nn.__importStar || (function () {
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
  Object.defineProperty(Nn, "__esModule", {
    value: !0
  });
  Nn.ExecuteCommandFeature = void 0;
  var ZR = require("vscode"),
    Df = ae(),
    eT = YR(Fe()),
    z_ = ye(),
    Pf = class {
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
        return Df.ExecuteCommandRequest.type;
      }
      fillClientCapabilities(e) {
        (0, z_.ensure)((0, z_.ensure)(e, "workspace"), "executeCommand").dynamicRegistration = !0;
      }
      initialize(e) {
        e.executeCommandProvider && this.register({
          id: eT.generateUuid(),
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
            return t.sendRequest(Df.ExecuteCommandRequest.type, a).then(void 0, c => t.handleFailedRequest(Df.ExecuteCommandRequest.type, void 0, c, void 0));
          };
        if (e.registerOptions.commands) {
          let s = [];
          for (let o of e.registerOptions.commands) s.push(ZR.commands.registerCommand(o, (...a) => r.executeCommand ? r.executeCommand(o, a, i) : i(o, a)));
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
  Nn.ExecuteCommandFeature = Pf;
});
var G_ = I(la => {
  "use strict";

  Object.defineProperty(la, "__esModule", {
    value: !0
  });
  la.FoldingRangeFeature = void 0;
  var B_ = require("vscode"),
    ei = ae(),
    js = ye(),
    Rf = class extends js.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ei.FoldingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, js.ensure)((0, js.ensure)(e, "textDocument"), "foldingRange");
        t.dynamicRegistration = !0, t.rangeLimit = 5e3, t.lineFoldingOnly = !0, t.foldingRangeKind = {
          valueSet: [ei.FoldingRangeKind.Comment, ei.FoldingRangeKind.Imports, ei.FoldingRangeKind.Region]
        }, t.foldingRange = {
          collapsedText: !1
        }, (0, js.ensure)((0, js.ensure)(e, "workspace"), "foldingRange").refreshSupport = !0;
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
          r = new B_.EventEmitter(),
          i = {
            onDidChangeFoldingRanges: r.event,
            provideFoldingRanges: (s, o, a) => {
              let c = this._client,
                l = (h, p, m) => {
                  let g = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(h)
                  };
                  return c.sendRequest(ei.FoldingRangeRequest.type, g, m).then(y => m.isCancellationRequested ? null : c.protocol2CodeConverter.asFoldingRanges(y, m), y => c.handleFailedRequest(ei.FoldingRangeRequest.type, m, y, null));
                },
                d = c.middleware;
              return d.provideFoldingRanges ? d.provideFoldingRanges(s, o, a, l) : l(s, o, a);
            }
          };
        return [B_.languages.registerFoldingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), i), {
          provider: i,
          onDidChangeFoldingRange: r
        }];
      }
    };
  la.FoldingRangeFeature = Rf;
});
var V_ = I(da => {
  "use strict";

  Object.defineProperty(da, "__esModule", {
    value: !0
  });
  da.DeclarationFeature = void 0;
  var tT = require("vscode"),
    Tf = ae(),
    Of = ye(),
    Ef = class extends Of.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Tf.DeclarationRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Of.ensure)((0, Of.ensure)(e, "textDocument"), "declaration");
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
                c = (d, h, p) => a.sendRequest(Tf.DeclarationRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(d, h), p).then(m => p.isCancellationRequested ? null : a.protocol2CodeConverter.asDeclarationResult(m, p), m => a.handleFailedRequest(Tf.DeclarationRequest.type, p, m, null)),
                l = a.middleware;
              return l.provideDeclaration ? l.provideDeclaration(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return tT.languages.registerDeclarationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  da.DeclarationFeature = Ef;
});
var X_ = I(fa => {
  "use strict";

  Object.defineProperty(fa, "__esModule", {
    value: !0
  });
  fa.SelectionRangeFeature = void 0;
  var nT = require("vscode"),
    xf = ae(),
    qf = ye(),
    Mf = class extends qf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, xf.SelectionRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, qf.ensure)((0, qf.ensure)(e, "textDocument"), "selectionRange");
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
                c = async (d, h, p) => {
                  let m = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(d),
                    positions: a.code2ProtocolConverter.asPositionsSync(h, p)
                  };
                  return a.sendRequest(xf.SelectionRangeRequest.type, m, p).then(g => p.isCancellationRequested ? null : a.protocol2CodeConverter.asSelectionRanges(g, p), g => a.handleFailedRequest(xf.SelectionRangeRequest.type, p, g, null));
                },
                l = a.middleware;
              return l.provideSelectionRanges ? l.provideSelectionRanges(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return nT.languages.registerSelectionRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  fa.SelectionRangeFeature = Mf;
});
var J_ = I(ha => {
  "use strict";

  Object.defineProperty(ha, "__esModule", {
    value: !0
  });
  ha.CallHierarchyFeature = void 0;
  var rT = require("vscode"),
    ti = ae(),
    If = ye(),
    jf = class {
      client;
      middleware;
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareCallHierarchy(e, t, r) {
        let i = this.client,
          s = this.middleware,
          o = (a, c, l) => {
            let d = i.code2ProtocolConverter.asTextDocumentPositionParams(a, c);
            return i.sendRequest(ti.CallHierarchyPrepareRequest.type, d, l).then(h => l.isCancellationRequested ? null : i.protocol2CodeConverter.asCallHierarchyItems(h, l), h => i.handleFailedRequest(ti.CallHierarchyPrepareRequest.type, l, h, null));
          };
        return s.prepareCallHierarchy ? s.prepareCallHierarchy(e, t, r, o) : o(e, t, r);
      }
      provideCallHierarchyIncomingCalls(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let c = {
              item: r.code2ProtocolConverter.asCallHierarchyItem(o)
            };
            return r.sendRequest(ti.CallHierarchyIncomingCallsRequest.type, c, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyIncomingCalls(l, a), l => r.handleFailedRequest(ti.CallHierarchyIncomingCallsRequest.type, a, l, null));
          };
        return i.provideCallHierarchyIncomingCalls ? i.provideCallHierarchyIncomingCalls(e, t, s) : s(e, t);
      }
      provideCallHierarchyOutgoingCalls(e, t) {
        let r = this.client,
          i = this.middleware,
          s = (o, a) => {
            let c = {
              item: r.code2ProtocolConverter.asCallHierarchyItem(o)
            };
            return r.sendRequest(ti.CallHierarchyOutgoingCallsRequest.type, c, a).then(l => a.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyOutgoingCalls(l, a), l => r.handleFailedRequest(ti.CallHierarchyOutgoingCallsRequest.type, a, l, null));
          };
        return i.provideCallHierarchyOutgoingCalls ? i.provideCallHierarchyOutgoingCalls(e, t, s) : s(e, t);
      }
    },
    Nf = class extends If.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ti.CallHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let t = e,
          r = (0, If.ensure)((0, If.ensure)(t, "textDocument"), "callHierarchy");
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
          r = new jf(t);
        return [rT.languages.registerCallHierarchyProvider(this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  ha.CallHierarchyFeature = Nf;
});
var Y_ = I(Fn => {
  "use strict";

  var iT = Fn && Fn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    sT = Fn && Fn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Q_ = Fn && Fn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && iT(t, e, r[i]);
        return sT(t, e), t;
      };
    })();
  Object.defineProperty(Fn, "__esModule", {
    value: !0
  });
  Fn.SemanticTokensFeature = void 0;
  var pa = Q_(require("vscode")),
    de = ae(),
    Ns = ye(),
    oT = Q_(Yt()),
    Ff = class extends Ns.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, de.SemanticTokensRegistrationType.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ns.ensure)((0, Ns.ensure)(e, "textDocument"), "semanticTokens");
        t.dynamicRegistration = !0, t.tokenTypes = [de.SemanticTokenTypes.namespace, de.SemanticTokenTypes.type, de.SemanticTokenTypes.class, de.SemanticTokenTypes.enum, de.SemanticTokenTypes.interface, de.SemanticTokenTypes.struct, de.SemanticTokenTypes.typeParameter, de.SemanticTokenTypes.parameter, de.SemanticTokenTypes.variable, de.SemanticTokenTypes.property, de.SemanticTokenTypes.enumMember, de.SemanticTokenTypes.event, de.SemanticTokenTypes.function, de.SemanticTokenTypes.method, de.SemanticTokenTypes.macro, de.SemanticTokenTypes.keyword, de.SemanticTokenTypes.comment, de.SemanticTokenTypes.string, de.SemanticTokenTypes.number, de.SemanticTokenTypes.regexp, de.SemanticTokenTypes.operator, de.SemanticTokenTypes.decorator, de.SemanticTokenTypes.label], t.tokenModifiers = [de.SemanticTokenModifiers.declaration, de.SemanticTokenModifiers.definition, de.SemanticTokenModifiers.readonly, de.SemanticTokenModifiers.static, de.SemanticTokenModifiers.deprecated, de.SemanticTokenModifiers.abstract, de.SemanticTokenModifiers.async, de.SemanticTokenModifiers.modification, de.SemanticTokenModifiers.documentation, de.SemanticTokenModifiers.defaultLibrary], t.formats = [de.TokenFormat.Relative], t.requests = {
          range: !0,
          full: {
            delta: !0
          }
        }, t.multilineTokenSupport = !1, t.overlappingTokenSupport = !1, t.serverCancelSupport = !0, t.augmentsSyntaxTokens = !0, (0, Ns.ensure)((0, Ns.ensure)(e, "workspace"), "semanticTokens").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(de.SemanticTokensRefreshRequest.type, async () => {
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
          r = oT.boolean(e.full) ? e.full : e.full !== void 0,
          i = e.full !== void 0 && typeof e.full != "boolean" && e.full.delta === !0,
          s = new pa.EventEmitter(),
          o = r ? {
            onDidChangeSemanticTokens: s.event,
            provideDocumentSemanticTokens: (m, g) => {
              let y = this._client,
                R = y.middleware,
                T = (v, D) => {
                  let A = {
                    textDocument: y.code2ProtocolConverter.asTextDocumentIdentifier(v)
                  };
                  return y.sendRequest(de.SemanticTokensRequest.type, A, D).then(E => D.isCancellationRequested ? null : y.protocol2CodeConverter.asSemanticTokens(E, D), E => y.handleFailedRequest(de.SemanticTokensRequest.type, D, E, null));
                };
              return R.provideDocumentSemanticTokens ? R.provideDocumentSemanticTokens(m, g, T) : T(m, g);
            },
            provideDocumentSemanticTokensEdits: i ? (m, g, y) => {
              let R = this._client,
                T = R.middleware,
                v = (D, A, E) => {
                  let w = {
                    textDocument: R.code2ProtocolConverter.asTextDocumentIdentifier(D),
                    previousResultId: A
                  };
                  return R.sendRequest(de.SemanticTokensDeltaRequest.type, w, E).then(async S => E.isCancellationRequested ? null : de.SemanticTokens.is(S) ? await R.protocol2CodeConverter.asSemanticTokens(S, E) : await R.protocol2CodeConverter.asSemanticTokensEdits(S, E), S => R.handleFailedRequest(de.SemanticTokensDeltaRequest.type, E, S, null));
                };
              return T.provideDocumentSemanticTokensEdits ? T.provideDocumentSemanticTokensEdits(m, g, y, v) : v(m, g, y);
            } : void 0
          } : void 0,
          c = e.range === !0 ? {
            onDidChangeSemanticTokens: s.event,
            provideDocumentRangeSemanticTokens: (m, g, y) => {
              let R = this._client,
                T = R.middleware,
                v = (D, A, E) => {
                  let w = {
                    textDocument: R.code2ProtocolConverter.asTextDocumentIdentifier(D),
                    range: R.code2ProtocolConverter.asRange(A)
                  };
                  return R.sendRequest(de.SemanticTokensRangeRequest.type, w, E).then(S => E.isCancellationRequested ? null : R.protocol2CodeConverter.asSemanticTokens(S, E), S => R.handleFailedRequest(de.SemanticTokensRangeRequest.type, E, S, null));
                };
              return T.provideDocumentRangeSemanticTokens ? T.provideDocumentRangeSemanticTokens(m, g, y, v) : v(m, g, y);
            }
          } : void 0,
          l = [],
          d = this._client,
          h = d.protocol2CodeConverter.asSemanticTokensLegend(e.legend),
          p = d.protocol2CodeConverter.asDocumentSelector(t);
        return o !== void 0 && l.push(pa.languages.registerDocumentSemanticTokensProvider(p, o, h)), c !== void 0 && l.push(pa.languages.registerDocumentRangeSemanticTokensProvider(p, c, h)), [new pa.Disposable(() => l.forEach(m => m.dispose())), {
          range: c,
          full: o,
          onDidChangeSemanticTokensEmitter: s
        }];
      }
    };
  Fn.SemanticTokensFeature = Ff;
});