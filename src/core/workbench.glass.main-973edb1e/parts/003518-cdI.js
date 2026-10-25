function cdI(t) {
  return !t || typeof t.getValue != "function" || typeof t.positionAt != "function" ? [] : ldI(t);
}
E(), m1t();
var udI = /^-+|-+$/g,
  APb = 100,
  ddI = 5;
function hdI(t, e) {
  let n = [];
  if (e.findRegionSectionHeaders && e.foldingRules?.markers) {
    const i = pdI(t, e);
    n = n.concat(i);
  }
  if (e.findMarkSectionHeaders) {
    const i = mdI(t, e);
    n = n.concat(i);
  }
  return n;
}
function pdI(t, e) {
  const n = [],
    i = t.getLineCount();
  for (let r = 1; r <= i; r++) {
    const s = t.getLineContent(r),
      o = s.match(e.foldingRules.markers.start);
    if (o) {
      const a = {
        startLineNumber: r,
        startColumn: o[0].length + 1,
        endLineNumber: r,
        endColumn: s.length + 1
      };
      if (a.endColumn > a.startColumn) {
        const l = {
          range: a,
          ...fdI(s.substring(o[0].length)),
          shouldBeInComments: !1
        };
        (l.text || l.hasSeparatorLine) && n.push(l);
      }
    }
  }
  return n;
}
function mdI(t, e) {
  const n = [],
    i = t.getLineCount(),
    r = hXo(e.markSectionHeaderRegex),
    s = new RegExp(e.markSectionHeaderRegex, `gdm${r ? "s" : ""}`);
  for (let o = 1; o <= i; o += APb - ddI) {
    const a = Math.min(o + APb - 1, i),
      l = [];
    for (let d = o; d <= a; d++) l.push(t.getLineContent(d));
    const c = l.join(`
`);
    s.lastIndex = 0;
    let u;
    for (; (u = s.exec(c)) !== null;) {
      const d = c.substring(0, u.index),
        h = (d.match(/\n/g) || []).length,
        p = o + h,
        f = u[0].split(`
`),
        g = f.length,
        _ = p + g - 1,
        b = d.lastIndexOf(`
`) + 1,
        y = u.index - b + 1,
        S = f[f.length - 1],
        k = g === 1 ? y + u[0].length : S.length + 1,
        w = {
          startLineNumber: p,
          startColumn: y,
          endLineNumber: _,
          endColumn: k
        },
        T = (u.groups ?? {}).label ?? "",
        I = ((u.groups ?? {}).separator ?? "") !== "",
        A = {
          range: w,
          text: T,
          hasSeparatorLine: I,
          shouldBeInComments: !0
        };
      (A.text || A.hasSeparatorLine) && (n.length === 0 || n[n.length - 1].range.endLineNumber < A.range.startLineNumber) && n.push(A), s.lastIndex = u.index + u[0].length;
    }
  }
  return n;
}
function fdI(t) {
  t = t.trim();
  const e = t.startsWith("-");
  return t = t.replace(udI, ""), {
    text: t,
    hasSeparatorLine: e
  };
}
var zzc = class nrr {
  constructor(e = null) {
    this._foreignModule = e, this._workerTextModelSyncServer = new dQE();
  }
  dispose() {}
  async $ping() {
    return "pong";
  }
  _getModel(e) {
    return this._workerTextModelSyncServer.getModel(e);
  }
  getModels() {
    return this._workerTextModelSyncServer.getModels();
  }
  $acceptNewModel(e) {
    this._workerTextModelSyncServer.$acceptNewModel(e);
  }
  $acceptModelChanged(e, n) {
    this._workerTextModelSyncServer.$acceptModelChanged(e, n);
  }
  $acceptRemovedModel(e) {
    this._workerTextModelSyncServer.$acceptRemovedModel(e);
  }
  async $computeUnicodeHighlights(e, n, i) {
    const r = this._getModel(e);
    return r ? o9c.computeUnicodeHighlights(r, n, i) : {
      ranges: [],
      hasMore: !1,
      ambiguousCharacterCount: 0,
      invisibleCharacterCount: 0,
      nonBasicAsciiCharacterCount: 0
    };
  }
  async $findSectionHeaders(e, n) {
    const i = this._getModel(e);
    return i ? hdI(i, n) : [];
  }
  async $computeDiff(e, n, i, r) {
    const s = this._getModel(e),
      o = this._getModel(n);
    return !s || !o ? null : nrr.computeDiff(s, o, i, r);
  }
  async $computeWordDiff(e, n, i) {
    return odI(e, n, i);
  }
  async $computeLinesDiff(e, n) {
    const i = f9o.fromBinary(new Uint8Array(e));
    return lpe.getDefault().computeDiff(i.original, i.modified, n);
  }
  async $computeLinesDiffAsStrings(e, n, i, r) {
    const s = e.split(i),
      o = n.split(i);
    return lpe.getDefault().computeDiff(s, o, r);
  }
  static computeDiff(e, n, i, r) {
    const s = r === "advanced" ? lpe.getDefault() : lpe.getLegacy(),
      o = e.getLinesContent(),
      a = n.getLinesContent(),
      l = s.computeDiff(o, a, i),
      c = l.changes.length > 0 ? !1 : this._modelsAreIdentical(e, n);
    function u(d) {
      return d.map(h => [h.original.startLineNumber, h.original.endLineNumberExclusive, h.modified.startLineNumber, h.modified.endLineNumberExclusive, h.innerChanges?.map(p => [p.originalRange.startLineNumber, p.originalRange.startColumn, p.originalRange.endLineNumber, p.originalRange.endColumn, p.modifiedRange.startLineNumber, p.modifiedRange.startColumn, p.modifiedRange.endLineNumber, p.modifiedRange.endColumn])]);
    }
    return {
      identical: c,
      quitEarly: l.hitTimeout,
      changes: u(l.changes),
      moves: l.moves.map(d => [d.lineRangeMapping.original.startLineNumber, d.lineRangeMapping.original.endLineNumberExclusive, d.lineRangeMapping.modified.startLineNumber, d.lineRangeMapping.modified.endLineNumberExclusive, u(d.changes)])
    };
  }
  static _modelsAreIdentical(e, n) {
    const i = e.getLineCount(),
      r = n.getLineCount();
    if (i !== r) return !1;
    for (let s = 1; s <= i; s++) {
      const o = e.getLineContent(s),
        a = n.getLineContent(s);
      if (o !== a) return !1;
    }
    return !0;
  }
  async $computeDirtyDiff(e, n, i) {
    const r = this._getModel(e),
      s = this._getModel(n);
    if (!r || !s) return null;
    const o = r.getLinesContent(),
      a = s.getLinesContent();
    return new FUa(o, a, {
      shouldComputeCharChanges: !1,
      shouldPostProcessCharChanges: !1,
      shouldIgnoreTrimWhitespace: i,
      shouldMakePrettyDiff: !0,
      maxComputationTime: 1e3
    }).computeDiff().changes;
  }
  async $computeMoreMinimalEdits(e, n, i) {
    const r = this._getModel(e);
    if (!r) return n;
    const s = [];
    let o;
    n = n.slice(0).sort((l, c) => {
      if (l.range && c.range) return zt.compareRangesUsingStarts(l.range, c.range);
      const u = l.range ? 0 : 1,
        d = c.range ? 0 : 1;
      return u - d;
    });
    let a = 0;
    for (let l = 1; l < n.length; l++) zt.getEndPosition(n[a].range).equals(zt.getStartPosition(n[l].range)) ? (n[a].range = zt.fromPositions(zt.getStartPosition(n[a].range), zt.getEndPosition(n[l].range)), n[a].text += n[l].text) : (a++, n[a] = n[l]);
    n.length = a + 1;
    for (let {
      range: l,
      text: c,
      eol: u
    } of n) {
      if (typeof u == "number" && (o = u), zt.isEmpty(l) && !c) continue;
      const d = r.getValueInRange(l);
      if (c = c.replace(/\r\n|\n|\r/g, r.eol), d === c) continue;
      if (Math.max(c.length, d.length) > nrr._diffLimit) {
        s.push({
          range: l,
          text: c
        });
        continue;
      }
      const h = X_1(d, c, i),
        p = r.offsetAt(zt.lift(l).getStartPosition());
      for (const f of h) {
        const g = r.positionAt(p + f.originalStart),
          _ = r.positionAt(p + f.originalStart + f.originalLength),
          b = {
            text: c.substr(f.modifiedStart, f.modifiedLength),
            range: {
              startLineNumber: g.lineNumber,
              startColumn: g.column,
              endLineNumber: _.lineNumber,
              endColumn: _.column
            }
          };
        r.getValueInRange(b.range) !== b.text && s.push(b);
      }
    }
    return typeof o == "number" && s.push({
      eol: o,
      text: "",
      range: {
        startLineNumber: 0,
        startColumn: 0,
        endLineNumber: 0,
        endColumn: 0
      }
    }), s;
  }
  $computeHumanReadableDiff(e, n, i) {
    const r = this._getModel(e);
    if (!r) return n;
    const s = [];
    let o;
    n = n.slice(0).sort((c, u) => {
      if (c.range && u.range) return zt.compareRangesUsingStarts(c.range, u.range);
      const d = c.range ? 0 : 1,
        h = u.range ? 0 : 1;
      return d - h;
    });
    for (let {
      range: c,
      text: u,
      eol: d
    } of n) {
      let h = function (S, k) {
          return new rr(S.lineNumber + k.lineNumber - 1, k.lineNumber === 1 ? S.column + k.column - 1 : k.column);
        },
        p = function (S, k) {
          const w = [];
          for (let T = k.startLineNumber; T <= k.endLineNumber; T++) {
            const I = S[T - 1];
            T === k.startLineNumber && T === k.endLineNumber ? w.push(I.substring(k.startColumn - 1, k.endColumn - 1)) : T === k.startLineNumber ? w.push(I.substring(k.startColumn - 1)) : T === k.endLineNumber ? w.push(I.substring(0, k.endColumn - 1)) : w.push(I);
          }
          return w;
        };
      var a = h,
        l = p;
      if (typeof d == "number" && (o = d), zt.isEmpty(c) && !u) continue;
      const f = r.getValueInRange(c);
      if (u = u.replace(/\r\n|\n|\r/g, r.eol), f === u) continue;
      if (Math.max(u.length, f.length) > nrr._diffLimit) {
        s.push({
          range: c,
          text: u
        });
        continue;
      }
      const g = f.split(/\r\n|\n|\r/),
        _ = u.split(/\r\n|\n|\r/),
        b = lpe.getDefault().computeDiff(g, _, i),
        y = zt.lift(c).getStartPosition();
      for (const S of b.changes) if (S.innerChanges) for (const k of S.innerChanges) s.push({
        range: zt.fromPositions(h(y, k.originalRange.getStartPosition()), h(y, k.originalRange.getEndPosition())),
        text: p(_, k.modifiedRange).join(r.eol)
      });else throw new Ph("The experimental diff algorithm always produces inner changes");
    }
    return typeof o == "number" && s.push({
      eol: o,
      text: "",
      range: {
        startLineNumber: 0,
        startColumn: 0,
        endLineNumber: 0,
        endColumn: 0
      }
    }), s;
  }
  async $computeLinks(e) {
    const n = this._getModel(e);
    return n ? rdI(n) : null;
  }
  async $computeDefaultDocumentColors(e) {
    const n = this._getModel(e);
    return n ? cdI(n) : null;
  }
  async $textualSuggest(e, n, i, r) {
    const s = new eT(),
      o = new RegExp(i, r),
      a = new Set();
    e: for (const l of e) {
      const c = this._getModel(l);
      if (c) {
        for (const u of c.words(o)) if (!(u === n || !isNaN(Number(u))) && (a.add(u), a.size > nrr._suggestionsLimit)) break e;
      }
    }
    return {
      words: Array.from(a),
      duration: s.elapsed()
    };
  }
  async $computeWordRanges(e, n, i, r) {
    const s = this._getModel(e);
    if (!s) return Object.create(null);
    const o = new RegExp(i, r),
      a = Object.create(null);
    for (let l = n.startLineNumber; l < n.endLineNumber; l++) {
      const c = s.getLineWords(l, o);
      for (const u of c) {
        if (!isNaN(Number(u.word))) continue;
        let d = a[u.word];
        d || (d = [], a[u.word] = d), d.push({
          startLineNumber: l,
          startColumn: u.startColumn,
          endLineNumber: l,
          endColumn: u.endColumn
        });
      }
    }
    return a;
  }
  async $navigateValueSet(e, n, i, r, s) {
    const o = this._getModel(e);
    if (!o) return null;
    const a = new RegExp(r, s);
    n.startColumn === n.endColumn && (n = {
      startLineNumber: n.startLineNumber,
      startColumn: n.startColumn,
      endLineNumber: n.endLineNumber,
      endColumn: n.endColumn + 1
    });
    const l = o.getValueInRange(n),
      c = o.getWordAtPosition({
        lineNumber: n.startLineNumber,
        column: n.startColumn
      }, a);
    if (!c) return null;
    const u = o.getValueInRange(c);
    return sdI.INSTANCE.navigateValueSet(n, l, c, u, i);
  }
  $fmr(e, n) {
    if (!this._foreignModule || typeof this._foreignModule[e] != "function") return Promise.reject(new Error("Missing requestHandler or method: " + e));
    try {
      return Promise.resolve(this._foreignModule[e].apply(this._foreignModule, n));
    } catch (i) {
      return Promise.reject(i);
    }
  }
};
zzc._diffLimit = 1e5, zzc._suggestionsLimit = 1e4;
var gdI = zzc;
Ep(), mT(), ho(), Xi(), GN(), bi(), Bf(), Tci(), k0e(), yD(), Ns(), qn(), qu(), E();
var RPb = class I_u {
  static getChannel(e) {
    return e.getChannel(I_u.CHANNEL_NAME);
  }
  static setChannel(e, n) {
    e.setChannel(I_u.CHANNEL_NAME, n);
  }
};
RPb.CHANNEL_NAME = "editorWorkerHost";
var vdI = RPb,
  PPb = 300 * 1e3;
function TQe(t, e) {
  const n = t.getModel(e);
  return !(!n || n.isTooLargeForSyncing());
}
var Vzc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._languageConfigurationService = r, this._modelService = e, this._workerManager = this._register(new Kzc(t, this._modelService)), this._logService = i, this._register(s.linkProvider.register({
      language: "*",
      hasAccessToAllModels: !0
    }, {
      provideLinks: async (o, a) => {
        if (!TQe(this._modelService, o.uri)) return Promise.resolve({
          links: []
        });
        const c = await (await this._workerWithResources([o.uri])).$computeLinks(o.uri.toString());
        return c && {
          links: c
        };
      }
    })), this._register(s.completionProvider.register("*", new _dI(this._workerManager, n, this._modelService, this._languageConfigurationService)));
  }
  dispose() {
    super.dispose();
  }
  canComputeUnicodeHighlights(t) {
    return TQe(this._modelService, t);
  }
  async computedUnicodeHighlights(t, e, n) {
    return (await this._workerWithResources([t])).$computeUnicodeHighlights(t.toString(), e, n);
  }
  async computeDiff(t, e, n, i) {
    const s = await (await this._workerWithResources([t, e], !0)).$computeDiff(t.toString(), e.toString(), n, i);
    if (!s) return null;
    return {
      identical: s.identical,
      quitEarly: s.quitEarly,
      changes: a(s.changes),
      moves: s.moves.map(l => new eea(new S0e(new md(l[0], l[1]), new md(l[2], l[3])), a(l[4])))
    };
    function a(l) {
      return l.map(c => new O8(new md(c[0], c[1]), new md(c[2], c[3]), c[4]?.map(u => new tne(new zt(u[0], u[1], u[2], u[3]), new zt(u[4], u[5], u[6], u[7])))));
    }
  }
  async computeWordDiff_FOR_STRINGS_SMALLER_THAN_100_KB_ONLY(t, e, n) {
    const r = await (await this._workerWithResources([])).$computeWordDiff(t, e, n);
    return {
      identical: r.identical,
      quitEarly: r.quitEarly,
      changes: r.changes.map(o => ({
        value: o[0],
        added: o[1],
        removed: o[2]
      }))
    };
  }
  async computeLinesDiff(t, e, n) {
    const r = new f9o({
      original: t,
      modified: e
    }).toBinary();
    return await (await this._workerWithResources([])).$computeLinesDiff(r.buffer, n);
  }
  async computeLinesDiffAsStrings(t, e, n, i) {
    return await (await this._workerWithResources([])).$computeLinesDiffAsStrings(t, e, n, i);
  }
  canComputeDirtyDiff(t, e) {
    return TQe(this._modelService, t) && TQe(this._modelService, e);
  }
  async computeDirtyDiff(t, e, n) {
    return (await this._workerWithResources([t, e])).$computeDirtyDiff(t.toString(), e.toString(), n);
  }
  async computeMoreMinimalEdits(t, e, n = !1) {
    if (TC(e)) {
      if (!TQe(this._modelService, t)) return Promise.resolve(e);
      const i = eT.create(),
        r = this._workerWithResources([t]).then(s => s.$computeMoreMinimalEdits(t.toString(), e, n));
      return r.finally(() => this._logService.trace("FORMAT#computeMoreMinimalEdits", t.toString(!0), i.elapsed())), Promise.race([r, pd(1e3).then(() => e)]);
    } else return Promise.resolve(void 0);
  }
  computeHumanReadableDiff(t, e) {
    if (TC(e)) {
      if (!TQe(this._modelService, t)) return Promise.resolve(e);
      const n = eT.create(),
        i = {
          ignoreTrimWhitespace: !1,
          maxComputationTimeMs: 1e3,
          computeMoves: !1
        },
        r = this._workerWithResources([t]).then(s => s.$computeHumanReadableDiff(t.toString(), e, i)).catch(s => (Sr(s), this.computeMoreMinimalEdits(t, e, !0)));
      return r.finally(() => this._logService.trace("FORMAT#computeHumanReadableDiff", t.toString(!0), n.elapsed())), r;
    } else return Promise.resolve(void 0);
  }
  canNavigateValueSet(t) {
    return TQe(this._modelService, t);
  }
  async navigateValueSet(t, e, n) {
    const i = this._modelService.getModel(t);
    if (!i) return null;
    const r = this._languageConfigurationService.getLanguageConfiguration(i.getLanguageId()).getWordDefinition(),
      s = r.source,
      o = r.flags;
    return (await this._workerWithResources([t])).$navigateValueSet(t.toString(), e, n, s, o);
  }
  canComputeWordRanges(t) {
    return TQe(this._modelService, t);
  }
  async computeWordRanges(t, e) {
    const n = this._modelService.getModel(t);
    if (!n) return Promise.resolve(null);
    const i = this._languageConfigurationService.getLanguageConfiguration(n.getLanguageId()).getWordDefinition(),
      r = i.source,
      s = i.flags;
    return (await this._workerWithResources([t])).$computeWordRanges(t.toString(), e, r, s);
  }
  async findSectionHeaders(t, e) {
    return (await this._workerWithResources([t])).$findSectionHeaders(t.toString(), e);
  }
  async computeDefaultDocumentColors(t) {
    return (await this._workerWithResources([t])).$computeDefaultDocumentColors(t.toString());
  }
  async _workerWithResources(t, e = !1) {
    return await (await this._workerManager.withWorker()).workerWithSyncedResources(t, e);
  }
};
Vzc = Ae([F(1, ld), F(2, ew), F(3, Ni), F(4, yA), F(5, Dd)], Vzc);
var _dI = class {
    constructor(t, e, n, i) {
      this.languageConfigurationService = i, this._debugDisplayName = "wordbasedCompletions", this._workerManager = t, this._configurationService = e, this._modelService = n;
    }
    async provideCompletionItems(t, e) {
      const n = this._configurationService.getValue(t.uri, e, "editor");
      if (n.wordBasedSuggestions === "off") return;
      const i = [];
      if (n.wordBasedSuggestions === "currentDocument") TQe(this._modelService, t.uri) && i.push(t.uri);else for (const u of this._modelService.getModels()) TQe(this._modelService, u.uri) && (u === t ? i.unshift(u.uri) : (n.wordBasedSuggestions === "allDocuments" || u.getLanguageId() === t.getLanguageId()) && i.push(u.uri));
      if (i.length === 0) return;
      const r = this.languageConfigurationService.getLanguageConfiguration(t.getLanguageId()).getWordDefinition(),
        s = t.getWordAtPosition(e),
        o = s ? new zt(e.lineNumber, s.startColumn, e.lineNumber, s.endColumn) : zt.fromPositions(e),
        a = o.setEndPosition(e.lineNumber, e.column),
        c = await (await this._workerManager.withWorker()).textualSuggest(i, s?.word, r);
      if (c) return {
        duration: c.duration,
        suggestions: c.words.map(u => ({
          kind: K_.Text,
          label: u,
          insertText: u,
          range: {
            insert: a,
            replace: o
          }
        }))
      };
    }
  },
  Kzc = class extends at {
    constructor(t, e) {
      super(), this._workerDescriptor = t, this._modelService = e, this._editorWorkerClient = null, this._lastWorkerUsedTime = new Date().getTime(), this._register(new jvn()).cancelAndSet(() => this._checkStopIdleWorker(), Math.round(PPb / 2), Ut), this._register(this._modelService.onModelRemoved(i => this._checkStopEmptyWorker()));
    }
    dispose() {
      this._editorWorkerClient && (this._editorWorkerClient.dispose(), this._editorWorkerClient = null), super.dispose();
    }
    _checkStopEmptyWorker() {
      if (!this._editorWorkerClient) return;
      this._modelService.getModels().length === 0 && (this._editorWorkerClient.dispose(), this._editorWorkerClient = null);
    }
    _checkStopIdleWorker() {
      if (!this._editorWorkerClient) return;
      new Date().getTime() - this._lastWorkerUsedTime > PPb && (this._editorWorkerClient.dispose(), this._editorWorkerClient = null);
    }
    withWorker() {
      return this._lastWorkerUsedTime = new Date().getTime(), this._editorWorkerClient || (this._editorWorkerClient = new Yzc(this._workerDescriptor, !1, this._modelService)), Promise.resolve(this._editorWorkerClient);
    }
  };
Kzc = Ae([F(1, ld)], Kzc);
var bdI = class {
    constructor(t) {
      this._instance = t, this.proxy = this._instance;
    }
    dispose() {
      this._instance.dispose();
    }
    setChannel(t, e) {
      throw new Error("Not supported");
    }
    getChannel(t) {
      throw new Error("Not supported");
    }
  },
  Yzc = class extends at {
    constructor(t, e, n) {
      super(), this._workerDescriptorOrWorker = t, this._disposed = !1, this._modelService = n, this._keepIdleModels = e, this._worker = null, this._modelManager = null;
    }
    fhr(t, e) {
      throw new Error("Not implemented!");
    }
    _getOrCreateWorker() {
      if (!this._worker) try {
        this._worker = this._register(qMn(this._workerDescriptorOrWorker)), vdI.setChannel(this._worker, this._createEditorWorkerHost());
      } catch (t) {
        pxl(t), this._worker = this._createFallbackLocalWorker();
      }
      return this._worker;
    }
    async _getProxy() {
      try {
        const t = this._getOrCreateWorker().proxy;
        return await t.$ping(), t;
      } catch (t) {
        return pxl(t), this._worker = this._createFallbackLocalWorker(), this._worker.proxy;
      }
    }
    _createFallbackLocalWorker() {
      return new bdI(new gdI(null));
    }
    _createEditorWorkerHost() {
      return {
        $fhr: (t, e) => this.fhr(t, e)
      };
    }
    _getOrCreateModelManager(t) {
      return this._modelManager || (this._modelManager = this._register(new ZHc(t, this._modelService, this._keepIdleModels))), this._modelManager;
    }
    async workerWithSyncedResources(t, e = !1) {
      if (this._disposed) return Promise.reject(DOe());
      const n = await this._getProxy();
      return this._getOrCreateModelManager(n).ensureSyncedResources(t, e), n;
    }
    async textualSuggest(t, e, n) {
      const i = await this.workerWithSyncedResources(t),
        r = n.source,
        s = n.flags;
      return i.$textualSuggest(t.map(o => o.toString()), e, r, s);
    }
    dispose() {
      super.dispose(), this._disposed = !0;
    }
  };
Yzc = Ae([F(2, ld)], Yzc), vD(), Bf(), Ep(), mT(), Xi();
var Xzc = class extends Vzc {
  constructor(t, e, n, i, r) {
    const s = new bxl(Gp.asBrowserUri("vs/editor/common/services/editorWebWorkerMain.js"), "TextEditorWorker");
    super(s, t, e, n, i, r);
  }
};
Xzc = Ae([F(0, ld), F(1, ew), F(2, Ni), F(3, yA), F(4, Dd)], Xzc), E(), oT(), Ve(), Jw(), jl(), doe(), Ep(), Js(), Yi(), qt(), Ip(), hu(), $4t(), PT(), ba();
var Qzc = class extends at {
  constructor(t, e) {
    super(), this._markerService = e, this._onDidChangeMarker = this._register(new Ze()), this.onDidChangeMarker = this._onDidChangeMarker.event, this._suppressedRanges = new od(), this._markerDecorations = new od(), t.getModels().forEach(n => this._onModelAdded(n)), this._register(t.onModelAdded(this._onModelAdded, this)), this._register(t.onModelRemoved(this._onModelRemoved, this)), this._register(this._markerService.onMarkerChanged(this._handleMarkerChange, this));
  }
  dispose() {
    super.dispose(), this._markerDecorations.forEach(t => t.dispose()), this._markerDecorations.clear();
  }
  getMarker(t, e) {
    const n = this._markerDecorations.get(t);
    return n && n.getMarker(e) || null;
  }
  getLiveMarkers(t) {
    const e = this._markerDecorations.get(t);
    return e ? e.getMarkers() : [];
  }
  addMarkerSuppression(t, e) {
    let n = this._suppressedRanges.get(t);
    return n || (n = new Set(), this._suppressedRanges.set(t, n)), n.add(e), this._handleMarkerChange([t]), On(() => {
      const i = this._suppressedRanges.get(t);
      i && (i.delete(e), i.size === 0 && this._suppressedRanges.delete(t), this._handleMarkerChange([t]));
    });
  }
  _handleMarkerChange(t) {
    t.forEach(e => {
      const n = this._markerDecorations.get(e);
      n && this._updateDecorations(n);
    });
  }
  _onModelAdded(t) {
    const e = new ydI(t);
    this._markerDecorations.set(t.uri, e), this._updateDecorations(e);
  }
  _onModelRemoved(t) {
    const e = this._markerDecorations.get(t.uri);
    e && (e.dispose(), this._markerDecorations.delete(t.uri)), (t.uri.scheme === Mt.inMemory || t.uri.scheme === Mt.internal || t.uri.scheme === Mt.vscode) && this._markerService?.read({
      resource: t.uri
    }).map(n => n.owner).forEach(n => this._markerService.remove(n, [t.uri]));
  }
  _updateDecorations(t) {
    let e = this._markerService.read({
      resource: t.model.uri,
      take: 500
    });
    const n = this._suppressedRanges.get(t.model.uri);
    n && (e = e.filter(i => !ip.some(n, r => zt.areIntersectingOrTouching(r, i)))), t.update(e) && this._onDidChangeMarker.fire(t.model);
  }
};
Qzc = Ae([F(0, ld), F(1, q3)], Qzc);
var ydI = class extends at {
  constructor(t) {
    super(), this.model = t, this._map = new dpd(), this._register(On(() => {
      this.model.deltaDecorations([...this._map.values()], []), this._map.clear();
    }));
  }
  update(t) {
    const {
      added: e,
      removed: n
    } = Whd(new Set(this._map.keys()), new Set(t));
    if (e.length === 0 && n.length === 0) return !1;
    const i = n.map(o => this._map.get(o)),
      r = e.map(o => ({
        range: this._createDecorationRange(this.model, o),
        options: this._createDecorationOption(o)
      })),
      s = this.model.deltaDecorations(i, r);
    for (const o of n) this._map.delete(o);
    for (let o = 0; o < s.length; o++) this._map.set(e[o], s[o]);
    return !0;
  }
  getMarker(t) {
    return this._map.getKey(t.id);
  }
  getMarkers() {
    const t = [];
    return this._map.forEach((e, n) => {
      const i = this.model.getDecorationRange(e);
      i && t.push([i, n]);
    }), t;
  }
  _createDecorationRange(t, e) {
    let n = zt.lift(e);
    if (e.severity === Qu.Hint && !this._hasMarkerTag(e, 1) && !this._hasMarkerTag(e, 2) && (n = n.setEndPosition(n.startLineNumber, n.startColumn + 2)), n = t.validateRange(n), n.isEmpty()) {
      const i = t.getLineLastNonWhitespaceColumn(n.startLineNumber) || t.getLineMaxColumn(n.startLineNumber);
      if (i === 1 || n.endColumn >= i) return n;
      const r = t.getWordAtPosition(n.getStartPosition());
      r && (n = new zt(n.startLineNumber, r.startColumn, n.endLineNumber, r.endColumn));
    } else if (e.endColumn === Number.MAX_VALUE && e.startColumn === 1 && n.startLineNumber === n.endLineNumber) {
      const i = t.getLineFirstNonWhitespaceColumn(e.startLineNumber);
      i < n.endColumn && (n = new zt(n.startLineNumber, i, n.endLineNumber, n.endColumn), e.startColumn = i);
    }
    return n;
  }
  _createDecorationOption(t) {
    let e, n, i, r, s;
    switch (t.severity) {
      case Qu.Hint:
        this._hasMarkerTag(t, 2) ? e = void 0 : this._hasMarkerTag(t, 1) ? e = "squiggly-unnecessary" : e = "squiggly-hint", i = 0;
        break;
      case Qu.AI:
        e = "squiggly-ai", n = jI(P7t), i = 20, s = {
          color: jI(P7t),
          position: 1
        };
        break;
      case Qu.Info:
        e = "squiggly-info", n = jI(PYo), i = 10, s = {
          color: jI(iJd),
          position: 1
        };
        break;
      case Qu.Warning:
        e = "squiggly-warning", n = jI(Tth), i = 20, s = {
          color: jI(rJd),
          position: 1
        };
        break;
      case Qu.Error:
      default:
        e = "squiggly-error", n = jI(RYo), i = 30, s = {
          color: jI(sJd),
          position: 1
        };
        break;
    }
    return t.tags && (t.tags.indexOf(1) !== -1 && (r = "squiggly-inline-unnecessary"), t.tags.indexOf(2) !== -1 && (r = "squiggly-inline-deprecated")), {
      description: CTd,
      stickiness: 1,
      className: e,
      showIfCollapsed: !0,
      overviewRuler: {
        color: n,
        position: aO.Right
      },
      minimap: s,
      zIndex: i,
      inlineClassName: r
    };
  }
  _hasMarkerTag(t, e) {
    return t.tags ? t.tags.indexOf(e) >= 0 : !1;
  }
};
jli(), oT(), E(), ho(), qt(), PT(), Ve(), hu(), Yi(), Sn(), Lt(), oT();
var SdI = new Set([Mt.inMemory, Mt.vscodeSourceControl, Mt.walkThrough, Mt.walkThroughSnippet, Mt.vscodeChatCodeBlock]),
  kdI = class {
    constructor() {
      this._byResource = new od(), this._byOwner = new Map();
    }
    set(t, e, n) {
      let i = this._byResource.get(t);
      i || (i = new Map(), this._byResource.set(t, i)), i.set(e, n);
      let r = this._byOwner.get(e);
      r || (r = new od(), this._byOwner.set(e, r)), r.set(t, n);
    }
    get(t, e) {
      return this._byResource.get(t)?.get(e);
    }
    delete(t, e) {
      let n = !1,
        i = !1;
      const r = this._byResource.get(t);
      r && (n = r.delete(e));
      const s = this._byOwner.get(e);
      if (s && (i = s.delete(t)), n !== i) throw new Error("illegal state");
      return n && i;
    }
    values(t) {
      return typeof t == "string" ? this._byOwner.get(t)?.values() ?? ip.empty() : st.isUri(t) ? this._byResource.get(t)?.values() ?? ip.empty() : ip.map(ip.concat(...this._byOwner.values()), e => e[1]);
    }
  },
  wdI = class {
    constructor(t) {
      this.errors = 0, this.infos = 0, this.warnings = 0, this.unknowns = 0, this._data = new od(), this._service = t, this._subscription = t.onMarkerChanged(this._update, this);
    }
    dispose() {
      this._subscription.dispose();
    }
    _update(t) {
      for (const e of t) {
        const n = this._data.get(e);
        n && this._substract(n);
        const i = this._resourceStats(e);
        this._add(i), this._data.set(e, i);
      }
    }
    _resourceStats(t) {
      const e = {
        errors: 0,
        warnings: 0,
        infos: 0,
        unknowns: 0
      };
      if (SdI.has(t.scheme)) return e;
      for (const {
        severity: n
      } of this._service.read({
        resource: t
      })) n === Qu.Error ? e.errors += 1 : n === Qu.Warning ? e.warnings += 1 : n === Qu.Info ? e.infos += 1 : e.unknowns += 1;
      return e;
    }
    _substract(t) {
      this.errors -= t.errors, this.warnings -= t.warnings, this.infos -= t.infos, this.unknowns -= t.unknowns;
    }
    _add(t) {
      this.errors += t.errors, this.warnings += t.warnings, this.infos += t.infos, this.unknowns += t.unknowns;
    }
  },
  CdI = class BGn {
    constructor() {
      this._onMarkerChanged = new tMo({
        merge: BGn._merge
      }), this.onMarkerChanged = this._onMarkerChanged.event, this._data = new kdI(), this._stats = new wdI(this), this._filteredResources = new od();
    }
    dispose() {
      this._stats.dispose(), this._onMarkerChanged.dispose();
    }
    getStatistics() {
      return this._stats;
    }
    remove(e, n) {
      for (const i of n || []) this.changeOne(e, i, []);
    }
    changeOne(e, n, i) {
      if (NPo(i)) this._data.delete(n, e) && this._onMarkerChanged.fire([n]);else {
        const r = [];
        for (const s of i) {
          const o = BGn._toMarker(e, n, s);
          o && r.push(o);
        }
        this._data.set(n, e, r), this._onMarkerChanged.fire([n]);
      }
    }
    installResourceFilter(e, n) {
      let i = this._filteredResources.get(e);
      return i || (i = [], this._filteredResources.set(e, i)), i.push(n), this._onMarkerChanged.fire([e]), On(() => {
        const r = this._filteredResources.get(e);
        if (!r) return;
        const s = r.indexOf(n);
        s !== -1 && (r.splice(s, 1), r.length === 0 && this._filteredResources.delete(e), this._onMarkerChanged.fire([e]));
      });
    }
    static _toMarker(e, n, i) {
      let {
        code: r,
        severity: s,
        message: o,
        source: a,
        startLineNumber: l,
        startColumn: c,
        endLineNumber: u,
        endColumn: d,
        relatedInformation: h,
        tags: p,
        modelVersionId: f
      } = i;
      if (o) return l = l > 0 ? l : 1, c = c > 0 ? c : 1, u = u >= l ? u : l, d = d > 0 ? d : c, {
        resource: n,
        owner: e,
        code: r,
        severity: s,
        message: o,
        source: a,
        startLineNumber: l,
        startColumn: c,
        endLineNumber: u,
        endColumn: d,
        relatedInformation: h,
        tags: p,
        modelVersionId: f
      };
    }
    changeAll(e, n) {
      const i = [],
        r = this._data.values(e);
      if (r) for (const s of r) {
        const o = ip.first(s);
        o && (i.push(o.resource), this._data.delete(o.resource, e));
      }
      if (TC(n)) {
        const s = new od();
        for (const {
          resource: o,
          marker: a
        } of n) {
          const l = BGn._toMarker(e, o, a);
          if (!l) continue;
          const c = s.get(o);
          c ? c.push(l) : (s.set(o, [l]), i.push(o));
        }
        for (const [o, a] of s) this._data.set(o, e, a);
      }
      i.length > 0 && this._onMarkerChanged.fire(i);
    }
    _createFilteredMarker(e, n) {
      const i = n.length === 1 ? D(2118, null, n[0]) : D(2119, null, n[0], n.length - 1);
      return {
        owner: "markersFilter",
        resource: e,
        severity: Qu.Info,
        message: i,
        startLineNumber: 1,
        startColumn: 1,
        endLineNumber: 1,
        endColumn: 1
      };
    }
    read(e = Object.create(null)) {
      let {
        owner: n,
        resource: i,
        severities: r,
        take: s
      } = e;
      if ((!s || s < 0) && (s = -1), n && i) {
        const o = this._filteredResources.get(i);
        if (o?.length) return [this._createFilteredMarker(i, o)];
        const a = this._data.get(i, n);
        if (!a) return [];
        const l = [];
        for (const c of a) {
          if (s > 0 && l.length === s) break;
          const u = this._filteredResources.get(i);
          u?.length ? l.push(this._createFilteredMarker(i, u)) : BGn._accept(c, r) && l.push(c);
        }
        return l;
      } else {
        const o = !n && !i ? this._data.values() : this._data.values(i ?? n),
          a = [],
          l = new lZ();
        for (const c of o) for (const u of c) {
          if (l.has(u.resource)) continue;
          if (s > 0 && a.length === s) break;
          const d = this._filteredResources.get(u.resource);
          d?.length ? (a.push(this._createFilteredMarker(u.resource, d)), l.add(u.resource)) : BGn._accept(u, r) && a.push(u);
        }
        return a;
      }
    }
    static _accept(e, n) {
      return n === void 0 || (n & e.severity) === e.severity;
    }
    static _merge(e) {
      const n = new od();
      for (const i of e) for (const r of i) n.set(r, !0);
      return Array.from(n.keys());
    }
  };
E(), qt(), PT(), Ve(), SDi(), sp(), cve(), Sn(), Lt(), ds(), ur(), Vi();
var ZKi = "data-keybinding-context",
  Zzc = class {
    constructor(t, e) {
      this._id = t, this._parent = e, this._value = Object.create(null), this._value._contextId = t;
    }
    get value() {
      return {
        ...this._value
      };
    }
    setValue(t, e) {
      return this._value[t] !== e ? (this._value[t] = e, !0) : !1;
    }
    removeValue(t) {
      return t in this._value ? (delete this._value[t], !0) : !1;
    }
    getValue(t) {
      const e = this._value[t];
      return typeof e > "u" && this._parent ? this._parent.getValue(t) : e;
    }
    updateParent(t) {
      this._parent = t;
    }
    collectAllValues() {
      let t = this._parent ? this._parent.collectAllValues() : Object.create(null);
      return t = {
        ...t,
        ...this._value
      }, delete t._contextId, t;
    }
  },
  Jzc = class extends Zzc {
    constructor() {
      super(-1, null);
    }
    setValue(e, n) {
      return !1;
    }
    removeValue(e) {
      return !1;
    }
    getValue(e) {}
    collectAllValues() {
      return Object.create(null);
    }
  };
Jzc.INSTANCE = new Jzc();