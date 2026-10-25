var vlt = class Wr extends Mn {
    constructor(n, a, r, s) {
      super(n, a, r, s), this.selectionStartLineNumber = n, this.selectionStartColumn = a, this.positionLineNumber = r, this.positionColumn = s;
    }
    toString() {
      return "[" + this.selectionStartLineNumber + "," + this.selectionStartColumn + " -> " + this.positionLineNumber + "," + this.positionColumn + "]";
    }
    equalsSelection(n) {
      return Wr.selectionsEqual(this, n);
    }
    static selectionsEqual(n, a) {
      return n.selectionStartLineNumber === a.selectionStartLineNumber && n.selectionStartColumn === a.selectionStartColumn && n.positionLineNumber === a.positionLineNumber && n.positionColumn === a.positionColumn;
    }
    getDirection() {
      return this.selectionStartLineNumber === this.startLineNumber && this.selectionStartColumn === this.startColumn ? 0 : 1;
    }
    setEndPosition(n, a) {
      return this.getDirection() === 0 ? new Wr(this.startLineNumber, this.startColumn, n, a) : new Wr(n, a, this.startLineNumber, this.startColumn);
    }
    getPosition() {
      return new mr(this.positionLineNumber, this.positionColumn);
    }
    getSelectionStart() {
      return new mr(this.selectionStartLineNumber, this.selectionStartColumn);
    }
    setStartPosition(n, a) {
      return this.getDirection() === 0 ? new Wr(n, a, this.endLineNumber, this.endColumn) : new Wr(this.endLineNumber, this.endColumn, n, a);
    }
    static fromPositions(n, a = n) {
      return new Wr(n.lineNumber, n.column, a.lineNumber, a.column);
    }
    static fromRange(n, a) {
      return a === 0 ? new Wr(n.startLineNumber, n.startColumn, n.endLineNumber, n.endColumn) : new Wr(n.endLineNumber, n.endColumn, n.startLineNumber, n.startColumn);
    }
    static liftSelection(n) {
      return new Wr(n.selectionStartLineNumber, n.selectionStartColumn, n.positionLineNumber, n.positionColumn);
    }
    static selectionsArrEqual(n, a) {
      if (n && !a || !n && a) return !1;
      if (!n && !a) return !0;
      if (n.length !== a.length) return !1;
      for (let r = 0, s = n.length; r < s; r++) if (!this.selectionsEqual(n[r], a[r])) return !1;
      return !0;
    }
    static isISelection(n) {
      return n && typeof n.selectionStartLineNumber == "number" && typeof n.selectionStartColumn == "number" && typeof n.positionLineNumber == "number" && typeof n.positionColumn == "number";
    }
    static createWithDirection(n, a, r, s, o) {
      return o === 0 ? new Wr(n, a, r, s) : new Wr(r, s, n, a);
    }
  },
  Qce = (e, n) => (n = Symbol[e]) ? n : Symbol.for("Symbol." + e),
  Zce = e => {
    throw TypeError(e);
  },
  hlt = (e, n, a) => {
    if (n != null) {
      typeof n != "object" && typeof n != "function" && Zce("Object expected");
      var r, s;
      a && (r = n[Qce("asyncDispose")]), r === void 0 && (r = n[Qce("dispose")], a && (s = r)), typeof r != "function" && Zce("Object not disposable"), s && (r = function () {
        try {
          s.call(this);
        } catch (o) {
          return Promise.reject(o);
        }
      }), e.push([a, r, n]);
    } else a && e.push([a]);
    return n;
  },
  flt = (e, n, a) => {
    var r = typeof SuppressedError == "function" ? SuppressedError : function (i, l, m, d) {
        return d = Error(m), d.name = "SuppressedError", d.error = i, d.suppressed = l, d;
      },
      s = i => n = a ? new r(i, n, "An error was suppressed during disposal") : (a = !0, i),
      o = i => {
        for (; i = e.pop();) try {
          var l = i[1] && i[1].call(i[2]);
          if (i[0]) return Promise.resolve(l).then(o, m => (s(m), o()));
        } catch (m) {
          s(m);
        }
        if (a) throw n;
      };
    return o();
  },
  ede = class eTe {
    constructor(n, a) {
      this._documents = n, this._provider = a;
    }
    async provideDocumentSymbols(n, a) {
      const r = this._documents.getDocument(n),
        s = await this._provider.provideDocumentSymbols(r, a);
      if (!wA(s)) return s[0] instanceof om ? s.map(jO.from) : eTe._asDocumentSymbolTree(s);
    }
    static _asDocumentSymbolTree(n) {
      n = n.slice(0).sort((s, o) => {
        let i = s.location.range.start.compareTo(o.location.range.start);
        return i === 0 && (i = o.location.range.end.compareTo(s.location.range.end)), i;
      });
      const a = [],
        r = [];
      for (const s of n) {
        const o = {
          name: s.name || "!!MISSING: name!!",
          kind: Nr.from(s.kind),
          tags: s.tags?.map(wo.from) || [],
          detail: "",
          containerName: s.containerName,
          range: se.from(s.location.range),
          selectionRange: se.from(s.location.range),
          children: []
        };
        for (;;) {
          if (r.length === 0) {
            r.push(o), a.push(o);
            break;
          }
          const i = r[r.length - 1];
          if (Mn.containsRange(i.range, o.range) && !Mn.equalsRange(i.range, o.range)) {
            i.children?.push(o), r.push(o);
            break;
          }
          r.pop();
        }
      }
      return a;
    }
  },
  mI = class {
    constructor(e, n, a, r, s, o) {
      this._documents = e, this._commands = n, this._provider = a, this._extension = r, this._extTelemetry = s, this._logService = o, this._cache = new hs("CodeLens"), this._disposables = new Map();
    }
    async provideCodeLenses(e, n) {
      const a = this._documents.getDocument(e),
        r = await this._provider.provideCodeLenses(a, n);
      if (!r || n.isCancellationRequested) return;
      const s = this._cache.add(r),
        o = new ke();
      this._disposables.set(s, o);
      const i = {
        cacheId: s,
        lenses: []
      };
      for (let l = 0; l < r.length; l++) {
        if (!Be.isRange(r[l].range)) {
          console.warn("INVALID code lens, range is not defined", this._extension.identifier.value);
          continue;
        }
        i.lenses.push({
          cacheId: [s, l],
          range: se.from(r[l].range),
          command: this._commands.toInternal(r[l].command, o)
        });
      }
      return i;
    }
    async resolveCodeLens(e, n) {
      const a = e.cacheId && this._cache.get(...e.cacheId);
      if (!a) return;
      let r;
      if (typeof this._provider.resolveCodeLens != "function" || a.isResolved ? r = a : r = await this._provider.resolveCodeLens(a, n), r || (r = a), n.isCancellationRequested) return;
      const s = e.cacheId && this._disposables.get(e.cacheId[0]);
      if (s) {
        if (!r.command) {
          const o = new Error("INVALID code lens resolved, lacks command: " + this._extension.identifier.value);
          this._extTelemetry.onExtensionError(this._extension.identifier, o), this._logService.error(o);
          return;
        }
        return e.command = this._commands.toInternal(r.command, s), e;
      }
    }
    releaseCodeLenses(e) {
      this._disposables.get(e)?.dispose(), this._disposables.delete(e), this._cache.delete(e);
    }
  };
function cI(e) {
  return Array.isArray(e) ? e.map(G_.from) : e ? [G_.from(e)] : [];
}
var nde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideDefinition(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideDefinition(r, s, a);
      return cI(o);
    }
  },
  ade = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideDeclaration(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideDeclaration(r, s, a);
      return cI(o);
    }
  },
  tde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideImplementation(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideImplementation(r, s, a);
      return cI(o);
    }
  },
  rde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideTypeDefinition(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideTypeDefinition(r, s, a);
      return cI(o);
    }
  },
  sde = class nTe {
    constructor(n, a) {
      this._documents = n, this._provider = a, this._hoverCounter = 0, this._hoverMap = new Map();
    }
    async provideHover(n, a, r, s) {
      const o = this._documents.getDocument(n),
        i = hn.to(a);
      let l;
      if (r && r.verbosityRequest) {
        const p = r.verbosityRequest.previousHover.id,
          _ = this._hoverMap.get(p);
        if (!_) throw new Error(`Hover with id ${p} not found`);
        const g = {
          verbosityDelta: r.verbosityRequest.verbosityDelta,
          previousHover: _
        };
        l = await this._provider.provideHover(o, i, s, g);
      } else l = await this._provider.provideHover(o, i, s);
      if (!l || wA(l.contents)) return;
      l.range || (l.range = o.getWordRangeAtPosition(i)), l.range || (l.range = new Be(i, i));
      const m = x_.from(l),
        d = this._hoverCounter;
      if (this._hoverMap.size === nTe.HOVER_MAP_MAX_SIZE) {
        const p = Math.min(...this._hoverMap.keys());
        this._hoverMap.delete(p);
      }
      return this._hoverMap.set(d, l), this._hoverCounter += 1, {
        ...m,
        id: d
      };
    }
    releaseHover(n) {
      this._hoverMap.delete(n);
    }
  };
sde.HOVER_MAP_MAX_SIZE = 10;
var IG = sde,
  ode = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideEvaluatableExpression(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideEvaluatableExpression(r, s, a);
      if (o) return QO.from(o);
    }
  },
  ide = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideInlineValues(e, n, a, r) {
      const s = this._documents.getDocument(e),
        o = await this._provider.provideInlineValues(s, se.to(n), ZE.to(a), r);
      if (Array.isArray(o)) return o.map(i => QE.from(i));
    }
  },
  lde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideDocumentHighlights(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideDocumentHighlights(r, s, a);
      if (Array.isArray(o)) return o.map(Md.from);
    }
  },
  mde = class {
    constructor(e, n, a) {
      this._documents = e, this._provider = n, this._logService = a;
    }
    async provideMultiDocumentHighlights(e, n, a, r) {
      const s = this._documents.getDocument(e),
        o = a.map(m => {
          try {
            return this._documents.getDocument(m);
          } catch (d) {
            this._logService.error("Error: Unable to retrieve document from URI: " + m + ". Error message: " + d);
            return;
          }
        }).filter(m => m !== void 0),
        i = hn.to(n),
        l = await this._provider.provideMultiDocumentHighlights(s, i, o, r);
      if (Array.isArray(l)) return l.map(ZO.from);
    }
  },
  cde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideLinkedEditingRanges(e, n, a) {
      const r = this._documents.getDocument(e),
        s = hn.to(n),
        o = await this._provider.provideLinkedEditingRanges(r, s, a);
      if (o && Array.isArray(o.ranges)) return {
        ranges: ka(o.ranges.map(se.from)),
        wordPattern: o.wordPattern
      };
    }
  },
  dde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideReferences(e, n, a, r) {
      const s = this._documents.getDocument(e),
        o = hn.to(n),
        i = await this._provider.provideReferences(s, o, a, r);
      if (Array.isArray(i)) return i.map(Nt.from);
    }
  },
  ude = class nA {
    constructor(n, a, r, s, o, i, l) {
      this._documents = n, this._commands = a, this._diagnostics = r, this._provider = s, this._logService = o, this._extension = i, this._apiDeprecation = l, this._cache = new hs("CodeAction"), this._disposables = new Map();
    }
    async provideCodeActions(n, a, r, s) {
      const o = this._documents.getDocument(n),
        i = vlt.isISelection(a) ? qs.to(a) : se.to(a),
        l = [];
      for (const g of this._diagnostics.getDiagnostics(n)) if (i.intersection(g.range) && l.push(g) > nA._maxCodeActionsPerFile) break;
      const m = {
          diagnostics: l,
          only: r.only ? new Un(r.only) : void 0,
          triggerKind: _P.to(r.trigger)
        },
        d = await this._provider.provideCodeActions(o, i, m, s);
      if (!Ep(d) || s.isCancellationRequested) return;
      const u = this._cache.add(d),
        p = new ke();
      this._disposables.set(u, p);
      const _ = [];
      for (let g = 0; g < d.length; g++) {
        const v = d[g];
        if (v) if (nA._isCommand(v) && !(v instanceof T_)) this._apiDeprecation.report("CodeActionProvider.provideCodeActions - return commands", this._extension, "Return 'CodeAction' instances instead."), _.push({
          _isSynthetic: !0,
          title: v.title,
          command: this._commands.toInternal(v, p)
        });else {
          const R = v;
          m.only && (R.kind ? m.only.contains(R.kind) || this._logService.warn(`${this._extension.identifier.value} - Code actions of kind '${m.only.value}' requested but returned code action is of kind '${R.kind.value}'. Code action will be dropped. Please check 'CodeActionContext.only' to only return requested code actions.`) : this._logService.warn(`${this._extension.identifier.value} - Code actions of kind '${m.only.value}' requested but returned code action does not have a 'kind'. Code action will be dropped. Please set 'CodeAction.kind'.`));
          const E = R.ranges ?? [];
          _.push({
            cacheId: [u, g],
            title: R.title,
            command: R.command && this._commands.toInternal(R.command, p),
            diagnostics: R.diagnostics && R.diagnostics.map(Ad.from),
            edit: R.edit && Xt.from(R.edit, void 0),
            kind: R.kind && R.kind.value,
            isPreferred: R.isPreferred,
            isAI: rt(this._extension, "codeActionAI") ? R.isAI : !1,
            ranges: rt(this._extension, "codeActionRanges") ? ka(E.map(se.from)) : void 0,
            disabled: R.disabled?.reason
          });
        }
      }
      return {
        cacheId: u,
        actions: _
      };
    }
    async resolveCodeAction(n, a) {
      const [r, s] = n,
        o = this._cache.get(r, s);
      if (!o || nA._isCommand(o)) return {};
      if (!this._provider.resolveCodeAction) return {};
      const i = (await this._provider.resolveCodeAction(o, a)) ?? o;
      let l;
      i.edit && (l = Xt.from(i.edit, void 0));
      let m;
      if (i.command) {
        const d = this._disposables.get(r);
        d && (m = this._commands.toInternal(i.command, d));
      }
      return {
        edit: l,
        command: m
      };
    }
    releaseCodeActions(n) {
      this._disposables.get(n)?.dispose(), this._disposables.delete(n), this._cache.delete(n);
    }
    static _isCommand(n) {
      return typeof n.command == "string" && typeof n.title == "string";
    }
  };
ude._maxCodeActionsPerFile = 1e3;
var dI = ude,
  jg = class {
    constructor(e, n, a, r, s) {
      this._proxy = e, this._documents = n, this._provider = a, this._handle = r, this._extension = s, this._editsCache = new hs("DocumentPasteEdit.edits");
    }
    async prepareDocumentPaste(e, n, a, r) {
      if (!this._provider.prepareDocumentPaste) return;
      this._cachedPrepare = void 0;
      const s = this._documents.getDocument(e),
        o = n.map(u => se.to(u)),
        i = xd.toDataTransfer(a, () => {
          throw new jke();
        });
      if (await this._provider.prepareDocumentPaste(s, o, i, r), r.isCancellationRequested) return;
      const l = Array.from(i).filter(([, u]) => !(u instanceof RE)),
        m = new Map(),
        d = await Promise.all(Array.from(l, async ([u, p]) => {
          const _ = qn();
          return m.set(_, p), [u, await km.from(u, p, _)];
        }));
      return this._cachedPrepare = m, {
        items: d
      };
    }
    async providePasteEdits(e, n, a, r, s, o) {
      if (!this._provider.provideDocumentPasteEdits) return [];
      const i = this._documents.getDocument(n),
        l = a.map(_ => se.to(_)),
        m = r.items.map(([_, g]) => {
          const v = this._cachedPrepare?.get(g.id);
          return v ? [_, v] : [_, km.to(_, g, async R => (await this._proxy.$resolvePasteFileData(this._handle, e, R)).buffer)];
        }),
        d = new kd(m),
        u = await this._provider.provideDocumentPasteEdits(i, l, d, {
          only: s.only ? new Ui(s.only) : void 0,
          triggerKind: s.triggerKind
        }, o);
      if (!u?.length || o.isCancellationRequested) return [];
      const p = this._editsCache.add(u);
      return u.map((_, g) => ({
        _cacheId: [p, g],
        title: _.title ?? h(2919, null, this._extension.displayName || this._extension.name),
        kind: _.kind,
        yieldTo: _.yieldTo?.map(v => v.value),
        insertText: typeof _.insertText == "string" ? _.insertText : {
          snippet: _.insertText.value
        },
        additionalEdit: _.additionalEdit ? Xt.from(_.additionalEdit, void 0) : void 0
      }));
    }
    async resolvePasteEdit(e, n) {
      const [a, r] = e,
        s = this._editsCache.get(a, r);
      if (!s || !this._provider.resolveDocumentPasteEdit) return {};
      const o = (await this._provider.resolveDocumentPasteEdit(s, n)) ?? s;
      return {
        insertText: o.insertText,
        additionalEdit: o.additionalEdit ? Xt.from(o.additionalEdit, void 0) : void 0
      };
    }
    releasePasteEdits(e) {
      this._editsCache.delete(e);
    }
  },
  pde = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideDocumentFormattingEdits(e, n, a) {
      const r = this._documents.getDocument(e),
        s = await this._provider.provideDocumentFormattingEdits(r, n, a);
      if (Array.isArray(s)) return s.map(ja.from);
    }
  },
  AG = class {
    constructor(e, n) {
      this._documents = e, this._provider = n;
    }
    async provideDocumentRangeFormattingEdits(e, n, a, r) {
      const s = this._documents.getDocument(e),
        o = se.to(n),
        i = await this._provider.provideDocumentRangeFormattingEdits(s, o, a, r);
      if (Array.isArray(i)) return i.map(ja.from);
    }
    async provideDocumentRangesFormattingEdits(e, n, a, r) {
      fB(typeof this._provider.provideDocumentRangesFormattingEdits == "function", "INVALID invocation of `provideDocumentRangesFormattingEdits`");
      const s = this._documents.getDocument(e),
        o = n.map(se.to),
        i = await this._provider.provideDocumentRangesFormattingEdits(s, o, a, r);
      if (Array.isArray(i)) return i.map(ja.from);
    }
  },
  _de = class {
    constructor(e, n) {
      this._documents = e, this._provider = n, this.autoFormatTriggerCharacters = [];
    }
    async provideOnTypeFormattingEdits(e, n, a, r, s) {
      const o = this._documents.getDocument(e),
        i = hn.to(n),
        l = await this._provider.provideOnTypeFormattingEdits(o, i, a, r, s);
      if (Array.isArray(l)) return l.map(ja.from);
    }
  },
  uI = class {
    constructor(e, n) {
      this._provider = e, this._logService = n, this._cache = new hs("WorkspaceSymbols");
    }
    async provideWorkspaceSymbols(e, n) {
      const a = await this._provider.provideWorkspaceSymbols(e, n);
      if (!Ep(a) || n.isCancellationRequested) return {
        symbols: []
      };
      const r = this._cache.add(a),
        s = {
          cacheId: r,
          symbols: []
        };
      for (let o = 0; o < a.length; o++) {
        const i = a[o];
        if (!i || !i.name) {
          this._logService.warn("INVALID SymbolInformation", i);
          continue;
        }
        s.symbols.push({
          ...L_.from(i),
          cacheId: [r, o]
        });
      }
      return s;
    }
    async resolveWorkspaceSymbol(e, n) {
      if (typeof this._provider.resolveWorkspaceSymbol != "function" || !e.cacheId) return e;
      const a = this._cache.get(...e.cacheId);
      if (a) {
        const r = await this._provider.resolveWorkspaceSymbol(a, n);
        return r && Zr(e, L_.from(r), !0);
      }
    }
    releaseWorkspaceSymbols(e) {
      this._cache.delete(e);
    }
  },
  pI = class F2 {
    constructor(n, a, r) {
      this._documents = n, this._provider = a, this._logService = r;
    }
    static supportsResolving(n) {
      return typeof n.prepareRename == "function";
    }
    async provideRenameEdits(n, a, r, s) {
      const o = this._documents.getDocument(n),
        i = hn.to(a);
      try {
        const l = await this._provider.provideRenameEdits(o, i, r, s);
        return l ? Xt.from(l) : void 0;
      } catch (l) {
        const m = F2._asMessage(l);
        return m ? {
          rejectReason: m,
          edits: void 0
        } : Promise.reject(l);
      }
    }
    async resolveRenameLocation(n, a, r) {
      if (typeof this._provider.prepareRename != "function") return Promise.resolve(void 0);
      const s = this._documents.getDocument(n),
        o = hn.to(a);
      try {
        const i = await this._provider.prepareRename(s, o, r);
        let l, m;
        if (Be.isRange(i) ? (l = i, m = s.getText(i)) : Hn(i) && (l = i.range, m = i.placeholder), !l || !m) return;
        if (l.start.line > o.line || l.end.line < o.line) {
          this._logService.warn("INVALID rename location: position line must be within range start/end lines");
          return;
        }
        return {
          range: se.from(l),
          text: m
        };
      } catch (i) {
        const l = F2._asMessage(i);
        return l ? {
          rejectReason: l,
          range: void 0,
          text: void 0
        } : Promise.reject(i);
      }
    }
    static _asMessage(n) {
      return typeof n == "string" ? n : n instanceof Error && typeof n.message == "string" ? n.message : void 0;
    }
  },
  Tde = class q2 {
    constructor(n, a, r) {
      this._documents = n, this._provider = a, this._logService = r;
    }
    async supportsAutomaticNewSymbolNamesTriggerKind() {
      return this._provider.supportsAutomaticTriggerKind;
    }
    async provideNewSymbolNames(n, a, r, s) {
      const o = this._documents.getDocument(n),
        i = se.to(a);
      try {
        const l = q2.languageTriggerKindToVSCodeTriggerKind[r],
          m = await this._provider.provideNewSymbolNames(o, i, l, s);
        return m ? m.map(d => typeof d == "string" ? {
          newSymbolName: d
        } : {
          newSymbolName: d.newSymbolName,
          tags: d.tags
        }) : void 0;
      } catch (l) {
        this._logService.error(q2._asMessage(l) ?? JSON.stringify(l, null, "	"));
        return;
      }
    }
    static _asMessage(n) {
      return typeof n == "string" ? n : n instanceof Error && typeof n.message == "string" ? n.message : void 0;
    }
  };
Tde.languageTriggerKindToVSCodeTriggerKind = {
  [jM.Invoke]: ME.Invoke,
  [jM.Automatic]: ME.Automatic
};