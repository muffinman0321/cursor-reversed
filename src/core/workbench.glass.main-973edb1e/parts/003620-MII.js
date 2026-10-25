function MII(t, e) {
  let n = {
    startLineNumber: Math.max(1, Math.min(t.startLineNumber, 2147483e3)),
    startColumn: Math.max(1, Math.min(t.startColumn, 2147483e3)),
    endLineNumberInclusive: Math.max(1, Math.min(t.endLineNumber, 2147483e3)),
    endColumn: Math.max(1, Math.min(t.endColumn, 2147483e3))
  };
  return e !== void 0 && (n = {
    startLineNumber: Math.max(1, Math.min(n.startLineNumber, e.getLineCount())),
    startColumn: n.startColumn,
    endLineNumberInclusive: Math.max(1, Math.min(n.endLineNumberInclusive, e.getLineCount())),
    endColumn: n.endColumn
  }, n = {
    startLineNumber: n.startLineNumber,
    startColumn: Math.max(1, Math.min(n.startColumn, e.getLineMaxColumn(n.startLineNumber))),
    endLineNumberInclusive: n.endLineNumberInclusive,
    endColumn: Math.max(1, Math.min(n.endColumn, e.getLineMaxColumn(n.endLineNumberInclusive)))
  }), n = {
    startLineNumber: Math.max(1, Math.min(t.startLineNumber, 2147483e3)),
    startColumn: Math.max(1, Math.min(t.startColumn, 2147483e3)),
    endLineNumberInclusive: Math.max(1, Math.min(t.endLineNumber, 2147483e3)),
    endColumn: Math.max(1, Math.min(t.endColumn, 2147483e3))
  }, {
    severity: M5b(t.severity),
    message: t.message,
    range: n
  };
}
E(), _W(), wr(), jlt();
var feu = class {
  constructor(t, e, n) {
    this.delegate = t, this.fastContextService = e, this.workspaceContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.initialLoadPromise = (async () => {
      let n = await this.fastContextService.getVisibleTabs();
      if (t.case === "cmd-k") {
        const o = this.workspaceContextService.asRelativePath(t.fileUri);
        n = n.filter(a => {
          const l = a.lines[0].lineNumber,
            c = a.lines[a.lines.length - 1].lineNumber;
          return !(a.relativeWorkspacePath === o && Math.min(Math.abs(l - t.replaceRange.endLineNumberExclusive), Math.abs(c - t.replaceRange.startLineNumber)) < 100);
        });
      }
      const i = await this.fastContextService.getRecentChunks();
      n = n.filter(o => {
        const a = o.lines[0].lineNumber,
          l = o.lines[o.lines.length - 1].lineNumber,
          c = l - a + 1;
        return !i.some(d => {
          if (d.relativeWorkspacePath !== o.relativeWorkspacePath) return !1;
          const h = d.range?.startLineNumber ?? 1,
            p = d.range?.endLineNumber ?? 1;
          return Math.max(0, Math.min(l, p) - Math.max(a, h) + 1) / c > .4;
        });
      });
      const r = n.slice(0, 5);
      (await this.delegate.newItems([...r.map(o => ({
        intent: e,
        item: {
          case: "sparseFileChunk",
          value: o
        }
      }))])).ok() || this.delegate.error({
        message: "Failed to add in recent locations."
      });
    })());
  }
  async blockForFinalInput(t, e) {
    return e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : (await this.initialLoadPromise, "useFreshItemsEvenIfNotRerankedYet");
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
feu = Ae([F(1, fVe), F(2, kr)], feu), E(), _W(), wr(), jlt();
var geu = class {
  constructor(t, e, n) {
    this.delegate = t, this.fastContextService = e, this.workspaceContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.initialLoadPromise = (async () => {
      let s = await this.fastContextService.getRecentChunks(50);
      if (t.case === "cmd-k") {
        const l = this.workspaceContextService.asRelativePath(t.fileUri);
        s = s.filter(c => !(c.relativeWorkspacePath === l && Math.min(Math.abs((c.range?.startLineNumber ?? 1) - t.replaceRange.endLineNumberExclusive), Math.abs((c.range?.endLineNumber ?? 1) - t.replaceRange.startLineNumber)) < 100));
      }
      s = s.filter(l => l.contents.trim().length > 0);
      const o = s.slice(0, 5);
      (await this.delegate.newItems([...o.map(l => ({
        intent: e,
        item: {
          case: "fileChunk",
          value: {
            startLineNumber: l.range?.startLineNumber ?? 1,
            chunkContents: l.contents,
            relativeWorkspacePath: l.relativeWorkspacePath
          }
        }
      }))])).ok() || this.delegate.error({
        message: "Failed to add in recent locations."
      });
    })());
  }
  async blockForFinalInput(t, e) {
    return e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : (await this.initialLoadPromise, "useFreshItemsEvenIfNotRerankedYet");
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
geu = Ae([F(1, fVe), F(2, kr)], geu), E(), _W(), Ve(), Ja(), jlt();
var veu = class extends at {
  constructor(t, e, n) {
    super(), this.delegate = t, this.reactiveStorageService = e, this.fastContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0, this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this));
  }
  async process(t, e) {}
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.reactiveStorageRoot.createImplicitEffect(async () => {
      this.process(t, e);
    }));
  }
  async blockForFinalInput(t, e) {
    return e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : (await this.process(t, e), "useFreshItemsEvenIfNotRerankedYet");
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
veu = Ae([F(1, ia), F(2, fVe)], veu), E(), _W(), Ve(), Pm(), wr(), qt(), Rr();
var _eu = class extends at {
  constructor(t, e, n, i) {
    super(), this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.simpleChunkingService = i, this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor(), this.modelReference = void 0, this.modelListenerDisposable = this._register(new ei()), this.disposableStore = new Pt(), this.intent = void 0, this.input = void 0, this.mode = void 0;
  }
  createSimpleSerialProcessor() {
    return new ueu(t => this.run(t), this.abortController.signal, (t, e) => !Iu.isEqual(t.uri, e.uri) || t.mode !== e.mode || t.modelVersion !== e.modelVersion, t => {
      this.delegate.error({
        message: "Error processing file context."
      });
    });
  }
  async run(t) {
    if (t.aborted) return U8e("retryableFailure");
    const e = this.mode,
      n = this.intent,
      i = this.modelReference?.object.textEditorModel;
    if (e === void 0 || n === void 0 || i === void 0 || i.isDisposed()) throw new Error("IMPLEMENTATION ERROR: mode or intent is undefined!");
    let r = [];
    switch (this.mode) {
      case bz.FULL:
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
      case bz.CHUNKS:
        {
          const o = await this.simpleChunkingService.getChunks(n.intent.value.relativeWorkspacePath);
          if (o.length === 0 || o.reduce((a, l) => a + l.contents.length, 0) / o.length > 1e4) {
            const a = i.getLineCount(),
              l = 50;
            for (let c = 0; c < a; c += l) o.push({
              path: n.intent.value.relativeWorkspacePath,
              fileOutline: "",
              contents: i.getValueInRange({
                startLineNumber: c + 1,
                endLineNumber: Math.min(c + l, a),
                startColumn: 1,
                endColumn: i.getLineMaxColumn(Math.min(c + l, a))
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
      case bz.OUTLINE:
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
    return (await this.delegate.newItems(r)).ok() ? Cmt("success") : U8e("retryableFailure");
  }
  setMode() {
    this.intent?.intent.value.mode === bz.UNSPECIFIED ? this.mode = (this.modelReference?.object.textEditorModel.getValueLength() ?? 0) > 1e4 ? bz.CHUNKS : bz.FULL : this.mode = this.intent?.intent.value.mode;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.intent = e, this.input = t, this.process({
      runEvenIfAlreadyProcessing: !1
    });
  }
  async process(t) {
    if (this.abortController.signal.aborted || this.intent === void 0 || this.input === void 0) return;
    const e = this.workspaceContextService.resolveRelativePath(this.intent.intent.value.relativeWorkspacePath);
    if (e !== this.modelReference?.object.textEditorModel.uri) {
      const n = await this.textModelService.createModelReference(e);
      this.modelListenerDisposable.clear(), x1(this.modelReference), this.modelReference = n, this.modelListenerDisposable.value = sn.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), this.disposableStore)(() => {
        this.setMode(), this.processor.process({
          state: {
            uri: e,
            mode: this.mode ?? bz.FULL,
            modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? 0
          },
          runEvenIfAlreadyProcessing: !1
        });
      });
    }
    this.setMode(), await this.processor.process({
      runEvenIfAlreadyProcessing: t.runEvenIfAlreadyProcessing,
      state: {
        uri: e,
        mode: this.mode ?? bz.FULL,
        modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? 0
      }
    });
  }
  async blockForFinalInput(t, e) {
    return this.intent = e, this.input = t, e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : (await this.process({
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
    this.abortController.abort(), x1(this.disposableStore, this.modelReference), super.dispose();
  }
};
_eu = Ae([F(1, kr), F(2, zh), F(3, RZs)], _eu), E(), Pm(), wr(), E(), _W(), Ve(), Pm(), wr(), xv(), jlt();
function DII(t, e) {
  return t.resolveRelativePath(e, !1);
}
function NII(t, e) {
  const n = DII(t, e);
  return t.asRelativePath(n);
}
var dQi = class {
  constructor(t, e, n, i, r, s) {
    this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.simpleChunkingService = i, this.terminalService = r, this.fastContextService = s, this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor(), this.terminalInstance = void 0, this.disposableStore = new Pt(), this.intent = void 0, this.input = void 0, this.updateCounter = 0;
  }
  createSimpleSerialProcessor() {
    return new ueu(t => this.run(t), this.abortController.signal, (t, e) => t.instanceId !== e.instanceId || t.updateCounter !== e.updateCounter, t => {
      this.delegate.error({
        message: "Error processing terminal context."
      });
    });
  }
  async run(t) {
    if (t.aborted) return U8e("retryableFailure");
    const e = this.intent,
      n = this.terminalInstance;
    if (e === void 0 || n === void 0 || n.isDisposed) throw new Error("Bad (but not totally unexpected until we have a nonhacky version in place here): instance seems to be disposed!");
    let i = [],
      r = "";
    const s = n.xterm;
    if (s) {
      const l = e.intent.value.activeForCmdK ? s.getBufferReverseIteratorFromCursor() : s.getBufferReverseIterator();
      for (const c of l) if (r = c + `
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
          cwdRelativeWorkspacePath: NII(this.workspaceContextService, o),
          activeForCmdK: e.intent.value.activeForCmdK ?? !1,
          timestampDouble: this.fastContextService.getTimeOfLastTerminalCommand()
        }
      }
    }], (await this.delegate.newItems(i)).ok() ? Cmt("success") : U8e("retryableFailure");
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.intent = e, this.input = t, this.process({
      runEvenIfAlreadyProcessing: !1
    });
  }
  async process(t) {
    this.abortController.signal.aborted || this.intent === void 0 || this.input === void 0 || ((this.intent.intent.value.instanceId !== this.terminalInstance?.instanceId || this.terminalInstance === void 0 && this.intent.intent.value.useActiveInstanceAsFallback) && (this.intent.intent.value.instanceId === void 0 && this.intent.intent.value.useActiveInstanceAsFallback ? this.terminalInstance = this.terminalService.getActiveInstance() : this.terminalInstance = this.terminalService.getInstanceFromId(this.intent.intent.value.instanceId)), t.runEvenIfAlreadyProcessing && this.updateCounter++, await this.processor.process({
      runEvenIfAlreadyProcessing: t.runEvenIfAlreadyProcessing,
      state: {
        instanceId: this.intent.intent.value.instanceId,
        updateCounter: this.updateCounter
      }
    }));
  }
  async blockForFinalInput(t, e) {
    return this.intent = e, this.input = t, e.type === rO.AUTOMATIC && e.intent.value.activeForCmdK !== !0 ? "fallBackToCachedReranked" : (await this.process({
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
dQi = Ae([F(1, kr), F(2, zh), F(3, RZs), F(4, uy), F(5, fVe)], dQi), kt(), ta();
var beu = class {
  constructor(t, e, n, i) {
    this.delegate = t, this.workspaceContextService = e, this.textModelService = n, this.instantiationService = i, this.abortController = new AbortController(), this.terminalHandler = void 0, this.terminalHandlerUuid = void 0, this.myItems = [], this.terminalItems = [];
  }
  async processItems() {
    return await this.delegate.newItems([...this.myItems, ...this.terminalItems]);
  }
  async process(t, e) {
    if (this.abortController.signal.aborted) return;
    const n = [{
      intent: e,
      item: {
        case: "terminalCmdKQuery",
        value: {
          query: t.query
        }
      }
    }];
    t.queryHistory && n.push({
      intent: e,
      item: {
        case: "terminalCmdKQueryHistory",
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
    }), this.myItems = n, await this.processItems();
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.process(t, e), this.terminalHandler === void 0 && (this.terminalHandler = this.instantiationService.createInstance(dQi, {
      ...this.delegate,
      newItems: n => (this.terminalItems = n, this.processItems())
    }), this.terminalHandlerUuid = xi()), this.terminalHandler.update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, {
      type: e.type,
      uuid: this.terminalHandlerUuid,
      intent: {
        case: "terminalHistory",
        value: {
          instanceId: t.instanceId,
          activeForCmdK: !0
        }
      }
    });
  }
  async blockForFinalInput(t, e) {
    return this.terminalHandler === void 0 && (this.terminalHandler = this.instantiationService.createInstance(dQi, {
      ...this.delegate,
      newItems: n => (this.terminalItems = n, this.processItems())
    }), this.terminalHandlerUuid = xi()), await Promise.all([this.process(t, e), this.terminalHandler.blockForFinalInput(t, {
      type: e.type,
      uuid: this.terminalHandlerUuid,
      intent: {
        case: "terminalHistory",
        value: {
          instanceId: t.instanceId,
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
beu = Ae([F(1, kr), F(2, zh), F(3, _n)], beu), E(), _W();
var LII = class {
  constructor(t) {
    this.delegate = t, this.abortController = new AbortController();
  }
  async process(t) {
    const e = await this.delegate.newItems([{
      intent: t,
      item: {
        case: "fileChunk",
        value: {
          chunkContents: t.intent.value.text.split(`
`).slice(1, -1).join(`
`),
          relativeWorkspacePath: t.intent.value.relativeWorkspacePath,
          startLineNumber: t.intent.value.potentiallyOutOfDateRange?.startLineNumber ?? 0
        }
      }
    }]);
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.abortController.signal.aborted || this.process(e);
  }
  async blockForFinalInput(t, e) {
    return e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : (await this.process(e), "useFreshItemsEvenIfNotRerankedYet");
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
E(), _W(), wr(), jlt();
var yeu = class {
  constructor(t, e, n) {
    this.delegate = t, this.fastContextService = e, this.workspaceContextService = n, this.abortController = new AbortController(), this.registered = !1, this.initialLoadPromise = void 0;
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(t, e) {
    this.abortController.signal.aborted || this.registered || (this.registered = !0, this.initialLoadPromise = (async () => {
      const n = this.fastContextService.getCmdKQueryHistoryInAllContextSessions();
      (await this.delegate.newItems([{
        intent: e,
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
  async blockForFinalInput(t, e) {
    return e.type === rO.AUTOMATIC ? "fallBackToCachedReranked" : (await this.initialLoadPromise, "useFreshItemsEvenIfNotRerankedYet");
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
yeu = Ae([F(1, fVe), F(2, kr)], yeu);
var OII = {
  file: (t, e) => t.createInstance(_eu, e),
  cmdKCurrentFile: (t, e) => t.createInstance(deu, e),
  cmdKQueryEtc: (t, e) => t.createInstance(heu, e),
  cmdKDefinitions: (t, e) => t.createInstance(peu, e),
  documentation: (t, e) => t.createInstance(uQi, e),
  lints: (t, e) => t.createInstance(meu, e),
  codeSelection: (t, e) => t.createInstance(LII, e),
  customInstructions: (t, e) => t.createInstance(uQi, e),
  commitNotes: (t, e) => t.createInstance(uQi, e),
  visibleTabs: (t, e) => t.createInstance(feu, e),
  recentLocations: (t, e) => t.createInstance(geu, e),
  chatHistory: (t, e) => t.createInstance(veu, e),
  terminalCmdKDefaults: (t, e) => t.createInstance(beu, e),
  terminalHistory: (t, e) => t.createInstance(dQi, e),
  lspSubgraph: (t, e) => t.createInstance(uQi, e),
  diffHistory: (t, e) => t.createInstance(uQi, e),
  pastCmdkMessagesInDiffSessions: (t, e) => t.createInstance(yeu, e)
};
_i(), FPi(), E(), _W(), yy();
async function FII(t) {
  const e = new Toi(t).toJson(),
    n = Seu(e);
  return await d9t(JSON.stringify(n));
}
function BII(t) {
  const e = new Toi(t).toJson(),
    n = JSON.stringify(e).length,
    i = n < 8e5;
  return i || console.warn("context item is too big! we are filtering it out " + n), i;
}
function Seu(t) {
  return typeof t != "object" || t === null ? t : Array.isArray(t) ? t.map(Seu) : Object.keys(t).sort((e, n) => e < n ? -1 : e > n ? 1 : 0).reduce((e, n) => (e[n] = Seu(t[n]), e), {});
}
D1(), fT(), NPi(), wr(), x2();
var D5b = !0;
D5b = !1;