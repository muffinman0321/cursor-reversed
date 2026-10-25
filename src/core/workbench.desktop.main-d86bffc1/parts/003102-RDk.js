function RDk(e) {
  const t = xr(),
    n = He(() => e.item);
  return _e(Dt, {
    get when() {
      return Wr(() => !!(n() && n().cppReportEvent))() && n();
    },
    children: i => _e(XT, {
      get children() {
        return _e(Gd, {
          get when() {
            return i().cppReportEvent;
          },
          children: r => {
            const s = r();
            return (() => {
              var o = xDk();
              return o.style.setProperty("background", "var(--vscode-editor-background)"), o.style.setProperty("border", "1px solid var(--vscode-widget-border)"), o.style.setProperty("border-radius", "10px"), o.style.setProperty("box-shadow", "0 0 8px 2px var(--vscode-widget-shadow)"), o.style.setProperty("z-index", "1000"), o.style.setProperty("width", "100%"), o.style.setProperty("box-sizing", "border-box"), o.style.setProperty("font-family", "var(--monaco-monospace-font)"), o.style.setProperty("font-size", "12px"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("cursor", "not-allowed"), o.style.setProperty("height", "100%"), Fe(o, _e(V8, {
                scrollingDirection: "vertical",
                style: {
                  height: "100%"
                },
                get children() {
                  var a = IDk(),
                    c = a.firstChild,
                    l = c.firstChild,
                    u = l.nextSibling,
                    h = u.firstChild,
                    p = c.nextSibling,
                    g = p.firstChild,
                    f = g.firstChild,
                    v = f.firstChild,
                    b = v.nextSibling,
                    y = b.nextSibling,
                    w = y.nextSibling,
                    E = f.nextSibling,
                    x = E.firstChild,
                    A = x.nextSibling,
                    M = A.nextSibling,
                    D = M.nextSibling,
                    L = E.nextSibling,
                    O = L.firstChild,
                    F = O.nextSibling,
                    H = F.nextSibling,
                    B = H.nextSibling,
                    G = g.nextSibling,
                    j = G.firstChild,
                    q = j.nextSibling;
                  return a.style.setProperty("padding", "6px"), a.style.setProperty("display", "flex"), a.style.setProperty("flex-direction", "column"), a.style.setProperty("gap", "8px"), c.style.setProperty("display", "flex"), c.style.setProperty("justify-content", "space-between"), c.style.setProperty("align-items", "center"), l.style.setProperty("color", "var(--vscode-textLink-foreground)"), Fe(l, () => s.modelName), u.style.setProperty("display", "flex"), u.style.setProperty("gap", "12px"), u.style.setProperty("align-items", "center"), h.style.setProperty("opacity", "0.7"), Fe(h, () => LKi(s.timestamp)), p.style.setProperty("display", "flex"), p.style.setProperty("flex-direction", "column"), p.style.setProperty("gap", "4px"), g.style.setProperty("display", "flex"), g.style.setProperty("gap", "16px"), g.style.setProperty("font-size", "12px"), g.style.setProperty("font-family", "var(--monaco-monospace-font)"), g.style.setProperty("opacity", "0.8"), v.style.setProperty("opacity", "0.7"), Fe(f, () => s.metrics.timeToFirstToken.toFixed(0), y), x.style.setProperty("opacity", "0.7"), Fe(E, () => s.metrics.serverTimeToFirstToken.toFixed(0), M), O.style.setProperty("opacity", "0.7"), Fe(L, () => s.metrics.totalTime.toFixed(0), H), j.style.setProperty("opacity", "0.7"), Fe(G, () => s.requestId, null), Fe(a, _e(Dt, {
                    get when() {
                      return s.debugInfo?.modelOutput;
                    },
                    get children() {
                      var z = TDk(),
                        Y = z.firstChild,
                        Z = Y.firstChild;
                      return z.style.setProperty("display", "flex"), z.style.setProperty("flex-direction", "column"), z.style.setProperty("gap", "4px"), z.style.setProperty("pointer-events", "none"), Y.style.setProperty("font-size", "12px"), Z.style.setProperty("color", "var(--vscode-textLink-foreground)"), Fe(z, _e(C3m, {
                        get text() {
                          return s.debugInfo.modelOutput ?? "";
                        },
                        get language() {
                          return ADk(s.relativeWorkspacePath);
                        },
                        get nonReactiveEditorOptions() {
                          return {
                            ...Kpe.getEditorOptions(t.configurationService),
                            readOnly: !0,
                            scrollbar: {
                              vertical: "hidden",
                              horizontal: "hidden",
                              handleMouseWheel: !1
                            },
                            hover: {
                              enabled: !1
                            },
                            minimap: {
                              enabled: !1
                            },
                            lineNumbers: "off"
                          };
                        }
                      }), null), z;
                    }
                  }), null), Fe(a, _e(Dt, {
                    get when() {
                      return s.debugInfo?.modelInput;
                    },
                    get children() {
                      var z = EDk(),
                        Y = z.firstChild;
                      return z.style.setProperty("display", "flex"), z.style.setProperty("flex-direction", "column"), z.style.setProperty("gap", "4px"), z.style.setProperty("font-size", "12px"), z.style.setProperty("white-space", "pre-wrap"), z.style.setProperty("line-height", "14px"), Y.style.setProperty("color", "var(--vscode-textLink-foreground)"), Fe(z, () => s.debugInfo.modelInput, null), z;
                    }
                  }), null), a;
                }
              })), o;
            })();
          }
        });
      }
    })
  });
}
function MDk(e, t, n) {
  return IS(() => _e(RDk, {
    item: n
  }), e, t);
}
var GPa = class extends Ee {
  constructor(e) {
    super(), this.instantiationService = e;
  }
  renderPreviewBox(e, t) {
    return MDk(e, this.instantiationService, t);
  }
};
GPa = re([C(0, wt)], GPa), un(w_m, GPa, 0), I(), I(), Hr(), ni(), vB();
var j5m = class Fng extends vt {
  constructor() {
    super({
      id: Fng.ID,
      title: {
        value: "Toggle OpenAI key",
        original: "Toggle OpenAI key"
      },
      f1: !0,
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.Digit0,
        weight: 401
      }
    });
  }
  run(t, ...n) {
    const i = t.get(oP);
    i.getApiKey().then(r => {
      r ? i.setUseOpenAIKey(!i.getUseOpenAIKey()) : i.openPopup();
    });
  }
};
j5m.ID = "aiSettings.usingOpenAIKey.toggle";
var DDk = j5m;
Ye(DDk), I(), I(), nt(), Mn(), we(), Na(), eo(), I(), I(), i4();
var bJn = class {
  constructor(e) {
    this.delegate = e, this.abortController = new AbortController();
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.abortController.signal.aborted;
  }
  async blockForFinalInput(e, t) {
    return t.type === LR.AUTOMATIC ? "fallBackToCachedReranked" : "useFreshItemsEvenIfNotRerankedYet";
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
I(), we(), jl(), di(), Ct(), I(), jl(), Ese(), nt(), Lr(), Ih(), Vp(), di(), Av(), VT(), Ab(), Mn(), rr(), Wi(), Gl(), t_();
var UAr = vn("simpleChunkingService"),
  PDk = [2, 4, 5, 8, 10, 11],
  V5m = {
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
function LDk(e, t) {
  return e.kind === "model" && t.kind === "model" ? e.uri === t.uri && e.modelId === t.modelId && e.alternativeVersionId === t.alternativeVersionId : e.kind === "hash" && t.kind === "hash" ? e.fileContentsHashed === t.fileContentsHashed : !1;
}
function q5m(e) {
  return {
    kind: "model",
    uri: e.uri.toString(),
    modelId: e.id,
    alternativeVersionId: e.getAlternativeVersionId()
  };
}
function NDk(e, t, n = 10) {
  const i = e.kind;
  return i === -1 ? !0 : PDk.includes(i) && e.range.endLineNumber - e.range.startLineNumber >= n && t.some(r => r.start === e.range.startLineNumber && r.end + 1 === e.range.endLineNumber);
}
function ODk(e) {
  const n = /```\w+\n([\s\S]*)\n```/.exec(e);
  if (n !== null) return n[1];
}
function FDk(e) {
  const t = e.contents[0];
  let n;
  if (t !== void 0) {
    const o = ODk(t.value);
    if (o === void 0) return;
    n = o;
  } else return;
  const i = e.contents[1];
  let r = "";
  i !== void 0 && (r = i.value);
  const s = " ".repeat(2);
  return `${n}
${s}DESCRIPTION:
${r.split(`
`).map(o => `${s.repeat(2)}${o}`).join(`
`)}`;
}
function BDk(e, t) {
  async function n(i, r = 0) {
    let s = "",
      o = " ".repeat(r * 4);
    const a = i.name;
    let c;
    i.kind === -1 ? c = "" : c = `(${V5m[i.kind]}) `;
    const l = _t.lift(i.selectionRange).getStartPosition();
    switch (i.kind) {
      case 5:
      case 8:
      case 11:
        {
          if (t !== void 0) {
            const p = await t.provideHover(e, l, ur.None);
            if (p != null) {
              const g = FDk(p);
              if (g !== void 0) {
                s += g.split(`
`).map(f => o + f).join(`
`) + `
`;
                break;
              }
            }
          }
          const h = e.getLineContent(i.selectionRange.startLineNumber).trim();
          s += o + c + h + `
`;
          break;
        }
      default:
        {
          s += o + c + a + `
`;
          break;
        }
    }
    const u = await Promise.all((i.children ?? []).map(h => n(h, r + 1)));
    for (const h of u) s += h;
    return s;
  }
  return n;
}
var jPa = class {
  constructor(e, t, n, i, r, s, o) {
    this.workspaceContextService = e, this.outlineModelService = t, this.textModelService = n, this.modelService = i, this.languageFeaturesService = r, this.languageConfigurationService = s, this.fileService = o, this.workspaceOutlineCache = new Map();
  }
  async getLanguageModelOutline(e) {
    const t = this.workspaceOutlineCache.get(e),
      n = this.workspaceContextService.resolveRelativePath(e);
    if (t !== void 0) {
      const r = await this.getOutlineCacheKey(n);
      if (LDk(r, t.cacheKey)) return t.outline;
    }
    const i = await this._getLanguageModelOutline(e);
    if (i) return this.workspaceOutlineCache.set(e, i), i.outline;
  }
  async getOutlineCacheKey(e) {
    const t = this.modelService.getModel(e);
    if (t !== null) return q5m(t);
    const n = await this.fileService.readFile(e).then(i => i.value.toString());
    return {
      kind: "hash",
      fileContentsHashed: await fgt(n)
    };
  }
  async _getLanguageModelOutline(e) {
    const t = this.workspaceContextService.resolveRelativePath(e),
      n = this.modelService.getModel(t) !== null;
    let i;
    try {
      i = await this.textModelService.createModelReference(t);
      const r = i.object.textEditorModel,
        o = this.languageFeaturesService.documentSymbolProvider.ordered(r);
      if (o.length === 0) return;
      const a = this.languageFeaturesService.hoverProvider.ordered(r),
        c = await o[0].provideDocumentSymbols(r, ur.None);
      if (c == null || c.length === 0) return;
      let l;
      a.length > 0 && (l = a[0]);
      const u = {
          kind: -1,
          name: e,
          children: c,
          range: r.getFullModelRange(),
          selectionRange: r.getFullModelRange(),
          detail: "",
          tags: []
        },
        p = await BDk(r, l)(u),
        g = n ? q5m(r) : {
          kind: "hash",
          fileContentsHashed: await fgt(r.getValue())
        };
      return {
        outline: p,
        cacheKey: g
      };
    } finally {
      i?.dispose();
    }
  }
  async getFoldingRanges(e) {
    const t = {
        limit: 5e3,
        update: () => {}
      },
      i = await T9.getFoldingRangeProviders(this.languageFeaturesService, e)[0]?.provideFoldingRanges(e, {}, ur.None);
    if (i) return i;
  }
  getChunksFromSymbolWrapper(e, t, n) {
    const i = s => NDk(s, t),
      r = s => {
        const o = s.range;
        let a;
        if (s.kind === -1 ? a = "" : a = `${s.name} (${V5m[s.kind]})`, o.endLineNumber - o.startLineNumber < 100) return [{
          range: s.range,
          fileOutline: a,
          kind: s.kind,
          foldedRanges: []
        }];
        if (!i(s)) {
          const b = [];
          for (let y = o.startLineNumber; y < o.endLineNumber; y += 100) {
            const w = Math.min(y + 99, o.endLineNumber);
            b.push({
              range: new _t(y, 1, w, 500),
              fileOutline: a,
              kind: s.kind,
              foldedRanges: []
            });
          }
          return b;
        }
        if (s.children === void 0) return [];
        const c = s.children.filter(i),
          l = c.map(r).map(b => b.map(y => ({
            ...y,
            fileOutline: s.kind === -1 ? y.fileOutline : a + " > " + y.fileOutline
          }))).flat(),
          u = c.map(b => _t.lift(b.range));
        s.kind === -1 && u.push(...n.map(b => _t.lift(b))), u.sort((b, y) => b.startLineNumber - y.startLineNumber);
        const h = [];
        let p = _t.lift(o).getStartPosition(),
          g = _t.lift(o).getStartPosition(),
          f = [],
          v = 0;
        for (let [b, y] of u.entries()) {
          const w = y.startLineNumber - g.lineNumber;
          v + w > 100 ? (h.push({
            range: new _t(p.lineNumber, 1, g.lineNumber, 500),
            fileOutline: a,
            kind: s.kind,
            foldedRanges: f
          }), w > 100 ? (h.push({
            range: new _t(g.lineNumber + 1, 1, y.startLineNumber - 1, 500),
            fileOutline: a,
            kind: s.kind,
            foldedRanges: []
          }), p = y.getStartPosition(), g = y.getEndPosition(), f = [y], v = 0) : (p = y.getStartPosition(), g = y.getEndPosition(), f = [y], v = w)) : (g = y.getEndPosition(), f.push(y), v += w);
        }
        return h.push({
          range: new _t(p.lineNumber, 1, o.endLineNumber, o.endColumn),
          fileOutline: a,
          kind: s.kind,
          foldedRanges: f
        }), [...l, ...h];
      };
    return r(e);
  }
  async getChunks(e) {
    const t = this.workspaceContextService.resolveRelativePath(e);
    let n;
    try {
      n = await this.textModelService.createModelReference(t);
      const i = n.object.textEditorModel,
        r = await this.getFoldingRanges(i);
      if (r === void 0) return [];
      const s = new Set(),
        o = [],
        a = r.filter(g => g.kind?.value === DY.Imports.value);
      o.push(...a.map(g => {
        for (let f = g.start; f <= g.end; f++) s.add(f);
        return {
          contents: i.getValueInRange({
            startLineNumber: g.start,
            endLineNumber: g.end,
            startColumn: 1,
            endColumn: 500
          }),
          path: e,
          fileOutline: "imports"
        };
      }));
      const u = await this.languageFeaturesService.documentSymbolProvider.ordered(i)[0].provideDocumentSymbols(i, ur.None);
      if (u == null) return o;
      const h = {
          kind: -1,
          name: e,
          children: u,
          range: i.getFullModelRange(),
          selectionRange: i.getFullModelRange(),
          detail: "",
          tags: []
        },
        p = this.getChunksFromSymbolWrapper(h, r, a.map(g => ({
          startLineNumber: g.start,
          endLineNumber: g.end + 1,
          startColumn: 1,
          endColumn: 1
        }))).sort((g, f) => g.range.startLineNumber - f.range.startLineNumber);
      return o.push(...p.map(g => {
        const f = i.getValueInRange(g.range);
        if (g.foldedRanges.length === 0) return {
          contents: f,
          path: e,
          fileOutline: g.fileOutline
        };
        const v = g.range.startLineNumber,
          b = g.foldedRanges.map(E => ({
            ...E,
            startLineNumber: E.startLineNumber - v + 1,
            endLineNumber: E.endLineNumber - v + 1
          })).sort((E, x) => x.startLineNumber - E.startLineNumber),
          y = Wyn(f).create(1).textBuffer;
        y.applyEdits(b.map(E => new syn(null, _t.lift({
          ...E,
          startLineNumber: E.startLineNumber + 1,
          startColumn: 1,
          endColumn: 1
        }), `...
`, !1, !1, !1)), !1, !1);
        const w = y.getLinesContent().join(`
`);
        return y.dispose(), {
          contents: w,
          path: e,
          fileOutline: g.fileOutline
        };
      })), o;
    } catch (i) {
      throw console.log("ERROR ON", e), i;
    } finally {
      n?.dispose();
    }
  }
};
jPa = re([C(0, ei), C(1, Tse), C(2, wc), C(3, yc), C(4, sl), C(5, bC), C(6, Mi)], jPa), un(UAr, jPa, 1), I();
var z5m = class {
    constructor() {
      this.ok_ = !1;
    }
    ok() {
      return this.ok_;
    }
    context(e) {
      return this.ok_ ? this : Dxe(`${e}: ${this.err}`);
    }
  },
  UDk = class extends z5m {
    constructor(e) {
      super(), this.ok_ = !0, this.v = e, this.err = void 0;
    }
  },
  $Dk = class extends z5m {
    constructor(e) {
      super(), this.ok_ = !1, this.err = e, this.v = void 0;
    }
  };
function Mje(e) {
  return new UDk(e);
}
function Dxe(e) {
  return new $Dk(e);
}
I();
var VPa = class {
  constructor(e, t, n, i, r, s) {
    this.run = e, this.signal = t, this.shouldProcess = n, this.errorCallback = i, this.processDelayMs = r, this.onDidProcessState = s, this.latestState = void 0, this.processedState = void 0, this.processingAbortController = void 0;
  }
  async process(e) {
    if (this.latestState = e.state, this.signal.aborted) return;
    if (e.tryAgainCount !== void 0 && e.tryAgainCount > 5) {
      this.errorCallback(new Error("SimpleSerialProcessor: tried 5 times and failed, giving up"));
      return;
    }
    if (this.processedState !== void 0 && !this.shouldProcess(this.processedState, this.latestState) || !e.runEvenIfAlreadyProcessing && this.processingAbortController !== void 0) return;
    this.processingAbortController?.abort(), this.processingAbortController = new AbortController();
    const t = () => {
      this.processingAbortController?.abort();
    };
    this.signal.addEventListener("abort", t);
    let n = !0;
    try {
      (await this.run(this.processingAbortController.signal)).ok() && (this.processedState = e.state, this.onDidProcessState?.(this.processedState));
    } catch (i) {
      this.errorCallback(i), n = !1;
    } finally {
      await new Promise(i => setTimeout(i, this.processDelayMs)), this.signal.removeEventListener("abort", t), this.processingAbortController = void 0, n && this.process({
        state: this.latestState,
        runEvenIfAlreadyProcessing: !1,
        tryAgainCount: this.latestState === e.state ? (e.tryAgainCount ?? 0) + 1 : 0
      });
    }
  }
};
Ui(), dd(), aae();
var qPa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.simpleChunkingService = i, this.notebookEditorModelResolverService = r, this.abortController = new AbortController(), this.processor = this.createSimpleSerialProcessor(), this.modelReference = void 0, this.modelListenerDisposable = this._register(new on()), this.notebookModelReference = void 0, this.notebookModelListenerDisposable = this._register(new on()), this.intent = void 0, this.input = void 0;
  }
  createSimpleSerialProcessor() {
    return new VPa(e => this.run(e), this.abortController.signal, (e, t) => !Sl.isEqual(e.notebookUri, t.notebookUri) || !Sl.isEqual(e.uri, t.uri) || e.replaceRange.endLineNumberExclusive !== t.replaceRange.endLineNumberExclusive || e.replaceRange.startLineNumber !== t.replaceRange.startLineNumber || e.modelVersion !== t.modelVersion, e => {
      this.delegate.error({
        message: "Error processing current file context."
      });
    });
  }
  async run(e) {
    if (e.aborted) return Dxe("retryableFailure");
    let t = [];
    const n = this.intent,
      i = this.input,
      r = this.modelReference?.object.textEditorModel,
      s = this.notebookModelReference?.object.notebook;
    if (n === void 0 || i === void 0 || (r === void 0 || r.isDisposed()) && s === void 0) throw new Error("IMPLEMENTATION ERROR: mode or intent is undefined!");
    if (s !== void 0 && r !== void 0) this.buildImmediateContextAndSelectionNotebook(s, r, i.replaceRange, t, n);else if (r !== void 0) {
      const a = this.buildImmediateContextTextFile(r, i.replaceRange);
      t.push({
        intent: n,
        item: {
          case: "cmdKImmediateContext",
          value: a
        }
      });
      const c = {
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
      t.push(c);
    } else throw new Error("IMPLEMENTATION ERROR: mode or intent is undefined!");
    return (await this.delegate.newItems(t)).ok() ? Mje("success") : Dxe("retryableFailure");
  }
  buildImmediateContextAndSelectionNotebook(e, t, n, i, r) {
    const s = [];
    let o,
      a = 0,
      c = 0;
    const l = [];
    for (const v of e.cells) {
      c += 1, s.push("", "", `# %% cell ${c} ${v.cellKind === eu.Code ? "code" : "markdown"}`, ""), Sl.isEqual(v.uri, t.uri) && (a = c, o = {
        startLineNumber: s.length + n.startLineNumber,
        endLineNumberExclusive: s.length + n.endLineNumberExclusive
      }), v.cellKind === eu.Markup ? s.push(...v.textBuffer.getLinesContent().map(y => "# " + y)) : v.cellKind === eu.Code && s.push(...v.textBuffer.getLinesContent());
      let b = v.outputs.map(y => y.outputs.map(E => {
        if (E.mime === "text/plain") return E.data.toString();
        if (E.mime === "application/vnd.code.notebook.error") {
          const x = E.data.toString();
          let A = JSON.parse(x);
          const M = A.stack.replace(/\x1B\[([0-9]{1,2}(;[0-9]{1,2})?)?[m|K]/g, "").replace(/\u001b\[0/g, "");
          return A = {
            ...A,
            stack: M
          }, JSON.stringify(A, null, 2);
        } else if (E.mime === "application/vnd.code.notebook.stderr") return E.data.toString();
        return "";
      }).join(`

`)).join(`

`);
      b.length > 1500 && (b = b.slice(0, 500) + `
...output cropped...
` + b.slice(-1e3)), b.length > 0 && l.push({
        relativeWorkspacePath: this.workspaceContextService.asRelativePath(e.uri),
        cellNumber: c,
        cellOutput: b
      });
    }
    if (o === void 0) throw new Error("IMPLEMENTATION ERROR: newRange is undefined!");
    const u = Math.max(1, o.startLineNumber - 50),
      h = [];
    for (let v = u; v < o.startLineNumber; v++) h.push({
      line: s[v - 1],
      lineNumber: v
    });
    const p = Math.min(s.length + 1, o.endLineNumberExclusive + 50);
    for (let v = o.endLineNumberExclusive; v < p; v++) h.push({
      line: s[v - 1],
      lineNumber: v
    });
    const g = {
        lines: h,
        relativeWorkspacePath: this.workspaceContextService.asRelativePath(e.uri),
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
        value: g
      }
    }), i.push({
      intent: r,
      item: {
        case: "cmdKSelection",
        value: f
      }
    }), i.push(...l.map(v => ({
      intent: r,
      item: {
        case: "notebookCellOutput",
        value: v
      }
    })));
  }
  buildImmediateContextTextFile(e, t) {
    const n = Math.max(1, t.startLineNumber - 50),
      i = [];
    for (let s = n; s < t.startLineNumber; s++) i.push({
      line: e.getLineContent(s),
      lineNumber: s
    });
    const r = Math.min(e.getLineCount() + 1, t.endLineNumberExclusive + 50);
    for (let s = t.endLineNumberExclusive; s < r; s++) i.push({
      line: e.getLineContent(s),
      lineNumber: s
    });
    return {
      lines: i,
      relativeWorkspacePath: this.workspaceContextService.asRelativePath(e.uri),
      totalNumberOfLinesInFile: e.getLineCount(),
      cellNumber: void 0
    };
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.intent = t, this.input = e, this.process({
      runEvenIfAlreadyProcessing: !1
    });
  }
  async process(e) {
    if (this._store.isDisposed || this.abortController.signal.aborted || this.intent === void 0 || this.input === void 0) return;
    const t = this.input.fileUri,
      n = vm.parse(t)?.notebook;
    if (n !== void 0) {
      const i = await this.textModelService.createModelReference(t);
      if (this._store.isDisposed || this.abortController.signal.aborted) {
        i.dispose();
        return;
      }
      this.modelListenerDisposable.clear(), Mk(this.modelReference), this.modelReference = i;
      const r = await this.notebookEditorModelResolverService.resolve(n);
      if (this._store.isDisposed || this.abortController.signal.aborted) {
        r.dispose();
        return;
      }
      this.notebookModelListenerDisposable.clear(), Mk(this.notebookModelReference), this.notebookModelReference = r;
      const s = new We();
      s.add(It.defer(this.notebookModelReference.object.notebook.onDidChangeContent.bind(this.notebookModelReference.object.notebook), s)(() => {
        const o = this.input?.replaceRange;
        o !== void 0 && this.processor.process({
          state: {
            uri: t,
            notebookUri: n,
            modelVersion: this.notebookModelReference?.object.notebook.versionId ?? 0,
            replaceRange: {
              ...o
            }
          },
          runEvenIfAlreadyProcessing: !1
        });
      })), this.notebookModelListenerDisposable.value = s;
    } else if (t !== this.modelReference?.object.textEditorModel.uri) {
      this.notebookModelListenerDisposable.clear(), Mk(this.notebookModelReference);
      const i = await this.textModelService.createModelReference(t);
      if (this._store.isDisposed || this.abortController.signal.aborted) {
        i.dispose();
        return;
      }
      this.modelListenerDisposable.clear(), Mk(this.modelReference), this.modelReference = i;
      const r = new We();
      r.add(It.defer(this.modelReference.object.textEditorModel.onDidChangeContent.bind(this.modelReference.object.textEditorModel), r)(() => {
        const s = this.input?.replaceRange;
        s !== void 0 && this.processor.process({
          state: {
            uri: t,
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
      runEvenIfAlreadyProcessing: e.runEvenIfAlreadyProcessing,
      state: {
        uri: t,
        notebookUri: n,
        modelVersion: this.modelReference?.object.textEditorModel.getVersionId() ?? this.notebookModelReference?.object.notebook.versionId ?? 0,
        replaceRange: {
          ...this.input.replaceRange
        }
      }
    }));
  }
  async blockForFinalInput(e, t) {
    return this.intent = t, this.input = e, await this.process({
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
    this.abortController.abort(), super.dispose(), Mk(this.modelReference, this.notebookModelReference);
  }
};
qPa = re([C(1, ei), C(2, wc), C(3, UAr), C(4, XG)], qPa), I(), jl(), di();
var zPa = class {
  constructor(e, t, n) {
    this.delegate = e, this.workspaceContextService = t, this.textModelService = n, this.abortController = new AbortController();
  }
  async process(e, t) {
    if (this.abortController.signal.aborted) return;
    const n = [{
      intent: t,
      item: {
        case: "cmdKQuery",
        value: {
          query: e.query
        }
      }
    }];
    e.queryHistory && n.push({
      intent: t,
      item: {
        case: "cmdKQueryHistory",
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
    }), await this.delegate.newItems(n);
  }
  update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(e, t) {
    this.process(e, t);
  }
  async blockForFinalInput(e, t) {
    return await this.process(e, t), "useFreshItemsEvenIfNotRerankedYet";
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
zPa = re([C(1, ei), C(2, wc)], zPa), I(), i4(), we(), jl(), di(), Ct(), Ui(), Lr(), Ese(), Ih(), rr(), ya(), Qkt();