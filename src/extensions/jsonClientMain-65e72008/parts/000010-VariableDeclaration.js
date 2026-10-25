var pd = I(en => {
  "use strict";

  var FD = en && en.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    LD = en && en.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    t_ = en && en.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && FD(t, e, r[i]);
        return LD(t, e), t;
      };
    })();
  Object.defineProperty(en, "__esModule", {
    value: !0
  });
  en.ProtocolDiagnostic = en.DiagnosticCode = void 0;
  var AD = t_(require("vscode")),
    fd = t_(Yt()),
    e_;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && (fd.number(r.value) || fd.string(r.value)) && fd.string(r.target);
    }
    n.is = e;
  })(e_ || (en.DiagnosticCode = e_ = {}));
  var hd = class extends AD.Diagnostic {
    data;
    hasDiagnosticCode;
    constructor(e, t, r, i) {
      super(e, t, r), this.data = i, this.hasDiagnosticCode = !1;
    }
  };
  en.ProtocolDiagnostic = hd;
});
var md = I(ir => {
  "use strict";

  var kD = ir && ir.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    $D = ir && ir.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    HD = ir && ir.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && kD(t, e, r[i]);
        return $D(t, e), t;
      };
    })();
  Object.defineProperty(ir, "__esModule", {
    value: !0
  });
  var UD = HD(require("vscode")),
    gd = class extends UD.CallHierarchyItem {
      data;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s, o), a !== void 0 && (this.data = a);
      }
    };
  ir.default = gd;
});
var _d = I(sr => {
  "use strict";

  var WD = sr && sr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    zD = sr && sr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    KD = sr && sr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && WD(t, e, r[i]);
        return zD(t, e), t;
      };
    })();
  Object.defineProperty(sr, "__esModule", {
    value: !0
  });
  var BD = KD(require("vscode")),
    yd = class extends BD.TypeHierarchyItem {
      data;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s, o), a !== void 0 && (this.data = a);
      }
    };
  sr.default = yd;
});
var bd = I(or => {
  "use strict";

  var GD = or && or.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    VD = or && or.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    XD = or && or.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && GD(t, e, r[i]);
        return VD(t, e), t;
      };
    })();
  Object.defineProperty(or, "__esModule", {
    value: !0
  });
  var Qo = XD(require("vscode")),
    vd = class extends Qo.SymbolInformation {
      data;
      hasRange;
      constructor(e, t, r, i, s) {
        let o = !(i instanceof Qo.Uri);
        super(e, t, r, o ? i : new Qo.Location(i, new Qo.Range(0, 0, 0, 0))), this.hasRange = o, s !== void 0 && (this.data = s);
      }
    };
  or.default = vd;
});
var wd = I(ar => {
  "use strict";

  var JD = ar && ar.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    QD = ar && ar.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    YD = ar && ar.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && JD(t, e, r[i]);
        return QD(t, e), t;
      };
    })();
  Object.defineProperty(ar, "__esModule", {
    value: !0
  });
  var ZD = YD(require("vscode")),
    Cd = class extends ZD.InlayHint {
      data;
      constructor(e, t, r) {
        super(e, t, r);
      }
    };
  ar.default = Cd;
});
var s_ = I(un => {
  "use strict";

  var eP = un && un.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    tP = un && un.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Yo = un && un.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && eP(t, e, r[i]);
        return tP(t, e), t;
      };
    })(),
    Fr = un && un.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(un, "__esModule", {
    value: !0
  });
  un.createConverter = uP;
  var Xe = Yo(require("vscode")),
    se = Yo(ae()),
    Qr = Yo(Yt()),
    n_ = Yo(Jo()),
    nP = Fr(sd()),
    rP = Fr(ad()),
    iP = Fr(ud()),
    r_ = Fr(dd()),
    i_ = pd(),
    sP = Fr(md()),
    oP = Fr(_d()),
    aP = Fr(bd()),
    cP = Fr(wd()),
    Sd;
  (function (n) {
    function e(t) {
      let r = t;
      return r && !!r.inserting && !!r.replacing;
    }
    n.is = e;
  })(Sd || (Sd = {}));
  function uP(n) {
    let t = n || (f => f.toString());
    function r(f) {
      return t(f);
    }
    function i(f) {
      return {
        uri: t(f.uri)
      };
    }
    function s(f) {
      return {
        uri: t(f.uri),
        languageId: f.languageId,
        version: f.version,
        text: f.getText()
      };
    }
    function o(f) {
      return {
        uri: t(f.uri),
        version: f.version
      };
    }
    function a(f) {
      return {
        textDocument: s(f)
      };
    }
    function c(f) {
      let q = f;
      return !!q.document && !!q.contentChanges;
    }
    function l(f) {
      let q = f;
      return !!q.uri && !!q.version;
    }
    function d(f, q, J) {
      if (l(f)) return {
        textDocument: {
          uri: t(f.uri),
          version: f.version
        },
        contentChanges: [{
          text: f.getText()
        }]
      };
      if (c(f)) {
        let Ee = q,
          we = J;
        return {
          textDocument: {
            uri: t(Ee),
            version: we
          },
          contentChanges: f.contentChanges.map(It => {
            let Kn = It.range;
            return {
              range: {
                start: {
                  line: Kn.start.line,
                  character: Kn.start.character
                },
                end: {
                  line: Kn.end.line,
                  character: Kn.end.character
                }
              },
              rangeLength: It.rangeLength,
              text: It.text
            };
          })
        };
      } else throw Error("Unsupported text document change parameter");
    }
    function h(f) {
      return {
        textDocument: i(f)
      };
    }
    function p(f, q = !1) {
      let J = {
        textDocument: i(f)
      };
      return q && (J.text = f.getText()), J;
    }
    function m(f) {
      switch (f) {
        case Xe.TextDocumentSaveReason.Manual:
          return se.TextDocumentSaveReason.Manual;
        case Xe.TextDocumentSaveReason.AfterDelay:
          return se.TextDocumentSaveReason.AfterDelay;
        case Xe.TextDocumentSaveReason.FocusOut:
          return se.TextDocumentSaveReason.FocusOut;
      }
      return se.TextDocumentSaveReason.Manual;
    }
    function g(f) {
      return {
        textDocument: i(f.document),
        reason: m(f.reason)
      };
    }
    function y(f) {
      return {
        files: f.files.map(q => ({
          uri: t(q)
        }))
      };
    }
    function R(f) {
      return {
        files: f.files.map(q => ({
          oldUri: t(q.oldUri),
          newUri: t(q.newUri)
        }))
      };
    }
    function T(f) {
      return {
        files: f.files.map(q => ({
          uri: t(q)
        }))
      };
    }
    function v(f) {
      return {
        files: f.files.map(q => ({
          uri: t(q)
        }))
      };
    }
    function D(f) {
      return {
        files: f.files.map(q => ({
          oldUri: t(q.oldUri),
          newUri: t(q.newUri)
        }))
      };
    }
    function A(f) {
      return {
        files: f.files.map(q => ({
          uri: t(q)
        }))
      };
    }
    function E(f, q) {
      return {
        textDocument: i(f),
        position: ce(q)
      };
    }
    function w(f) {
      switch (f) {
        case Xe.CompletionTriggerKind.TriggerCharacter:
          return se.CompletionTriggerKind.TriggerCharacter;
        case Xe.CompletionTriggerKind.TriggerForIncompleteCompletions:
          return se.CompletionTriggerKind.TriggerForIncompleteCompletions;
        default:
          return se.CompletionTriggerKind.Invoked;
      }
    }
    function S(f, q, J) {
      return {
        textDocument: i(f),
        position: ce(q),
        context: {
          triggerKind: w(J.triggerKind),
          triggerCharacter: J.triggerCharacter
        }
      };
    }
    function x(f) {
      switch (f) {
        case Xe.SignatureHelpTriggerKind.Invoke:
          return se.SignatureHelpTriggerKind.Invoked;
        case Xe.SignatureHelpTriggerKind.TriggerCharacter:
          return se.SignatureHelpTriggerKind.TriggerCharacter;
        case Xe.SignatureHelpTriggerKind.ContentChange:
          return se.SignatureHelpTriggerKind.ContentChange;
      }
    }
    function H(f) {
      return {
        label: f.label
      };
    }
    function O(f) {
      return f.map(H);
    }
    function F(f) {
      return {
        label: f.label,
        parameters: O(f.parameters)
      };
    }
    function $(f) {
      return f.map(F);
    }
    function K(f) {
      return f === void 0 ? f : {
        signatures: $(f.signatures),
        activeSignature: f.activeSignature,
        activeParameter: f.activeParameter
      };
    }
    function ee(f, q, J) {
      return {
        textDocument: i(f),
        position: ce(q),
        context: {
          isRetrigger: J.isRetrigger,
          triggerCharacter: J.triggerCharacter,
          triggerKind: x(J.triggerKind),
          activeSignatureHelp: K(J.activeSignatureHelp)
        }
      };
    }
    function ce(f) {
      return {
        line: f.line,
        character: f.character
      };
    }
    function ue(f) {
      return f == null ? f : {
        line: f.line > se.uinteger.MAX_VALUE ? se.uinteger.MAX_VALUE : f.line,
        character: f.character > se.uinteger.MAX_VALUE ? se.uinteger.MAX_VALUE : f.character
      };
    }
    function te(f, q) {
      return n_.map(f, ue, q);
    }
    function pe(f) {
      return f.map(ue);
    }
    function ie(f) {
      return f == null ? f : {
        start: ue(f.start),
        end: ue(f.end)
      };
    }
    function ft(f) {
      return f.map(ie);
    }
    function ht(f) {
      return f == null ? f : se.Location.create(r(f.uri), ie(f.range));
    }
    function pn(f) {
      switch (f) {
        case Xe.DiagnosticSeverity.Error:
          return se.DiagnosticSeverity.Error;
        case Xe.DiagnosticSeverity.Warning:
          return se.DiagnosticSeverity.Warning;
        case Xe.DiagnosticSeverity.Information:
          return se.DiagnosticSeverity.Information;
        case Xe.DiagnosticSeverity.Hint:
          return se.DiagnosticSeverity.Hint;
      }
    }
    function Hn(f) {
      if (!f) return;
      let q = [];
      for (let J of f) {
        let Ee = gn(J);
        Ee !== void 0 && q.push(Ee);
      }
      return q.length > 0 ? q : void 0;
    }
    function gn(f) {
      switch (f) {
        case Xe.DiagnosticTag.Unnecessary:
          return se.DiagnosticTag.Unnecessary;
        case Xe.DiagnosticTag.Deprecated:
          return se.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function mn(f) {
      return {
        message: f.message,
        location: ht(f.location)
      };
    }
    function Wr(f) {
      return f.map(mn);
    }
    function ci(f) {
      if (f != null) return Qr.number(f) || Qr.string(f) ? f : {
        value: f.value,
        target: r(f.target)
      };
    }
    function mr(f) {
      let q = se.Diagnostic.create(ie(f.range), f.message),
        J = f instanceof i_.ProtocolDiagnostic ? f : void 0;
      J !== void 0 && J.data !== void 0 && (q.data = J.data);
      let Ee = ci(f.code);
      return i_.DiagnosticCode.is(Ee) ? J !== void 0 && J.hasDiagnosticCode ? q.code = Ee : (q.code = Ee.value, q.codeDescription = {
        href: Ee.target
      }) : q.code = Ee, Qr.number(f.severity) && (q.severity = pn(f.severity)), Array.isArray(f.tags) && (q.tags = Hn(f.tags)), f.relatedInformation && (q.relatedInformation = Wr(f.relatedInformation)), f.source && (q.source = f.source), q;
    }
    function yr(f, q) {
      return f == null ? f : n_.map(f, mr, q);
    }
    function _r(f) {
      return f == null ? f : f.map(mr);
    }
    function Xi(f, q) {
      switch (f) {
        case "$string":
          return q;
        case se.MarkupKind.PlainText:
          return {
            kind: f,
            value: q
          };
        case se.MarkupKind.Markdown:
          return {
            kind: f,
            value: q.value
          };
        default:
          return `Unsupported Markup content received. Kind is: ${f}`;
      }
    }
    function ui(f) {
      switch (f) {
        case Xe.CompletionItemTag.Deprecated:
          return se.CompletionItemTag.Deprecated;
      }
    }
    function kt(f) {
      if (f === void 0) return f;
      let q = [];
      for (let J of f) {
        let Ee = ui(J);
        Ee !== void 0 && q.push(Ee);
      }
      return q;
    }
    function Ji(f, q) {
      return q !== void 0 ? q : f + 1;
    }
    function yn(f, q = !1) {
      let J, Ee;
      Qr.string(f.label) ? J = f.label : (J = f.label.label, q && (f.label.detail !== void 0 || f.label.description !== void 0) && (Ee = {
        detail: f.label.detail,
        description: f.label.description
      }));
      let we = {
        label: J
      };
      Ee !== void 0 && (we.labelDetails = Ee);
      let gt = f instanceof nP.default ? f : void 0;
      f.detail && (we.detail = f.detail), f.documentation && (!gt || gt.documentationFormat === "$string" ? we.documentation = f.documentation : we.documentation = Xi(gt.documentationFormat, f.documentation)), f.filterText && (we.filterText = f.filterText), vr(we, f), Qr.number(f.kind) && (we.kind = Ji(f.kind, gt && gt.originalItemKind)), f.sortText && (we.sortText = f.sortText), f.additionalTextEdits && (we.additionalTextEdits = li(f.additionalTextEdits)), f.commitCharacters && (we.commitCharacters = f.commitCharacters.slice()), f.command && (we.command = Ce(f.command)), (f.preselect === !0 || f.preselect === !1) && (we.preselect = f.preselect);
      let It = kt(f.tags);
      if (gt) {
        if (gt.data !== void 0 && (we.data = gt.data), gt.deprecated === !0 || gt.deprecated === !1) {
          if (gt.deprecated === !0 && It !== void 0 && It.length > 0) {
            let Kn = It.indexOf(Xe.CompletionItemTag.Deprecated);
            Kn !== -1 && It.splice(Kn, 1);
          }
          we.deprecated = gt.deprecated;
        }
        gt.insertTextMode !== void 0 && (we.insertTextMode = gt.insertTextMode);
      }
      return It !== void 0 && It.length > 0 && (we.tags = It), we.insertTextMode === void 0 && f.keepWhitespace === !0 && (we.insertTextMode = se.InsertTextMode.adjustIndentation), we;
    }
    function vr(f, q) {
      let J = se.InsertTextFormat.PlainText,
        Ee,
        we;
      q.textEdit ? (Ee = q.textEdit.newText, we = q.textEdit.range) : q.insertText instanceof Xe.SnippetString ? (J = se.InsertTextFormat.Snippet, Ee = q.insertText.value) : Ee = q.insertText, q.range && (we = q.range), f.insertTextFormat = J, q.fromEdit && Ee !== void 0 && we !== void 0 ? f.textEdit = br(Ee, we) : f.insertText = Ee;
    }
    function br(f, q) {
      return Sd.is(q) ? se.InsertReplaceEdit.create(f, ie(q.inserting), ie(q.replacing)) : {
        newText: f,
        range: ie(q)
      };
    }
    function Un(f) {
      return {
        range: ie(f.range),
        newText: f.newText
      };
    }
    function li(f) {
      return f == null ? f : f.map(Un);
    }
    function yt(f) {
      return f <= Xe.SymbolKind.TypeParameter ? f + 1 : se.SymbolKind.Property;
    }
    function nn(f) {
      return f;
    }
    function _t(f) {
      return f.map(nn);
    }
    function Qi(f, q, J) {
      return {
        textDocument: i(f),
        position: ce(q),
        context: {
          includeDeclaration: J.includeDeclaration
        }
      };
    }
    async function pt(f, q) {
      let J = se.CodeAction.create(f.title);
      if (f instanceof r_.default && f.data !== void 0 && (J.data = f.data), f.kind !== void 0 && (J.kind = Vt(f.kind)), f.diagnostics !== void 0 && (J.diagnostics = await yr(f.diagnostics, q)), f.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return f.command !== void 0 && (J.command = Ce(f.command)), f.isPreferred !== void 0 && (J.isPreferred = f.isPreferred), f.disabled !== void 0 && (J.disabled = {
        reason: f.disabled.reason
      }), f.isAI && (J.tags ??= [], J.tags.push(se.CodeActionTag.LLMGenerated)), J;
    }
    function Wn(f) {
      let q = se.CodeAction.create(f.title);
      if (f instanceof r_.default && f.data !== void 0 && (q.data = f.data), f.kind !== void 0 && (q.kind = Vt(f.kind)), f.diagnostics !== void 0 && (q.diagnostics = _r(f.diagnostics)), f.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return f.command !== void 0 && (q.command = Ce(f.command)), f.isPreferred !== void 0 && (q.isPreferred = f.isPreferred), f.disabled !== void 0 && (q.disabled = {
        reason: f.disabled.reason
      }), f.isAI && (q.tags ??= [], q.tags.push(se.CodeActionTag.LLMGenerated)), q;
    }
    async function di(f, q) {
      if (f == null) return f;
      let J;
      return f.only && Qr.string(f.only.value) && (J = [f.only.value]), se.CodeActionContext.create(await yr(f.diagnostics, q), J, Cr(f.triggerKind));
    }
    function zr(f) {
      if (f == null) return f;
      let q;
      return f.only && Qr.string(f.only.value) && (q = [f.only.value]), se.CodeActionContext.create(_r(f.diagnostics), q, Cr(f.triggerKind));
    }
    function Cr(f) {
      switch (f) {
        case Xe.CodeActionTriggerKind.Invoke:
          return se.CodeActionTriggerKind.Invoked;
        case Xe.CodeActionTriggerKind.Automatic:
          return se.CodeActionTriggerKind.Automatic;
        default:
          return;
      }
    }
    function Vt(f) {
      if (f != null) return f.value;
    }
    function b(f) {
      return se.InlineValueContext.create(f.frameId, ie(f.stoppedLocation));
    }
    function L(f, q, J) {
      return {
        textDocument: i(f),
        position: ue(q),
        context: U(J)
      };
    }
    function U(f) {
      return {
        triggerKind: Q(f.triggerKind),
        selectedCompletionInfo: ge(f.selectedCompletionInfo)
      };
    }
    function Q(f) {
      switch (f) {
        case Xe.InlineCompletionTriggerKind.Invoke:
          return se.InlineCompletionTriggerKind.Invoked;
        case Xe.InlineCompletionTriggerKind.Automatic:
          return se.InlineCompletionTriggerKind.Automatic;
      }
    }
    function ge(f) {
      if (f != null) return {
        range: ie(f.range),
        text: f.text
      };
    }
    function Ce(f) {
      let q = se.Command.create(f.title, f.command);
      return f.tooltip && (q.tooltip = f.tooltip), f.arguments && (q.arguments = f.arguments), q;
    }
    function ve(f) {
      let q = se.CodeLens.create(ie(f.range));
      return f.command && (q.command = Ce(f.command)), f instanceof rP.default && f.data && (q.data = f.data), q;
    }
    function He(f, q) {
      let J = {
        tabSize: f.tabSize,
        insertSpaces: f.insertSpaces
      };
      return q.trimTrailingWhitespace && (J.trimTrailingWhitespace = !0), q.trimFinalNewlines && (J.trimFinalNewlines = !0), q.insertFinalNewline && (J.insertFinalNewline = !0), J;
    }
    function Ye(f) {
      return {
        textDocument: i(f)
      };
    }
    function Oe(f) {
      return {
        textDocument: i(f)
      };
    }
    function Me(f) {
      let q = se.DocumentLink.create(ie(f.range));
      f.target && (q.target = r(f.target)), f.tooltip !== void 0 && (q.tooltip = f.tooltip);
      let J = f instanceof iP.default ? f : void 0;
      return J && J.data && (q.data = J.data), q;
    }
    function vt(f) {
      return {
        textDocument: i(f)
      };
    }
    function qt(f) {
      let q = {
        name: f.name,
        kind: yt(f.kind),
        uri: r(f.uri),
        range: ie(f.range),
        selectionRange: ie(f.selectionRange)
      };
      return f.detail !== void 0 && f.detail.length > 0 && (q.detail = f.detail), f.tags !== void 0 && (q.tags = _t(f.tags)), f instanceof sP.default && f.data !== void 0 && (q.data = f.data), q;
    }
    function zn(f) {
      let q = {
        name: f.name,
        kind: yt(f.kind),
        uri: r(f.uri),
        range: ie(f.range),
        selectionRange: ie(f.selectionRange)
      };
      return f.detail !== void 0 && f.detail.length > 0 && (q.detail = f.detail), f.tags !== void 0 && (q.tags = _t(f.tags)), f instanceof oP.default && f.data !== void 0 && (q.data = f.data), q;
    }
    function $t(f) {
      let q = f instanceof aP.default ? {
        name: f.name,
        kind: yt(f.kind),
        location: f.hasRange ? ht(f.location) : {
          uri: t(f.location.uri)
        },
        data: f.data
      } : {
        name: f.name,
        kind: yt(f.kind),
        location: ht(f.location)
      };
      return f.tags !== void 0 && (q.tags = _t(f.tags)), f.containerName !== "" && (q.containerName = f.containerName), q;
    }
    function Mt(f) {
      let q = typeof f.label == "string" ? f.label : f.label.map(fi),
        J = se.InlayHint.create(ue(f.position), q);
      return f.kind !== void 0 && (J.kind = f.kind), f.textEdits !== void 0 && (J.textEdits = li(f.textEdits)), f.tooltip !== void 0 && (J.tooltip = Ys(f.tooltip)), f.paddingLeft !== void 0 && (J.paddingLeft = f.paddingLeft), f.paddingRight !== void 0 && (J.paddingRight = f.paddingRight), f instanceof cP.default && f.data !== void 0 && (J.data = f.data), J;
    }
    function fi(f) {
      let q = se.InlayHintLabelPart.create(f.value);
      return f.location !== void 0 && (q.location = ht(f.location)), f.command !== void 0 && (q.command = Ce(f.command)), f.tooltip !== void 0 && (q.tooltip = Ys(f.tooltip)), q;
    }
    function Ys(f) {
      return typeof f == "string" ? f : {
        kind: se.MarkupKind.Markdown,
        value: f.value
      };
    }
    return {
      asUri: r,
      asTextDocumentIdentifier: i,
      asTextDocumentItem: s,
      asVersionedTextDocumentIdentifier: o,
      asOpenTextDocumentParams: a,
      asChangeTextDocumentParams: d,
      asCloseTextDocumentParams: h,
      asSaveTextDocumentParams: p,
      asWillSaveTextDocumentParams: g,
      asDidCreateFilesParams: y,
      asDidRenameFilesParams: R,
      asDidDeleteFilesParams: T,
      asWillCreateFilesParams: v,
      asWillRenameFilesParams: D,
      asWillDeleteFilesParams: A,
      asTextDocumentPositionParams: E,
      asCompletionParams: S,
      asSignatureHelpParams: ee,
      asWorkerPosition: ce,
      asRange: ie,
      asRanges: ft,
      asPosition: ue,
      asPositions: te,
      asPositionsSync: pe,
      asLocation: ht,
      asDiagnosticSeverity: pn,
      asDiagnosticTag: gn,
      asDiagnostic: mr,
      asDiagnostics: yr,
      asDiagnosticsSync: _r,
      asCompletionItem: yn,
      asTextEdit: Un,
      asSymbolKind: yt,
      asSymbolTag: nn,
      asSymbolTags: _t,
      asReferenceParams: Qi,
      asCodeAction: pt,
      asCodeActionSync: Wn,
      asCodeActionContext: di,
      asCodeActionContextSync: zr,
      asInlineValueContext: b,
      asCommand: Ce,
      asCodeLens: ve,
      asFormattingOptions: He,
      asDocumentSymbolParams: Ye,
      asCodeLensParams: Oe,
      asDocumentLink: Me,
      asDocumentLinkParams: vt,
      asCallHierarchyItem: qt,
      asTypeHierarchyItem: zn,
      asInlayHint: Mt,
      asWorkspaceSymbol: $t,
      asInlineCompletionParams: L,
      asInlineCompletionContext: U
    };
  }
});