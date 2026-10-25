var ContiguousMultilineTokens = class be {
    static deserialize(t, n, i) {
      const s = new Uint32Array(t.buffer),
        r = readUInt32BE(t, n);
      n += 4;
      const o = readUInt32BE(t, n);
      n += 4;
      const a = [];
      for (let l = 0; l < o; l++) {
        const u = readUInt32BE(t, n);
        n += 4, a.push(s.subarray(n / 4, n / 4 + u / 4)), n += u;
      }
      return i.push(new be(r, a)), n;
    }
    get startLineNumber() {
      return this._startLineNumber;
    }
    get endLineNumber() {
      return this._startLineNumber + this._tokens.length - 1;
    }
    constructor(t, n) {
      this._startLineNumber = t, this._tokens = n;
    }
    getLineRange() {
      return new LineRange(this._startLineNumber, this._startLineNumber + this._tokens.length);
    }
    getLineTokens(t) {
      return this._tokens[t - this._startLineNumber];
    }
    appendLineTokens(t) {
      this._tokens.push(t);
    }
    serializeSize() {
      let t = 0;
      t += 4, t += 4;
      for (let n = 0; n < this._tokens.length; n++) {
        const i = this._tokens[n];
        if (!(i instanceof Uint32Array)) throw new Error("Not supported!");
        t += 4, t += i.byteLength;
      }
      return t;
    }
    serialize(t, n) {
      writeUInt32BE(t, this._startLineNumber, n), n += 4, writeUInt32BE(t, this._tokens.length, n), n += 4;
      for (let i = 0; i < this._tokens.length; i++) {
        const s = this._tokens[i];
        if (!(s instanceof Uint32Array)) throw new Error("Not supported!");
        writeUInt32BE(t, s.byteLength, n), n += 4, t.set(new Uint8Array(s.buffer), n), n += s.byteLength;
      }
      return n;
    }
    applyEdit(t, n) {
      const [i, s] = countEOL(n);
      this._acceptDeleteRange(t), this._acceptInsertText(new Position(t.startLineNumber, t.startColumn), i, s);
    }
    _acceptDeleteRange(t) {
      if (t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn) return;
      const n = t.startLineNumber - this._startLineNumber,
        i = t.endLineNumber - this._startLineNumber;
      if (i < 0) {
        const s = i - n;
        this._startLineNumber -= s;
        return;
      }
      if (!(n >= this._tokens.length)) {
        if (n < 0 && i >= this._tokens.length) {
          this._startLineNumber = 0, this._tokens = [];
          return;
        }
        if (n === i) {
          this._tokens[n] = ContiguousTokensEditing.delete(this._tokens[n], t.startColumn - 1, t.endColumn - 1);
          return;
        }
        if (n >= 0) {
          if (this._tokens[n] = ContiguousTokensEditing.deleteEnding(this._tokens[n], t.startColumn - 1), i < this._tokens.length) {
            const s = ContiguousTokensEditing.deleteBeginning(this._tokens[i], t.endColumn - 1);
            this._tokens[n] = ContiguousTokensEditing.append(this._tokens[n], s), this._tokens.splice(n + 1, i - n);
          } else this._tokens[n] = ContiguousTokensEditing.append(this._tokens[n], null), this._tokens = this._tokens.slice(0, n + 1);
        } else {
          const s = -n;
          this._startLineNumber -= s, this._tokens[i] = ContiguousTokensEditing.deleteBeginning(this._tokens[i], t.endColumn - 1), this._tokens = this._tokens.slice(i);
        }
      }
    }
    _acceptInsertText(t, n, i) {
      if (n === 0 && i === 0) return;
      const s = t.lineNumber - this._startLineNumber;
      if (s < 0) {
        this._startLineNumber += n;
        return;
      }
      if (!(s >= this._tokens.length)) {
        if (n === 0) {
          this._tokens[s] = ContiguousTokensEditing.insert(this._tokens[s], t.column - 1, i);
          return;
        }
        this._tokens[s] = ContiguousTokensEditing.deleteEnding(this._tokens[s], t.column - 1), this._tokens[s] = ContiguousTokensEditing.insert(this._tokens[s], t.column - 1, i), this._insertLines(t.lineNumber, n);
      }
    }
    _insertLines(t, n) {
      if (n === 0) return;
      const i = [];
      for (let s = 0; s < n; s++) i[s] = null;
      this._tokens = arrayInsert(this._tokens, t, i);
    }
  },
  ContiguousMultilineTokensBuilder = class {
    static deserialize(e) {
      let t = 0;
      const n = readUInt32BE(e, t);
      t += 4;
      const i = [];
      for (let s = 0; s < n; s++) t = ContiguousMultilineTokens.deserialize(e, t, i);
      return i;
    }
    constructor() {
      this._tokens = [];
    }
    add(e, t) {
      if (this._tokens.length > 0) {
        const n = this._tokens[this._tokens.length - 1];
        if (n.endLineNumber + 1 === e) {
          n.appendLineTokens(t);
          return;
        }
      }
      this._tokens.push(new ContiguousMultilineTokens(e, [t]));
    }
    finalize() {
      return this._tokens;
    }
    serialize() {
      const e = this._serializeSize(),
        t = new Uint8Array(e);
      return this._serialize(t), t;
    }
    _serializeSize() {
      let e = 0;
      e += 4;
      for (let t = 0; t < this._tokens.length; t++) e += this._tokens[t].serializeSize();
      return e;
    }
    _serialize(e) {
      let t = 0;
      writeUInt32BE(e, this._tokens.length, t), t += 4;
      for (let n = 0; n < this._tokens.length; n++) t = this._tokens[n].serialize(e, t);
    }
  },
  TokenizerWithStateStore = class {
    constructor(e, t) {
      this.tokenizationSupport = t, this.initialState = this.tokenizationSupport.getInitialState(), this.store = new TrackingTokenizationStateStore(e);
    }
    getStartState(e) {
      return this.store.getStartState(e, this.initialState);
    }
    getFirstInvalidLine() {
      return this.store.getFirstInvalidLine(this.initialState);
    }
  },
  TrackingTokenizationStateStore = class {
    constructor(e) {
      this.lineCount = e, this._tokenizationStateStore = new TokenizationStateStore(), this._invalidEndStatesLineNumbers = new RangePriorityQueueImpl(), this._invalidEndStatesLineNumbers.addRange(new OffsetRange(1, e + 1));
    }
    getEndState(e) {
      return this._tokenizationStateStore.getEndState(e);
    }
    setEndState(e, t) {
      if (!t) throw new BugIndicatingError("Cannot set null/undefined state");
      this._invalidEndStatesLineNumbers.delete(e);
      const n = this._tokenizationStateStore.setEndState(e, t);
      return n && e < this.lineCount && this._invalidEndStatesLineNumbers.addRange(new OffsetRange(e + 1, e + 2)), n;
    }
    acceptChange(e, t) {
      this.lineCount += t - e.length, this._tokenizationStateStore.acceptChange(e, t), this._invalidEndStatesLineNumbers.addRangeAndResize(new OffsetRange(e.startLineNumber, e.endLineNumberExclusive), t);
    }
    acceptChanges(e) {
      for (const t of e) {
        const [n] = countEOLInChange(t);
        this.acceptChange(new LineRange(t.range.startLineNumber, t.range.endLineNumber + 1), n + 1);
      }
    }
    invalidateEndStateRange(e) {
      this._invalidEndStatesLineNumbers.addRange(new OffsetRange(e.startLineNumber, e.endLineNumberExclusive));
    }
    getFirstInvalidEndStateLineNumber() {
      return this._invalidEndStatesLineNumbers.min;
    }
    getFirstInvalidEndStateLineNumberOrMax() {
      return this.getFirstInvalidEndStateLineNumber() || Number.MAX_SAFE_INTEGER;
    }
    allStatesValid() {
      return this._invalidEndStatesLineNumbers.min === null;
    }
    getStartState(e, t) {
      return e === 1 ? t : this.getEndState(e - 1);
    }
    getFirstInvalidLine(e) {
      const t = this.getFirstInvalidEndStateLineNumber();
      if (t === null) return null;
      const n = this.getStartState(t, e);
      if (!n) throw new BugIndicatingError("Start state must be defined");
      return {
        lineNumber: t,
        startState: n
      };
    }
  },
  TokenizationStateStore = class {
    constructor() {
      this._lineEndStates = new FixedArray(null);
    }
    getEndState(e) {
      return this._lineEndStates.get(e);
    }
    setEndState(e, t) {
      const n = this._lineEndStates.get(e);
      return n && n.equals(t) ? !1 : (this._lineEndStates.set(e, t), !0);
    }
    acceptChange(e, t) {
      let n = e.length;
      t > 0 && n > 0 && (n--, t--), this._lineEndStates.replace(e.startLineNumber, n, t);
    }
    acceptChanges(e) {
      for (const t of e) {
        const [n] = countEOLInChange(t);
        this.acceptChange(new LineRange(t.range.startLineNumber, t.range.endLineNumber + 1), n + 1);
      }
    }
  },
  RangePriorityQueueImpl = class {
    constructor() {
      this._ranges = [];
    }
    getRanges() {
      return this._ranges;
    }
    get min() {
      return this._ranges.length === 0 ? null : this._ranges[0].start;
    }
    removeMin() {
      if (this._ranges.length === 0) return null;
      const e = this._ranges[0];
      return e.start + 1 === e.endExclusive ? this._ranges.shift() : this._ranges[0] = new OffsetRange(e.start + 1, e.endExclusive), e.start;
    }
    delete(e) {
      const t = this._ranges.findIndex(n => n.contains(e));
      if (t !== -1) {
        const n = this._ranges[t];
        n.start === e ? n.endExclusive === e + 1 ? this._ranges.splice(t, 1) : this._ranges[t] = new OffsetRange(e + 1, n.endExclusive) : n.endExclusive === e + 1 ? this._ranges[t] = new OffsetRange(n.start, e) : this._ranges.splice(t, 1, new OffsetRange(n.start, e), new OffsetRange(e + 1, n.endExclusive));
      }
    }
    addRange(e) {
      OffsetRange.addRange(e, this._ranges);
    }
    addRangeAndResize(e, t) {
      let n = 0;
      for (; !(n >= this._ranges.length || e.start <= this._ranges[n].endExclusive);) n++;
      let i = n;
      for (; !(i >= this._ranges.length || e.endExclusive < this._ranges[i].start);) i++;
      const s = t - e.length;
      for (let r = i; r < this._ranges.length; r++) this._ranges[r] = this._ranges[r].delta(s);
      if (n === i) {
        const r = new OffsetRange(e.start, e.start + t);
        r.isEmpty || this._ranges.splice(n, 0, r);
      } else {
        const r = Math.min(e.start, this._ranges[n].start),
          o = Math.max(e.endExclusive, this._ranges[i - 1].endExclusive),
          a = new OffsetRange(r, o + s);
        a.isEmpty ? this._ranges.splice(n, i - n) : this._ranges.splice(n, i - n, a);
      }
    }
    toString() {
      return this._ranges.map(e => e.toString()).join(" + ");
    }
  },
  TextMateTokenizationSupport = class extends Disposable {
    constructor(e, t, n, i, s, r, o) {
      super(), this._grammar = e, this._initialState = t, this._containsEmbeddedLanguages = n, this._createBackgroundTokenizer = i, this._backgroundTokenizerShouldOnlyVerifyTokens = s, this._reportTokenizationTime = r, this._reportSlowTokenization = o, this._seenLanguages = [], this._onDidEncounterLanguage = this._register(new Emitter()), this.onDidEncounterLanguage = this._onDidEncounterLanguage.event;
    }
    get backgroundTokenizerShouldOnlyVerifyTokens() {
      return this._backgroundTokenizerShouldOnlyVerifyTokens();
    }
    getInitialState() {
      return this._initialState;
    }
    tokenize(e, t, n) {
      throw new Error("Not supported!");
    }
    createBackgroundTokenizer(e, t) {
      if (this._createBackgroundTokenizer) return this._createBackgroundTokenizer(e, t);
    }
    tokenizeEncoded(e, t, n) {
      const i = Math.random() * 1e4 < 1,
        s = this._reportSlowTokenization || i,
        r = s ? new StopWatch(!0) : void 0,
        o = this._grammar.tokenizeLine2(e, n, 500);
      if (s) {
        const l = r.elapsed();
        (i || l > 32) && this._reportTokenizationTime(l, e.length, i);
      }
      if (o.stoppedEarly) return console.warn(`Time limit reached when tokenizing line: ${e.substring(0, 100)}`), new EncodedTokenizationResult(o.tokens, n);
      if (this._containsEmbeddedLanguages) {
        const l = this._seenLanguages,
          u = o.tokens;
        for (let d = 0, c = u.length >>> 1; d < c; d++) {
          const g = u[(d << 1) + 1],
            w = TokenMetadata.getLanguageId(g);
          l[w] || (l[w] = !0, this._onDidEncounterLanguage.fire(w));
        }
      }
      let a;
      return n.equals(o.ruleStack) ? a = n : a = o.ruleStack, new EncodedTokenizationResult(o.tokens, a);
    }
  },
  TokenizationSupportWithLineLimit = class extends Disposable {
    constructor(e, t, n, i) {
      super(), this._encodedLanguageId = e, this._actual = t, this._maxTokenizationLineLength = i, this._register(keepObserved(this._maxTokenizationLineLength)), this._register(n);
    }
    get backgroundTokenizerShouldOnlyVerifyTokens() {
      return this._actual.backgroundTokenizerShouldOnlyVerifyTokens;
    }
    getInitialState() {
      return this._actual.getInitialState();
    }
    tokenize(e, t, n) {
      throw new Error("Not supported!");
    }
    tokenizeEncoded(e, t, n) {
      return e.length >= this._maxTokenizationLineLength.get() ? nullTokenizeEncoded(this._encodedLanguageId, n) : this._actual.tokenizeEncoded(e, t, n);
    }
    createBackgroundTokenizer(e, t) {
      if (this._actual.createBackgroundTokenizer) return this._actual.createBackgroundTokenizer(e, t);
    }
  },
  TextMateWorkerTokenizer = class extends MirrorTextModel {
    constructor(e, t, n, i, s, r, o, a) {
      super(e, t, n, i), this._host = s, this._languageId = r, this._encodedLanguageId = o, this._tokenizerWithStateStore = null, this._isDisposed = !1, this._maxTokenizationLineLength = observableValue(this, -1), this._tokenizeDebouncer = new RunOnceScheduler(() => this._tokenize(), 10), this._maxTokenizationLineLength.set(a, void 0), this._resetTokenization();
    }
    dispose() {
      this._isDisposed = !0, super.dispose();
    }
    onLanguageId(e, t) {
      this._languageId = e, this._encodedLanguageId = t, this._resetTokenization();
    }
    onEvents(e) {
      super.onEvents(e), this._tokenizerWithStateStore?.store.acceptChanges(e.changes), this._tokenizeDebouncer.schedule();
    }
    acceptMaxTokenizationLineLength(e) {
      this._maxTokenizationLineLength.set(e, void 0);
    }
    retokenize(e, t) {
      this._tokenizerWithStateStore && (this._tokenizerWithStateStore.store.invalidateEndStateRange(new LineRange(e, t)), this._tokenizeDebouncer.schedule());
    }
    async _resetTokenization() {
      this._tokenizerWithStateStore = null;
      const e = this._languageId,
        t = this._encodedLanguageId,
        n = await this._host.getOrCreateGrammar(e, t);
      if (!(this._isDisposed || e !== this._languageId || t !== this._encodedLanguageId || !n)) {
        if (n.grammar) {
          const i = new TokenizationSupportWithLineLimit(this._encodedLanguageId, new TextMateTokenizationSupport(n.grammar, n.initialState, !1, void 0, () => !1, (s, r, o) => {
            this._host.reportTokenizationTime(s, e, n.sourceExtensionId, r, o);
          }, !1), Disposable.None, this._maxTokenizationLineLength);
          this._tokenizerWithStateStore = new TokenizerWithStateStore(this._lines.length, i);
        } else this._tokenizerWithStateStore = null;
        this._tokenize();
      }
    }
    async _tokenize() {
      if (this._isDisposed || !this._tokenizerWithStateStore) return;
      if (!this._diffStateStacksRefEqFn) {
        const {
          diffStateStacksRefEq: t
        } = await importAMDNodeModule("vscode-textmate", "release/main.js");
        this._diffStateStacksRefEqFn = t;
      }
      const e = new Date().getTime();
      for (;;) {
        let t = 0;
        const n = new ContiguousMultilineTokensBuilder(),
          i = new StateDeltaBuilder();
        for (;;) {
          const o = this._tokenizerWithStateStore.getFirstInvalidLine();
          if (o === null || t > 200) break;
          t++;
          const a = this._lines[o.lineNumber - 1],
            l = this._tokenizerWithStateStore.tokenizationSupport.tokenizeEncoded(a, !0, o.startState);
          if (this._tokenizerWithStateStore.store.setEndState(o.lineNumber, l.endState)) {
            const d = this._diffStateStacksRefEqFn(o.startState, l.endState);
            i.setState(o.lineNumber, d);
          } else i.setState(o.lineNumber, null);
          if (LineTokens.convertToEndOffset(l.tokens, a.length), n.add(o.lineNumber, l.tokens), new Date().getTime() - e > 20) break;
        }
        if (t === 0) break;
        const s = i.getStateDeltas();
        if (this._host.setTokensAndStates(this._versionId, n.serialize(), s), new Date().getTime() - e > 20) {
          setTimeout0(() => this._tokenize());
          return;
        }
      }
    }
  },
  StateDeltaBuilder = class {
    constructor() {
      this._lastStartLineNumber = -1, this._stateDeltas = [];
    }
    setState(e, t) {
      e === this._lastStartLineNumber + 1 ? this._stateDeltas[this._stateDeltas.length - 1].stateDeltas.push(t) : this._stateDeltas.push({
        startLineNumber: e,
        stateDeltas: [t]
      }), this._lastStartLineNumber = e;
    }
    getStateDeltas() {
      return this._stateDeltas;
    }
  },
  _TextMateWorkerHost = class ue {
    static getChannel(t) {
      return t.getChannel(ue.CHANNEL_NAME);
    }
    static setChannel(t, n) {
      t.setChannel(ue.CHANNEL_NAME, n);
    }
  };
_TextMateWorkerHost.CHANNEL_NAME = "textMateWorkerHost";
var TextMateWorkerHost = _TextMateWorkerHost;
function create(e) {
  return new TextMateTokenizationWorker(e);
}
var TextMateTokenizationWorker = class {
    constructor(e) {
      this._models = new Map(), this._grammarCache = [], this._grammarFactory = Promise.resolve(null), this._host = TextMateWorkerHost.getChannel(e);
    }
    async $init(e) {
      const t = e.grammarDefinitions.map(n => ({
        location: URI.revive(n.location),
        language: n.language,
        scopeName: n.scopeName,
        embeddedLanguages: n.embeddedLanguages,
        tokenTypes: n.tokenTypes,
        injectTo: n.injectTo,
        balancedBracketSelectors: n.balancedBracketSelectors,
        unbalancedBracketSelectors: n.unbalancedBracketSelectors,
        sourceExtensionId: n.sourceExtensionId
      }));
      this._grammarFactory = this._loadTMGrammarFactory(t, e.onigurumaWASMUri);
    }
    async _loadTMGrammarFactory(e, t) {
      const n = await importAMDNodeModule("vscode-textmate", "release/main.js"),
        i = await importAMDNodeModule("vscode-oniguruma", "release/main.js"),
        r = await (await fetch(t)).arrayBuffer();
      await i.loadWASM(r);
      const o = Promise.resolve({
        createOnigScanner: a => i.createOnigScanner(a),
        createOnigString: a => i.createOnigString(a)
      });
      return new TMGrammarFactory({
        logTrace: a => {},
        logError: (a, l) => console.error(a, l),
        readFile: a => this._host.$readFile(a)
      }, e, n, o);
    }
    $acceptNewModel(e) {
      const t = URI.revive(e.uri),
        n = this;
      this._models.set(e.controllerId, new TextMateWorkerTokenizer(t, e.lines, e.EOL, e.versionId, {
        getOrCreateGrammar: (i, s) => this._getOrCreateGrammar(i, s),
        setTokensAndStates(i, s, r) {
          n._host.$setTokensAndStates(e.controllerId, i, s, r);
        },
        reportTokenizationTime(i, s, r, o, a) {
          n._host.$reportTokenizationTime(i, s, r, o, a);
        }
      }, e.languageId, e.encodedLanguageId, e.maxTokenizationLineLength));
    }
    async _getOrCreateGrammar(e, t) {
      const n = await this._grammarFactory;
      return n ? (this._grammarCache[t] || (this._grammarCache[t] = n.createGrammar(e, t)), this._grammarCache[t]) : null;
    }
    async $tokenizeLines(e, t, n, i) {
      const s = await this._getOrCreateGrammar(e, t).catch(() => null);
      if (!s?.grammar) return null;
      const r = new TextMateTokenizationSupport(s.grammar, s.initialState, !1, void 0, () => !1, () => {}, !1),
        o = new TokenizationSupportWithLineLimit(t, r, r, observableValue(this, n)),
        a = [];
      try {
        for (const l of i) {
          let u = o.getInitialState();
          for (let d = 0; d < l.lines.length; d++) {
            const c = o.tokenizeEncoded(l.lines[d], !0, u);
            l.emit[d] > 0 && a.push(c.tokens), u = c.endState;
          }
        }
      } finally {
        o.dispose();
      }
      return a;
    }
    $acceptModelChanged(e, t) {
      this._models.get(e).onEvents(t);
    }
    $retokenize(e, t, n) {
      this._models.get(e).retokenize(t, n);
    }
    $acceptModelLanguageChanged(e, t, n) {
      this._models.get(e).onLanguageId(t, n);
    }
    $acceptRemovedModel(e) {
      const t = this._models.get(e);
      t && (t.dispose(), this._models.delete(e));
    }
    async $acceptTheme(e, t) {
      (await this._grammarFactory)?.setTheme(e, t);
    }
    $acceptMaxTokenizationLineLength(e, t) {
      this._models.get(e).acceptMaxTokenizationLineLength(t);
    }
  },
  DEFAULT_CHANNEL = "default",
  INITIALIZE = "$initialize",
  RequestMessage = class {
    constructor(e, t, n, i, s) {
      this.vsWorker = e, this.req = t, this.channel = n, this.method = i, this.args = s, this.type = 0;
    }
  },
  ReplyMessage = class {
    constructor(e, t, n, i) {
      this.vsWorker = e, this.seq = t, this.res = n, this.err = i, this.type = 1;
    }
  },
  SubscribeEventMessage = class {
    constructor(e, t, n, i, s) {
      this.vsWorker = e, this.req = t, this.channel = n, this.eventName = i, this.arg = s, this.type = 2;
    }
  },
  EventMessage = class {
    constructor(e, t, n) {
      this.vsWorker = e, this.req = t, this.event = n, this.type = 3;
    }
  },
  UnsubscribeEventMessage = class {
    constructor(e, t) {
      this.vsWorker = e, this.req = t, this.type = 4;
    }
  },
  WebWorkerProtocol = class {
    constructor(e) {
      this._workerId = -1, this._handler = e, this._lastSentReq = 0, this._pendingReplies = Object.create(null), this._pendingEmitters = new Map(), this._pendingEvents = new Map();
    }
    setWorkerId(e) {
      this._workerId = e;
    }
    sendMessage(e, t, n) {
      const i = String(++this._lastSentReq);
      return new Promise((s, r) => {
        this._pendingReplies[i] = {
          resolve: s,
          reject: r
        }, this._send(new RequestMessage(this._workerId, i, e, t, n));
      });
    }
    listen(e, t, n) {
      let i = null;
      const s = new Emitter({
        onWillAddFirstListener: () => {
          i = String(++this._lastSentReq), this._pendingEmitters.set(i, s), this._send(new SubscribeEventMessage(this._workerId, i, e, t, n));
        },
        onDidRemoveLastListener: () => {
          this._pendingEmitters.delete(i), this._send(new UnsubscribeEventMessage(this._workerId, i)), i = null;
        }
      });
      return s.event;
    }
    handleMessage(e) {
      !e || !e.vsWorker || this._workerId !== -1 && e.vsWorker !== this._workerId || this._handleMessage(e);
    }
    createProxyToRemoteChannel(e, t) {
      const n = {
        get: (i, s) => (typeof s == "string" && !i[s] && (propertyIsDynamicEvent(s) ? i[s] = r => this.listen(e, s, r) : propertyIsEvent(s) ? i[s] = this.listen(e, s, void 0) : s.charCodeAt(0) === 36 && (i[s] = async (...r) => (await t?.(), this.sendMessage(e, s, r)))), i[s])
      };
      return new Proxy(Object.create(null), n);
    }
    _handleMessage(e) {
      switch (e.type) {
        case 1:
          return this._handleReplyMessage(e);
        case 0:
          return this._handleRequestMessage(e);
        case 2:
          return this._handleSubscribeEventMessage(e);
        case 3:
          return this._handleEventMessage(e);
        case 4:
          return this._handleUnsubscribeEventMessage(e);
      }
    }
    _handleReplyMessage(e) {
      if (!this._pendingReplies[e.seq]) {
        console.warn("Got reply to unknown seq");
        return;
      }
      const t = this._pendingReplies[e.seq];
      if (delete this._pendingReplies[e.seq], e.err) {
        let n = e.err;
        e.err.$isError && (n = new Error(), n.name = e.err.name, n.message = e.err.message, n.stack = e.err.stack), t.reject(n);
        return;
      }
      t.resolve(e.res);
    }
    _handleRequestMessage(e) {
      const t = e.req;
      this._handler.handleMessage(e.channel, e.method, e.args).then(i => {
        this._send(new ReplyMessage(this._workerId, t, i, void 0));
      }, i => {
        i.detail instanceof Error && (i.detail = transformErrorForSerialization(i.detail)), this._send(new ReplyMessage(this._workerId, t, void 0, transformErrorForSerialization(i)));
      });
    }
    _handleSubscribeEventMessage(e) {
      const t = e.req,
        n = this._handler.handleEvent(e.channel, e.eventName, e.arg)(i => {
          this._send(new EventMessage(this._workerId, t, i));
        });
      this._pendingEvents.set(t, n);
    }
    _handleEventMessage(e) {
      if (!this._pendingEmitters.has(e.req)) {
        console.warn("Got event for unknown req");
        return;
      }
      this._pendingEmitters.get(e.req).fire(e.event);
    }
    _handleUnsubscribeEventMessage(e) {
      if (!this._pendingEvents.has(e.req)) {
        console.warn("Got unsubscribe for unknown req");
        return;
      }
      this._pendingEvents.get(e.req).dispose(), this._pendingEvents.delete(e.req);
    }
    _send(e) {
      const t = [];
      if (e.type === 0) for (let n = 0; n < e.args.length; n++) {
        const i = e.args[n];
        (i instanceof ArrayBuffer || typeof MessagePort < "u" && i instanceof MessagePort) && t.push(i);
      } else e.type === 1 && e.res instanceof ArrayBuffer && t.push(e.res);
      this._handler.sendMessage(e, t);
    }
  };
function propertyIsEvent(e) {
  return e[0] === "o" && e[1] === "n" && isUpperAsciiLetter(e.charCodeAt(2));
}
function propertyIsDynamicEvent(e) {
  return /^onDynamic/.test(e) && isUpperAsciiLetter(e.charCodeAt(9));
}
var WebWorkerServer = class {
    constructor(e, t) {
      this._localChannels = new Map(), this._remoteChannels = new Map(), this._protocol = new WebWorkerProtocol({
        sendMessage: (n, i) => {
          e(n, i);
        },
        handleMessage: (n, i, s) => this._handleMessage(n, i, s),
        handleEvent: (n, i, s) => this._handleEvent(n, i, s)
      }), this.requestHandler = t(this);
    }
    onmessage(e) {
      this._protocol.handleMessage(e);
    }
    _handleMessage(e, t, n) {
      if (e === DEFAULT_CHANNEL && t === INITIALIZE) return this.initialize(n[0]);
      const i = e === DEFAULT_CHANNEL ? this.requestHandler : this._localChannels.get(e);
      if (!i) return Promise.reject(new Error(`Missing channel ${e} on worker thread`));
      if (typeof i[t] != "function") return Promise.reject(new Error(`Missing method ${t} on worker thread channel ${e}`));
      try {
        return Promise.resolve(i[t].apply(i, n));
      } catch (s) {
        return Promise.reject(s);
      }
    }
    _handleEvent(e, t, n) {
      const i = e === DEFAULT_CHANNEL ? this.requestHandler : this._localChannels.get(e);
      if (!i) throw new Error(`Missing channel ${e} on worker thread`);
      if (propertyIsDynamicEvent(t)) {
        const s = i[t].call(i, n);
        if (typeof s != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
        return s;
      }
      if (propertyIsEvent(t)) {
        const s = i[t];
        if (typeof s != "function") throw new Error(`Missing event ${t} on request handler.`);
        return s;
      }
      throw new Error(`Malformed event name ${t}`);
    }
    setChannel(e, t) {
      this._localChannels.set(e, t);
    }
    getChannel(e) {
      if (!this._remoteChannels.has(e)) {
        const t = this._protocol.createProxyToRemoteChannel(e);
        this._remoteChannels.set(e, t);
      }
      return this._remoteChannels.get(e);
    }
    async initialize(e) {
      this._protocol.setWorkerId(e);
    }
  },
  initialized = !1;
function initialize(e) {
  if (initialized) throw new Error("WebWorker already initialized!");
  initialized = !0;
  const t = new WebWorkerServer((n, i) => globalThis.postMessage(n, i), n => e(n));
  return globalThis.onmessage = n => {
    t.onmessage(n.data);
  }, t;
}
function bootstrapWebWorker(e) {
  globalThis.onmessage = t => {
    initialized || initialize(e);
  };
}
bootstrapWebWorker(create);