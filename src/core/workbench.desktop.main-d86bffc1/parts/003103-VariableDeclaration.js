var KPa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.outlineModelService = i, this.languageFeaturesService = r, this.intent = void 0, this.disposableStore = new We(), this.abortController = new AbortController(), this.requestCancellationToken = void 0, this.initialLoadPromise = void 0, this.modelReference = void 0, this.modelListenerDisposable = this._register(new on()), this.lastLocationData = void 0;
  }
  async handleModel(e) {
    if (this.abortController.signal.aborted) {
      console.warn("Trying to handle model after dispose. This is somewhat suspect. Ignoring.");
      return;
    }
    const t = this.lastLocationData;
    if (t === void 0) {
      console.warn("Last location data is undefined. This is bad.");
      return;
    }
    this.requestCancellationToken?.dispose(!0);
    const n = this.requestCancellationToken = new So(),
      i = [],
      r = Math.max(1, t.replaceRange.startLineNumber - 5),
      s = Math.min(e.getLineCount(), t.replaceRange.endLineNumberExclusive + 2 - 1),
      o = new _t(r, 1, s, e.getLineMaxColumn(s));
    for (let w = o.startLineNumber; w <= o.endLineNumber; w++) {
      e.tokenization.tokenizeIfCheap(w);
      const E = e.tokenization.getLineTokens(w),
        x = E.getLineContent();
      for (let A = 0; A < E.getCount(); A++) {
        const M = E.getStartOffset(A),
          D = E.getEndOffset(A),
          L = E.getStandardTokenType(A),
          O = x.substring(M, D),
          F = E.getClassName(A),
          H = new Yn(w, M + 1);
        /[a-zA-Z]/.test(O) && i.push(H);
      }
    }
    const a = new Set(),
      c = i.filter(w => {
        const E = `${e.uri.toString()}:${w.lineNumber}:${w.column}`;
        return a.has(E) ? !1 : (a.add(E), !0);
      }),
      l = w => !HDk(w.range, o),
      u = this.languageFeaturesService.definitionProvider;
    let h = (await Promise.all(c.map(async w => (await s8e(u, e, w, !1, n.token)).filter(l).map(x => ({
      def: x,
      position: w
    }))))).flat();
    if (n.token.isCancellationRequested) return;
    const p = this.languageFeaturesService.typeDefinitionProvider;
    let g = (await Promise.all(c.map(async w => (await fHi(p, e, w, !1, n.token)).filter(l).map(x => ({
      def: x,
      position: w
    }))))).flat();
    if (n.token.isCancellationRequested) return;
    h = h.filter(({
      def: w
    }, E, x) => E === x.findIndex(A => A.def.uri === w.uri && A.def.range.startLineNumber === w.range.startLineNumber && A.def.range.endLineNumber === w.range.endLineNumber)), g = g.filter(({
      def: w
    }, E, x) => E === x.findIndex(A => A.def.uri === w.uri && A.def.range.startLineNumber === w.range.startLineNumber && A.def.range.endLineNumber === w.range.endLineNumber));
    const f = async ({
        def: w,
        position: E
      }) => {
        let x;
        try {
          if (x = await this.textModelService.createModelReference(w.uri), x.object.textEditorModel.isTooLargeForTokenization()) return [];
          let A = w.range;
          if (A.endLineNumber - A.startLineNumber > 50 && (A = new _t(A.startLineNumber, 1, A.startLineNumber + 50, 1)), A.startLineNumber === A.endLineNumber) {
            const L = await T9.getFoldingRangeProviders(this.languageFeaturesService, x.object.textEditorModel)[0]?.provideFoldingRanges(x.object.textEditorModel, {}, n.token);
            if (L) {
              const O = L.filter(F => F.start === A.startLineNumber).sort((F, H) => H.end - H.start - (F.end - F.start))[0];
              O ? A = new _t(O.start, 1, O.end, 1) : A = new _t(A.startLineNumber - 5, 1, A.endLineNumber + 5, 1);
            }
          }
          let M = x.object.textEditorModel.getValueInRange(A);
          return M.trim().length === 0 ? [] : [new jio({
            relativeWorkspacePath: this.workspaceContextService.asRelativePath(e.uri),
            lineNumber: E.lineNumber,
            columnNumber: E.column,
            line: e.getLineContent(E.lineNumber),
            definitionChunk: new Uji({
              relativeWorkspacePath: this.workspaceContextService.asRelativePath(w.uri),
              startLineNumber: A.startLineNumber,
              chunkContents: M
            })
          })];
        } finally {
          x?.dispose();
        }
      },
      v = (await Promise.all(h.map(f))).flat(),
      b = (await Promise.all(g.map(f))).flat();
    if (n.token.isCancellationRequested) return;
    (await this.delegate.newItems([...v, ...b].map(w => ({
      item: {
        case: "goToDefinitionResult",
        value: w
      },
      intent: this.intent
    })))).ok() || (this.lastLocationData = void 0);
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    if (this.abortController.signal.aborted || (this.intent = t, this.lastLocationData !== void 0 && Sl.isEqual(this.lastLocationData.fileUri, e.fileUri) && this.lastLocationData.replaceRange.startLineNumber === e.replaceRange.startLineNumber && this.lastLocationData.replaceRange.endLineNumberExclusive === e.replaceRange.endLineNumberExclusive)) return;
    const n = this.lastLocationData?.fileUri !== e.fileUri;
    this.lastLocationData = {
      fileUri: e.fileUri,
      replaceRange: e.replaceRange
    }, this.initialLoadPromise === void 0 || n ? this.initialLoadPromise = (async () => {
      if (this.lastLocationData?.fileUri === void 0) {
        console.warn("File URI is undefined. This is bad.");
        return;
      }
      this.modelListenerDisposable.clear(), Mk(this.modelReference), this.modelReference = await this.textModelService.createModelReference(this.lastLocationData.fileUri), await this.handleModel(this.modelReference.object.textEditorModel), this.modelListenerDisposable.value = It.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), this.disposableStore)(() => {
        this.modelReference && this.handleModel(this.modelReference.object.textEditorModel);
      });
    })() : this.initialLoadPromise.then(() => {
      this.modelReference && this.handleModel(this.modelReference.object.textEditorModel);
    });
  }
  async blockForFinalInput(e, t) {
    if (this.intent = t, this.intent.type === LR.AUTOMATIC) return "fallBackToCachedReranked";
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
    this.abortController.abort(), this.requestCancellationToken?.dispose(!0), Mk(this.disposableStore, this.modelReference), super.dispose();
  }
};
KPa = re([C(1, ei), C(2, wc), C(3, Tse), C(4, sl)], KPa);
function HDk(e, t) {
  return !(e.startLineNumber > t.endLineNumber || e.endLineNumber < t.startLineNumber);
}
I(), we(), jl(), di(), Ct(), W_(), Ui(), Su();
var YPa = class {
  constructor(e, t, n, i) {
    this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.markerService = i, this.abortController = new AbortController(), this.disposableStore = new We(), this.intent = void 0, this.modelReference = void 0, this.modelListenerDisposable = this.disposableStore.add(new on()), this.markerListenerDisposable = this.disposableStore.add(new on()), this.isProcessing = !1;
  }
  getIntendedLocation(e) {
    if (this.intent?.intent.value.scope.case === "cmdkScope") {
      if (e.case === "cmd-k") return {
        fileUri: e.fileUri,
        range: e.replaceRange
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
    return this.intendedLocation === void 0 && this.lastProcessedLocation === void 0 ? !0 : this.intendedLocation === void 0 || this.lastProcessedLocation === void 0 ? !1 : Sl.isEqual(this.intendedLocation.fileUri, this.lastProcessedLocation.fileUri) && this.intendedLocation.range?.startLineNumber === this.lastProcessedLocation.range?.startLineNumber && this.intendedLocation.range?.endLineNumberExclusive === this.lastProcessedLocation.range?.endLineNumberExclusive;
  }
  async finallyDo() {
    if (this.intendedLocation === void 0) return Mje("success");
    let e = this.markerService.read({
      resource: this.intendedLocation.fileUri
    });
    if (this.intendedLocation.range !== void 0) {
      const s = this.intendedLocation.range;
      e = e.filter(o => o.startLineNumber >= s.startLineNumber && o.endLineNumber < s.endLineNumberExclusive);
    }
    this.intent && this.intent.intent.value.filterToSeverities.length > 0 && (e = e.filter(s => this.intent?.intent.value.filterToSeverities.includes(K5m(s.severity))));
    const t = this.modelReference?.object.textEditorModel.getLineCount() ?? 1,
      n = new Set();
    e.forEach(s => {
      for (let o = Math.max(1, s.startLineNumber - 3); o <= s.endLineNumber + 3 && o <= t; o++) n.add(o);
    });
    const i = Array.from(n).sort((s, o) => s - o);
    return (await this.delegate.newItems(e.length > 0 ? [{
      item: {
        case: "lints",
        value: {
          relativeWorkspacePath: this.workspaceContextService.asRelativePath(this.intendedLocation.fileUri),
          lints: e.map(s => WDk(s, this.modelReference?.object.textEditorModel)),
          contextLines: i.map(s => ({
            lineNumber: s,
            line: this.modelReference?.object.textEditorModel.getLineContent(s) ?? ""
          }))
        }
      },
      intent: this.intent
    }] : [])).ok() ? Mje("success") : Dxe("failure");
  }
  async doProcess(e) {
    if (this.abortController.signal.aborted || !e.runEvenIfAlreadyProcessing && this.isProcessing) return;
    this.isProcessing = !0;
    let t = !0;
    try {
      (await this.finallyDo()).ok() && (this.lastProcessedLocation = this.intendedLocation);
    } catch (n) {
      console.error(n), this.delegate.error({
        message: "Error processing lints context."
      }), t = !1;
    } finally {
      this.isProcessing = !1, t && !this.isIntendedLocationAndLastProcessedLocationEqual() && this.doProcess({
        runEvenIfAlreadyProcessing: !1
      });
    }
  }
  async process(e, t) {
    if (this.abortController.signal.aborted) return;
    this.markerListenerDisposable.value === void 0 && (this.markerListenerDisposable.value = this.markerService.onMarkerChanged(i => {
      this.intendedLocation !== void 0 && i.includes(this.intendedLocation.fileUri) && this.doProcess({
        runEvenIfAlreadyProcessing: !1
      });
    }));
    const n = this.getIntendedLocation(e);
    n !== void 0 && (this.intendedLocation = n, this.intendedLocation.fileUri !== this.modelReference?.object.textEditorModel.uri && (Mk(this.modelReference, this.modelListenerDisposable.value), this.modelListenerDisposable.clear(), this.modelReference = await this.textModelService.createModelReference(this.intendedLocation.fileUri), this.modelListenerDisposable.value = It.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), this.disposableStore)(() => {
      this.doProcess({
        runEvenIfAlreadyProcessing: !1
      });
    })), await this.doProcess(t));
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.intent = t, this.process(e, {
      runEvenIfAlreadyProcessing: !1
    });
  }
  async blockForFinalInput(e, t) {
    return this.intent = t, await this.process(e, {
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
    this.abortController.abort(), this.disposableStore.dispose(), Mk(this.modelListenerDisposable, this.modelReference, this.markerListenerDisposable);
  }
};
YPa = re([C(1, ei), C(2, wc), C(3, tT)], YPa);
function K5m(e) {
  switch (e) {
    case ac.AI:
      return iDe.AI;
    case ac.Hint:
      return iDe.HINT;
    case ac.Info:
      return iDe.INFO;
    case ac.Warning:
      return iDe.WARNING;
    case ac.Error:
      return iDe.ERROR;
    default:
      return iDe.UNSPECIFIED;
  }
}
function WDk(e, t) {
  let n = {
    startLineNumber: Math.max(1, Math.min(e.startLineNumber, 2147483e3)),
    startColumn: Math.max(1, Math.min(e.startColumn, 2147483e3)),
    endLineNumberInclusive: Math.max(1, Math.min(e.endLineNumber, 2147483e3)),
    endColumn: Math.max(1, Math.min(e.endColumn, 2147483e3))
  };
  return t !== void 0 && (n = {
    startLineNumber: Math.max(1, Math.min(n.startLineNumber, t.getLineCount())),
    startColumn: n.startColumn,
    endLineNumberInclusive: Math.max(1, Math.min(n.endLineNumberInclusive, t.getLineCount())),
    endColumn: n.endColumn
  }, n = {
    startLineNumber: n.startLineNumber,
    startColumn: Math.max(1, Math.min(n.startColumn, t.getLineMaxColumn(n.startLineNumber))),
    endLineNumberInclusive: n.endLineNumberInclusive,
    endColumn: Math.max(1, Math.min(n.endColumn, t.getLineMaxColumn(n.endLineNumberInclusive)))
  }), n = {
    startLineNumber: Math.max(1, Math.min(e.startLineNumber, 2147483e3)),
    startColumn: Math.max(1, Math.min(e.startColumn, 2147483e3)),
    endLineNumberInclusive: Math.max(1, Math.min(e.endLineNumber, 2147483e3)),
    endColumn: Math.max(1, Math.min(e.endColumn, 2147483e3))
  }, {
    severity: K5m(e.severity),
    message: e.message,
    range: n
  };
}
I(), i4(), di(), F$e();
var XPa = class {
  constructor(e, t, n) {
    this.delegate = e, this.fastContextService = t, this.workspaceContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.initialLoadPromise = (async () => {
      let n = await this.fastContextService.getVisibleTabs();
      if (e.case === "cmd-k") {
        const o = this.workspaceContextService.asRelativePath(e.fileUri);
        n = n.filter(a => {
          const c = a.lines[0].lineNumber,
            l = a.lines[a.lines.length - 1].lineNumber;
          return !(a.relativeWorkspacePath === o && Math.min(Math.abs(c - e.replaceRange.endLineNumberExclusive), Math.abs(l - e.replaceRange.startLineNumber)) < 100);
        });
      }
      const i = await this.fastContextService.getRecentChunks();
      n = n.filter(o => {
        const a = o.lines[0].lineNumber,
          c = o.lines[o.lines.length - 1].lineNumber,
          l = c - a + 1;
        return !i.some(h => {
          if (h.relativeWorkspacePath !== o.relativeWorkspacePath) return !1;
          const p = h.range?.startLineNumber ?? 1,
            g = h.range?.endLineNumber ?? 1;
          return Math.max(0, Math.min(c, g) - Math.max(a, p) + 1) / l > .4;
        });
      });
      const r = n.slice(0, 5);
      (await this.delegate.newItems([...r.map(o => ({
        intent: t,
        item: {
          case: "sparseFileChunk",
          value: o
        }
      }))])).ok() || this.delegate.error({
        message: "Failed to add in recent locations."
      });
    })());
  }
  async blockForFinalInput(e, t) {
    return t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : (await this.initialLoadPromise, "useFreshItemsEvenIfNotRerankedYet");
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
XPa = re([C(1, o2e), C(2, ei)], XPa), I(), i4(), di(), F$e();
var ZPa = class {
  constructor(e, t, n) {
    this.delegate = e, this.fastContextService = t, this.workspaceContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.initialLoadPromise = (async () => {
      let s = await this.fastContextService.getRecentChunks(50);
      if (e.case === "cmd-k") {
        const c = this.workspaceContextService.asRelativePath(e.fileUri);
        s = s.filter(l => !(l.relativeWorkspacePath === c && Math.min(Math.abs((l.range?.startLineNumber ?? 1) - e.replaceRange.endLineNumberExclusive), Math.abs((l.range?.endLineNumber ?? 1) - e.replaceRange.startLineNumber)) < 100));
      }
      s = s.filter(c => c.contents.trim().length > 0);
      const o = s.slice(0, 5);
      (await this.delegate.newItems([...o.map(c => ({
        intent: t,
        item: {
          case: "fileChunk",
          value: {
            startLineNumber: c.range?.startLineNumber ?? 1,
            chunkContents: c.contents,
            relativeWorkspacePath: c.relativeWorkspacePath
          }
        }
      }))])).ok() || this.delegate.error({
        message: "Failed to add in recent locations."
      });
    })());
  }
  async blockForFinalInput(e, t) {
    return t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : (await this.initialLoadPromise, "useFreshItemsEvenIfNotRerankedYet");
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
ZPa = re([C(1, o2e), C(2, ei)], ZPa), I(), i4(), we(), Na(), F$e();
var QPa = class extends Ee {
  constructor(e, t, n) {
    super(), this.delegate = e, this.reactiveStorageService = t, this.fastContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0, this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this));
  }
  async process(e, t) {}
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.reactiveStorageRoot.createImplicitEffect(async () => {
      this.process(e, t);
    }));
  }
  async blockForFinalInput(e, t) {
    return t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : (await this.process(e, t), "useFreshItemsEvenIfNotRerankedYet");
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController();
  }
  dispose() {
    super.dispose(), this.abortController.abort();
  }
};
QPa = re([C(1, Co), C(2, o2e)], QPa), I(), i4(), we(), jl(), di(), Ct(), Ui();
var JPa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.simpleChunkingService = i, this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor(), this.modelReference = void 0, this.modelListenerDisposable = this._register(new on()), this.disposableStore = new We(), this.intent = void 0, this.input = void 0, this.mode = void 0;
  }
  createSimpleSerialProcessor() {
    return new VPa(e => this.run(e), this.abortController.signal, (e, t) => !Sl.isEqual(e.uri, t.uri) || e.mode !== t.mode || e.modelVersion !== t.modelVersion, e => {
      this.delegate.error({
        message: "Error processing file context."
      });
    });
  }
  async run(e) {
    if (e.aborted) return Dxe("retryableFailure");
    const t = this.mode,
      n = this.intent,
      i = this.modelReference?.object.textEditorModel;
    if (t === void 0 || n === void 0 || i === void 0 || i.isDisposed()) throw new Error("IMPLEMENTATION ERROR: mode or intent is undefined!");
    let r = [];
    switch (this.mode) {
      case f8.FULL:
        r = [{
          intent: this.intent,
          item: {
            case: "fileChunk",
            value: {
              relativeWorkspacePath: n.intent.value.relativeWorkspacePath,
              chunkContents: i.getValue(),
              startLineNumber: 1
            }
          }
        }];
        break;
      case f8.CHUNKS:
        {
          const o = await this.simpleChunkingService.getChunks(n.intent.value.relativeWorkspacePath);
          if (o.length === 0 || o.reduce((a, c) => a + c.contents.length, 0) / o.length > 1e4) {
            const a = i.getLineCount(),
              c = 50;
            for (let l = 0; l < a; l += c) o.push({
              path: n.intent.value.relativeWorkspacePath,
              fileOutline: "",
              contents: i.getValueInRange({
                startLineNumber: l + 1,
                endLineNumber: Math.min(l + c, a),
                startColumn: 1,
                endColumn: i.getLineMaxColumn(Math.min(l + c, a))
              })
            });
          }
          r = o.map(a => ({
            intent: this.intent,
            item: {
              case: "fileChunk",
              value: {
                relativeWorkspacePath: n.intent.value.relativeWorkspacePath,
                chunkContents: a.contents,
                startLineNumber: 1
              }
            }
          }));
          break;
        }
      case f8.OUTLINE:
        {
          let o = await this.simpleChunkingService.getLanguageModelOutline(n.intent.value.relativeWorkspacePath);
          o || (o = "<no outline available>"), r = [{
            intent: this.intent,
            item: {
              case: "outlineChunk",
              value: {
                relativeWorkspacePath: n.intent.value.relativeWorkspacePath,
                contents: o,
                fullRange: {
                  startLineNumber: 1,
                  endLineNumberInclusive: i.getLineCount()
                }
              }
            }
          }];
          break;
        }
      default:
        throw new Error("IMPLEMENTATION ERROR: Unknown mode!");
    }
    return (await this.delegate.newItems(r)).ok() ? Mje("success") : Dxe("retryableFailure");
  }
  setMode() {
    this.intent?.intent.value.mode === f8.UNSPECIFIED ? this.mode = (this.modelReference?.object.textEditorModel.getValueLength() ?? 0) > 1e4 ? f8.CHUNKS : f8.FULL : this.mode = this.intent?.intent.value.mode;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.intent = t, this.input = e, this.process({
      runEvenIfAlreadyProcessing: !1
    });
  }
  async process(e) {
    if (this.abortController.signal.aborted || this.intent === void 0 || this.input === void 0) return;
    const t = this.workspaceContextService.resolveRelativePath(this.intent.intent.value.relativeWorkspacePath);
    if (t !== this.modelReference?.object.textEditorModel.uri) {
      const n = await this.textModelService.createModelReference(t);
      this.modelListenerDisposable.clear(), Mk(this.modelReference), this.modelReference = n, this.modelListenerDisposable.value = It.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), this.disposableStore)(() => {
        this.setMode(), this.processor.process({
          state: {
            uri: t,
            mode: this.mode ?? f8.FULL,
            modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? 0
          },
          runEvenIfAlreadyProcessing: !1
        });
      });
    }
    this.setMode(), await this.processor.process({
      runEvenIfAlreadyProcessing: e.runEvenIfAlreadyProcessing,
      state: {
        uri: t,
        mode: this.mode ?? f8.FULL,
        modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? 0
      }
    });
  }
  async blockForFinalInput(e, t) {
    return this.intent = t, this.input = e, t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : (await this.process({
      runEvenIfAlreadyProcessing: !0
    }), "useFreshItemsEvenIfNotRerankedYet");
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor();
  }
  dispose() {
    this.abortController.abort(), Mk(this.disposableStore, this.modelReference), super.dispose();
  }
};
JPa = re([C(1, ei), C(2, wc), C(3, UAr)], JPa), I(), jl(), di(), I(), i4(), we(), jl(), di(), rg(), F$e();
function GDk(e, t) {
  return e.resolveRelativePath(t, !1);
}
function jDk(e, t) {
  const n = GDk(e, t);
  return e.asRelativePath(n);
}
var yJn = class {
  constructor(e, t, n, i, r, s) {
    this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.simpleChunkingService = i, this.terminalService = r, this.fastContextService = s, this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor(), this.terminalInstance = void 0, this.disposableStore = new We(), this.intent = void 0, this.input = void 0, this.updateCounter = 0;
  }
  createSimpleSerialProcessor() {
    return new VPa(e => this.run(e), this.abortController.signal, (e, t) => e.instanceId !== t.instanceId || e.updateCounter !== t.updateCounter, e => {
      this.delegate.error({
        message: "Error processing terminal context."
      });
    });
  }
  async run(e) {
    if (e.aborted) return Dxe("retryableFailure");
    const t = this.intent,
      n = this.terminalInstance;
    if (t === void 0 || n === void 0 || n.isDisposed) throw new Error("Bad (but not totally unexpected until we have a nonhacky version in place here): instance seems to be disposed!");
    let i = [],
      r = "";
    const s = n.xterm;
    if (s) {
      const c = t.intent.value.activeForCmdK ? s.getBufferReverseIteratorFromCursor() : s.getBufferReverseIterator();
      for (const l of c) if (r = l + `
` + r, r.length > 1e4) break;
    }
    const o = await n.getCwd();
    return i = [{
      intent: this.intent,
      item: {
        case: "terminalHistory",
        value: {
          history: r,
          cwdFull: o,
          cwdRelativeWorkspacePath: jDk(this.workspaceContextService, o),
          activeForCmdK: t.intent.value.activeForCmdK ?? !1,
          timestampDouble: this.fastContextService.getTimeOfLastTerminalCommand()
        }
      }
    }], (await this.delegate.newItems(i)).ok() ? Mje("success") : Dxe("retryableFailure");
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.intent = t, this.input = e, this.process({
      runEvenIfAlreadyProcessing: !1
    });
  }
  async process(e) {
    this.abortController.signal.aborted || this.intent === void 0 || this.input === void 0 || ((this.intent.intent.value.instanceId !== this.terminalInstance?.instanceId || this.terminalInstance === void 0 && this.intent.intent.value.useActiveInstanceAsFallback) && (this.intent.intent.value.instanceId === void 0 && this.intent.intent.value.useActiveInstanceAsFallback ? this.terminalInstance = this.terminalService.getActiveInstance() : this.terminalInstance = this.terminalService.getInstanceFromId(this.intent.intent.value.instanceId)), e.runEvenIfAlreadyProcessing && this.updateCounter++, await this.processor.process({
      runEvenIfAlreadyProcessing: e.runEvenIfAlreadyProcessing,
      state: {
        instanceId: this.intent.intent.value.instanceId,
        updateCounter: this.updateCounter
      }
    }));
  }
  async blockForFinalInput(e, t) {
    return this.intent = t, this.input = e, t.type === LR.AUTOMATIC && t.intent.value.activeForCmdK !== !0 ? "fallBackToCachedReranked" : (await this.process({
      runEvenIfAlreadyProcessing: !0
    }), "useFreshItemsEvenIfNotRerankedYet");
  }
  freeze() {
    this.abortController.abort();
  }
  unfreeze() {
    this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor();
  }
  dispose() {
    this.abortController.abort(), this.disposableStore.dispose();
  }
};
yJn = re([C(1, ei), C(2, wc), C(3, UAr), C(4, Af), C(5, o2e)], yJn), nt(), eo();
var eLa = class {
  constructor(e, t, n, i) {
    this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.instantiationService = i, this.abortController = new AbortController(), this.terminalHandler = void 0, this.terminalHandlerUuid = void 0, this.myItems = [], this.terminalItems = [];
  }
  async processItems() {
    return await this.delegate.newItems([...this.myItems, ...this.terminalItems]);
  }
  async process(e, t) {
    if (this.abortController.signal.aborted) return;
    const n = [{
      intent: t,
      item: {
        case: "terminalCmdKQuery",
        value: {
          query: e.query
        }
      }
    }];
    e.queryHistory && n.push({
      intent: t,
      item: {
        case: "terminalCmdKQueryHistory",
        value: e.queryHistory
      }
    }), e.chatHistory && n.push({
      intent: t,
      item: {
        case: "chatHistory",
        value: {
          ...e.chatHistory,
          activeForCmdK: !0
        }
      }
    }), this.myItems = n, await this.processItems();
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.process(e, t), this.terminalHandler === void 0 && (this.terminalHandler = this.instantiationService.createInstance(yJn, {
      ...this.delegate,
      newItems: n => (this.terminalItems = n, this.processItems())
    }), this.terminalHandlerUuid = zn()), this.terminalHandler.update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, {
      type: t.type,
      uuid: this.terminalHandlerUuid,
      intent: {
        case: "terminalHistory",
        value: {
          instanceId: e.instanceId,
          activeForCmdK: !0
        }
      }
    });
  }
  async blockForFinalInput(e, t) {
    return this.terminalHandler === void 0 && (this.terminalHandler = this.instantiationService.createInstance(yJn, {
      ...this.delegate,
      newItems: n => (this.terminalItems = n, this.processItems())
    }), this.terminalHandlerUuid = zn()), await Promise.all([this.process(e, t), this.terminalHandler.blockForFinalInput(e, {
      type: t.type,
      uuid: this.terminalHandlerUuid,
      intent: {
        case: "terminalHistory",
        value: {
          instanceId: e.instanceId,
          activeForCmdK: !0
        }
      }
    })]), "useFreshItemsEvenIfNotRerankedYet";
  }
  freeze() {
    this.abortController.abort(), this.terminalHandler?.freeze();
  }
  unfreeze() {
    this.abortController = new AbortController(), this.terminalHandler?.unfreeze();
  }
  dispose() {
    this.abortController.abort(), this.terminalHandler?.dispose();
  }
};
eLa = re([C(1, ei), C(2, wc), C(3, wt)], eLa), I(), i4();
var VDk = class {
  constructor(e) {
    this.delegate = e, this.abortController = new AbortController();
  }
  async process(e) {
    const t = await this.delegate.newItems([{
      intent: e,
      item: {
        case: "fileChunk",
        value: {
          chunkContents: e.intent.value.text.split(`
`).slice(1, -1).join(`
`),
          relativeWorkspacePath: e.intent.value.relativeWorkspacePath,
          startLineNumber: e.intent.value.potentiallyOutOfDateRange?.startLineNumber ?? 0
        }
      }
    }]);
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.abortController.signal.aborted || this.process(t);
  }
  async blockForFinalInput(e, t) {
    return t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : (await this.process(t), "useFreshItemsEvenIfNotRerankedYet");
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
I(), i4(), di(), F$e();
var tLa = class {
  constructor(e, t, n) {
    this.delegate = e, this.fastContextService = t, this.workspaceContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.initialLoadPromise = (async () => {
      const n = this.fastContextService.getCmdKQueryHistoryInAllContextSessions();
      (await this.delegate.newItems([{
        intent: t,
        item: {
          case: "cmdKQueryHistoryInDiffSession",
          value: {
            pastCmdkQueries: n,
            currTimestampDouble: Date.now()
          }
        }
      }])).ok() || this.delegate.error({
        message: "Failed to add in past cmdk messages."
      });
    })());
  }
  async blockForFinalInput(e, t) {
    return t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : (await this.initialLoadPromise, "useFreshItemsEvenIfNotRerankedYet");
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
tLa = re([C(1, o2e), C(2, ei)], tLa);
var qDk = {
  file: (e, t) => e.createInstance(JPa, t),
  cmdKCurrentFile: (e, t) => e.createInstance(qPa, t),
  cmdKQueryEtc: (e, t) => e.createInstance(zPa, t),
  cmdKDefinitions: (e, t) => e.createInstance(KPa, t),
  documentation: (e, t) => e.createInstance(bJn, t),
  lints: (e, t) => e.createInstance(YPa, t),
  codeSelection: (e, t) => e.createInstance(VDk, t),
  customInstructions: (e, t) => e.createInstance(bJn, t),
  commitNotes: (e, t) => e.createInstance(bJn, t),
  visibleTabs: (e, t) => e.createInstance(XPa, t),
  recentLocations: (e, t) => e.createInstance(ZPa, t),
  chatHistory: (e, t) => e.createInstance(QPa, t),
  terminalCmdKDefaults: (e, t) => e.createInstance(eLa, t),
  terminalHistory: (e, t) => e.createInstance(yJn, t),
  lspSubgraph: (e, t) => e.createInstance(bJn, t),
  diffHistory: (e, t) => e.createInstance(bJn, t),
  pastCmdkMessagesInDiffSessions: (e, t) => e.createInstance(tLa, t)
};
ti(), OYt(), I(), i4(), t_();
async function zDk(e) {
  const t = new M2n(e).toJson(),
    n = nLa(t);
  return await fgt(JSON.stringify(n));
}
function KDk(e) {
  const t = new M2n(e).toJson(),
    n = JSON.stringify(t).length,
    i = n < 8e5;
  return i || console.warn("context item is too big! we are filtering it out " + n), i;
}
function nLa(e) {
  return typeof e != "object" || e === null ? e : Array.isArray(e) ? e.map(nLa) : Object.keys(e).sort((t, n) => t < n ? -1 : t > n ? 1 : 0).reduce((t, n) => (t[n] = nLa(e[n]), t), {});
}
zy(), Cw(), jar(), di(), H2();
var Y5m = !0;
Y5m = !1;