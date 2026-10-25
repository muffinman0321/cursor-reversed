var yS = f(Cs => {
  "use strict";

  Object.defineProperty(Cs, "__esModule", {
    value: !0
  });
  Cs.createConverter = void 0;
  var oe = require("vscode"),
    Te = Re(),
    xn = An(),
    $e = Ss(),
    TF = h_(),
    bF = C_(),
    CF = y_(),
    vF = I_(),
    vS = w_(),
    RF = P_(),
    yF = F_(),
    OF = q_(),
    NF = H_(),
    RS = Re(),
    bs;
  (function (t) {
    function e(n) {
      let r = n;
      return r && xn.string(r.language) && xn.string(r.value);
    }
    t.is = e;
  })(bs || (bs = {}));
  function IF(t, e, n) {
    let i = t || (m => oe.Uri.parse(m));
    function o(m) {
      return i(m);
    }
    function a(m) {
      let x = [];
      for (let z of m) if (typeof z == "string") x.push(z);else if (RS.NotebookCellTextDocumentFilter.is(z)) {
        if (typeof z.notebook == "string") x.push({
          notebookType: z.notebook,
          language: z.language
        });else {
          let me = z.notebook.notebookType ?? "*";
          x.push({
            notebookType: me,
            scheme: z.notebook.scheme,
            pattern: z.notebook.pattern,
            language: z.language
          });
        }
      } else RS.TextDocumentFilter.is(z) && x.push({
        language: z.language,
        scheme: z.scheme,
        pattern: z.pattern
      });
      return x;
    }
    async function s(m, x) {
      return $e.map(m, l, x);
    }
    function c(m) {
      let x = new Array(m.length);
      for (let z = 0; z < m.length; z++) x[z] = l(m[z]);
      return x;
    }
    function l(m) {
      let x = new vS.ProtocolDiagnostic(g(m.range), m.message, T(m.severity), m.data);
      if (m.code !== void 0) {
        if (typeof m.code == "string" || typeof m.code == "number") Te.CodeDescription.is(m.codeDescription) ? x.code = {
          value: m.code,
          target: o(m.codeDescription.href)
        } : x.code = m.code;else if (vS.DiagnosticCode.is(m.code)) {
          x.hasDiagnosticCode = !0;
          let z = m.code;
          x.code = {
            value: z.value,
            target: o(z.target)
          };
        }
      }
      return m.source && (x.source = m.source), m.relatedInformation && (x.relatedInformation = d(m.relatedInformation)), Array.isArray(m.tags) && (x.tags = _(m.tags)), x;
    }
    function d(m) {
      let x = new Array(m.length);
      for (let z = 0; z < m.length; z++) {
        let me = m[z];
        x[z] = new oe.DiagnosticRelatedInformation(ee(me.location), me.message);
      }
      return x;
    }
    function _(m) {
      if (!m) return;
      let x = [];
      for (let z of m) {
        let me = u(z);
        me !== void 0 && x.push(me);
      }
      return x.length > 0 ? x : void 0;
    }
    function u(m) {
      switch (m) {
        case Te.DiagnosticTag.Unnecessary:
          return oe.DiagnosticTag.Unnecessary;
        case Te.DiagnosticTag.Deprecated:
          return oe.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function p(m) {
      return m ? new oe.Position(m.line, m.character) : void 0;
    }
    function g(m) {
      return m ? new oe.Range(m.start.line, m.start.character, m.end.line, m.end.character) : void 0;
    }
    async function S(m, x) {
      return $e.map(m, z => new oe.Range(z.start.line, z.start.character, z.end.line, z.end.character), x);
    }
    function T(m) {
      if (m == null) return oe.DiagnosticSeverity.Error;
      switch (m) {
        case Te.DiagnosticSeverity.Error:
          return oe.DiagnosticSeverity.Error;
        case Te.DiagnosticSeverity.Warning:
          return oe.DiagnosticSeverity.Warning;
        case Te.DiagnosticSeverity.Information:
          return oe.DiagnosticSeverity.Information;
        case Te.DiagnosticSeverity.Hint:
          return oe.DiagnosticSeverity.Hint;
      }
      return oe.DiagnosticSeverity.Error;
    }
    function N(m) {
      if (xn.string(m)) return y(m);
      if (bs.is(m)) return y().appendCodeblock(m.value, m.language);
      if (Array.isArray(m)) {
        let x = [];
        for (let z of m) {
          let me = y();
          bs.is(z) ? me.appendCodeblock(z.value, z.language) : me.appendMarkdown(z), x.push(me);
        }
        return x;
      } else return y(m);
    }
    function v(m) {
      if (xn.string(m)) return m;
      switch (m.kind) {
        case Te.MarkupKind.Markdown:
          return y(m.value);
        case Te.MarkupKind.PlainText:
          return m.value;
        default:
          return `Unsupported Markup content received. Kind is: ${m.kind}`;
      }
    }
    function y(m) {
      let x;
      if (m === void 0 || typeof m == "string") x = new oe.MarkdownString(m);else switch (m.kind) {
        case Te.MarkupKind.Markdown:
          x = new oe.MarkdownString(m.value);
          break;
        case Te.MarkupKind.PlainText:
          x = new oe.MarkdownString(), x.appendText(m.value);
          break;
        default:
          x = new oe.MarkdownString(), x.appendText(`Unsupported Markup content received. Kind is: ${m.kind}`);
          break;
      }
      return x.isTrusted = e, x.supportHtml = n, x;
    }
    function A(m) {
      if (m) return new oe.Hover(N(m.contents), g(m.range));
    }
    async function P(m, x, z) {
      if (!m) return;
      if (Array.isArray(m)) return $e.map(m, Bn => W(Bn, x), z);
      let me = m,
        {
          defaultRange: nn,
          commitCharacters: Bt
        } = F(me, x),
        Xe = await $e.map(me.items, Bn => W(Bn, Bt, nn, me.itemDefaults?.insertTextMode, me.itemDefaults?.insertTextFormat, me.itemDefaults?.data), z);
      return new oe.CompletionList(Xe, me.isIncomplete);
    }
    function F(m, x) {
      let z = m.itemDefaults?.editRange,
        me = m.itemDefaults?.commitCharacters ?? x;
      return Te.Range.is(z) ? {
        defaultRange: g(z),
        commitCharacters: me
      } : z !== void 0 ? {
        defaultRange: {
          inserting: g(z.insert),
          replacing: g(z.replace)
        },
        commitCharacters: me
      } : {
        defaultRange: void 0,
        commitCharacters: me
      };
    }
    function G(m) {
      return Te.CompletionItemKind.Text <= m && m <= Te.CompletionItemKind.TypeParameter ? [m - 1, void 0] : [oe.CompletionItemKind.Text, m];
    }
    function L(m) {
      switch (m) {
        case Te.CompletionItemTag.Deprecated:
          return oe.CompletionItemTag.Deprecated;
      }
    }
    function K(m) {
      if (m == null) return [];
      let x = [];
      for (let z of m) {
        let me = L(z);
        me !== void 0 && x.push(me);
      }
      return x;
    }
    function W(m, x, z, me, nn, Bt) {
      let Xe = K(m.tags),
        Bn = O(m),
        tt = new TF.default(Bn);
      m.detail && (tt.detail = m.detail), m.documentation && (tt.documentation = v(m.documentation), tt.documentationFormat = xn.string(m.documentation) ? "$string" : m.documentation.kind), m.filterText && (tt.filterText = m.filterText);
      let Eo = M(m, z, nn);
      if (Eo && (tt.insertText = Eo.text, tt.range = Eo.range, tt.fromEdit = Eo.fromEdit), xn.number(m.kind)) {
        let [Ff, zl] = G(m.kind);
        tt.kind = Ff, zl && (tt.originalItemKind = zl);
      }
      m.sortText && (tt.sortText = m.sortText), m.additionalTextEdits && (tt.additionalTextEdits = C(m.additionalTextEdits));
      let $l = m.commitCharacters !== void 0 ? xn.stringArray(m.commitCharacters) ? m.commitCharacters : void 0 : x;
      $l && (tt.commitCharacters = $l.slice()), m.command && (tt.command = de(m.command)), (m.deprecated === !0 || m.deprecated === !1) && (tt.deprecated = m.deprecated, m.deprecated === !0 && Xe.push(oe.CompletionItemTag.Deprecated)), (m.preselect === !0 || m.preselect === !1) && (tt.preselect = m.preselect);
      let Wl = m.data ?? Bt;
      Wl !== void 0 && (tt.data = Wl), Xe.length > 0 && (tt.tags = Xe);
      let ka = m.insertTextMode ?? me;
      return ka !== void 0 && (tt.insertTextMode = ka, ka === Te.InsertTextMode.asIs && (tt.keepWhitespace = !0)), tt;
    }
    function O(m) {
      return Te.CompletionItemLabelDetails.is(m.labelDetails) ? {
        label: m.label,
        detail: m.labelDetails.detail,
        description: m.labelDetails.description
      } : m.label;
    }
    function M(m, x, z) {
      let me = m.insertTextFormat ?? z;
      if (m.textEdit !== void 0 || x !== void 0) {
        let [nn, Bt] = m.textEdit !== void 0 ? H(m.textEdit) : [x, m.textEditText ?? m.label];
        return me === Te.InsertTextFormat.Snippet ? {
          text: new oe.SnippetString(Bt),
          range: nn,
          fromEdit: !0
        } : {
          text: Bt,
          range: nn,
          fromEdit: !0
        };
      } else return m.insertText ? me === Te.InsertTextFormat.Snippet ? {
        text: new oe.SnippetString(m.insertText),
        fromEdit: !1
      } : {
        text: m.insertText,
        fromEdit: !1
      } : void 0;
    }
    function H(m) {
      return Te.InsertReplaceEdit.is(m) ? [{
        inserting: g(m.insert),
        replacing: g(m.replace)
      }, m.newText] : [g(m.range), m.newText];
    }
    function $(m) {
      if (m) return new oe.TextEdit(g(m.range), m.newText);
    }
    async function b(m, x) {
      if (m) return $e.map(m, $, x);
    }
    function C(m) {
      if (!m) return;
      let x = new Array(m.length);
      for (let z = 0; z < m.length; z++) x[z] = $(m[z]);
      return x;
    }
    async function I(m, x) {
      if (!m) return;
      let z = new oe.SignatureHelp();
      return xn.number(m.activeSignature) ? z.activeSignature = m.activeSignature : z.activeSignature = 0, xn.number(m.activeParameter) ? z.activeParameter = m.activeParameter : z.activeParameter = 0, m.signatures && (z.signatures = await D(m.signatures, x)), z;
    }
    async function D(m, x) {
      return $e.mapAsync(m, q, x);
    }
    async function q(m, x) {
      let z = new oe.SignatureInformation(m.label);
      return m.documentation !== void 0 && (z.documentation = v(m.documentation)), m.parameters !== void 0 && (z.parameters = await Y(m.parameters, x)), m.activeParameter !== void 0 && (z.activeParameter = m.activeParameter), z;
    }
    function Y(m, x) {
      return $e.map(m, Q, x);
    }
    function Q(m) {
      let x = new oe.ParameterInformation(m.label);
      return m.documentation && (x.documentation = v(m.documentation)), x;
    }
    function ee(m) {
      return m ? new oe.Location(i(m.uri), g(m.range)) : void 0;
    }
    async function be(m, x) {
      if (m) return se(m, x);
    }
    async function Ee(m, x) {
      if (m) return se(m, x);
    }
    function ve(m) {
      if (!m) return;
      let x = {
        targetUri: i(m.targetUri),
        targetRange: g(m.targetRange),
        originSelectionRange: g(m.originSelectionRange),
        targetSelectionRange: g(m.targetSelectionRange)
      };
      if (!x.targetSelectionRange) throw new Error("targetSelectionRange must not be undefined or null");
      return x;
    }
    async function se(m, x) {
      if (m) if (xn.array(m)) {
        if (m.length === 0) return [];
        if (Te.LocationLink.is(m[0])) {
          let z = m;
          return $e.map(z, ve, x);
        } else {
          let z = m;
          return $e.map(z, ee, x);
        }
      } else return Te.LocationLink.is(m) ? [ve(m)] : ee(m);
    }
    async function bt(m, x) {
      if (m) return $e.map(m, ee, x);
    }
    async function Kt(m, x) {
      if (m) return $e.map(m, Z, x);
    }
    function Z(m) {
      let x = new oe.DocumentHighlight(g(m.range));
      return xn.number(m.kind) && (x.kind = we(m.kind)), x;
    }
    function we(m) {
      switch (m) {
        case Te.DocumentHighlightKind.Text:
          return oe.DocumentHighlightKind.Text;
        case Te.DocumentHighlightKind.Read:
          return oe.DocumentHighlightKind.Read;
        case Te.DocumentHighlightKind.Write:
          return oe.DocumentHighlightKind.Write;
      }
      return oe.DocumentHighlightKind.Text;
    }
    async function j(m, x) {
      if (m) return $e.map(m, Ce, x);
    }
    function _e(m) {
      return m <= Te.SymbolKind.TypeParameter ? m - 1 : oe.SymbolKind.Property;
    }
    function ue(m) {
      switch (m) {
        case Te.SymbolTag.Deprecated:
          return oe.SymbolTag.Deprecated;
        default:
          return;
      }
    }
    function Ae(m) {
      if (m == null) return;
      let x = [];
      for (let z of m) {
        let me = ue(z);
        me !== void 0 && x.push(me);
      }
      return x.length === 0 ? void 0 : x;
    }
    function Ce(m) {
      let x = m.data,
        z = m.location,
        me = z.range === void 0 || x !== void 0 ? new OF.default(m.name, _e(m.kind), m.containerName ?? "", z.range === void 0 ? i(z.uri) : new oe.Location(i(m.location.uri), g(z.range)), x) : new oe.SymbolInformation(m.name, _e(m.kind), m.containerName ?? "", new oe.Location(i(m.location.uri), g(z.range)));
      return In(me, m), me;
    }
    async function He(m, x) {
      if (m != null) return $e.map(m, rt, x);
    }
    function rt(m) {
      let x = new oe.DocumentSymbol(m.name, m.detail || "", _e(m.kind), g(m.range), g(m.selectionRange));
      if (In(x, m), m.children !== void 0 && m.children.length > 0) {
        let z = [];
        for (let me of m.children) z.push(rt(me));
        x.children = z;
      }
      return x;
    }
    function In(m, x) {
      m.tags = Ae(x.tags), x.deprecated && (m.tags ? m.tags.includes(oe.SymbolTag.Deprecated) || (m.tags = m.tags.concat(oe.SymbolTag.Deprecated)) : m.tags = [oe.SymbolTag.Deprecated]);
    }
    function de(m) {
      let x = {
        title: m.title,
        command: m.command
      };
      return m.arguments && (x.arguments = m.arguments), x;
    }
    async function bn(m, x) {
      if (m) return $e.map(m, de, x);
    }
    let Ge = new Map();
    Ge.set(Te.CodeActionKind.Empty, oe.CodeActionKind.Empty), Ge.set(Te.CodeActionKind.QuickFix, oe.CodeActionKind.QuickFix), Ge.set(Te.CodeActionKind.Refactor, oe.CodeActionKind.Refactor), Ge.set(Te.CodeActionKind.RefactorExtract, oe.CodeActionKind.RefactorExtract), Ge.set(Te.CodeActionKind.RefactorInline, oe.CodeActionKind.RefactorInline), Ge.set(Te.CodeActionKind.RefactorRewrite, oe.CodeActionKind.RefactorRewrite), Ge.set(Te.CodeActionKind.Source, oe.CodeActionKind.Source), Ge.set(Te.CodeActionKind.SourceOrganizeImports, oe.CodeActionKind.SourceOrganizeImports);
    function ke(m) {
      if (m == null) return;
      let x = Ge.get(m);
      if (x) return x;
      let z = m.split(".");
      x = oe.CodeActionKind.Empty;
      for (let me of z) x = x.append(me);
      return x;
    }
    function tn(m) {
      if (m != null) return m.map(x => ke(x));
    }
    async function Qt(m, x) {
      if (m == null) return;
      let z = new vF.default(m.title, m.data);
      return m.kind !== void 0 && (z.kind = ke(m.kind)), m.diagnostics !== void 0 && (z.diagnostics = c(m.diagnostics)), m.edit !== void 0 && (z.edit = await ae(m.edit, x)), m.command !== void 0 && (z.command = de(m.command)), m.isPreferred !== void 0 && (z.isPreferred = m.isPreferred), m.disabled !== void 0 && (z.disabled = {
        reason: m.disabled.reason
      }), z;
    }
    function Fn(m, x) {
      return $e.mapAsync(m, async z => Te.Command.is(z) ? de(z) : Qt(z, x), x);
    }
    function Gt(m) {
      if (!m) return;
      let x = new bF.default(g(m.range));
      return m.command && (x.command = de(m.command)), m.data !== void 0 && m.data !== null && (x.data = m.data), x;
    }
    async function ne(m, x) {
      if (m) return $e.map(m, Gt, x);
    }
    async function ae(m, x) {
      if (!m) return;
      let z = new Map();
      if (m.changeAnnotations !== void 0) {
        let Bt = m.changeAnnotations;
        await $e.forEach(Object.keys(Bt), Xe => {
          let Bn = R(Bt[Xe]);
          z.set(Xe, Bn);
        }, x);
      }
      let me = Bt => {
          if (Bt !== void 0) return z.get(Bt);
        },
        nn = new oe.WorkspaceEdit();
      if (m.documentChanges) {
        let Bt = m.documentChanges;
        await $e.forEach(Bt, Xe => {
          if (Te.CreateFile.is(Xe)) nn.createFile(i(Xe.uri), Xe.options, me(Xe.annotationId));else if (Te.RenameFile.is(Xe)) nn.renameFile(i(Xe.oldUri), i(Xe.newUri), Xe.options, me(Xe.annotationId));else if (Te.DeleteFile.is(Xe)) nn.deleteFile(i(Xe.uri), Xe.options, me(Xe.annotationId));else if (Te.TextDocumentEdit.is(Xe)) {
            let Bn = i(Xe.textDocument.uri);
            for (let tt of Xe.edits) Te.AnnotatedTextEdit.is(tt) ? nn.replace(Bn, g(tt.range), tt.newText, me(tt.annotationId)) : nn.replace(Bn, g(tt.range), tt.newText);
          } else throw new Error(`Unknown workspace edit change received:
${JSON.stringify(Xe, void 0, 4)}`);
        }, x);
      } else if (m.changes) {
        let Bt = m.changes;
        await $e.forEach(Object.keys(Bt), Xe => {
          nn.set(i(Xe), C(Bt[Xe]));
        }, x);
      }
      return nn;
    }
    function R(m) {
      if (m !== void 0) return {
        label: m.label,
        needsConfirmation: !!m.needsConfirmation,
        description: m.description
      };
    }
    function U(m) {
      let x = g(m.range),
        z = m.target ? o(m.target) : void 0,
        me = new CF.default(x, z);
      return m.tooltip !== void 0 && (me.tooltip = m.tooltip), m.data !== void 0 && m.data !== null && (me.data = m.data), me;
    }
    async function X(m, x) {
      if (m) return $e.map(m, U, x);
    }
    function ie(m) {
      return new oe.Color(m.red, m.green, m.blue, m.alpha);
    }
    function Be(m) {
      return new oe.ColorInformation(g(m.range), ie(m.color));
    }
    async function Fe(m, x) {
      if (m) return $e.map(m, Be, x);
    }
    function et(m) {
      let x = new oe.ColorPresentation(m.label);
      return x.additionalTextEdits = C(m.additionalTextEdits), m.textEdit && (x.textEdit = $(m.textEdit)), x;
    }
    async function at(m, x) {
      if (m) return $e.map(m, et, x);
    }
    function De(m) {
      if (m) switch (m) {
        case Te.FoldingRangeKind.Comment:
          return oe.FoldingRangeKind.Comment;
        case Te.FoldingRangeKind.Imports:
          return oe.FoldingRangeKind.Imports;
        case Te.FoldingRangeKind.Region:
          return oe.FoldingRangeKind.Region;
      }
    }
    function Qe(m) {
      return new oe.FoldingRange(m.startLine, m.endLine, De(m.kind));
    }
    async function E(m, x) {
      if (m) return $e.map(m, Qe, x);
    }
    function B(m) {
      return new oe.SelectionRange(g(m.range), m.parent ? B(m.parent) : void 0);
    }
    async function re(m, x) {
      return Array.isArray(m) ? $e.map(m, B, x) : [];
    }
    function Ie(m) {
      return Te.InlineValueText.is(m) ? new oe.InlineValueText(g(m.range), m.text) : Te.InlineValueVariableLookup.is(m) ? new oe.InlineValueVariableLookup(g(m.range), m.variableName, m.caseSensitiveLookup) : new oe.InlineValueEvaluatableExpression(g(m.range), m.expression);
    }
    async function Ve(m, x) {
      return Array.isArray(m) ? $e.map(m, Ie, x) : [];
    }
    async function Pt(m, x) {
      let z = typeof m.label == "string" ? m.label : await $e.map(m.label, pn, x),
        me = new NF.default(p(m.position), z);
      return m.kind !== void 0 && (me.kind = m.kind), m.textEdits !== void 0 && (me.textEdits = await b(m.textEdits, x)), m.tooltip !== void 0 && (me.tooltip = Un(m.tooltip)), m.paddingLeft !== void 0 && (me.paddingLeft = m.paddingLeft), m.paddingRight !== void 0 && (me.paddingRight = m.paddingRight), m.data !== void 0 && (me.data = m.data), me;
    }
    function pn(m) {
      let x = new oe.InlayHintLabelPart(m.value);
      return m.location !== void 0 && (x.location = ee(m.location)), m.tooltip !== void 0 && (x.tooltip = Un(m.tooltip)), m.command !== void 0 && (x.command = de(m.command)), x;
    }
    function Un(m) {
      return typeof m == "string" ? m : y(m);
    }
    async function Of(m, x) {
      if (Array.isArray(m)) return $e.mapAsync(m, Pt, x);
    }
    function fo(m) {
      if (m === null) return;
      let x = new RF.default(_e(m.kind), m.name, m.detail || "", o(m.uri), g(m.range), g(m.selectionRange), m.data);
      return m.tags !== void 0 && (x.tags = Ae(m.tags)), x;
    }
    async function Nf(m, x) {
      if (m !== null) return $e.map(m, fo, x);
    }
    async function Gl(m, x) {
      return new oe.CallHierarchyIncomingCall(fo(m.from), await S(m.fromRanges, x));
    }
    async function If(m, x) {
      if (m !== null) return $e.mapAsync(m, Gl, x);
    }
    async function Yl(m, x) {
      return new oe.CallHierarchyOutgoingCall(fo(m.to), await S(m.fromRanges, x));
    }
    async function Af(m, x) {
      if (m !== null) return $e.mapAsync(m, Yl, x);
    }
    async function Df(m, x) {
      if (m != null) return new oe.SemanticTokens(new Uint32Array(m.data), m.resultId);
    }
    function Hl(m) {
      return new oe.SemanticTokensEdit(m.start, m.deleteCount, m.data !== void 0 ? new Uint32Array(m.data) : void 0);
    }
    async function wf(m, x) {
      if (m != null) return new oe.SemanticTokensEdits(m.edits.map(Hl), m.resultId);
    }
    function xf(m) {
      return m;
    }
    async function Mf(m, x) {
      if (m != null) return new oe.LinkedEditingRanges(await S(m.ranges, x), Pf(m.wordPattern));
    }
    function Pf(m) {
      if (m != null) return new RegExp(m);
    }
    function Vl(m) {
      if (m === null) return;
      let x = new yF.default(_e(m.kind), m.name, m.detail || "", o(m.uri), g(m.range), g(m.selectionRange), m.data);
      return m.tags !== void 0 && (x.tags = Ae(m.tags)), x;
    }
    async function Lf(m, x) {
      if (m !== null) return $e.map(m, Vl, x);
    }
    function kf(m) {
      if (xn.string(m)) return m;
      if (Te.RelativePattern.is(m)) {
        if (Te.URI.is(m.baseUri)) return new oe.RelativePattern(o(m.baseUri), m.pattern);
        if (Te.WorkspaceFolder.is(m.baseUri)) {
          let x = oe.workspace.getWorkspaceFolder(o(m.baseUri.uri));
          return x !== void 0 ? new oe.RelativePattern(x, m.pattern) : void 0;
        }
      }
    }
    return {
      asUri: o,
      asDocumentSelector: a,
      asDiagnostics: s,
      asDiagnostic: l,
      asRange: g,
      asRanges: S,
      asPosition: p,
      asDiagnosticSeverity: T,
      asDiagnosticTag: u,
      asHover: A,
      asCompletionResult: P,
      asCompletionItem: W,
      asTextEdit: $,
      asTextEdits: b,
      asSignatureHelp: I,
      asSignatureInformations: D,
      asSignatureInformation: q,
      asParameterInformations: Y,
      asParameterInformation: Q,
      asDeclarationResult: be,
      asDefinitionResult: Ee,
      asLocation: ee,
      asReferences: bt,
      asDocumentHighlights: Kt,
      asDocumentHighlight: Z,
      asDocumentHighlightKind: we,
      asSymbolKind: _e,
      asSymbolTag: ue,
      asSymbolTags: Ae,
      asSymbolInformations: j,
      asSymbolInformation: Ce,
      asDocumentSymbols: He,
      asDocumentSymbol: rt,
      asCommand: de,
      asCommands: bn,
      asCodeAction: Qt,
      asCodeActionKind: ke,
      asCodeActionKinds: tn,
      asCodeActionResult: Fn,
      asCodeLens: Gt,
      asCodeLenses: ne,
      asWorkspaceEdit: ae,
      asDocumentLink: U,
      asDocumentLinks: X,
      asFoldingRangeKind: De,
      asFoldingRange: Qe,
      asFoldingRanges: E,
      asColor: ie,
      asColorInformation: Be,
      asColorInformations: Fe,
      asColorPresentation: et,
      asColorPresentations: at,
      asSelectionRange: B,
      asSelectionRanges: re,
      asInlineValue: Ie,
      asInlineValues: Ve,
      asInlayHint: Pt,
      asInlayHints: Of,
      asSemanticTokensLegend: xf,
      asSemanticTokens: Df,
      asSemanticTokensEdit: Hl,
      asSemanticTokensEdits: wf,
      asCallHierarchyItem: fo,
      asCallHierarchyItems: Nf,
      asCallHierarchyIncomingCall: Gl,
      asCallHierarchyIncomingCalls: If,
      asCallHierarchyOutgoingCall: Yl,
      asCallHierarchyOutgoingCalls: Af,
      asLinkedEditingRanges: Mf,
      asTypeHierarchyItem: Vl,
      asTypeHierarchyItems: Lf,
      asGlobPattern: kf
    };
  }
  Cs.createConverter = IF;
});
var St = f(Mn => {
  "use strict";

  Object.defineProperty(Mn, "__esModule", {
    value: !0
  });
  Mn.generateUuid = Mn.parse = Mn.isUUID = Mn.v4 = Mn.empty = void 0;
  var Vo = class {
      constructor(e) {
        this._value = e;
      }
      asHex() {
        return this._value;
      }
      equals(e) {
        return this.asHex() === e.asHex();
      }
    },
    $o = class t extends Vo {
      constructor() {
        super([t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), "-", t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), "-", "4", t._randomHex(), t._randomHex(), t._randomHex(), "-", t._oneOf(t._timeHighBits), t._randomHex(), t._randomHex(), t._randomHex(), "-", t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex(), t._randomHex()].join(""));
      }
      static _oneOf(e) {
        return e[Math.floor(e.length * Math.random())];
      }
      static _randomHex() {
        return t._oneOf(t._chars);
      }
    };
  $o._chars = ["0", "1", "2", "3", "4", "5", "6", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
  $o._timeHighBits = ["8", "9", "a", "b"];
  Mn.empty = new Vo("00000000-0000-0000-0000-000000000000");
  function OS() {
    return new $o();
  }
  Mn.v4 = OS;
  var AF = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function NS(t) {
    return AF.test(t);
  }
  Mn.isUUID = NS;
  function DF(t) {
    if (!NS(t)) throw new Error("invalid uuid");
    return new Vo(t);
  }
  Mn.parse = DF;
  function wF() {
    return OS().asHex();
  }
  Mn.generateUuid = wF;
});
var W_ = f(vs => {
  "use strict";

  Object.defineProperty(vs, "__esModule", {
    value: !0
  });
  vs.ProgressPart = void 0;
  var IS = require("vscode"),
    AS = Re(),
    DS = An(),
    $_ = class {
      constructor(e, n, r) {
        this._client = e, this._token = n, this._reported = 0, this._infinite = !1, this._lspProgressDisposable = this._client.onProgress(AS.WorkDoneProgress.type, this._token, i => {
          switch (i.kind) {
            case "begin":
              this.begin(i);
              break;
            case "report":
              this.report(i);
              break;
            case "end":
              this.done(), r && r(this);
              break;
          }
        });
      }
      begin(e) {
        this._infinite = e.percentage === void 0, this._lspProgressDisposable !== void 0 && IS.window.withProgress({
          location: IS.ProgressLocation.Window,
          cancellable: e.cancellable,
          title: e.title
        }, async (n, r) => {
          if (this._lspProgressDisposable !== void 0) return this._progress = n, this._cancellationToken = r, this._tokenDisposable = this._cancellationToken.onCancellationRequested(() => {
            this._client.sendNotification(AS.WorkDoneProgressCancelNotification.type, {
              token: this._token
            });
          }), this.report(e), new Promise((i, o) => {
            this._resolve = i, this._reject = o;
          });
        });
      }
      report(e) {
        if (this._infinite && DS.string(e.message)) this._progress !== void 0 && this._progress.report({
          message: e.message
        });else if (DS.number(e.percentage)) {
          let n = Math.max(0, Math.min(e.percentage, 100)),
            r = Math.max(0, n - this._reported);
          this._reported += r, this._progress !== void 0 && this._progress.report({
            message: e.message,
            increment: r
          });
        }
      }
      cancel() {
        this.cleanup(), this._reject !== void 0 && (this._reject(), this._resolve = void 0, this._reject = void 0);
      }
      done() {
        this.cleanup(), this._resolve !== void 0 && (this._resolve(), this._resolve = void 0, this._reject = void 0);
      }
      cleanup() {
        this._lspProgressDisposable !== void 0 && (this._lspProgressDisposable.dispose(), this._lspProgressDisposable = void 0), this._tokenDisposable !== void 0 && (this._tokenDisposable.dispose(), this._tokenDisposable = void 0), this._progress = void 0, this._cancellationToken = void 0;
      }
    };
  vs.ProgressPart = $_;
});
var qe = f(wt => {
  "use strict";

  Object.defineProperty(wt, "__esModule", {
    value: !0
  });
  wt.WorkspaceFeature = wt.TextDocumentLanguageFeature = wt.TextDocumentEventFeature = wt.DynamicDocumentFeature = wt.DynamicFeature = wt.StaticFeature = wt.ensure = wt.LSPCancellationError = void 0;
  var Jr = require("vscode"),
    z_ = Re(),
    sn = An(),
    wS = St(),
    K_ = class extends Jr.CancellationError {
      constructor(e) {
        super(), this.data = e;
      }
    };
  wt.LSPCancellationError = K_;
  function xF(t, e) {
    return t[e] === void 0 && (t[e] = {}), t[e];
  }
  wt.ensure = xF;
  var MF;
  (function (t) {
    function e(n) {
      let r = n;
      return r != null && sn.func(r.fillClientCapabilities) && sn.func(r.initialize) && sn.func(r.getState) && sn.func(r.dispose) && (r.fillInitializeParams === void 0 || sn.func(r.fillInitializeParams));
    }
    t.is = e;
  })(MF = wt.StaticFeature || (wt.StaticFeature = {}));
  var PF;
  (function (t) {
    function e(n) {
      let r = n;
      return r != null && sn.func(r.fillClientCapabilities) && sn.func(r.initialize) && sn.func(r.getState) && sn.func(r.dispose) && (r.fillInitializeParams === void 0 || sn.func(r.fillInitializeParams)) && sn.func(r.register) && sn.func(r.unregister) && r.registrationType !== void 0;
    }
    t.is = e;
  })(PF = wt.DynamicFeature || (wt.DynamicFeature = {}));
  var Wo = class {
    constructor(e) {
      this._client = e;
    }
    getState() {
      let e = this.getDocumentSelectors(),
        n = 0;
      for (let i of e) {
        n++;
        for (let o of Jr.workspace.textDocuments) if (Jr.languages.match(i, o) > 0) return {
          kind: "document",
          id: this.registrationType.method,
          registrations: !0,
          matches: !0
        };
      }
      let r = n > 0;
      return {
        kind: "document",
        id: this.registrationType.method,
        registrations: r,
        matches: !1
      };
    }
  };
  wt.DynamicDocumentFeature = Wo;
  var Q_ = class extends Wo {
    constructor(e, n, r, i, o, a, s) {
      super(e), this._event = n, this._type = r, this._middleware = i, this._createParams = o, this._textDocument = a, this._selectorFilter = s, this._selectors = new Map(), this._onNotificationSent = new Jr.EventEmitter();
    }
    static textDocumentFilter(e, n) {
      for (let r of e) if (Jr.languages.match(r, n) > 0) return !0;
      return !1;
    }
    getStateInfo() {
      return [this._selectors.values(), !1];
    }
    getDocumentSelectors() {
      return this._selectors.values();
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = this._event(n => {
        this.callback(n).catch(r => {
          this._client.error(`Sending document notification ${this._type.method} failed.`, r);
        });
      })), this._selectors.set(e.id, this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)));
    }
    async callback(e) {
      let n = async r => {
        let i = this._createParams(r);
        await this._client.sendNotification(this._type, i), this.notificationSent(this.getTextDocument(r), this._type, i);
      };
      if (this.matches(e)) {
        let r = this._middleware();
        return r ? r(e, i => n(i)) : n(e);
      }
    }
    matches(e) {
      return this._client.hasDedicatedTextSynchronizationFeature(this._textDocument(e)) ? !1 : !this._selectorFilter || this._selectorFilter(this._selectors.values(), e);
    }
    get onNotificationSent() {
      return this._onNotificationSent.event;
    }
    notificationSent(e, n, r) {
      this._onNotificationSent.fire({
        textDocument: e,
        type: n,
        params: r
      });
    }
    unregister(e) {
      this._selectors.delete(e), this._selectors.size === 0 && this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    dispose() {
      this._selectors.clear(), this._onNotificationSent.dispose(), this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    getProvider(e) {
      for (let n of this._selectors.values()) if (Jr.languages.match(n, e) > 0) return {
        send: r => this.callback(r)
      };
    }
  };
  wt.TextDocumentEventFeature = Q_;
  var X_ = class extends Wo {
    constructor(e, n) {
      super(e), this._registrationType = n, this._registrations = new Map();
    }
    *getDocumentSelectors() {
      for (let e of this._registrations.values()) {
        let n = e.data.registerOptions.documentSelector;
        n !== null && (yield this._client.protocol2CodeConverter.asDocumentSelector(n));
      }
    }
    get registrationType() {
      return this._registrationType;
    }
    register(e) {
      if (!e.registerOptions.documentSelector) return;
      let n = this.registerLanguageProvider(e.registerOptions, e.id);
      this._registrations.set(e.id, {
        disposable: n[0],
        data: e,
        provider: n[1]
      });
    }
    unregister(e) {
      let n = this._registrations.get(e);
      n !== void 0 && n.disposable.dispose();
    }
    dispose() {
      this._registrations.forEach(e => {
        e.disposable.dispose();
      }), this._registrations.clear();
    }
    getRegistration(e, n) {
      if (n) {
        if (z_.TextDocumentRegistrationOptions.is(n)) {
          let r = z_.StaticRegistrationOptions.hasId(n) ? n.id : wS.generateUuid(),
            i = n.documentSelector ?? e;
          if (i) return [r, Object.assign({}, n, {
            documentSelector: i
          })];
        } else if (sn.boolean(n) && n === !0 || z_.WorkDoneProgressOptions.is(n)) {
          if (!e) return [void 0, void 0];
          let r = sn.boolean(n) && n === !0 ? {
            documentSelector: e
          } : Object.assign({}, n, {
            documentSelector: e
          });
          return [wS.generateUuid(), r];
        }
      } else return [void 0, void 0];
      return [void 0, void 0];
    }
    getRegistrationOptions(e, n) {
      if (!(!e || !n)) return sn.boolean(n) && n === !0 ? {
        documentSelector: e
      } : Object.assign({}, n, {
        documentSelector: e
      });
    }
    getProvider(e) {
      for (let n of this._registrations.values()) {
        let r = n.data.registerOptions.documentSelector;
        if (r !== null && Jr.languages.match(this._client.protocol2CodeConverter.asDocumentSelector(r), e) > 0) return n.provider;
      }
    }
    getAllProviders() {
      let e = [];
      for (let n of this._registrations.values()) e.push(n.provider);
      return e;
    }
  };
  wt.TextDocumentLanguageFeature = X_;
  var Z_ = class {
    constructor(e, n) {
      this._client = e, this._registrationType = n, this._registrations = new Map();
    }
    getState() {
      let e = this._registrations.size > 0;
      return {
        kind: "workspace",
        id: this._registrationType.method,
        registrations: e
      };
    }
    get registrationType() {
      return this._registrationType;
    }
    register(e) {
      let n = this.registerLanguageProvider(e.registerOptions);
      this._registrations.set(e.id, {
        disposable: n[0],
        provider: n[1]
      });
    }
    unregister(e) {
      let n = this._registrations.get(e);
      n !== void 0 && n.disposable.dispose();
    }
    dispose() {
      this._registrations.forEach(e => {
        e.disposable.dispose();
      }), this._registrations.clear();
    }
    getProviders() {
      let e = [];
      for (let n of this._registrations.values()) e.push(n.provider);
      return e;
    }
  };
  wt.WorkspaceFeature = Z_;
});
var MS = f((dK, xS) => {
  var LF = typeof process == "object" && process && process.platform === "win32";
  xS.exports = LF ? {
    sep: "\\"
  } : {
    sep: "/"
  };
});