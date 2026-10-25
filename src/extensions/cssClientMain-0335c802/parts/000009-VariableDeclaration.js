var q_ = T(dn => {
  "use strict";

  var gD = dn && dn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    mD = dn && dn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Ho = dn && dn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && gD(t, e, r[i]);
        return mD(t, e), t;
      };
    })(),
    jr = dn && dn.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(dn, "__esModule", {
    value: !0
  });
  dn.createConverter = PD;
  var U = Ho(require("vscode")),
    ee = Ho(oe()),
    Kt = Ho(Zt()),
    Ce = Ho(Lo()),
    _D = jr(Nl()),
    yD = jr(Fl()),
    vD = jr(Al()),
    bD = jr($l()),
    O_ = Wl(),
    CD = jr(Kl()),
    wD = jr(Vl()),
    DD = jr(Xl()),
    SD = jr(Ql()),
    E_ = oe(),
    $o;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Kt.string(r.language) && Kt.string(r.value);
    }
    n.is = e;
  })($o || ($o = {}));
  function PD(n, e, t, r) {
    let s = n || (c => U.Uri.parse(c));
    function o(c) {
      return s(c);
    }
    function a(c) {
      let b = [];
      for (let q of c) if (typeof q == "string") b.push(q);else if (E_.NotebookCellTextDocumentFilter.is(q)) {
        if (typeof q.notebook == "string") b.push({
          notebookType: q.notebook,
          language: q.language
        });else {
          let K = q.notebook.notebookType ?? "*";
          b.push({
            notebookType: K,
            scheme: q.notebook.scheme,
            pattern: za(q.notebook.pattern),
            language: q.language
          });
        }
      } else E_.TextDocumentFilter.is(q) && b.push({
        language: q.language,
        scheme: q.scheme,
        pattern: za(q.pattern)
      });
      return b;
    }
    async function u(c, b) {
      return Ce.map(c, f, b);
    }
    function l(c) {
      let b = new Array(c.length);
      for (let q = 0; q < c.length; q++) b[q] = f(c[q]);
      return b;
    }
    function f(c) {
      let b = typeof c.message == "string" ? c.message : c.message.kind === "plaintext" ? c.message.value : "Received a markup diagnostic message but the client does not support it.",
        q = new O_.ProtocolDiagnostic(y(c.range), b, E(c.severity), c.data);
      if (c.code !== void 0) {
        if (typeof c.code == "string" || typeof c.code == "number") ee.CodeDescription.is(c.codeDescription) ? q.code = {
          value: c.code,
          target: o(c.codeDescription.href)
        } : q.code = c.code;else if (O_.DiagnosticCode.is(c.code)) {
          q.hasDiagnosticCode = !0;
          let K = c.code;
          q.code = {
            value: K.value,
            target: o(K.target)
          };
        }
      }
      return c.source && (q.source = c.source), c.relatedInformation && (q.relatedInformation = h(c.relatedInformation)), Array.isArray(c.tags) && (q.tags = p(c.tags)), q;
    }
    function h(c) {
      let b = new Array(c.length);
      for (let q = 0; q < c.length; q++) {
        let K = c[q];
        b[q] = new U.DiagnosticRelatedInformation(st(K.location), K.message);
      }
      return b;
    }
    function p(c) {
      if (!c) return;
      let b = [];
      for (let q of c) {
        let K = g(q);
        K !== void 0 && b.push(K);
      }
      return b.length > 0 ? b : void 0;
    }
    function g(c) {
      switch (c) {
        case ee.DiagnosticTag.Unnecessary:
          return U.DiagnosticTag.Unnecessary;
        case ee.DiagnosticTag.Deprecated:
          return U.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function _(c) {
      return c ? new U.Position(c.line, c.character) : void 0;
    }
    function y(c) {
      return c ? new U.Range(c.start.line, c.start.character, c.end.line, c.end.character) : void 0;
    }
    async function D(c, b) {
      return Ce.map(c, q => new U.Range(q.start.line, q.start.character, q.end.line, q.end.character), b);
    }
    function E(c) {
      if (c == null) return U.DiagnosticSeverity.Error;
      switch (c) {
        case ee.DiagnosticSeverity.Error:
          return U.DiagnosticSeverity.Error;
        case ee.DiagnosticSeverity.Warning:
          return U.DiagnosticSeverity.Warning;
        case ee.DiagnosticSeverity.Information:
          return U.DiagnosticSeverity.Information;
        case ee.DiagnosticSeverity.Hint:
          return U.DiagnosticSeverity.Hint;
      }
      return U.DiagnosticSeverity.Error;
    }
    function C(c) {
      if (Kt.string(c)) return k(c);
      if ($o.is(c)) return k().appendCodeblock(c.value, c.language);
      if (Array.isArray(c)) {
        let b = [];
        for (let q of c) {
          let K = k();
          $o.is(q) ? K.appendCodeblock(q.value, q.language) : K.appendMarkdown(q), b.push(K);
        }
        return b;
      } else return k(c);
    }
    function I(c) {
      if (Kt.string(c)) return c;
      switch (c.kind) {
        case ee.MarkupKind.Markdown:
          return k(c.value);
        case ee.MarkupKind.PlainText:
          return c.value;
        default:
          return `Unsupported Markup content received. Kind is: ${c.kind}`;
      }
    }
    function k(c) {
      let b;
      if (c === void 0 || typeof c == "string") b = new U.MarkdownString(c);else switch (c.kind) {
        case ee.MarkupKind.Markdown:
          b = new U.MarkdownString(c.value);
          break;
        case ee.MarkupKind.PlainText:
          b = new U.MarkdownString(), b.appendText(c.value);
          break;
        default:
          b = new U.MarkdownString(), b.appendText(`Unsupported Markup content received. Kind is: ${c.kind}`);
          break;
      }
      return b.isTrusted = e, b.supportHtml = t, b.supportThemeIcons = r, b;
    }
    function j(c) {
      if (c) return new U.Hover(C(c.contents), y(c.range));
    }
    async function ne(c, b, q) {
      if (!c) return;
      if (Array.isArray(c)) return Ce.map(c, Bn => $(Bn, b), q);
      let K = c,
        {
          defaultRange: ze,
          commitCharacters: Qe
        } = de(K, b),
        xe = await Ce.map(K.items, Bn => $(Bn, Qe, K.applyKind?.commitCharacters, ze, K.itemDefaults?.insertTextMode, K.itemDefaults?.insertTextFormat, K.itemDefaults?.data, K.applyKind?.data), q);
      return new U.CompletionList(xe, K.isIncomplete);
    }
    function de(c, b) {
      let q = c.itemDefaults?.editRange,
        K = c.itemDefaults?.commitCharacters ?? b;
      return ee.Range.is(q) ? {
        defaultRange: y(q),
        commitCharacters: K
      } : q !== void 0 ? {
        defaultRange: {
          inserting: y(q.insert),
          replacing: y(q.replace)
        },
        commitCharacters: K
      } : {
        defaultRange: void 0,
        commitCharacters: K
      };
    }
    function ye(c) {
      return ee.CompletionItemKind.Text <= c && c <= ee.CompletionItemKind.TypeParameter ? [c - 1, void 0] : [U.CompletionItemKind.Text, c];
    }
    function qt(c) {
      switch (c) {
        case ee.CompletionItemTag.Deprecated:
          return U.CompletionItemTag.Deprecated;
      }
    }
    function _n(c) {
      if (c == null) return [];
      let b = [];
      for (let q of c) {
        let K = qt(q);
        K !== void 0 && b.push(K);
      }
      return b;
    }
    function $(c, b, q, K, ze, Qe, xe, Bn) {
      let Cr = _n(c.tags),
        Qt = z(c),
        et = new _D.default(Qt);
      c.detail && (et.detail = c.detail), c.documentation && (et.documentation = I(c.documentation), et.documentationFormat = Kt.string(c.documentation) ? "$string" : c.documentation.kind), c.filterText && (et.filterText = c.filterText);
      let Qs = R(c, K, Qe);
      if (Qs && (et.insertText = Qs.text, et.range = Qs.range, et.fromEdit = Qs.fromEdit), Kt.number(c.kind)) {
        let [Wb, ep] = ye(c.kind);
        et.kind = Wb, ep && (et.originalItemKind = ep);
      }
      c.sortText && (et.sortText = c.sortText), c.additionalTextEdits && (et.additionalTextEdits = H(c.additionalTextEdits));
      let Yh = O(c, b, q);
      Yh && (et.commitCharacters = Yh.slice()), c.command && (et.command = _t(c.command)), (c.deprecated === !0 || c.deprecated === !1) && (et.deprecated = c.deprecated, c.deprecated === !0 && Cr.push(U.CompletionItemTag.Deprecated)), (c.preselect === !0 || c.preselect === !1) && (et.preselect = c.preselect);
      let Zh = V(c, xe, Bn);
      Zh !== void 0 && (et.data = Zh), Cr.length > 0 && (et.tags = Cr);
      let Ba = c.insertTextMode ?? ze;
      return Ba !== void 0 && (et.insertTextMode = Ba, Ba === ee.InsertTextMode.asIs && (et.keepWhitespace = !0)), et;
    }
    function O(c, b, q) {
      if (q === ee.ApplyKind.Merge) {
        if (!b && !c.commitCharacters) return;
        let K = new Set();
        if (b) for (let ze of b) K.add(ze);
        if (Kt.stringArray(c.commitCharacters)) for (let ze of c.commitCharacters) K.add(ze);
        return Array.from(K);
      }
      return c.commitCharacters !== void 0 ? Kt.stringArray(c.commitCharacters) ? c.commitCharacters : void 0 : b;
    }
    function V(c, b, q) {
      if (q === ee.ApplyKind.Merge) {
        let K = {
          ...b
        };
        return c.data && Object.entries(c.data).forEach(([ze, Qe]) => {
          Qe != null && (K[ze] = Qe);
        }), K;
      }
      return c.data ?? b;
    }
    function z(c) {
      return ee.CompletionItemLabelDetails.is(c.labelDetails) ? {
        label: c.label,
        detail: c.labelDetails.detail,
        description: c.labelDetails.description
      } : c.label;
    }
    function R(c, b, q) {
      let K = c.insertTextFormat ?? q;
      if (c.textEdit !== void 0 || b !== void 0) {
        let [ze, Qe] = c.textEdit !== void 0 ? N(c.textEdit) : [b, c.textEditText ?? c.label];
        return K === ee.InsertTextFormat.Snippet ? {
          text: new U.SnippetString(Qe),
          range: ze,
          fromEdit: !0
        } : {
          text: Qe,
          range: ze,
          fromEdit: !0
        };
      } else return c.insertText ? K === ee.InsertTextFormat.Snippet ? {
        text: new U.SnippetString(c.insertText),
        fromEdit: !1
      } : {
        text: c.insertText,
        fromEdit: !1
      } : void 0;
    }
    function N(c) {
      return ee.InsertReplaceEdit.is(c) ? [{
        inserting: y(c.insert),
        replacing: y(c.replace)
      }, c.newText] : [y(c.range), c.newText];
    }
    function F(c) {
      if (c) return new U.TextEdit(y(c.range), c.newText);
    }
    async function W(c, b) {
      if (c) return Ce.map(c, F, b);
    }
    function H(c) {
      if (!c) return;
      let b = new Array(c.length);
      for (let q = 0; q < c.length; q++) b[q] = F(c[q]);
      return b;
    }
    async function B(c, b) {
      if (!c) return;
      let q = new U.SignatureHelp();
      return Kt.number(c.activeSignature) ? q.activeSignature = c.activeSignature : q.activeSignature = 0, Kt.number(c.activeParameter) ? q.activeParameter = c.activeParameter : c.activeParameter === null ? q.activeParameter = -1 : q.activeParameter = 0, c.signatures && (q.signatures = await re(c.signatures, b)), q;
    }
    async function re(c, b) {
      return Ce.mapAsync(c, ae, b);
    }
    async function ae(c, b) {
      let q = new U.SignatureInformation(c.label);
      return c.documentation !== void 0 && (q.documentation = I(c.documentation)), c.parameters !== void 0 && (q.parameters = await Ue(c.parameters, b)), c.activeParameter !== void 0 && (q.activeParameter = c.activeParameter ?? -1), q;
    }
    function Ue(c, b) {
      return Ce.map(c, ve, b);
    }
    function ve(c) {
      let b = new U.ParameterInformation(c.label);
      return c.documentation && (b.documentation = I(c.documentation)), b;
    }
    function st(c) {
      return c ? new U.Location(s(c.uri), y(c.range)) : void 0;
    }
    async function $t(c, b) {
      if (c) return mr(c, b);
    }
    async function ci(c, b) {
      if (c) return mr(c, b);
    }
    function gr(c) {
      if (!c) return;
      let b = {
        targetUri: s(c.targetUri),
        targetRange: y(c.targetRange),
        originSelectionRange: y(c.originSelectionRange),
        targetSelectionRange: y(c.targetSelectionRange)
      };
      if (!b.targetSelectionRange) throw new Error("targetSelectionRange must not be undefined or null");
      return b;
    }
    async function mr(c, b) {
      if (c) if (Kt.array(c)) {
        if (c.length === 0) return [];
        if (ee.LocationLink.is(c[0])) {
          let q = c;
          return Ce.map(q, gr, b);
        } else {
          let q = c;
          return Ce.map(q, st, b);
        }
      } else return ee.LocationLink.is(c) ? [gr(c)] : st(c);
    }
    async function _r(c, b) {
      if (c) return Ce.map(c, st, b);
    }
    async function Xi(c, b) {
      if (c) return Ce.map(c, ui, b);
    }
    function ui(c) {
      let b = new U.DocumentHighlight(y(c.range));
      return Kt.number(c.kind) && (b.kind = Ht(c.kind)), b;
    }
    function Ht(c) {
      switch (c) {
        case ee.DocumentHighlightKind.Text:
          return U.DocumentHighlightKind.Text;
        case ee.DocumentHighlightKind.Read:
          return U.DocumentHighlightKind.Read;
        case ee.DocumentHighlightKind.Write:
          return U.DocumentHighlightKind.Write;
      }
      return U.DocumentHighlightKind.Text;
    }
    async function Ji(c, b) {
      if (c) return Ce.map(c, Un, b);
    }
    function yn(c) {
      return c <= ee.SymbolKind.TypeParameter ? c - 1 : U.SymbolKind.Property;
    }
    function yr(c) {
      switch (c) {
        case ee.SymbolTag.Deprecated:
          return U.SymbolTag.Deprecated;
        default:
          return;
      }
    }
    function vr(c) {
      if (c == null) return;
      let b = [];
      for (let q of c) {
        let K = yr(q);
        K !== void 0 && b.push(K);
      }
      return b.length === 0 ? void 0 : b;
    }
    function Un(c) {
      let b = c.data,
        q = c.location,
        K = q.range === void 0 || b !== void 0 ? new DD.default(c.name, yn(c.kind), c.containerName ?? "", q.range === void 0 ? s(q.uri) : new U.Location(s(c.location.uri), y(q.range)), b) : new U.SymbolInformation(c.name, yn(c.kind), c.containerName ?? "", new U.Location(s(c.location.uri), y(q.range)));
      return sn(K, c), K;
    }
    async function li(c, b) {
      if (c != null) return Ce.map(c, mt, b);
    }
    function mt(c) {
      let b = new U.DocumentSymbol(c.name, c.detail || "", yn(c.kind), y(c.range), y(c.selectionRange));
      if (sn(b, c), c.children !== void 0 && c.children.length > 0) {
        let q = [];
        for (let K of c.children) q.push(mt(K));
        b.children = q;
      }
      return b;
    }
    function sn(c, b) {
      c.tags = vr(b.tags), b.deprecated && (c.tags ? c.tags.includes(U.SymbolTag.Deprecated) || (c.tags = c.tags.concat(U.SymbolTag.Deprecated)) : c.tags = [U.SymbolTag.Deprecated]);
    }
    function _t(c) {
      let b = {
        title: c.title,
        command: c.command
      };
      return c.tooltip && (b.tooltip = c.tooltip), c.arguments && (b.arguments = c.arguments), b;
    }
    async function Qi(c, b) {
      if (c) return Ce.map(c, _t, b);
    }
    let ht = new Map();
    ht.set(ee.CodeActionKind.Empty, U.CodeActionKind.Empty), ht.set(ee.CodeActionKind.QuickFix, U.CodeActionKind.QuickFix), ht.set(ee.CodeActionKind.Refactor, U.CodeActionKind.Refactor), ht.set(ee.CodeActionKind.RefactorExtract, U.CodeActionKind.RefactorExtract), ht.set(ee.CodeActionKind.RefactorInline, U.CodeActionKind.RefactorInline), ht.set(ee.CodeActionKind.RefactorRewrite, U.CodeActionKind.RefactorRewrite), ht.set(ee.CodeActionKind.Source, U.CodeActionKind.Source), ht.set(ee.CodeActionKind.SourceOrganizeImports, U.CodeActionKind.SourceOrganizeImports);
    function Wn(c) {
      if (c == null) return;
      let b = ht.get(c);
      if (b) return b;
      let q = c.split(".");
      b = U.CodeActionKind.Empty;
      for (let K of q) b = b.append(K);
      return b;
    }
    function di(c) {
      if (c != null) return c.map(b => Wn(b));
    }
    function zr(c) {
      if (c != null) return c.map(b => ({
        kind: Wn(b.kind),
        command: _t(b.command)
      }));
    }
    async function br(c, b) {
      if (c == null) return;
      let q = new bD.default(c.title, c.data);
      return c.kind !== void 0 && (q.kind = Wn(c.kind)), c.diagnostics !== void 0 && (q.diagnostics = l(c.diagnostics)), c.edit !== void 0 && (q.edit = await A(c.edit, b)), c.command !== void 0 && (q.command = _t(c.command)), c.isPreferred !== void 0 && (q.isPreferred = c.isPreferred), c.disabled !== void 0 && (q.disabled = {
        reason: c.disabled.reason
      }), c.tags?.includes(ee.CodeActionTag.LLMGenerated) && (q.isAI = !0), q;
    }
    function Jt(c, b) {
      return Ce.mapAsync(c, async q => ee.Command.is(q) ? _t(q) : br(q, b), b);
    }
    function v(c) {
      if (!c) return;
      let b = new yD.default(y(c.range));
      return c.command && (b.command = _t(c.command)), c.data !== void 0 && c.data !== null && (b.data = c.data), b;
    }
    async function M(c, b) {
      if (c) return Ce.map(c, v, b);
    }
    async function A(c, b) {
      if (!c) return;
      let q = new Map();
      if (c.changeAnnotations !== void 0) {
        let Qe = c.changeAnnotations;
        await Ce.forEach(Object.keys(Qe), xe => {
          let Bn = Q(Qe[xe]);
          q.set(xe, Bn);
        }, b);
      }
      let K = Qe => {
          if (Qe !== void 0) return q.get(Qe);
        },
        ze = new U.WorkspaceEdit();
      if (c.documentChanges) {
        let Qe = c.documentChanges;
        await Ce.forEach(Qe, xe => {
          if (ee.CreateFile.is(xe)) ze.createFile(s(xe.uri), xe.options, K(xe.annotationId));else if (ee.RenameFile.is(xe)) ze.renameFile(s(xe.oldUri), s(xe.newUri), xe.options, K(xe.annotationId));else if (ee.DeleteFile.is(xe)) ze.deleteFile(s(xe.uri), xe.options, K(xe.annotationId));else if (ee.TextDocumentEdit.is(xe)) {
            let Bn = s(xe.textDocument.uri),
              Cr = [];
            for (let Qt of xe.edits) ee.AnnotatedTextEdit.is(Qt) ? Cr.push([new U.TextEdit(y(Qt.range), Qt.newText), K(Qt.annotationId)]) : ee.SnippetTextEdit.is(Qt) ? Cr.push([new U.SnippetTextEdit(y(Qt.range), new U.SnippetString(Qt.snippet.value)), K(Qt.annotationId)]) : Cr.push([new U.TextEdit(y(Qt.range), Qt.newText), void 0]);
            ze.set(Bn, Cr);
          } else throw new Error(`Unknown workspace edit change received:
${JSON.stringify(xe, void 0, 4)}`);
        }, b);
      } else if (c.changes) {
        let Qe = c.changes;
        await Ce.forEach(Object.keys(Qe), xe => {
          ze.set(s(xe), H(Qe[xe]));
        }, b);
      }
      return ze;
    }
    function Q(c) {
      if (c !== void 0) return {
        label: c.label,
        needsConfirmation: !!c.needsConfirmation,
        description: c.description
      };
    }
    function pe(c) {
      let b = y(c.range),
        q = c.target ? o(c.target) : void 0,
        K = new vD.default(b, q);
      return c.tooltip !== void 0 && (K.tooltip = c.tooltip), c.data !== void 0 && c.data !== null && (K.data = c.data), K;
    }
    async function we(c, b) {
      if (c) return Ce.map(c, pe, b);
    }
    function be(c) {
      return new U.Color(c.red, c.green, c.blue, c.alpha);
    }
    function We(c) {
      return new U.ColorInformation(y(c.range), be(c.color));
    }
    async function Ze(c, b) {
      if (c) return Ce.map(c, We, b);
    }
    function Ee(c) {
      let b = new U.ColorPresentation(c.label);
      return b.additionalTextEdits = H(c.additionalTextEdits), c.textEdit && (b.textEdit = F(c.textEdit)), b;
    }
    async function Ie(c, b) {
      if (c) return Ce.map(c, Ee, b);
    }
    function yt(c) {
      if (c) switch (c) {
        case ee.FoldingRangeKind.Comment:
          return U.FoldingRangeKind.Comment;
        case ee.FoldingRangeKind.Imports:
          return U.FoldingRangeKind.Imports;
        case ee.FoldingRangeKind.Region:
          return U.FoldingRangeKind.Region;
      }
    }
    function xt(c) {
      return new U.FoldingRange(c.startLine, c.endLine, yt(c.kind));
    }
    async function zn(c, b) {
      if (c) return Ce.map(c, xt, b);
    }
    function Ut(c) {
      return new U.SelectionRange(y(c.range), c.parent ? Ut(c.parent) : void 0);
    }
    async function Mt(c, b) {
      return Array.isArray(c) ? Ce.map(c, Ut, b) : [];
    }
    function fi(c) {
      return ee.InlineValueText.is(c) ? new U.InlineValueText(y(c.range), c.text) : ee.InlineValueVariableLookup.is(c) ? new U.InlineValueVariableLookup(y(c.range), c.variableName, c.caseSensitiveLookup) : new U.InlineValueEvaluatableExpression(y(c.range), c.expression);
    }
    async function Js(c, b) {
      return Array.isArray(c) ? Ce.map(c, fi, b) : [];
    }
    async function d(c, b) {
      let q = typeof c.label == "string" ? c.label : await Ce.map(c.label, S, b),
        K = new SD.default(_(c.position), q);
      return c.kind !== void 0 && (K.kind = c.kind), c.textEdits !== void 0 && (K.textEdits = await W(c.textEdits, b)), c.tooltip !== void 0 && (K.tooltip = J(c.tooltip)), c.paddingLeft !== void 0 && (K.paddingLeft = c.paddingLeft), c.paddingRight !== void 0 && (K.paddingRight = c.paddingRight), c.data !== void 0 && (K.data = c.data), K;
    }
    function S(c) {
      let b = new U.InlayHintLabelPart(c.value);
      return c.location !== void 0 && (b.location = st(c.location)), c.tooltip !== void 0 && (b.tooltip = J(c.tooltip)), c.command !== void 0 && (b.command = _t(c.command)), b;
    }
    function J(c) {
      return typeof c == "string" ? c : k(c);
    }
    async function qe(c, b) {
      if (Array.isArray(c)) return Ce.mapAsync(c, d, b);
    }
    function De(c) {
      if (c === null) return;
      let b = new CD.default(yn(c.kind), c.name, c.detail || "", o(c.uri), y(c.range), y(c.selectionRange), c.data);
      return c.tags !== void 0 && (b.tags = vr(c.tags)), b;
    }
    async function pt(c, b) {
      if (c !== null) return Ce.map(c, De, b);
    }
    async function It(c, b) {
      return new U.CallHierarchyIncomingCall(De(c.from), await D(c.fromRanges, b));
    }
    async function Kn(c, b) {
      if (c !== null) return Ce.mapAsync(c, It, b);
    }
    async function Xh(c, b) {
      return new U.CallHierarchyOutgoingCall(De(c.to), await D(c.fromRanges, b));
    }
    async function jb(c, b) {
      if (c !== null) return Ce.mapAsync(c, Xh, b);
    }
    async function Fb(c, b) {
      if (c != null) return new U.SemanticTokens(new Uint32Array(c.data), c.resultId);
    }
    function Jh(c) {
      return new U.SemanticTokensEdit(c.start, c.deleteCount, c.data !== void 0 ? new Uint32Array(c.data) : void 0);
    }
    async function Lb(c, b) {
      if (c != null) return new U.SemanticTokensEdits(c.edits.map(Jh), c.resultId);
    }
    function Ab(c) {
      return c;
    }
    async function kb(c, b) {
      if (c != null) return new U.LinkedEditingRanges(await D(c.ranges, b), $b(c.wordPattern));
    }
    function $b(c) {
      if (c != null) return new RegExp(c);
    }
    function Qh(c) {
      if (c === null) return;
      let b = new wD.default(yn(c.kind), c.name, c.detail || "", o(c.uri), y(c.range), y(c.selectionRange), c.data);
      return c.tags !== void 0 && (b.tags = vr(c.tags)), b;
    }
    async function Hb(c, b) {
      if (c !== null) return Ce.map(c, Qh, b);
    }
    function za(c) {
      if (Kt.string(c)) return c;
      if (ee.RelativePattern.is(c)) {
        if (ee.URI.is(c.baseUri)) return new U.RelativePattern(o(c.baseUri), c.pattern);
        if (ee.WorkspaceFolder.is(c.baseUri)) {
          let b = U.workspace.getWorkspaceFolder(o(c.baseUri.uri));
          return b !== void 0 ? new U.RelativePattern(b, c.pattern) : void 0;
        }
      }
    }
    async function Ub(c, b) {
      if (!c) return;
      if (Array.isArray(c)) return Ce.map(c, ze => Ka(ze), b);
      let q = c,
        K = await Ce.map(q.items, ze => Ka(ze), b);
      return new U.InlineCompletionList(K);
    }
    function Ka(c) {
      let b;
      typeof c.insertText == "string" ? b = c.insertText : b = new U.SnippetString(c.insertText.value);
      let q;
      c.command && (q = _t(c.command));
      let K = new U.InlineCompletionItem(b, y(c.range), q);
      return c.filterText && (K.filterText = c.filterText), K;
    }
    return {
      asUri: o,
      asDocumentSelector: a,
      asDiagnostics: u,
      asDiagnostic: f,
      asRange: y,
      asRanges: D,
      asPosition: _,
      asDiagnosticSeverity: E,
      asDiagnosticTag: g,
      asHover: j,
      asCompletionResult: ne,
      asCompletionItem: $,
      asTextEdit: F,
      asTextEdits: W,
      asSignatureHelp: B,
      asSignatureInformations: re,
      asSignatureInformation: ae,
      asParameterInformations: Ue,
      asParameterInformation: ve,
      asDeclarationResult: $t,
      asDefinitionResult: ci,
      asLocation: st,
      asReferences: _r,
      asDocumentHighlights: Xi,
      asDocumentHighlight: ui,
      asDocumentHighlightKind: Ht,
      asSymbolKind: yn,
      asSymbolTag: yr,
      asSymbolTags: vr,
      asSymbolInformations: Ji,
      asSymbolInformation: Un,
      asDocumentSymbols: li,
      asDocumentSymbol: mt,
      asCommand: _t,
      asCommands: Qi,
      asCodeAction: br,
      asCodeActionKind: Wn,
      asCodeActionKinds: di,
      asCodeActionDocumentations: zr,
      asCodeActionResult: Jt,
      asCodeLens: v,
      asCodeLenses: M,
      asWorkspaceEdit: A,
      asDocumentLink: pe,
      asDocumentLinks: we,
      asFoldingRangeKind: yt,
      asFoldingRange: xt,
      asFoldingRanges: zn,
      asColor: be,
      asColorInformation: We,
      asColorInformations: Ze,
      asColorPresentation: Ee,
      asColorPresentations: Ie,
      asSelectionRange: Ut,
      asSelectionRanges: Mt,
      asInlineValue: fi,
      asInlineValues: Js,
      asInlayHint: d,
      asInlayHints: qe,
      asSemanticTokensLegend: Ab,
      asSemanticTokens: Fb,
      asSemanticTokensEdit: Jh,
      asSemanticTokensEdits: Lb,
      asCallHierarchyItem: De,
      asCallHierarchyItems: pt,
      asCallHierarchyIncomingCall: It,
      asCallHierarchyIncomingCalls: Kn,
      asCallHierarchyOutgoingCall: Xh,
      asCallHierarchyOutgoingCalls: jb,
      asLinkedEditingRanges: kb,
      asTypeHierarchyItem: Qh,
      asTypeHierarchyItems: Hb,
      asGlobPattern: za,
      asInlineCompletionResult: Ub,
      asInlineCompletionItem: Ka
    };
  }
});
var Le = T(Fr => {
  "use strict";

  Object.defineProperty(Fr, "__esModule", {
    value: !0
  });
  Fr.empty = void 0;
  Fr.v4 = x_;
  Fr.isUUID = M_;
  Fr.parse = TD;
  Fr.generateUuid = OD;
  var vs = class {
      _value;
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
    Zl = class n extends vs {
      static _chars = ["0", "1", "2", "3", "4", "5", "6", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
      static _timeHighBits = ["8", "9", "a", "b"];
      static _oneOf(e) {
        return e[Math.floor(e.length * Math.random())];
      }
      static _randomHex() {
        return n._oneOf(n._chars);
      }
      constructor() {
        super([n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), "-", n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), "-", "4", n._randomHex(), n._randomHex(), n._randomHex(), "-", n._oneOf(n._timeHighBits), n._randomHex(), n._randomHex(), n._randomHex(), "-", n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex(), n._randomHex()].join(""));
      }
    };
  Fr.empty = new vs("00000000-0000-0000-0000-000000000000");
  function x_() {
    return new Zl();
  }
  var RD = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function M_(n) {
    return RD.test(n);
  }
  function TD(n) {
    if (!M_(n)) throw new Error("invalid uuid");
    return new vs(n);
  }
  function OD() {
    return x_().asHex();
  }
});
var td = T(wn => {
  "use strict";

  var ED = wn && wn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    qD = wn && wn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    xD = wn && wn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && ED(t, e, r[i]);
        return qD(t, e), t;
      };
    })();
  Object.defineProperty(wn, "__esModule", {
    value: !0
  });
  wn.ProgressPart = void 0;
  var I_ = require("vscode"),
    N_ = oe(),
    j_ = xD(Zt()),
    ed = class {
      _client;
      _token;
      _infinite;
      _reported;
      _lspProgressDisposable;
      _progress;
      _cancellationToken;
      _tokenDisposable;
      _resolve;
      _reject;
      constructor(e, t, r) {
        this._client = e, this._token = t, this._reported = 0, this._infinite = !1, this._lspProgressDisposable = this._client.onProgress(N_.WorkDoneProgress.type, this._token, i => {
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
        this._infinite = e.percentage === void 0, this._lspProgressDisposable !== void 0 && I_.window.withProgress({
          location: I_.ProgressLocation.Window,
          cancellable: e.cancellable,
          title: e.title
        }, async (t, r) => {
          if (this._lspProgressDisposable !== void 0) return this._progress = t, this._cancellationToken = r, this._tokenDisposable = this._cancellationToken.onCancellationRequested(() => {
            this._client.sendNotification(N_.WorkDoneProgressCancelNotification.type, {
              token: this._token
            });
          }), this.report(e), new Promise((i, s) => {
            this._resolve = i, this._reject = s;
          });
        });
      }
      report(e) {
        if (this._infinite && j_.string(e.message)) this._progress !== void 0 && this._progress.report({
          message: e.message
        });else if (j_.number(e.percentage)) {
          let t = Math.max(0, Math.min(e.percentage, 100)),
            r = Math.max(0, t - this._reported);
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
  wn.ProgressPart = ed;
});