var T_ = T(ln => {
  "use strict";

  var sD = ln && ln.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    oD = ln && ln.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ko = ln && ln.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && sD(t, e, r[i]);
        return oD(t, e), t;
      };
    })(),
    Nr = ln && ln.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(ln, "__esModule", {
    value: !0
  });
  ln.createConverter = pD;
  var Je = ko(require("vscode")),
    ie = ko(oe()),
    Xr = ko(Zt()),
    S_ = ko(Lo()),
    aD = Nr(Nl()),
    cD = Nr(Fl()),
    uD = Nr(Al()),
    P_ = Nr($l()),
    R_ = Wl(),
    lD = Nr(Kl()),
    dD = Nr(Vl()),
    fD = Nr(Xl()),
    hD = Nr(Ql()),
    Yl;
  (function (n) {
    function e(t) {
      let r = t;
      return r && !!r.inserting && !!r.replacing;
    }
    n.is = e;
  })(Yl || (Yl = {}));
  function pD(n) {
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
    function u(d) {
      let S = d;
      return !!S.document && !!S.contentChanges;
    }
    function l(d) {
      let S = d;
      return !!S.uri && !!S.version;
    }
    function f(d, S, J) {
      if (l(d)) return {
        textDocument: {
          uri: t(d.uri),
          version: d.version
        },
        contentChanges: [{
          text: d.getText()
        }]
      };
      if (u(d)) {
        let qe = S,
          De = J;
        return {
          textDocument: {
            uri: t(qe),
            version: De
          },
          contentChanges: d.contentChanges.map(It => {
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
    function h(d) {
      return {
        textDocument: i(d)
      };
    }
    function p(d, S = !1) {
      let J = {
        textDocument: i(d)
      };
      return S && (J.text = d.getText()), J;
    }
    function g(d) {
      switch (d) {
        case Je.TextDocumentSaveReason.Manual:
          return ie.TextDocumentSaveReason.Manual;
        case Je.TextDocumentSaveReason.AfterDelay:
          return ie.TextDocumentSaveReason.AfterDelay;
        case Je.TextDocumentSaveReason.FocusOut:
          return ie.TextDocumentSaveReason.FocusOut;
      }
      return ie.TextDocumentSaveReason.Manual;
    }
    function _(d) {
      return {
        textDocument: i(d.document),
        reason: g(d.reason)
      };
    }
    function y(d) {
      return {
        files: d.files.map(S => ({
          uri: t(S)
        }))
      };
    }
    function D(d) {
      return {
        files: d.files.map(S => ({
          oldUri: t(S.oldUri),
          newUri: t(S.newUri)
        }))
      };
    }
    function E(d) {
      return {
        files: d.files.map(S => ({
          uri: t(S)
        }))
      };
    }
    function C(d) {
      return {
        files: d.files.map(S => ({
          uri: t(S)
        }))
      };
    }
    function I(d) {
      return {
        files: d.files.map(S => ({
          oldUri: t(S.oldUri),
          newUri: t(S.newUri)
        }))
      };
    }
    function k(d) {
      return {
        files: d.files.map(S => ({
          uri: t(S)
        }))
      };
    }
    function j(d, S) {
      return {
        textDocument: i(d),
        position: R(S)
      };
    }
    function ne(d) {
      switch (d) {
        case Je.CompletionTriggerKind.TriggerCharacter:
          return ie.CompletionTriggerKind.TriggerCharacter;
        case Je.CompletionTriggerKind.TriggerForIncompleteCompletions:
          return ie.CompletionTriggerKind.TriggerForIncompleteCompletions;
        default:
          return ie.CompletionTriggerKind.Invoked;
      }
    }
    function de(d, S, J) {
      return {
        textDocument: i(d),
        position: R(S),
        context: {
          triggerKind: ne(J.triggerKind),
          triggerCharacter: J.triggerCharacter
        }
      };
    }
    function ye(d) {
      switch (d) {
        case Je.SignatureHelpTriggerKind.Invoke:
          return ie.SignatureHelpTriggerKind.Invoked;
        case Je.SignatureHelpTriggerKind.TriggerCharacter:
          return ie.SignatureHelpTriggerKind.TriggerCharacter;
        case Je.SignatureHelpTriggerKind.ContentChange:
          return ie.SignatureHelpTriggerKind.ContentChange;
      }
    }
    function qt(d) {
      return {
        label: d.label
      };
    }
    function _n(d) {
      return d.map(qt);
    }
    function $(d) {
      return {
        label: d.label,
        parameters: _n(d.parameters)
      };
    }
    function O(d) {
      return d.map($);
    }
    function V(d) {
      return d === void 0 ? d : {
        signatures: O(d.signatures),
        activeSignature: d.activeSignature,
        activeParameter: d.activeParameter
      };
    }
    function z(d, S, J) {
      return {
        textDocument: i(d),
        position: R(S),
        context: {
          isRetrigger: J.isRetrigger,
          triggerCharacter: J.triggerCharacter,
          triggerKind: ye(J.triggerKind),
          activeSignatureHelp: V(J.activeSignatureHelp)
        }
      };
    }
    function R(d) {
      return {
        line: d.line,
        character: d.character
      };
    }
    function N(d) {
      return d == null ? d : {
        line: d.line > ie.uinteger.MAX_VALUE ? ie.uinteger.MAX_VALUE : d.line,
        character: d.character > ie.uinteger.MAX_VALUE ? ie.uinteger.MAX_VALUE : d.character
      };
    }
    function F(d, S) {
      return S_.map(d, N, S);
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
    function re(d) {
      return d == null ? d : ie.Location.create(r(d.uri), H(d.range));
    }
    function ae(d) {
      switch (d) {
        case Je.DiagnosticSeverity.Error:
          return ie.DiagnosticSeverity.Error;
        case Je.DiagnosticSeverity.Warning:
          return ie.DiagnosticSeverity.Warning;
        case Je.DiagnosticSeverity.Information:
          return ie.DiagnosticSeverity.Information;
        case Je.DiagnosticSeverity.Hint:
          return ie.DiagnosticSeverity.Hint;
      }
    }
    function Ue(d) {
      if (!d) return;
      let S = [];
      for (let J of d) {
        let qe = ve(J);
        qe !== void 0 && S.push(qe);
      }
      return S.length > 0 ? S : void 0;
    }
    function ve(d) {
      switch (d) {
        case Je.DiagnosticTag.Unnecessary:
          return ie.DiagnosticTag.Unnecessary;
        case Je.DiagnosticTag.Deprecated:
          return ie.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function st(d) {
      return {
        message: d.message,
        location: re(d.location)
      };
    }
    function $t(d) {
      return d.map(st);
    }
    function ci(d) {
      if (d != null) return Xr.number(d) || Xr.string(d) ? d : {
        value: d.value,
        target: r(d.target)
      };
    }
    function gr(d) {
      let S = ie.Diagnostic.create(H(d.range), d.message),
        J = d instanceof R_.ProtocolDiagnostic ? d : void 0;
      J !== void 0 && J.data !== void 0 && (S.data = J.data);
      let qe = ci(d.code);
      return R_.DiagnosticCode.is(qe) ? J !== void 0 && J.hasDiagnosticCode ? S.code = qe : (S.code = qe.value, S.codeDescription = {
        href: qe.target
      }) : S.code = qe, Xr.number(d.severity) && (S.severity = ae(d.severity)), Array.isArray(d.tags) && (S.tags = Ue(d.tags)), d.relatedInformation && (S.relatedInformation = $t(d.relatedInformation)), d.source && (S.source = d.source), S;
    }
    function mr(d, S) {
      return d == null ? d : S_.map(d, gr, S);
    }
    function _r(d) {
      return d == null ? d : d.map(gr);
    }
    function Xi(d, S) {
      switch (d) {
        case "$string":
          return S;
        case ie.MarkupKind.PlainText:
          return {
            kind: d,
            value: S
          };
        case ie.MarkupKind.Markdown:
          return {
            kind: d,
            value: S.value
          };
        default:
          return `Unsupported Markup content received. Kind is: ${d}`;
      }
    }
    function ui(d) {
      switch (d) {
        case Je.CompletionItemTag.Deprecated:
          return ie.CompletionItemTag.Deprecated;
      }
    }
    function Ht(d) {
      if (d === void 0) return d;
      let S = [];
      for (let J of d) {
        let qe = ui(J);
        qe !== void 0 && S.push(qe);
      }
      return S;
    }
    function Ji(d, S) {
      return S !== void 0 ? S : d + 1;
    }
    function yn(d, S = !1) {
      let J, qe;
      Xr.string(d.label) ? J = d.label : (J = d.label.label, S && (d.label.detail !== void 0 || d.label.description !== void 0) && (qe = {
        detail: d.label.detail,
        description: d.label.description
      }));
      let De = {
        label: J
      };
      qe !== void 0 && (De.labelDetails = qe);
      let pt = d instanceof aD.default ? d : void 0;
      d.detail && (De.detail = d.detail), d.documentation && (!pt || pt.documentationFormat === "$string" ? De.documentation = d.documentation : De.documentation = Xi(pt.documentationFormat, d.documentation)), d.filterText && (De.filterText = d.filterText), yr(De, d), Xr.number(d.kind) && (De.kind = Ji(d.kind, pt && pt.originalItemKind)), d.sortText && (De.sortText = d.sortText), d.additionalTextEdits && (De.additionalTextEdits = li(d.additionalTextEdits)), d.commitCharacters && (De.commitCharacters = d.commitCharacters.slice()), d.command && (De.command = we(d.command)), (d.preselect === !0 || d.preselect === !1) && (De.preselect = d.preselect);
      let It = Ht(d.tags);
      if (pt) {
        if (pt.data !== void 0 && (De.data = pt.data), pt.deprecated === !0 || pt.deprecated === !1) {
          if (pt.deprecated === !0 && It !== void 0 && It.length > 0) {
            let Kn = It.indexOf(Je.CompletionItemTag.Deprecated);
            Kn !== -1 && It.splice(Kn, 1);
          }
          De.deprecated = pt.deprecated;
        }
        pt.insertTextMode !== void 0 && (De.insertTextMode = pt.insertTextMode);
      }
      return It !== void 0 && It.length > 0 && (De.tags = It), De.insertTextMode === void 0 && d.keepWhitespace === !0 && (De.insertTextMode = ie.InsertTextMode.adjustIndentation), De;
    }
    function yr(d, S) {
      let J = ie.InsertTextFormat.PlainText,
        qe,
        De;
      S.textEdit ? (qe = S.textEdit.newText, De = S.textEdit.range) : S.insertText instanceof Je.SnippetString ? (J = ie.InsertTextFormat.Snippet, qe = S.insertText.value) : qe = S.insertText, S.range && (De = S.range), d.insertTextFormat = J, S.fromEdit && qe !== void 0 && De !== void 0 ? d.textEdit = vr(qe, De) : d.insertText = qe;
    }
    function vr(d, S) {
      return Yl.is(S) ? ie.InsertReplaceEdit.create(d, H(S.inserting), H(S.replacing)) : {
        newText: d,
        range: H(S)
      };
    }
    function Un(d) {
      return {
        range: H(d.range),
        newText: d.newText
      };
    }
    function li(d) {
      return d == null ? d : d.map(Un);
    }
    function mt(d) {
      return d <= Je.SymbolKind.TypeParameter ? d + 1 : ie.SymbolKind.Property;
    }
    function sn(d) {
      return d;
    }
    function _t(d) {
      return d.map(sn);
    }
    function Qi(d, S, J) {
      return {
        textDocument: i(d),
        position: R(S),
        context: {
          includeDeclaration: J.includeDeclaration
        }
      };
    }
    async function ht(d, S) {
      let J = ie.CodeAction.create(d.title);
      if (d instanceof P_.default && d.data !== void 0 && (J.data = d.data), d.kind !== void 0 && (J.kind = Jt(d.kind)), d.diagnostics !== void 0 && (J.diagnostics = await mr(d.diagnostics, S)), d.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return d.command !== void 0 && (J.command = we(d.command)), d.isPreferred !== void 0 && (J.isPreferred = d.isPreferred), d.disabled !== void 0 && (J.disabled = {
        reason: d.disabled.reason
      }), d.isAI && (J.tags ??= [], J.tags.push(ie.CodeActionTag.LLMGenerated)), J;
    }
    function Wn(d) {
      let S = ie.CodeAction.create(d.title);
      if (d instanceof P_.default && d.data !== void 0 && (S.data = d.data), d.kind !== void 0 && (S.kind = Jt(d.kind)), d.diagnostics !== void 0 && (S.diagnostics = _r(d.diagnostics)), d.edit !== void 0) throw new Error("VS Code code actions can only be converted to a protocol code action without an edit.");
      return d.command !== void 0 && (S.command = we(d.command)), d.isPreferred !== void 0 && (S.isPreferred = d.isPreferred), d.disabled !== void 0 && (S.disabled = {
        reason: d.disabled.reason
      }), d.isAI && (S.tags ??= [], S.tags.push(ie.CodeActionTag.LLMGenerated)), S;
    }
    async function di(d, S) {
      if (d == null) return d;
      let J;
      return d.only && Xr.string(d.only.value) && (J = [d.only.value]), ie.CodeActionContext.create(await mr(d.diagnostics, S), J, br(d.triggerKind));
    }
    function zr(d) {
      if (d == null) return d;
      let S;
      return d.only && Xr.string(d.only.value) && (S = [d.only.value]), ie.CodeActionContext.create(_r(d.diagnostics), S, br(d.triggerKind));
    }
    function br(d) {
      switch (d) {
        case Je.CodeActionTriggerKind.Invoke:
          return ie.CodeActionTriggerKind.Invoked;
        case Je.CodeActionTriggerKind.Automatic:
          return ie.CodeActionTriggerKind.Automatic;
        default:
          return;
      }
    }
    function Jt(d) {
      if (d != null) return d.value;
    }
    function v(d) {
      return ie.InlineValueContext.create(d.frameId, H(d.stoppedLocation));
    }
    function M(d, S, J) {
      return {
        textDocument: i(d),
        position: N(S),
        context: A(J)
      };
    }
    function A(d) {
      return {
        triggerKind: Q(d.triggerKind),
        selectedCompletionInfo: pe(d.selectedCompletionInfo)
      };
    }
    function Q(d) {
      switch (d) {
        case Je.InlineCompletionTriggerKind.Invoke:
          return ie.InlineCompletionTriggerKind.Invoked;
        case Je.InlineCompletionTriggerKind.Automatic:
          return ie.InlineCompletionTriggerKind.Automatic;
      }
    }
    function pe(d) {
      if (d != null) return {
        range: H(d.range),
        text: d.text
      };
    }
    function we(d) {
      let S = ie.Command.create(d.title, d.command);
      return d.tooltip && (S.tooltip = d.tooltip), d.arguments && (S.arguments = d.arguments), S;
    }
    function be(d) {
      let S = ie.CodeLens.create(H(d.range));
      return d.command && (S.command = we(d.command)), d instanceof cD.default && d.data && (S.data = d.data), S;
    }
    function We(d, S) {
      let J = {
        tabSize: d.tabSize,
        insertSpaces: d.insertSpaces
      };
      return S.trimTrailingWhitespace && (J.trimTrailingWhitespace = !0), S.trimFinalNewlines && (J.trimFinalNewlines = !0), S.insertFinalNewline && (J.insertFinalNewline = !0), J;
    }
    function Ze(d) {
      return {
        textDocument: i(d)
      };
    }
    function Ee(d) {
      return {
        textDocument: i(d)
      };
    }
    function Ie(d) {
      let S = ie.DocumentLink.create(H(d.range));
      d.target && (S.target = r(d.target)), d.tooltip !== void 0 && (S.tooltip = d.tooltip);
      let J = d instanceof uD.default ? d : void 0;
      return J && J.data && (S.data = J.data), S;
    }
    function yt(d) {
      return {
        textDocument: i(d)
      };
    }
    function xt(d) {
      let S = {
        name: d.name,
        kind: mt(d.kind),
        uri: r(d.uri),
        range: H(d.range),
        selectionRange: H(d.selectionRange)
      };
      return d.detail !== void 0 && d.detail.length > 0 && (S.detail = d.detail), d.tags !== void 0 && (S.tags = _t(d.tags)), d instanceof lD.default && d.data !== void 0 && (S.data = d.data), S;
    }
    function zn(d) {
      let S = {
        name: d.name,
        kind: mt(d.kind),
        uri: r(d.uri),
        range: H(d.range),
        selectionRange: H(d.selectionRange)
      };
      return d.detail !== void 0 && d.detail.length > 0 && (S.detail = d.detail), d.tags !== void 0 && (S.tags = _t(d.tags)), d instanceof dD.default && d.data !== void 0 && (S.data = d.data), S;
    }
    function Ut(d) {
      let S = d instanceof fD.default ? {
        name: d.name,
        kind: mt(d.kind),
        location: d.hasRange ? re(d.location) : {
          uri: t(d.location.uri)
        },
        data: d.data
      } : {
        name: d.name,
        kind: mt(d.kind),
        location: re(d.location)
      };
      return d.tags !== void 0 && (S.tags = _t(d.tags)), d.containerName !== "" && (S.containerName = d.containerName), S;
    }
    function Mt(d) {
      let S = typeof d.label == "string" ? d.label : d.label.map(fi),
        J = ie.InlayHint.create(N(d.position), S);
      return d.kind !== void 0 && (J.kind = d.kind), d.textEdits !== void 0 && (J.textEdits = li(d.textEdits)), d.tooltip !== void 0 && (J.tooltip = Js(d.tooltip)), d.paddingLeft !== void 0 && (J.paddingLeft = d.paddingLeft), d.paddingRight !== void 0 && (J.paddingRight = d.paddingRight), d instanceof hD.default && d.data !== void 0 && (J.data = d.data), J;
    }
    function fi(d) {
      let S = ie.InlayHintLabelPart.create(d.value);
      return d.location !== void 0 && (S.location = re(d.location)), d.command !== void 0 && (S.command = we(d.command)), d.tooltip !== void 0 && (S.tooltip = Js(d.tooltip)), S;
    }
    function Js(d) {
      return typeof d == "string" ? d : {
        kind: ie.MarkupKind.Markdown,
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
      asCloseTextDocumentParams: h,
      asSaveTextDocumentParams: p,
      asWillSaveTextDocumentParams: _,
      asDidCreateFilesParams: y,
      asDidRenameFilesParams: D,
      asDidDeleteFilesParams: E,
      asWillCreateFilesParams: C,
      asWillRenameFilesParams: I,
      asWillDeleteFilesParams: k,
      asTextDocumentPositionParams: j,
      asCompletionParams: de,
      asSignatureHelpParams: z,
      asWorkerPosition: R,
      asRange: H,
      asRanges: B,
      asPosition: N,
      asPositions: F,
      asPositionsSync: W,
      asLocation: re,
      asDiagnosticSeverity: ae,
      asDiagnosticTag: ve,
      asDiagnostic: gr,
      asDiagnostics: mr,
      asDiagnosticsSync: _r,
      asCompletionItem: yn,
      asTextEdit: Un,
      asSymbolKind: mt,
      asSymbolTag: sn,
      asSymbolTags: _t,
      asReferenceParams: Qi,
      asCodeAction: ht,
      asCodeActionSync: Wn,
      asCodeActionContext: di,
      asCodeActionContextSync: zr,
      asInlineValueContext: v,
      asCommand: we,
      asCodeLens: be,
      asFormattingOptions: We,
      asDocumentSymbolParams: Ze,
      asCodeLensParams: Ee,
      asDocumentLink: Ie,
      asDocumentLinkParams: yt,
      asCallHierarchyItem: xt,
      asTypeHierarchyItem: zn,
      asInlayHint: Mt,
      asWorkspaceSymbol: Ut,
      asInlineCompletionParams: M,
      asInlineCompletionContext: A
    };
  }
});