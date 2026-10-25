var q_ = E(Ht => {
  "use strict";

  var ER = Ht && Ht.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    xR = Ht && Ht.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    qR = Ht && Ht.__importStar || (function () {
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
  Object.defineProperty(Ht, "__esModule", {
    value: !0
  });
  Ht.DocumentOnTypeFormattingFeature = Ht.DocumentRangeFormattingFeature = Ht.DocumentFormattingFeature = void 0;
  var sa = require("vscode"),
    gn = ue(),
    ff = qR(Ae()),
    lr = ye(),
    ki;
  (function (n) {
    function e(t) {
      let r = sa.workspace.getConfiguration("files", t);
      return {
        trimTrailingWhitespace: r.get("trimTrailingWhitespace"),
        trimFinalNewlines: r.get("trimFinalNewlines"),
        insertFinalNewline: r.get("insertFinalNewline")
      };
    }
    n.fromConfiguration = e;
  })(ki || (ki = {}));
  var uf = class extends lr.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, gn.DocumentFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, lr.ensure)((0, lr.ensure)(e, "textDocument"), "formatting").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentFormattingProvider);
      r && this.register({
        id: ff.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentFormattingEdits: (i, s, o) => {
            let a = this._client,
              c = (f, p, h) => {
                let g = {
                  textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(f),
                  options: a.code2ProtocolConverter.asFormattingOptions(p, ki.fromConfiguration(f))
                };
                return a.sendRequest(gn.DocumentFormattingRequest.type, g, h).then(y => h.isCancellationRequested ? null : a.protocol2CodeConverter.asTextEdits(y, h), y => a.handleFailedRequest(gn.DocumentFormattingRequest.type, h, y, null));
              },
              u = a.middleware;
            return u.provideDocumentFormattingEdits ? u.provideDocumentFormattingEdits(i, s, o, c) : c(i, s, o);
          }
        };
      return [sa.languages.registerDocumentFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
    }
  };
  Ht.DocumentFormattingFeature = uf;
  var lf = class extends lr.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, gn.DocumentRangeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      let t = (0, lr.ensure)((0, lr.ensure)(e, "textDocument"), "rangeFormatting");
      t.dynamicRegistration = !0, t.rangesSupport = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentRangeFormattingProvider);
      r && this.register({
        id: ff.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideDocumentRangeFormattingEdits: (i, s, o, a) => {
            let c = this._client,
              u = (p, h, g, y) => {
                let _ = {
                  textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(p),
                  range: c.code2ProtocolConverter.asRange(h),
                  options: c.code2ProtocolConverter.asFormattingOptions(g, ki.fromConfiguration(p))
                };
                return c.sendRequest(gn.DocumentRangeFormattingRequest.type, _, y).then(D => y.isCancellationRequested ? null : c.protocol2CodeConverter.asTextEdits(D, y), D => c.handleFailedRequest(gn.DocumentRangeFormattingRequest.type, y, D, null));
              },
              f = c.middleware;
            return f.provideDocumentRangeFormattingEdits ? f.provideDocumentRangeFormattingEdits(i, s, o, a, u) : u(i, s, o, a);
          }
        };
      return e.rangesSupport && (r.provideDocumentRangesFormattingEdits = (i, s, o, a) => {
        let c = this._client,
          u = (p, h, g, y) => {
            let _ = {
              textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(p),
              ranges: c.code2ProtocolConverter.asRanges(h),
              options: c.code2ProtocolConverter.asFormattingOptions(g, ki.fromConfiguration(p))
            };
            return c.sendRequest(gn.DocumentRangesFormattingRequest.type, _, y).then(D => y.isCancellationRequested ? null : c.protocol2CodeConverter.asTextEdits(D, y), D => c.handleFailedRequest(gn.DocumentRangesFormattingRequest.type, y, D, null));
          },
          f = c.middleware;
        return f.provideDocumentRangesFormattingEdits ? f.provideDocumentRangesFormattingEdits(i, s, o, a, u) : u(i, s, o, a);
      }), [sa.languages.registerDocumentRangeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
    }
  };
  Ht.DocumentRangeFormattingFeature = lf;
  var df = class extends lr.TextDocumentLanguageFeature {
    constructor(e) {
      super(e, gn.DocumentOnTypeFormattingRequest.type);
    }
    fillClientCapabilities(e) {
      (0, lr.ensure)((0, lr.ensure)(e, "textDocument"), "onTypeFormatting").dynamicRegistration = !0;
    }
    initialize(e, t) {
      let r = this.getRegistrationOptions(t, e.documentOnTypeFormattingProvider);
      r && this.register({
        id: ff.generateUuid(),
        registerOptions: r
      });
    }
    registerLanguageProvider(e) {
      let t = e.documentSelector,
        r = {
          provideOnTypeFormattingEdits: (s, o, a, c, u) => {
            let f = this._client,
              p = (g, y, _, D, S) => {
                let C = {
                  textDocument: f.code2ProtocolConverter.asTextDocumentIdentifier(g),
                  position: f.code2ProtocolConverter.asPosition(y),
                  ch: _,
                  options: f.code2ProtocolConverter.asFormattingOptions(D, ki.fromConfiguration(g))
                };
                return f.sendRequest(gn.DocumentOnTypeFormattingRequest.type, C, S).then(R => S.isCancellationRequested ? null : f.protocol2CodeConverter.asTextEdits(R, S), R => f.handleFailedRequest(gn.DocumentOnTypeFormattingRequest.type, S, R, null));
              },
              h = f.middleware;
            return h.provideOnTypeFormattingEdits ? h.provideOnTypeFormattingEdits(s, o, a, c, u, p) : p(s, o, a, c, u);
          }
        },
        i = e.moreTriggerCharacter || [];
      return [sa.languages.registerOnTypeFormattingEditProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r, e.firstTriggerCharacter, ...i), r];
    }
  };
  Ht.DocumentOnTypeFormattingFeature = df;
});
var N_ = E(jn => {
  "use strict";

  var MR = jn && jn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    IR = jn && jn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    I_ = jn && jn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && MR(t, e, r[i]);
        return IR(t, e), t;
      };
    })();
  Object.defineProperty(jn, "__esModule", {
    value: !0
  });
  jn.RenameFeature = void 0;
  var NR = require("vscode"),
    Yr = ue(),
    jR = I_(Ae()),
    M_ = I_(nn()),
    hf = ye(),
    pf = class extends hf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Yr.RenameRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, hf.ensure)((0, hf.ensure)(e, "textDocument"), "rename");
        t.dynamicRegistration = !0, t.prepareSupport = !0, t.prepareSupportDefaultBehavior = Yr.PrepareSupportDefaultBehavior.Identifier, t.honorsChangeAnnotations = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.renameProvider);
        r && (M_.boolean(e.renameProvider) && (r.prepareProvider = !1), this.register({
          id: jR.generateUuid(),
          registerOptions: r
        }));
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideRenameEdits: (i, s, o, a) => {
              let c = this._client,
                u = async (p, h, g, y) => {
                  let _ = {
                      textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(p),
                      position: c.code2ProtocolConverter.asPosition(h),
                      newName: g
                    },
                    D = null;
                  try {
                    D = await c.sendRequest(Yr.RenameRequest.type, _, y);
                  } catch (C) {
                    return c.handleFailedRequest(Yr.RenameRequest.type, y, C, null, !1);
                  }
                  if (y.isCancellationRequested || D === null) return null;
                  let S = await c.protocol2CodeConverter.asWorkspaceEdit(D, y);
                  if (y.isCancellationRequested) return null;
                  if (!c.validateWorkspaceEdit(D)) throw new Error("The rename edit returned from the server is not valid anymore and cannot be applied.");
                  return S;
                },
                f = c.middleware;
              return f.provideRenameEdits ? f.provideRenameEdits(i, s, o, a, u) : u(i, s, o, a);
            },
            prepareRename: e.prepareProvider ? (i, s, o) => {
              let a = this._client,
                c = (f, p, h) => {
                  let g = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(f),
                    position: a.code2ProtocolConverter.asPosition(p)
                  };
                  return a.sendRequest(Yr.PrepareRenameRequest.type, g, h).then(y => h.isCancellationRequested ? null : Yr.Range.is(y) ? a.protocol2CodeConverter.asRange(y) : this.isDefaultBehavior(y) ? y.defaultBehavior === !0 ? null : Promise.reject(new Error("The element can't be renamed.")) : y && Yr.Range.is(y.range) ? {
                    range: a.protocol2CodeConverter.asRange(y.range),
                    placeholder: y.placeholder
                  } : Promise.reject(new Error("The element can't be renamed.")), y => {
                    throw typeof y.message == "string" ? new Error(y.message) : new Error("The element can't be renamed.");
                  });
                },
                u = a.middleware;
              return u.prepareRename ? u.prepareRename(i, s, o, c) : c(i, s, o);
            } : void 0
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return NR.languages.registerRenameProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
      isDefaultBehavior(e) {
        let t = e;
        return t && M_.boolean(t.defaultBehavior);
      }
    };
  jn.RenameFeature = pf;
});
var j_ = E(Fn => {
  "use strict";

  var FR = Fn && Fn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    LR = Fn && Fn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    AR = Fn && Fn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && FR(t, e, r[i]);
        return LR(t, e), t;
      };
    })();
  Object.defineProperty(Fn, "__esModule", {
    value: !0
  });
  Fn.DocumentLinkFeature = void 0;
  var kR = require("vscode"),
    qs = ue(),
    gf = ye(),
    $R = AR(Ae()),
    mf = class extends gf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, qs.DocumentLinkRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, gf.ensure)((0, gf.ensure)(e, "textDocument"), "documentLink");
        t.dynamicRegistration = !0, t.tooltipSupport = !0;
      }
      initialize(e, t) {
        let r = this.getRegistrationOptions(t, e.documentLinkProvider);
        r && this.register({
          id: $R.generateUuid(),
          registerOptions: r
        });
      }
      registerLanguageProvider(e) {
        let t = e.documentSelector,
          r = {
            provideDocumentLinks: (i, s) => {
              let o = this._client,
                a = (u, f) => o.sendRequest(qs.DocumentLinkRequest.type, o.code2ProtocolConverter.asDocumentLinkParams(u), f).then(p => f.isCancellationRequested ? null : o.protocol2CodeConverter.asDocumentLinks(p, f), p => o.handleFailedRequest(qs.DocumentLinkRequest.type, f, p, null)),
                c = o.middleware;
              return c.provideDocumentLinks ? c.provideDocumentLinks(i, s, a) : a(i, s);
            },
            resolveDocumentLink: e.resolveProvider ? (i, s) => {
              let o = this._client,
                a = (u, f) => o.sendRequest(qs.DocumentLinkResolveRequest.type, o.code2ProtocolConverter.asDocumentLink(u), f).then(p => f.isCancellationRequested ? u : o.protocol2CodeConverter.asDocumentLink(p), p => o.handleFailedRequest(qs.DocumentLinkResolveRequest.type, f, p, u)),
                c = o.middleware;
              return c.resolveDocumentLink ? c.resolveDocumentLink(i, s, a) : a(i, s);
            } : void 0
          };
        return [kR.languages.registerDocumentLinkProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), r), r];
      }
    };
  Fn.DocumentLinkFeature = mf;
});
var L_ = E(Ln => {
  "use strict";

  var HR = Ln && Ln.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    UR = Ln && Ln.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    WR = Ln && Ln.__importStar || (function () {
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
  Object.defineProperty(Ln, "__esModule", {
    value: !0
  });
  Ln.ExecuteCommandFeature = void 0;
  var zR = require("vscode"),
    yf = ue(),
    KR = WR(Ae()),
    F_ = ye(),
    _f = class {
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
        return yf.ExecuteCommandRequest.type;
      }
      fillClientCapabilities(e) {
        (0, F_.ensure)((0, F_.ensure)(e, "workspace"), "executeCommand").dynamicRegistration = !0;
      }
      initialize(e) {
        e.executeCommandProvider && this.register({
          id: KR.generateUuid(),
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
            return t.sendRequest(yf.ExecuteCommandRequest.type, a).then(void 0, c => t.handleFailedRequest(yf.ExecuteCommandRequest.type, void 0, c, void 0));
          };
        if (e.registerOptions.commands) {
          let s = [];
          for (let o of e.registerOptions.commands) s.push(zR.commands.registerCommand(o, (...a) => r.executeCommand ? r.executeCommand(o, a, i) : i(o, a)));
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
  Ln.ExecuteCommandFeature = _f;
});
var k_ = E(oa => {
  "use strict";

  Object.defineProperty(oa, "__esModule", {
    value: !0
  });
  oa.FoldingRangeFeature = void 0;
  var A_ = require("vscode"),
    Zr = ue(),
    Ms = ye(),
    vf = class extends Ms.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Zr.FoldingRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Ms.ensure)((0, Ms.ensure)(e, "textDocument"), "foldingRange");
        t.dynamicRegistration = !0, t.rangeLimit = 5e3, t.lineFoldingOnly = !0, t.foldingRangeKind = {
          valueSet: [Zr.FoldingRangeKind.Comment, Zr.FoldingRangeKind.Imports, Zr.FoldingRangeKind.Region]
        }, t.foldingRange = {
          collapsedText: !1
        }, (0, Ms.ensure)((0, Ms.ensure)(e, "workspace"), "foldingRange").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(Zr.FoldingRangeRefreshRequest.type, async () => {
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
          r = new A_.EventEmitter(),
          i = {
            onDidChangeFoldingRanges: r.event,
            provideFoldingRanges: (s, o, a) => {
              let c = this._client,
                u = (p, h, g) => {
                  let y = {
                    textDocument: c.code2ProtocolConverter.asTextDocumentIdentifier(p)
                  };
                  return c.sendRequest(Zr.FoldingRangeRequest.type, y, g).then(_ => g.isCancellationRequested ? null : c.protocol2CodeConverter.asFoldingRanges(_, g), _ => c.handleFailedRequest(Zr.FoldingRangeRequest.type, g, _, null));
                },
                f = c.middleware;
              return f.provideFoldingRanges ? f.provideFoldingRanges(s, o, a, u) : u(s, o, a);
            }
          };
        return [A_.languages.registerFoldingRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(t), i), {
          provider: i,
          onDidChangeFoldingRange: r
        }];
      }
    };
  oa.FoldingRangeFeature = vf;
});
var $_ = E(aa => {
  "use strict";

  Object.defineProperty(aa, "__esModule", {
    value: !0
  });
  aa.DeclarationFeature = void 0;
  var BR = require("vscode"),
    bf = ue(),
    Cf = ye(),
    wf = class extends Cf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, bf.DeclarationRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Cf.ensure)((0, Cf.ensure)(e, "textDocument"), "declaration");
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
                c = (f, p, h) => a.sendRequest(bf.DeclarationRequest.type, a.code2ProtocolConverter.asTextDocumentPositionParams(f, p), h).then(g => h.isCancellationRequested ? null : a.protocol2CodeConverter.asDeclarationResult(g, h), g => a.handleFailedRequest(bf.DeclarationRequest.type, h, g, null)),
                u = a.middleware;
              return u.provideDeclaration ? u.provideDeclaration(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return BR.languages.registerDeclarationProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  aa.DeclarationFeature = wf;
});
var H_ = E(ca => {
  "use strict";

  Object.defineProperty(ca, "__esModule", {
    value: !0
  });
  ca.SelectionRangeFeature = void 0;
  var VR = require("vscode"),
    Df = ue(),
    Sf = ye(),
    Pf = class extends Sf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, Df.SelectionRangeRequest.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Sf.ensure)((0, Sf.ensure)(e, "textDocument"), "selectionRange");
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
                c = async (f, p, h) => {
                  let g = {
                    textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(f),
                    positions: a.code2ProtocolConverter.asPositionsSync(p, h)
                  };
                  return a.sendRequest(Df.SelectionRangeRequest.type, g, h).then(y => h.isCancellationRequested ? null : a.protocol2CodeConverter.asSelectionRanges(y, h), y => a.handleFailedRequest(Df.SelectionRangeRequest.type, h, y, null));
                },
                u = a.middleware;
              return u.provideSelectionRanges ? u.provideSelectionRanges(i, s, o, c) : c(i, s, o);
            }
          };
        return [this.registerProvider(t, r), r];
      }
      registerProvider(e, t) {
        return VR.languages.registerSelectionRangeProvider(this._client.protocol2CodeConverter.asDocumentSelector(e), t);
      }
    };
  ca.SelectionRangeFeature = Pf;
});
var U_ = E(ua => {
  "use strict";

  Object.defineProperty(ua, "__esModule", {
    value: !0
  });
  ua.CallHierarchyFeature = void 0;
  var GR = require("vscode"),
    ei = ue(),
    Rf = ye(),
    Tf = class {
      client;
      middleware;
      constructor(e) {
        this.client = e, this.middleware = e.middleware;
      }
      prepareCallHierarchy(e, t, r) {
        let i = this.client,
          s = this.middleware,
          o = (a, c, u) => {
            let f = i.code2ProtocolConverter.asTextDocumentPositionParams(a, c);
            return i.sendRequest(ei.CallHierarchyPrepareRequest.type, f, u).then(p => u.isCancellationRequested ? null : i.protocol2CodeConverter.asCallHierarchyItems(p, u), p => i.handleFailedRequest(ei.CallHierarchyPrepareRequest.type, u, p, null));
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
            return r.sendRequest(ei.CallHierarchyIncomingCallsRequest.type, c, a).then(u => a.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyIncomingCalls(u, a), u => r.handleFailedRequest(ei.CallHierarchyIncomingCallsRequest.type, a, u, null));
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
            return r.sendRequest(ei.CallHierarchyOutgoingCallsRequest.type, c, a).then(u => a.isCancellationRequested ? null : r.protocol2CodeConverter.asCallHierarchyOutgoingCalls(u, a), u => r.handleFailedRequest(ei.CallHierarchyOutgoingCallsRequest.type, a, u, null));
          };
        return i.provideCallHierarchyOutgoingCalls ? i.provideCallHierarchyOutgoingCalls(e, t, s) : s(e, t);
      }
    },
    Of = class extends Rf.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, ei.CallHierarchyPrepareRequest.type);
      }
      fillClientCapabilities(e) {
        let t = e,
          r = (0, Rf.ensure)((0, Rf.ensure)(t, "textDocument"), "callHierarchy");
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
          r = new Tf(t);
        return [GR.languages.registerCallHierarchyProvider(this._client.protocol2CodeConverter.asDocumentSelector(e.documentSelector), r), r];
      }
    };
  ua.CallHierarchyFeature = Of;
});
var z_ = E(An => {
  "use strict";

  var XR = An && An.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    JR = An && An.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    W_ = An && An.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && XR(t, e, r[i]);
        return JR(t, e), t;
      };
    })();
  Object.defineProperty(An, "__esModule", {
    value: !0
  });
  An.SemanticTokensFeature = void 0;
  var la = W_(require("vscode")),
    fe = ue(),
    Is = ye(),
    QR = W_(nn()),
    Ef = class extends Is.TextDocumentLanguageFeature {
      constructor(e) {
        super(e, fe.SemanticTokensRegistrationType.type);
      }
      fillClientCapabilities(e) {
        let t = (0, Is.ensure)((0, Is.ensure)(e, "textDocument"), "semanticTokens");
        t.dynamicRegistration = !0, t.tokenTypes = [fe.SemanticTokenTypes.namespace, fe.SemanticTokenTypes.type, fe.SemanticTokenTypes.class, fe.SemanticTokenTypes.enum, fe.SemanticTokenTypes.interface, fe.SemanticTokenTypes.struct, fe.SemanticTokenTypes.typeParameter, fe.SemanticTokenTypes.parameter, fe.SemanticTokenTypes.variable, fe.SemanticTokenTypes.property, fe.SemanticTokenTypes.enumMember, fe.SemanticTokenTypes.event, fe.SemanticTokenTypes.function, fe.SemanticTokenTypes.method, fe.SemanticTokenTypes.macro, fe.SemanticTokenTypes.keyword, fe.SemanticTokenTypes.comment, fe.SemanticTokenTypes.string, fe.SemanticTokenTypes.number, fe.SemanticTokenTypes.regexp, fe.SemanticTokenTypes.operator, fe.SemanticTokenTypes.decorator, fe.SemanticTokenTypes.label], t.tokenModifiers = [fe.SemanticTokenModifiers.declaration, fe.SemanticTokenModifiers.definition, fe.SemanticTokenModifiers.readonly, fe.SemanticTokenModifiers.static, fe.SemanticTokenModifiers.deprecated, fe.SemanticTokenModifiers.abstract, fe.SemanticTokenModifiers.async, fe.SemanticTokenModifiers.modification, fe.SemanticTokenModifiers.documentation, fe.SemanticTokenModifiers.defaultLibrary], t.formats = [fe.TokenFormat.Relative], t.requests = {
          range: !0,
          full: {
            delta: !0
          }
        }, t.multilineTokenSupport = !1, t.overlappingTokenSupport = !1, t.serverCancelSupport = !0, t.augmentsSyntaxTokens = !0, (0, Is.ensure)((0, Is.ensure)(e, "workspace"), "semanticTokens").refreshSupport = !0;
      }
      initialize(e, t) {
        this._client.onRequest(fe.SemanticTokensRefreshRequest.type, async () => {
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
          r = QR.boolean(e.full) ? e.full : e.full !== void 0,
          i = e.full !== void 0 && typeof e.full != "boolean" && e.full.delta === !0,
          s = new la.EventEmitter(),
          o = r ? {
            onDidChangeSemanticTokens: s.event,
            provideDocumentSemanticTokens: (g, y) => {
              let _ = this._client,
                D = _.middleware,
                S = (C, R) => {
                  let A = {
                    textDocument: _.code2ProtocolConverter.asTextDocumentIdentifier(C)
                  };
                  return _.sendRequest(fe.SemanticTokensRequest.type, A, R).then(F => R.isCancellationRequested ? null : _.protocol2CodeConverter.asSemanticTokens(F, R), F => _.handleFailedRequest(fe.SemanticTokensRequest.type, R, F, null));
                };
              return D.provideDocumentSemanticTokens ? D.provideDocumentSemanticTokens(g, y, S) : S(g, y);
            },
            provideDocumentSemanticTokensEdits: i ? (g, y, _) => {
              let D = this._client,
                S = D.middleware,
                C = (R, A, F) => {
                  let ee = {
                    textDocument: D.code2ProtocolConverter.asTextDocumentIdentifier(R),
                    previousResultId: A
                  };
                  return D.sendRequest(fe.SemanticTokensDeltaRequest.type, ee, F).then(async re => F.isCancellationRequested ? null : fe.SemanticTokens.is(re) ? await D.protocol2CodeConverter.asSemanticTokens(re, F) : await D.protocol2CodeConverter.asSemanticTokensEdits(re, F), re => D.handleFailedRequest(fe.SemanticTokensDeltaRequest.type, F, re, null));
                };
              return S.provideDocumentSemanticTokensEdits ? S.provideDocumentSemanticTokensEdits(g, y, _, C) : C(g, y, _);
            } : void 0
          } : void 0,
          c = e.range === !0 ? {
            onDidChangeSemanticTokens: s.event,
            provideDocumentRangeSemanticTokens: (g, y, _) => {
              let D = this._client,
                S = D.middleware,
                C = (R, A, F) => {
                  let ee = {
                    textDocument: D.code2ProtocolConverter.asTextDocumentIdentifier(R),
                    range: D.code2ProtocolConverter.asRange(A)
                  };
                  return D.sendRequest(fe.SemanticTokensRangeRequest.type, ee, F).then(re => F.isCancellationRequested ? null : D.protocol2CodeConverter.asSemanticTokens(re, F), re => D.handleFailedRequest(fe.SemanticTokensRangeRequest.type, F, re, null));
                };
              return S.provideDocumentRangeSemanticTokens ? S.provideDocumentRangeSemanticTokens(g, y, _, C) : C(g, y, _);
            }
          } : void 0,
          u = [],
          f = this._client,
          p = f.protocol2CodeConverter.asSemanticTokensLegend(e.legend),
          h = f.protocol2CodeConverter.asDocumentSelector(t);
        return o !== void 0 && u.push(la.languages.registerDocumentSemanticTokensProvider(h, o, p)), c !== void 0 && u.push(la.languages.registerDocumentRangeSemanticTokensProvider(h, c, p)), [new la.Disposable(() => u.forEach(g => g.dispose())), {
          range: c,
          full: o,
          onDidChangeSemanticTokensEmitter: s
        }];
      }
    };
  An.SemanticTokensFeature = Ef;
});