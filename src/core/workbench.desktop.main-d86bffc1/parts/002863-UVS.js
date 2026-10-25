function UVS(e) {
  return !e || typeof e.getValue != "function" || typeof e.positionAt != "function" ? [] : BVS(e);
}
I(), Y9e();
var $VS = /^-+|-+$/g,
  aCm = 100,
  HVS = 5;
function WVS(e, t) {
  let n = [];
  if (t.findRegionSectionHeaders && t.foldingRules?.markers) {
    const i = GVS(e, t);
    n = n.concat(i);
  }
  if (t.findMarkSectionHeaders) {
    const i = jVS(e, t);
    n = n.concat(i);
  }
  return n;
}
function GVS(e, t) {
  const n = [],
    i = e.getLineCount();
  for (let r = 1; r <= i; r++) {
    const s = e.getLineContent(r),
      o = s.match(t.foldingRules.markers.start);
    if (o) {
      const a = {
        startLineNumber: r,
        startColumn: o[0].length + 1,
        endLineNumber: r,
        endColumn: s.length + 1
      };
      if (a.endColumn > a.startColumn) {
        const c = {
          range: a,
          ...VVS(s.substring(o[0].length)),
          shouldBeInComments: !1
        };
        (c.text || c.hasSeparatorLine) && n.push(c);
      }
    }
  }
  return n;
}
function jVS(e, t) {
  const n = [],
    i = e.getLineCount(),
    r = Pas(t.markSectionHeaderRegex),
    s = new RegExp(t.markSectionHeaderRegex, `gdm${r ? "s" : ""}`);
  for (let o = 1; o <= i; o += aCm - HVS) {
    const a = Math.min(o + aCm - 1, i),
      c = [];
    for (let h = o; h <= a; h++) c.push(e.getLineContent(h));
    const l = c.join(`
`);
    s.lastIndex = 0;
    let u;
    for (; (u = s.exec(l)) !== null;) {
      const h = l.substring(0, u.index),
        p = (h.match(/\n/g) || []).length,
        g = o + p,
        f = u[0].split(`
`),
        v = f.length,
        b = g + v - 1,
        y = h.lastIndexOf(`
`) + 1,
        w = u.index - y + 1,
        E = f[f.length - 1],
        x = v === 1 ? w + u[0].length : E.length + 1,
        A = {
          startLineNumber: g,
          startColumn: w,
          endLineNumber: b,
          endColumn: x
        },
        M = (u.groups ?? {}).label ?? "",
        D = ((u.groups ?? {}).separator ?? "") !== "",
        L = {
          range: A,
          text: M,
          hasSeparatorLine: D,
          shouldBeInComments: !0
        };
      (L.text || L.hasSeparatorLine) && (n.length === 0 || n[n.length - 1].range.endLineNumber < L.range.startLineNumber) && n.push(L), s.lastIndex = u.index + u[0].length;
    }
  }
  return n;
}
function VVS(e) {
  e = e.trim();
  const t = e.startsWith("-");
  return e = e.replace($VS, ""), {
    text: e,
    hasSeparatorLine: t
  };
}
var xba = class Nri {
  constructor(t = null) {
    this._foreignModule = t, this._workerTextModelSyncServer = new m5S();
  }
  dispose() {}
  async $ping() {
    return "pong";
  }
  _getModel(t) {
    return this._workerTextModelSyncServer.getModel(t);
  }
  getModels() {
    return this._workerTextModelSyncServer.getModels();
  }
  $acceptNewModel(t) {
    this._workerTextModelSyncServer.$acceptNewModel(t);
  }
  $acceptModelChanged(t, n) {
    this._workerTextModelSyncServer.$acceptModelChanged(t, n);
  }
  $acceptRemovedModel(t) {
    this._workerTextModelSyncServer.$acceptRemovedModel(t);
  }
  async $computeUnicodeHighlights(t, n, i) {
    const r = this._getModel(t);
    return r ? cKo.computeUnicodeHighlights(r, n, i) : {
      ranges: [],
      hasMore: !1,
      ambiguousCharacterCount: 0,
      invisibleCharacterCount: 0,
      nonBasicAsciiCharacterCount: 0
    };
  }
  async $findSectionHeaders(t, n) {
    const i = this._getModel(t);
    return i ? WVS(i, n) : [];
  }
  async $computeDiff(t, n, i, r) {
    const s = this._getModel(t),
      o = this._getModel(n);
    return !s || !o ? null : Nri.computeDiff(s, o, i, r);
  }
  async $computeWordDiff(t, n, i) {
    return OVS(t, n, i);
  }
  async $computeLinesDiff(t, n) {
    const i = fms.fromBinary(new Uint8Array(t));
    return pte.getDefault().computeDiff(i.original, i.modified, n);
  }
  async $computeLinesDiffAsStrings(t, n, i, r) {
    const s = t.split(i),
      o = n.split(i);
    return pte.getDefault().computeDiff(s, o, r);
  }
  static computeDiff(t, n, i, r) {
    const s = r === "advanced" ? pte.getDefault() : pte.getLegacy(),
      o = t.getLinesContent(),
      a = n.getLinesContent(),
      c = s.computeDiff(o, a, i),
      l = c.changes.length > 0 ? !1 : this._modelsAreIdentical(t, n);
    function u(h) {
      return h.map(p => [p.original.startLineNumber, p.original.endLineNumberExclusive, p.modified.startLineNumber, p.modified.endLineNumberExclusive, p.innerChanges?.map(g => [g.originalRange.startLineNumber, g.originalRange.startColumn, g.originalRange.endLineNumber, g.originalRange.endColumn, g.modifiedRange.startLineNumber, g.modifiedRange.startColumn, g.modifiedRange.endLineNumber, g.modifiedRange.endColumn])]);
    }
    return {
      identical: l,
      quitEarly: c.hitTimeout,
      changes: u(c.changes),
      moves: c.moves.map(h => [h.lineRangeMapping.original.startLineNumber, h.lineRangeMapping.original.endLineNumberExclusive, h.lineRangeMapping.modified.startLineNumber, h.lineRangeMapping.modified.endLineNumberExclusive, u(h.changes)])
    };
  }
  static _modelsAreIdentical(t, n) {
    const i = t.getLineCount(),
      r = n.getLineCount();
    if (i !== r) return !1;
    for (let s = 1; s <= i; s++) {
      const o = t.getLineContent(s),
        a = n.getLineContent(s);
      if (o !== a) return !1;
    }
    return !0;
  }
  async $computeDirtyDiff(t, n, i) {
    const r = this._getModel(t),
      s = this._getModel(n);
    if (!r || !s) return null;
    const o = r.getLinesContent(),
      a = s.getLinesContent();
    return new qXs(o, a, {
      shouldComputeCharChanges: !1,
      shouldPostProcessCharChanges: !1,
      shouldIgnoreTrimWhitespace: i,
      shouldMakePrettyDiff: !0,
      maxComputationTime: 1e3
    }).computeDiff().changes;
  }
  async $computeMoreMinimalEdits(t, n, i) {
    const r = this._getModel(t);
    if (!r) return n;
    const s = [];
    let o;
    n = n.slice(0).sort((c, l) => {
      if (c.range && l.range) return _t.compareRangesUsingStarts(c.range, l.range);
      const u = c.range ? 0 : 1,
        h = l.range ? 0 : 1;
      return u - h;
    });
    let a = 0;
    for (let c = 1; c < n.length; c++) _t.getEndPosition(n[a].range).equals(_t.getStartPosition(n[c].range)) ? (n[a].range = _t.fromPositions(_t.getStartPosition(n[a].range), _t.getEndPosition(n[c].range)), n[a].text += n[c].text) : (a++, n[a] = n[c]);
    n.length = a + 1;
    for (let {
      range: c,
      text: l,
      eol: u
    } of n) {
      if (typeof u == "number" && (o = u), _t.isEmpty(c) && !l) continue;
      const h = r.getValueInRange(c);
      if (l = l.replace(/\r\n|\n|\r/g, r.eol), h === l) continue;
      if (Math.max(l.length, h.length) > Nri._diffLimit) {
        s.push({
          range: c,
          text: l
        });
        continue;
      }
      const p = tYg(h, l, i),
        g = r.offsetAt(_t.lift(c).getStartPosition());
      for (const f of p) {
        const v = r.positionAt(g + f.originalStart),
          b = r.positionAt(g + f.originalStart + f.originalLength),
          y = {
            text: l.substr(f.modifiedStart, f.modifiedLength),
            range: {
              startLineNumber: v.lineNumber,
              startColumn: v.column,
              endLineNumber: b.lineNumber,
              endColumn: b.column
            }
          };
        r.getValueInRange(y.range) !== y.text && s.push(y);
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
  $computeHumanReadableDiff(t, n, i) {
    const r = this._getModel(t);
    if (!r) return n;
    const s = [];
    let o;
    n = n.slice(0).sort((l, u) => {
      if (l.range && u.range) return _t.compareRangesUsingStarts(l.range, u.range);
      const h = l.range ? 0 : 1,
        p = u.range ? 0 : 1;
      return h - p;
    });
    for (let {
      range: l,
      text: u,
      eol: h
    } of n) {
      let p = function (E, x) {
          return new Yn(E.lineNumber + x.lineNumber - 1, x.lineNumber === 1 ? E.column + x.column - 1 : x.column);
        },
        g = function (E, x) {
          const A = [];
          for (let M = x.startLineNumber; M <= x.endLineNumber; M++) {
            const D = E[M - 1];
            M === x.startLineNumber && M === x.endLineNumber ? A.push(D.substring(x.startColumn - 1, x.endColumn - 1)) : M === x.startLineNumber ? A.push(D.substring(x.startColumn - 1)) : M === x.endLineNumber ? A.push(D.substring(0, x.endColumn - 1)) : A.push(D);
          }
          return A;
        };
      var a = p,
        c = g;
      if (typeof h == "number" && (o = h), _t.isEmpty(l) && !u) continue;
      const f = r.getValueInRange(l);
      if (u = u.replace(/\r\n|\n|\r/g, r.eol), f === u) continue;
      if (Math.max(u.length, f.length) > Nri._diffLimit) {
        s.push({
          range: l,
          text: u
        });
        continue;
      }
      const v = f.split(/\r\n|\n|\r/),
        b = u.split(/\r\n|\n|\r/),
        y = pte.getDefault().computeDiff(v, b, i),
        w = _t.lift(l).getStartPosition();
      for (const E of y.changes) if (E.innerChanges) for (const x of E.innerChanges) s.push({
        range: _t.fromPositions(p(w, x.originalRange.getStartPosition()), p(w, x.originalRange.getEndPosition())),
        text: g(b, x.modifiedRange).join(r.eol)
      });else throw new ld("The experimental diff algorithm always produces inner changes");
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
  async $computeLinks(t) {
    const n = this._getModel(t);
    return n ? LVS(n) : null;
  }
  async $computeDefaultDocumentColors(t) {
    const n = this._getModel(t);
    return n ? UVS(n) : null;
  }
  async $textualSuggest(t, n, i, r) {
    const s = new Dk(),
      o = new RegExp(i, r),
      a = new Set();
    e: for (const c of t) {
      const l = this._getModel(c);
      if (l) {
        for (const u of l.words(o)) if (!(u === n || !isNaN(Number(u))) && (a.add(u), a.size > Nri._suggestionsLimit)) break e;
      }
    }
    return {
      words: Array.from(a),
      duration: s.elapsed()
    };
  }
  async $computeWordRanges(t, n, i, r) {
    const s = this._getModel(t);
    if (!s) return Object.create(null);
    const o = new RegExp(i, r),
      a = Object.create(null);
    for (let c = n.startLineNumber; c < n.endLineNumber; c++) {
      const l = s.getLineWords(c, o);
      for (const u of l) {
        if (!isNaN(Number(u.word))) continue;
        let h = a[u.word];
        h || (h = [], a[u.word] = h), h.push({
          startLineNumber: c,
          startColumn: u.startColumn,
          endLineNumber: c,
          endColumn: u.endColumn
        });
      }
    }
    return a;
  }
  async $navigateValueSet(t, n, i, r, s) {
    const o = this._getModel(t);
    if (!o) return null;
    const a = new RegExp(r, s);
    n.startColumn === n.endColumn && (n = {
      startLineNumber: n.startLineNumber,
      startColumn: n.startColumn,
      endLineNumber: n.endLineNumber,
      endColumn: n.endColumn + 1
    });
    const c = o.getValueInRange(n),
      l = o.getWordAtPosition({
        lineNumber: n.startLineNumber,
        column: n.startColumn
      }, a);
    if (!l) return null;
    const u = o.getValueInRange(l);
    return NVS.INSTANCE.navigateValueSet(n, c, l, u, i);
  }
  $fmr(t, n) {
    if (!this._foreignModule || typeof this._foreignModule[t] != "function") return Promise.reject(new Error("Missing requestHandler or method: " + t));
    try {
      return Promise.resolve(this._foreignModule[t].apply(this._foreignModule, n));
    } catch (i) {
      return Promise.reject(i);
    }
  }
};
xba._diffLimit = 1e5, xba._suggestionsLimit = 1e4;
var qVS = xba;
Gl(), L_(), br(), Xn(), sR(), ii(), Ih(), BSn(), Due(), bA(), ro(), Jt(), Su(), I();
var cCm = class $8a {
  static getChannel(t) {
    return t.getChannel($8a.CHANNEL_NAME);
  }
  static setChannel(t, n) {
    t.setChannel($8a.CHANNEL_NAME, n);
  }
};
cCm.CHANNEL_NAME = "editorWorkerHost";
var zVS = cCm,
  lCm = 300 * 1e3;
function iFe(e, t) {
  const n = e.getModel(t);
  return !(!n || n.isTooLargeForSyncing());
}
var Aba = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._languageConfigurationService = r, this._modelService = t, this._workerManager = this._register(new Rba(e, this._modelService)), this._logService = i, this._register(s.linkProvider.register({
      language: "*",
      hasAccessToAllModels: !0
    }, {
      provideLinks: async (o, a) => {
        if (!iFe(this._modelService, o.uri)) return Promise.resolve({
          links: []
        });
        const l = await (await this._workerWithResources([o.uri])).$computeLinks(o.uri.toString());
        return l && {
          links: l
        };
      }
    })), this._register(s.completionProvider.register("*", new KVS(this._workerManager, n, this._modelService, this._languageConfigurationService)));
  }
  dispose() {
    super.dispose();
  }
  canComputeUnicodeHighlights(e) {
    return iFe(this._modelService, e);
  }
  async computedUnicodeHighlights(e, t, n) {
    return (await this._workerWithResources([e])).$computeUnicodeHighlights(e.toString(), t, n);
  }
  async computeDiff(e, t, n, i) {
    const s = await (await this._workerWithResources([e, t], !0)).$computeDiff(e.toString(), t.toString(), n, i);
    if (!s) return null;
    return {
      identical: s.identical,
      quitEarly: s.quitEarly,
      changes: a(s.changes),
      moves: s.moves.map(c => new xds(new Mue(new Zl(c[0], c[1]), new Zl(c[2], c[3])), a(c[4])))
    };
    function a(c) {
      return c.map(l => new j3(new Zl(l[0], l[1]), new Zl(l[2], l[3]), l[4]?.map(u => new FV(new _t(u[0], u[1], u[2], u[3]), new _t(u[4], u[5], u[6], u[7])))));
    }
  }
  async computeWordDiff_FOR_STRINGS_SMALLER_THAN_100_KB_ONLY(e, t, n) {
    const r = await (await this._workerWithResources([])).$computeWordDiff(e, t, n);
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
  async computeLinesDiff(e, t, n) {
    const r = new fms({
      original: e,
      modified: t
    }).toBinary();
    return await (await this._workerWithResources([])).$computeLinesDiff(r.buffer, n);
  }
  async computeLinesDiffAsStrings(e, t, n, i) {
    return await (await this._workerWithResources([])).$computeLinesDiffAsStrings(e, t, n, i);
  }
  canComputeDirtyDiff(e, t) {
    return iFe(this._modelService, e) && iFe(this._modelService, t);
  }
  async computeDirtyDiff(e, t, n) {
    return (await this._workerWithResources([e, t])).$computeDirtyDiff(e.toString(), t.toString(), n);
  }
  async computeMoreMinimalEdits(e, t, n = !1) {
    if (iy(t)) {
      if (!iFe(this._modelService, e)) return Promise.resolve(t);
      const i = Dk.create(),
        r = this._workerWithResources([e]).then(s => s.$computeMoreMinimalEdits(e.toString(), t, n));
      return r.finally(() => this._logService.trace("FORMAT#computeMoreMinimalEdits", e.toString(!0), i.elapsed())), Promise.race([r, $l(1e3).then(() => t)]);
    } else return Promise.resolve(void 0);
  }
  computeHumanReadableDiff(e, t) {
    if (iy(t)) {
      if (!iFe(this._modelService, e)) return Promise.resolve(t);
      const n = Dk.create(),
        i = {
          ignoreTrimWhitespace: !1,
          maxComputationTimeMs: 1e3,
          computeMoves: !1
        },
        r = this._workerWithResources([e]).then(s => s.$computeHumanReadableDiff(e.toString(), t, i)).catch(s => (Vr(s), this.computeMoreMinimalEdits(e, t, !0)));
      return r.finally(() => this._logService.trace("FORMAT#computeHumanReadableDiff", e.toString(!0), n.elapsed())), r;
    } else return Promise.resolve(void 0);
  }
  canNavigateValueSet(e) {
    return iFe(this._modelService, e);
  }
  async navigateValueSet(e, t, n) {
    const i = this._modelService.getModel(e);
    if (!i) return null;
    const r = this._languageConfigurationService.getLanguageConfiguration(i.getLanguageId()).getWordDefinition(),
      s = r.source,
      o = r.flags;
    return (await this._workerWithResources([e])).$navigateValueSet(e.toString(), t, n, s, o);
  }
  canComputeWordRanges(e) {
    return iFe(this._modelService, e);
  }
  async computeWordRanges(e, t) {
    const n = this._modelService.getModel(e);
    if (!n) return Promise.resolve(null);
    const i = this._languageConfigurationService.getLanguageConfiguration(n.getLanguageId()).getWordDefinition(),
      r = i.source,
      s = i.flags;
    return (await this._workerWithResources([e])).$computeWordRanges(e.toString(), t, r, s);
  }
  async findSectionHeaders(e, t) {
    return (await this._workerWithResources([e])).$findSectionHeaders(e.toString(), t);
  }
  async computeDefaultDocumentColors(e) {
    return (await this._workerWithResources([e])).$computeDefaultDocumentColors(e.toString());
  }
  async _workerWithResources(e, t = !1) {
    return await (await this._workerManager.withWorker()).workerWithSyncedResources(e, t);
  }
};
Aba = re([C(1, yc), C(2, Fv), C(3, Gn), C(4, bC), C(5, sl)], Aba);
var KVS = class {
    constructor(e, t, n, i) {
      this.languageConfigurationService = i, this._debugDisplayName = "wordbasedCompletions", this._workerManager = e, this._configurationService = t, this._modelService = n;
    }
    async provideCompletionItems(e, t) {
      const n = this._configurationService.getValue(e.uri, t, "editor");
      if (n.wordBasedSuggestions === "off") return;
      const i = [];
      if (n.wordBasedSuggestions === "currentDocument") iFe(this._modelService, e.uri) && i.push(e.uri);else for (const u of this._modelService.getModels()) iFe(this._modelService, u.uri) && (u === e ? i.unshift(u.uri) : (n.wordBasedSuggestions === "allDocuments" || u.getLanguageId() === e.getLanguageId()) && i.push(u.uri));
      if (i.length === 0) return;
      const r = this.languageConfigurationService.getLanguageConfiguration(e.getLanguageId()).getWordDefinition(),
        s = e.getWordAtPosition(t),
        o = s ? new _t(t.lineNumber, s.startColumn, t.lineNumber, s.endColumn) : _t.fromPositions(t),
        a = o.setEndPosition(t.lineNumber, t.column),
        l = await (await this._workerManager.withWorker()).textualSuggest(i, s?.word, r);
      if (l) return {
        duration: l.duration,
        suggestions: l.words.map(u => ({
          kind: nf.Text,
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
  Rba = class extends Ee {
    constructor(e, t) {
      super(), this._workerDescriptor = e, this._modelService = t, this._editorWorkerClient = null, this._lastWorkerUsedTime = new Date().getTime(), this._register(new S3t()).cancelAndSet(() => this._checkStopIdleWorker(), Math.round(lCm / 2), rn), this._register(this._modelService.onModelRemoved(i => this._checkStopEmptyWorker()));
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
      new Date().getTime() - this._lastWorkerUsedTime > lCm && (this._editorWorkerClient.dispose(), this._editorWorkerClient = null);
    }
    withWorker() {
      return this._lastWorkerUsedTime = new Date().getTime(), this._editorWorkerClient || (this._editorWorkerClient = new Mba(this._workerDescriptor, !1, this._modelService)), Promise.resolve(this._editorWorkerClient);
    }
  };
Rba = re([C(1, yc)], Rba);
var YVS = class {
    constructor(e) {
      this._instance = e, this.proxy = this._instance;
    }
    dispose() {
      this._instance.dispose();
    }
    setChannel(e, t) {
      throw new Error("Not supported");
    }
    getChannel(e) {
      throw new Error("Not supported");
    }
  },
  Mba = class extends Ee {
    constructor(e, t, n) {
      super(), this._workerDescriptorOrWorker = e, this._disposed = !1, this._modelService = n, this._keepIdleModels = t, this._worker = null, this._modelManager = null;
    }
    fhr(e, t) {
      throw new Error("Not implemented!");
    }
    _getOrCreateWorker() {
      if (!this._worker) try {
        this._worker = this._register(TEt(this._workerDescriptorOrWorker)), zVS.setChannel(this._worker, this._createEditorWorkerHost());
      } catch (e) {
        _6o(e), this._worker = this._createFallbackLocalWorker();
      }
      return this._worker;
    }
    async _getProxy() {
      try {
        const e = this._getOrCreateWorker().proxy;
        return await e.$ping(), e;
      } catch (e) {
        return _6o(e), this._worker = this._createFallbackLocalWorker(), this._worker.proxy;
      }
    }
    _createFallbackLocalWorker() {
      return new YVS(new qVS(null));
    }
    _createEditorWorkerHost() {
      return {
        $fhr: (e, t) => this.fhr(e, t)
      };
    }
    _getOrCreateModelManager(e) {
      return this._modelManager || (this._modelManager = this._register(new Pga(e, this._modelService, this._keepIdleModels))), this._modelManager;
    }
    async workerWithSyncedResources(e, t = !1) {
      if (this._disposed) return Promise.reject(Pfe());
      const n = await this._getProxy();
      return this._getOrCreateModelManager(n).ensureSyncedResources(e, t), n;
    }
    async textualSuggest(e, t, n) {
      const i = await this.workerWithSyncedResources(e),
        r = n.source,
        s = n.flags;
      return i.$textualSuggest(e.map(o => o.toString()), t, r, s);
    }
    dispose() {
      super.dispose(), this._disposed = !0;
    }
  };
Mba = re([C(2, yc)], Mba), VT(), Ih(), Gl(), L_(), Xn();
var Dba = class extends Aba {
  constructor(e, t, n, i, r) {
    const s = new w6o($d.asBrowserUri("vs/editor/common/services/editorWebWorkerMain.js"), "TextEditorWorker");
    super(s, e, t, n, i, r);
  }
};
Dba = re([C(0, yc), C(1, Fv), C(2, Gn), C(3, bC), C(4, sl)], Dba), I(), W_(), we(), Ab(), us(), RV(), Gl(), rr(), hi(), Ct(), oc(), lc(), Dfe(), Ag(), xo();
var Pba = class extends Ee {
  constructor(e, t) {
    super(), this._markerService = t, this._onDidChangeMarker = this._register(new be()), this.onDidChangeMarker = this._onDidChangeMarker.event, this._suppressedRanges = new $c(), this._markerDecorations = new $c(), e.getModels().forEach(n => this._onModelAdded(n)), this._register(e.onModelAdded(this._onModelAdded, this)), this._register(e.onModelRemoved(this._onModelRemoved, this)), this._register(this._markerService.onMarkerChanged(this._handleMarkerChange, this));
  }
  dispose() {
    super.dispose(), this._markerDecorations.forEach(e => e.dispose()), this._markerDecorations.clear();
  }
  getMarker(e, t) {
    const n = this._markerDecorations.get(e);
    return n && n.getMarker(t) || null;
  }
  getLiveMarkers(e) {
    const t = this._markerDecorations.get(e);
    return t ? t.getMarkers() : [];
  }
  addMarkerSuppression(e, t) {
    let n = this._suppressedRanges.get(e);
    return n || (n = new Set(), this._suppressedRanges.set(e, n)), n.add(t), this._handleMarkerChange([e]), en(() => {
      const i = this._suppressedRanges.get(e);
      i && (i.delete(t), i.size === 0 && this._suppressedRanges.delete(e), this._handleMarkerChange([e]));
    });
  }
  _handleMarkerChange(e) {
    e.forEach(t => {
      const n = this._markerDecorations.get(t);
      n && this._updateDecorations(n);
    });
  }
  _onModelAdded(e) {
    const t = new XVS(e);
    this._markerDecorations.set(e.uri, t), this._updateDecorations(t);
  }
  _onModelRemoved(e) {
    const t = this._markerDecorations.get(e.uri);
    t && (t.dispose(), this._markerDecorations.delete(e.uri)), (e.uri.scheme === ft.inMemory || e.uri.scheme === ft.internal || e.uri.scheme === ft.vscode) && this._markerService?.read({
      resource: e.uri
    }).map(n => n.owner).forEach(n => this._markerService.remove(n, [e.uri]));
  }
  _updateDecorations(e) {
    let t = this._markerService.read({
      resource: e.model.uri,
      take: 500
    });
    const n = this._suppressedRanges.get(e.model.uri);
    n && (t = t.filter(i => !ba.some(n, r => _t.areIntersectingOrTouching(r, i)))), e.update(t) && this._onDidChangeMarker.fire(e.model);
  }
};
Pba = re([C(0, yc), C(1, tT)], Pba);
var XVS = class extends Ee {
  constructor(e) {
    super(), this.model = e, this._map = new f6c(), this._register(en(() => {
      this.model.deltaDecorations([...this._map.values()], []), this._map.clear();
    }));
  }
  update(e) {
    const {
      added: t,
      removed: n
    } = Rvn(new Set(this._map.keys()), new Set(e));
    if (t.length === 0 && n.length === 0) return !1;
    const i = n.map(o => this._map.get(o)),
      r = t.map(o => ({
        range: this._createDecorationRange(this.model, o),
        options: this._createDecorationOption(o)
      })),
      s = this.model.deltaDecorations(i, r);
    for (const o of n) this._map.delete(o);
    for (let o = 0; o < s.length; o++) this._map.set(t[o], s[o]);
    return !0;
  }
  getMarker(e) {
    return this._map.getKey(e.id);
  }
  getMarkers() {
    const e = [];
    return this._map.forEach((t, n) => {
      const i = this.model.getDecorationRange(t);
      i && e.push([i, n]);
    }), e;
  }
  _createDecorationRange(e, t) {
    let n = _t.lift(t);
    if (t.severity === ac.Hint && !this._hasMarkerTag(t, 1) && !this._hasMarkerTag(t, 2) && (n = n.setEndPosition(n.startLineNumber, n.startColumn + 2)), n = e.validateRange(n), n.isEmpty()) {
      const i = e.getLineLastNonWhitespaceColumn(n.startLineNumber) || e.getLineMaxColumn(n.startLineNumber);
      if (i === 1 || n.endColumn >= i) return n;
      const r = e.getWordAtPosition(n.getStartPosition());
      r && (n = new _t(n.startLineNumber, r.startColumn, n.endLineNumber, r.endColumn));
    } else if (t.endColumn === Number.MAX_VALUE && t.startColumn === 1 && n.startLineNumber === n.endLineNumber) {
      const i = e.getLineFirstNonWhitespaceColumn(t.startLineNumber);
      i < n.endColumn && (n = new _t(n.startLineNumber, i, n.endLineNumber, n.endColumn), t.startColumn = i);
    }
    return n;
  }
  _createDecorationOption(e) {
    let t, n, i, r, s;
    switch (e.severity) {
      case ac.Hint:
        this._hasMarkerTag(e, 2) ? t = void 0 : this._hasMarkerTag(e, 1) ? t = "squiggly-unnecessary" : t = "squiggly-hint", i = 0;
        break;
      case ac.AI:
        t = "squiggly-ai", n = jS(ise), i = 20, s = {
          color: jS(ise),
          position: 1
        };
        break;
      case ac.Info:
        t = "squiggly-info", n = jS(Cwi), i = 10, s = {
          color: jS(mGc),
          position: 1
        };
        break;
      case ac.Warning:
        t = "squiggly-warning", n = jS(hqc), i = 20, s = {
          color: jS(gGc),
          position: 1
        };
        break;
      case ac.Error:
      default:
        t = "squiggly-error", n = jS(wwi), i = 30, s = {
          color: jS(fGc),
          position: 1
        };
        break;
    }
    return e.tags && (e.tags.indexOf(1) !== -1 && (r = "squiggly-inline-unnecessary"), e.tags.indexOf(2) !== -1 && (r = "squiggly-inline-deprecated")), {
      description: d8c,
      stickiness: 1,
      className: t,
      showIfCollapsed: !0,
      overviewRuler: {
        color: n,
        position: ME.Right
      },
      minimap: s,
      zIndex: i,
      inlineClassName: r
    };
  }
  _hasMarkerTag(e, t) {
    return e.tags ? e.tags.indexOf(t) >= 0 : !1;
  }
};
eSn(), W_(), I(), br(), Ct(), Ag(), we(), lc(), hi(), Qt(), ut(), W_();
var k1r = new Set([ft.inMemory, ft.vscodeSourceControl, ft.walkThrough, ft.walkThroughSnippet, ft.vscodeChatCodeBlock]),
  ZVS = class {
    constructor() {
      this._byResource = new $c(), this._byOwner = new Map();
    }
    set(e, t, n) {
      let i = this._byResource.get(e);
      i || (i = new Map(), this._byResource.set(e, i)), i.set(t, n);
      let r = this._byOwner.get(t);
      r || (r = new $c(), this._byOwner.set(t, r)), r.set(e, n);
    }
    get(e, t) {
      return this._byResource.get(e)?.get(t);
    }
    delete(e, t) {
      let n = !1,
        i = !1;
      const r = this._byResource.get(e);
      r && (n = r.delete(t));
      const s = this._byOwner.get(t);
      if (s && (i = s.delete(e)), n !== i) throw new Error("illegal state");
      return n && i;
    }
    values(e) {
      return typeof e == "string" ? this._byOwner.get(e)?.values() ?? ba.empty() : Ae.isUri(e) ? this._byResource.get(e)?.values() ?? ba.empty() : ba.map(ba.concat(...this._byOwner.values()), t => t[1]);
    }
  },
  QVS = class {
    constructor(e) {
      this.errors = 0, this.infos = 0, this.warnings = 0, this.unknowns = 0, this._data = new $c(), this._service = e, this._subscription = e.onMarkerChanged(this._update, this);
    }
    dispose() {
      this._subscription.dispose();
    }
    _update(e) {
      for (const t of e) {
        const n = this._data.get(t);
        n && this._substract(n);
        const i = this._resourceStats(t);
        this._add(i), this._data.set(t, i);
      }
    }
    _resourceStats(e) {
      const t = {
        errors: 0,
        warnings: 0,
        infos: 0,
        unknowns: 0
      };
      if (k1r.has(e.scheme)) return t;
      for (const {
        severity: n
      } of this._service.read({
        resource: e
      })) n === ac.Error ? t.errors += 1 : n === ac.Warning ? t.warnings += 1 : n === ac.Info ? t.infos += 1 : t.unknowns += 1;
      return t;
    }
    _substract(e) {
      this.errors -= e.errors, this.warnings -= e.warnings, this.infos -= e.infos, this.unknowns -= e.unknowns;
    }
    _add(e) {
      this.errors += e.errors, this.warnings += e.warnings, this.infos += e.infos, this.unknowns += e.unknowns;
    }
  },
  JVS = class scn {
    constructor() {
      this._onMarkerChanged = new lts({
        merge: scn._merge
      }), this.onMarkerChanged = this._onMarkerChanged.event, this._data = new ZVS(), this._stats = new QVS(this), this._filteredResources = new $c();
    }
    dispose() {
      this._stats.dispose(), this._onMarkerChanged.dispose();
    }
    getStatistics() {
      return this._stats;
    }
    remove(t, n) {
      for (const i of n || []) this.changeOne(t, i, []);
    }
    changeOne(t, n, i) {
      if (zbi(i)) this._data.delete(n, t) && this._onMarkerChanged.fire([n]);else {
        const r = [];
        for (const s of i) {
          const o = scn._toMarker(t, n, s);
          o && r.push(o);
        }
        this._data.set(n, t, r), this._onMarkerChanged.fire([n]);
      }
    }
    installResourceFilter(t, n) {
      let i = this._filteredResources.get(t);
      return i || (i = [], this._filteredResources.set(t, i)), i.push(n), this._onMarkerChanged.fire([t]), en(() => {
        const r = this._filteredResources.get(t);
        if (!r) return;
        const s = r.indexOf(n);
        s !== -1 && (r.splice(s, 1), r.length === 0 && this._filteredResources.delete(t), this._onMarkerChanged.fire([t]));
      });
    }
    static _toMarker(t, n, i) {
      let {
        code: r,
        severity: s,
        message: o,
        source: a,
        startLineNumber: c,
        startColumn: l,
        endLineNumber: u,
        endColumn: h,
        relatedInformation: p,
        tags: g,
        modelVersionId: f
      } = i;
      if (o) return c = c > 0 ? c : 1, l = l > 0 ? l : 1, u = u >= c ? u : c, h = h > 0 ? h : l, {
        resource: n,
        owner: t,
        code: r,
        severity: s,
        message: o,
        source: a,
        startLineNumber: c,
        startColumn: l,
        endLineNumber: u,
        endColumn: h,
        relatedInformation: p,
        tags: g,
        modelVersionId: f
      };
    }
    changeAll(t, n) {
      const i = [],
        r = this._data.values(t);
      if (r) for (const s of r) {
        const o = ba.first(s);
        o && (i.push(o.resource), this._data.delete(o.resource, t));
      }
      if (iy(n)) {
        const s = new $c();
        for (const {
          resource: o,
          marker: a
        } of n) {
          const c = scn._toMarker(t, o, a);
          if (!c) continue;
          const l = s.get(o);
          l ? l.push(c) : (s.set(o, [c]), i.push(o));
        }
        for (const [o, a] of s) this._data.set(o, t, a);
      }
      i.length > 0 && this._onMarkerChanged.fire(i);
    }
    _createFilteredMarker(t, n) {
      const i = n.length === 1 ? k(2118, null, n[0]) : k(2119, null, n[0], n.length - 1);
      return {
        owner: "markersFilter",
        resource: t,
        severity: ac.Info,
        message: i,
        startLineNumber: 1,
        startColumn: 1,
        endLineNumber: 1,
        endColumn: 1
      };
    }
    read(t = Object.create(null)) {
      let {
        owner: n,
        resource: i,
        severities: r,
        take: s
      } = t;
      if ((!s || s < 0) && (s = -1), n && i) {
        const o = this._filteredResources.get(i);
        if (o?.length) return [this._createFilteredMarker(i, o)];
        const a = this._data.get(i, n);
        if (!a) return [];
        const c = [];
        for (const l of a) {
          if (s > 0 && c.length === s) break;
          const u = this._filteredResources.get(i);
          u?.length ? c.push(this._createFilteredMarker(i, u)) : scn._accept(l, r) && c.push(l);
        }
        return c;
      } else {
        const o = !n && !i ? this._data.values() : this._data.values(i ?? n),
          a = [],
          c = new UO();
        for (const l of o) for (const u of l) {
          if (c.has(u.resource)) continue;
          if (s > 0 && a.length === s) break;
          const h = this._filteredResources.get(u.resource);
          h?.length ? (a.push(this._createFilteredMarker(u.resource, h)), c.add(u.resource)) : scn._accept(u, r) && a.push(u);
        }
        return a;
      }
    }
    static _accept(t, n) {
      return n === void 0 || (n & t.severity) === t.severity;
    }
    static _merge(t) {
      const n = new $c();
      for (const i of t) for (const r of i) n.set(r, !0);
      return Array.from(n.keys());
    }
  };
I(), Ct(), Ag(), we(), UF(), bu(), gee(), Qt(), ut(), wi(), Sn(), dn();
var AKn = "data-keybinding-context",
  Lba = class {
    constructor(e, t) {
      this._id = e, this._parent = t, this._value = Object.create(null), this._value._contextId = e;
    }
    get value() {
      return {
        ...this._value
      };
    }
    setValue(e, t) {
      return this._value[e] !== t ? (this._value[e] = t, !0) : !1;
    }
    removeValue(e) {
      return e in this._value ? (delete this._value[e], !0) : !1;
    }
    getValue(e) {
      const t = this._value[e];
      return typeof t > "u" && this._parent ? this._parent.getValue(e) : t;
    }
    updateParent(e) {
      this._parent = e;
    }
    collectAllValues() {
      let e = this._parent ? this._parent.collectAllValues() : Object.create(null);
      return e = {
        ...e,
        ...this._value
      }, delete e._contextId, e;
    }
  },
  Nba = class extends Lba {
    constructor() {
      super(-1, null);
    }
    setValue(t, n) {
      return !1;
    }
    removeValue(t) {
      return !1;
    }
    getValue(t) {}
    collectAllValues() {
      return Object.create(null);
    }
  };
Nba.INSTANCE = new Nba();