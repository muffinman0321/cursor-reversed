var x5b = class ugy extends ln {
  constructor() {
    super({
      id: ugy.ID,
      title: {
        value: "Toggle OpenAI key",
        original: "Toggle OpenAI key"
      },
      f1: !0,
      keybinding: {
        primary: dt.CtrlCmd | dt.Shift | Xe.Digit0,
        weight: 401
      }
    });
  }
  run(e, ...n) {
    const i = e.get(LE);
    i.getApiKey().then(r => {
      r ? i.setUseOpenAIKey(!i.getUseOpenAIKey()) : i.openPopup();
    });
  }
};
x5b.ID = "aiSettings.usingOpenAIKey.toggle";
var kII = x5b;
Ht(kII), E(), E(), kt(), Un(), Ve(), Ja(), ta(), E(), E(), _W();
var uQi = class {
  constructor(t) {
    this.delegate = t, this.abortController = new AbortController();
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.abortController.signal.aborted;
  }
  async blockForFinalInput(t, e) {
    return e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : "useFreshItemsEvenIfNotRerankedYet";
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController();
  }
  dispose() {
    this.abortController.abort();
  }
};
E(), Ve(), Pm(), wr(), qt(), E(), Pm(), Jve(), kt(), fo(), Bf(), Ey(), wr(), AC(), vD(), Jw(), Un(), Js(), fs(), Ep(), yy();
var RZs = Qn("simpleChunkingService"),
  wII = [2, 4, 5, 8, 10, 11],
  A5b = {
    0: "file",
    1: "module",
    2: "namespace",
    3: "package",
    4: "class",
    5: "method",
    6: "property",
    7: "field",
    8: "constructor",
    9: "enum",
    10: "interface",
    11: "function",
    12: "variable",
    13: "constant",
    14: "string",
    15: "number",
    16: "boolean",
    17: "array",
    18: "object",
    19: "key",
    20: "null",
    21: "enumMember",
    22: "struct",
    23: "event",
    24: "operator",
    25: "typeParameter"
  };
function CII(t, e) {
  return t.kind === "model" && e.kind === "model" ? t.uri === e.uri && t.modelId === e.modelId && t.alternativeVersionId === e.alternativeVersionId : t.kind === "hash" && e.kind === "hash" ? t.fileContentsHashed === e.fileContentsHashed : !1;
}
function R5b(t) {
  return {
    kind: "model",
    uri: t.uri.toString(),
    modelId: t.id,
    alternativeVersionId: t.getAlternativeVersionId()
  };
}
function TII(t, e, n = 10) {
  const i = t.kind;
  return i === -1 ? !0 : wII.includes(i) && t.range.endLineNumber - t.range.startLineNumber >= n && e.some(r => r.start === t.range.startLineNumber && r.end + 1 === t.range.endLineNumber);
}
function EII(t) {
  const n = /```\w+\n([\s\S]*)\n```/.exec(t);
  if (n !== null) return n[1];
}
function III(t) {
  const e = t.contents[0];
  let n;
  if (e !== void 0) {
    const o = EII(e.value);
    if (o === void 0) return;
    n = o;
  } else return;
  const i = t.contents[1];
  let r = "";
  i !== void 0 && (r = i.value);
  const s = " ".repeat(2);
  return `${n}
${s}DESCRIPTION:
${r.split(`
`).map(o => `${s.repeat(2)}${o}`).join(`
`)}`;
}
function xII(t, e) {
  async function n(i, r = 0) {
    let s = "",
      o = " ".repeat(r * 4);
    const a = i.name;
    let l;
    i.kind === -1 ? l = "" : l = `(${A5b[i.kind]}) `;
    const c = zt.lift(i.selectionRange).getStartPosition();
    switch (i.kind) {
      case 5:
      case 8:
      case 11:
        {
          if (e !== void 0) {
            const h = await e.provideHover(t, c, Qs.None);
            if (h != null) {
              const p = III(h);
              if (p !== void 0) {
                s += p.split(`
`).map(f => o + f).join(`
`) + `
`;
                break;
              }
            }
          }
          const d = t.getLineContent(i.selectionRange.startLineNumber).trim();
          s += o + l + d + `
`;
          break;
        }
      default:
        {
          s += o + l + a + `
`;
          break;
        }
    }
    const u = await Promise.all((i.children ?? []).map(d => n(d, r + 1)));
    for (const d of u) s += d;
    return s;
  }
  return n;
}
var ceu = class {
  constructor(t, e, n, i, r, s, o) {
    this.workspaceContextService = t, this.outlineModelService = e, this.textModelService = n, this.modelService = i, this.languageFeaturesService = r, this.languageConfigurationService = s, this.fileService = o, this.workspaceOutlineCache = new Map();
  }
  async getLanguageModelOutline(t) {
    const e = this.workspaceOutlineCache.get(t),
      n = this.workspaceContextService.resolveRelativePath(t);
    if (e !== void 0) {
      const r = await this.getOutlineCacheKey(n);
      if (CII(r, e.cacheKey)) return e.outline;
    }
    const i = await this._getLanguageModelOutline(t);
    if (i) return this.workspaceOutlineCache.set(t, i), i.outline;
  }
  async getOutlineCacheKey(t) {
    const e = this.modelService.getModel(t);
    if (e !== null) return R5b(e);
    const n = await this.fileService.readFile(t).then(i => i.value.toString());
    return {
      kind: "hash",
      fileContentsHashed: await d9t(n)
    };
  }
  async _getLanguageModelOutline(t) {
    const e = this.workspaceContextService.resolveRelativePath(t),
      n = this.modelService.getModel(e) !== null;
    let i;
    try {
      i = await this.textModelService.createModelReference(e);
      const r = i.object.textEditorModel,
        o = this.languageFeaturesService.documentSymbolProvider.ordered(r);
      if (o.length === 0) return;
      const a = this.languageFeaturesService.hoverProvider.ordered(r),
        l = await o[0].provideDocumentSymbols(r, Qs.None);
      if (l == null || l.length === 0) return;
      let c;
      a.length > 0 && (c = a[0]);
      const u = {
          kind: -1,
          name: t,
          children: l,
          range: r.getFullModelRange(),
          selectionRange: r.getFullModelRange(),
          detail: "",
          tags: []
        },
        h = await xII(r, c)(u),
        p = n ? R5b(r) : {
          kind: "hash",
          fileContentsHashed: await d9t(r.getValue())
        };
      return {
        outline: h,
        cacheKey: p
      };
    } finally {
      i?.dispose();
    }
  }
  async getFoldingRanges(t) {
    const e = {
        limit: 5e3,
        update: () => {}
      },
      i = await vH.getFoldingRangeProviders(this.languageFeaturesService, t)[0]?.provideFoldingRanges(t, {}, Qs.None);
    if (i) return i;
  }
  getChunksFromSymbolWrapper(t, e, n) {
    const i = s => TII(s, e),
      r = s => {
        const o = s.range;
        let a;
        if (s.kind === -1 ? a = "" : a = `${s.name} (${A5b[s.kind]})`, o.endLineNumber - o.startLineNumber < 100) return [{
          range: s.range,
          fileOutline: a,
          kind: s.kind,
          foldedRanges: []
        }];
        if (!i(s)) {
          const _ = [];
          for (let b = o.startLineNumber; b < o.endLineNumber; b += 100) {
            const y = Math.min(b + 99, o.endLineNumber);
            _.push({
              range: new zt(b, 1, y, 500),
              fileOutline: a,
              kind: s.kind,
              foldedRanges: []
            });
          }
          return _;
        }
        if (s.children === void 0) return [];
        const l = s.children.filter(i),
          c = l.map(r).map(_ => _.map(b => ({
            ...b,
            fileOutline: s.kind === -1 ? b.fileOutline : a + " > " + b.fileOutline
          }))).flat(),
          u = l.map(_ => zt.lift(_.range));
        s.kind === -1 && u.push(...n.map(_ => zt.lift(_))), u.sort((_, b) => _.startLineNumber - b.startLineNumber);
        const d = [];
        let h = zt.lift(o).getStartPosition(),
          p = zt.lift(o).getStartPosition(),
          f = [],
          g = 0;
        for (let [_, b] of u.entries()) {
          const y = b.startLineNumber - p.lineNumber;
          g + y > 100 ? (d.push({
            range: new zt(h.lineNumber, 1, p.lineNumber, 500),
            fileOutline: a,
            kind: s.kind,
            foldedRanges: f
          }), y > 100 ? (d.push({
            range: new zt(p.lineNumber + 1, 1, b.startLineNumber - 1, 500),
            fileOutline: a,
            kind: s.kind,
            foldedRanges: []
          }), h = b.getStartPosition(), p = b.getEndPosition(), f = [b], g = 0) : (h = b.getStartPosition(), p = b.getEndPosition(), f = [b], g = y)) : (p = b.getEndPosition(), f.push(b), g += y);
        }
        return d.push({
          range: new zt(h.lineNumber, 1, o.endLineNumber, o.endColumn),
          fileOutline: a,
          kind: s.kind,
          foldedRanges: f
        }), [...c, ...d];
      };
    return r(t);
  }
  async getChunks(t) {
    const e = this.workspaceContextService.resolveRelativePath(t);
    let n;
    try {
      n = await this.textModelService.createModelReference(e);
      const i = n.object.textEditorModel,
        r = await this.getFoldingRanges(i);
      if (r === void 0) return [];
      const s = new Set(),
        o = [],
        a = r.filter(p => p.kind?.value === foe.Imports.value);
      o.push(...a.map(p => {
        for (let f = p.start; f <= p.end; f++) s.add(f);
        return {
          contents: i.getValueInRange({
            startLineNumber: p.start,
            endLineNumber: p.end,
            startColumn: 1,
            endColumn: 500
          }),
          path: t,
          fileOutline: "imports"
        };
      }));
      const u = await this.languageFeaturesService.documentSymbolProvider.ordered(i)[0].provideDocumentSymbols(i, Qs.None);
      if (u == null) return o;
      const d = {
          kind: -1,
          name: t,
          children: u,
          range: i.getFullModelRange(),
          selectionRange: i.getFullModelRange(),
          detail: "",
          tags: []
        },
        h = this.getChunksFromSymbolWrapper(d, r, a.map(p => ({
          startLineNumber: p.start,
          endLineNumber: p.end + 1,
          startColumn: 1,
          endColumn: 1
        }))).sort((p, f) => p.range.startLineNumber - f.range.startLineNumber);
      return o.push(...h.map(p => {
        const f = i.getValueInRange(p.range);
        if (p.foldedRanges.length === 0) return {
          contents: f,
          path: t,
          fileOutline: p.fileOutline
        };
        const g = p.range.startLineNumber,
          _ = p.foldedRanges.map(S => ({
            ...S,
            startLineNumber: S.startLineNumber - g + 1,
            endLineNumber: S.endLineNumber - g + 1
          })).sort((S, k) => k.startLineNumber - S.startLineNumber),
          b = Rli(f).create(1).textBuffer;
        b.applyEdits(_.map(S => new Zai(null, zt.lift({
          ...S,
          startLineNumber: S.startLineNumber + 1,
          startColumn: 1,
          endColumn: 1
        }), `...
`, !1, !1, !1)), !1, !1);
        const y = b.getLinesContent().join(`
`);
        return b.dispose(), {
          contents: y,
          path: t,
          fileOutline: p.fileOutline
        };
      })), o;
    } catch (i) {
      throw console.log("ERROR ON", t), i;
    } finally {
      n?.dispose();
    }
  }
};
ceu = Ae([F(0, kr), F(1, P0e), F(2, zh), F(3, ld), F(4, Dd), F(5, yA), F(6, Vr)], ceu), Cn(RZs, ceu, 1), E();
var P5b = class {
    constructor() {
      this.ok_ = !1;
    }
    ok() {
      return this.ok_;
    }
    context(t) {
      return this.ok_ ? this : U8e(`${t}: ${this.err}`);
    }
  },
  AII = class extends P5b {
    constructor(t) {
      super(), this.ok_ = !0, this.v = t, this.err = void 0;
    }
  },
  RII = class extends P5b {
    constructor(t) {
      super(), this.ok_ = !1, this.err = t, this.v = void 0;
    }
  };
function Cmt(t) {
  return new AII(t);
}
function U8e(t) {
  return new RII(t);
}
E();
var ueu = class {
  constructor(t, e, n, i, r, s) {
    this.run = t, this.signal = e, this.shouldProcess = n, this.errorCallback = i, this.processDelayMs = r, this.onDidProcessState = s, this.latestState = void 0, this.processedState = void 0, this.processingAbortController = void 0;
  }
  async process(t) {
    if (this.latestState = t.state, this.signal.aborted) return;
    if (t.tryAgainCount !== void 0 && t.tryAgainCount > 5) {
      this.errorCallback(new Error("SimpleSerialProcessor: tried 5 times and failed, giving up"));
      return;
    }
    if (this.processedState !== void 0 && !this.shouldProcess(this.processedState, this.latestState) || !t.runEvenIfAlreadyProcessing && this.processingAbortController !== void 0) return;
    this.processingAbortController?.abort(), this.processingAbortController = new AbortController();
    const e = () => {
      this.processingAbortController?.abort();
    };
    this.signal.addEventListener("abort", e);
    let n = !0;
    try {
      (await this.run(this.processingAbortController.signal)).ok() && (this.processedState = t.state, this.onDidProcessState?.(this.processedState));
    } catch (i) {
      this.errorCallback(i), n = !1;
    } finally {
      await new Promise(i => setTimeout(i, this.processDelayMs)), this.signal.removeEventListener("abort", e), this.processingAbortController = void 0, n && this.process({
        state: this.latestState,
        runEvenIfAlreadyProcessing: !1,
        tryAgainCount: this.latestState === t.state ? (t.tryAgainCount ?? 0) + 1 : 0
      });
    }
  }
};
Rr(), oU(), WEt();
var deu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.simpleChunkingService = i, this.notebookEditorModelResolverService = r, this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor(), this.modelReference = void 0, this.modelListenerDisposable = this._register(new ei()), this.notebookModelReference = void 0, this.notebookModelListenerDisposable = this._register(new ei()), this.intent = void 0, this.input = void 0;
  }
  createSimpleSerialProcessor() {
    return new ueu(t => this.run(t), this.abortController.signal, (t, e) => !Iu.isEqual(t.notebookUri, e.notebookUri) || !Iu.isEqual(t.uri, e.uri) || t.replaceRange.endLineNumberExclusive !== e.replaceRange.endLineNumberExclusive || t.replaceRange.startLineNumber !== e.replaceRange.startLineNumber || t.modelVersion !== e.modelVersion, t => {
      this.delegate.error({
        message: "Error processing current file context."
      });
    });
  }
  async run(t) {
    if (t.aborted) return U8e("retryableFailure");
    let e = [];
    const n = this.intent,
      i = this.input,
      r = this.modelReference?.object.textEditorModel,
      s = this.notebookModelReference?.object.notebook;
    if (n === void 0 || i === void 0 || (r === void 0 || r.isDisposed()) && s === void 0) throw new Error("IMPLEMENTATION ERROR: mode or intent is undefined!");
    if (s !== void 0 && r !== void 0) this.buildImmediateContextAndSelectionNotebook(s, r, i.replaceRange, e, n);else if (r !== void 0) {
      const a = this.buildImmediateContextTextFile(r, i.replaceRange);
      e.push({
        intent: n,
        item: {
          case: "cmdKImmediateContext",
          value: a
        }
      });
      const l = {
        intent: n,
        item: {
          case: "cmdKSelection",
          value: {
            lines: r.getValueInRange({
              startLineNumber: i.replaceRange.startLineNumber,
              startColumn: 1,
              endLineNumber: i.replaceRange.endLineNumberExclusive - 1,
              endColumn: r.getLineMaxColumn(i.replaceRange.endLineNumberExclusive - 1)
            }).split(r.getEOL()),
            startLineNumber: i.replaceRange.startLineNumber
          }
        }
      };
      e.push(l);
    } else throw new Error("IMPLEMENTATION ERROR: mode or intent is undefined!");
    return (await this.delegate.newItems(e)).ok() ? Cmt("success") : U8e("retryableFailure");
  }
  buildImmediateContextAndSelectionNotebook(t, e, n, i, r) {
    const s = [];
    let o,
      a = 0,
      l = 0;
    const c = [];
    for (const g of t.cells) {
      l += 1, s.push("", "", `# %% cell ${l} ${g.cellKind === Ipe.Code ? "code" : "markdown"}`, ""), Iu.isEqual(g.uri, e.uri) && (a = l, o = {
        startLineNumber: s.length + n.startLineNumber,
        endLineNumberExclusive: s.length + n.endLineNumberExclusive
      }), g.cellKind === Ipe.Markup ? s.push(...g.textBuffer.getLinesContent().map(b => "# " + b)) : g.cellKind === Ipe.Code && s.push(...g.textBuffer.getLinesContent());
      let _ = g.outputs.map(b => b.outputs.map(S => {
        if (S.mime === "text/plain") return S.data.toString();
        if (S.mime === "application/vnd.code.notebook.error") {
          const k = S.data.toString();
          let w = JSON.parse(k);
          const T = w.stack.replace(/\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g, "").replace(/\u001b\[0/g, "");
          return w = {
            ...w,
            stack: T
          }, JSON.stringify(w, null, 2);
        } else if (S.mime === "application/vnd.code.notebook.stderr") return S.data.toString();
        return "";
      }).join(`

`)).join(`

`);
      _.length > 1500 && (_ = _.slice(0, 500) + `
...output cropped...
` + _.slice(-1e3)), _.length > 0 && c.push({
        relativeWorkspacePath: this.workspaceContextService.asRelativePath(t.uri),
        cellNumber: l,
        cellOutput: _
      });
    }
    if (o === void 0) throw new Error("IMPLEMENTATION ERROR: newRange is undefined!");
    const u = Math.max(1, o.startLineNumber - 50),
      d = [];
    for (let g = u; g < o.startLineNumber; g++) d.push({
      line: s[g - 1],
      lineNumber: g
    });
    const h = Math.min(s.length + 1, o.endLineNumberExclusive + 50);
    for (let g = o.endLineNumberExclusive; g < h; g++) d.push({
      line: s[g - 1],
      lineNumber: g
    });
    const p = {
        lines: d,
        relativeWorkspacePath: this.workspaceContextService.asRelativePath(t.uri),
        totalNumberOfLinesInFile: s.length,
        cellNumber: a
      },
      f = {
        lines: s.slice(o.startLineNumber - 1, o.endLineNumberExclusive - 1),
        startLineNumber: o.startLineNumber
      };
    i.push({
      intent: r,
      item: {
        case: "cmdKImmediateContext",
        value: p
      }
    }), i.push({
      intent: r,
      item: {
        case: "cmdKSelection",
        value: f
      }
    }), i.push(...c.map(g => ({
      intent: r,
      item: {
        case: "notebookCellOutput",
        value: g
      }
    })));
  }
  buildImmediateContextTextFile(t, e) {
    const n = Math.max(1, e.startLineNumber - 50),
      i = [];
    for (let s = n; s < e.startLineNumber; s++) i.push({
      line: t.getLineContent(s),
      lineNumber: s
    });
    const r = Math.min(t.getLineCount() + 1, e.endLineNumberExclusive + 50);
    for (let s = e.endLineNumberExclusive; s < r; s++) i.push({
      line: t.getLineContent(s),
      lineNumber: s
    });
    return {
      lines: i,
      relativeWorkspacePath: this.workspaceContextService.asRelativePath(t.uri),
      totalNumberOfLinesInFile: t.getLineCount(),
      cellNumber: void 0
    };
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.intent = e, this.input = t, this.process({
      runEvenIfAlreadyProcessing: !1
    });
  }
  async process(t) {
    if (this._store.isDisposed || this.abortController.signal.aborted || this.intent === void 0 || this.input === void 0) return;
    const e = this.input.fileUri,
      n = RM.parse(e)?.notebook;
    if (n !== void 0) {
      const i = await this.textModelService.createModelReference(e);
      if (this._store.isDisposed || this.abortController.signal.aborted) {
        i.dispose();
        return;
      }
      this.modelListenerDisposable.clear(), x1(this.modelReference), this.modelReference = i;
      const r = await this.notebookEditorModelResolverService.resolve(n);
      if (this._store.isDisposed || this.abortController.signal.aborted) {
        r.dispose();
        return;
      }
      this.notebookModelListenerDisposable.clear(), x1(this.notebookModelReference), this.notebookModelReference = r;
      const s = new Pt();
      s.add(sn.defer(this.notebookModelReference.object.notebook.onDidChangeContent.bind(this.notebookModelReference.object.notebook), s)(() => {
        const o = this.input?.replaceRange;
        o !== void 0 && this.processor.process({
          state: {
            uri: e,
            notebookUri: n,
            modelVersion: this.notebookModelReference?.object.notebook.versionId ?? 0,
            replaceRange: {
              ...o
            }
          },
          runEvenIfAlreadyProcessing: !1
        });
      })), this.notebookModelListenerDisposable.value = s;
    } else if (e !== this.modelReference?.object.textEditorModel.uri) {
      this.notebookModelListenerDisposable.clear(), x1(this.notebookModelReference);
      const i = await this.textModelService.createModelReference(e);
      if (this._store.isDisposed || this.abortController.signal.aborted) {
        i.dispose();
        return;
      }
      this.modelListenerDisposable.clear(), x1(this.modelReference), this.modelReference = i;
      const r = new Pt();
      r.add(sn.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), r)(() => {
        const s = this.input?.replaceRange;
        s !== void 0 && this.processor.process({
          state: {
            uri: e,
            notebookUri: void 0,
            modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? 0,
            replaceRange: {
              ...s
            }
          },
          runEvenIfAlreadyProcessing: !1
        });
      })), this.modelListenerDisposable.value = r;
    }
    this._store.isDisposed || this.abortController.signal.aborted || this.input === void 0 || (await this.processor.process({
      runEvenIfAlreadyProcessing: t.runEvenIfAlreadyProcessing,
      state: {
        uri: e,
        notebookUri: n,
        modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? this.notebookModelReference?.object.notebook.versionId ?? 0,
        replaceRange: {
          ...this.input.replaceRange
        }
      }
    }));
  }
  async blockForFinalInput(t, e) {
    return this.intent = e, this.input = t, await this.process({
      runEvenIfAlreadyProcessing: !0
    }), "useFreshItemsEvenIfNotRerankedYet";
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor();
  }
  dispose() {
    this.abortController.abort(), super.dispose(), x1(this.modelReference, this.notebookModelReference);
  }
};
deu = Ae([F(1, kr), F(2, zh), F(3, RZs), F(4, nMe)], deu), E(), Pm(), wr();
var heu = class {
  constructor(t, e, n) {
    this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.abortController = new AbortController();
  }
  async process(t, e) {
    if (this.abortController.signal.aborted) return;
    const n = [{
      intent: e,
      item: {
        case: "cmdKQuery",
        value: {
          query: t.query
        }
      }
    }];
    t.queryHistory && n.push({
      intent: e,
      item: {
        case: "cmdKQueryHistory",
        value: t.queryHistory
      }
    }), t.chatHistory && n.push({
      intent: e,
      item: {
        case: "chatHistory",
        value: {
          ...t.chatHistory,
          activeForCmdK: !0
        }
      }
    }), await this.delegate.newItems(n);
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.process(t, e);
  }
  async blockForFinalInput(t, e) {
    return await this.process(t, e), "useFreshItemsEvenIfNotRerankedYet";
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController();
  }
  dispose() {
    this.abortController.abort();
  }
};
heu = Ae([F(1, kr), F(2, zh)], heu), E(), _W(), Ve(), Pm(), wr(), qt(), Rr(), fo(), Jve(), Bf(), Js(), qc(), cCt();
var peu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.outlineModelService = i, this.languageFeaturesService = r, this.intent = void 0, this.disposableStore = new Pt(), this.abortController = new AbortController(), this.requestCancellationToken = void 0, this.initialLoadPromise = void 0, this.modelReference = void 0, this.modelListenerDisposable = this._register(new ei()), this.lastLocationData = void 0;
  }
  async handleModel(t) {
    if (this.abortController.signal.aborted) {
      console.warn("Trying to handle model after dispose. This is somewhat suspect. Ignoring.");
      return;
    }
    const e = this.lastLocationData;
    if (e === void 0) {
      console.warn("Last location data is undefined. This is bad.");
      return;
    }
    this.requestCancellationToken?.dispose(!0);
    const n = this.requestCancellationToken = new Al(),
      i = [],
      r = Math.max(1, e.replaceRange.startLineNumber - 5),
      s = Math.min(t.getLineCount(), e.replaceRange.endLineNumberExclusive + 2 - 1),
      o = new zt(r, 1, s, t.getLineMaxColumn(s));
    for (let y = o.startLineNumber; y <= o.endLineNumber; y++) {
      t.tokenization.tokenizeIfCheap(y);
      const S = t.tokenization.getLineTokens(y),
        k = S.getLineContent();
      for (let w = 0; w < S.getCount(); w++) {
        const T = S.getStartOffset(w),
          I = S.getEndOffset(w),
          A = S.getStandardTokenType(w),
          P = k.substring(T, I),
          M = S.getClassName(w),
          N = new rr(y, T + 1);
        /[a-zA-Z]/.test(P) && i.push(N);
      }
    }
    const a = new Set(),
      l = i.filter(y => {
        const S = `${t.uri.toString()}:${y.lineNumber}:${y.column}`;
        return a.has(S) ? !1 : (a.add(S), !0);
      }),
      c = y => !PII(y.range, o),
      u = this.languageFeaturesService.definitionProvider;
    let d = (await Promise.all(l.map(async y => (await mot(u, t, y, !1, n.token)).filter(c).map(k => ({
      def: k,
      position: y
    }))))).flat();
    if (n.token.isCancellationRequested) return;
    const h = this.languageFeaturesService.typeDefinitionProvider;
    let p = (await Promise.all(l.map(async y => (await gXr(h, t, y, !1, n.token)).filter(c).map(k => ({
      def: k,
      position: y
    }))))).flat();
    if (n.token.isCancellationRequested) return;
    d = d.filter(({
      def: y
    }, S, k) => S === k.findIndex(w => w.def.uri === y.uri && w.def.range.startLineNumber === y.range.startLineNumber && w.def.range.endLineNumber === y.range.endLineNumber)), p = p.filter(({
      def: y
    }, S, k) => S === k.findIndex(w => w.def.uri === y.uri && w.def.range.startLineNumber === y.range.startLineNumber && w.def.range.endLineNumber === y.range.endLineNumber));
    const f = async ({
        def: y,
        position: S
      }) => {
        let k;
        try {
          if (k = await this.textModelService.createModelReference(y.uri), k.object.textEditorModel.isTooLargeForTokenization()) return [];
          let w = y.range;
          if (w.endLineNumber - w.startLineNumber > 50 && (w = new zt(w.startLineNumber, 1, w.startLineNumber + 50, 1)), w.startLineNumber === w.endLineNumber) {
            const A = await vH.getFoldingRangeProviders(this.languageFeaturesService, k.object.textEditorModel)[0]?.provideFoldingRanges(k.object.textEditorModel, {}, n.token);
            if (A) {
              const P = A.filter(M => M.start === w.startLineNumber).sort((M, N) => N.end - N.start - (M.end - M.start))[0];
              P ? w = new zt(P.start, 1, P.end, 1) : w = new zt(w.startLineNumber - 5, 1, w.endLineNumber + 5, 1);
            }
          }
          let T = k.object.textEditorModel.getValueInRange(w);
          return T.trim().length === 0 ? [] : [new nqo({
            relativeWorkspacePath: this.workspaceContextService.asRelativePath(t.uri),
            lineNumber: S.lineNumber,
            columnNumber: S.column,
            line: t.getLineContent(S.lineNumber),
            definitionChunk: new LEr({
              relativeWorkspacePath: this.workspaceContextService.asRelativePath(y.uri),
              startLineNumber: w.startLineNumber,
              chunkContents: T
            })
          })];
        } finally {
          k?.dispose();
        }
      },
      g = (await Promise.all(d.map(f))).flat(),
      _ = (await Promise.all(p.map(f))).flat();
    if (n.token.isCancellationRequested) return;
    (await this.delegate.newItems([...g, ..._].map(y => ({
      item: {
        case: "goToDefinitionResult",
        value: y
      },
      intent: this.intent
    })))).ok() || (this.lastLocationData = void 0);
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    if (this.abortController.signal.aborted || (this.intent = e, this.lastLocationData !== void 0 && Iu.isEqual(this.lastLocationData.fileUri, t.fileUri) && this.lastLocationData.replaceRange.startLineNumber === t.replaceRange.startLineNumber && this.lastLocationData.replaceRange.endLineNumberExclusive === t.replaceRange.endLineNumberExclusive)) return;
    const n = this.lastLocationData?.fileUri !== t.fileUri;
    this.lastLocationData = {
      fileUri: t.fileUri,
      replaceRange: t.replaceRange
    }, this.initialLoadPromise === void 0 || n ? this.initialLoadPromise = (async () => {
      if (this.lastLocationData?.fileUri === void 0) {
        console.warn("File URI is undefined. This is bad.");
        return;
      }
      this.modelListenerDisposable.clear(), x1(this.modelReference), this.modelReference = await this.textModelService.createModelReference(this.lastLocationData.fileUri), await this.handleModel(this.modelReference.object.textEditorModel), this.modelListenerDisposable.value = sn.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), this.disposableStore)(() => {
        this.modelReference && this.handleModel(this.modelReference.object.textEditorModel);
      });
    })() : this.initialLoadPromise.then(() => {
      this.modelReference && this.handleModel(this.modelReference.object.textEditorModel);
    });
  }
  async blockForFinalInput(t, e) {
    if (this.intent = e, this.intent.type === rO.AUTOMATIC) return "fallBackToCachedReranked";
    {
      const n = new Promise(i => setTimeout(i, 5e3));
      return await Promise.race([this.initialLoadPromise, n]), "useFreshItemsEvenIfNotRerankedYet";
    }
  }
  freeze() {
    this.abortController.abort(), this.requestCancellationToken?.cancel();
  }
  unfreeze() {
    this.abortController = new AbortController();
  }
  dispose() {
    this.abortController.abort(), this.requestCancellationToken?.dispose(!0), x1(this.disposableStore, this.modelReference), super.dispose();
  }
};
peu = Ae([F(1, kr), F(2, zh), F(3, P0e), F(4, Dd)], peu);
function PII(t, e) {
  return !(t.startLineNumber > e.endLineNumber || t.endLineNumber < e.startLineNumber);
}
E(), Ve(), Pm(), wr(), qt(), oT(), Rr(), qu();
var meu = class {
  constructor(t, e, n, i) {
    this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.markerService = i, this.abortController = new AbortController(), this.disposableStore = new Pt(), this.intent = void 0, this.modelReference = void 0, this.modelListenerDisposable = this.disposableStore.add(new ei()), this.markerListenerDisposable = this.disposableStore.add(new ei()), this.isProcessing = !1;
  }
  getIntendedLocation(t) {
    if (this.intent?.intent.value.scope.case === "cmdkScope") {
      if (t.case === "cmd-k") return {
        fileUri: t.fileUri,
        range: t.replaceRange
      };
    } else if (this.intent?.intent.value.scope.case === "fileScope") return {
      fileUri: this.workspaceContextService.resolveRelativePath(this.intent.intent.value.scope.value.relativeWorkspacePath),
      range: this.intent.intent.value.scope.value.filterRange ? {
        startLineNumber: this.intent.intent.value.scope.value.filterRange.startLineNumber,
        endLineNumberExclusive: this.intent.intent.value.scope.value.filterRange.endLineNumberInclusive + 1
      } : void 0
    };
    this.delegate.error({
      message: "Cannot find intended scope of the lints context."
    });
  }
  isIntendedLocationAndLastProcessedLocationEqual() {
    return this.intendedLocation === void 0 && this.lastProcessedLocation === void 0 ? !0 : this.intendedLocation === void 0 || this.lastProcessedLocation === void 0 ? !1 : Iu.isEqual(this.intendedLocation.fileUri, this.lastProcessedLocation.fileUri) && this.intendedLocation.range?.startLineNumber === this.lastProcessedLocation.range?.startLineNumber && this.intendedLocation.range?.endLineNumberExclusive === this.lastProcessedLocation.range?.endLineNumberExclusive;
  }
  async finallyDo() {
    if (this.intendedLocation === void 0) return Cmt("success");
    let t = this.markerService.read({
      resource: this.intendedLocation.fileUri
    });
    if (this.intendedLocation.range !== void 0) {
      const s = this.intendedLocation.range;
      t = t.filter(o => o.startLineNumber >= s.startLineNumber && o.endLineNumber < s.endLineNumberExclusive);
    }
    this.intent && this.intent.intent.value.filterToSeverities.length > 0 && (t = t.filter(s => this.intent?.intent.value.filterToSeverities.includes(M5b(s.severity))));
    const e = this.modelReference?.object.textEditorModel.getLineCount() ?? 1,
      n = new Set();
    t.forEach(s => {
      for (let o = Math.max(1, s.startLineNumber - 3); o <= s.endLineNumber + 3 && o <= e; o++) n.add(o);
    });
    const i = Array.from(n).sort((s, o) => s - o);
    return (await this.delegate.newItems(t.length > 0 ? [{
      item: {
        case: "lints",
        value: {
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(this.intendedLocation.fileUri),
          lints: t.map(s => MII(s, this.modelReference?.object.textEditorModel)),
          contextLines: i.map(s => ({
            lineNumber: s,
            line: this.modelReference?.object.textEditorModel.getLineContent(s) ?? ""
          }))
        }
      },
      intent: this.intent
    }] : [])).ok() ? Cmt("success") : U8e("failure");
  }
  async doProcess(t) {
    if (this.abortController.signal.aborted || !t.runEvenIfAlreadyProcessing && this.isProcessing) return;
    this.isProcessing = !0;
    let e = !0;
    try {
      (await this.finallyDo()).ok() && (this.lastProcessedLocation = this.intendedLocation);
    } catch (n) {
      console.error(n), this.delegate.error({
        message: "Error processing lints context."
      }), e = !1;
    } finally {
      this.isProcessing = !1, e && !this.isIntendedLocationAndLastProcessedLocationEqual() && this.doProcess({
        runEvenIfAlreadyProcessing: !1
      });
    }
  }
  async process(t, e) {
    if (this.abortController.signal.aborted) return;
    this.markerListenerDisposable.value === void 0 && (this.markerListenerDisposable.value = this.markerService.onMarkerChanged(i => {
      this.intendedLocation !== void 0 && i.includes(this.intendedLocation.fileUri) && this.doProcess({
        runEvenIfAlreadyProcessing: !1
      });
    }));
    const n = this.getIntendedLocation(t);
    n !== void 0 && (this.intendedLocation = n, this.intendedLocation.fileUri !== this.modelReference?.object.textEditorModel.uri && (x1(this.modelReference, this.modelListenerDisposable.value), this.modelListenerDisposable.clear(), this.modelReference = await this.textModelService.createModelReference(this.intendedLocation.fileUri), this.modelListenerDisposable.value = sn.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), this.disposableStore)(() => {
      this.doProcess({
        runEvenIfAlreadyProcessing: !1
      });
    })), await this.doProcess(e));
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.intent = e, this.process(t, {
      runEvenIfAlreadyProcessing: !1
    });
  }
  async blockForFinalInput(t, e) {
    return this.intent = e, await this.process(t, {
      runEvenIfAlreadyProcessing: !0
    }), "useFreshItemsEvenIfNotRerankedYet";
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController();
  }
  dispose() {
    this.abortController.abort(), this.disposableStore.dispose(), x1(this.modelListenerDisposable, this.modelReference, this.markerListenerDisposable);
  }
};
meu = Ae([F(1, kr), F(2, zh), F(3, q3)], meu);
function M5b(t) {
  switch (t) {
    case Qu.AI:
      return D$e.AI;
    case Qu.Hint:
      return D$e.HINT;
    case Qu.Info:
      return D$e.INFO;
    case Qu.Warning:
      return D$e.WARNING;
    case Qu.Error:
      return D$e.ERROR;
    default:
      return D$e.UNSPECIFIED;
  }
}