var ad = E(sn => {
  "use strict";

  var TS = sn && sn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    OS = sn && sn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Vy = sn && sn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && TS(t, e, r[i]);
        return OS(t, e), t;
      };
    })();
  Object.defineProperty(sn, "__esModule", {
    value: !0
  });
  sn.ProtocolDiagnostic = sn.DiagnosticCode = void 0;
  var ES = Vy(require("vscode")),
    sd = Vy(nn()),
    By;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && (sd.number(r.value) || sd.string(r.value)) && sd.string(r.target);
    }
    n.is = e;
  })(By || (sn.DiagnosticCode = By = {}));
  var od = class extends ES.Diagnostic {
    data;
    hasDiagnosticCode;
    constructor(e, t, r, i) {
      super(e, t, r), this.data = i, this.hasDiagnosticCode = !1;
    }
  };
  sn.ProtocolDiagnostic = od;
});
var ud = E(sr => {
  "use strict";

  var xS = sr && sr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    qS = sr && sr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    MS = sr && sr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && xS(t, e, r[i]);
        return qS(t, e), t;
      };
    })();
  Object.defineProperty(sr, "__esModule", {
    value: !0
  });
  var IS = MS(require("vscode")),
    cd = class extends IS.CallHierarchyItem {
      data;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s, o), a !== void 0 && (this.data = a);
      }
    };
  sr.default = cd;
});
var dd = E(or => {
  "use strict";

  var NS = or && or.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    jS = or && or.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    FS = or && or.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && NS(t, e, r[i]);
        return jS(t, e), t;
      };
    })();
  Object.defineProperty(or, "__esModule", {
    value: !0
  });
  var LS = FS(require("vscode")),
    ld = class extends LS.TypeHierarchyItem {
      data;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s, o), a !== void 0 && (this.data = a);
      }
    };
  or.default = ld;
});
var hd = E(ar => {
  "use strict";

  var AS = ar && ar.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    kS = ar && ar.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    $S = ar && ar.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && AS(t, e, r[i]);
        return kS(t, e), t;
      };
    })();
  Object.defineProperty(ar, "__esModule", {
    value: !0
  });
  var Vo = $S(require("vscode")),
    fd = class extends Vo.SymbolInformation {
      data;
      hasRange;
      constructor(e, t, r, i, s) {
        let o = !(i instanceof Vo.Uri);
        super(e, t, r, o ? i : new Vo.Location(i, new Vo.Range(0, 0, 0, 0))), this.hasRange = o, s !== void 0 && (this.data = s);
      }
    };
  ar.default = fd;
});
var gd = E(cr => {
  "use strict";

  var HS = cr && cr.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    US = cr && cr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    WS = cr && cr.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && HS(t, e, r[i]);
        return US(t, e), t;
      };
    })();
  Object.defineProperty(cr, "__esModule", {
    value: !0
  });
  var zS = WS(require("vscode")),
    pd = class extends zS.InlayHint {
      data;
      constructor(e, t, r) {
        super(e, t, r);
      }
    };
  cr.default = pd;
});
var Qy = E(hn => {
  "use strict";

  var KS = hn && hn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    BS = hn && hn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Go = hn && hn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && KS(t, e, r[i]);
        return BS(t, e), t;
      };
    })(),
    Fr = hn && hn.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(hn, "__esModule", {
    value: !0
  });
  hn.createConverter = eP;
  var Ye = Go(require("vscode")),
    ae = Go(ue()),
    Jr = Go(nn()),
    Gy = Go(Bo()),
    VS = Fr(Yl()),
    GS = Fr(ed()),
    XS = Fr(nd()),
    Xy = Fr(id()),
    Jy = ad(),
    JS = Fr(ud()),
    QS = Fr(dd()),
    YS = Fr(hd()),
    ZS = Fr(gd()),
    md;
  (function (n) {
    function e(t) {
      let r = t;
      return r && !!r.inserting && !!r.replacing;
    }
    n.is = e;
  })(md || (md = {}));
  function eP(n) {
    let t = n || (d => d.toString());
    function r(d) {
      return t(d);
    }
    function i(d) {
      return {
        uri: t(d.uri)
      };
    }
    function s(d) {
      return {
        uri: t(d.uri),
        languageId: d.languageId,
        version: d.version,
        text: d.getText()
      };
    }
    function o(d) {
      return {
        uri: t(d.uri),
        version: d.version
      };
    }
    function a(d) {
      return {
        textDocument: s(d)
      };
    }
    function c(d) {
      let P = d;
      return !!P.document && !!P.contentChanges;
    }
    function u(d) {
      let P = d;
      return !!P.uri && !!P.version;
    }
    function f(d, P, J) {
      if (u(d)) return {
        textDocument: {
          uri: t(d.uri),
          version: d.version
        },
        contentChanges: [{
          text: d.getText()
        }]
      };
      if (c(d)) {
        let qe = P,
          De = J;
        return {
          textDocument: {
            uri: t(qe),
            version: De
          },
          contentChanges: d.contentChanges.map(Ft => {
            let Bn = Ft.range;
            return {
              range: {
                start: {
                  line: Bn.start.line,
                  character: Bn.start.character
                },
                end: {
                  line: Bn.end.line,
                  character: Bn.end.character
                }
              },
              rangeLength: Ft.rangeLength,
              text: Ft.text
            };
          })
        };
      } else throw Error("Unsupported text document change parameter");
    }
    function p(d) {
      return {
        textDocument: i(d)
      };
    }
    function h(d, P = !1) {
      let J = {
        textDocument: i(d)
      };
      return P && (J.text = d.getText()), J;
    }
    function g(d) {
      switch (d) {
        case Ye.TextDocumentSaveReason.Manual:
          return ae.TextDocumentSaveReason.Manual;
        case Ye.TextDocumentSaveReason.AfterDelay:
          return ae.TextDocumentSaveReason.AfterDelay;
        case Ye.TextDocumentSaveReason.FocusOut:
          return ae.TextDocumentSaveReason.FocusOut;
      }
      return ae.TextDocumentSaveReason.Manual;
    }
    function y(d) {
      return {
        textDocument: i(d.document),
        reason: g(d.reason)
      };
    }
    function _(d) {
      return {
        files: d.files.map(P => ({
          uri: t(P)
        }))
      };
    }
    function D(d) {
      return {
        files: d.files.map(P => ({
          oldUri: t(P.oldUri),
          newUri: t(P.newUri)
        }))
      };
    }
    function S(d) {
      return {
        files: d.files.map(P => ({
          uri: t(P)
        }))
      };
    }
    function C(d) {
      return {
        files: d.files.map(P => ({
          uri: t(P)
        }))
      };
    }
    function R(d) {
      return {
        files: d.files.map(P => ({
          oldUri: t(P.oldUri),
          newUri: t(P.newUri)
        }))
      };
    }
    function A(d) {
      return {
        files: d.files.map(P => ({
          uri: t(P)
        }))
      };
    }
    function F(d, P) {
      return {
        textDocument: i(d),
        position: O(P)
      };
    }
    function ee(d) {
      switch (d) {
        case Ye.CompletionTriggerKind.TriggerCharacter:
          return ae.CompletionTriggerKind.TriggerCharacter;
        case Ye.CompletionTriggerKind.TriggerForIncompleteCompletions:
          return ae.CompletionTriggerKind.TriggerForIncompleteCompletions;
        default:
          return ae.CompletionTriggerKind.Invoked;
      }
    }
    function re(d, P, J) {
      return {
        textDocument: i(d),
        position: O(P),
        context: {
          triggerKind: ee(J.triggerKind),
          triggerCharacter: J.triggerCharacter
        }
      };
    }
    function ie(d) {
      switch (d) {
        case Ye.SignatureHelpTriggerKind.Invoke:
          return ae.SignatureHelpTriggerKind.Invoked;
        case Ye.SignatureHelpTriggerKind.TriggerCharacter:
          return ae.SignatureHelpTriggerKind.TriggerCharacter;
        case Ye.SignatureHelpTriggerKind.ContentChange:
          return ae.SignatureHelpTriggerKind.ContentChange;
      }
    }
    function Re(d) {
      return {
        label: d.label
      };
    }
    function Qe(d) {
      return d.map(Re);
    }
    function k(d) {
      return {
        label: d.label,
        parameters: Qe(d.parameters)
      };
    }
    function x(d) {
      return d.map(k);
    }
    function V(d) {
      return d === void 0 ? d : {
        signatures: x(d.signatures),
        activeSignature: d.activeSignature,
        activeParameter: d.activeParameter
      };
    }
    function z(d, P, J) {
      return {
        textDocument: i(d),
        position: O(P),
        context: {
          isRetrigger: J.isRetrigger,
          triggerCharacter: J.triggerCharacter,
          triggerKind: ie(J.triggerKind),
          activeSignatureHelp: V(J.activeSignatureHelp)
        }
      };
    }
    function O(d) {
      return {
        line: d.line,
        character: d.character
      };
    }
    function N(d) {
      return d == null ? d : {
        line: d.line > ae.uinteger.MAX_VALUE ? ae.uinteger.MAX_VALUE : d.line,
        character: d.character > ae.uinteger.MAX_VALUE ? ae.uinteger.MAX_VALUE : d.character
      };
    }
    function j(d, P) {
      return Gy.map(d, N, P);
    }
    function W(d) {
      return d.map(N);
    }
    function H(d) {
      return d == null ? d : {
        start: N(d.start),
        end: N(d.end)
      };
    }
    function B(d) {
      return d.map(H);
    }
    function oe(d) {
      return d == null ? d : ae.Location.create(r(d.uri), H(d.range));
    }
    function le(d) {
      switch (d) {
        case Ye.DiagnosticSeverity.Error:
          return ae.DiagnosticSeverity.Error;
        case Ye.DiagnosticSeverity.Warning:
          return ae.DiagnosticSeverity.Warning;
        case Ye.DiagnosticSeverity.Information:
          return ae.DiagnosticSeverity.Information;
        case Ye.DiagnosticSeverity.Hint:
          return ae.DiagnosticSeverity.Hint;
      }
    }
    function We(d) {
      if (!d) return;
      let P = [];
      for (let J of d) {
        let qe = ve(J);
        qe !== void 0 && P.push(qe);
      }
      return P.length > 0 ? P : void 0;
    }
    function ve(d) {
      switch (d) {
        case Ye.DiagnosticTag.Unnecessary:
          return ae.DiagnosticTag.Unnecessary;
        case Ye.DiagnosticTag.Deprecated:
          return ae.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function at(d) {
      return {
        message: d.message,
        location: oe(d.location)
      };
    }
    function Ut(d) {
      return d.map(at);
    }
    function ai(d) {
      if (d != null) return Jr.number(d) || Jr.string(d) ? d : {
        value: d.value,
        target: r(d.target)
      };
    }
    function mr(d) {
      let P = ae.Diagnostic.create(H(d.range), d.message),
        J = d instanceof Jy.ProtocolDiagnostic ? d : void 0;
      J !== void 0 && J.data !== void 0 && (P.data = J.data);
      let qe = ai(d.code);
      return Jy.DiagnosticCode.is(qe) ? J !== void 0 && J.hasDiagnosticCode ? P.code = qe : (P.code = qe.value, P.codeDescription = {
        href: qe.target
      }) : P.code = qe, Jr.number(d.severity) && (P.severity = le(d.severity)), Array.isArray(d.tags) && (P.tags = We(d.tags)), d.relatedInformation && (P.relatedInformation = Ut(d.relatedInformation)), d.source && (P.source = d.source), P;
    }
    function yr(d, P) {
      return d == null ? d : Gy.map(d, mr, P);
    }
    function _r(d) {
      return d == null ? d : d.map(mr);
    }
    function Vi(d, P) {
      switch (d) {
        case "$string":
          return P;
        case ae.MarkupKind.PlainText:
          return {
            kind: d,
            value: P
          };
        case ae.MarkupKind.Markdown:
          return {
            kind: d,
            value: P.value
          };
        default:
          return `Unsupported Markup content received. Kind is: ${d}`;
      }
    }
    function ci(d) {
      switch (d) {
        case Ye.CompletionItemTag.Deprecated:
          return ae.CompletionItemTag.Deprecated;
      }
    }
    function Wt(d) {
      if (d === void 0) return d;
      let P = [];
      for (let J of d) {
        let qe = ci(J);
        qe !== void 0 && P.push(qe);
      }
      return P;
    }
    function Gi(d, P) {
      return P !== void 0 ? P : d + 1;
    }
    function vn(d, P = !1) {
      let J, qe;
      Jr.string(d.label) ? J = d.label : (J = d.label.label, P && (d.label.detail !== void 0 || d.label.description !== void 0) && (qe = {
        detail: d.label.detail,
        description: d.label.description
      }));
      let De = {
        label: J
      };
      qe !== void 0 && (De.labelDetails = qe);
      let yt = d instanceof VS.default ? d : void 0;
      d.detail && (De.detail = d.detail), d.documentation && (!yt || yt.documentationFormat === "$string" ? De.documentation = d.documentation : De.documentation = Vi(yt.documentationFormat, d.documentation)), d.filterText && (De.filterText = d.filterText), vr(De, d), Jr.number(d.kind) && (De.kind = Gi(d.kind, yt && yt.originalItemKind)), d.sortText && (De.sortText = d.sortText), d.additionalTextEdits && (De.additionalTextEdits = ui(d.additionalTextEdits)), d.commitCharacters && (De.commitCharacters = d.commitCharacters.slice()), d.command && (De.command = we(d.command)), (d.preselect === !0 || d.preselect === !1) && (De.preselect = d.preselect);
      let Ft = Wt(d.tags);
      if (yt) {
        if (yt.data !== void 0 && (De.data = yt.data), yt.deprecated === !0 || yt.deprecated === !1) {
          if (yt.deprecated === !0 && Ft !== void 0 && Ft.length > 0) {
            let Bn = Ft.indexOf(Ye.CompletionItemTag.Deprecated);
            Bn !== -1 && Ft.splice(Bn, 1);
          }
          De.deprecated = yt.deprecated;
        }
        yt.insertTextMode !== void 0 && (De.insertTextMode = yt.insertTextMode);
      }
      return Ft !== void 0 && Ft.length > 0 && (De.tags = Ft), De.insertTextMode === void 0 && d.keepWhitespace === !0 && (De.insertTextMode = ae.InsertTextMode.adjustIndentation), De;
    }
    function vr(d, P) {
      let J = ae.InsertTextFormat.PlainText,
        qe,
        De;
      P.textEdit ? (qe = P.textEdit.newText, De = P.textEdit.range) : P.insertText instanceof Ye.SnippetString ? (J = ae.InsertTextFormat.Snippet, qe = P.insertText.value) : qe = P.insertText, P.range && (De = P.range), d.insertTextFormat = J, P.fromEdit && qe !== void 0 && De !== void 0 ? d.textEdit = br(qe, De) : d.insertText = qe;
    }
    function br(d, P) {
      return md.is(P) ? ae.InsertReplaceEdit.create(d, H(P.inserting), H(P.replacing)) : {
        newText: d,
        range: H(P)
      };
    }
    function Wn(d) {
      return {
        range: H(d.range),
        newText: d.newText
      };
    }
    function ui(d) {
      return d == null ? d : d.map(Wn);
    }
    function bt(d) {
      return d <= Ye.SymbolKind.TypeParameter ? d + 1 : ae.SymbolKind.Property;
    }
    function an(d) {
      return d;
    }
    function Ct(d) {
      return d.map(an);
    }
    function Xi(d, P, J) {
      return {
        textDocument: i(d),
        position: O(P),
        context: {
          includeDeclaration: J.includeDeclaration
        }
      };
    }
    async function mt(d, P) {
      let J = ae.CodeAction.create(d.title);
      if (d instanceof Xy.default && d.data !== void 0 && (J.data = d.data), d.kind !== void 0 && (J.kind = Yt(d.kind)), d.diagnostics !== void 0 && (J.diagnostics = await yr(d.diagnostics, P)), d.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return d.command !== void 0 && (J.command = we(d.command)), d.isPreferred !== void 0 && (J.isPreferred = d.isPreferred), d.disabled !== void 0 && (J.disabled = {
        reason: d.disabled.reason
      }), d.isAI && (J.tags ??= [], J.tags.push(ae.CodeActionTag.LLMGenerated)), J;
    }
    function zn(d) {
      let P = ae.CodeAction.create(d.title);
      if (d instanceof Xy.default && d.data !== void 0 && (P.data = d.data), d.kind !== void 0 && (P.kind = Yt(d.kind)), d.diagnostics !== void 0 && (P.diagnostics = _r(d.diagnostics)), d.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return d.command !== void 0 && (P.command = we(d.command)), d.isPreferred !== void 0 && (P.isPreferred = d.isPreferred), d.disabled !== void 0 && (P.disabled = {
        reason: d.disabled.reason
      }), d.isAI && (P.tags ??= [], P.tags.push(ae.CodeActionTag.LLMGenerated)), P;
    }
    async function li(d, P) {
      if (d == null) return d;
      let J;
      return d.only && Jr.string(d.only.value) && (J = [d.only.value]), ae.CodeActionContext.create(await yr(d.diagnostics, P), J, Cr(d.triggerKind));
    }
    function Wr(d) {
      if (d == null) return d;
      let P;
      return d.only && Jr.string(d.only.value) && (P = [d.only.value]), ae.CodeActionContext.create(_r(d.diagnostics), P, Cr(d.triggerKind));
    }
    function Cr(d) {
      switch (d) {
        case Ye.CodeActionTriggerKind.Invoke:
          return ae.CodeActionTriggerKind.Invoked;
        case Ye.CodeActionTriggerKind.Automatic:
          return ae.CodeActionTriggerKind.Automatic;
        default:
          return;
      }
    }
    function Yt(d) {
      if (d != null) return d.value;
    }
    function v(d) {
      return ae.InlineValueContext.create(d.frameId, H(d.stoppedLocation));
    }
    function I(d, P, J) {
      return {
        textDocument: i(d),
        position: N(P),
        context: $(J)
      };
    }
    function $(d) {
      return {
        triggerKind: Q(d.triggerKind),
        selectedCompletionInfo: ge(d.selectedCompletionInfo)
      };
    }
    function Q(d) {
      switch (d) {
        case Ye.InlineCompletionTriggerKind.Invoke:
          return ae.InlineCompletionTriggerKind.Invoked;
        case Ye.InlineCompletionTriggerKind.Automatic:
          return ae.InlineCompletionTriggerKind.Automatic;
      }
    }
    function ge(d) {
      if (d != null) return {
        range: H(d.range),
        text: d.text
      };
    }
    function we(d) {
      let P = ae.Command.create(d.title, d.command);
      return d.tooltip && (P.tooltip = d.tooltip), d.arguments && (P.arguments = d.arguments), P;
    }
    function be(d) {
      let P = ae.CodeLens.create(H(d.range));
      return d.command && (P.command = we(d.command)), d instanceof GS.default && d.data && (P.data = d.data), P;
    }
    function ze(d, P) {
      let J = {
        tabSize: d.tabSize,
        insertSpaces: d.insertSpaces
      };
      return P.trimTrailingWhitespace && (J.trimTrailingWhitespace = !0), P.trimFinalNewlines && (J.trimFinalNewlines = !0), P.insertFinalNewline && (J.insertFinalNewline = !0), J;
    }
    function tt(d) {
      return {
        textDocument: i(d)
      };
    }
    function xe(d) {
      return {
        textDocument: i(d)
      };
    }
    function Ne(d) {
      let P = ae.DocumentLink.create(H(d.range));
      d.target && (P.target = r(d.target)), d.tooltip !== void 0 && (P.tooltip = d.tooltip);
      let J = d instanceof XS.default ? d : void 0;
      return J && J.data && (P.data = J.data), P;
    }
    function wt(d) {
      return {
        textDocument: i(d)
      };
    }
    function Nt(d) {
      let P = {
        name: d.name,
        kind: bt(d.kind),
        uri: r(d.uri),
        range: H(d.range),
        selectionRange: H(d.selectionRange)
      };
      return d.detail !== void 0 && d.detail.length > 0 && (P.detail = d.detail), d.tags !== void 0 && (P.tags = Ct(d.tags)), d instanceof JS.default && d.data !== void 0 && (P.data = d.data), P;
    }
    function Kn(d) {
      let P = {
        name: d.name,
        kind: bt(d.kind),
        uri: r(d.uri),
        range: H(d.range),
        selectionRange: H(d.selectionRange)
      };
      return d.detail !== void 0 && d.detail.length > 0 && (P.detail = d.detail), d.tags !== void 0 && (P.tags = Ct(d.tags)), d instanceof QS.default && d.data !== void 0 && (P.data = d.data), P;
    }
    function zt(d) {
      let P = d instanceof YS.default ? {
        name: d.name,
        kind: bt(d.kind),
        location: d.hasRange ? oe(d.location) : {
          uri: t(d.location.uri)
        },
        data: d.data
      } : {
        name: d.name,
        kind: bt(d.kind),
        location: oe(d.location)
      };
      return d.tags !== void 0 && (P.tags = Ct(d.tags)), d.containerName !== "" && (P.containerName = d.containerName), P;
    }
    function jt(d) {
      let P = typeof d.label == "string" ? d.label : d.label.map(di),
        J = ae.InlayHint.create(N(d.position), P);
      return d.kind !== void 0 && (J.kind = d.kind), d.textEdits !== void 0 && (J.textEdits = ui(d.textEdits)), d.tooltip !== void 0 && (J.tooltip = Gs(d.tooltip)), d.paddingLeft !== void 0 && (J.paddingLeft = d.paddingLeft), d.paddingRight !== void 0 && (J.paddingRight = d.paddingRight), d instanceof ZS.default && d.data !== void 0 && (J.data = d.data), J;
    }
    function di(d) {
      let P = ae.InlayHintLabelPart.create(d.value);
      return d.location !== void 0 && (P.location = oe(d.location)), d.command !== void 0 && (P.command = we(d.command)), d.tooltip !== void 0 && (P.tooltip = Gs(d.tooltip)), P;
    }
    function Gs(d) {
      return typeof d == "string" ? d : {
        kind: ae.MarkupKind.Markdown,
        value: d.value
      };
    }
    return {
      asUri: r,
      asTextDocumentIdentifier: i,
      asTextDocumentItem: s,
      asVersionedTextDocumentIdentifier: o,
      asOpenTextDocumentParams: a,
      asChangeTextDocumentParams: f,
      asCloseTextDocumentParams: p,
      asSaveTextDocumentParams: h,
      asWillSaveTextDocumentParams: y,
      asDidCreateFilesParams: _,
      asDidRenameFilesParams: D,
      asDidDeleteFilesParams: S,
      asWillCreateFilesParams: C,
      asWillRenameFilesParams: R,
      asWillDeleteFilesParams: A,
      asTextDocumentPositionParams: F,
      asCompletionParams: re,
      asSignatureHelpParams: z,
      asWorkerPosition: O,
      asRange: H,
      asRanges: B,
      asPosition: N,
      asPositions: j,
      asPositionsSync: W,
      asLocation: oe,
      asDiagnosticSeverity: le,
      asDiagnosticTag: ve,
      asDiagnostic: mr,
      asDiagnostics: yr,
      asDiagnosticsSync: _r,
      asCompletionItem: vn,
      asTextEdit: Wn,
      asSymbolKind: bt,
      asSymbolTag: an,
      asSymbolTags: Ct,
      asReferenceParams: Xi,
      asCodeAction: mt,
      asCodeActionSync: zn,
      asCodeActionContext: li,
      asCodeActionContextSync: Wr,
      asInlineValueContext: v,
      asCommand: we,
      asCodeLens: be,
      asFormattingOptions: ze,
      asDocumentSymbolParams: tt,
      asCodeLensParams: xe,
      asDocumentLink: Ne,
      asDocumentLinkParams: wt,
      asCallHierarchyItem: Nt,
      asTypeHierarchyItem: Kn,
      asInlayHint: jt,
      asWorkspaceSymbol: zt,
      asInlineCompletionParams: I,
      asInlineCompletionContext: $
    };
  }
});