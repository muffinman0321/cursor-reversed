var CodeActionAdapter = _CodeActionAdapter,
  DocumentPasteEditProvider = class {
    constructor(e, a, n, t, s) {
      this._proxy = e, this._documents = a, this._provider = n, this._handle = t, this._extension = s, this._editsCache = new Cache2("DocumentPasteEdit.edits");
    }
    async prepareDocumentPaste(e, a, n, t) {
      if (!this._provider.prepareDocumentPaste) return;
      this._cachedPrepare = void 0;
      const s = this._documents.getDocument(e),
        r = a.map(d => Range3.to(d)),
        o = DataTransfer2.toDataTransfer(n, () => {
          throw new NotImplementedError();
        });
      if (await this._provider.prepareDocumentPaste(s, r, o, t), t.isCancellationRequested) return;
      const i = Array.from(o).filter(([, d]) => !(d instanceof InternalDataTransferItem)),
        l = new Map(),
        m = await Promise.all(Array.from(i, async ([d, c]) => {
          const u = generateUuid();
          return l.set(u, c), [d, await DataTransferItem2.from(d, c, u)];
        }));
      return this._cachedPrepare = l, {
        items: m
      };
    }
    async providePasteEdits(e, a, n, t, s, r) {
      if (!this._provider.provideDocumentPasteEdits) return [];
      const o = this._documents.getDocument(a),
        i = n.map(u => Range3.to(u)),
        l = t.items.map(([u, _]) => {
          const T = this._cachedPrepare?.get(_.id);
          return T ? [u, T] : [u, DataTransferItem2.to(u, _, async v => (await this._proxy.$resolvePasteFileData(this._handle, e, v)).buffer)];
        }),
        m = new DataTransfer(l),
        d = await this._provider.provideDocumentPasteEdits(o, i, m, {
          only: s.only ? new DocumentDropOrPasteEditKind(s.only) : void 0,
          triggerKind: s.triggerKind
        }, r);
      if (!d?.length || r.isCancellationRequested) return [];
      const c = this._editsCache.add(d);
      return d.map((u, _) => ({
        _cacheId: [c, _],
        title: u.title ?? localize(2919, null, this._extension.displayName || this._extension.name),
        kind: u.kind,
        yieldTo: u.yieldTo?.map(T => T.value),
        insertText: typeof u.insertText == "string" ? u.insertText : {
          snippet: u.insertText.value
        },
        additionalEdit: u.additionalEdit ? WorkspaceEdit2.from(u.additionalEdit, void 0) : void 0
      }));
    }
    async resolvePasteEdit(e, a) {
      const [n, t] = e,
        s = this._editsCache.get(n, t);
      if (!s || !this._provider.resolveDocumentPasteEdit) return {};
      const r = (await this._provider.resolveDocumentPasteEdit(s, a)) ?? s;
      return {
        insertText: r.insertText,
        additionalEdit: r.additionalEdit ? WorkspaceEdit2.from(r.additionalEdit, void 0) : void 0
      };
    }
    releasePasteEdits(e) {
      this._editsCache.delete(e);
    }
  },
  DocumentFormattingAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideDocumentFormattingEdits(e, a, n) {
      const t = this._documents.getDocument(e),
        s = await this._provider.provideDocumentFormattingEdits(t, a, n);
      if (Array.isArray(s)) return s.map(TextEdit2.from);
    }
  },
  RangeFormattingAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideDocumentRangeFormattingEdits(e, a, n, t) {
      const s = this._documents.getDocument(e),
        r = Range3.to(a),
        o = await this._provider.provideDocumentRangeFormattingEdits(s, r, n, t);
      if (Array.isArray(o)) return o.map(TextEdit2.from);
    }
    async provideDocumentRangesFormattingEdits(e, a, n, t) {
      assertType(typeof this._provider.provideDocumentRangesFormattingEdits == "function", "INVALID invocation of `provideDocumentRangesFormattingEdits`");
      const s = this._documents.getDocument(e),
        r = a.map(Range3.to),
        o = await this._provider.provideDocumentRangesFormattingEdits(s, r, n, t);
      if (Array.isArray(o)) return o.map(TextEdit2.from);
    }
  },
  OnTypeFormattingAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a, this.autoFormatTriggerCharacters = [];
    }
    async provideOnTypeFormattingEdits(e, a, n, t, s) {
      const r = this._documents.getDocument(e),
        o = Position3.to(a),
        i = await this._provider.provideOnTypeFormattingEdits(r, o, n, t, s);
      if (Array.isArray(i)) return i.map(TextEdit2.from);
    }
  },
  NavigateTypeAdapter = class {
    constructor(e, a) {
      this._provider = e, this._logService = a, this._cache = new Cache2("WorkspaceSymbols");
    }
    async provideWorkspaceSymbols(e, a) {
      const n = await this._provider.provideWorkspaceSymbols(e, a);
      if (!isNonEmptyArray(n) || a.isCancellationRequested) return {
        symbols: []
      };
      const t = this._cache.add(n),
        s = {
          cacheId: t,
          symbols: []
        };
      for (let r = 0; r < n.length; r++) {
        const o = n[r];
        if (!o || !o.name) {
          this._logService.warn("INVALID SymbolInformation", o);
          continue;
        }
        s.symbols.push({
          ...WorkspaceSymbol.from(o),
          cacheId: [t, r]
        });
      }
      return s;
    }
    async resolveWorkspaceSymbol(e, a) {
      if (typeof this._provider.resolveWorkspaceSymbol != "function" || !e.cacheId) return e;
      const n = this._cache.get(...e.cacheId);
      if (n) {
        const t = await this._provider.resolveWorkspaceSymbol(n, a);
        return t && mixin(e, WorkspaceSymbol.from(t), !0);
      }
    }
    releaseWorkspaceSymbols(e) {
      this._cache.delete(e);
    }
  },
  RenameAdapter = class Ct {
    constructor(a, n, t) {
      this._documents = a, this._provider = n, this._logService = t;
    }
    static supportsResolving(a) {
      return typeof a.prepareRename == "function";
    }
    async provideRenameEdits(a, n, t, s) {
      const r = this._documents.getDocument(a),
        o = Position3.to(n);
      try {
        const i = await this._provider.provideRenameEdits(r, o, t, s);
        return i ? WorkspaceEdit2.from(i) : void 0;
      } catch (i) {
        const l = Ct._asMessage(i);
        return l ? {
          rejectReason: l,
          edits: void 0
        } : Promise.reject(i);
      }
    }
    async resolveRenameLocation(a, n, t) {
      if (typeof this._provider.prepareRename != "function") return Promise.resolve(void 0);
      const s = this._documents.getDocument(a),
        r = Position3.to(n);
      try {
        const o = await this._provider.prepareRename(s, r, t);
        let i, l;
        if (Range2.isRange(o) ? (i = o, l = s.getText(o)) : isObject(o) && (i = o.range, l = o.placeholder), !i || !l) return;
        if (i.start.line > r.line || i.end.line < r.line) {
          this._logService.warn("INVALID rename location: position line must be within range start/end lines");
          return;
        }
        return {
          range: Range3.from(i),
          text: l
        };
      } catch (o) {
        const i = Ct._asMessage(o);
        return i ? {
          rejectReason: i,
          range: void 0,
          text: void 0
        } : Promise.reject(o);
      }
    }
    static _asMessage(a) {
      return typeof a == "string" ? a : a instanceof Error && typeof a.message == "string" ? a.message : void 0;
    }
  },
  _NewSymbolNamesAdapter = class It {
    constructor(a, n, t) {
      this._documents = a, this._provider = n, this._logService = t;
    }
    async supportsAutomaticNewSymbolNamesTriggerKind() {
      return this._provider.supportsAutomaticTriggerKind;
    }
    async provideNewSymbolNames(a, n, t, s) {
      const r = this._documents.getDocument(a),
        o = Range3.to(n);
      try {
        const i = It.languageTriggerKindToVSCodeTriggerKind[t],
          l = await this._provider.provideNewSymbolNames(r, o, i, s);
        return l ? l.map(m => typeof m == "string" ? {
          newSymbolName: m
        } : {
          newSymbolName: m.newSymbolName,
          tags: m.tags
        }) : void 0;
      } catch (i) {
        this._logService.error(It._asMessage(i) ?? JSON.stringify(i, null, "	"));
        return;
      }
    }
    static _asMessage(a) {
      return typeof a == "string" ? a : a instanceof Error && typeof a.message == "string" ? a.message : void 0;
    }
  };
_NewSymbolNamesAdapter.languageTriggerKindToVSCodeTriggerKind = {
  [NewSymbolNameTriggerKind.Invoke]: NewSymbolNameTriggerKind2.Invoke,
  [NewSymbolNameTriggerKind.Automatic]: NewSymbolNameTriggerKind2.Automatic
};