var PrefixSumComputer = class {
    constructor(e) {
      this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
    }
    getCount() {
      return this.values.length;
    }
    insertValues(e, t) {
      e = toUint32(e);
      const r = this.values,
        s = this.prefixSum,
        i = t.length;
      return i === 0 ? !1 : (this.values = new Uint32Array(r.length + i), this.values.set(r.subarray(0, e), 0), this.values.set(r.subarray(e), e + i), this.values.set(t, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(s.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    setValue(e, t) {
      return e = toUint32(e), t = toUint32(t), this.values[e] === t ? !1 : (this.values[e] = t, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
    }
    removeValues(e, t) {
      e = toUint32(e), t = toUint32(t);
      const r = this.values,
        s = this.prefixSum;
      if (e >= r.length) return !1;
      const i = r.length - e;
      return t >= i && (t = i), t === 0 ? !1 : (this.values = new Uint32Array(r.length - t), this.values.set(r.subarray(0, e), 0), this.values.set(r.subarray(e + t), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(s.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    getTotalSum() {
      return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
    }
    getPrefixSum(e) {
      return e < 0 ? 0 : (e = toUint32(e), this._getPrefixSum(e));
    }
    _getPrefixSum(e) {
      if (e <= this.prefixSumValidIndex[0]) return this.prefixSum[e];
      let t = this.prefixSumValidIndex[0] + 1;
      t === 0 && (this.prefixSum[0] = this.values[0], t++), e >= this.values.length && (e = this.values.length - 1);
      for (let r = t; r <= e; r++) this.prefixSum[r] = this.prefixSum[r - 1] + this.values[r];
      return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], e), this.prefixSum[e];
    }
    getIndexOf(e) {
      e = Math.floor(e), this.getTotalSum();
      let t = 0,
        r = this.values.length - 1,
        s = 0,
        i = 0,
        n = 0;
      for (; t <= r;) if (s = t + (r - t) / 2 | 0, i = this.prefixSum[s], n = i - this.values[s], e < n) r = s - 1;else if (e >= i) t = s + 1;else break;
      return new PrefixSumIndexOfResult(s, e - n);
    }
  },
  PrefixSumIndexOfResult = class {
    constructor(e, t) {
      this.index = e, this.remainder = t, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = t;
    }
  },
  MEMORY_ESTIMATE_LINE_CHECK_INTERVAL = 64,
  MirrorTextModel = class {
    constructor(e, t, r, s) {
      this._uri = e, this._lines = t, this._eol = r, this._versionId = s, this._lineStarts = null, this._cachedTextValue = null;
    }
    dispose() {
      this._lines.length = 0;
    }
    get version() {
      return this._versionId;
    }
    getText() {
      return this._cachedTextValue === null && (this._cachedTextValue = this._lines.join(this._eol)), this._cachedTextValue;
    }
    getTextLength() {
      const e = this._lines.length - 1;
      return e < 0 ? 0 : (this._ensureLineStarts(), this._lineStarts.getPrefixSum(e - 1) + this._lines[e].length);
    }
    getMemoryEstimate(e) {
      let t = 0;
      for (let i = 0; i < this._lines.length; i++) {
        if (i % MEMORY_ESTIMATE_LINE_CHECK_INTERVAL === 0 && e?.shouldContinue?.() === !1) return;
        t += this._lines[i].length;
      }
      const r = t * 2,
        s = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return r + s;
    }
    onEvents(e) {
      e.eol && e.eol !== this._eol && (this._eol = e.eol, this._lineStarts = null);
      const t = e.changes;
      for (const r of t) this._acceptDeleteRange(r.range), this._acceptInsertText(new Position(r.range.startLineNumber, r.range.startColumn), r.text);
      this._versionId = e.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const e = this._eol.length,
          t = this._lines.length,
          r = new Uint32Array(t);
        for (let s = 0; s < t; s++) r[s] = this._lines[s].length + e;
        this._lineStarts = new PrefixSumComputer(r);
      }
    }
    _setLineText(e, t) {
      this._lines[e] = t, this._lineStarts && this._lineStarts.setValue(e, this._lines[e].length + this._eol.length);
    }
    _acceptDeleteRange(e) {
      if (e.startLineNumber === e.endLineNumber) {
        if (e.startColumn === e.endColumn) return;
        this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.startLineNumber - 1].substring(e.endColumn - 1));
        return;
      }
      this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.endLineNumber - 1].substring(e.endColumn - 1)), this._lines.splice(e.startLineNumber, e.endLineNumber - e.startLineNumber), this._lineStarts && this._lineStarts.removeValues(e.startLineNumber, e.endLineNumber - e.startLineNumber);
    }
    _acceptInsertText(e, t) {
      if (t.length === 0) return;
      const r = splitLines(t);
      if (r.length === 1) {
        this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + r[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
        return;
      }
      r[r.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + r[0]);
      const s = new Uint32Array(r.length - 1);
      for (let i = 1; i < r.length; i++) this._lines.splice(e.lineNumber + i - 1, 0, r[i]), s[i - 1] = r[i].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(e.lineNumber, s);
    }
  },
  STOP_SYNC_MODEL_DELTA_TIME_MS = 60 * 1e3,
  WORKER_TEXT_MODEL_SYNC_CHANNEL = "workerTextModelSync",
  WorkerTextModelSyncServer = class {
    constructor() {
      this._models = Object.create(null);
    }
    bindToServer(e) {
      e.setChannel(WORKER_TEXT_MODEL_SYNC_CHANNEL, this);
    }
    getModel(e) {
      return this._models[e];
    }
    getModels() {
      const e = [];
      return Object.keys(this._models).forEach(t => e.push(this._models[t])), e;
    }
    $acceptNewModel(e) {
      this._models[e.url] = new MirrorModel(URI.parse(e.url), e.lines, e.EOL, e.versionId);
    }
    $acceptModelChanged(e, t) {
      if (!this._models[e]) return;
      this._models[e].onEvents(t);
    }
    $acceptRemovedModel(e) {
      this._models[e] && delete this._models[e];
    }
  },
  MirrorModel = class extends MirrorTextModel {
    get uri() {
      return this._uri;
    }
    get eol() {
      return this._eol;
    }
    getValue() {
      return this.getText();
    }
    findMatches(e) {
      const t = [];
      for (let r = 0; r < this._lines.length; r++) {
        const s = this._lines[r],
          i = this.offsetAt(new Position(r + 1, 1)),
          n = s.matchAll(e);
        for (const o of n) (o.index || o.index === 0) && (o.index = o.index + i), t.push(o);
      }
      return t;
    }
    getLinesContent() {
      return this._lines.slice(0);
    }
    getLineCount() {
      return this._lines.length;
    }
    getLineContent(e) {
      return this._lines[e - 1];
    }
    getWordAtPosition(e, t) {
      const r = getWordAtText(e.column, ensureValidWordDefinition(t), this._lines[e.lineNumber - 1], 0);
      return r ? new Range(e.lineNumber, r.startColumn, e.lineNumber, r.endColumn) : null;
    }
    getWordUntilPosition(e, t) {
      const r = this.getWordAtPosition(e, t);
      return r ? {
        word: this._lines[e.lineNumber - 1].substring(r.startColumn - 1, e.column - 1),
        startColumn: r.startColumn,
        endColumn: e.column
      } : {
        word: "",
        startColumn: e.column,
        endColumn: e.column
      };
    }
    words(e) {
      const t = this._lines,
        r = this._wordenize.bind(this);
      let s = 0,
        i = "",
        n = 0,
        o = [];
      return {
        *[Symbol.iterator]() {
          for (;;) if (n < o.length) {
            const a = i.substring(o[n].start, o[n].end);
            n += 1, yield a;
          } else if (s < t.length) i = t[s], o = r(i, e), n = 0, s += 1;else break;
        }
      };
    }
    getLineWords(e, t) {
      const r = this._lines[e - 1],
        s = this._wordenize(r, t),
        i = [];
      for (const n of s) i.push({
        word: r.substring(n.start, n.end),
        startColumn: n.start + 1,
        endColumn: n.end + 1
      });
      return i;
    }
    _wordenize(e, t) {
      const r = [];
      let s;
      for (t.lastIndex = 0; (s = t.exec(e)) && s[0].length !== 0;) r.push({
        start: s.index,
        end: s.index + s[0].length
      });
      return r;
    }
    getValueInRange(e) {
      if (e = this._validateRange(e), e.startLineNumber === e.endLineNumber) return this._lines[e.startLineNumber - 1].substring(e.startColumn - 1, e.endColumn - 1);
      const t = this._eol,
        r = e.startLineNumber - 1,
        s = e.endLineNumber - 1,
        i = [];
      i.push(this._lines[r].substring(e.startColumn - 1));
      for (let n = r + 1; n < s; n++) i.push(this._lines[n]);
      return i.push(this._lines[s].substring(0, e.endColumn - 1)), i.join(t);
    }
    offsetAt(e) {
      return e = this._validatePosition(e), this._ensureLineStarts(), this._lineStarts.getPrefixSum(e.lineNumber - 2) + (e.column - 1);
    }
    positionAt(e) {
      e = Math.floor(e), e = Math.max(0, e), this._ensureLineStarts();
      const t = this._lineStarts.getIndexOf(e),
        r = this._lines[t.index].length;
      return {
        lineNumber: 1 + t.index,
        column: 1 + Math.min(t.remainder, r)
      };
    }
    _validateRange(e) {
      const t = this._validatePosition({
          lineNumber: e.startLineNumber,
          column: e.startColumn
        }),
        r = this._validatePosition({
          lineNumber: e.endLineNumber,
          column: e.endColumn
        });
      return t.lineNumber !== e.startLineNumber || t.column !== e.startColumn || r.lineNumber !== e.endLineNumber || r.column !== e.endColumn ? {
        startLineNumber: t.lineNumber,
        startColumn: t.column,
        endLineNumber: r.lineNumber,
        endColumn: r.column
      } : e;
    }
    _validatePosition(e) {
      if (!Position.isIPosition(e)) throw new Error("bad position");
      let {
          lineNumber: t,
          column: r
        } = e,
        s = !1;
      if (t < 1) t = 1, r = 1, s = !0;else if (t > this._lines.length) t = this._lines.length, r = this._lines[t - 1].length + 1, s = !0;else {
        const i = this._lines[t - 1].length + 1;
        r < 1 ? (r = 1, s = !0) : r > i && (r = i, s = !0);
      }
      return s ? {
        lineNumber: t,
        column: r
      } : e;
    }
  };
function create(e) {
  return new LanguageDetectionWorker(e);
}
var _LanguageDetectionWorker = class I {
  constructor(t) {
    this._workerTextModelSyncServer = new WorkerTextModelSyncServer(), this._regexpLoadFailed = !1, this._loadFailed = !1, this.modelIdToCoreId = new Map(), this._host = LanguageDetectionWorkerHost.getChannel(t), this._workerTextModelSyncServer.bindToServer(t);
  }
  async $detectLanguage(t, r, s, i) {
    const n = [],
      o = [],
      a = new StopWatch(),
      l = this.getTextForDetection(t);
    if (!l) return;
    const u = async () => {
        for await (const c of this.detectLanguagesImpl(l)) {
          this.modelIdToCoreId.has(c.languageId) || this.modelIdToCoreId.set(c.languageId, await this._host.$getLanguageId(c.languageId));
          const m = this.modelIdToCoreId.get(c.languageId);
          m && (!i?.length || i.includes(m)) && (n.push(m), o.push(c.confidence));
        }
        if (a.stop(), n.length) return this._host.$sendTelemetryEvent(n, o, a.elapsed()), n[0];
      },
      d = async () => this.runRegexpModel(l, r ?? {}, i);
    if (s) {
      const c = await d();
      if (c) return c;
      const m = await u();
      if (m) return m;
    } else {
      const c = await u();
      if (c) return c;
      const m = await d();
      if (m) return m;
    }
  }
  getTextForDetection(t) {
    const r = this._workerTextModelSyncServer.getModel(t);
    if (!r) return;
    const s = r.positionAt(1e4);
    return r.getValueInRange({
      startColumn: 1,
      startLineNumber: 1,
      endColumn: s.column,
      endLineNumber: s.lineNumber
    });
  }
  async getRegexpModel() {
    if (this._regexpLoadFailed) return;
    if (this._regexpModel) return this._regexpModel;
    const t = await this._host.$getRegexpModelUri();
    try {
      return this._regexpModel = await importAMDNodeModule(t, ""), this._regexpModel;
    } catch {
      this._regexpLoadFailed = !0;
      return;
    }
  }
  async runRegexpModel(t, r, s) {
    const i = await this.getRegexpModel();
    if (!i) return;
    if (s?.length) for (const o of Object.keys(r)) s.includes(o) ? r[o] = 1 : r[o] = 0;
    return i.detect(t, r, s);
  }
  async getModelOperations() {
    if (this._modelOperations) return this._modelOperations;
    const t = await this._host.$getIndexJsUri(),
      {
        ModelOperations: r
      } = await importAMDNodeModule(t, "");
    return this._modelOperations = new r({
      modelJsonLoaderFunc: async () => {
        const s = await fetch(await this._host.$getModelJsonUri());
        try {
          return await s.json();
        } catch {
          const n = "Failed to parse model JSON.";
          throw new Error(n);
        }
      },
      weightsLoaderFunc: async () => await (await fetch(await this._host.$getWeightsUri())).arrayBuffer()
    }), this._modelOperations;
  }
  adjustLanguageConfidence(t) {
    switch (t.languageId) {
      case "js":
      case "html":
      case "json":
      case "ts":
      case "css":
      case "py":
      case "xml":
      case "php":
        t.confidence += I.positiveConfidenceCorrectionBucket1;
        break;
      case "cpp":
      case "sh":
      case "java":
      case "cs":
      case "c":
        t.confidence += I.positiveConfidenceCorrectionBucket2;
        break;
      case "bat":
      case "ini":
      case "makefile":
      case "sql":
      case "csv":
      case "toml":
        t.confidence -= I.negativeConfidenceCorrection;
        break;
      default:
        break;
    }
    return t;
  }
  async *detectLanguagesImpl(t) {
    if (this._loadFailed) return;
    let r;
    try {
      r = await this.getModelOperations();
    } catch (o) {
      console.log(o), this._loadFailed = !0;
      return;
    }
    let s;
    try {
      s = await r.runModel(t);
    } catch (o) {
      console.warn(o);
    }
    if (!s || s.length === 0 || s[0].confidence < I.expectedRelativeConfidence) return;
    const i = this.adjustLanguageConfidence(s[0]);
    if (i.confidence < I.expectedRelativeConfidence) return;
    const n = [i];
    for (let o of s) {
      if (o === i) continue;
      if (o = this.adjustLanguageConfidence(o), n[n.length - 1].confidence - o.confidence >= I.expectedRelativeConfidence) {
        for (; n.length;) yield n.shift();
        if (o.confidence > I.expectedRelativeConfidence) {
          n.push(o);
          continue;
        }
        return;
      } else {
        if (o.confidence > I.expectedRelativeConfidence) {
          n.push(o);
          continue;
        }
        return;
      }
    }
  }
};
_LanguageDetectionWorker.expectedRelativeConfidence = .2, _LanguageDetectionWorker.positiveConfidenceCorrectionBucket1 = .05, _LanguageDetectionWorker.positiveConfidenceCorrectionBucket2 = .025, _LanguageDetectionWorker.negativeConfidenceCorrection = .5;
var LanguageDetectionWorker = _LanguageDetectionWorker,
  DEFAULT_CHANNEL = "default",
  INITIALIZE = "$initialize",
  RequestMessage = class {
    constructor(e, t, r, s, i) {
      this.vsWorker = e, this.req = t, this.channel = r, this.method = s, this.args = i, this.type = 0;
    }
  },
  ReplyMessage = class {
    constructor(e, t, r, s) {
      this.vsWorker = e, this.seq = t, this.res = r, this.err = s, this.type = 1;
    }
  },
  SubscribeEventMessage = class {
    constructor(e, t, r, s, i) {
      this.vsWorker = e, this.req = t, this.channel = r, this.eventName = s, this.arg = i, this.type = 2;
    }
  },
  EventMessage = class {
    constructor(e, t, r) {
      this.vsWorker = e, this.req = t, this.event = r, this.type = 3;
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
    sendMessage(e, t, r) {
      const s = String(++this._lastSentReq);
      return new Promise((i, n) => {
        this._pendingReplies[s] = {
          resolve: i,
          reject: n
        }, this._send(new RequestMessage(this._workerId, s, e, t, r));
      });
    }
    listen(e, t, r) {
      let s = null;
      const i = new Emitter({
        onWillAddFirstListener: () => {
          s = String(++this._lastSentReq), this._pendingEmitters.set(s, i), this._send(new SubscribeEventMessage(this._workerId, s, e, t, r));
        },
        onDidRemoveLastListener: () => {
          this._pendingEmitters.delete(s), this._send(new UnsubscribeEventMessage(this._workerId, s)), s = null;
        }
      });
      return i.event;
    }
    handleMessage(e) {
      !e || !e.vsWorker || this._workerId !== -1 && e.vsWorker !== this._workerId || this._handleMessage(e);
    }
    createProxyToRemoteChannel(e, t) {
      const r = {
        get: (s, i) => (typeof i == "string" && !s[i] && (propertyIsDynamicEvent(i) ? s[i] = n => this.listen(e, i, n) : propertyIsEvent(i) ? s[i] = this.listen(e, i, void 0) : i.charCodeAt(0) === 36 && (s[i] = async (...n) => (await t?.(), this.sendMessage(e, i, n)))), s[i])
      };
      return new Proxy(Object.create(null), r);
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
        let r = e.err;
        e.err.$isError && (r = new Error(), r.name = e.err.name, r.message = e.err.message, r.stack = e.err.stack), t.reject(r);
        return;
      }
      t.resolve(e.res);
    }
    _handleRequestMessage(e) {
      const t = e.req;
      this._handler.handleMessage(e.channel, e.method, e.args).then(s => {
        this._send(new ReplyMessage(this._workerId, t, s, void 0));
      }, s => {
        s.detail instanceof Error && (s.detail = transformErrorForSerialization(s.detail)), this._send(new ReplyMessage(this._workerId, t, void 0, transformErrorForSerialization(s)));
      });
    }
    _handleSubscribeEventMessage(e) {
      const t = e.req,
        r = this._handler.handleEvent(e.channel, e.eventName, e.arg)(s => {
          this._send(new EventMessage(this._workerId, t, s));
        });
      this._pendingEvents.set(t, r);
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
      if (e.type === 0) for (let r = 0; r < e.args.length; r++) {
        const s = e.args[r];
        (s instanceof ArrayBuffer || typeof MessagePort < "u" && s instanceof MessagePort) && t.push(s);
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
        sendMessage: (r, s) => {
          e(r, s);
        },
        handleMessage: (r, s, i) => this._handleMessage(r, s, i),
        handleEvent: (r, s, i) => this._handleEvent(r, s, i)
      }), this.requestHandler = t(this);
    }
    onmessage(e) {
      this._protocol.handleMessage(e);
    }
    _handleMessage(e, t, r) {
      if (e === DEFAULT_CHANNEL && t === INITIALIZE) return this.initialize(r[0]);
      const s = e === DEFAULT_CHANNEL ? this.requestHandler : this._localChannels.get(e);
      if (!s) return Promise.reject(new Error(`Missing channel ${e} on worker thread`));
      if (typeof s[t] != "function") return Promise.reject(new Error(`Missing method ${t} on worker thread channel ${e}`));
      try {
        return Promise.resolve(s[t].apply(s, r));
      } catch (i) {
        return Promise.reject(i);
      }
    }
    _handleEvent(e, t, r) {
      const s = e === DEFAULT_CHANNEL ? this.requestHandler : this._localChannels.get(e);
      if (!s) throw new Error(`Missing channel ${e} on worker thread`);
      if (propertyIsDynamicEvent(t)) {
        const i = s[t].call(s, r);
        if (typeof i != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
        return i;
      }
      if (propertyIsEvent(t)) {
        const i = s[t];
        if (typeof i != "function") throw new Error(`Missing event ${t} on request handler.`);
        return i;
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
  const t = new WebWorkerServer((r, s) => globalThis.postMessage(r, s), r => e(r));
  return globalThis.onmessage = r => {
    t.onmessage(r.data);
  }, t;
}
function bootstrapWebWorker(e) {
  globalThis.onmessage = t => {
    initialized || initialize(e);
  };
}
bootstrapWebWorker(create);