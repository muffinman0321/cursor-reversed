NG = Tde,
  MG = class {
    constructor(e, n) {
      this.resultId = e, this.tokens = n;
    }
  },
  OG = class Rs {
    constructor(n, a) {
      this._documents = n, this._provider = a, this._nextResultId = 1, this._previousResults = new Map();
    }
    async provideDocumentSemanticTokens(n, a, r) {
      const s = this._documents.getDocument(n),
        o = a !== 0 ? this._previousResults.get(a) : null;
      let i = typeof o?.resultId == "string" && typeof this._provider.provideDocumentSemanticTokensEdits == "function" ? await this._provider.provideDocumentSemanticTokensEdits(s, o.resultId, r) : await this._provider.provideDocumentSemanticTokens(s, r);
      return o && this._previousResults.delete(a), i ? (i = Rs._fixProvidedSemanticTokens(i), this._send(Rs._convertToEdits(o, i), i)) : null;
    }
    async releaseDocumentSemanticColoring(n) {
      this._previousResults.delete(n);
    }
    static _fixProvidedSemanticTokens(n) {
      return Rs._isSemanticTokens(n) ? Rs._isCorrectSemanticTokens(n) ? n : new Rd(new Uint32Array(n.data), n.resultId) : Rs._isSemanticTokensEdits(n) ? Rs._isCorrectSemanticTokensEdits(n) ? n : new UE(n.edits.map(a => new t6(a.start, a.deleteCount, a.data ? new Uint32Array(a.data) : a.data)), n.resultId) : n;
    }
    static _isSemanticTokens(n) {
      return n && !!n.data;
    }
    static _isCorrectSemanticTokens(n) {
      return n.data instanceof Uint32Array;
    }
    static _isSemanticTokensEdits(n) {
      return n && Array.isArray(n.edits);
    }
    static _isCorrectSemanticTokensEdits(n) {
      for (const a of n.edits) if (!(a.data instanceof Uint32Array)) return !1;
      return !0;
    }
    static _convertToEdits(n, a) {
      if (!Rs._isSemanticTokens(a) || !n || !n.tokens) return a;
      const r = n.tokens,
        s = r.length,
        o = a.data,
        i = o.length;
      let l = 0;
      const m = Math.min(s, i);
      for (; l < m && r[l] === o[l];) l++;
      if (l === s && l === i) return new UE([], a.resultId);
      let d = 0;
      const u = m - l;
      for (; d < u && r[s - d - 1] === o[i - d - 1];) d++;
      return new UE([{
        start: l,
        deleteCount: s - l - d,
        data: o.subarray(l, i - d)
      }], a.resultId);
    }
    _send(n, a) {
      if (Rs._isSemanticTokens(n)) {
        const r = this._nextResultId++;
        return this._previousResults.set(r, new MG(n.resultId, n.data)), $9({
          id: r,
          type: "full",
          data: n.data
        });
      }
      if (Rs._isSemanticTokensEdits(n)) {
        const r = this._nextResultId++;
        return Rs._isSemanticTokens(a) ? this._previousResults.set(r, new MG(a.resultId, a.data)) : this._previousResults.set(r, new MG(n.resultId)), $9({
          id: r,
          type: "delta",
          deltas: (n.edits || []).map(s => ({
            start: s.start,
            deleteCount: s.deleteCount,
            data: s.data
          }))
        });
      }
      return null;
    }
  },
  gde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideDocumentRangeSemanticTokens(e, n, a) {
      const r = this._documents.getDocument(e),
        s = await this._provider.provideDocumentRangeSemanticTokens(r, se.to(n), a);
      return s ? this._send(s) : null;
    }
    _send(e) {
      return $9({
        id: 0,
        type: "full",
        data: e.data
      });
    }
  },
  Xg = class aTe {
    constructor(n, a, r, s, o) {
      this._documents = n, this._commands = a, this._provider = r, this._apiDeprecation = s, this._extension = o, this._cache = new hs("CompletionItem"), this._disposables = new Map();
    }
    static supportsResolving(n) {
      return typeof n.resolveCompletionItem == "function";
    }
    async provideCompletionItems(n, a, r, s) {
      const o = this._documents.getDocument(n),
        i = hn.to(a),
        l = o.getWordRangeAtPosition(i) || new Be(i, i),
        m = l.with({
          end: i
        }),
        d = new Rr(),
        u = await this._provider.provideCompletionItems(o, i, s, nP.to(r));
      if (!u || s.isCancellationRequested) return;
      const p = Array.isArray(u) ? new dd(u) : u,
        _ = aTe.supportsResolving(this._provider) ? this._cache.add(p.items) : this._cache.add([]),
        g = new ke();
      this._disposables.set(_, g);
      const v = [],
        R = {
          x: _,
          [Dp.completions]: v,
          [Dp.defaultRanges]: {
            replace: se.from(l),
            insert: se.from(m)
          },
          [Dp.isIncomplete]: p.isIncomplete || void 0,
          [Dp.duration]: d.elapsed()
        };
      for (let E = 0; E < p.items.length; E++) {
        const S = p.items[E],
          C = this._convertCompletionItem(S, [_, E], m, l);
        v.push(C);
      }
      return R;
    }
    async resolveCompletionItem(n, a) {
      if (typeof this._provider.resolveCompletionItem != "function") return;
      const r = this._cache.get(...n);
      if (!r) return;
      const s = this._convertCompletionItem(r, n),
        o = await this._provider.resolveCompletionItem(r, a);
      if (!o) return;
      const i = this._convertCompletionItem(o, n);
      return (s[je.insertText] !== i[je.insertText] || s[je.insertTextRules] !== i[je.insertTextRules]) && this._apiDeprecation.report("CompletionItem.insertText", this._extension, "extension MAY NOT change 'insertText' of a CompletionItem during resolve"), (s[je.commandIdent] !== i[je.commandIdent] || s[je.commandId] !== i[je.commandId] || !Kt(s[je.commandArguments], i[je.commandArguments])) && this._apiDeprecation.report("CompletionItem.command", this._extension, "extension MAY NOT change 'command' of a CompletionItem during resolve"), {
        ...s,
        [je.documentation]: i[je.documentation],
        [je.detail]: i[je.detail],
        [je.additionalTextEdits]: i[je.additionalTextEdits],
        [je.insertText]: i[je.insertText],
        [je.insertTextRules]: i[je.insertTextRules],
        [je.commandIdent]: i[je.commandIdent],
        [je.commandId]: i[je.commandId],
        [je.commandArguments]: i[je.commandArguments]
      };
    }
    releaseCompletionItems(n) {
      this._disposables.get(n)?.dispose(), this._disposables.delete(n), this._cache.delete(n);
    }
    _convertCompletionItem(n, a, r, s) {
      const o = this._disposables.get(a[0]);
      if (!o) throw Error("DisposableStore is missing...");
      const i = this._commands.toInternal(n.command, o),
        l = {
          x: a,
          [je.label]: n.label,
          [je.kind]: n.kind !== void 0 ? nR.from(n.kind) : void 0,
          [je.kindModifier]: n.tags && n.tags.map(eR.from),
          [je.detail]: n.detail,
          [je.documentation]: typeof n.documentation > "u" ? void 0 : fn.fromStrict(n.documentation),
          [je.sortText]: n.sortText !== n.label ? n.sortText : void 0,
          [je.filterText]: n.filterText !== n.label ? n.filterText : void 0,
          [je.preselect]: n.preselect || void 0,
          [je.insertTextRules]: n.keepWhitespace ? ad.KeepWhitespace : ad.None,
          [je.commitCharacters]: n.commitCharacters?.join(""),
          [je.additionalTextEdits]: n.additionalTextEdits && n.additionalTextEdits.map(ja.from),
          [je.commandIdent]: i?.$ident,
          [je.commandId]: i?.id,
          [je.commandArguments]: i?.$ident ? void 0 : i?.arguments
        };
      n.textEdit ? (this._apiDeprecation.report("CompletionItem.textEdit", this._extension, "Use 'CompletionItem.insertText' and 'CompletionItem.range' instead."), l[je.insertText] = n.textEdit.newText) : typeof n.insertText == "string" ? l[je.insertText] = n.insertText : n.insertText instanceof Ar && (l[je.insertText] = n.insertText.value, l[je.insertTextRules] |= ad.InsertAsSnippet);
      let m;
      return n.textEdit ? m = n.textEdit.range : n.range && (m = n.range), Be.isRange(m) ? l[je.range] = se.from(m) : m && (!r?.isEqual(m.inserting) || !s?.isEqual(m.replacing)) && (l[je.range] = {
        insert: se.from(m.inserting),
        replace: se.from(m.replacing)
      }), l;
    }
  },
  ic = class {
    constructor(e, n, a, r) {
      this._extension = e, this._documents = n, this._provider = a, this._commands = r, this._references = new kde(), this.languageTriggerKindToVSCodeTriggerKind = {
        [$M.Automatic]: CE.Automatic,
        [$M.Explicit]: CE.Invoke
      }, this._isAdditionsProposedApiEnabled = rt(this._extension, "inlineCompletionsAdditions");
    }
    get supportsHandleEvents() {
      return rt(this._extension, "inlineCompletionsAdditions") && (typeof this._provider.handleDidShowCompletionItem == "function" || typeof this._provider.handleDidPartiallyAcceptCompletionItem == "function" || typeof this._provider.handleDidRejectCompletionItem == "function");
    }
    async provideInlineCompletions(e, n, a, r) {
      const s = this._documents.getDocument(e),
        o = hn.to(n),
        i = await this._provider.provideInlineCompletionItems(s, o, {
          selectedCompletionInfo: a.selectedSuggestionInfo ? {
            range: se.to(a.selectedSuggestionInfo.range),
            text: a.selectedSuggestionInfo.text
          } : void 0,
          triggerKind: this.languageTriggerKindToVSCodeTriggerKind[a.triggerKind],
          requestUuid: a.requestUuid
        }, r);
      if (!i || r.isCancellationRequested) return;
      const l = Array.isArray(i) ? i : i.items,
        m = this._isAdditionsProposedApiEnabled ? Array.isArray(i) ? [] : i.commands || [] : [],
        d = this._isAdditionsProposedApiEnabled && !Array.isArray(i) ? i.enableForwardStability : void 0;
      let u;
      return {
        pid: this._references.createReferenceId({
          dispose() {
            u?.dispose();
          },
          items: l
        }),
        items: l.map((_, g) => {
          let v;
          _.command && (u || (u = new ke()), v = this._commands.toInternal(_.command, u));
          let R;
          _.action && (u || (u = new ke()), R = this._commands.toInternal(_.action, u));
          const E = _.insertText;
          return {
            insertText: typeof E == "string" ? E : {
              snippet: E.value
            },
            filterText: _.filterText,
            range: _.range ? se.from(_.range) : void 0,
            showRange: this._isAdditionsProposedApiEnabled && _.showRange ? se.from(_.showRange) : void 0,
            command: v,
            action: R,
            idx: g,
            completeBracketPairs: this._isAdditionsProposedApiEnabled ? _.completeBracketPairs : !1,
            isInlineEdit: this._isAdditionsProposedApiEnabled ? _.isInlineEdit : !1,
            showInlineEditMenu: this._isAdditionsProposedApiEnabled ? _.showInlineEditMenu : !1,
            warning: _.warning && this._isAdditionsProposedApiEnabled ? {
              message: fn.from(_.warning.message),
              icon: _.warning.icon ? fP.fromThemeIcon(_.warning.icon) : void 0
            } : void 0
          };
        }),
        commands: m.map(_ => (u || (u = new ke()), this._commands.toInternal(_, u))),
        suppressSuggestions: !1,
        enableForwardStability: d
      };
    }
    async provideInlineEditsForRange(e, n, a, r) {
      if (!this._provider.provideInlineEditsForRange) return;
      Q(this._extension, "inlineCompletionsAdditions");
      const s = this._documents.getDocument(e),
        o = se.to(n),
        i = await this._provider.provideInlineEditsForRange(s, o, {
          selectedCompletionInfo: a.selectedSuggestionInfo ? {
            range: se.to(a.selectedSuggestionInfo.range),
            text: a.selectedSuggestionInfo.text
          } : void 0,
          triggerKind: this.languageTriggerKindToVSCodeTriggerKind[a.triggerKind],
          userPrompt: a.userPrompt,
          requestUuid: a.requestUuid
        }, r);
      if (!i || r.isCancellationRequested) return;
      const l = Array.isArray(i) ? i : i.items,
        m = this._isAdditionsProposedApiEnabled ? Array.isArray(i) ? [] : i.commands || [] : [],
        d = this._isAdditionsProposedApiEnabled && !Array.isArray(i) ? i.enableForwardStability : void 0;
      let u;
      return {
        pid: this._references.createReferenceId({
          dispose() {
            u?.dispose();
          },
          items: l
        }),
        items: l.map((_, g) => {
          let v;
          _.command && (u || (u = new ke()), v = this._commands.toInternal(_.command, u));
          let R;
          _.action && (u || (u = new ke()), R = this._commands.toInternal(_.action, u));
          const E = _.insertText;
          return {
            insertText: typeof E == "string" ? E : {
              snippet: E.value
            },
            filterText: _.filterText,
            range: _.range ? se.from(_.range) : void 0,
            command: v,
            action: R,
            idx: g,
            completeBracketPairs: this._isAdditionsProposedApiEnabled ? _.completeBracketPairs : !1
          };
        }),
        commands: m.map(_ => (u || (u = new ke()), this._commands.toInternal(_, u))),
        suppressSuggestions: !1,
        enableForwardStability: d
      };
    }
    disposeCompletions(e) {
      this._references.disposeReferenceId(e)?.dispose();
    }
    handleDidShowCompletionItem(e, n, a) {
      const r = this._references.get(e)?.items[n];
      r && this._provider.handleDidShowCompletionItem && this._isAdditionsProposedApiEnabled && this._provider.handleDidShowCompletionItem(r, a);
    }
    handlePartialAccept(e, n, a, r) {
      const s = this._references.get(e)?.items[n];
      s && this._provider.handleDidPartiallyAcceptCompletionItem && this._isAdditionsProposedApiEnabled && (this._provider.handleDidPartiallyAcceptCompletionItem(s, a), this._provider.handleDidPartiallyAcceptCompletionItem(s, kP.to(r)));
    }
    handleRejection(e, n) {
      const a = this._references.get(e)?.items[n];
      a && this._provider.handleDidRejectCompletionItem && this._isAdditionsProposedApiEnabled && this._provider.handleDidRejectCompletionItem(a);
    }
  },
  PG = class {
    constructor(e, n, a, r) {
      this._documents = n, this._provider = a, this._commands = r, this._references = new kde(), this.languageTriggerKindToVSCodeTriggerKind = {
        [JM.Automatic]: $E.Automatic,
        [JM.Invoke]: $E.Invoke
      };
    }
    async provideInlineEdits(e, n, a) {
      const r = this._documents.getDocument(e),
        s = await this._provider.provideInlineEdit(r, {
          triggerKind: this.languageTriggerKindToVSCodeTriggerKind[n.triggerKind],
          requestUuid: n.requestUuid
        }, a);
      if (!s || a.isCancellationRequested) return;
      let o;
      const i = this._references.createReferenceId({
        dispose() {
          o?.dispose();
        },
        item: s
      });
      let l;
      s.accepted && (o || (o = new ke()), l = this._commands.toInternal(s.accepted, o));
      let m;
      s.rejected && (o || (o = new ke()), m = this._commands.toInternal(s.rejected, o));
      let d;
      s.shown && (o || (o = new ke()), d = this._commands.toInternal(s.shown, o));
      let u;
      return s.action && (o || (o = new ke()), u = this._commands.toInternal(s.action, o)), o || (o = new ke()), {
        pid: i,
        text: s.text,
        range: se.from(s.range),
        showRange: se.from(s.showRange),
        accepted: l,
        rejected: m,
        shown: d,
        action: u,
        commands: s.commands?.map(_ => this._commands.toInternal(_, o))
      };
    }
    disposeEdit(e) {
      this._references.disposeReferenceId(e)?.dispose();
    }
  },
  kde = class {
    constructor() {
      this._references = new Map(), this._idPool = 1;
    }
    createReferenceId(e) {
      const n = this._idPool++;
      return this._references.set(n, e), n;
    }
    disposeReferenceId(e) {
      const n = this._references.get(e);
      return this._references.delete(e), n;
    }
    get(e) {
      return this._references.get(e);
    }
  },
  bG = class {
    constructor(e, n) {
      this._documents = e, this._provider = n, this._cache = new hs("SignatureHelp");
    }
    async provideSignatureHelp(e, n, a, r) {
      const s = this._documents.getDocument(e),
        o = hn.to(n),
        i = this.reviveContext(a),
        l = await this._provider.provideSignatureHelp(s, o, r, i);
      if (l && !r.isCancellationRequested) {
        const m = this._cache.add([l]);
        return {
          ...B_.from(l),
          id: m
        };
      }
    }
    reviveContext(e) {
      let n;
      if (e.activeSignatureHelp) {
        const a = B_.to(e.activeSignatureHelp),
          r = this._cache.get(e.activeSignatureHelp.id, 0);
        r ? (n = r, n.activeSignature = a.activeSignature, n.activeParameter = a.activeParameter) : n = a;
      }
      return {
        ...e,
        activeSignatureHelp: n
      };
    }
    releaseSignatureHelp(e) {
      this._cache.delete(e);
    }
  },
  _I = class {
    constructor(e, n, a, r, s) {
      this._documents = e, this._commands = n, this._provider = a, this._logService = r, this._extension = s, this._cache = new hs("InlayHints"), this._disposables = new Map();
    }
    async provideInlayHints(e, n, a) {
      const r = this._documents.getDocument(e),
        s = se.to(n),
        o = await this._provider.provideInlayHints(r, s, a);
      if (!Array.isArray(o) || o.length === 0) {
        this._logService.trace(`[InlayHints] NO inlay hints from '${this._extension.identifier.value}' for range ${JSON.stringify(n)}`);
        return;
      }
      if (a.isCancellationRequested) return;
      const i = this._cache.add(o);
      this._disposables.set(i, new ke());
      const l = {
        hints: [],
        cacheId: i
      };
      for (let m = 0; m < o.length; m++) this._isValidInlayHint(o[m], s) && l.hints.push(this._convertInlayHint(o[m], [i, m]));
      return this._logService.trace(`[InlayHints] ${l.hints.length} inlay hints from '${this._extension.identifier.value}' for range ${JSON.stringify(n)}`), l;
    }
    async resolveInlayHint(e, n) {
      if (typeof this._provider.resolveInlayHint != "function") return;
      const a = this._cache.get(...e);
      if (!a) return;
      const r = await this._provider.resolveInlayHint(a, n);
      if (r && this._isValidInlayHint(r)) return this._convertInlayHint(r, e);
    }
    releaseHints(e) {
      this._disposables.get(e)?.dispose(), this._disposables.delete(e), this._cache.delete(e);
    }
    _isValidInlayHint(e, n) {
      return e.label.length === 0 || Array.isArray(e.label) && e.label.every(a => a.value.length === 0) ? (console.log("INVALID inlay hint, empty label", e), !1) : !(n && !n.contains(e.position));
    }
    _convertInlayHint(e, n) {
      const a = this._disposables.get(n[0]);
      if (!a) throw Error("DisposableStore is missing...");
      const r = {
        label: "",
        cacheId: n,
        tooltip: fn.fromStrict(e.tooltip),
        position: hn.from(e.position),
        textEdits: e.textEdits && e.textEdits.map(ja.from),
        kind: e.kind && rR.from(e.kind),
        paddingLeft: e.paddingLeft,
        paddingRight: e.paddingRight
      };
      if (typeof e.label == "string") r.label = e.label;else {
        const s = [];
        r.label = s;
        for (const o of e.label) {
          if (!o.value) {
            console.warn("INVALID inlay hint, empty label part", this._extension.identifier.value);
            continue;
          }
          const i = {
            label: o.value,
            tooltip: fn.fromStrict(o.tooltip)
          };
          jt.isLocation(o.location) && (i.location = Nt.from(o.location)), o.command && (i.command = this._commands.toInternal(o.command, a)), s.push(i);
        }
      }
      return r;
    }
  },
  TI = class aA {
    constructor(n, a) {
      this._documents = n, this._provider = a, this._cache = new hs("DocumentLink");
    }
    async provideLinks(n, a) {
      const r = this._documents.getDocument(n),
        s = await this._provider.provideDocumentLinks(r, a);
      if (!(!Array.isArray(s) || s.length === 0) && !a.isCancellationRequested) {
        if (typeof this._provider.resolveDocumentLink != "function") return {
          links: s.filter(aA._validateLink).map(Tm.from)
        };
        {
          const o = this._cache.add(s),
            i = {
              links: [],
              cacheId: o
            };
          for (let l = 0; l < s.length; l++) {
            if (!aA._validateLink(s[l])) continue;
            const m = Tm.from(s[l]);
            m.cacheId = [o, l], i.links.push(m);
          }
          return i;
        }
      }
    }
    static _validateLink(n) {
      return n.target && n.target.path.length > 5e4 ? (console.warn("DROPPING link because it is too long"), !1) : !0;
    }
    async resolveLink(n, a) {
      if (typeof this._provider.resolveDocumentLink != "function") return;
      const r = this._cache.get(...n);
      if (!r) return;
      const s = await this._provider.resolveDocumentLink(r, a);
      if (!(!s || !aA._validateLink(s))) return Tm.from(s);
    }
    releaseLinks(n) {
      this._cache.delete(n);
    }
  },
  DG = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideColors(e, n) {
      const a = this._documents.getDocument(e),
        r = await this._provider.provideDocumentColors(a, n);
      return Array.isArray(r) ? r.map(o => ({
        color: Od.from(o.color),
        range: se.from(o.range)
      })) : [];
    }
    async provideColorPresentations(e, n, a) {
      const r = this._documents.getDocument(e),
        s = se.to(n.range),
        o = Od.to(n.color),
        i = await this._provider.provideColorPresentations(o, {
          document: r,
          range: s
        }, a);
      if (Array.isArray(i)) return i.map(sR.from);
    }
  },
  vde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideFoldingRanges(e, n, a) {
      const r = this._documents.getDocument(e),
        s = await this._provider.provideFoldingRanges(r, n, a);
      if (Array.isArray(s)) return s.map(iR.from);
    }
  },
  hde = class {
    constructor(e, n, a) {
      this._documents = e, this._provider = n, this._logService = a;
    }
    async provideSelectionRanges(e, n, a) {
      const r = this._documents.getDocument(e),
        s = n.map(hn.to),
        o = await this._provider.provideSelectionRanges(r, s, a);
      if (!Ep(o)) return [];
      if (o.length !== s.length) return this._logService.warn("BAD selection ranges, provider must return ranges for each position"), [];
      const i = [];
      for (let l = 0; l < s.length; l++) {
        const m = [];
        i.push(m);
        let d = s[l],
          u = o[l];
        for (;;) {
          if (!u.range.contains(d)) throw new Error("INVALID selection range, must contain the previous range");
          if (m.push(sP.from(u)), !u.parent) break;
          d = u.range, u = u.parent;
        }
      }
      return i;
    }
  },
  Jg = class {
    constructor(e, n) {
      this._documents = e, this._provider = n, this._idPool = new i1(""), this._cache = new Map();
    }
    async prepareSession(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.prepareCallHierarchy(r, s, a);
      if (!o || a.isCancellationRequested) return;
      const i = this._idPool.nextId();
      return this._cache.set(i, new Map()), Array.isArray(o) ? o.map(l => this._cacheAndConvertItem(i, l)) : [this._cacheAndConvertItem(i, o)];
    }
    async provideCallsTo(e, n, a) {
      const r = this._itemFromCache(e, n);
      if (!r) throw new Error("missing call hierarchy item");
      const s = await this._provider.provideCallHierarchyIncomingCalls(r, a);
      if (s) return s.map(o => ({
        from: this._cacheAndConvertItem(e, o.from),
        fromRanges: o.fromRanges.map(i => se.from(i))
      }));
    }
    async provideCallsFrom(e, n, a) {
      const r = this._itemFromCache(e, n);
      if (!r) throw new Error("missing call hierarchy item");
      const s = await this._provider.provideCallHierarchyOutgoingCalls(r, a);
      if (s) return s.map(o => ({
        to: this._cacheAndConvertItem(e, o.to),
        fromRanges: o.fromRanges.map(i => se.from(i))
      }));
    }
    releaseSession(e) {
      this._cache.delete(e);
    }
    _cacheAndConvertItem(e, n) {
      const a = this._cache.get(e),
        r = _m.from(n, e, a.size.toString(36));
      return a.set(r._itemId, n), r;
    }
    _itemFromCache(e, n) {
      return this._cache.get(e)?.get(n);
    }
  },
  Qg = class {
    constructor(e, n) {
      this._documents = e, this._provider = n, this._idPool = new i1(""), this._cache = new Map();
    }
    async prepareSession(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.prepareTypeHierarchy(r, s, a);
      if (!o || a.isCancellationRequested) return;
      const i = this._idPool.nextId();
      return this._cache.set(i, new Map()), Array.isArray(o) ? o.map(l => this._cacheAndConvertItem(i, l)) : [this._cacheAndConvertItem(i, o)];
    }
    async provideSupertypes(e, n, a) {
      const r = this._itemFromCache(e, n);
      if (!r) throw new Error("missing type hierarchy item");
      const s = await this._provider.provideTypeHierarchySupertypes(r, a);
      if (s) return s.map(o => this._cacheAndConvertItem(e, o));
    }
    async provideSubtypes(e, n, a) {
      const r = this._itemFromCache(e, n);
      if (!r) throw new Error("missing type hierarchy item");
      const s = await this._provider.provideTypeHierarchySubtypes(r, a);
      if (s) return s.map(o => this._cacheAndConvertItem(e, o));
    }
    releaseSession(e) {
      this._cache.delete(e);
    }
    _cacheAndConvertItem(e, n) {
      const a = this._cache.get(e),
        r = gm.from(n, e, a.size.toString(36));
      return a.set(r._itemId, n), r;
    }
    _itemFromCache(e, n) {
      return this._cache.get(e)?.get(n);
    }
  },
  gI = class {
    constructor(e, n, a, r, s) {
      this._proxy = e, this._documents = n, this._provider = a, this._handle = r, this._extension = s, this._cache = new hs("DocumentDropEdit");
    }
    async provideDocumentOnDropEdits(e, n, a, r, s) {
      const o = this._documents.getDocument(n),
        i = hn.to(a),
        l = xd.toDataTransfer(r, async p => (await this._proxy.$resolveDocumentOnDropFileData(this._handle, e, p)).buffer),
        m = await this._provider.provideDocumentDropEdits(o, i, l, s);
      if (!m) return;
      const d = As(m);
      if (d.length === 0) return;
      const u = this._cache.add(d);
      return d.map((p, _) => ({
        _cacheId: [u, _],
        title: p.title ?? h(2920, null, this._extension.displayName || this._extension.name),
        kind: p.kind?.value,
        yieldTo: p.yieldTo?.map(g => g.value),
        insertText: typeof p.insertText == "string" ? p.insertText : {
          snippet: p.insertText.value
        },
        additionalEdit: p.additionalEdit ? Xt.from(p.additionalEdit, void 0) : void 0
      }));
    }
    async resolveDropEdit(e, n) {
      const [a, r] = e,
        s = this._cache.get(a, r);
      if (!s || !this._provider.resolveDocumentDropEdit) return {};
      const o = (await this._provider.resolveDocumentDropEdit(s, n)) ?? s;
      return {
        additionalEdit: o.additionalEdit ? Xt.from(o.additionalEdit, void 0) : void 0
      };
    }
    releaseDropEdits(e) {
      this._cache.delete(e);
    }
  },
  Zg = class {
    constructor(e, n) {
      this.adapter = e, this.extension = n;
    }
  }