var OcI = "editor.experimental.treeSitterTelemetry",
  FcI = "tree-sitter.wasm",
  czc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._modelService = t, this._configurationService = n, this._environmentService = i, this._treeSitterImporter = r, this._instantiationService = s, this._textModelTreeSitters = this._register(new ua()), this._registeredLanguages = new Map(), this._onDidUpdateTree = this._register(new Ze()), this.onDidUpdateTree = this._onDidUpdateTree.event, this.isTest = !1, this._hasInit = !1, this._treeSitterLanguages = this._register(new DcI(this._treeSitterImporter, e, this._environmentService, this._registeredLanguages)), this.onDidAddLanguage = this._treeSitterLanguages.onDidAddLanguage, this._register(this._configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration(yXs) && this._supportedLanguagesChanged();
      })), this._supportedLanguagesChanged();
    }
    getOrInitLanguage(t) {
      return this._treeSitterLanguages.getOrInitLanguage(t);
    }
    getParseResult(t) {
      return this._textModelTreeSitters.get(t)?.textModelTreeSitter;
    }
    async getTree(t, e) {
      const n = await this.getLanguage(e),
        i = await this._treeSitterImporter.getParserClass();
      if (n) {
        const r = new i();
        return r.setLanguage(n), r.parse(t) ?? void 0;
      }
    }
    getTreeSync(t, e) {
      const n = this.getOrInitLanguage(e),
        i = this._treeSitterImporter.parserClass;
      if (n && i) {
        const r = new i();
        return r.setLanguage(n), r.parse(t) ?? void 0;
      }
    }
    async getLanguage(t) {
      return await this._init, this._treeSitterLanguages.getLanguage(t);
    }
    async _doInitParser() {
      const t = await this._treeSitterImporter.getParserClass(),
        e = this._environmentService,
        n = this.isTest;
      return await t.init({
        locateFile(i, r) {
          const s = `${H2b(e)}/${FcI}`;
          return n ? Gp.asFileUri(s).toString(!0) : Gp.asBrowserUri(s).toString(!0);
        }
      }), !0;
    }
    async _initParser(t) {
      return this._hasInit ? this._init : (t ? (this._hasInit = !0, this._init = this._doInitParser(), this._init.then(() => this._registerModelServiceListeners())) : this._init = Promise.resolve(!1), this._init);
    }
    async _supportedLanguagesChanged() {
      let t = !1;
      const e = n => {
        this._getSetting(n) ? (t = !0, this._addGrammar(n, `tree-sitter-${n}`)) : this._removeGrammar(n);
      };
      for (const n of azc) e(n);
      return this._initParser(t);
    }
    _getSetting(t) {
      const e = this._configurationService.getValue(`${yXs}.${t}`);
      return !e && azc.includes(t) ? this._configurationService.getValue(OcI) : e;
    }
    async _registerModelServiceListeners() {
      this._register(this._modelService.onModelAdded(t => {
        this._createTextModelTreeSitter(t);
      })), this._register(this._modelService.onModelRemoved(t => {
        this._textModelTreeSitters.deleteAndDispose(t);
      })), this._modelService.getModels().forEach(t => this._createTextModelTreeSitter(t));
    }
    async getTextModelTreeSitter(t, e = !1) {
      return await this.getLanguage(t.getLanguageId()), this._createTextModelTreeSitter(t, e);
    }
    _createTextModelTreeSitter(t, e = !0) {
      const n = this._instantiationService.createInstance(lzc, t, this._treeSitterLanguages, e),
        i = new Pt();
      return i.add(n), i.add(n.onDidChangeParseResult(r => this._handleOnDidChangeParseResult(r, t))), this._textModelTreeSitters.set(t, {
        textModelTreeSitter: n,
        disposables: i,
        dispose: i.dispose.bind(i)
      }), n;
    }
    _handleOnDidChangeParseResult(t, e) {
      this._onDidUpdateTree.fire({
        textModel: e,
        ranges: t.ranges,
        versionId: t.versionId,
        tree: t.tree,
        languageId: t.languageId,
        hasInjections: t.hasInjections
      });
    }
    _addGrammar(t, e) {
      this._registeredLanguages.has(t) || this._registeredLanguages.set(t, e);
    }
    _removeGrammar(t) {
      this._registeredLanguages.has(t) && this._registeredLanguages.delete(t);
    }
  };
czc = Ae([F(0, ld), F(1, Vr), F(2, fi), F(3, oy), F(4, SXs), F(5, _n)], czc), E(), qt(), Ve(), Yi(), Ey(), ur(), fs(), Un(), kt(), HFi(), Vp(), GN(), oih(), rih(), Js(), Ri(), IXo(), E(), qt(), Ve(), lf(), Js();
var uzc = class extends at {
  constructor(t, e, n) {
    super(), this._languageId = t, this._codeEditorService = e, this._treeSitterParserService = n, this._textModels = new Set(), this._languageEditors = this._register(new ua()), this._allEditors = this._register(new ua()), this._onDidChangeViewport = this._register(new Ze()), this.onDidChangeViewport = this._onDidChangeViewport.event, this._register(this._codeEditorService.onCodeEditorAdd(this._onCodeEditorAdd, this)), this._register(this._codeEditorService.onCodeEditorRemove(this._onCodeEditorRemove, this)), this._codeEditorService.listCodeEditors().forEach(this._onCodeEditorAdd, this);
  }
  get textModels() {
    return Array.from(this._textModels.keys());
  }
  getEditorForModel(t) {
    return this._codeEditorService.listCodeEditors().find(e => e.getModel() === t);
  }
  async getInitialViewPorts() {
    await this._treeSitterParserService.getLanguage(this._languageId);
    const t = this._codeEditorService.listCodeEditors(),
      e = [];
    for (const n of t) {
      const i = await this.getEditorModel(n);
      i && i.getLanguageId() === this._languageId && e.push({
        model: i,
        ranges: this._nonIntersectingViewPortRanges(n)
      });
    }
    return e;
  }
  _onCodeEditorRemove(t) {
    this._allEditors.deleteAndDispose(t);
  }
  async getEditorModel(t) {
    let e = t.getModel() ?? void 0;
    if (!e) {
      const n = this._register(new Pt());
      await sn.toPromise(sn.once(t.onDidChangeModel), n), e = t.getModel() ?? void 0;
    }
    return e;
  }
  async _onCodeEditorAdd(t) {
    const e = new Pt();
    e.add(t.onDidChangeModel(() => this._onDidChangeModel(t, t.getModel()), this)), this._allEditors.set(t, e);
    const n = t.getModel();
    n && this._tryAddEditor(t, n);
  }
  _tryAddEditor(t, e) {
    if (e.getLanguageId() === this._languageId && (this._textModels.has(e) || this._textModels.add(e), !this._languageEditors.has(t))) {
      const i = new Pt();
      i.add(t.onDidScrollChange(() => this._onViewportChange(t), this)), this._languageEditors.set(t, i), this._onViewportChange(t);
    }
  }
  async _onDidChangeModel(t, e) {
    e ? this._tryAddEditor(t, e) : this._languageEditors.deleteAndDispose(t);
  }
  async _onViewportChange(t) {
    const e = this._nonIntersectingViewPortRanges(t),
      n = t.getModel();
    if (!n) {
      this._languageEditors.deleteAndDispose(t);
      return;
    }
    this._onDidChangeViewport.fire({
      model: n,
      ranges: e
    });
  }
  _nonIntersectingViewPortRanges(t) {
    const e = t.getVisibleRangesPlusViewportAboveBelow(),
      n = [];
    for (const i of e) {
      if (n.length !== 0) {
        const r = n[n.length - 1];
        if (zt.areOnlyIntersecting(r, i)) {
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
uzc = Ae([F(1, Xu), F(2, yjn)], uzc), DF(), qc();
var W2b = Qn("treeSitterTokenizationFeature"),
  BcI = {
    css: "source.css",
    typescript: "source.ts",
    ini: "source.ini",
    regex: "source.regex"
  },
  UcI = /[\{\}\[\]\<\>\(\)]/g,
  dzc = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._treeSitterImporter = t, this._languageService = e, this._configurationService = n, this._instantiationService = i, this._fileService = r, this._tokenizersRegistrations = this._register(new ua()), this._handleGrammarsExtPoint(), this._register(this._configurationService.onDidChangeConfiguration(s => {
        s.affectsConfiguration(yXs) && this._handleGrammarsExtPoint();
      }));
    }
    _getSetting(t) {
      return this._configurationService.getValue(`${yXs}.${t}`);
    }
    _handleGrammarsExtPoint() {
      for (const e of azc) if (this._getSetting(e) && !this._tokenizersRegistrations.has(e)) {
        const i = new bXo(() => this._createTokenizationSupport(e)),
          r = new Pt();
        r.add(i), r.add(Tnt.registerFactory(e, i)), this._tokenizersRegistrations.set(e, r), Tnt.getOrCreate(e);
      }
      const t = [...this._tokenizersRegistrations.keys()].filter(e => !this._getSetting(e));
      for (const e of t) this._tokenizersRegistrations.deleteAndDispose(e);
    }
    async _fetchQueries(t) {
      const e = `vs/editor/common/languages/highlights/${t}.scm`;
      return (await this._fileService.readFile(Gp.asFileUri(e))).value.toString();
    }
    async _createTokenizationSupport(t) {
      const e = await this._fetchQueries(t),
        n = await this._treeSitterImporter.getQueryClass();
      return this._instantiationService.createInstance(hzc, e, n, t, this._languageService.languageIdCodec);
    }
  };
dzc = Ae([F(0, SXs), F(1, Dh), F(2, fi), F(3, _n), F(4, Vr)], dzc);
var hzc = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this._queries = t, this.Query = e, this._languageId = n, this._languageIdCodec = i, this._treeSitterService = r, this._themeService = s, this._tokenizationStoreService = o, this._instantiationService = a, this._onDidChangeTokens = this._register(new Ze()), this.onDidChangeTokens = this._onDidChangeTokens.event, this._onDidCompleteBackgroundTokenization = this._register(new Ze()), this.onDidChangeBackgroundTokenization = this._onDidCompleteBackgroundTokenization.event, this._languageAddedListener = this._register(new ei()), this._codeEditors = this._instantiationService.createInstance(uzc, this._languageId), this._register(this._codeEditors.onDidChangeViewport(l => {
      this._parseAndTokenizeViewPort(l.model, l.ranges);
    })), this._codeEditors.getInitialViewPorts().then(async l => {
      for (const c of l) this._parseAndTokenizeViewPort(c.model, c.ranges);
    }), this._register(sn.runAndSubscribe(this._themeService.onDidColorThemeChange, l => this._updateTheme(l))), this._register(this._treeSitterService.onDidUpdateTree(l => {
      if (l.languageId === this._languageId) {
        if (this._tokenizationStoreService.hasTokens(l.textModel)) for (const c of l.ranges) this._tokenizationStoreService.markForRefresh(l.textModel, c.newRange);
        l.versionId === l.textModel.getVersionId() && (this._tokenizationStoreService.hasTokens(l.textModel) ? this._handleTreeUpdate(l.ranges, l.textModel, l.versionId, l.tree) : this._firstTreeUpdate(l.textModel, l.versionId, l.tree));
      }
    }));
  }
  get _encodedLanguageId() {
    return this._encodedLanguage || (this._encodedLanguage = this._languageIdCodec.encodeLanguageId(this._languageId)), this._encodedLanguage;
  }
  _setInitialTokens(t) {
    const e = this._createEmptyTokens(t);
    this._tokenizationStoreService.setTokens(t, e, Int.None);
  }
  _forceParseAndTokenizeContent(t, e, n, i, r, s) {
    const o = Knh(t, e.startLineNumber).likelyRelevantLines,
      a = o.join(t.getEOL()),
      l = this._treeSitterService.getTreeSync(`${a}${r}`, this._languageId);
    if (!l) return;
    const c = new zt(1, 1, e.endLineNumber - e.startLineNumber + 1 + o.length, e.endColumn),
      u = this._captureAtRange(c, l),
      d = this._tokenizeCapturesWithMetadata(l, u, a.length, i - n + a.length);
    if (d) return s ? this._rangeTokensAsUpdates(n, d.endOffsetsAndMetadata, a.length) : d.endOffsetsAndMetadata;
  }
  async _parseAndTokenizeViewPort(t, e) {
    this._tokenizationStoreService.hasTokens(t) || this._setInitialTokens(t);
    for (const n of e) {
      const i = t.getOffsetAt(n.getStartPosition()),
        r = t.getOffsetAt(n.getEndPosition()),
        s = t.getVersionId();
      if (this._tokenizationStoreService.rangeHasTokens(t, n, Int.ViewportGuess)) continue;
      const o = t.getValueInRange(n),
        a = await this._forceParseAndTokenizeContent(t, n, i, r, o, !0);
      if (!a || this._tokenizationStoreService.rangeHasTokens(t, n, Int.ViewportGuess) || a.length === 0) continue;
      const l = a[a.length - 1],
        c = l.startOffsetInclusive + l.length - a[0].startOffsetInclusive;
      this._tokenizationStoreService.updateTokens(t, s, [{
        newTokens: a,
        oldRangeLength: c
      }], Int.ViewportGuess), this._onDidChangeTokens.fire({
        textModel: t,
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
  guessTokensForLinesContent(t, e, n) {
    if (n.length === 0) return;
    const i = n.join(e.getEOL()),
      r = new zt(1, 1, t + n.length, n[n.length - 1].length + 1),
      s = e.getOffsetAt({
        lineNumber: t,
        column: 1
      }),
      o = this._forceParseAndTokenizeContent(e, r, s, s + i.length, i, !1);
    if (!o) return;
    const a = new Array(n.length);
    let l = 0,
      c = 0,
      u = 0;
    for (let d = 0; d < n.length; d++) {
      const h = [];
      let p = !1;
      for (let f = l; !p && f < o.length; f++) {
        const g = o[f],
          _ = g.endOffset - u,
          b = c - u;
        if (_ <= n[d].length) h.push({
          endOffset: _,
          metadata: g.metadata
        }), l++;else if (b < n[d].length) {
          const y = {
            endOffset: n[d].length,
            metadata: g.metadata
          };
          h.push(y), p = !0;
        } else p = !0;
        c = g.endOffset;
      }
      a[d] = this._endOffsetTokensToUint32Array(h), u += n[d].length + e.getEOL().length;
    }
    return a;
  }
  _emptyTokensForOffsetAndLength(t, e, n) {
    return {
      token: n,
      length: t + e,
      startOffsetInclusive: 0
    };
  }
  _createEmptyTokens(t) {
    const e = this._emptyToken(),
      n = t.getValueLength();
    return [this._emptyTokensForOffsetAndLength(0, n, e)];
  }
  _firstTreeUpdate(t, e, n) {
    return this._setInitialTokens(t), this._setViewPortTokens(t, e, n);
  }
  _setViewPortTokens(t, e, n) {
    const i = t.getLineCount();
    let r;
    const s = this._codeEditors.getEditorForModel(t);
    if (s) {
      const o = s.getVisibleRangesPlusViewportAboveBelow(),
        a = new Array(o.length);
      r = new Array(o.length);
      for (let l = 0; l < o.length; l++) {
        const c = o[l];
        a[l] = {
          fromLineNumber: c.startLineNumber,
          toLineNumber: c.endLineNumber < i ? c.endLineNumber : i
        };
        const u = t.getOffsetAt(c.getStartPosition()),
          d = t.getOffsetAt(c.getEndPosition());
        r[l] = {
          newRange: c,
          newRangeStartOffset: u,
          newRangeEndOffset: d
        };
      }
    } else {
      const o = t.getValueLength();
      r = [{
        newRange: new zt(1, 1, i, t.getLineMaxColumn(i)),
        newRangeStartOffset: 0,
        newRangeEndOffset: o
      }];
    }
    return this._handleTreeUpdate(r, t, e, n);
  }
  _handleTreeUpdate(t, e, n, i) {
    const r = i.parseResult?.tree;
    if (!r) return;
    const s = [],
      o = 1e3;
    for (let l = 0; l < t.length; l++) if (t[l].newRange.endLineNumber - t[l].newRange.startLineNumber > o) {
      const u = t[l].newRange.endLineNumber;
      let d = t[l].newRange.startLineNumber,
        h = t[l].newRange.startColumn,
        p = d + o;
      do {
        const f = new rr(d, h),
          g = p === t[l].newRange.endLineNumber ? t[l].newRange.endColumn : e.getLineMaxColumn(p),
          _ = new rr(p, g),
          b = zt.fromPositions(f, _);
        s.push({
          range: b,
          startOffset: e.getOffsetAt(b.getStartPosition()),
          endOffset: e.getOffsetAt(b.getEndPosition())
        }), d = p + 1, h = 1, p < u && p + o > u ? p = u : p = p + o;
      } while (p <= u);
    } else if (l === 0 || s[l - 1].endOffset < t[l].newRangeStartOffset) s.push({
      range: t[l].newRange,
      startOffset: t[l].newRangeStartOffset,
      endOffset: t[l].newRangeEndOffset
    });else if (s[l - 1].endOffset < t[l].newRangeEndOffset) {
      const u = e.getPositionAt(s[l - 1].endOffset + 1),
        d = new zt(u.lineNumber, u.column, t[l].newRange.endLineNumber, t[l].newRange.endColumn);
      s.push({
        range: d,
        startOffset: s[l - 1].endOffset + 1,
        endOffset: t[l].newRangeEndOffset
      });
    }
    const a = s.map(l => this._getCaptures(l.range, i, r));
    return this._updateTreeForRanges(e, s, n, r, a).then(() => {
      const l = this._getTree(e);
      !e.isDisposed() && l?.parseResult?.versionId === e.getVersionId() && this._refreshNeedsRefresh(e, n);
    });
  }
  async _updateTreeForRanges(t, e, n, i, r) {
    let s;
    for (let o = 0; o < e.length && !(!t.isDisposed() && n !== t.getVersionId()); o++) {
      const a = r[o],
        l = e[o],
        c = this.getTokensInRange(t, l.range, l.startOffset, l.endOffset, i, a);
      c ? s = {
        newTokens: c
      } : s = {
        newTokens: []
      }, this._tokenizationStoreService.updateTokens(t, n, [s], Int.Accurate), this._onDidChangeTokens.fire({
        textModel: t,
        changes: {
          semanticTokensApplied: !1,
          ranges: [{
            fromLineNumber: l.range.getStartPosition().lineNumber,
            toLineNumber: l.range.getEndPosition().lineNumber
          }]
        }
      }), await new Promise(u => Mde(u));
    }
    this._onDidCompleteBackgroundTokenization.fire({
      textModel: t
    });
  }
  _refreshNeedsRefresh(t, e) {
    const n = this._tokenizationStoreService.getNeedsRefresh(t);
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
    const r = this._getTree(t);
    r?.parseResult?.tree && r.parseResult.versionId === e && this._handleTreeUpdate(i, t, e, r);
  }
  _rangeTokensAsUpdates(t, e, n) {
    const i = [];
    let r = 0;
    for (const s of e) {
      if (s.endOffset <= r || n && s.endOffset < n) continue;
      let o;
      n && r < n ? o = {
        startOffsetInclusive: t + n,
        length: s.endOffset - n,
        token: s.metadata
      } : o = {
        startOffsetInclusive: t + r,
        length: s.endOffset - r,
        token: s.metadata
      }, i.push(o), r = s.endOffset;
    }
    return i;
  }
  getTokensInRange(t, e, n, i, r, s) {
    const o = s ? this._tokenizeCapturesWithMetadata(r, s, n, i) : this._tokenize(e, n, i, t);
    if (o?.endOffsetsAndMetadata) return this._rangeTokensAsUpdates(n, o.endOffsetsAndMetadata);
  }
  _getTree(t) {
    return this._treeSitterService.getParseResult(t);
  }
  _ensureQuery() {
    if (!this._query) {
      const t = this._treeSitterService.getOrInitLanguage(this._languageId);
      if (!t) {
        this._languageAddedListener.value || (this._languageAddedListener.value = sn.onceIf(this._treeSitterService.onDidAddLanguage, e => e.id === this._languageId)(e => {
          this._query = new this.Query(e.language, this._queries);
        }));
        return;
      }
      this._query = new this.Query(t, this._queries);
    }
    return this._query;
  }
  _updateTheme(t) {
    this._colorThemeData = this._themeService.getColorTheme();
    for (const e of this._codeEditors.textModels) {
      const n = e.getFullModelRange();
      this._tokenizationStoreService.markForRefresh(e, n);
      const i = this._codeEditors.getEditorForModel(e);
      i && this._parseAndTokenizeViewPort(e, i.getVisibleRangesPlusViewportAboveBelow());
    }
  }
  captureAtPosition(t, e, n) {
    const i = this._getTree(n);
    return i?.parseResult?.tree ? this._captureAtRangeWithInjections(new zt(t, e, t, e + 1), i, i.parseResult.tree) : [];
  }
  captureAtRangeTree(t, e, n) {
    return n ? this._captureAtRangeWithInjections(t, n, e) : this._captureAtRange(t, e);
  }
  _captureAtRange(t, e) {
    const n = this._ensureQuery();
    return !e || !n ? [] : n.captures(e.rootNode, {
      startPosition: {
        row: t.startLineNumber - 1,
        column: t.startColumn - 1
      },
      endPosition: {
        row: t.endLineNumber - 1,
        column: t.endColumn - 1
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
  _captureAtRangeWithInjections(t, e, n) {
    const i = this._ensureQuery();
    if (!e?.parseResult || !i) return [];
    const r = this._captureAtRange(t, n);
    for (let s = 0; s < r.length; s++) {
      const o = r[s],
        a = o.node.startPosition.lineNumber,
        l = o.node.endPosition.lineNumber,
        c = o.node.startPosition.column,
        u = o.node.endPosition.column,
        d = a > t.startLineNumber && a < t.endLineNumber ? a : t.startLineNumber,
        h = l > t.startLineNumber && l < t.endLineNumber ? l : t.endLineNumber,
        p = a === t.startLineNumber ? c < t.startColumn ? t.startColumn : c : a < t.startLineNumber ? t.startColumn : c,
        f = l === t.endLineNumber ? u > t.endColumn ? t.endColumn : u : l > t.endLineNumber ? t.endColumn : u,
        g = new zt(d, p, h, f),
        _ = this._getInjectionCaptures(e, o, g);
      _ && _.length > 0 && (r.splice(s + 1, 0, ..._), s += _.length);
    }
    return r;
  }
  tokenizeEncoded(t, e) {
    const n = this._tokenizeEncoded(t, e);
    if (!n) return;
    const i = this._rangeTokensAsUpdates(e.getOffsetAt({
      lineNumber: t,
      column: 1
    }), n.result);
    n.versionId === e.getVersionId() && this._tokenizationStoreService.updateTokens(e, n.versionId, [{
      newTokens: i,
      oldRangeLength: e.getLineLength(t)
    }], Int.Accurate);
  }
  tokenizeEncodedInstrumented(t, e) {
    const n = this._tokenizeEncoded(t, e);
    if (n) return {
      result: this._endOffsetTokensToUint32Array(n.result),
      captureTime: n.captureTime,
      metadataTime: n.metadataTime
    };
  }
  _getCaptures(t, e, n) {
    return this._captureAtRangeWithInjections(t, e, n);
  }
  _tokenize(t, e, n, i) {
    const r = this._getTree(i);
    if (!r?.parseResult?.tree) return;
    const s = this._getCaptures(t, r, r.parseResult.tree),
      o = this._tokenizeCapturesWithMetadata(r.parseResult.tree, s, e, n);
    if (o) return {
      ...o,
      versionId: r.parseResult.versionId
    };
  }
  _createTokensFromCaptures(t, e, n, i) {
    const r = eT.create(),
      s = i - n,
      o = this._languageIdCodec.encodeLanguageId(this._languageId),
      a = BcI[this._languageId] || "source";
    if (e.length === 0) return t ? (r.stop(), {
      endOffsets: [{
        endOffset: s,
        scopes: [],
        encodedLanguageId: o
      }],
      captureTime: r.elapsed()
    }) : void 0;
    const l = Array(e.length);
    l.fill({
      endOffset: 0,
      scopes: [a],
      encodedLanguageId: o
    });
    let c = 0;
    const u = () => {
        l.push({
          endOffset: 0,
          scopes: [a],
          encodedLanguageId: o
        });
      },
      d = (f, g) => f.name.includes("punctuation") && f.text ? Array.from(f.text.matchAll(UcI)).map(_ => g + _.index) : void 0,
      h = (f, g, _, b) => {
        if (b !== void 0) {
          const y = l[b].scopes;
          let S = l[b].bracket;
          if ((b > 0 ? l[b - 1].endOffset : 0) !== g) {
            let w;
            if (S && S.length > 0) {
              w = [];
              const T = [];
              for (let I = 0; I < S.length; I++) {
                const A = S[I];
                A < g ? w.push(A) : A > _ && T.push(A);
              }
              w.length === 0 && (w = void 0), T.length === 0 ? S = void 0 : S = T;
            }
            l.splice(b, 0, {
              endOffset: g,
              scopes: [...y],
              bracket: w,
              encodedLanguageId: f.encodedLanguageId
            }), b++, u(), c++;
          }
          l.splice(b, 0, {
            endOffset: _,
            scopes: [...y, f.name],
            bracket: d(f, g),
            encodedLanguageId: f.encodedLanguageId
          }), l[c].bracket = S;
        } else l[c] = {
          endOffset: _,
          scopes: [a, f.name],
          bracket: d(f, g),
          encodedLanguageId: f.encodedLanguageId
        };
        c++;
      };
    for (let f = 0; f < e.length; f++) {
      const g = e[f],
        _ = g.node.endIndex < i ? g.node.endIndex < n ? n : g.node.endIndex : i,
        b = g.node.startIndex < n ? n : g.node.startIndex,
        y = _ - n;
      let S;
      const k = _ - b;
      f > 0 ? S = l[c - 1].endOffset : S = b - n - 1;
      const w = y - k;
      if (S >= 0 && S < w && (l[c] = {
        endOffset: w,
        scopes: [a],
        encodedLanguageId: this._encodedLanguageId
      }, c++, u()), !(k < 0)) if (S >= y) {
        let T = c - 1,
          I = l[T].endOffset,
          A = T >= 2 ? l[T - 1].endOffset : 0;
        do {
          if (A + k === I) {
            if (A === w) {
              l[T].scopes.push(g.name);
              const P = l[T].bracket;
              l[T].bracket = P && P.length > 0 ? P : d(g, w);
            }
          } else if (A <= w) {
            h(g, w, y, T);
            break;
          }
          T--, A = T >= 1 ? l[T - 1].endOffset : 0, I = T >= 0 ? l[T].endOffset : 0;
        } while (I > w);
      } else h(g, w, y);
    }
    l[c - 1].endOffset < s && s - l[c - 1].endOffset > 0 && (u(), l[c] = {
      endOffset: s,
      scopes: l[c].scopes,
      encodedLanguageId: this._encodedLanguageId
    }, c++);
    for (let f = 0; f < l.length; f++) {
      const g = l[f];
      if (g.endOffset === 0 && g.scopes.length === 0 && f !== 0) {
        l.splice(f, l.length - f);
        break;
      }
    }
    const p = r.elapsed();
    return {
      endOffsets: l,
      captureTime: p
    };
  }
  _getInjectionCaptures(t, e, n) {
    const i = t.getInjection(e.node.startIndex, this._languageId);
    if (!i?.tree || i.versionId !== t.parseResult?.versionId) return;
    const r = Tnt.get(i.languageId);
    if (r) return r.captureAtRangeTree(n, i.tree, t);
  }
  _tokenizeCapturesWithMetadata(t, e, n, i) {
    const r = eT.create(),
      s = this._createTokensFromCaptures(t, e, n, i);
    if (!s) return;
    const o = s.endOffsets;
    for (let l = 0; l < o.length; l++) {
      const c = o[l];
      c.metadata = tkv(this._colorThemeData, c.scopes, c.encodedLanguageId, !!c.bracket && c.bracket.length > 0);
    }
    const a = r.elapsed();
    return {
      endOffsetsAndMetadata: o,
      captureTime: s.captureTime,
      metadataTime: a
    };
  }
  _emptyToken() {
    return tkv(this._colorThemeData, [], this._encodedLanguageId, !1);
  }
  _tokenizeEncoded(t, e) {
    const n = e.getOffsetAt({
        lineNumber: t,
        column: 1
      }),
      i = e.getLineCount(),
      r = t + 1 <= i ? e.getOffsetAt({
        lineNumber: t + 1,
        column: 1
      }) : e.getValueLength(),
      s = r - n,
      o = this._tokenize(new zt(t, 1, t, s + 1), n, r, e);
    if (o) return {
      result: o.endOffsetsAndMetadata,
      captureTime: o.captureTime,
      metadataTime: o.metadataTime,
      versionId: o.versionId
    };
  }
  _endOffsetTokensToUint32Array(t) {
    const e = new Uint32Array(t.length * 2);
    for (let n = 0; n < t.length; n++) e[n * 2] = t[n].endOffset, e[n * 2 + 1] = t[n].metadata;
    return e;
  }
  dispose() {
    super.dispose(), this._query?.delete(), this._query = void 0;
  }
};
hzc = Ae([F(4, yjn), F(5, M$), F(6, CAr), F(7, _n)], hzc), Cn(W2b, dzc, 0), ds(), Ey(), y_(), GN();
var $Ki = class {
  constructor(t, e) {}
};
$Ki.ID = "workbench.contrib.treeSitterTokenizationInstantiator", $Ki = Ae([F(0, yjn), F(1, W2b)], $Ki), Cn(SXs, IcI, 0), Cn(yjn, czc, 0), Wo($Ki.ID, $Ki, Ho.BlockRestore), us.registerCommand("_workbench.colorizeTreeSitterTokens", async (t, e) => {
  const n = t.get(yjn),
    i = t.get(lv),
    r = e ? (await i.files.resolve(e)).textEditorModel : void 0;
  if (!r) throw new Error(`Cannot resolve text model for resource ${e}`);
  const s = await Tnt.getOrCreate(r.getLanguageId());
  if (!s) throw new Error(`Cannot resolve tokenizer for language ${r.getLanguageId()}`);
  const o = await n.getTextModelTreeSitter(r);
  if (!o) throw new Error(`Cannot resolve tree sitter parser for language ${r.getLanguageId()}`);
  const a = new eT();
  await o.parse(), a.stop();
  let l = 0,
    c = 0;
  for (let u = 1; u <= r.getLineCount(); u++) {
    const d = s.tokenizeEncodedInstrumented(u, r);
    d && (l += d.captureTime, c += d.metadataTime);
  }
  return o.dispose(), r.dispose(), {
    parseTime: a.elapsed(),
    captureTime: l,
    metadataTime: c
  };
}), E(), E(), qn(), Ns(), qt(), Ve();
var jcI = 3e4,
  pzc = 2,
  mzc = {
    passive: !0,
    capture: !0
  },
  $cI = class extends at {
    constructor(t) {
      super();
      let e = pzc;
      const n = this._register(new jvn()),
        i = this._register(new ei());
      i.value = t.markActive();
      const r = () => {
          ++e === pzc && (i.clear(), n.cancel());
        },
        s = o => {
          e === pzc && (i.value = t.markActive(), n.cancelAndSet(r, jcI, o)), e = 0;
        };
      this._register(sn.runAndSubscribe(kW, ({
        window: o,
        disposables: a
      }) => {
        a.add(si(o.document, "touchstart", () => s(o), mzc)), a.add(si(o.document, "mousedown", () => s(o), mzc)), a.add(si(o.document, "keydown", () => s(o), mzc));
      }, {
        window: Ut,
        disposables: this._store
      })), s(Ut);
    }
  };
i_b.add($cI), E(), bgd(), Q4(), Un();
var HcI = class {
  constructor() {
    this.onWillInstantiateEditorPane = YD.onWillInstantiateEditorPane;
  }
  didInstantiateEditorPane(t) {
    return YD.didInstantiateEditorPane(t);
  }
};
Cn(BDo, HcI, 1), zPe(), E(), E(), Sn(), E(), kt();
var HKi = Qn("repositoryTrackerService");
er(), Un(), Ve(), Xi(), wr();
var G2b = "repositoryTracker.paths",
  q2b = 100,
  fzc = class extends at {
    constructor(t, e, n) {
      super(), this.storageService = t, this.logService = e, this.workspaceContextService = n;
    }
    async storeRepositoryPath(t, e) {
      if (e.scheme !== "file") return;
      const n = this.normalizeRepoUrl(t),
        i = this.getStoredData();
      i[n] = {
        localPath: e.toString(),
        lastAccessed: Date.now()
      }, this.pruneOldestEntries(i), this.saveData(i), this.logService.info(`[RepositoryTracker] Stored repository path: ${n} -> ${e.toString()}`);
    }
    async getRepositoryPath(t) {
      const e = this.normalizeRepoUrl(t),
        n = this.getStoredData(),
        i = n[e];
      if (i) {
        i.lastAccessed = Date.now(), this.saveData(n);
        try {
          return st.parse(i.localPath);
        } catch {
          delete n[e], this.saveData(n);
          return;
        }
      }
    }
    async isOrInCurrentWorkspace(t) {
      return this.workspaceContextService.isInsideWorkspace(t) || this.workspaceContextService.isCurrentWorkspace(t);
    }
    async removeRepositoryPath(t) {
      const e = this.normalizeRepoUrl(t),
        n = this.getStoredData();
      e in n && (delete n[e], this.saveData(n), this.logService.info(`[RepositoryTracker] Removed stale repository path: ${e}`));
    }
    async getAllRepositoryPaths() {
      const t = this.getStoredData(),
        e = [];
      for (const [n, i] of Object.entries(t)) try {
        e.push({
          remoteUrl: n,
          localPath: st.parse(i.localPath),
          lastAccessed: i.lastAccessed
        });
      } catch (r) {
        this.logService.error(`[RepositoryTracker] Failed to parse stored URI: ${i.localPath}`, r);
      }
      return e;
    }
    async cleanupOldEntries(t) {
      const e = this.getStoredData(),
        n = t * 24 * 60 * 60 * 1e3,
        i = Date.now();
      let r = !1;
      for (const [s, o] of Object.entries(e)) i - o.lastAccessed > n && (delete e[s], r = !0);
      r && this.saveData(e);
    }
    normalizeRepoUrl(t) {
      const e = t.trim();
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(e)) try {
        const r = new URL(e);
        let s = `${r.hostname}${r.pathname}`;
        return s = s.replace(/\.git$/i, "").replace(/\/+$/, ""), s.toLowerCase();
      } catch {}
      let n = e;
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
      const t = this.storageService.get(G2b, -1);
      if (!t) return {};
      try {
        return JSON.parse(t);
      } catch (e) {
        return this.logService.error("[RepositoryTracker] Failed to parse stored data", e), {};
      }
    }
    saveData(t) {
      this.storageService.store(G2b, JSON.stringify(t), -1, 0);
    }
    pruneOldestEntries(t) {
      const e = Object.entries(t);
      if (e.length <= q2b) return;
      e.sort((i, r) => i[1].lastAccessed - r[1].lastAccessed);
      const n = e.length - q2b;
      for (let i = 0; i < n; i++) delete t[e[i][0]], this.logService.info(`[RepositoryTracker] Pruned old entry: ${e[i][0]}`);
    }
  };
fzc = Ae([F(0, yi), F(1, Ni), F(2, kr)], fzc), Cn(HKi, fzc, 1), E(), Un(), E(), Ve(), Xn(), Xi();
var gzc = class extends at {
  constructor(t) {
    super(), this.logService = t, this.tasks = this._register(new ua()), this.logService.debug("CronService: Service initialized");
  }
  registerTask(t) {
    this.logService.debug(`CronService: Registering task "${t.id}" with interval ${t.intervalMs}ms`), this.tasks.has(t.id) && this.logService.warn(`CronService: Task "${t.id}" already exists, replacing it`);
    const e = new JE();
    return e.cancelAndSet(async () => {
      try {
        this.logService.debug(`CronService: Executing task "${t.id}"`), await t.execute();
      } catch (n) {
        this.logService.error(`CronService: Error executing task "${t.id}":`, n);
      }
    }, t.intervalMs), this.tasks.set(t.id, e), this.logService.debug(`CronService: Task "${t.id}" successfully registered and started`), On(() => {
      this.tasks.get(t.id) === e && (this.logService.debug(`CronService: Disposing task "${t.id}"`), this.tasks.deleteAndDispose(t.id));
    });
  }
};
gzc = Ae([F(0, Ni)], gzc), To(), sa(), E(), Ve(), jp(), Xi(), ds();
var vzc = class extends at {
  constructor(t, e, n, i) {
    super(), this.taskDisposable = this._register(new ei()), t.when(3).then(() => {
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
      this.taskDisposable.value = e.registerTask(r), i.debug("UpdateCheckCronContribution: Update check cron task registered");
    });
  }
};
vzc = Ae([F(0, Cp), F(1, MKi), F(2, sr), F(3, Ni)], vzc), E(), Xn(), Ve(), jp(), Xi(), ur(), ba(), kt(), FO(), E(), Ve(), ba(), ur(), kt(), E();
function kXs(t) {
  return `window:${t}`;
}
Xi(), er(), E(), kt();
var _zc = Qn("worktreeCleanupMainService");
bd(), FO(), zOn();