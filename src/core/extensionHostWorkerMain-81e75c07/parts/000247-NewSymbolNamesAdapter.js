NewSymbolNamesAdapter = _NewSymbolNamesAdapter,
  SemanticTokensPreviousResult = class {
    constructor(e, a) {
      this.resultId = e, this.tokens = a;
    }
  },
  DocumentSemanticTokensAdapter = class Ae {
    constructor(a, n) {
      this._documents = a, this._provider = n, this._nextResultId = 1, this._previousResults = new Map();
    }
    async provideDocumentSemanticTokens(a, n, t) {
      const s = this._documents.getDocument(a),
        r = n !== 0 ? this._previousResults.get(n) : null;
      let o = typeof r?.resultId == "string" && typeof this._provider.provideDocumentSemanticTokensEdits == "function" ? await this._provider.provideDocumentSemanticTokensEdits(s, r.resultId, t) : await this._provider.provideDocumentSemanticTokens(s, t);
      return r && this._previousResults.delete(n), o ? (o = Ae._fixProvidedSemanticTokens(o), this._send(Ae._convertToEdits(r, o), o)) : null;
    }
    async releaseDocumentSemanticColoring(a) {
      this._previousResults.delete(a);
    }
    static _fixProvidedSemanticTokens(a) {
      return Ae._isSemanticTokens(a) ? Ae._isCorrectSemanticTokens(a) ? a : new SemanticTokens(new Uint32Array(a.data), a.resultId) : Ae._isSemanticTokensEdits(a) ? Ae._isCorrectSemanticTokensEdits(a) ? a : new SemanticTokensEdits(a.edits.map(n => new SemanticTokensEdit(n.start, n.deleteCount, n.data ? new Uint32Array(n.data) : n.data)), a.resultId) : a;
    }
    static _isSemanticTokens(a) {
      return a && !!a.data;
    }
    static _isCorrectSemanticTokens(a) {
      return a.data instanceof Uint32Array;
    }
    static _isSemanticTokensEdits(a) {
      return a && Array.isArray(a.edits);
    }
    static _isCorrectSemanticTokensEdits(a) {
      for (const n of a.edits) if (!(n.data instanceof Uint32Array)) return !1;
      return !0;
    }
    static _convertToEdits(a, n) {
      if (!Ae._isSemanticTokens(n) || !a || !a.tokens) return n;
      const t = a.tokens,
        s = t.length,
        r = n.data,
        o = r.length;
      let i = 0;
      const l = Math.min(s, o);
      for (; i < l && t[i] === r[i];) i++;
      if (i === s && i === o) return new SemanticTokensEdits([], n.resultId);
      let m = 0;
      const d = l - i;
      for (; m < d && t[s - m - 1] === r[o - m - 1];) m++;
      return new SemanticTokensEdits([{
        start: i,
        deleteCount: s - i - m,
        data: r.subarray(i, o - m)
      }], n.resultId);
    }
    _send(a, n) {
      if (Ae._isSemanticTokens(a)) {
        const t = this._nextResultId++;
        return this._previousResults.set(t, new SemanticTokensPreviousResult(a.resultId, a.data)), encodeSemanticTokensDto({
          id: t,
          type: "full",
          data: a.data
        });
      }
      if (Ae._isSemanticTokensEdits(a)) {
        const t = this._nextResultId++;
        return Ae._isSemanticTokens(n) ? this._previousResults.set(t, new SemanticTokensPreviousResult(n.resultId, n.data)) : this._previousResults.set(t, new SemanticTokensPreviousResult(a.resultId)), encodeSemanticTokensDto({
          id: t,
          type: "delta",
          deltas: (a.edits || []).map(s => ({
            start: s.start,
            deleteCount: s.deleteCount,
            data: s.data
          }))
        });
      }
      return null;
    }
  },
  DocumentRangeSemanticTokensAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideDocumentRangeSemanticTokens(e, a, n) {
      const t = this._documents.getDocument(e),
        s = await this._provider.provideDocumentRangeSemanticTokens(t, Range3.to(a), n);
      return s ? this._send(s) : null;
    }
    _send(e) {
      return encodeSemanticTokensDto({
        id: 0,
        type: "full",
        data: e.data
      });
    }
  },
  CompletionsAdapter = class Os {
    constructor(a, n, t, s, r) {
      this._documents = a, this._commands = n, this._provider = t, this._apiDeprecation = s, this._extension = r, this._cache = new Cache2("CompletionItem"), this._disposables = new Map();
    }
    static supportsResolving(a) {
      return typeof a.resolveCompletionItem == "function";
    }
    async provideCompletionItems(a, n, t, s) {
      const r = this._documents.getDocument(a),
        o = Position3.to(n),
        i = r.getWordRangeAtPosition(o) || new Range2(o, o),
        l = i.with({
          end: o
        }),
        m = new StopWatch(),
        d = await this._provider.provideCompletionItems(r, o, s, CompletionContext.to(t));
      if (!d || s.isCancellationRequested) return;
      const c = Array.isArray(d) ? new CompletionList(d) : d,
        u = Os.supportsResolving(this._provider) ? this._cache.add(c.items) : this._cache.add([]),
        _ = new DisposableStore();
      this._disposables.set(u, _);
      const T = [],
        v = {
          x: u,
          [ISuggestResultDtoField.completions]: T,
          [ISuggestResultDtoField.defaultRanges]: {
            replace: Range3.from(i),
            insert: Range3.from(l)
          },
          [ISuggestResultDtoField.isIncomplete]: c.isIncomplete || void 0,
          [ISuggestResultDtoField.duration]: m.elapsed()
        };
      for (let g = 0; g < c.items.length; g++) {
        const h = c.items[g],
          S = this._convertCompletionItem(h, [u, g], l, i);
        T.push(S);
      }
      return v;
    }
    async resolveCompletionItem(a, n) {
      if (typeof this._provider.resolveCompletionItem != "function") return;
      const t = this._cache.get(...a);
      if (!t) return;
      const s = this._convertCompletionItem(t, a),
        r = await this._provider.resolveCompletionItem(t, n);
      if (!r) return;
      const o = this._convertCompletionItem(r, a);
      return (s[ISuggestDataDtoField.insertText] !== o[ISuggestDataDtoField.insertText] || s[ISuggestDataDtoField.insertTextRules] !== o[ISuggestDataDtoField.insertTextRules]) && this._apiDeprecation.report("CompletionItem.insertText", this._extension, "extension MAY NOT change 'insertText' of a CompletionItem during resolve"), (s[ISuggestDataDtoField.commandIdent] !== o[ISuggestDataDtoField.commandIdent] || s[ISuggestDataDtoField.commandId] !== o[ISuggestDataDtoField.commandId] || !equals2(s[ISuggestDataDtoField.commandArguments], o[ISuggestDataDtoField.commandArguments])) && this._apiDeprecation.report("CompletionItem.command", this._extension, "extension MAY NOT change 'command' of a CompletionItem during resolve"), {
        ...s,
        [ISuggestDataDtoField.documentation]: o[ISuggestDataDtoField.documentation],
        [ISuggestDataDtoField.detail]: o[ISuggestDataDtoField.detail],
        [ISuggestDataDtoField.additionalTextEdits]: o[ISuggestDataDtoField.additionalTextEdits],
        [ISuggestDataDtoField.insertText]: o[ISuggestDataDtoField.insertText],
        [ISuggestDataDtoField.insertTextRules]: o[ISuggestDataDtoField.insertTextRules],
        [ISuggestDataDtoField.commandIdent]: o[ISuggestDataDtoField.commandIdent],
        [ISuggestDataDtoField.commandId]: o[ISuggestDataDtoField.commandId],
        [ISuggestDataDtoField.commandArguments]: o[ISuggestDataDtoField.commandArguments]
      };
    }
    releaseCompletionItems(a) {
      this._disposables.get(a)?.dispose(), this._disposables.delete(a), this._cache.delete(a);
    }
    _convertCompletionItem(a, n, t, s) {
      const r = this._disposables.get(n[0]);
      if (!r) throw Error("DisposableStore is missing...");
      const o = this._commands.toInternal(a.command, r),
        i = {
          x: n,
          [ISuggestDataDtoField.label]: a.label,
          [ISuggestDataDtoField.kind]: a.kind !== void 0 ? CompletionItemKind3.from(a.kind) : void 0,
          [ISuggestDataDtoField.kindModifier]: a.tags && a.tags.map(CompletionItemTag3.from),
          [ISuggestDataDtoField.detail]: a.detail,
          [ISuggestDataDtoField.documentation]: typeof a.documentation > "u" ? void 0 : MarkdownString3.fromStrict(a.documentation),
          [ISuggestDataDtoField.sortText]: a.sortText !== a.label ? a.sortText : void 0,
          [ISuggestDataDtoField.filterText]: a.filterText !== a.label ? a.filterText : void 0,
          [ISuggestDataDtoField.preselect]: a.preselect || void 0,
          [ISuggestDataDtoField.insertTextRules]: a.keepWhitespace ? CompletionItemInsertTextRule.KeepWhitespace : CompletionItemInsertTextRule.None,
          [ISuggestDataDtoField.commitCharacters]: a.commitCharacters?.join(""),
          [ISuggestDataDtoField.additionalTextEdits]: a.additionalTextEdits && a.additionalTextEdits.map(TextEdit2.from),
          [ISuggestDataDtoField.commandIdent]: o?.$ident,
          [ISuggestDataDtoField.commandId]: o?.id,
          [ISuggestDataDtoField.commandArguments]: o?.$ident ? void 0 : o?.arguments
        };
      a.textEdit ? (this._apiDeprecation.report("CompletionItem.textEdit", this._extension, "Use 'CompletionItem.insertText' and 'CompletionItem.range' instead."), i[ISuggestDataDtoField.insertText] = a.textEdit.newText) : typeof a.insertText == "string" ? i[ISuggestDataDtoField.insertText] = a.insertText : a.insertText instanceof SnippetString && (i[ISuggestDataDtoField.insertText] = a.insertText.value, i[ISuggestDataDtoField.insertTextRules] |= CompletionItemInsertTextRule.InsertAsSnippet);
      let l;
      return a.textEdit ? l = a.textEdit.range : a.range && (l = a.range), Range2.isRange(l) ? i[ISuggestDataDtoField.range] = Range3.from(l) : l && (!t?.isEqual(l.inserting) || !s?.isEqual(l.replacing)) && (i[ISuggestDataDtoField.range] = {
        insert: Range3.from(l.inserting),
        replace: Range3.from(l.replacing)
      }), i;
    }
  },
  InlineCompletionAdapter = class {
    constructor(e, a, n, t) {
      this._extension = e, this._documents = a, this._provider = n, this._commands = t, this._references = new ReferenceMap(), this.languageTriggerKindToVSCodeTriggerKind = {
        [InlineCompletionTriggerKind.Automatic]: InlineCompletionTriggerKind2.Automatic,
        [InlineCompletionTriggerKind.Explicit]: InlineCompletionTriggerKind2.Invoke
      }, this._isAdditionsProposedApiEnabled = isProposedApiEnabled(this._extension, "inlineCompletionsAdditions");
    }
    get supportsHandleEvents() {
      return isProposedApiEnabled(this._extension, "inlineCompletionsAdditions") && (typeof this._provider.handleDidShowCompletionItem == "function" || typeof this._provider.handleDidPartiallyAcceptCompletionItem == "function" || typeof this._provider.handleDidRejectCompletionItem == "function");
    }
    async provideInlineCompletions(e, a, n, t) {
      const s = this._documents.getDocument(e),
        r = Position3.to(a),
        o = await this._provider.provideInlineCompletionItems(s, r, {
          selectedCompletionInfo: n.selectedSuggestionInfo ? {
            range: Range3.to(n.selectedSuggestionInfo.range),
            text: n.selectedSuggestionInfo.text
          } : void 0,
          triggerKind: this.languageTriggerKindToVSCodeTriggerKind[n.triggerKind],
          requestUuid: n.requestUuid
        }, t);
      if (!o || t.isCancellationRequested) return;
      const i = Array.isArray(o) ? o : o.items,
        l = this._isAdditionsProposedApiEnabled ? Array.isArray(o) ? [] : o.commands || [] : [],
        m = this._isAdditionsProposedApiEnabled && !Array.isArray(o) ? o.enableForwardStability : void 0;
      let d;
      return {
        pid: this._references.createReferenceId({
          dispose() {
            d?.dispose();
          },
          items: i
        }),
        items: i.map((u, _) => {
          let T;
          u.command && (d || (d = new DisposableStore()), T = this._commands.toInternal(u.command, d));
          let v;
          u.action && (d || (d = new DisposableStore()), v = this._commands.toInternal(u.action, d));
          const g = u.insertText;
          return {
            insertText: typeof g == "string" ? g : {
              snippet: g.value
            },
            filterText: u.filterText,
            range: u.range ? Range3.from(u.range) : void 0,
            showRange: this._isAdditionsProposedApiEnabled && u.showRange ? Range3.from(u.showRange) : void 0,
            command: T,
            action: v,
            idx: _,
            completeBracketPairs: this._isAdditionsProposedApiEnabled ? u.completeBracketPairs : !1,
            isInlineEdit: this._isAdditionsProposedApiEnabled ? u.isInlineEdit : !1,
            showInlineEditMenu: this._isAdditionsProposedApiEnabled ? u.showInlineEditMenu : !1,
            warning: u.warning && this._isAdditionsProposedApiEnabled ? {
              message: MarkdownString3.from(u.warning.message),
              icon: u.warning.icon ? IconPath.fromThemeIcon(u.warning.icon) : void 0
            } : void 0
          };
        }),
        commands: l.map(u => (d || (d = new DisposableStore()), this._commands.toInternal(u, d))),
        suppressSuggestions: !1,
        enableForwardStability: m
      };
    }
    async provideInlineEditsForRange(e, a, n, t) {
      if (!this._provider.provideInlineEditsForRange) return;
      checkProposedApiEnabled(this._extension, "inlineCompletionsAdditions");
      const s = this._documents.getDocument(e),
        r = Range3.to(a),
        o = await this._provider.provideInlineEditsForRange(s, r, {
          selectedCompletionInfo: n.selectedSuggestionInfo ? {
            range: Range3.to(n.selectedSuggestionInfo.range),
            text: n.selectedSuggestionInfo.text
          } : void 0,
          triggerKind: this.languageTriggerKindToVSCodeTriggerKind[n.triggerKind],
          userPrompt: n.userPrompt,
          requestUuid: n.requestUuid
        }, t);
      if (!o || t.isCancellationRequested) return;
      const i = Array.isArray(o) ? o : o.items,
        l = this._isAdditionsProposedApiEnabled ? Array.isArray(o) ? [] : o.commands || [] : [],
        m = this._isAdditionsProposedApiEnabled && !Array.isArray(o) ? o.enableForwardStability : void 0;
      let d;
      return {
        pid: this._references.createReferenceId({
          dispose() {
            d?.dispose();
          },
          items: i
        }),
        items: i.map((u, _) => {
          let T;
          u.command && (d || (d = new DisposableStore()), T = this._commands.toInternal(u.command, d));
          let v;
          u.action && (d || (d = new DisposableStore()), v = this._commands.toInternal(u.action, d));
          const g = u.insertText;
          return {
            insertText: typeof g == "string" ? g : {
              snippet: g.value
            },
            filterText: u.filterText,
            range: u.range ? Range3.from(u.range) : void 0,
            command: T,
            action: v,
            idx: _,
            completeBracketPairs: this._isAdditionsProposedApiEnabled ? u.completeBracketPairs : !1
          };
        }),
        commands: l.map(u => (d || (d = new DisposableStore()), this._commands.toInternal(u, d))),
        suppressSuggestions: !1,
        enableForwardStability: m
      };
    }
    disposeCompletions(e) {
      this._references.disposeReferenceId(e)?.dispose();
    }
    handleDidShowCompletionItem(e, a, n) {
      const t = this._references.get(e)?.items[a];
      t && this._provider.handleDidShowCompletionItem && this._isAdditionsProposedApiEnabled && this._provider.handleDidShowCompletionItem(t, n);
    }
    handlePartialAccept(e, a, n, t) {
      const s = this._references.get(e)?.items[a];
      s && this._provider.handleDidPartiallyAcceptCompletionItem && this._isAdditionsProposedApiEnabled && (this._provider.handleDidPartiallyAcceptCompletionItem(s, n), this._provider.handleDidPartiallyAcceptCompletionItem(s, PartialAcceptInfo.to(t)));
    }
    handleRejection(e, a) {
      const n = this._references.get(e)?.items[a];
      n && this._provider.handleDidRejectCompletionItem && this._isAdditionsProposedApiEnabled && this._provider.handleDidRejectCompletionItem(n);
    }
  },
  InlineEditAdapter = class {
    constructor(e, a, n, t) {
      this._documents = a, this._provider = n, this._commands = t, this._references = new ReferenceMap(), this.languageTriggerKindToVSCodeTriggerKind = {
        [InlineEditTriggerKind.Automatic]: InlineEditTriggerKind2.Automatic,
        [InlineEditTriggerKind.Invoke]: InlineEditTriggerKind2.Invoke
      };
    }
    async provideInlineEdits(e, a, n) {
      const t = this._documents.getDocument(e),
        s = await this._provider.provideInlineEdit(t, {
          triggerKind: this.languageTriggerKindToVSCodeTriggerKind[a.triggerKind],
          requestUuid: a.requestUuid
        }, n);
      if (!s || n.isCancellationRequested) return;
      let r;
      const o = this._references.createReferenceId({
        dispose() {
          r?.dispose();
        },
        item: s
      });
      let i;
      s.accepted && (r || (r = new DisposableStore()), i = this._commands.toInternal(s.accepted, r));
      let l;
      s.rejected && (r || (r = new DisposableStore()), l = this._commands.toInternal(s.rejected, r));
      let m;
      s.shown && (r || (r = new DisposableStore()), m = this._commands.toInternal(s.shown, r));
      let d;
      return s.action && (r || (r = new DisposableStore()), d = this._commands.toInternal(s.action, r)), r || (r = new DisposableStore()), {
        pid: o,
        text: s.text,
        range: Range3.from(s.range),
        showRange: Range3.from(s.showRange),
        accepted: i,
        rejected: l,
        shown: m,
        action: d,
        commands: s.commands?.map(u => this._commands.toInternal(u, r))
      };
    }
    disposeEdit(e) {
      this._references.disposeReferenceId(e)?.dispose();
    }
  },
  ReferenceMap = class {
    constructor() {
      this._references = new Map(), this._idPool = 1;
    }
    createReferenceId(e) {
      const a = this._idPool++;
      return this._references.set(a, e), a;
    }
    disposeReferenceId(e) {
      const a = this._references.get(e);
      return this._references.delete(e), a;
    }
    get(e) {
      return this._references.get(e);
    }
  },
  SignatureHelpAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a, this._cache = new Cache2("SignatureHelp");
    }
    async provideSignatureHelp(e, a, n, t) {
      const s = this._documents.getDocument(e),
        r = Position3.to(a),
        o = this.reviveContext(n),
        i = await this._provider.provideSignatureHelp(s, r, t, o);
      if (i && !t.isCancellationRequested) {
        const l = this._cache.add([i]);
        return {
          ...SignatureHelp2.from(i),
          id: l
        };
      }
    }
    reviveContext(e) {
      let a;
      if (e.activeSignatureHelp) {
        const n = SignatureHelp2.to(e.activeSignatureHelp),
          t = this._cache.get(e.activeSignatureHelp.id, 0);
        t ? (a = t, a.activeSignature = n.activeSignature, a.activeParameter = n.activeParameter) : a = n;
      }
      return {
        ...e,
        activeSignatureHelp: a
      };
    }
    releaseSignatureHelp(e) {
      this._cache.delete(e);
    }
  },
  InlayHintsAdapter = class {
    constructor(e, a, n, t, s) {
      this._documents = e, this._commands = a, this._provider = n, this._logService = t, this._extension = s, this._cache = new Cache2("InlayHints"), this._disposables = new Map();
    }
    async provideInlayHints(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Range3.to(a),
        r = await this._provider.provideInlayHints(t, s, n);
      if (!Array.isArray(r) || r.length === 0) {
        this._logService.trace(`[InlayHints] NO inlay hints from '${this._extension.identifier.value}' for range ${JSON.stringify(a)}`);
        return;
      }
      if (n.isCancellationRequested) return;
      const o = this._cache.add(r);
      this._disposables.set(o, new DisposableStore());
      const i = {
        hints: [],
        cacheId: o
      };
      for (let l = 0; l < r.length; l++) this._isValidInlayHint(r[l], s) && i.hints.push(this._convertInlayHint(r[l], [o, l]));
      return this._logService.trace(`[InlayHints] ${i.hints.length} inlay hints from '${this._extension.identifier.value}' for range ${JSON.stringify(a)}`), i;
    }
    async resolveInlayHint(e, a) {
      if (typeof this._provider.resolveInlayHint != "function") return;
      const n = this._cache.get(...e);
      if (!n) return;
      const t = await this._provider.resolveInlayHint(n, a);
      if (t && this._isValidInlayHint(t)) return this._convertInlayHint(t, e);
    }
    releaseHints(e) {
      this._disposables.get(e)?.dispose(), this._disposables.delete(e), this._cache.delete(e);
    }
    _isValidInlayHint(e, a) {
      return e.label.length === 0 || Array.isArray(e.label) && e.label.every(n => n.value.length === 0) ? (console.log("INVALID inlay hint, empty label", e), !1) : !(a && !a.contains(e.position));
    }
    _convertInlayHint(e, a) {
      const n = this._disposables.get(a[0]);
      if (!n) throw Error("DisposableStore is missing...");
      const t = {
        label: "",
        cacheId: a,
        tooltip: MarkdownString3.fromStrict(e.tooltip),
        position: Position3.from(e.position),
        textEdits: e.textEdits && e.textEdits.map(TextEdit2.from),
        kind: e.kind && InlayHintKind2.from(e.kind),
        paddingLeft: e.paddingLeft,
        paddingRight: e.paddingRight
      };
      if (typeof e.label == "string") t.label = e.label;else {
        const s = [];
        t.label = s;
        for (const r of e.label) {
          if (!r.value) {
            console.warn("INVALID inlay hint, empty label part", this._extension.identifier.value);
            continue;
          }
          const o = {
            label: r.value,
            tooltip: MarkdownString3.fromStrict(r.tooltip)
          };
          Location.isLocation(r.location) && (o.location = location.from(r.location)), r.command && (o.command = this._commands.toInternal(r.command, n)), s.push(o);
        }
      }
      return t;
    }
  },
  LinkProviderAdapter = class Vn {
    constructor(a, n) {
      this._documents = a, this._provider = n, this._cache = new Cache2("DocumentLink");
    }
    async provideLinks(a, n) {
      const t = this._documents.getDocument(a),
        s = await this._provider.provideDocumentLinks(t, n);
      if (!(!Array.isArray(s) || s.length === 0) && !n.isCancellationRequested) {
        if (typeof this._provider.resolveDocumentLink != "function") return {
          links: s.filter(Vn._validateLink).map(DocumentLink2.from)
        };
        {
          const r = this._cache.add(s),
            o = {
              links: [],
              cacheId: r
            };
          for (let i = 0; i < s.length; i++) {
            if (!Vn._validateLink(s[i])) continue;
            const l = DocumentLink2.from(s[i]);
            l.cacheId = [r, i], o.links.push(l);
          }
          return o;
        }
      }
    }
    static _validateLink(a) {
      return a.target && a.target.path.length > 5e4 ? (console.warn("DROPPING link because it is too long"), !1) : !0;
    }
    async resolveLink(a, n) {
      if (typeof this._provider.resolveDocumentLink != "function") return;
      const t = this._cache.get(...a);
      if (!t) return;
      const s = await this._provider.resolveDocumentLink(t, n);
      if (!(!s || !Vn._validateLink(s))) return DocumentLink2.from(s);
    }
    releaseLinks(a) {
      this._cache.delete(a);
    }
  },
  ColorProviderAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideColors(e, a) {
      const n = this._documents.getDocument(e),
        t = await this._provider.provideDocumentColors(n, a);
      return Array.isArray(t) ? t.map(r => ({
        color: Color2.from(r.color),
        range: Range3.from(r.range)
      })) : [];
    }
    async provideColorPresentations(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Range3.to(a.range),
        r = Color2.to(a.color),
        o = await this._provider.provideColorPresentations(r, {
          document: t,
          range: s
        }, n);
      if (Array.isArray(o)) return o.map(ColorPresentation2.from);
    }
  },
  FoldingProviderAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideFoldingRanges(e, a, n) {
      const t = this._documents.getDocument(e),
        s = await this._provider.provideFoldingRanges(t, a, n);
      if (Array.isArray(s)) return s.map(FoldingRange2.from);
    }
  },
  SelectionRangeAdapter = class {
    constructor(e, a, n) {
      this._documents = e, this._provider = a, this._logService = n;
    }
    async provideSelectionRanges(e, a, n) {
      const t = this._documents.getDocument(e),
        s = a.map(Position3.to),
        r = await this._provider.provideSelectionRanges(t, s, n);
      if (!isNonEmptyArray(r)) return [];
      if (r.length !== s.length) return this._logService.warn("BAD selection ranges, provider must return ranges for each position"), [];
      const o = [];
      for (let i = 0; i < s.length; i++) {
        const l = [];
        o.push(l);
        let m = s[i],
          d = r[i];
        for (;;) {
          if (!d.range.contains(m)) throw new Error("INVALID selection range, must contain the previous range");
          if (l.push(SelectionRange2.from(d)), !d.parent) break;
          m = d.range, d = d.parent;
        }
      }
      return o;
    }
  },
  CallHierarchyAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a, this._idPool = new IdGenerator(""), this._cache = new Map();
    }
    async prepareSession(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.prepareCallHierarchy(t, s, n);
      if (!r || n.isCancellationRequested) return;
      const o = this._idPool.nextId();
      return this._cache.set(o, new Map()), Array.isArray(r) ? r.map(i => this._cacheAndConvertItem(o, i)) : [this._cacheAndConvertItem(o, r)];
    }
    async provideCallsTo(e, a, n) {
      const t = this._itemFromCache(e, a);
      if (!t) throw new Error("missing call hierarchy item");
      const s = await this._provider.provideCallHierarchyIncomingCalls(t, n);
      if (s) return s.map(r => ({
        from: this._cacheAndConvertItem(e, r.from),
        fromRanges: r.fromRanges.map(o => Range3.from(o))
      }));
    }
    async provideCallsFrom(e, a, n) {
      const t = this._itemFromCache(e, a);
      if (!t) throw new Error("missing call hierarchy item");
      const s = await this._provider.provideCallHierarchyOutgoingCalls(t, n);
      if (s) return s.map(r => ({
        to: this._cacheAndConvertItem(e, r.to),
        fromRanges: r.fromRanges.map(o => Range3.from(o))
      }));
    }
    releaseSession(e) {
      this._cache.delete(e);
    }
    _cacheAndConvertItem(e, a) {
      const n = this._cache.get(e),
        t = CallHierarchyItem2.from(a, e, n.size.toString(36));
      return n.set(t._itemId, a), t;
    }
    _itemFromCache(e, a) {
      return this._cache.get(e)?.get(a);
    }
  },
  TypeHierarchyAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a, this._idPool = new IdGenerator(""), this._cache = new Map();
    }
    async prepareSession(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.prepareTypeHierarchy(t, s, n);
      if (!r || n.isCancellationRequested) return;
      const o = this._idPool.nextId();
      return this._cache.set(o, new Map()), Array.isArray(r) ? r.map(i => this._cacheAndConvertItem(o, i)) : [this._cacheAndConvertItem(o, r)];
    }
    async provideSupertypes(e, a, n) {
      const t = this._itemFromCache(e, a);
      if (!t) throw new Error("missing type hierarchy item");
      const s = await this._provider.provideTypeHierarchySupertypes(t, n);
      if (s) return s.map(r => this._cacheAndConvertItem(e, r));
    }
    async provideSubtypes(e, a, n) {
      const t = this._itemFromCache(e, a);
      if (!t) throw new Error("missing type hierarchy item");
      const s = await this._provider.provideTypeHierarchySubtypes(t, n);
      if (s) return s.map(r => this._cacheAndConvertItem(e, r));
    }
    releaseSession(e) {
      this._cache.delete(e);
    }
    _cacheAndConvertItem(e, a) {
      const n = this._cache.get(e),
        t = TypeHierarchyItem2.from(a, e, n.size.toString(36));
      return n.set(t._itemId, a), t;
    }
    _itemFromCache(e, a) {
      return this._cache.get(e)?.get(a);
    }
  },
  DocumentDropEditAdapter = class {
    constructor(e, a, n, t, s) {
      this._proxy = e, this._documents = a, this._provider = n, this._handle = t, this._extension = s, this._cache = new Cache2("DocumentDropEdit");
    }
    async provideDocumentOnDropEdits(e, a, n, t, s) {
      const r = this._documents.getDocument(a),
        o = Position3.to(n),
        i = DataTransfer2.toDataTransfer(t, async c => (await this._proxy.$resolveDocumentOnDropFileData(this._handle, e, c)).buffer),
        l = await this._provider.provideDocumentDropEdits(r, o, i, s);
      if (!l) return;
      const m = asArray(l);
      if (m.length === 0) return;
      const d = this._cache.add(m);
      return m.map((c, u) => ({
        _cacheId: [d, u],
        title: c.title ?? localize(2920, null, this._extension.displayName || this._extension.name),
        kind: c.kind?.value,
        yieldTo: c.yieldTo?.map(_ => _.value),
        insertText: typeof c.insertText == "string" ? c.insertText : {
          snippet: c.insertText.value
        },
        additionalEdit: c.additionalEdit ? WorkspaceEdit2.from(c.additionalEdit, void 0) : void 0
      }));
    }
    async resolveDropEdit(e, a) {
      const [n, t] = e,
        s = this._cache.get(n, t);
      if (!s || !this._provider.resolveDocumentDropEdit) return {};
      const r = (await this._provider.resolveDocumentDropEdit(s, a)) ?? s;
      return {
        additionalEdit: r.additionalEdit ? WorkspaceEdit2.from(r.additionalEdit, void 0) : void 0
      };
    }
    releaseDropEdits(e) {
      this._cache.delete(e);
    }
  },
  AdapterData = class {
    constructor(e, a) {
      this.adapter = e, this.extension = a;
    }
  }