var e_ = E(pn => {
  "use strict";

  var tP = pn && pn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    nP = pn && pn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Jo = pn && pn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && tP(t, e, r[i]);
        return nP(t, e), t;
      };
    })(),
    Lr = pn && pn.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(pn, "__esModule", {
    value: !0
  });
  pn.createConverter = dP;
  var U = Jo(require("vscode")),
    te = Jo(ue()),
    Gt = Jo(nn()),
    Ce = Jo(Bo()),
    rP = Lr(Yl()),
    iP = Lr(ed()),
    sP = Lr(nd()),
    oP = Lr(id()),
    Yy = ad(),
    aP = Lr(ud()),
    cP = Lr(dd()),
    uP = Lr(hd()),
    lP = Lr(gd()),
    Zy = ue(),
    Xo;
  (function (n) {
    function e(t) {
      let r = t;
      return r && Gt.string(r.language) && Gt.string(r.value);
    }
    n.is = e;
  })(Xo || (Xo = {}));
  function dP(n, e, t, r) {
    let s = n || (l => U.Uri.parse(l));
    function o(l) {
      return s(l);
    }
    function a(l) {
      let b = [];
      for (let q of l) if (typeof q == "string") b.push(q);else if (Zy.NotebookCellTextDocumentFilter.is(q)) {
        if (typeof q.notebook == "string") b.push({
          notebookType: q.notebook,
          language: q.language
        });else {
          let K = q.notebook.notebookType ?? "*";
          b.push({
            notebookType: K,
            scheme: q.notebook.scheme,
            pattern: ka(q.notebook.pattern),
            language: q.language
          });
        }
      } else Zy.TextDocumentFilter.is(q) && b.push({
        language: q.language,
        scheme: q.scheme,
        pattern: ka(q.pattern)
      });
      return b;
    }
    async function c(l, b) {
      return Ce.map(l, f, b);
    }
    function u(l) {
      let b = new Array(l.length);
      for (let q = 0; q < l.length; q++) b[q] = f(l[q]);
      return b;
    }
    function f(l) {
      let b = typeof l.message == "string" ? l.message : l.message.kind === "plaintext" ? l.message.value : "Received a markup diagnostic message but the client does not support it.",
        q = new Yy.ProtocolDiagnostic(_(l.range), b, S(l.severity), l.data);
      if (l.code !== void 0) {
        if (typeof l.code == "string" || typeof l.code == "number") te.CodeDescription.is(l.codeDescription) ? q.code = {
          value: l.code,
          target: o(l.codeDescription.href)
        } : q.code = l.code;else if (Yy.DiagnosticCode.is(l.code)) {
          q.hasDiagnosticCode = !0;
          let K = l.code;
          q.code = {
            value: K.value,
            target: o(K.target)
          };
        }
      }
      return l.source && (q.source = l.source), l.relatedInformation && (q.relatedInformation = p(l.relatedInformation)), Array.isArray(l.tags) && (q.tags = h(l.tags)), q;
    }
    function p(l) {
      let b = new Array(l.length);
      for (let q = 0; q < l.length; q++) {
        let K = l[q];
        b[q] = new U.DiagnosticRelatedInformation(at(K.location), K.message);
      }
      return b;
    }
    function h(l) {
      if (!l) return;
      let b = [];
      for (let q of l) {
        let K = g(q);
        K !== void 0 && b.push(K);
      }
      return b.length > 0 ? b : void 0;
    }
    function g(l) {
      switch (l) {
        case te.DiagnosticTag.Unnecessary:
          return U.DiagnosticTag.Unnecessary;
        case te.DiagnosticTag.Deprecated:
          return U.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function y(l) {
      return l ? new U.Position(l.line, l.character) : void 0;
    }
    function _(l) {
      return l ? new U.Range(l.start.line, l.start.character, l.end.line, l.end.character) : void 0;
    }
    async function D(l, b) {
      return Ce.map(l, q => new U.Range(q.start.line, q.start.character, q.end.line, q.end.character), b);
    }
    function S(l) {
      if (l == null) return U.DiagnosticSeverity.Error;
      switch (l) {
        case te.DiagnosticSeverity.Error:
          return U.DiagnosticSeverity.Error;
        case te.DiagnosticSeverity.Warning:
          return U.DiagnosticSeverity.Warning;
        case te.DiagnosticSeverity.Information:
          return U.DiagnosticSeverity.Information;
        case te.DiagnosticSeverity.Hint:
          return U.DiagnosticSeverity.Hint;
      }
      return U.DiagnosticSeverity.Error;
    }
    function C(l) {
      if (Gt.string(l)) return A(l);
      if (Xo.is(l)) return A().appendCodeblock(l.value, l.language);
      if (Array.isArray(l)) {
        let b = [];
        for (let q of l) {
          let K = A();
          Xo.is(q) ? K.appendCodeblock(q.value, q.language) : K.appendMarkdown(q), b.push(K);
        }
        return b;
      } else return A(l);
    }
    function R(l) {
      if (Gt.string(l)) return l;
      switch (l.kind) {
        case te.MarkupKind.Markdown:
          return A(l.value);
        case te.MarkupKind.PlainText:
          return l.value;
        default:
          return `Unsupported Markup content received. Kind is: ${l.kind}`;
      }
    }
    function A(l) {
      let b;
      if (l === void 0 || typeof l == "string") b = new U.MarkdownString(l);else switch (l.kind) {
        case te.MarkupKind.Markdown:
          b = new U.MarkdownString(l.value);
          break;
        case te.MarkupKind.PlainText:
          b = new U.MarkdownString(), b.appendText(l.value);
          break;
        default:
          b = new U.MarkdownString(), b.appendText(`Unsupported Markup content received. Kind is: ${l.kind}`);
          break;
      }
      return b.isTrusted = e, b.supportHtml = t, b.supportThemeIcons = r, b;
    }
    function F(l) {
      if (l) return new U.Hover(C(l.contents), _(l.range));
    }
    async function ee(l, b, q) {
      if (!l) return;
      if (Array.isArray(l)) return Ce.map(l, Vn => k(Vn, b), q);
      let K = l,
        {
          defaultRange: Ke,
          commitCharacters: Ze
        } = re(K, b),
        Me = await Ce.map(K.items, Vn => k(Vn, Ze, K.applyKind?.commitCharacters, Ke, K.itemDefaults?.insertTextMode, K.itemDefaults?.insertTextFormat, K.itemDefaults?.data, K.applyKind?.data), q);
      return new U.CompletionList(Me, K.isIncomplete);
    }
    function re(l, b) {
      let q = l.itemDefaults?.editRange,
        K = l.itemDefaults?.commitCharacters ?? b;
      return te.Range.is(q) ? {
        defaultRange: _(q),
        commitCharacters: K
      } : q !== void 0 ? {
        defaultRange: {
          inserting: _(q.insert),
          replacing: _(q.replace)
        },
        commitCharacters: K
      } : {
        defaultRange: void 0,
        commitCharacters: K
      };
    }
    function ie(l) {
      return te.CompletionItemKind.Text <= l && l <= te.CompletionItemKind.TypeParameter ? [l - 1, void 0] : [U.CompletionItemKind.Text, l];
    }
    function Re(l) {
      switch (l) {
        case te.CompletionItemTag.Deprecated:
          return U.CompletionItemTag.Deprecated;
      }
    }
    function Qe(l) {
      if (l == null) return [];
      let b = [];
      for (let q of l) {
        let K = Re(q);
        K !== void 0 && b.push(K);
      }
      return b;
    }
    function k(l, b, q, K, Ke, Ze, Me, Vn) {
      let wr = Qe(l.tags),
        Zt = z(l),
        nt = new rP.default(Zt);
      l.detail && (nt.detail = l.detail), l.documentation && (nt.documentation = R(l.documentation), nt.documentationFormat = Gt.string(l.documentation) ? "$string" : l.documentation.kind), l.filterText && (nt.filterText = l.filterText);
      let Xs = O(l, K, Ze);
      if (Xs && (nt.insertText = Xs.text, nt.range = Xs.range, nt.fromEdit = Xs.fromEdit), Gt.number(l.kind)) {
        let [Xb, Jh] = ie(l.kind);
        nt.kind = Xb, Jh && (nt.originalItemKind = Jh);
      }
      l.sortText && (nt.sortText = l.sortText), l.additionalTextEdits && (nt.additionalTextEdits = H(l.additionalTextEdits));
      let Gh = x(l, b, q);
      Gh && (nt.commitCharacters = Gh.slice()), l.command && (nt.command = Ct(l.command)), (l.deprecated === !0 || l.deprecated === !1) && (nt.deprecated = l.deprecated, l.deprecated === !0 && wr.push(U.CompletionItemTag.Deprecated)), (l.preselect === !0 || l.preselect === !1) && (nt.preselect = l.preselect);
      let Xh = V(l, Me, Vn);
      Xh !== void 0 && (nt.data = Xh), wr.length > 0 && (nt.tags = wr);
      let Ha = l.insertTextMode ?? Ke;
      return Ha !== void 0 && (nt.insertTextMode = Ha, Ha === te.InsertTextMode.asIs && (nt.keepWhitespace = !0)), nt;
    }
    function x(l, b, q) {
      if (q === te.ApplyKind.Merge) {
        if (!b && !l.commitCharacters) return;
        let K = new Set();
        if (b) for (let Ke of b) K.add(Ke);
        if (Gt.stringArray(l.commitCharacters)) for (let Ke of l.commitCharacters) K.add(Ke);
        return Array.from(K);
      }
      return l.commitCharacters !== void 0 ? Gt.stringArray(l.commitCharacters) ? l.commitCharacters : void 0 : b;
    }
    function V(l, b, q) {
      if (q === te.ApplyKind.Merge) {
        let K = {
          ...b
        };
        return l.data && Object.entries(l.data).forEach(([Ke, Ze]) => {
          Ze != null && (K[Ke] = Ze);
        }), K;
      }
      return l.data ?? b;
    }
    function z(l) {
      return te.CompletionItemLabelDetails.is(l.labelDetails) ? {
        label: l.label,
        detail: l.labelDetails.detail,
        description: l.labelDetails.description
      } : l.label;
    }
    function O(l, b, q) {
      let K = l.insertTextFormat ?? q;
      if (l.textEdit !== void 0 || b !== void 0) {
        let [Ke, Ze] = l.textEdit !== void 0 ? N(l.textEdit) : [b, l.textEditText ?? l.label];
        return K === te.InsertTextFormat.Snippet ? {
          text: new U.SnippetString(Ze),
          range: Ke,
          fromEdit: !0
        } : {
          text: Ze,
          range: Ke,
          fromEdit: !0
        };
      } else return l.insertText ? K === te.InsertTextFormat.Snippet ? {
        text: new U.SnippetString(l.insertText),
        fromEdit: !1
      } : {
        text: l.insertText,
        fromEdit: !1
      } : void 0;
    }
    function N(l) {
      return te.InsertReplaceEdit.is(l) ? [{
        inserting: _(l.insert),
        replacing: _(l.replace)
      }, l.newText] : [_(l.range), l.newText];
    }
    function j(l) {
      if (l) return new U.TextEdit(_(l.range), l.newText);
    }
    async function W(l, b) {
      if (l) return Ce.map(l, j, b);
    }
    function H(l) {
      if (!l) return;
      let b = new Array(l.length);
      for (let q = 0; q < l.length; q++) b[q] = j(l[q]);
      return b;
    }
    async function B(l, b) {
      if (!l) return;
      let q = new U.SignatureHelp();
      return Gt.number(l.activeSignature) ? q.activeSignature = l.activeSignature : q.activeSignature = 0, Gt.number(l.activeParameter) ? q.activeParameter = l.activeParameter : l.activeParameter === null ? q.activeParameter = -1 : q.activeParameter = 0, l.signatures && (q.signatures = await oe(l.signatures, b)), q;
    }
    async function oe(l, b) {
      return Ce.mapAsync(l, le, b);
    }
    async function le(l, b) {
      let q = new U.SignatureInformation(l.label);
      return l.documentation !== void 0 && (q.documentation = R(l.documentation)), l.parameters !== void 0 && (q.parameters = await We(l.parameters, b)), l.activeParameter !== void 0 && (q.activeParameter = l.activeParameter ?? -1), q;
    }
    function We(l, b) {
      return Ce.map(l, ve, b);
    }
    function ve(l) {
      let b = new U.ParameterInformation(l.label);
      return l.documentation && (b.documentation = R(l.documentation)), b;
    }
    function at(l) {
      return l ? new U.Location(s(l.uri), _(l.range)) : void 0;
    }
    async function Ut(l, b) {
      if (l) return yr(l, b);
    }
    async function ai(l, b) {
      if (l) return yr(l, b);
    }
    function mr(l) {
      if (!l) return;
      let b = {
        targetUri: s(l.targetUri),
        targetRange: _(l.targetRange),
        originSelectionRange: _(l.originSelectionRange),
        targetSelectionRange: _(l.targetSelectionRange)
      };
      if (!b.targetSelectionRange) throw new Error("targetSelectionRange must not be undefined or null");
      return b;
    }
    async function yr(l, b) {
      if (l) if (Gt.array(l)) {
        if (l.length === 0) return [];
        if (te.LocationLink.is(l[0])) {
          let q = l;
          return Ce.map(q, mr, b);
        } else {
          let q = l;
          return Ce.map(q, at, b);
        }
      } else return te.LocationLink.is(l) ? [mr(l)] : at(l);
    }
    async function _r(l, b) {
      if (l) return Ce.map(l, at, b);
    }
    async function Vi(l, b) {
      if (l) return Ce.map(l, ci, b);
    }
    function ci(l) {
      let b = new U.DocumentHighlight(_(l.range));
      return Gt.number(l.kind) && (b.kind = Wt(l.kind)), b;
    }
    function Wt(l) {
      switch (l) {
        case te.DocumentHighlightKind.Text:
          return U.DocumentHighlightKind.Text;
        case te.DocumentHighlightKind.Read:
          return U.DocumentHighlightKind.Read;
        case te.DocumentHighlightKind.Write:
          return U.DocumentHighlightKind.Write;
      }
      return U.DocumentHighlightKind.Text;
    }
    async function Gi(l, b) {
      if (l) return Ce.map(l, Wn, b);
    }
    function vn(l) {
      return l <= te.SymbolKind.TypeParameter ? l - 1 : U.SymbolKind.Property;
    }
    function vr(l) {
      switch (l) {
        case te.SymbolTag.Deprecated:
          return U.SymbolTag.Deprecated;
        default:
          return;
      }
    }
    function br(l) {
      if (l == null) return;
      let b = [];
      for (let q of l) {
        let K = vr(q);
        K !== void 0 && b.push(K);
      }
      return b.length === 0 ? void 0 : b;
    }
    function Wn(l) {
      let b = l.data,
        q = l.location,
        K = q.range === void 0 || b !== void 0 ? new uP.default(l.name, vn(l.kind), l.containerName ?? "", q.range === void 0 ? s(q.uri) : new U.Location(s(l.location.uri), _(q.range)), b) : new U.SymbolInformation(l.name, vn(l.kind), l.containerName ?? "", new U.Location(s(l.location.uri), _(q.range)));
      return an(K, l), K;
    }
    async function ui(l, b) {
      if (l != null) return Ce.map(l, bt, b);
    }
    function bt(l) {
      let b = new U.DocumentSymbol(l.name, l.detail || "", vn(l.kind), _(l.range), _(l.selectionRange));
      if (an(b, l), l.children !== void 0 && l.children.length > 0) {
        let q = [];
        for (let K of l.children) q.push(bt(K));
        b.children = q;
      }
      return b;
    }
    function an(l, b) {
      l.tags = br(b.tags), b.deprecated && (l.tags ? l.tags.includes(U.SymbolTag.Deprecated) || (l.tags = l.tags.concat(U.SymbolTag.Deprecated)) : l.tags = [U.SymbolTag.Deprecated]);
    }
    function Ct(l) {
      let b = {
        title: l.title,
        command: l.command
      };
      return l.tooltip && (b.tooltip = l.tooltip), l.arguments && (b.arguments = l.arguments), b;
    }
    async function Xi(l, b) {
      if (l) return Ce.map(l, Ct, b);
    }
    let mt = new Map();
    mt.set(te.CodeActionKind.Empty, U.CodeActionKind.Empty), mt.set(te.CodeActionKind.QuickFix, U.CodeActionKind.QuickFix), mt.set(te.CodeActionKind.Refactor, U.CodeActionKind.Refactor), mt.set(te.CodeActionKind.RefactorExtract, U.CodeActionKind.RefactorExtract), mt.set(te.CodeActionKind.RefactorInline, U.CodeActionKind.RefactorInline), mt.set(te.CodeActionKind.RefactorRewrite, U.CodeActionKind.RefactorRewrite), mt.set(te.CodeActionKind.Source, U.CodeActionKind.Source), mt.set(te.CodeActionKind.SourceOrganizeImports, U.CodeActionKind.SourceOrganizeImports);
    function zn(l) {
      if (l == null) return;
      let b = mt.get(l);
      if (b) return b;
      let q = l.split(".");
      b = U.CodeActionKind.Empty;
      for (let K of q) b = b.append(K);
      return b;
    }
    function li(l) {
      if (l != null) return l.map(b => zn(b));
    }
    function Wr(l) {
      if (l != null) return l.map(b => ({
        kind: zn(b.kind),
        command: Ct(b.command)
      }));
    }
    async function Cr(l, b) {
      if (l == null) return;
      let q = new oP.default(l.title, l.data);
      return l.kind !== void 0 && (q.kind = zn(l.kind)), l.diagnostics !== void 0 && (q.diagnostics = u(l.diagnostics)), l.edit !== void 0 && (q.edit = await $(l.edit, b)), l.command !== void 0 && (q.command = Ct(l.command)), l.isPreferred !== void 0 && (q.isPreferred = l.isPreferred), l.disabled !== void 0 && (q.disabled = {
        reason: l.disabled.reason
      }), l.tags?.includes(te.CodeActionTag.LLMGenerated) && (q.isAI = !0), q;
    }
    function Yt(l, b) {
      return Ce.mapAsync(l, async q => te.Command.is(q) ? Ct(q) : Cr(q, b), b);
    }
    function v(l) {
      if (!l) return;
      let b = new iP.default(_(l.range));
      return l.command && (b.command = Ct(l.command)), l.data !== void 0 && l.data !== null && (b.data = l.data), b;
    }
    async function I(l, b) {
      if (l) return Ce.map(l, v, b);
    }
    async function $(l, b) {
      if (!l) return;
      let q = new Map();
      if (l.changeAnnotations !== void 0) {
        let Ze = l.changeAnnotations;
        await Ce.forEach(Object.keys(Ze), Me => {
          let Vn = Q(Ze[Me]);
          q.set(Me, Vn);
        }, b);
      }
      let K = Ze => {
          if (Ze !== void 0) return q.get(Ze);
        },
        Ke = new U.WorkspaceEdit();
      if (l.documentChanges) {
        let Ze = l.documentChanges;
        await Ce.forEach(Ze, Me => {
          if (te.CreateFile.is(Me)) Ke.createFile(s(Me.uri), Me.options, K(Me.annotationId));else if (te.RenameFile.is(Me)) Ke.renameFile(s(Me.oldUri), s(Me.newUri), Me.options, K(Me.annotationId));else if (te.DeleteFile.is(Me)) Ke.deleteFile(s(Me.uri), Me.options, K(Me.annotationId));else if (te.TextDocumentEdit.is(Me)) {
            let Vn = s(Me.textDocument.uri),
              wr = [];
            for (let Zt of Me.edits) te.AnnotatedTextEdit.is(Zt) ? wr.push([new U.TextEdit(_(Zt.range), Zt.newText), K(Zt.annotationId)]) : te.SnippetTextEdit.is(Zt) ? wr.push([new U.SnippetTextEdit(_(Zt.range), new U.SnippetString(Zt.snippet.value)), K(Zt.annotationId)]) : wr.push([new U.TextEdit(_(Zt.range), Zt.newText), void 0]);
            Ke.set(Vn, wr);
          } else throw new Error(`Unknown workspace edit change received:
${JSON.stringify(Me, void 0, 4)}`);
        }, b);
      } else if (l.changes) {
        let Ze = l.changes;
        await Ce.forEach(Object.keys(Ze), Me => {
          Ke.set(s(Me), H(Ze[Me]));
        }, b);
      }
      return Ke;
    }
    function Q(l) {
      if (l !== void 0) return {
        label: l.label,
        needsConfirmation: !!l.needsConfirmation,
        description: l.description
      };
    }
    function ge(l) {
      let b = _(l.range),
        q = l.target ? o(l.target) : void 0,
        K = new sP.default(b, q);
      return l.tooltip !== void 0 && (K.tooltip = l.tooltip), l.data !== void 0 && l.data !== null && (K.data = l.data), K;
    }
    async function we(l, b) {
      if (l) return Ce.map(l, ge, b);
    }
    function be(l) {
      return new U.Color(l.red, l.green, l.blue, l.alpha);
    }
    function ze(l) {
      return new U.ColorInformation(_(l.range), be(l.color));
    }
    async function tt(l, b) {
      if (l) return Ce.map(l, ze, b);
    }
    function xe(l) {
      let b = new U.ColorPresentation(l.label);
      return b.additionalTextEdits = H(l.additionalTextEdits), l.textEdit && (b.textEdit = j(l.textEdit)), b;
    }
    async function Ne(l, b) {
      if (l) return Ce.map(l, xe, b);
    }
    function wt(l) {
      if (l) switch (l) {
        case te.FoldingRangeKind.Comment:
          return U.FoldingRangeKind.Comment;
        case te.FoldingRangeKind.Imports:
          return U.FoldingRangeKind.Imports;
        case te.FoldingRangeKind.Region:
          return U.FoldingRangeKind.Region;
      }
    }
    function Nt(l) {
      return new U.FoldingRange(l.startLine, l.endLine, wt(l.kind));
    }
    async function Kn(l, b) {
      if (l) return Ce.map(l, Nt, b);
    }
    function zt(l) {
      return new U.SelectionRange(_(l.range), l.parent ? zt(l.parent) : void 0);
    }
    async function jt(l, b) {
      return Array.isArray(l) ? Ce.map(l, zt, b) : [];
    }
    function di(l) {
      return te.InlineValueText.is(l) ? new U.InlineValueText(_(l.range), l.text) : te.InlineValueVariableLookup.is(l) ? new U.InlineValueVariableLookup(_(l.range), l.variableName, l.caseSensitiveLookup) : new U.InlineValueEvaluatableExpression(_(l.range), l.expression);
    }
    async function Gs(l, b) {
      return Array.isArray(l) ? Ce.map(l, di, b) : [];
    }
    async function d(l, b) {
      let q = typeof l.label == "string" ? l.label : await Ce.map(l.label, P, b),
        K = new lP.default(y(l.position), q);
      return l.kind !== void 0 && (K.kind = l.kind), l.textEdits !== void 0 && (K.textEdits = await W(l.textEdits, b)), l.tooltip !== void 0 && (K.tooltip = J(l.tooltip)), l.paddingLeft !== void 0 && (K.paddingLeft = l.paddingLeft), l.paddingRight !== void 0 && (K.paddingRight = l.paddingRight), l.data !== void 0 && (K.data = l.data), K;
    }
    function P(l) {
      let b = new U.InlayHintLabelPart(l.value);
      return l.location !== void 0 && (b.location = at(l.location)), l.tooltip !== void 0 && (b.tooltip = J(l.tooltip)), l.command !== void 0 && (b.command = Ct(l.command)), b;
    }
    function J(l) {
      return typeof l == "string" ? l : A(l);
    }
    async function qe(l, b) {
      if (Array.isArray(l)) return Ce.mapAsync(l, d, b);
    }
    function De(l) {
      if (l === null) return;
      let b = new aP.default(vn(l.kind), l.name, l.detail || "", o(l.uri), _(l.range), _(l.selectionRange), l.data);
      return l.tags !== void 0 && (b.tags = br(l.tags)), b;
    }
    async function yt(l, b) {
      if (l !== null) return Ce.map(l, De, b);
    }
    async function Ft(l, b) {
      return new U.CallHierarchyIncomingCall(De(l.from), await D(l.fromRanges, b));
    }
    async function Bn(l, b) {
      if (l !== null) return Ce.mapAsync(l, Ft, b);
    }
    async function Kh(l, b) {
      return new U.CallHierarchyOutgoingCall(De(l.to), await D(l.fromRanges, b));
    }
    async function Hb(l, b) {
      if (l !== null) return Ce.mapAsync(l, Kh, b);
    }
    async function Ub(l, b) {
      if (l != null) return new U.SemanticTokens(new Uint32Array(l.data), l.resultId);
    }
    function Bh(l) {
      return new U.SemanticTokensEdit(l.start, l.deleteCount, l.data !== void 0 ? new Uint32Array(l.data) : void 0);
    }
    async function Wb(l, b) {
      if (l != null) return new U.SemanticTokensEdits(l.edits.map(Bh), l.resultId);
    }
    function zb(l) {
      return l;
    }
    async function Kb(l, b) {
      if (l != null) return new U.LinkedEditingRanges(await D(l.ranges, b), Bb(l.wordPattern));
    }
    function Bb(l) {
      if (l != null) return new RegExp(l);
    }
    function Vh(l) {
      if (l === null) return;
      let b = new cP.default(vn(l.kind), l.name, l.detail || "", o(l.uri), _(l.range), _(l.selectionRange), l.data);
      return l.tags !== void 0 && (b.tags = br(l.tags)), b;
    }
    async function Vb(l, b) {
      if (l !== null) return Ce.map(l, Vh, b);
    }
    function ka(l) {
      if (Gt.string(l)) return l;
      if (te.RelativePattern.is(l)) {
        if (te.URI.is(l.baseUri)) return new U.RelativePattern(o(l.baseUri), l.pattern);
        if (te.WorkspaceFolder.is(l.baseUri)) {
          let b = U.workspace.getWorkspaceFolder(o(l.baseUri.uri));
          return b !== void 0 ? new U.RelativePattern(b, l.pattern) : void 0;
        }
      }
    }
    async function Gb(l, b) {
      if (!l) return;
      if (Array.isArray(l)) return Ce.map(l, Ke => $a(Ke), b);
      let q = l,
        K = await Ce.map(q.items, Ke => $a(Ke), b);
      return new U.InlineCompletionList(K);
    }
    function $a(l) {
      let b;
      typeof l.insertText == "string" ? b = l.insertText : b = new U.SnippetString(l.insertText.value);
      let q;
      l.command && (q = Ct(l.command));
      let K = new U.InlineCompletionItem(b, _(l.range), q);
      return l.filterText && (K.filterText = l.filterText), K;
    }
    return {
      asUri: o,
      asDocumentSelector: a,
      asDiagnostics: c,
      asDiagnostic: f,
      asRange: _,
      asRanges: D,
      asPosition: y,
      asDiagnosticSeverity: S,
      asDiagnosticTag: g,
      asHover: F,
      asCompletionResult: ee,
      asCompletionItem: k,
      asTextEdit: j,
      asTextEdits: W,
      asSignatureHelp: B,
      asSignatureInformations: oe,
      asSignatureInformation: le,
      asParameterInformations: We,
      asParameterInformation: ve,
      asDeclarationResult: Ut,
      asDefinitionResult: ai,
      asLocation: at,
      asReferences: _r,
      asDocumentHighlights: Vi,
      asDocumentHighlight: ci,
      asDocumentHighlightKind: Wt,
      asSymbolKind: vn,
      asSymbolTag: vr,
      asSymbolTags: br,
      asSymbolInformations: Gi,
      asSymbolInformation: Wn,
      asDocumentSymbols: ui,
      asDocumentSymbol: bt,
      asCommand: Ct,
      asCommands: Xi,
      asCodeAction: Cr,
      asCodeActionKind: zn,
      asCodeActionKinds: li,
      asCodeActionDocumentations: Wr,
      asCodeActionResult: Yt,
      asCodeLens: v,
      asCodeLenses: I,
      asWorkspaceEdit: $,
      asDocumentLink: ge,
      asDocumentLinks: we,
      asFoldingRangeKind: wt,
      asFoldingRange: Nt,
      asFoldingRanges: Kn,
      asColor: be,
      asColorInformation: ze,
      asColorInformations: tt,
      asColorPresentation: xe,
      asColorPresentations: Ne,
      asSelectionRange: zt,
      asSelectionRanges: jt,
      asInlineValue: di,
      asInlineValues: Gs,
      asInlayHint: d,
      asInlayHints: qe,
      asSemanticTokensLegend: zb,
      asSemanticTokens: Ub,
      asSemanticTokensEdit: Bh,
      asSemanticTokensEdits: Wb,
      asCallHierarchyItem: De,
      asCallHierarchyItems: yt,
      asCallHierarchyIncomingCall: Ft,
      asCallHierarchyIncomingCalls: Bn,
      asCallHierarchyOutgoingCall: Kh,
      asCallHierarchyOutgoingCalls: Hb,
      asLinkedEditingRanges: Kb,
      asTypeHierarchyItem: Vh,
      asTypeHierarchyItems: Vb,
      asGlobPattern: ka,
      asInlineCompletionResult: Gb,
      asInlineCompletionItem: $a
    };
  }
});
var _d = E(Sn => {
  "use strict";

  var fP = Sn && Sn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    hP = Sn && Sn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    pP = Sn && Sn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && fP(t, e, r[i]);
        return hP(t, e), t;
      };
    })();
  Object.defineProperty(Sn, "__esModule", {
    value: !0
  });
  Sn.ProgressPart = void 0;
  var t_ = require("vscode"),
    n_ = ue(),
    r_ = pP(nn()),
    yd = class {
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
        this._client = e, this._token = t, this._reported = 0, this._infinite = !1, this._lspProgressDisposable = this._client.onProgress(n_.WorkDoneProgress.type, this._token, i => {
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
        this._infinite = e.percentage === void 0, this._lspProgressDisposable !== void 0 && t_.window.withProgress({
          location: t_.ProgressLocation.Window,
          cancellable: e.cancellable,
          title: e.title
        }, async (t, r) => {
          if (this._lspProgressDisposable !== void 0) return this._progress = t, this._cancellationToken = r, this._tokenDisposable = this._cancellationToken.onCancellationRequested(() => {
            this._client.sendNotification(n_.WorkDoneProgressCancelNotification.type, {
              token: this._token
            });
          }), this.report(e), new Promise((i, s) => {
            this._resolve = i, this._reject = s;
          });
        });
      }
      report(e) {
        if (this._infinite && r_.string(e.message)) this._progress !== void 0 && this._progress.report({
          message: e.message
        });else if (r_.number(e.percentage)) {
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
  Sn.ProgressPart = yd;
});