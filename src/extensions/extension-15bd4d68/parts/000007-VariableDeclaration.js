var I_ = f(N_ => {
  "use strict";

  Object.defineProperty(N_, "__esModule", {
    value: !0
  });
  var oF = require("vscode"),
    O_ = class extends oF.CodeAction {
      constructor(e, n) {
        super(e), this.data = n;
      }
    };
  N_.default = O_;
});
var w_ = f(jr => {
  "use strict";

  Object.defineProperty(jr, "__esModule", {
    value: !0
  });
  jr.ProtocolDiagnostic = jr.DiagnosticCode = void 0;
  var aF = require("vscode"),
    A_ = An(),
    sF;
  (function (t) {
    function e(n) {
      let r = n;
      return r != null && (A_.number(r.value) || A_.string(r.value)) && A_.string(r.target);
    }
    t.is = e;
  })(sF = jr.DiagnosticCode || (jr.DiagnosticCode = {}));
  var D_ = class extends aF.Diagnostic {
    constructor(e, n, r, i) {
      super(e, n, r), this.data = i, this.hasDiagnosticCode = !1;
    }
  };
  jr.ProtocolDiagnostic = D_;
});
var P_ = f(M_ => {
  "use strict";

  Object.defineProperty(M_, "__esModule", {
    value: !0
  });
  var cF = require("vscode"),
    x_ = class extends cF.CallHierarchyItem {
      constructor(e, n, r, i, o, a, s) {
        super(e, n, r, i, o, a), s !== void 0 && (this.data = s);
      }
    };
  M_.default = x_;
});
var F_ = f(k_ => {
  "use strict";

  Object.defineProperty(k_, "__esModule", {
    value: !0
  });
  var lF = require("vscode"),
    L_ = class extends lF.TypeHierarchyItem {
      constructor(e, n, r, i, o, a, s) {
        super(e, n, r, i, o, a), s !== void 0 && (this.data = s);
      }
    };
  k_.default = L_;
});
var q_ = f(B_ => {
  "use strict";

  Object.defineProperty(B_, "__esModule", {
    value: !0
  });
  var hs = require("vscode"),
    U_ = class extends hs.SymbolInformation {
      constructor(e, n, r, i, o) {
        let a = !(i instanceof hs.Uri);
        super(e, n, r, a ? i : new hs.Location(i, new hs.Range(0, 0, 0, 0))), this.hasRange = a, o !== void 0 && (this.data = o);
      }
    };
  B_.default = U_;
});
var H_ = f(Y_ => {
  "use strict";

  Object.defineProperty(Y_, "__esModule", {
    value: !0
  });
  var dF = require("vscode"),
    G_ = class extends dF.InlayHint {
      constructor(e, n, r) {
        super(e, n, r);
      }
    };
  Y_.default = G_;
});
var CS = f(Ts => {
  "use strict";

  Object.defineProperty(Ts, "__esModule", {
    value: !0
  });
  Ts.createConverter = void 0;
  var Dt = require("vscode"),
    Ne = Re(),
    Pi = An(),
    TS = Ss(),
    uF = h_(),
    _F = C_(),
    pF = y_(),
    mF = I_(),
    bS = w_(),
    gF = P_(),
    fF = F_(),
    EF = q_(),
    SF = H_(),
    V_;
  (function (t) {
    function e(n) {
      let r = n;
      return r && !!r.inserting && !!r.replacing;
    }
    t.is = e;
  })(V_ || (V_ = {}));
  function hF(t) {
    let n = t || (E => E.toString());
    function r(E) {
      return n(E);
    }
    function i(E) {
      return {
        uri: n(E.uri)
      };
    }
    function o(E) {
      return {
        uri: n(E.uri),
        languageId: E.languageId,
        version: E.version,
        text: E.getText()
      };
    }
    function a(E) {
      return {
        uri: n(E.uri),
        version: E.version
      };
    }
    function s(E) {
      return {
        textDocument: o(E)
      };
    }
    function c(E) {
      let B = E;
      return !!B.document && !!B.contentChanges;
    }
    function l(E) {
      let B = E;
      return !!B.uri && !!B.version;
    }
    function d(E, B, re) {
      if (l(E)) return {
        textDocument: {
          uri: n(E.uri),
          version: E.version
        },
        contentChanges: [{
          text: E.getText()
        }]
      };
      if (c(E)) {
        let Ie = B,
          Ve = re;
        return {
          textDocument: {
            uri: n(Ie),
            version: Ve
          },
          contentChanges: E.contentChanges.map(pn => {
            let Un = pn.range;
            return {
              range: {
                start: {
                  line: Un.start.line,
                  character: Un.start.character
                },
                end: {
                  line: Un.end.line,
                  character: Un.end.character
                }
              },
              rangeLength: pn.rangeLength,
              text: pn.text
            };
          })
        };
      } else throw Error("Unsupported text document change parameter");
    }
    function _(E) {
      return {
        textDocument: i(E)
      };
    }
    function u(E, B = !1) {
      let re = {
        textDocument: i(E)
      };
      return B && (re.text = E.getText()), re;
    }
    function p(E) {
      switch (E) {
        case Dt.TextDocumentSaveReason.Manual:
          return Ne.TextDocumentSaveReason.Manual;
        case Dt.TextDocumentSaveReason.AfterDelay:
          return Ne.TextDocumentSaveReason.AfterDelay;
        case Dt.TextDocumentSaveReason.FocusOut:
          return Ne.TextDocumentSaveReason.FocusOut;
      }
      return Ne.TextDocumentSaveReason.Manual;
    }
    function g(E) {
      return {
        textDocument: i(E.document),
        reason: p(E.reason)
      };
    }
    function S(E) {
      return {
        files: E.files.map(B => ({
          uri: n(B)
        }))
      };
    }
    function T(E) {
      return {
        files: E.files.map(B => ({
          oldUri: n(B.oldUri),
          newUri: n(B.newUri)
        }))
      };
    }
    function N(E) {
      return {
        files: E.files.map(B => ({
          uri: n(B)
        }))
      };
    }
    function v(E) {
      return {
        files: E.files.map(B => ({
          uri: n(B)
        }))
      };
    }
    function y(E) {
      return {
        files: E.files.map(B => ({
          oldUri: n(B.oldUri),
          newUri: n(B.newUri)
        }))
      };
    }
    function A(E) {
      return {
        files: E.files.map(B => ({
          uri: n(B)
        }))
      };
    }
    function P(E, B) {
      return {
        textDocument: i(E),
        position: b(B)
      };
    }
    function F(E) {
      switch (E) {
        case Dt.CompletionTriggerKind.TriggerCharacter:
          return Ne.CompletionTriggerKind.TriggerCharacter;
        case Dt.CompletionTriggerKind.TriggerForIncompleteCompletions:
          return Ne.CompletionTriggerKind.TriggerForIncompleteCompletions;
        default:
          return Ne.CompletionTriggerKind.Invoked;
      }
    }
    function G(E, B, re) {
      return {
        textDocument: i(E),
        position: b(B),
        context: {
          triggerKind: F(re.triggerKind),
          triggerCharacter: re.triggerCharacter
        }
      };
    }
    function L(E) {
      switch (E) {
        case Dt.SignatureHelpTriggerKind.Invoke:
          return Ne.SignatureHelpTriggerKind.Invoked;
        case Dt.SignatureHelpTriggerKind.TriggerCharacter:
          return Ne.SignatureHelpTriggerKind.TriggerCharacter;
        case Dt.SignatureHelpTriggerKind.ContentChange:
          return Ne.SignatureHelpTriggerKind.ContentChange;
      }
    }
    function K(E) {
      return {
        label: E.label
      };
    }
    function W(E) {
      return E.map(K);
    }
    function O(E) {
      return {
        label: E.label,
        parameters: W(E.parameters)
      };
    }
    function M(E) {
      return E.map(O);
    }
    function H(E) {
      return E === void 0 ? E : {
        signatures: M(E.signatures),
        activeSignature: E.activeSignature,
        activeParameter: E.activeParameter
      };
    }
    function $(E, B, re) {
      return {
        textDocument: i(E),
        position: b(B),
        context: {
          isRetrigger: re.isRetrigger,
          triggerCharacter: re.triggerCharacter,
          triggerKind: L(re.triggerKind),
          activeSignatureHelp: H(re.activeSignatureHelp)
        }
      };
    }
    function b(E) {
      return {
        line: E.line,
        character: E.character
      };
    }
    function C(E) {
      return E == null ? E : {
        line: E.line > Ne.uinteger.MAX_VALUE ? Ne.uinteger.MAX_VALUE : E.line,
        character: E.character > Ne.uinteger.MAX_VALUE ? Ne.uinteger.MAX_VALUE : E.character
      };
    }
    function I(E, B) {
      return TS.map(E, C, B);
    }
    function D(E) {
      return E == null ? E : {
        start: C(E.start),
        end: C(E.end)
      };
    }
    function q(E) {
      return E == null ? E : Ne.Location.create(r(E.uri), D(E.range));
    }
    function Y(E) {
      switch (E) {
        case Dt.DiagnosticSeverity.Error:
          return Ne.DiagnosticSeverity.Error;
        case Dt.DiagnosticSeverity.Warning:
          return Ne.DiagnosticSeverity.Warning;
        case Dt.DiagnosticSeverity.Information:
          return Ne.DiagnosticSeverity.Information;
        case Dt.DiagnosticSeverity.Hint:
          return Ne.DiagnosticSeverity.Hint;
      }
    }
    function Q(E) {
      if (!E) return;
      let B = [];
      for (let re of E) {
        let Ie = ee(re);
        Ie !== void 0 && B.push(Ie);
      }
      return B.length > 0 ? B : void 0;
    }
    function ee(E) {
      switch (E) {
        case Dt.DiagnosticTag.Unnecessary:
          return Ne.DiagnosticTag.Unnecessary;
        case Dt.DiagnosticTag.Deprecated:
          return Ne.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function be(E) {
      return {
        message: E.message,
        location: q(E.location)
      };
    }
    function Ee(E) {
      return E.map(be);
    }
    function ve(E) {
      if (E != null) return Pi.number(E) || Pi.string(E) ? E : {
        value: E.value,
        target: r(E.target)
      };
    }
    function se(E) {
      let B = Ne.Diagnostic.create(D(E.range), E.message),
        re = E instanceof bS.ProtocolDiagnostic ? E : void 0;
      re !== void 0 && re.data !== void 0 && (B.data = re.data);
      let Ie = ve(E.code);
      return bS.DiagnosticCode.is(Ie) ? re !== void 0 && re.hasDiagnosticCode ? B.code = Ie : (B.code = Ie.value, B.codeDescription = {
        href: Ie.target
      }) : B.code = Ie, Pi.number(E.severity) && (B.severity = Y(E.severity)), Array.isArray(E.tags) && (B.tags = Q(E.tags)), E.relatedInformation && (B.relatedInformation = Ee(E.relatedInformation)), E.source && (B.source = E.source), B;
    }
    function bt(E, B) {
      return E == null ? E : TS.map(E, se, B);
    }
    function Kt(E, B) {
      switch (E) {
        case "$string":
          return B;
        case Ne.MarkupKind.PlainText:
          return {
            kind: E,
            value: B
          };
        case Ne.MarkupKind.Markdown:
          return {
            kind: E,
            value: B.value
          };
        default:
          return `Unsupported Markup content received. Kind is: ${E}`;
      }
    }
    function Z(E) {
      switch (E) {
        case Dt.CompletionItemTag.Deprecated:
          return Ne.CompletionItemTag.Deprecated;
      }
    }
    function we(E) {
      if (E === void 0) return E;
      let B = [];
      for (let re of E) {
        let Ie = Z(re);
        Ie !== void 0 && B.push(Ie);
      }
      return B;
    }
    function j(E, B) {
      return B !== void 0 ? B : E + 1;
    }
    function _e(E, B = !1) {
      let re, Ie;
      Pi.string(E.label) ? re = E.label : (re = E.label.label, B && (E.label.detail !== void 0 || E.label.description !== void 0) && (Ie = {
        detail: E.label.detail,
        description: E.label.description
      }));
      let Ve = {
        label: re
      };
      Ie !== void 0 && (Ve.labelDetails = Ie);
      let Pt = E instanceof uF.default ? E : void 0;
      E.detail && (Ve.detail = E.detail), E.documentation && (!Pt || Pt.documentationFormat === "$string" ? Ve.documentation = E.documentation : Ve.documentation = Kt(Pt.documentationFormat, E.documentation)), E.filterText && (Ve.filterText = E.filterText), ue(Ve, E), Pi.number(E.kind) && (Ve.kind = j(E.kind, Pt && Pt.originalItemKind)), E.sortText && (Ve.sortText = E.sortText), E.additionalTextEdits && (Ve.additionalTextEdits = He(E.additionalTextEdits)), E.commitCharacters && (Ve.commitCharacters = E.commitCharacters.slice()), E.command && (Ve.command = Gt(E.command)), (E.preselect === !0 || E.preselect === !1) && (Ve.preselect = E.preselect);
      let pn = we(E.tags);
      if (Pt) {
        if (Pt.data !== void 0 && (Ve.data = Pt.data), Pt.deprecated === !0 || Pt.deprecated === !1) {
          if (Pt.deprecated === !0 && pn !== void 0 && pn.length > 0) {
            let Un = pn.indexOf(Dt.CompletionItemTag.Deprecated);
            Un !== -1 && pn.splice(Un, 1);
          }
          Ve.deprecated = Pt.deprecated;
        }
        Pt.insertTextMode !== void 0 && (Ve.insertTextMode = Pt.insertTextMode);
      }
      return pn !== void 0 && pn.length > 0 && (Ve.tags = pn), Ve.insertTextMode === void 0 && E.keepWhitespace === !0 && (Ve.insertTextMode = Ne.InsertTextMode.adjustIndentation), Ve;
    }
    function ue(E, B) {
      let re = Ne.InsertTextFormat.PlainText,
        Ie,
        Ve;
      B.textEdit ? (Ie = B.textEdit.newText, Ve = B.textEdit.range) : B.insertText instanceof Dt.SnippetString ? (re = Ne.InsertTextFormat.Snippet, Ie = B.insertText.value) : Ie = B.insertText, B.range && (Ve = B.range), E.insertTextFormat = re, B.fromEdit && Ie !== void 0 && Ve !== void 0 ? E.textEdit = Ae(Ie, Ve) : E.insertText = Ie;
    }
    function Ae(E, B) {
      return V_.is(B) ? Ne.InsertReplaceEdit.create(E, D(B.inserting), D(B.replacing)) : {
        newText: E,
        range: D(B)
      };
    }
    function Ce(E) {
      return {
        range: D(E.range),
        newText: E.newText
      };
    }
    function He(E) {
      return E == null ? E : E.map(Ce);
    }
    function rt(E) {
      return E <= Dt.SymbolKind.TypeParameter ? E + 1 : Ne.SymbolKind.Property;
    }
    function In(E) {
      return E;
    }
    function de(E) {
      return E.map(In);
    }
    function bn(E, B, re) {
      return {
        textDocument: i(E),
        position: b(B),
        context: {
          includeDeclaration: re.includeDeclaration
        }
      };
    }
    async function Ge(E, B) {
      let re = Ne.CodeAction.create(E.title);
      if (E instanceof mF.default && E.data !== void 0 && (re.data = E.data), E.kind !== void 0 && (re.kind = Qt(E.kind)), E.diagnostics !== void 0 && (re.diagnostics = await bt(E.diagnostics, B)), E.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return E.command !== void 0 && (re.command = Gt(E.command)), E.isPreferred !== void 0 && (re.isPreferred = E.isPreferred), E.disabled !== void 0 && (re.disabled = {
        reason: E.disabled.reason
      }), re;
    }
    async function ke(E, B) {
      if (E == null) return E;
      let re;
      return E.only && Pi.string(E.only.value) && (re = [E.only.value]), Ne.CodeActionContext.create(await bt(E.diagnostics, B), re, tn(E.triggerKind));
    }
    function tn(E) {
      switch (E) {
        case Dt.CodeActionTriggerKind.Invoke:
          return Ne.CodeActionTriggerKind.Invoked;
        case Dt.CodeActionTriggerKind.Automatic:
          return Ne.CodeActionTriggerKind.Automatic;
        default:
          return;
      }
    }
    function Qt(E) {
      if (E != null) return E.value;
    }
    function Fn(E) {
      return E == null ? E : Ne.InlineValueContext.create(E.frameId, D(E.stoppedLocation));
    }
    function Gt(E) {
      let B = Ne.Command.create(E.title, E.command);
      return E.arguments && (B.arguments = E.arguments), B;
    }
    function ne(E) {
      let B = Ne.CodeLens.create(D(E.range));
      return E.command && (B.command = Gt(E.command)), E instanceof _F.default && E.data && (B.data = E.data), B;
    }
    function ae(E, B) {
      let re = {
        tabSize: E.tabSize,
        insertSpaces: E.insertSpaces
      };
      return B.trimTrailingWhitespace && (re.trimTrailingWhitespace = !0), B.trimFinalNewlines && (re.trimFinalNewlines = !0), B.insertFinalNewline && (re.insertFinalNewline = !0), re;
    }
    function R(E) {
      return {
        textDocument: i(E)
      };
    }
    function U(E) {
      return {
        textDocument: i(E)
      };
    }
    function X(E) {
      let B = Ne.DocumentLink.create(D(E.range));
      E.target && (B.target = r(E.target)), E.tooltip !== void 0 && (B.tooltip = E.tooltip);
      let re = E instanceof pF.default ? E : void 0;
      return re && re.data && (B.data = re.data), B;
    }
    function ie(E) {
      return {
        textDocument: i(E)
      };
    }
    function Be(E) {
      let B = {
        name: E.name,
        kind: rt(E.kind),
        uri: r(E.uri),
        range: D(E.range),
        selectionRange: D(E.selectionRange)
      };
      return E.detail !== void 0 && E.detail.length > 0 && (B.detail = E.detail), E.tags !== void 0 && (B.tags = de(E.tags)), E instanceof gF.default && E.data !== void 0 && (B.data = E.data), B;
    }
    function Fe(E) {
      let B = {
        name: E.name,
        kind: rt(E.kind),
        uri: r(E.uri),
        range: D(E.range),
        selectionRange: D(E.selectionRange)
      };
      return E.detail !== void 0 && E.detail.length > 0 && (B.detail = E.detail), E.tags !== void 0 && (B.tags = de(E.tags)), E instanceof fF.default && E.data !== void 0 && (B.data = E.data), B;
    }
    function et(E) {
      let B = E instanceof EF.default ? {
        name: E.name,
        kind: rt(E.kind),
        location: E.hasRange ? q(E.location) : {
          uri: n(E.location.uri)
        },
        data: E.data
      } : {
        name: E.name,
        kind: rt(E.kind),
        location: q(E.location)
      };
      return E.tags !== void 0 && (B.tags = de(E.tags)), E.containerName !== "" && (B.containerName = E.containerName), B;
    }
    function at(E) {
      let B = typeof E.label == "string" ? E.label : E.label.map(De),
        re = Ne.InlayHint.create(C(E.position), B);
      return E.kind !== void 0 && (re.kind = E.kind), E.textEdits !== void 0 && (re.textEdits = He(E.textEdits)), E.tooltip !== void 0 && (re.tooltip = Qe(E.tooltip)), E.paddingLeft !== void 0 && (re.paddingLeft = E.paddingLeft), E.paddingRight !== void 0 && (re.paddingRight = E.paddingRight), E instanceof SF.default && E.data !== void 0 && (re.data = E.data), re;
    }
    function De(E) {
      let B = Ne.InlayHintLabelPart.create(E.value);
      return E.location !== void 0 && (B.location = q(E.location)), E.command !== void 0 && (B.command = Gt(E.command)), E.tooltip !== void 0 && (B.tooltip = Qe(E.tooltip)), B;
    }
    function Qe(E) {
      return typeof E == "string" ? E : {
        kind: Ne.MarkupKind.Markdown,
        value: E.value
      };
    }
    return {
      asUri: r,
      asTextDocumentIdentifier: i,
      asTextDocumentItem: o,
      asVersionedTextDocumentIdentifier: a,
      asOpenTextDocumentParams: s,
      asChangeTextDocumentParams: d,
      asCloseTextDocumentParams: _,
      asSaveTextDocumentParams: u,
      asWillSaveTextDocumentParams: g,
      asDidCreateFilesParams: S,
      asDidRenameFilesParams: T,
      asDidDeleteFilesParams: N,
      asWillCreateFilesParams: v,
      asWillRenameFilesParams: y,
      asWillDeleteFilesParams: A,
      asTextDocumentPositionParams: P,
      asCompletionParams: G,
      asSignatureHelpParams: $,
      asWorkerPosition: b,
      asRange: D,
      asPosition: C,
      asPositions: I,
      asLocation: q,
      asDiagnosticSeverity: Y,
      asDiagnosticTag: ee,
      asDiagnostic: se,
      asDiagnostics: bt,
      asCompletionItem: _e,
      asTextEdit: Ce,
      asSymbolKind: rt,
      asSymbolTag: In,
      asSymbolTags: de,
      asReferenceParams: bn,
      asCodeAction: Ge,
      asCodeActionContext: ke,
      asInlineValueContext: Fn,
      asCommand: Gt,
      asCodeLens: ne,
      asFormattingOptions: ae,
      asDocumentSymbolParams: R,
      asCodeLensParams: U,
      asDocumentLink: X,
      asDocumentLinkParams: ie,
      asCallHierarchyItem: Be,
      asTypeHierarchyItem: Fe,
      asInlayHint: at,
      asWorkspaceSymbol: et
    };
  }
  Ts.createConverter = hF;
});