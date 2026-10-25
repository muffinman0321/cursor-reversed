var c_ = I(ln => {
  "use strict";

  var lP = ln && ln.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    dP = ln && ln.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    ea = ln && ln.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && lP(t, e, r[i]);
        return dP(t, e), t;
      };
    })(),
    Lr = ln && ln.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(ln, "__esModule", {
    value: !0
  });
  ln.createConverter = bP;
  var W = ea(require("vscode")),
    ne = ea(ae()),
    zt = ea(Yt()),
    be = ea(Jo()),
    fP = Lr(sd()),
    hP = Lr(ad()),
    pP = Lr(ud()),
    gP = Lr(dd()),
    o_ = pd(),
    mP = Lr(md()),
    yP = Lr(_d()),
    _P = Lr(bd()),
    vP = Lr(wd()),
    a_ = ae(),
    Zo;
  (function (n) {
    function e(t) {
      let r = t;
      return r && zt.string(r.language) && zt.string(r.value);
    }
    n.is = e;
  })(Zo || (Zo = {}));
  function bP(n, e, t, r) {
    let s = n || (u => W.Uri.parse(u));
    function o(u) {
      return s(u);
    }
    function a(u) {
      let C = [];
      for (let j of u) if (typeof j == "string") C.push(j);else if (a_.NotebookCellTextDocumentFilter.is(j)) {
        if (typeof j.notebook == "string") C.push({
          notebookType: j.notebook,
          language: j.language
        });else {
          let B = j.notebook.notebookType ?? "*";
          C.push({
            notebookType: B,
            scheme: j.notebook.scheme,
            pattern: Ba(j.notebook.pattern),
            language: j.language
          });
        }
      } else a_.TextDocumentFilter.is(j) && C.push({
        language: j.language,
        scheme: j.scheme,
        pattern: Ba(j.pattern)
      });
      return C;
    }
    async function c(u, C) {
      return be.map(u, d, C);
    }
    function l(u) {
      let C = new Array(u.length);
      for (let j = 0; j < u.length; j++) C[j] = d(u[j]);
      return C;
    }
    function d(u) {
      let C = typeof u.message == "string" ? u.message : u.message.kind === "plaintext" ? u.message.value : "Received a markup diagnostic message but the client does not support it.",
        j = new o_.ProtocolDiagnostic(y(u.range), C, T(u.severity), u.data);
      if (u.code !== void 0) {
        if (typeof u.code == "string" || typeof u.code == "number") ne.CodeDescription.is(u.codeDescription) ? j.code = {
          value: u.code,
          target: o(u.codeDescription.href)
        } : j.code = u.code;else if (o_.DiagnosticCode.is(u.code)) {
          j.hasDiagnosticCode = !0;
          let B = u.code;
          j.code = {
            value: B.value,
            target: o(B.target)
          };
        }
      }
      return u.source && (j.source = u.source), u.relatedInformation && (j.relatedInformation = h(u.relatedInformation)), Array.isArray(u.tags) && (j.tags = p(u.tags)), j;
    }
    function h(u) {
      let C = new Array(u.length);
      for (let j = 0; j < u.length; j++) {
        let B = u[j];
        C[j] = new W.DiagnosticRelatedInformation(mn(B.location), B.message);
      }
      return C;
    }
    function p(u) {
      if (!u) return;
      let C = [];
      for (let j of u) {
        let B = m(j);
        B !== void 0 && C.push(B);
      }
      return C.length > 0 ? C : void 0;
    }
    function m(u) {
      switch (u) {
        case ne.DiagnosticTag.Unnecessary:
          return W.DiagnosticTag.Unnecessary;
        case ne.DiagnosticTag.Deprecated:
          return W.DiagnosticTag.Deprecated;
        default:
          return;
      }
    }
    function g(u) {
      return u ? new W.Position(u.line, u.character) : void 0;
    }
    function y(u) {
      return u ? new W.Range(u.start.line, u.start.character, u.end.line, u.end.character) : void 0;
    }
    async function R(u, C) {
      return be.map(u, j => new W.Range(j.start.line, j.start.character, j.end.line, j.end.character), C);
    }
    function T(u) {
      if (u == null) return W.DiagnosticSeverity.Error;
      switch (u) {
        case ne.DiagnosticSeverity.Error:
          return W.DiagnosticSeverity.Error;
        case ne.DiagnosticSeverity.Warning:
          return W.DiagnosticSeverity.Warning;
        case ne.DiagnosticSeverity.Information:
          return W.DiagnosticSeverity.Information;
        case ne.DiagnosticSeverity.Hint:
          return W.DiagnosticSeverity.Hint;
      }
      return W.DiagnosticSeverity.Error;
    }
    function v(u) {
      if (zt.string(u)) return A(u);
      if (Zo.is(u)) return A().appendCodeblock(u.value, u.language);
      if (Array.isArray(u)) {
        let C = [];
        for (let j of u) {
          let B = A();
          Zo.is(j) ? B.appendCodeblock(j.value, j.language) : B.appendMarkdown(j), C.push(B);
        }
        return C;
      } else return A(u);
    }
    function D(u) {
      if (zt.string(u)) return u;
      switch (u.kind) {
        case ne.MarkupKind.Markdown:
          return A(u.value);
        case ne.MarkupKind.PlainText:
          return u.value;
        default:
          return `Unsupported Markup content received. Kind is: ${u.kind}`;
      }
    }
    function A(u) {
      let C;
      if (u === void 0 || typeof u == "string") C = new W.MarkdownString(u);else switch (u.kind) {
        case ne.MarkupKind.Markdown:
          C = new W.MarkdownString(u.value);
          break;
        case ne.MarkupKind.PlainText:
          C = new W.MarkdownString(), C.appendText(u.value);
          break;
        default:
          C = new W.MarkdownString(), C.appendText(`Unsupported Markup content received. Kind is: ${u.kind}`);
          break;
      }
      return C.isTrusted = e, C.supportHtml = t, C.supportThemeIcons = r, C;
    }
    function E(u) {
      if (u) return new W.Hover(v(u.contents), y(u.range));
    }
    async function w(u, C, j) {
      if (!u) return;
      if (Array.isArray(u)) return be.map(u, Bn => F(Bn, C), j);
      let B = u,
        {
          defaultRange: Ue,
          commitCharacters: Je
        } = S(B, C),
        xe = await be.map(B.items, Bn => F(Bn, Je, B.applyKind?.commitCharacters, Ue, B.itemDefaults?.insertTextMode, B.itemDefaults?.insertTextFormat, B.itemDefaults?.data, B.applyKind?.data), j);
      return new W.CompletionList(xe, B.isIncomplete);
    }
    function S(u, C) {
      let j = u.itemDefaults?.editRange,
        B = u.itemDefaults?.commitCharacters ?? C;
      return ne.Range.is(j) ? {
        defaultRange: y(j),
        commitCharacters: B
      } : j !== void 0 ? {
        defaultRange: {
          inserting: y(j.insert),
          replacing: y(j.replace)
        },
        commitCharacters: B
      } : {
        defaultRange: void 0,
        commitCharacters: B
      };
    }
    function x(u) {
      return ne.CompletionItemKind.Text <= u && u <= ne.CompletionItemKind.TypeParameter ? [u - 1, void 0] : [W.CompletionItemKind.Text, u];
    }
    function H(u) {
      switch (u) {
        case ne.CompletionItemTag.Deprecated:
          return W.CompletionItemTag.Deprecated;
      }
    }
    function O(u) {
      if (u == null) return [];
      let C = [];
      for (let j of u) {
        let B = H(j);
        B !== void 0 && C.push(B);
      }
      return C;
    }
    function F(u, C, j, B, Ue, Je, xe, Bn) {
      let wr = O(u.tags),
        Xt = ee(u),
        Ze = new fP.default(Xt);
      u.detail && (Ze.detail = u.detail), u.documentation && (Ze.documentation = D(u.documentation), Ze.documentationFormat = zt.string(u.documentation) ? "$string" : u.documentation.kind), u.filterText && (Ze.filterText = u.filterText);
      let Zs = ce(u, B, Je);
      if (Zs && (Ze.insertText = Zs.text, Ze.range = Zs.range, Ze.fromEdit = Zs.fromEdit), zt.number(u.kind)) {
        let [iC, ip] = x(u.kind);
        Ze.kind = iC, ip && (Ze.originalItemKind = ip);
      }
      u.sortText && (Ze.sortText = u.sortText), u.additionalTextEdits && (Ze.additionalTextEdits = ie(u.additionalTextEdits));
      let np = $(u, C, j);
      np && (Ze.commitCharacters = np.slice()), u.command && (Ze.command = _t(u.command)), (u.deprecated === !0 || u.deprecated === !1) && (Ze.deprecated = u.deprecated, u.deprecated === !0 && wr.push(W.CompletionItemTag.Deprecated)), (u.preselect === !0 || u.preselect === !1) && (Ze.preselect = u.preselect);
      let rp = K(u, xe, Bn);
      rp !== void 0 && (Ze.data = rp), wr.length > 0 && (Ze.tags = wr);
      let Va = u.insertTextMode ?? Ue;
      return Va !== void 0 && (Ze.insertTextMode = Va, Va === ne.InsertTextMode.asIs && (Ze.keepWhitespace = !0)), Ze;
    }
    function $(u, C, j) {
      if (j === ne.ApplyKind.Merge) {
        if (!C && !u.commitCharacters) return;
        let B = new Set();
        if (C) for (let Ue of C) B.add(Ue);
        if (zt.stringArray(u.commitCharacters)) for (let Ue of u.commitCharacters) B.add(Ue);
        return Array.from(B);
      }
      return u.commitCharacters !== void 0 ? zt.stringArray(u.commitCharacters) ? u.commitCharacters : void 0 : C;
    }
    function K(u, C, j) {
      if (j === ne.ApplyKind.Merge) {
        let B = {
          ...C
        };
        return u.data && Object.entries(u.data).forEach(([Ue, Je]) => {
          Je != null && (B[Ue] = Je);
        }), B;
      }
      return u.data ?? C;
    }
    function ee(u) {
      return ne.CompletionItemLabelDetails.is(u.labelDetails) ? {
        label: u.label,
        detail: u.labelDetails.detail,
        description: u.labelDetails.description
      } : u.label;
    }
    function ce(u, C, j) {
      let B = u.insertTextFormat ?? j;
      if (u.textEdit !== void 0 || C !== void 0) {
        let [Ue, Je] = u.textEdit !== void 0 ? ue(u.textEdit) : [C, u.textEditText ?? u.label];
        return B === ne.InsertTextFormat.Snippet ? {
          text: new W.SnippetString(Je),
          range: Ue,
          fromEdit: !0
        } : {
          text: Je,
          range: Ue,
          fromEdit: !0
        };
      } else return u.insertText ? B === ne.InsertTextFormat.Snippet ? {
        text: new W.SnippetString(u.insertText),
        fromEdit: !1
      } : {
        text: u.insertText,
        fromEdit: !1
      } : void 0;
    }
    function ue(u) {
      return ne.InsertReplaceEdit.is(u) ? [{
        inserting: y(u.insert),
        replacing: y(u.replace)
      }, u.newText] : [y(u.range), u.newText];
    }
    function te(u) {
      if (u) return new W.TextEdit(y(u.range), u.newText);
    }
    async function pe(u, C) {
      if (u) return be.map(u, te, C);
    }
    function ie(u) {
      if (!u) return;
      let C = new Array(u.length);
      for (let j = 0; j < u.length; j++) C[j] = te(u[j]);
      return C;
    }
    async function ft(u, C) {
      if (!u) return;
      let j = new W.SignatureHelp();
      return zt.number(u.activeSignature) ? j.activeSignature = u.activeSignature : j.activeSignature = 0, zt.number(u.activeParameter) ? j.activeParameter = u.activeParameter : u.activeParameter === null ? j.activeParameter = -1 : j.activeParameter = 0, u.signatures && (j.signatures = await ht(u.signatures, C)), j;
    }
    async function ht(u, C) {
      return be.mapAsync(u, pn, C);
    }
    async function pn(u, C) {
      let j = new W.SignatureInformation(u.label);
      return u.documentation !== void 0 && (j.documentation = D(u.documentation)), u.parameters !== void 0 && (j.parameters = await Hn(u.parameters, C)), u.activeParameter !== void 0 && (j.activeParameter = u.activeParameter ?? -1), j;
    }
    function Hn(u, C) {
      return be.map(u, gn, C);
    }
    function gn(u) {
      let C = new W.ParameterInformation(u.label);
      return u.documentation && (C.documentation = D(u.documentation)), C;
    }
    function mn(u) {
      return u ? new W.Location(s(u.uri), y(u.range)) : void 0;
    }
    async function Wr(u, C) {
      if (u) return yr(u, C);
    }
    async function ci(u, C) {
      if (u) return yr(u, C);
    }
    function mr(u) {
      if (!u) return;
      let C = {
        targetUri: s(u.targetUri),
        targetRange: y(u.targetRange),
        originSelectionRange: y(u.originSelectionRange),
        targetSelectionRange: y(u.targetSelectionRange)
      };
      if (!C.targetSelectionRange) throw new Error("targetSelectionRange must not be undefined or null");
      return C;
    }
    async function yr(u, C) {
      if (u) if (zt.array(u)) {
        if (u.length === 0) return [];
        if (ne.LocationLink.is(u[0])) {
          let j = u;
          return be.map(j, mr, C);
        } else {
          let j = u;
          return be.map(j, mn, C);
        }
      } else return ne.LocationLink.is(u) ? [mr(u)] : mn(u);
    }
    async function _r(u, C) {
      if (u) return be.map(u, mn, C);
    }
    async function Xi(u, C) {
      if (u) return be.map(u, ui, C);
    }
    function ui(u) {
      let C = new W.DocumentHighlight(y(u.range));
      return zt.number(u.kind) && (C.kind = kt(u.kind)), C;
    }
    function kt(u) {
      switch (u) {
        case ne.DocumentHighlightKind.Text:
          return W.DocumentHighlightKind.Text;
        case ne.DocumentHighlightKind.Read:
          return W.DocumentHighlightKind.Read;
        case ne.DocumentHighlightKind.Write:
          return W.DocumentHighlightKind.Write;
      }
      return W.DocumentHighlightKind.Text;
    }
    async function Ji(u, C) {
      if (u) return be.map(u, Un, C);
    }
    function yn(u) {
      return u <= ne.SymbolKind.TypeParameter ? u - 1 : W.SymbolKind.Property;
    }
    function vr(u) {
      switch (u) {
        case ne.SymbolTag.Deprecated:
          return W.SymbolTag.Deprecated;
        default:
          return;
      }
    }
    function br(u) {
      if (u == null) return;
      let C = [];
      for (let j of u) {
        let B = vr(j);
        B !== void 0 && C.push(B);
      }
      return C.length === 0 ? void 0 : C;
    }
    function Un(u) {
      let C = u.data,
        j = u.location,
        B = j.range === void 0 || C !== void 0 ? new _P.default(u.name, yn(u.kind), u.containerName ?? "", j.range === void 0 ? s(j.uri) : new W.Location(s(u.location.uri), y(j.range)), C) : new W.SymbolInformation(u.name, yn(u.kind), u.containerName ?? "", new W.Location(s(u.location.uri), y(j.range)));
      return nn(B, u), B;
    }
    async function li(u, C) {
      if (u != null) return be.map(u, yt, C);
    }
    function yt(u) {
      let C = new W.DocumentSymbol(u.name, u.detail || "", yn(u.kind), y(u.range), y(u.selectionRange));
      if (nn(C, u), u.children !== void 0 && u.children.length > 0) {
        let j = [];
        for (let B of u.children) j.push(yt(B));
        C.children = j;
      }
      return C;
    }
    function nn(u, C) {
      u.tags = br(C.tags), C.deprecated && (u.tags ? u.tags.includes(W.SymbolTag.Deprecated) || (u.tags = u.tags.concat(W.SymbolTag.Deprecated)) : u.tags = [W.SymbolTag.Deprecated]);
    }
    function _t(u) {
      let C = {
        title: u.title,
        command: u.command
      };
      return u.tooltip && (C.tooltip = u.tooltip), u.arguments && (C.arguments = u.arguments), C;
    }
    async function Qi(u, C) {
      if (u) return be.map(u, _t, C);
    }
    let pt = new Map();
    pt.set(ne.CodeActionKind.Empty, W.CodeActionKind.Empty), pt.set(ne.CodeActionKind.QuickFix, W.CodeActionKind.QuickFix), pt.set(ne.CodeActionKind.Refactor, W.CodeActionKind.Refactor), pt.set(ne.CodeActionKind.RefactorExtract, W.CodeActionKind.RefactorExtract), pt.set(ne.CodeActionKind.RefactorInline, W.CodeActionKind.RefactorInline), pt.set(ne.CodeActionKind.RefactorRewrite, W.CodeActionKind.RefactorRewrite), pt.set(ne.CodeActionKind.Source, W.CodeActionKind.Source), pt.set(ne.CodeActionKind.SourceOrganizeImports, W.CodeActionKind.SourceOrganizeImports);
    function Wn(u) {
      if (u == null) return;
      let C = pt.get(u);
      if (C) return C;
      let j = u.split(".");
      C = W.CodeActionKind.Empty;
      for (let B of j) C = C.append(B);
      return C;
    }
    function di(u) {
      if (u != null) return u.map(C => Wn(C));
    }
    function zr(u) {
      if (u != null) return u.map(C => ({
        kind: Wn(C.kind),
        command: _t(C.command)
      }));
    }
    async function Cr(u, C) {
      if (u == null) return;
      let j = new gP.default(u.title, u.data);
      return u.kind !== void 0 && (j.kind = Wn(u.kind)), u.diagnostics !== void 0 && (j.diagnostics = l(u.diagnostics)), u.edit !== void 0 && (j.edit = await U(u.edit, C)), u.command !== void 0 && (j.command = _t(u.command)), u.isPreferred !== void 0 && (j.isPreferred = u.isPreferred), u.disabled !== void 0 && (j.disabled = {
        reason: u.disabled.reason
      }), u.tags?.includes(ne.CodeActionTag.LLMGenerated) && (j.isAI = !0), j;
    }
    function Vt(u, C) {
      return be.mapAsync(u, async j => ne.Command.is(j) ? _t(j) : Cr(j, C), C);
    }
    function b(u) {
      if (!u) return;
      let C = new hP.default(y(u.range));
      return u.command && (C.command = _t(u.command)), u.data !== void 0 && u.data !== null && (C.data = u.data), C;
    }
    async function L(u, C) {
      if (u) return be.map(u, b, C);
    }
    async function U(u, C) {
      if (!u) return;
      let j = new Map();
      if (u.changeAnnotations !== void 0) {
        let Je = u.changeAnnotations;
        await be.forEach(Object.keys(Je), xe => {
          let Bn = Q(Je[xe]);
          j.set(xe, Bn);
        }, C);
      }
      let B = Je => {
          if (Je !== void 0) return j.get(Je);
        },
        Ue = new W.WorkspaceEdit();
      if (u.documentChanges) {
        let Je = u.documentChanges;
        await be.forEach(Je, xe => {
          if (ne.CreateFile.is(xe)) Ue.createFile(s(xe.uri), xe.options, B(xe.annotationId));else if (ne.RenameFile.is(xe)) Ue.renameFile(s(xe.oldUri), s(xe.newUri), xe.options, B(xe.annotationId));else if (ne.DeleteFile.is(xe)) Ue.deleteFile(s(xe.uri), xe.options, B(xe.annotationId));else if (ne.TextDocumentEdit.is(xe)) {
            let Bn = s(xe.textDocument.uri),
              wr = [];
            for (let Xt of xe.edits) ne.AnnotatedTextEdit.is(Xt) ? wr.push([new W.TextEdit(y(Xt.range), Xt.newText), B(Xt.annotationId)]) : ne.SnippetTextEdit.is(Xt) ? wr.push([new W.SnippetTextEdit(y(Xt.range), new W.SnippetString(Xt.snippet.value)), B(Xt.annotationId)]) : wr.push([new W.TextEdit(y(Xt.range), Xt.newText), void 0]);
            Ue.set(Bn, wr);
          } else throw new Error(`Unknown workspace edit change received:
${JSON.stringify(xe, void 0, 4)}`);
        }, C);
      } else if (u.changes) {
        let Je = u.changes;
        await be.forEach(Object.keys(Je), xe => {
          Ue.set(s(xe), ie(Je[xe]));
        }, C);
      }
      return Ue;
    }
    function Q(u) {
      if (u !== void 0) return {
        label: u.label,
        needsConfirmation: !!u.needsConfirmation,
        description: u.description
      };
    }
    function ge(u) {
      let C = y(u.range),
        j = u.target ? o(u.target) : void 0,
        B = new pP.default(C, j);
      return u.tooltip !== void 0 && (B.tooltip = u.tooltip), u.data !== void 0 && u.data !== null && (B.data = u.data), B;
    }
    async function Ce(u, C) {
      if (u) return be.map(u, ge, C);
    }
    function ve(u) {
      return new W.Color(u.red, u.green, u.blue, u.alpha);
    }
    function He(u) {
      return new W.ColorInformation(y(u.range), ve(u.color));
    }
    async function Ye(u, C) {
      if (u) return be.map(u, He, C);
    }
    function Oe(u) {
      let C = new W.ColorPresentation(u.label);
      return C.additionalTextEdits = ie(u.additionalTextEdits), u.textEdit && (C.textEdit = te(u.textEdit)), C;
    }
    async function Me(u, C) {
      if (u) return be.map(u, Oe, C);
    }
    function vt(u) {
      if (u) switch (u) {
        case ne.FoldingRangeKind.Comment:
          return W.FoldingRangeKind.Comment;
        case ne.FoldingRangeKind.Imports:
          return W.FoldingRangeKind.Imports;
        case ne.FoldingRangeKind.Region:
          return W.FoldingRangeKind.Region;
      }
    }
    function qt(u) {
      return new W.FoldingRange(u.startLine, u.endLine, vt(u.kind));
    }
    async function zn(u, C) {
      if (u) return be.map(u, qt, C);
    }
    function $t(u) {
      return new W.SelectionRange(y(u.range), u.parent ? $t(u.parent) : void 0);
    }
    async function Mt(u, C) {
      return Array.isArray(u) ? be.map(u, $t, C) : [];
    }
    function fi(u) {
      return ne.InlineValueText.is(u) ? new W.InlineValueText(y(u.range), u.text) : ne.InlineValueVariableLookup.is(u) ? new W.InlineValueVariableLookup(y(u.range), u.variableName, u.caseSensitiveLookup) : new W.InlineValueEvaluatableExpression(y(u.range), u.expression);
    }
    async function Ys(u, C) {
      return Array.isArray(u) ? be.map(u, fi, C) : [];
    }
    async function f(u, C) {
      let j = typeof u.label == "string" ? u.label : await be.map(u.label, q, C),
        B = new vP.default(g(u.position), j);
      return u.kind !== void 0 && (B.kind = u.kind), u.textEdits !== void 0 && (B.textEdits = await pe(u.textEdits, C)), u.tooltip !== void 0 && (B.tooltip = J(u.tooltip)), u.paddingLeft !== void 0 && (B.paddingLeft = u.paddingLeft), u.paddingRight !== void 0 && (B.paddingRight = u.paddingRight), u.data !== void 0 && (B.data = u.data), B;
    }
    function q(u) {
      let C = new W.InlayHintLabelPart(u.value);
      return u.location !== void 0 && (C.location = mn(u.location)), u.tooltip !== void 0 && (C.tooltip = J(u.tooltip)), u.command !== void 0 && (C.command = _t(u.command)), C;
    }
    function J(u) {
      return typeof u == "string" ? u : A(u);
    }
    async function Ee(u, C) {
      if (Array.isArray(u)) return be.mapAsync(u, f, C);
    }
    function we(u) {
      if (u === null) return;
      let C = new mP.default(yn(u.kind), u.name, u.detail || "", o(u.uri), y(u.range), y(u.selectionRange), u.data);
      return u.tags !== void 0 && (C.tags = br(u.tags)), C;
    }
    async function gt(u, C) {
      if (u !== null) return be.map(u, we, C);
    }
    async function It(u, C) {
      return new W.CallHierarchyIncomingCall(we(u.from), await R(u.fromRanges, C));
    }
    async function Kn(u, C) {
      if (u !== null) return be.mapAsync(u, It, C);
    }
    async function Zh(u, C) {
      return new W.CallHierarchyOutgoingCall(we(u.to), await R(u.fromRanges, C));
    }
    async function Jb(u, C) {
      if (u !== null) return be.mapAsync(u, Zh, C);
    }
    async function Qb(u, C) {
      if (u != null) return new W.SemanticTokens(new Uint32Array(u.data), u.resultId);
    }
    function ep(u) {
      return new W.SemanticTokensEdit(u.start, u.deleteCount, u.data !== void 0 ? new Uint32Array(u.data) : void 0);
    }
    async function Yb(u, C) {
      if (u != null) return new W.SemanticTokensEdits(u.edits.map(ep), u.resultId);
    }
    function Zb(u) {
      return u;
    }
    async function eC(u, C) {
      if (u != null) return new W.LinkedEditingRanges(await R(u.ranges, C), tC(u.wordPattern));
    }
    function tC(u) {
      if (u != null) return new RegExp(u);
    }
    function tp(u) {
      if (u === null) return;
      let C = new yP.default(yn(u.kind), u.name, u.detail || "", o(u.uri), y(u.range), y(u.selectionRange), u.data);
      return u.tags !== void 0 && (C.tags = br(u.tags)), C;
    }
    async function nC(u, C) {
      if (u !== null) return be.map(u, tp, C);
    }
    function Ba(u) {
      if (zt.string(u)) return u;
      if (ne.RelativePattern.is(u)) {
        if (ne.URI.is(u.baseUri)) return new W.RelativePattern(o(u.baseUri), u.pattern);
        if (ne.WorkspaceFolder.is(u.baseUri)) {
          let C = W.workspace.getWorkspaceFolder(o(u.baseUri.uri));
          return C !== void 0 ? new W.RelativePattern(C, u.pattern) : void 0;
        }
      }
    }
    async function rC(u, C) {
      if (!u) return;
      if (Array.isArray(u)) return be.map(u, Ue => Ga(Ue), C);
      let j = u,
        B = await be.map(j.items, Ue => Ga(Ue), C);
      return new W.InlineCompletionList(B);
    }
    function Ga(u) {
      let C;
      typeof u.insertText == "string" ? C = u.insertText : C = new W.SnippetString(u.insertText.value);
      let j;
      u.command && (j = _t(u.command));
      let B = new W.InlineCompletionItem(C, y(u.range), j);
      return u.filterText && (B.filterText = u.filterText), B;
    }
    return {
      asUri: o,
      asDocumentSelector: a,
      asDiagnostics: c,
      asDiagnostic: d,
      asRange: y,
      asRanges: R,
      asPosition: g,
      asDiagnosticSeverity: T,
      asDiagnosticTag: m,
      asHover: E,
      asCompletionResult: w,
      asCompletionItem: F,
      asTextEdit: te,
      asTextEdits: pe,
      asSignatureHelp: ft,
      asSignatureInformations: ht,
      asSignatureInformation: pn,
      asParameterInformations: Hn,
      asParameterInformation: gn,
      asDeclarationResult: Wr,
      asDefinitionResult: ci,
      asLocation: mn,
      asReferences: _r,
      asDocumentHighlights: Xi,
      asDocumentHighlight: ui,
      asDocumentHighlightKind: kt,
      asSymbolKind: yn,
      asSymbolTag: vr,
      asSymbolTags: br,
      asSymbolInformations: Ji,
      asSymbolInformation: Un,
      asDocumentSymbols: li,
      asDocumentSymbol: yt,
      asCommand: _t,
      asCommands: Qi,
      asCodeAction: Cr,
      asCodeActionKind: Wn,
      asCodeActionKinds: di,
      asCodeActionDocumentations: zr,
      asCodeActionResult: Vt,
      asCodeLens: b,
      asCodeLenses: L,
      asWorkspaceEdit: U,
      asDocumentLink: ge,
      asDocumentLinks: Ce,
      asFoldingRangeKind: vt,
      asFoldingRange: qt,
      asFoldingRanges: zn,
      asColor: ve,
      asColorInformation: He,
      asColorInformations: Ye,
      asColorPresentation: Oe,
      asColorPresentations: Me,
      asSelectionRange: $t,
      asSelectionRanges: Mt,
      asInlineValue: fi,
      asInlineValues: Ys,
      asInlayHint: f,
      asInlayHints: Ee,
      asSemanticTokensLegend: Zb,
      asSemanticTokens: Qb,
      asSemanticTokensEdit: ep,
      asSemanticTokensEdits: Yb,
      asCallHierarchyItem: we,
      asCallHierarchyItems: gt,
      asCallHierarchyIncomingCall: It,
      asCallHierarchyIncomingCalls: Kn,
      asCallHierarchyOutgoingCall: Zh,
      asCallHierarchyOutgoingCalls: Jb,
      asLinkedEditingRanges: eC,
      asTypeHierarchyItem: tp,
      asTypeHierarchyItems: nC,
      asGlobPattern: Ba,
      asInlineCompletionResult: rC,
      asInlineCompletionItem: Ga
    };
  }
});
var Pd = I(wn => {
  "use strict";

  var CP = wn && wn.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    wP = wn && wn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    SP = wn && wn.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && CP(t, e, r[i]);
        return wP(t, e), t;
      };
    })();
  Object.defineProperty(wn, "__esModule", {
    value: !0
  });
  wn.ProgressPart = void 0;
  var u_ = require("vscode"),
    l_ = ae(),
    d_ = SP(Yt()),
    Dd = class {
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
        this._client = e, this._token = t, this._reported = 0, this._infinite = !1, this._lspProgressDisposable = this._client.onProgress(l_.WorkDoneProgress.type, this._token, i => {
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
        this._infinite = e.percentage === void 0, this._lspProgressDisposable !== void 0 && u_.window.withProgress({
          location: u_.ProgressLocation.Window,
          cancellable: e.cancellable,
          title: e.title
        }, async (t, r) => {
          if (this._lspProgressDisposable !== void 0) return this._progress = t, this._cancellationToken = r, this._tokenDisposable = this._cancellationToken.onCancellationRequested(() => {
            this._client.sendNotification(l_.WorkDoneProgressCancelNotification.type, {
              token: this._token
            });
          }), this.report(e), new Promise((i, s) => {
            this._resolve = i, this._reject = s;
          });
        });
      }
      report(e) {
        if (this._infinite && d_.string(e.message)) this._progress !== void 0 && this._progress.report({
          message: e.message
        });else if (d_.number(e.percentage)) {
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
  wn.ProgressPart = Dd;
});