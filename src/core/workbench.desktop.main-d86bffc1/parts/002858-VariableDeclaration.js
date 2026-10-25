var hjS = "editor.experimental.treeSitterTelemetry",
  pjS = "tree-sitter.wasm",
  z_a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._modelService = e, this._configurationService = n, this._environmentService = i, this._treeSitterImporter = r, this._instantiationService = s, this._textModelTreeSitters = this._register(new fo()), this._registeredLanguages = new Map(), this._onDidUpdateTree = this._register(new be()), this.onDidUpdateTree = this._onDidUpdateTree.event, this.isTest = !1, this._hasInit = !1, this._treeSitterLanguages = this._register(new ljS(this._treeSitterImporter, t, this._environmentService, this._registeredLanguages)), this.onDidAddLanguage = this._treeSitterLanguages.onDidAddLanguage, this._register(this._configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration(m1r) && this._supportedLanguagesChanged();
      })), this._supportedLanguagesChanged();
    }
    getOrInitLanguage(e) {
      return this._treeSitterLanguages.getOrInitLanguage(e);
    }
    getParseResult(e) {
      return this._textModelTreeSitters.get(e)?.textModelTreeSitter;
    }
    async getTree(e, t) {
      const n = await this.getLanguage(t),
        i = await this._treeSitterImporter.getParserClass();
      if (n) {
        const r = new i();
        return r.setLanguage(n), r.parse(e) ?? void 0;
      }
    }
    getTreeSync(e, t) {
      const n = this.getOrInitLanguage(t),
        i = this._treeSitterImporter.parserClass;
      if (n && i) {
        const r = new i();
        return r.setLanguage(n), r.parse(e) ?? void 0;
      }
    }
    async getLanguage(e) {
      return await this._init, this._treeSitterLanguages.getLanguage(e);
    }
    async _doInitParser() {
      const e = await this._treeSitterImporter.getParserClass(),
        t = this._environmentService,
        n = this.isTest;
      return await e.init({
        locateFile(i, r) {
          const s = `${vwm(t)}/${pjS}`;
          return n ? $d.asFileUri(s).toString(!0) : $d.asBrowserUri(s).toString(!0);
        }
      }), !0;
    }
    async _initParser(e) {
      return this._hasInit ? this._init : (e ? (this._hasInit = !0, this._init = this._doInitParser(), this._init.then(() => this._registerModelServiceListeners())) : this._init = Promise.resolve(!1), this._init);
    }
    async _supportedLanguagesChanged() {
      let e = !1;
      const t = n => {
        this._getSetting(n) ? (e = !0, this._addGrammar(n, `tree-sitter-${n}`)) : this._removeGrammar(n);
      };
      for (const n of V_a) t(n);
      return this._initParser(e);
    }
    _getSetting(e) {
      const t = this._configurationService.getValue(`${m1r}.${e}`);
      return !t && V_a.includes(e) ? this._configurationService.getValue(hjS) : t;
    }
    async _registerModelServiceListeners() {
      this._register(this._modelService.onModelAdded(e => {
        this._createTextModelTreeSitter(e);
      })), this._register(this._modelService.onModelRemoved(e => {
        this._textModelTreeSitters.deleteAndDispose(e);
      })), this._modelService.getModels().forEach(e => this._createTextModelTreeSitter(e));
    }
    async getTextModelTreeSitter(e, t = !1) {
      return await this.getLanguage(e.getLanguageId()), this._createTextModelTreeSitter(e, t);
    }
    _createTextModelTreeSitter(e, t = !0) {
      const n = this._instantiationService.createInstance(q_a, e, this._treeSitterLanguages, t),
        i = new We();
      return i.add(n), i.add(n.onDidChangeParseResult(r => this._handleOnDidChangeParseResult(r, e))), this._textModelTreeSitters.set(e, {
        textModelTreeSitter: n,
        disposables: i,
        dispose: i.dispose.bind(i)
      }), n;
    }
    _handleOnDidChangeParseResult(e, t) {
      this._onDidUpdateTree.fire({
        textModel: t,
        ranges: e.ranges,
        versionId: e.versionId,
        tree: e.tree,
        languageId: e.languageId,
        hasInjections: e.hasInjections
      });
    }
    _addGrammar(e, t) {
      this._registeredLanguages.has(e) || this._registeredLanguages.set(e, t);
    }
    _removeGrammar(e) {
      this._registeredLanguages.has(e) && this._registeredLanguages.delete(e);
    }
  };
z_a = re([C(0, yc), C(1, Mi), C(2, qt), C(3, rv), C(4, g1r), C(5, wt)], z_a), I(), Ct(), we(), hi(), Vp(), Sn(), Wi(), Mn(), nt(), El(), sR(), Kzc(), qzc(), rr(), qn(), Kas(), I(), Ct(), we(), kd(), rr();
var K_a = class extends Ee {
  constructor(e, t, n) {
    super(), this._languageId = e, this._codeEditorService = t, this._treeSitterParserService = n, this._textModels = new Set(), this._languageEditors = this._register(new fo()), this._allEditors = this._register(new fo()), this._onDidChangeViewport = this._register(new be()), this.onDidChangeViewport = this._onDidChangeViewport.event, this._register(this._codeEditorService.onCodeEditorAdd(this._onCodeEditorAdd, this)), this._register(this._codeEditorService.onCodeEditorRemove(this._onCodeEditorRemove, this)), this._codeEditorService.listCodeEditors().forEach(this._onCodeEditorAdd, this);
  }
  get textModels() {
    return Array.from(this._textModels.keys());
  }
  getEditorForModel(e) {
    return this._codeEditorService.listCodeEditors().find(t => t.getModel() === e);
  }
  async getInitialViewPorts() {
    await this._treeSitterParserService.getLanguage(this._languageId);
    const e = this._codeEditorService.listCodeEditors(),
      t = [];
    for (const n of e) {
      const i = await this.getEditorModel(n);
      i && i.getLanguageId() === this._languageId && t.push({
        model: i,
        ranges: this._nonIntersectingViewPortRanges(n)
      });
    }
    return t;
  }
  _onCodeEditorRemove(e) {
    this._allEditors.deleteAndDispose(e);
  }
  async getEditorModel(e) {
    let t = e.getModel() ?? void 0;
    if (!t) {
      const n = this._register(new We());
      await It.toPromise(It.once(e.onDidChangeModel), n), t = e.getModel() ?? void 0;
    }
    return t;
  }
  async _onCodeEditorAdd(e) {
    const t = new We();
    t.add(e.onDidChangeModel(() => this._onDidChangeModel(e, e.getModel()), this)), this._allEditors.set(e, t);
    const n = e.getModel();
    n && this._tryAddEditor(e, n);
  }
  _tryAddEditor(e, t) {
    if (t.getLanguageId() === this._languageId && (this._textModels.has(t) || this._textModels.add(t), !this._languageEditors.has(e))) {
      const i = new We();
      i.add(e.onDidScrollChange(() => this._onViewportChange(e), this)), this._languageEditors.set(e, i), this._onViewportChange(e);
    }
  }
  async _onDidChangeModel(e, t) {
    t ? this._tryAddEditor(e, t) : this._languageEditors.deleteAndDispose(e);
  }
  async _onViewportChange(e) {
    const t = this._nonIntersectingViewPortRanges(e),
      n = e.getModel();
    if (!n) {
      this._languageEditors.deleteAndDispose(e);
      return;
    }
    this._onDidChangeViewport.fire({
      model: n,
      ranges: t
    });
  }
  _nonIntersectingViewPortRanges(e) {
    const t = e.getVisibleRangesPlusViewportAboveBelow(),
      n = [];
    for (const i of t) {
      if (n.length !== 0) {
        const r = n[n.length - 1];
        if (_t.areOnlyIntersecting(r, i)) {
          const s = r.plusRange(i);
          n[n.length - 1] = s;
          continue;
        }
      }
      n.push(i);
    }
    return n;
  }
};
K_a = re([C(1, ic), C(2, bRt)], K_a), w4(), ya();
var _wm = vn("treeSitterTokenizationFeature"),
  mjS = {
    css: "source.css",
    typescript: "source.ts",
    ini: "source.ini",
    regex: "source.regex"
  },
  gjS = /[\{\}\[\]\<\>\(\)]/g,
  Y_a = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this._treeSitterImporter = e, this._languageService = t, this._configurationService = n, this._instantiationService = i, this._fileService = r, this._tokenizersRegistrations = this._register(new fo()), this._handleGrammarsExtPoint(), this._register(this._configurationService.onDidChangeConfiguration(s => {
        s.affectsConfiguration(m1r) && this._handleGrammarsExtPoint();
      }));
    }
    _getSetting(e) {
      return this._configurationService.getValue(`${m1r}.${e}`);
    }
    _handleGrammarsExtPoint() {
      for (const t of V_a) if (this._getSetting(t) && !this._tokenizersRegistrations.has(t)) {
        const i = new $as(() => this._createTokenizationSupport(t)),
          r = new We();
        r.add(i), r.add(ZCe.registerFactory(t, i)), this._tokenizersRegistrations.set(t, r), ZCe.getOrCreate(t);
      }
      const e = [...this._tokenizersRegistrations.keys()].filter(t => !this._getSetting(t));
      for (const t of e) this._tokenizersRegistrations.deleteAndDispose(t);
    }
    async _fetchQueries(e) {
      const t = `vs/editor/common/languages/highlights/${e}.scm`;
      return (await this._fileService.readFile($d.asFileUri(t))).value.toString();
    }
    async _createTokenizationSupport(e) {
      const t = await this._fetchQueries(e),
        n = await this._treeSitterImporter.getQueryClass();
      return this._instantiationService.createInstance(X_a, t, n, e, this._languageService.languageIdCodec);
    }
  };
Y_a = re([C(0, g1r), C(1, gc), C(2, qt), C(3, wt), C(4, Mi)], Y_a);
var X_a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this._queries = e, this.Query = t, this._languageId = n, this._languageIdCodec = i, this._treeSitterService = r, this._themeService = s, this._tokenizationStoreService = o, this._instantiationService = a, this._onDidChangeTokens = this._register(new be()), this.onDidChangeTokens = this._onDidChangeTokens.event, this._onDidCompleteBackgroundTokenization = this._register(new be()), this.onDidChangeBackgroundTokenization = this._onDidCompleteBackgroundTokenization.event, this._languageAddedListener = this._register(new on()), this._codeEditors = this._instantiationService.createInstance(K_a, this._languageId), this._register(this._codeEditors.onDidChangeViewport(c => {
      this._parseAndTokenizeViewPort(c.model, c.ranges);
    })), this._codeEditors.getInitialViewPorts().then(async c => {
      for (const l of c) this._parseAndTokenizeViewPort(l.model, l.ranges);
    }), this._register(It.runAndSubscribe(this._themeService.onDidColorThemeChange, c => this._updateTheme(c))), this._register(this._treeSitterService.onDidUpdateTree(c => {
      if (c.languageId === this._languageId) {
        if (this._tokenizationStoreService.hasTokens(c.textModel)) for (const l of c.ranges) this._tokenizationStoreService.markForRefresh(c.textModel, l.newRange);
        c.versionId === c.textModel.getVersionId() && (this._tokenizationStoreService.hasTokens(c.textModel) ? this._handleTreeUpdate(c.ranges, c.textModel, c.versionId, c.tree) : this._firstTreeUpdate(c.textModel, c.versionId, c.tree));
      }
    }));
  }
  get _encodedLanguageId() {
    return this._encodedLanguage || (this._encodedLanguage = this._languageIdCodec.encodeLanguageId(this._languageId)), this._encodedLanguage;
  }
  _setInitialTokens(e) {
    const t = this._createEmptyTokens(e);
    this._tokenizationStoreService.setTokens(e, t, Q9e.None);
  }
  _forceParseAndTokenizeContent(e, t, n, i, r, s) {
    const o = Ozc(e, t.startLineNumber).likelyRelevantLines,
      a = o.join(e.getEOL()),
      c = this._treeSitterService.getTreeSync(`${a}${r}`, this._languageId);
    if (!c) return;
    const l = new _t(1, 1, t.endLineNumber - t.startLineNumber + 1 + o.length, t.endColumn),
      u = this._captureAtRange(l, c),
      h = this._tokenizeCapturesWithMetadata(c, u, a.length, i - n + a.length);
    if (h) return s ? this._rangeTokensAsUpdates(n, h.endOffsetsAndMetadata, a.length) : h.endOffsetsAndMetadata;
  }
  async _parseAndTokenizeViewPort(e, t) {
    this._tokenizationStoreService.hasTokens(e) || this._setInitialTokens(e);
    for (const n of t) {
      const i = e.getOffsetAt(n.getStartPosition()),
        r = e.getOffsetAt(n.getEndPosition()),
        s = e.getVersionId();
      if (this._tokenizationStoreService.rangeHasTokens(e, n, Q9e.ViewportGuess)) continue;
      const o = e.getValueInRange(n),
        a = await this._forceParseAndTokenizeContent(e, n, i, r, o, !0);
      if (!a || this._tokenizationStoreService.rangeHasTokens(e, n, Q9e.ViewportGuess) || a.length === 0) continue;
      const c = a[a.length - 1],
        l = c.startOffsetInclusive + c.length - a[0].startOffsetInclusive;
      this._tokenizationStoreService.updateTokens(e, s, [{
        newTokens: a,
        oldRangeLength: l
      }], Q9e.ViewportGuess), this._onDidChangeTokens.fire({
        textModel: e,
        changes: {
          semanticTokensApplied: !1,
          ranges: [{
            fromLineNumber: n.startLineNumber,
            toLineNumber: n.endLineNumber
          }]
        }
      });
    }
  }
  guessTokensForLinesContent(e, t, n) {
    if (n.length === 0) return;
    const i = n.join(t.getEOL()),
      r = new _t(1, 1, e + n.length, n[n.length - 1].length + 1),
      s = t.getOffsetAt({
        lineNumber: e,
        column: 1
      }),
      o = this._forceParseAndTokenizeContent(t, r, s, s + i.length, i, !1);
    if (!o) return;
    const a = new Array(n.length);
    let c = 0,
      l = 0,
      u = 0;
    for (let h = 0; h < n.length; h++) {
      const p = [];
      let g = !1;
      for (let f = c; !g && f < o.length; f++) {
        const v = o[f],
          b = v.endOffset - u,
          y = l - u;
        if (b <= n[h].length) p.push({
          endOffset: b,
          metadata: v.metadata
        }), c++;else if (y < n[h].length) {
          const w = {
            endOffset: n[h].length,
            metadata: v.metadata
          };
          p.push(w), g = !0;
        } else g = !0;
        l = v.endOffset;
      }
      a[h] = this._endOffsetTokensToUint32Array(p), u += n[h].length + t.getEOL().length;
    }
    return a;
  }
  _emptyTokensForOffsetAndLength(e, t, n) {
    return {
      token: n,
      length: e + t,
      startOffsetInclusive: 0
    };
  }
  _createEmptyTokens(e) {
    const t = this._emptyToken(),
      n = e.getValueLength();
    return [this._emptyTokensForOffsetAndLength(0, n, t)];
  }
  _firstTreeUpdate(e, t, n) {
    return this._setInitialTokens(e), this._setViewPortTokens(e, t, n);
  }
  _setViewPortTokens(e, t, n) {
    const i = e.getLineCount();
    let r;
    const s = this._codeEditors.getEditorForModel(e);
    if (s) {
      const o = s.getVisibleRangesPlusViewportAboveBelow(),
        a = new Array(o.length);
      r = new Array(o.length);
      for (let c = 0; c < o.length; c++) {
        const l = o[c];
        a[c] = {
          fromLineNumber: l.startLineNumber,
          toLineNumber: l.endLineNumber < i ? l.endLineNumber : i
        };
        const u = e.getOffsetAt(l.getStartPosition()),
          h = e.getOffsetAt(l.getEndPosition());
        r[c] = {
          newRange: l,
          newRangeStartOffset: u,
          newRangeEndOffset: h
        };
      }
    } else {
      const o = e.getValueLength();
      r = [{
        newRange: new _t(1, 1, i, e.getLineMaxColumn(i)),
        newRangeStartOffset: 0,
        newRangeEndOffset: o
      }];
    }
    return this._handleTreeUpdate(r, e, t, n);
  }
  _handleTreeUpdate(e, t, n, i) {
    const r = i.parseResult?.tree;
    if (!r) return;
    const s = [],
      o = 1e3;
    for (let c = 0; c < e.length; c++) if (e[c].newRange.endLineNumber - e[c].newRange.startLineNumber > o) {
      const u = e[c].newRange.endLineNumber;
      let h = e[c].newRange.startLineNumber,
        p = e[c].newRange.startColumn,
        g = h + o;
      do {
        const f = new Yn(h, p),
          v = g === e[c].newRange.endLineNumber ? e[c].newRange.endColumn : t.getLineMaxColumn(g),
          b = new Yn(g, v),
          y = _t.fromPositions(f, b);
        s.push({
          range: y,
          startOffset: t.getOffsetAt(y.getStartPosition()),
          endOffset: t.getOffsetAt(y.getEndPosition())
        }), h = g + 1, p = 1, g < u && g + o > u ? g = u : g = g + o;
      } while (g <= u);
    } else if (c === 0 || s[c - 1].endOffset < e[c].newRangeStartOffset) s.push({
      range: e[c].newRange,
      startOffset: e[c].newRangeStartOffset,
      endOffset: e[c].newRangeEndOffset
    });else if (s[c - 1].endOffset < e[c].newRangeEndOffset) {
      const u = t.getPositionAt(s[c - 1].endOffset + 1),
        h = new _t(u.lineNumber, u.column, e[c].newRange.endLineNumber, e[c].newRange.endColumn);
      s.push({
        range: h,
        startOffset: s[c - 1].endOffset + 1,
        endOffset: e[c].newRangeEndOffset
      });
    }
    const a = s.map(c => this._getCaptures(c.range, i, r));
    return this._updateTreeForRanges(t, s, n, r, a).then(() => {
      const c = this._getTree(t);
      !t.isDisposed() && c?.parseResult?.versionId === t.getVersionId() && this._refreshNeedsRefresh(t, n);
    });
  }
  async _updateTreeForRanges(e, t, n, i, r) {
    let s;
    for (let o = 0; o < t.length && !(!e.isDisposed() && n !== e.getVersionId()); o++) {
      const a = r[o],
        c = t[o],
        l = this.getTokensInRange(e, c.range, c.startOffset, c.endOffset, i, a);
      l ? s = {
        newTokens: l
      } : s = {
        newTokens: []
      }, this._tokenizationStoreService.updateTokens(e, n, [s], Q9e.Accurate), this._onDidChangeTokens.fire({
        textModel: e,
        changes: {
          semanticTokensApplied: !1,
          ranges: [{
            fromLineNumber: c.range.getStartPosition().lineNumber,
            toLineNumber: c.range.getEndPosition().lineNumber
          }]
        }
      }), await new Promise(u => Gre(u));
    }
    this._onDidCompleteBackgroundTokenization.fire({
      textModel: e
    });
  }
  _refreshNeedsRefresh(e, t) {
    const n = this._tokenizationStoreService.getNeedsRefresh(e);
    if (n.length === 0) return;
    const i = new Array(n.length);
    for (let s = 0; s < n.length; s++) {
      const o = n[s];
      i[s] = {
        newRange: o.range,
        newRangeStartOffset: o.startOffset,
        newRangeEndOffset: o.endOffset
      };
    }
    const r = this._getTree(e);
    r?.parseResult?.tree && r.parseResult.versionId === t && this._handleTreeUpdate(i, e, t, r);
  }
  _rangeTokensAsUpdates(e, t, n) {
    const i = [];
    let r = 0;
    for (const s of t) {
      if (s.endOffset <= r || n && s.endOffset < n) continue;
      let o;
      n && r < n ? o = {
        startOffsetInclusive: e + n,
        length: s.endOffset - n,
        token: s.metadata
      } : o = {
        startOffsetInclusive: e + r,
        length: s.endOffset - r,
        token: s.metadata
      }, i.push(o), r = s.endOffset;
    }
    return i;
  }
  getTokensInRange(e, t, n, i, r, s) {
    const o = s ? this._tokenizeCapturesWithMetadata(r, s, n, i) : this._tokenize(t, n, i, e);
    if (o?.endOffsetsAndMetadata) return this._rangeTokensAsUpdates(n, o.endOffsetsAndMetadata);
  }
  _getTree(e) {
    return this._treeSitterService.getParseResult(e);
  }
  _ensureQuery() {
    if (!this._query) {
      const e = this._treeSitterService.getOrInitLanguage(this._languageId);
      if (!e) {
        this._languageAddedListener.value || (this._languageAddedListener.value = It.onceIf(this._treeSitterService.onDidAddLanguage, t => t.id === this._languageId)(t => {
          this._query = new this.Query(t.language, this._queries);
        }));
        return;
      }
      this._query = new this.Query(e, this._queries);
    }
    return this._query;
  }
  _updateTheme(e) {
    this._colorThemeData = this._themeService.getColorTheme();
    for (const t of this._codeEditors.textModels) {
      const n = t.getFullModelRange();
      this._tokenizationStoreService.markForRefresh(t, n);
      const i = this._codeEditors.getEditorForModel(t);
      i && this._parseAndTokenizeViewPort(t, i.getVisibleRangesPlusViewportAboveBelow());
    }
  }
  captureAtPosition(e, t, n) {
    const i = this._getTree(n);
    return i?.parseResult?.tree ? this._captureAtRangeWithInjections(new _t(e, t, e, t + 1), i, i.parseResult.tree) : [];
  }
  captureAtRangeTree(e, t, n) {
    return n ? this._captureAtRangeWithInjections(e, n, t) : this._captureAtRange(e, t);
  }
  _captureAtRange(e, t) {
    const n = this._ensureQuery();
    return !t || !n ? [] : n.captures(t.rootNode, {
      startPosition: {
        row: e.startLineNumber - 1,
        column: e.startColumn - 1
      },
      endPosition: {
        row: e.endLineNumber - 1,
        column: e.endColumn - 1
      }
    }).map(i => ({
      name: i.name,
      text: i.node.text,
      node: {
        startIndex: i.node.startIndex,
        endIndex: i.node.endIndex,
        startPosition: {
          lineNumber: i.node.startPosition.row + 1,
          column: i.node.startPosition.column + 1
        },
        endPosition: {
          lineNumber: i.node.endPosition.row + 1,
          column: i.node.endPosition.column + 1
        }
      },
      encodedLanguageId: this._encodedLanguageId
    }));
  }
  _captureAtRangeWithInjections(e, t, n) {
    const i = this._ensureQuery();
    if (!t?.parseResult || !i) return [];
    const r = this._captureAtRange(e, n);
    for (let s = 0; s < r.length; s++) {
      const o = r[s],
        a = o.node.startPosition.lineNumber,
        c = o.node.endPosition.lineNumber,
        l = o.node.startPosition.column,
        u = o.node.endPosition.column,
        h = a > e.startLineNumber && a < e.endLineNumber ? a : e.startLineNumber,
        p = c > e.startLineNumber && c < e.endLineNumber ? c : e.endLineNumber,
        g = a === e.startLineNumber ? l < e.startColumn ? e.startColumn : l : a < e.startLineNumber ? e.startColumn : l,
        f = c === e.endLineNumber ? u > e.endColumn ? e.endColumn : u : c > e.endLineNumber ? e.endColumn : u,
        v = new _t(h, g, p, f),
        b = this._getInjectionCaptures(t, o, v);
      b && b.length > 0 && (r.splice(s + 1, 0, ...b), s += b.length);
    }
    return r;
  }
  tokenizeEncoded(e, t) {
    const n = this._tokenizeEncoded(e, t);
    if (!n) return;
    const i = this._rangeTokensAsUpdates(t.getOffsetAt({
      lineNumber: e,
      column: 1
    }), n.result);
    n.versionId === t.getVersionId() && this._tokenizationStoreService.updateTokens(t, n.versionId, [{
      newTokens: i,
      oldRangeLength: t.getLineLength(e)
    }], Q9e.Accurate);
  }
  tokenizeEncodedInstrumented(e, t) {
    const n = this._tokenizeEncoded(e, t);
    if (n) return {
      result: this._endOffsetTokensToUint32Array(n.result),
      captureTime: n.captureTime,
      metadataTime: n.metadataTime
    };
  }
  _getCaptures(e, t, n) {
    return this._captureAtRangeWithInjections(e, t, n);
  }
  _tokenize(e, t, n, i) {
    const r = this._getTree(i);
    if (!r?.parseResult?.tree) return;
    const s = this._getCaptures(e, r, r.parseResult.tree),
      o = this._tokenizeCapturesWithMetadata(r.parseResult.tree, s, t, n);
    if (o) return {
      ...o,
      versionId: r.parseResult.versionId
    };
  }
  _createTokensFromCaptures(e, t, n, i) {
    const r = Dk.create(),
      s = i - n,
      o = this._languageIdCodec.encodeLanguageId(this._languageId),
      a = mjS[this._languageId] || "source";
    if (t.length === 0) return e ? (r.stop(), {
      endOffsets: [{
        endOffset: s,
        scopes: [],
        encodedLanguageId: o
      }],
      captureTime: r.elapsed()
    }) : void 0;
    const c = Array(t.length);
    c.fill({
      endOffset: 0,
      scopes: [a],
      encodedLanguageId: o
    });
    let l = 0;
    const u = () => {
        c.push({
          endOffset: 0,
          scopes: [a],
          encodedLanguageId: o
        });
      },
      h = (f, v) => f.name.includes("punctuation") && f.text ? Array.from(f.text.matchAll(gjS)).map(b => v + b.index) : void 0,
      p = (f, v, b, y) => {
        if (y !== void 0) {
          const w = c[y].scopes;
          let E = c[y].bracket;
          if ((y > 0 ? c[y - 1].endOffset : 0) !== v) {
            let A;
            if (E && E.length > 0) {
              A = [];
              const M = [];
              for (let D = 0; D < E.length; D++) {
                const L = E[D];
                L < v ? A.push(L) : L > b && M.push(L);
              }
              A.length === 0 && (A = void 0), M.length === 0 ? E = void 0 : E = M;
            }
            c.splice(y, 0, {
              endOffset: v,
              scopes: [...w],
              bracket: A,
              encodedLanguageId: f.encodedLanguageId
            }), y++, u(), l++;
          }
          c.splice(y, 0, {
            endOffset: b,
            scopes: [...w, f.name],
            bracket: h(f, v),
            encodedLanguageId: f.encodedLanguageId
          }), c[l].bracket = E;
        } else c[l] = {
          endOffset: b,
          scopes: [a, f.name],
          bracket: h(f, v),
          encodedLanguageId: f.encodedLanguageId
        };
        l++;
      };
    for (let f = 0; f < t.length; f++) {
      const v = t[f],
        b = v.node.endIndex < i ? v.node.endIndex < n ? n : v.node.endIndex : i,
        y = v.node.startIndex < n ? n : v.node.startIndex,
        w = b - n;
      let E;
      const x = b - y;
      f > 0 ? E = c[l - 1].endOffset : E = y - n - 1;
      const A = w - x;
      if (E >= 0 && E < A && (c[l] = {
        endOffset: A,
        scopes: [a],
        encodedLanguageId: this._encodedLanguageId
      }, l++, u()), !(x < 0)) if (E >= w) {
        let M = l - 1,
          D = c[M].endOffset,
          L = M >= 2 ? c[M - 1].endOffset : 0;
        do {
          if (L + x === D) {
            if (L === A) {
              c[M].scopes.push(v.name);
              const O = c[M].bracket;
              c[M].bracket = O && O.length > 0 ? O : h(v, A);
            }
          } else if (L <= A) {
            p(v, A, w, M);
            break;
          }
          M--, L = M >= 1 ? c[M - 1].endOffset : 0, D = M >= 0 ? c[M].endOffset : 0;
        } while (D > A);
      } else p(v, A, w);
    }
    c[l - 1].endOffset < s && s - c[l - 1].endOffset > 0 && (u(), c[l] = {
      endOffset: s,
      scopes: c[l].scopes,
      encodedLanguageId: this._encodedLanguageId
    }, l++);
    for (let f = 0; f < c.length; f++) {
      const v = c[f];
      if (v.endOffset === 0 && v.scopes.length === 0 && f !== 0) {
        c.splice(f, c.length - f);
        break;
      }
    }
    const g = r.elapsed();
    return {
      endOffsets: c,
      captureTime: g
    };
  }
  _getInjectionCaptures(e, t, n) {
    const i = e.getInjection(t.node.startIndex, this._languageId);
    if (!i?.tree || i.versionId !== e.parseResult?.versionId) return;
    const r = ZCe.get(i.languageId);
    if (r) return r.captureAtRangeTree(n, i.tree, e);
  }
  _tokenizeCapturesWithMetadata(e, t, n, i) {
    const r = Dk.create(),
      s = this._createTokensFromCaptures(e, t, n, i);
    if (!s) return;
    const o = s.endOffsets;
    for (let c = 0; c < o.length; c++) {
      const l = o[c];
      l.metadata = Tma(this._colorThemeData, l.scopes, l.encodedLanguageId, !!l.bracket && l.bracket.length > 0);
    }
    const a = r.elapsed();
    return {
      endOffsetsAndMetadata: o,
      captureTime: s.captureTime,
      metadataTime: a
    };
  }
  _emptyToken() {
    return Tma(this._colorThemeData, [], this._encodedLanguageId, !1);
  }
  _tokenizeEncoded(e, t) {
    const n = t.getOffsetAt({
        lineNumber: e,
        column: 1
      }),
      i = t.getLineCount(),
      r = e + 1 <= i ? t.getOffsetAt({
        lineNumber: e + 1,
        column: 1
      }) : t.getValueLength(),
      s = r - n,
      o = this._tokenize(new _t(e, 1, e, s + 1), n, r, t);
    if (o) return {
      result: o.endOffsetsAndMetadata,
      captureTime: o.captureTime,
      metadataTime: o.metadataTime,
      versionId: o.versionId
    };
  }
  _endOffsetTokensToUint32Array(e) {
    const t = new Uint32Array(e.length * 2);
    for (let n = 0; n < e.length; n++) t[n * 2] = e[n].endOffset, t[n * 2 + 1] = e[n].metadata;
    return t;
  }
  dispose() {
    super.dispose(), this._query?.delete(), this._query = void 0;
  }
};
X_a = re([C(4, bRt), C(5, OF), C(6, Xwi), C(7, wt)], X_a), un(_wm, Y_a, 0), wi(), Vp(), Dg(), sR();
var _Kn = class {
  constructor(e, t) {}
};
_Kn.ID = "workbench.contrib.treeSitterTokenizationInstantiator", _Kn = re([C(0, bRt), C(1, _wm)], _Kn), un(g1r, ijS, 0), un(bRt, z_a, 0), ls(_Kn.ID, _Kn, ds.BlockRestore), xi.registerCommand("_workbench.colorizeTreeSitterTokens", async (e, t) => {
  const n = e.get(bRt),
    i = e.get(tm),
    r = t ? (await i.files.resolve(t)).textEditorModel : void 0;
  if (!r) throw new Error(`Cannot resolve text model for resource ${t}`);
  const s = await ZCe.getOrCreate(r.getLanguageId());
  if (!s) throw new Error(`Cannot resolve tokenizer for language ${r.getLanguageId()}`);
  const o = await n.getTextModelTreeSitter(r);
  if (!o) throw new Error(`Cannot resolve tree sitter parser for language ${r.getLanguageId()}`);
  const a = new Dk();
  await o.parse(), a.stop();
  let c = 0,
    l = 0;
  for (let u = 1; u <= r.getLineCount(); u++) {
    const h = s.tokenizeEncodedInstrumented(u, r);
    h && (c += h.captureTime, l += h.metadataTime);
  }
  return o.dispose(), r.dispose(), {
    parseTime: a.elapsed(),
    captureTime: c,
    metadataTime: l
  };
}), I(), I(), Jt(), ro(), Ct(), we();
var fjS = 3e4,
  Z_a = 2,
  Q_a = {
    passive: !0,
    capture: !0
  },
  vjS = class extends Ee {
    constructor(e) {
      super();
      let t = Z_a;
      const n = this._register(new S3t()),
        i = this._register(new on());
      i.value = e.markActive();
      const r = () => {
          ++t === Z_a && (i.clear(), n.cancel());
        },
        s = o => {
          t === Z_a && (i.value = e.markActive(), n.cancelAndSet(r, fjS, o)), t = 0;
        };
      this._register(It.runAndSubscribe(TU, ({
        window: o,
        disposables: a
      }) => {
        a.add(Yt(o.document, "touchstart", () => s(o), Q_a)), a.add(Yt(o.document, "mousedown", () => s(o), Q_a)), a.add(Yt(o.document, "keydown", () => s(o), Q_a));
      }, {
        window: rn,
        disposables: this._store
      })), s(rn);
    }
  };
z5p.add(vjS), I(), fJh(), W0(), Mn();
var _jS = class {
  constructor() {
    this.onWillInstantiateEditorPane = ZS.onWillInstantiateEditorPane;
  }
  didInstantiateEditorPane(e) {
    return ZS.didInstantiateEditorPane(e);
  }
};
un(T5o, _jS, 1), ipe(), I(), I(), Qt(), I(), nt();
var bKn = vn("repositoryTrackerService");
Vn(), Mn(), we(), Xn(), di();
var bwm = "repositoryTracker.paths",
  ywm = 100,
  J_a = class extends Ee {
    constructor(e, t, n) {
      super(), this.storageService = e, this.logService = t, this.workspaceContextService = n;
    }
    async storeRepositoryPath(e, t) {
      if (t.scheme !== "file") return;
      const n = this.normalizeRepoUrl(e),
        i = this.getStoredData();
      i[n] = {
        localPath: t.toString(),
        lastAccessed: Date.now()
      }, this.pruneOldestEntries(i), this.saveData(i), this.logService.info(`[RepositoryTracker] Stored repository path: ${n} -> ${t.toString()}`);
    }
    async getRepositoryPath(e) {
      const t = this.normalizeRepoUrl(e),
        n = this.getStoredData(),
        i = n[t];
      if (i) {
        i.lastAccessed = Date.now(), this.saveData(n);
        try {
          return Ae.parse(i.localPath);
        } catch {
          delete n[t], this.saveData(n);
          return;
        }
      }
    }
    async isOrInCurrentWorkspace(e) {
      return this.workspaceContextService.isInsideWorkspace(e) || this.workspaceContextService.isCurrentWorkspace(e);
    }
    async removeRepositoryPath(e) {
      const t = this.normalizeRepoUrl(e),
        n = this.getStoredData();
      t in n && (delete n[t], this.saveData(n), this.logService.info(`[RepositoryTracker] Removed stale repository path: ${t}`));
    }
    async getAllRepositoryPaths() {
      const e = this.getStoredData(),
        t = [];
      for (const [n, i] of Object.entries(e)) try {
        t.push({
          remoteUrl: n,
          localPath: Ae.parse(i.localPath),
          lastAccessed: i.lastAccessed
        });
      } catch (r) {
        this.logService.error(`[RepositoryTracker] Failed to parse stored URI: ${i.localPath}`, r);
      }
      return t;
    }
    async cleanupOldEntries(e) {
      const t = this.getStoredData(),
        n = e * 24 * 60 * 60 * 1e3,
        i = Date.now();
      let r = !1;
      for (const [s, o] of Object.entries(t)) i - o.lastAccessed > n && (delete t[s], r = !0);
      r && this.saveData(t);
    }
    normalizeRepoUrl(e) {
      const t = e.trim();
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(t)) try {
        const r = new URL(t);
        let s = `${r.hostname}${r.pathname}`;
        return s = s.replace(/\.git$/i, "").replace(/\/+$/, ""), s.toLowerCase();
      } catch {}
      let n = t;
      n = n.replace(/^[^@]+@/, "");
      const i = n.indexOf(":");
      if (i !== -1) {
        const r = n.slice(i + 1),
          s = r.match(/^(\d+)(\/.*)?$/);
        if (s) {
          const o = s[2] ?? "";
          n = `${n.slice(0, i)}${o}`;
        } else n = `${n.slice(0, i)}/${r}`;
      }
      return n = n.replace(/\.git$/i, "").replace(/\/+$/, ""), n.toLowerCase();
    }
    getStoredData() {
      const e = this.storageService.get(bwm, -1);
      if (!e) return {};
      try {
        return JSON.parse(e);
      } catch (t) {
        return this.logService.error("[RepositoryTracker] Failed to parse stored data", t), {};
      }
    }
    saveData(e) {
      this.storageService.store(bwm, JSON.stringify(e), -1, 0);
    }
    pruneOldestEntries(e) {
      const t = Object.entries(e);
      if (t.length <= ywm) return;
      t.sort((i, r) => i[1].lastAccessed - r[1].lastAccessed);
      const n = t.length - ywm;
      for (let i = 0; i < n; i++) delete e[t[i][0]], this.logService.info(`[RepositoryTracker] Pruned old entry: ${t[i][0]}`);
    }
  };
J_a = re([C(0, _n), C(1, Gn), C(2, ei)], J_a), un(bKn, J_a, 1), I(), Mn(), I(), we(), gn(), Xn();
var eba = class extends Ee {
  constructor(e) {
    super(), this.logService = e, this.tasks = this._register(new fo()), this.logService.debug("CronService: Service initialized");
  }
  registerTask(e) {
    this.logService.debug(`CronService: Registering task "${e.id}" with interval ${e.intervalMs}ms`), this.tasks.has(e.id) && this.logService.warn(`CronService: Task "${e.id}" already exists, replacing it`);
    const t = new CI();
    return t.cancelAndSet(async () => {
      try {
        this.logService.debug(`CronService: Executing task "${e.id}"`), await e.execute();
      } catch (n) {
        this.logService.error(`CronService: Error executing task "${e.id}":`, n);
      }
    }, e.intervalMs), this.tasks.set(e.id, t), this.logService.debug(`CronService: Task "${e.id}" successfully registered and started`), en(() => {
      this.tasks.get(e.id) === t && (this.logService.debug(`CronService: Disposing task "${e.id}"`), this.tasks.deleteAndDispose(e.id));
    });
  }
};
eba = re([C(0, Gn)], eba), pr(), ms(), I(), we(), Nd(), Xn(), wi();
var tba = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.taskDisposable = this._register(new on()), e.when(3).then(() => {
      const r = {
        id: "update-check-task",
        intervalMs: 2e4,
        execute: async () => {
          try {
            await n.executeCommand("cursor.checkonupdate"), i.debug("UpdateCheckCronContribution: Checked for updates");
          } catch (s) {
            i.error("UpdateCheckCronContribution: Error checking for updates:", s);
          }
        }
      };
      this.taskDisposable.value = t.registerTask(r), i.debug("UpdateCheckCronContribution: Update check cron task registered");
    });
  }
};
tba = re([C(0, Ed), C(1, aKn), C(2, Wn), C(3, Gn)], tba), I(), gn(), we(), Nd(), Xn(), Sn(), xo(), nt(), pH(), I(), we(), xo(), Sn(), nt(), I();
function Swm(e) {
  return `window:${e}`;
}
Xn(), Vn(), I(), nt();
var nba = vn("worktreeCleanupMainService");
Ul(), pH(), I(), wI(), ga(), qn();
function Qz(e) {
  const t = Cyi(e);
  return ff ? t : t.toLowerCase();
}