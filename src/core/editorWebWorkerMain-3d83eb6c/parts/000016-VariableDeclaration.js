var ExtUri = class {
    constructor(t) {
      this._ignorePathCasing = t;
    }
    compare(t, e, n = !1) {
      return t === e ? 0 : compare(this.getComparisonKey(t, n), this.getComparisonKey(e, n));
    }
    isEqual(t, e, n = !1) {
      return t === e ? !0 : !t || !e ? !1 : this.getComparisonKey(t, n) === this.getComparisonKey(e, n);
    }
    getComparisonKey(t, e = !1) {
      return t.with({
        path: this._ignorePathCasing(t) ? t.path.toLowerCase() : void 0,
        fragment: e ? null : void 0
      }).toString();
    }
    ignorePathCasing(t) {
      return this._ignorePathCasing(t);
    }
    isEqualOrParent(t, e, n = !1) {
      if (t.scheme === e.scheme) {
        if (t.scheme === Schemas.file) return isEqualOrParent(originalFSPath(t), originalFSPath(e), this._ignorePathCasing(t)) && t.query === e.query && (n || t.fragment === e.fragment);
        if (isEqualAuthority(t.authority, e.authority)) return isEqualOrParent(t.path, e.path, this._ignorePathCasing(t), "/") && t.query === e.query && (n || t.fragment === e.fragment);
      }
      return !1;
    }
    joinPath(t, ...e) {
      return URI.joinPath(t, ...e);
    }
    basenameOrAuthority(t) {
      return basename2(t) || t.authority;
    }
    basename(t) {
      return posix.basename(t.path);
    }
    extname(t) {
      return posix.extname(t.path);
    }
    dirname(t) {
      if (t.path.length === 0) return t;
      let e;
      return t.scheme === Schemas.file ? e = URI.file(dirname(originalFSPath(t))).path : (e = posix.dirname(t.path), t.authority && e.length && e.charCodeAt(0) !== 47 && (console.error(`dirname("${t.toString})) resulted in a relative path`), e = "/")), t.with({
        path: e
      });
    }
    normalizePath(t) {
      if (!t.path.length) return t;
      let e;
      return t.scheme === Schemas.file ? e = URI.file(normalize(originalFSPath(t))).path : e = posix.normalize(t.path), t.with({
        path: e
      });
    }
    relativePath(t, e) {
      if (t.scheme !== e.scheme || !isEqualAuthority(t.authority, e.authority)) return;
      if (t.scheme === Schemas.file) {
        const i = relative(originalFSPath(t), originalFSPath(e));
        return isWindows ? toSlashes(i) : i;
      }
      let n = t.path || "/";
      const r = e.path || "/";
      if (this._ignorePathCasing(t)) {
        let i = 0;
        for (const s = Math.min(n.length, r.length); i < s && !(n.charCodeAt(i) !== r.charCodeAt(i) && n.charAt(i).toLowerCase() !== r.charAt(i).toLowerCase()); i++);
        n = r.substr(0, i) + n.substr(i);
      }
      return posix.relative(n, r);
    }
    resolvePath(t, e) {
      if (t.scheme === Schemas.file) {
        const n = URI.file(resolve(originalFSPath(t), e));
        return t.with({
          authority: n.authority,
          path: n.path
        });
      }
      return e = toPosixPath(e), t.with({
        path: posix.resolve(t.path, e)
      });
    }
    isAbsolutePath(t) {
      return !!t.path && t.path[0] === "/";
    }
    isEqualAuthority(t, e) {
      return t === e || t !== void 0 && e !== void 0 && equalsIgnoreCase(t, e);
    }
    hasTrailingPathSeparator(t, e = sep) {
      if (t.scheme === Schemas.file) {
        const n = originalFSPath(t);
        return n.length > getRoot(n).length && n[n.length - 1] === e;
      } else {
        const n = t.path;
        return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(t.fsPath);
      }
    }
    removeTrailingPathSeparator(t, e = sep) {
      return hasTrailingPathSeparator(t, e) ? t.with({
        path: t.path.substr(0, t.path.length - 1)
      }) : t;
    }
    addTrailingPathSeparator(t, e = sep) {
      let n = !1;
      if (t.scheme === Schemas.file) {
        const r = originalFSPath(t);
        n = r !== void 0 && r.length === getRoot(r).length && r[r.length - 1] === e;
      } else {
        e = "/";
        const r = t.path;
        n = r.length === 1 && r.charCodeAt(r.length - 1) === 47;
      }
      return !n && !hasTrailingPathSeparator(t, e) ? t.with({
        path: t.path + "/"
      }) : t;
    }
  },
  extUri = new ExtUri(() => !1),
  extUriBiasedIgnorePathCase = new ExtUri(t => t.scheme === Schemas.file ? !isLinux : !0),
  extUriIgnorePathCase = new ExtUri(t => !0),
  isEqual = extUri.isEqual.bind(extUri),
  isEqualOrParent2 = extUri.isEqualOrParent.bind(extUri),
  getComparisonKey = extUri.getComparisonKey.bind(extUri),
  basenameOrAuthority = extUri.basenameOrAuthority.bind(extUri),
  basename2 = extUri.basename.bind(extUri),
  extname2 = extUri.extname.bind(extUri),
  dirname2 = extUri.dirname.bind(extUri),
  joinPath = extUri.joinPath.bind(extUri),
  normalizePath = extUri.normalizePath.bind(extUri),
  relativePath = extUri.relativePath.bind(extUri),
  resolvePath = extUri.resolvePath.bind(extUri),
  isAbsolutePath = extUri.isAbsolutePath.bind(extUri),
  isEqualAuthority = extUri.isEqualAuthority.bind(extUri),
  hasTrailingPathSeparator = extUri.hasTrailingPathSeparator.bind(extUri),
  removeTrailingPathSeparator = extUri.removeTrailingPathSeparator.bind(extUri),
  addTrailingPathSeparator = extUri.addTrailingPathSeparator.bind(extUri),
  DataUri;
(t => {
  t.META_DATA_LABEL = "label", t.META_DATA_DESCRIPTION = "description", t.META_DATA_SIZE = "size", t.META_DATA_MIME = "mime";
  function e(n) {
    const r = new Map();
    n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, u] = o.split(":");
      a && u && r.set(a, u);
    });
    const s = n.path.substring(0, n.path.indexOf(";"));
    return s && r.set(t.META_DATA_MIME, s), r;
  }
  t.parseMetaData = e;
})(DataUri || (DataUri = {}));
var MicrotaskDelay = Symbol("MicrotaskDelay"),
  runWhenGlobalIdle,
  _runWhenIdle;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? _runWhenIdle = (t, e, n) => {
    setTimeout0(() => {
      if (r) return;
      const i = Date.now() + 15;
      e(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, i - Date.now());
        }
      }));
    });
    let r = !1;
    return {
      dispose() {
        r || (r = !0);
      }
    };
  } : _runWhenIdle = (t, e, n) => {
    const r = t.requestIdleCallback(e, typeof n == "number" ? {
      timeout: n
    } : void 0);
    let i = !1;
    return {
      dispose() {
        i || (i = !0, t.cancelIdleCallback(r));
      }
    };
  }, runWhenGlobalIdle = (t, e) => _runWhenIdle(globalThis, t, e);
})();
var Promises;
(t => {
  async function e(r) {
    let i;
    const s = await Promise.all(r.map(o => o.then(a => a, a => {
      i || (i = a);
    })));
    if (typeof i < "u") throw i;
    return s;
  }
  t.settled = e;
  function n(r) {
    return new Promise(async (i, s) => {
      try {
        await r(i, s);
      } catch (o) {
        s(o);
      }
    });
  }
  t.withAsyncBody = n;
})(Promises || (Promises = {}));
var _AsyncIterableObject = class $ {
  static fromArray(e) {
    return new $(n => {
      n.emitMany(e);
    });
  }
  static fromPromise(e) {
    return new $(async n => {
      n.emitMany(await e);
    });
  }
  static fromPromisesResolveOrder(e) {
    return new $(async n => {
      await Promise.all(e.map(async r => n.emitOne(await r)));
    });
  }
  static merge(e) {
    return new $(async n => {
      await Promise.all(e.map(async r => {
        for await (const i of r) n.emitOne(i);
      }));
    });
  }
  constructor(e, n) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = n, this._onStateChanged = new Emitter(), queueMicrotask(async () => {
      const r = {
        emitOne: i => this.emitOne(i),
        emitMany: i => this.emitMany(i),
        reject: i => this.reject(i)
      };
      try {
        await Promise.resolve(e(r)), this.resolve();
      } catch (i) {
        this.reject(i);
      } finally {
        r.emitOne = void 0, r.emitMany = void 0, r.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let e = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (e < this._results.length) return {
            done: !1,
            value: this._results[e++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Event.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(e, n) {
    return new $(async r => {
      for await (const i of e) r.emitOne(n(i));
    });
  }
  map(e) {
    return $.map(this, e);
  }
  static filter(e, n) {
    return new $(async r => {
      for await (const i of e) n(i) && r.emitOne(i);
    });
  }
  filter(e) {
    return $.filter(this, e);
  }
  static coalesce(e) {
    return $.filter(e, n => !!n);
  }
  coalesce() {
    return $.coalesce(this);
  }
  static async toPromise(e) {
    const n = [];
    for await (const r of e) n.push(r);
    return n;
  }
  toPromise() {
    return $.toPromise(this);
  }
  emitOne(e) {
    this._state === 0 && (this._results.push(e), this._onStateChanged.fire());
  }
  emitMany(e) {
    this._state === 0 && (this._results = this._results.concat(e), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(e) {
    this._state === 0 && (this._state = 2, this._error = e, this._onStateChanged.fire());
  }
};
_AsyncIterableObject.EMPTY = _AsyncIterableObject.fromArray([]);
var PrefixSumComputer = class {
    constructor(t) {
      this.values = t, this.prefixSum = new Uint32Array(t.length), this.prefixSumValidIndex = new Int32Array(1), this.prefixSumValidIndex[0] = -1;
    }
    getCount() {
      return this.values.length;
    }
    insertValues(t, e) {
      t = toUint32(t);
      const n = this.values,
        r = this.prefixSum,
        i = e.length;
      return i === 0 ? !1 : (this.values = new Uint32Array(n.length + i), this.values.set(n.subarray(0, t), 0), this.values.set(n.subarray(t), t + i), this.values.set(e, t), t - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = t - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(r.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    setValue(t, e) {
      return t = toUint32(t), e = toUint32(e), this.values[t] === e ? !1 : (this.values[t] = e, t - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = t - 1), !0);
    }
    removeValues(t, e) {
      t = toUint32(t), e = toUint32(e);
      const n = this.values,
        r = this.prefixSum;
      if (t >= n.length) return !1;
      const i = n.length - t;
      return e >= i && (e = i), e === 0 ? !1 : (this.values = new Uint32Array(n.length - e), this.values.set(n.subarray(0, t), 0), this.values.set(n.subarray(t + e), t), this.prefixSum = new Uint32Array(this.values.length), t - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = t - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(r.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
    }
    getTotalSum() {
      return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
    }
    getPrefixSum(t) {
      return t < 0 ? 0 : (t = toUint32(t), this._getPrefixSum(t));
    }
    _getPrefixSum(t) {
      if (t <= this.prefixSumValidIndex[0]) return this.prefixSum[t];
      let e = this.prefixSumValidIndex[0] + 1;
      e === 0 && (this.prefixSum[0] = this.values[0], e++), t >= this.values.length && (t = this.values.length - 1);
      for (let n = e; n <= t; n++) this.prefixSum[n] = this.prefixSum[n - 1] + this.values[n];
      return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], t), this.prefixSum[t];
    }
    getIndexOf(t) {
      t = Math.floor(t), this.getTotalSum();
      let e = 0,
        n = this.values.length - 1,
        r = 0,
        i = 0,
        s = 0;
      for (; e <= n;) if (r = e + (n - e) / 2 | 0, i = this.prefixSum[r], s = i - this.values[r], t < s) n = r - 1;else if (t >= i) e = r + 1;else break;
      return new PrefixSumIndexOfResult(r, t - s);
    }
  },
  PrefixSumIndexOfResult = class {
    constructor(t, e) {
      this.index = t, this.remainder = e, this._prefixSumIndexOfResultBrand = void 0, this.index = t, this.remainder = e;
    }
  },
  MEMORY_ESTIMATE_LINE_CHECK_INTERVAL = 64,
  MirrorTextModel = class {
    constructor(t, e, n, r) {
      this._uri = t, this._lines = e, this._eol = n, this._versionId = r, this._lineStarts = null, this._cachedTextValue = null;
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
      const t = this._lines.length - 1;
      return t < 0 ? 0 : (this._ensureLineStarts(), this._lineStarts.getPrefixSum(t - 1) + this._lines[t].length);
    }
    getMemoryEstimate(t) {
      let e = 0;
      for (let i = 0; i < this._lines.length; i++) {
        if (i % MEMORY_ESTIMATE_LINE_CHECK_INTERVAL === 0 && t?.shouldContinue?.() === !1) return;
        e += this._lines[i].length;
      }
      const n = e * 2,
        r = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return n + r;
    }
    onEvents(t) {
      t.eol && t.eol !== this._eol && (this._eol = t.eol, this._lineStarts = null);
      const e = t.changes;
      for (const n of e) this._acceptDeleteRange(n.range), this._acceptInsertText(new Position(n.range.startLineNumber, n.range.startColumn), n.text);
      this._versionId = t.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const t = this._eol.length,
          e = this._lines.length,
          n = new Uint32Array(e);
        for (let r = 0; r < e; r++) n[r] = this._lines[r].length + t;
        this._lineStarts = new PrefixSumComputer(n);
      }
    }
    _setLineText(t, e) {
      this._lines[t] = e, this._lineStarts && this._lineStarts.setValue(t, this._lines[t].length + this._eol.length);
    }
    _acceptDeleteRange(t) {
      if (t.startLineNumber === t.endLineNumber) {
        if (t.startColumn === t.endColumn) return;
        this._setLineText(t.startLineNumber - 1, this._lines[t.startLineNumber - 1].substring(0, t.startColumn - 1) + this._lines[t.startLineNumber - 1].substring(t.endColumn - 1));
        return;
      }
      this._setLineText(t.startLineNumber - 1, this._lines[t.startLineNumber - 1].substring(0, t.startColumn - 1) + this._lines[t.endLineNumber - 1].substring(t.endColumn - 1)), this._lines.splice(t.startLineNumber, t.endLineNumber - t.startLineNumber), this._lineStarts && this._lineStarts.removeValues(t.startLineNumber, t.endLineNumber - t.startLineNumber);
    }
    _acceptInsertText(t, e) {
      if (e.length === 0) return;
      const n = splitLines(e);
      if (n.length === 1) {
        this._setLineText(t.lineNumber - 1, this._lines[t.lineNumber - 1].substring(0, t.column - 1) + n[0] + this._lines[t.lineNumber - 1].substring(t.column - 1));
        return;
      }
      n[n.length - 1] += this._lines[t.lineNumber - 1].substring(t.column - 1), this._setLineText(t.lineNumber - 1, this._lines[t.lineNumber - 1].substring(0, t.column - 1) + n[0]);
      const r = new Uint32Array(n.length - 1);
      for (let i = 1; i < n.length; i++) this._lines.splice(t.lineNumber + i - 1, 0, n[i]), r[i - 1] = n[i].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(t.lineNumber, r);
    }
  },
  STOP_SYNC_MODEL_DELTA_TIME_MS = 60 * 1e3,
  WORKER_TEXT_MODEL_SYNC_CHANNEL = "workerTextModelSync",
  WorkerTextModelSyncServer = class {
    constructor() {
      this._models = Object.create(null);
    }
    bindToServer(t) {
      t.setChannel(WORKER_TEXT_MODEL_SYNC_CHANNEL, this);
    }
    getModel(t) {
      return this._models[t];
    }
    getModels() {
      const t = [];
      return Object.keys(this._models).forEach(e => t.push(this._models[e])), t;
    }
    $acceptNewModel(t) {
      this._models[t.url] = new MirrorModel(URI.parse(t.url), t.lines, t.EOL, t.versionId);
    }
    $acceptModelChanged(t, e) {
      if (!this._models[t]) return;
      this._models[t].onEvents(e);
    }
    $acceptRemovedModel(t) {
      this._models[t] && delete this._models[t];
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
    findMatches(t) {
      const e = [];
      for (let n = 0; n < this._lines.length; n++) {
        const r = this._lines[n],
          i = this.offsetAt(new Position(n + 1, 1)),
          s = r.matchAll(t);
        for (const o of s) (o.index || o.index === 0) && (o.index = o.index + i), e.push(o);
      }
      return e;
    }
    getLinesContent() {
      return this._lines.slice(0);
    }
    getLineCount() {
      return this._lines.length;
    }
    getLineContent(t) {
      return this._lines[t - 1];
    }
    getWordAtPosition(t, e) {
      const n = getWordAtText(t.column, ensureValidWordDefinition(e), this._lines[t.lineNumber - 1], 0);
      return n ? new Range(t.lineNumber, n.startColumn, t.lineNumber, n.endColumn) : null;
    }
    getWordUntilPosition(t, e) {
      const n = this.getWordAtPosition(t, e);
      return n ? {
        word: this._lines[t.lineNumber - 1].substring(n.startColumn - 1, t.column - 1),
        startColumn: n.startColumn,
        endColumn: t.column
      } : {
        word: "",
        startColumn: t.column,
        endColumn: t.column
      };
    }
    words(t) {
      const e = this._lines,
        n = this._wordenize.bind(this);
      let r = 0,
        i = "",
        s = 0,
        o = [];
      return {
        *[Symbol.iterator]() {
          for (;;) if (s < o.length) {
            const a = i.substring(o[s].start, o[s].end);
            s += 1, yield a;
          } else if (r < e.length) i = e[r], o = n(i, t), s = 0, r += 1;else break;
        }
      };
    }
    getLineWords(t, e) {
      const n = this._lines[t - 1],
        r = this._wordenize(n, e),
        i = [];
      for (const s of r) i.push({
        word: n.substring(s.start, s.end),
        startColumn: s.start + 1,
        endColumn: s.end + 1
      });
      return i;
    }
    _wordenize(t, e) {
      const n = [];
      let r;
      for (e.lastIndex = 0; (r = e.exec(t)) && r[0].length !== 0;) n.push({
        start: r.index,
        end: r.index + r[0].length
      });
      return n;
    }
    getValueInRange(t) {
      if (t = this._validateRange(t), t.startLineNumber === t.endLineNumber) return this._lines[t.startLineNumber - 1].substring(t.startColumn - 1, t.endColumn - 1);
      const e = this._eol,
        n = t.startLineNumber - 1,
        r = t.endLineNumber - 1,
        i = [];
      i.push(this._lines[n].substring(t.startColumn - 1));
      for (let s = n + 1; s < r; s++) i.push(this._lines[s]);
      return i.push(this._lines[r].substring(0, t.endColumn - 1)), i.join(e);
    }
    offsetAt(t) {
      return t = this._validatePosition(t), this._ensureLineStarts(), this._lineStarts.getPrefixSum(t.lineNumber - 2) + (t.column - 1);
    }
    positionAt(t) {
      t = Math.floor(t), t = Math.max(0, t), this._ensureLineStarts();
      const e = this._lineStarts.getIndexOf(t),
        n = this._lines[e.index].length;
      return {
        lineNumber: 1 + e.index,
        column: 1 + Math.min(e.remainder, n)
      };
    }
    _validateRange(t) {
      const e = this._validatePosition({
          lineNumber: t.startLineNumber,
          column: t.startColumn
        }),
        n = this._validatePosition({
          lineNumber: t.endLineNumber,
          column: t.endColumn
        });
      return e.lineNumber !== t.startLineNumber || e.column !== t.startColumn || n.lineNumber !== t.endLineNumber || n.column !== t.endColumn ? {
        startLineNumber: e.lineNumber,
        startColumn: e.column,
        endLineNumber: n.lineNumber,
        endColumn: n.column
      } : t;
    }
    _validatePosition(t) {
      if (!Position.isIPosition(t)) throw new Error("bad position");
      let {
          lineNumber: e,
          column: n
        } = t,
        r = !1;
      if (e < 1) e = 1, n = 1, r = !0;else if (e > this._lines.length) e = this._lines.length, n = this._lines[e - 1].length + 1, r = !0;else {
        const i = this._lines[e - 1].length + 1;
        n < 1 ? (n = 1, r = !0) : n > i && (n = i, r = !0);
      }
      return r ? {
        lineNumber: e,
        column: n
      } : t;
    }
  },
  _EditorWorker = class gt {
    constructor(e = null) {
      this._foreignModule = e, this._workerTextModelSyncServer = new WorkerTextModelSyncServer();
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
    async $computeUnicodeHighlights(e, n, r) {
      const i = this._getModel(e);
      return i ? UnicodeTextModelHighlighter.computeUnicodeHighlights(i, n, r) : {
        ranges: [],
        hasMore: !1,
        ambiguousCharacterCount: 0,
        invisibleCharacterCount: 0,
        nonBasicAsciiCharacterCount: 0
      };
    }
    async $findSectionHeaders(e, n) {
      const r = this._getModel(e);
      return r ? findSectionHeaders(r, n) : [];
    }
    async $computeDiff(e, n, r, i) {
      const s = this._getModel(e),
        o = this._getModel(n);
      return !s || !o ? null : gt.computeDiff(s, o, r, i);
    }
    async $computeWordDiff(e, n, r) {
      return computeWordDiff(e, n, r);
    }
    async $computeLinesDiff(e, n) {
      const r = ComputeLinesDiffOriginalAndModified.fromBinary(new Uint8Array(e));
      return linesDiffComputers.getDefault().computeDiff(r.original, r.modified, n);
    }
    async $computeLinesDiffAsStrings(e, n, r, i) {
      const s = e.split(r),
        o = n.split(r);
      return linesDiffComputers.getDefault().computeDiff(s, o, i);
    }
    static computeDiff(e, n, r, i) {
      const s = i === "advanced" ? linesDiffComputers.getDefault() : linesDiffComputers.getLegacy(),
        o = e.getLinesContent(),
        a = n.getLinesContent(),
        u = s.computeDiff(o, a, r),
        l = u.changes.length > 0 ? !1 : this._modelsAreIdentical(e, n);
      function f(c) {
        return c.map(m => [m.original.startLineNumber, m.original.endLineNumberExclusive, m.modified.startLineNumber, m.modified.endLineNumberExclusive, m.innerChanges?.map(h => [h.originalRange.startLineNumber, h.originalRange.startColumn, h.originalRange.endLineNumber, h.originalRange.endColumn, h.modifiedRange.startLineNumber, h.modifiedRange.startColumn, h.modifiedRange.endLineNumber, h.modifiedRange.endColumn])]);
      }
      return {
        identical: l,
        quitEarly: u.hitTimeout,
        changes: f(u.changes),
        moves: u.moves.map(c => [c.lineRangeMapping.original.startLineNumber, c.lineRangeMapping.original.endLineNumberExclusive, c.lineRangeMapping.modified.startLineNumber, c.lineRangeMapping.modified.endLineNumberExclusive, f(c.changes)])
      };
    }
    static _modelsAreIdentical(e, n) {
      const r = e.getLineCount(),
        i = n.getLineCount();
      if (r !== i) return !1;
      for (let s = 1; s <= r; s++) {
        const o = e.getLineContent(s),
          a = n.getLineContent(s);
        if (o !== a) return !1;
      }
      return !0;
    }
    async $computeDirtyDiff(e, n, r) {
      const i = this._getModel(e),
        s = this._getModel(n);
      if (!i || !s) return null;
      const o = i.getLinesContent(),
        a = s.getLinesContent();
      return new DiffComputer(o, a, {
        shouldComputeCharChanges: !1,
        shouldPostProcessCharChanges: !1,
        shouldIgnoreTrimWhitespace: r,
        shouldMakePrettyDiff: !0,
        maxComputationTime: 1e3
      }).computeDiff().changes;
    }
    async $computeMoreMinimalEdits(e, n, r) {
      const i = this._getModel(e);
      if (!i) return n;
      const s = [];
      let o;
      n = n.slice(0).sort((u, l) => {
        if (u.range && l.range) return Range.compareRangesUsingStarts(u.range, l.range);
        const f = u.range ? 0 : 1,
          c = l.range ? 0 : 1;
        return f - c;
      });
      let a = 0;
      for (let u = 1; u < n.length; u++) Range.getEndPosition(n[a].range).equals(Range.getStartPosition(n[u].range)) ? (n[a].range = Range.fromPositions(Range.getStartPosition(n[a].range), Range.getEndPosition(n[u].range)), n[a].text += n[u].text) : (a++, n[a] = n[u]);
      n.length = a + 1;
      for (let {
        range: u,
        text: l,
        eol: f
      } of n) {
        if (typeof f == "number" && (o = f), Range.isEmpty(u) && !l) continue;
        const c = i.getValueInRange(u);
        if (l = l.replace(/\r\n|\n|\r/g, i.eol), c === l) continue;
        if (Math.max(l.length, c.length) > gt._diffLimit) {
          s.push({
            range: u,
            text: l
          });
          continue;
        }
        const m = stringDiff(c, l, r),
          h = i.offsetAt(Range.lift(u).getStartPosition());
        for (const g of m) {
          const p = i.positionAt(h + g.originalStart),
            E = i.positionAt(h + g.originalStart + g.originalLength),
            d = {
              text: l.substr(g.modifiedStart, g.modifiedLength),
              range: {
                startLineNumber: p.lineNumber,
                startColumn: p.column,
                endLineNumber: E.lineNumber,
                endColumn: E.column
              }
            };
          i.getValueInRange(d.range) !== d.text && s.push(d);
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
    $computeHumanReadableDiff(e, n, r) {
      const i = this._getModel(e);
      if (!i) return n;
      const s = [];
      let o;
      n = n.slice(0).sort((l, f) => {
        if (l.range && f.range) return Range.compareRangesUsingStarts(l.range, f.range);
        const c = l.range ? 0 : 1,
          m = f.range ? 0 : 1;
        return c - m;
      });
      for (let {
        range: l,
        text: f,
        eol: c
      } of n) {
        let m = function (b, N) {
            return new Position(b.lineNumber + N.lineNumber - 1, N.lineNumber === 1 ? b.column + N.column - 1 : N.column);
          },
          h = function (b, N) {
            const _ = [];
            for (let v = N.startLineNumber; v <= N.endLineNumber; v++) {
              const S = b[v - 1];
              v === N.startLineNumber && v === N.endLineNumber ? _.push(S.substring(N.startColumn - 1, N.endColumn - 1)) : v === N.startLineNumber ? _.push(S.substring(N.startColumn - 1)) : v === N.endLineNumber ? _.push(S.substring(0, N.endColumn - 1)) : _.push(S);
            }
            return _;
          };
        var a = m,
          u = h;
        if (typeof c == "number" && (o = c), Range.isEmpty(l) && !f) continue;
        const g = i.getValueInRange(l);
        if (f = f.replace(/\r\n|\n|\r/g, i.eol), g === f) continue;
        if (Math.max(f.length, g.length) > gt._diffLimit) {
          s.push({
            range: l,
            text: f
          });
          continue;
        }
        const p = g.split(/\r\n|\n|\r/),
          E = f.split(/\r\n|\n|\r/),
          d = linesDiffComputers.getDefault().computeDiff(p, E, r),
          w = Range.lift(l).getStartPosition();
        for (const b of d.changes) if (b.innerChanges) for (const N of b.innerChanges) s.push({
          range: Range.fromPositions(m(w, N.originalRange.getStartPosition()), m(w, N.originalRange.getEndPosition())),
          text: h(E, N.modifiedRange).join(i.eol)
        });else throw new BugIndicatingError("The experimental diff algorithm always produces inner changes");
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
      return n ? computeLinks(n) : null;
    }
    async $computeDefaultDocumentColors(e) {
      const n = this._getModel(e);
      return n ? computeDefaultDocumentColors(n) : null;
    }
    async $textualSuggest(e, n, r, i) {
      const s = new StopWatch(),
        o = new RegExp(r, i),
        a = new Set();
      e: for (const u of e) {
        const l = this._getModel(u);
        if (l) {
          for (const f of l.words(o)) if (!(f === n || !isNaN(Number(f))) && (a.add(f), a.size > gt._suggestionsLimit)) break e;
        }
      }
      return {
        words: Array.from(a),
        duration: s.elapsed()
      };
    }
    async $computeWordRanges(e, n, r, i) {
      const s = this._getModel(e);
      if (!s) return Object.create(null);
      const o = new RegExp(r, i),
        a = Object.create(null);
      for (let u = n.startLineNumber; u < n.endLineNumber; u++) {
        const l = s.getLineWords(u, o);
        for (const f of l) {
          if (!isNaN(Number(f.word))) continue;
          let c = a[f.word];
          c || (c = [], a[f.word] = c), c.push({
            startLineNumber: u,
            startColumn: f.startColumn,
            endLineNumber: u,
            endColumn: f.endColumn
          });
        }
      }
      return a;
    }
    async $navigateValueSet(e, n, r, i, s) {
      const o = this._getModel(e);
      if (!o) return null;
      const a = new RegExp(i, s);
      n.startColumn === n.endColumn && (n = {
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumber,
        endColumn: n.endColumn + 1
      });
      const u = o.getValueInRange(n),
        l = o.getWordAtPosition({
          lineNumber: n.startLineNumber,
          column: n.startColumn
        }, a);
      if (!l) return null;
      const f = o.getValueInRange(l);
      return BasicInplaceReplace.INSTANCE.navigateValueSet(n, u, l, f, r);
    }
    $fmr(e, n) {
      if (!this._foreignModule || typeof this._foreignModule[e] != "function") return Promise.reject(new Error("Missing requestHandler or method: " + e));
      try {
        return Promise.resolve(this._foreignModule[e].apply(this._foreignModule, n));
      } catch (r) {
        return Promise.reject(r);
      }
    }
  };
_EditorWorker._diffLimit = 1e5, _EditorWorker._suggestionsLimit = 1e4;
var EditorWorker = _EditorWorker;
bootstrapWebWorker(() => new EditorWorker(null));