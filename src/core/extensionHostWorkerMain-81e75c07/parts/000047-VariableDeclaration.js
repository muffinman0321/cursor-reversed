var CharacterClassifier = class cs {
    constructor(a) {
      const n = toUint8(a);
      this._defaultValue = n, this._asciiMap = cs._createAsciiMap(n), this._map = new Map();
    }
    static _createAsciiMap(a) {
      const n = new Uint8Array(256);
      return n.fill(a), n;
    }
    set(a, n) {
      const t = toUint8(n);
      a >= 0 && a < 256 ? this._asciiMap[a] = t : this._map.set(a, t);
    }
    get(a) {
      return a >= 0 && a < 256 ? this._asciiMap[a] : this._map.get(a) || this._defaultValue;
    }
    clear() {
      this._asciiMap.fill(this._defaultValue), this._map.clear();
    }
  },
  WordCharacterClassifier = class extends CharacterClassifier {
    constructor(e, a) {
      super(0), this._segmenter = null, this._cachedLine = null, this._cachedSegments = [], this.intlSegmenterLocales = a, this.intlSegmenterLocales.length > 0 ? this._segmenter = safeIntl.Segmenter(this.intlSegmenterLocales, {
        granularity: "word"
      }) : this._segmenter = null;
      for (let n = 0, t = e.length; n < t; n++) this.set(e.charCodeAt(n), 2);
      this.set(CharCode.Space, 1), this.set(CharCode.Tab, 1);
    }
    findPrevIntlWordBeforeOrAtOffset(e, a) {
      let n = null;
      for (const t of this._getIntlSegmenterWordsOnLine(e)) {
        if (t.index > a) break;
        n = t;
      }
      return n;
    }
    findNextIntlWordAtOrAfterOffset(e, a) {
      for (const n of this._getIntlSegmenterWordsOnLine(e)) if (!(n.index < a)) return n;
      return null;
    }
    _getIntlSegmenterWordsOnLine(e) {
      return this._segmenter ? this._cachedLine === e ? this._cachedSegments : (this._cachedLine = e, this._cachedSegments = this._filterWordSegments(this._segmenter.segment(e)), this._cachedSegments) : [];
    }
    _filterWordSegments(e) {
      const a = [];
      for (const n of e) this._isWordLike(n) && a.push(n);
      return a;
    }
    _isWordLike(e) {
      return !!e.isWordLike;
    }
  },
  wordClassifierCache = new LRUCache(10);
function getMapForWordSeparators(e, a) {
  const n = `${e}/${a.join(",")}`;
  let t = wordClassifierCache.get(n);
  return t || (t = new WordCharacterClassifier(e, a), wordClassifierCache.set(n, t)), t;
}
var OverviewRulerLane = (e => (e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full", e))(OverviewRulerLane || {}),
  FindMatch = class {
    constructor(e, a) {
      this._findMatchBrand = void 0, this.range = e, this.matches = a;
    }
  },
  SearchData = class {
    constructor(e, a, n) {
      this.regex = e, this.wordSeparators = a, this.simpleSearch = n;
    }
  },
  ApplyEditsResult = class {
    constructor(e, a, n) {
      this.reverseEdits = e, this.changes = a, this.trimAutoWhitespaceLineNumbers = n;
    }
  },
  SearchParams = class {
    constructor(e, a, n, t) {
      this.searchString = e, this.isRegex = a, this.matchCase = n, this.wordSeparators = t;
    }
    parseSearchRequest() {
      if (this.searchString === "") return null;
      let e;
      this.isRegex ? e = isMultilineRegexSource(this.searchString) : e = this.searchString.indexOf(`
`) >= 0;
      let a = null;
      try {
        a = createRegExp(this.searchString, this.isRegex, {
          matchCase: this.matchCase,
          wholeWord: !1,
          multiline: e,
          global: !0,
          unicode: !0
        });
      } catch {
        return null;
      }
      if (!a) return null;
      let n = !this.isRegex && !e;
      return n && this.searchString.toLowerCase() !== this.searchString.toUpperCase() && (n = this.matchCase), new SearchData(a, this.wordSeparators ? getMapForWordSeparators(this.wordSeparators, []) : null, n ? this.searchString : null);
    }
  };
function isMultilineRegexSource(e) {
  if (!e || e.length === 0) return !1;
  for (let a = 0, n = e.length; a < n; a++) {
    const t = e.charCodeAt(a);
    if (t === CharCode.LineFeed) return !0;
    if (t === CharCode.Backslash) {
      if (a++, a >= n) break;
      const s = e.charCodeAt(a);
      if (s === CharCode.n || s === CharCode.r || s === CharCode.W) return !0;
    }
    if (t === CharCode.OpenSquareBracket && a + 5 < n && e.charCodeAt(a + 1) === CharCode.Backslash) {
      const s = e.charCodeAt(a + 2);
      if ((s === CharCode.s || s === CharCode.S || s === CharCode.d || s === CharCode.D) && e.charCodeAt(a + 3) === CharCode.Backslash) {
        const r = e.charCodeAt(a + 4);
        if ((s === CharCode.s && r === CharCode.S || s === CharCode.S && r === CharCode.s || s === CharCode.d && r === CharCode.D || s === CharCode.D && r === CharCode.d) && e.charCodeAt(a + 5) === CharCode.CloseSquareBracket) return !0;
      }
    }
  }
  return !1;
}
function createFindMatch(e, a, n) {
  if (!n) return new FindMatch(e, null);
  const t = [];
  for (let s = 0, r = a.length; s < r; s++) t[s] = a[s];
  return new FindMatch(e, t);
}
function leftIsWordBounday(e, a, n, t, s) {
  if (t === 0) return !0;
  const r = a.charCodeAt(t - 1);
  if (e.get(r) !== 0 || r === CharCode.CarriageReturn || r === CharCode.LineFeed) return !0;
  if (s > 0) {
    const o = a.charCodeAt(t);
    if (e.get(o) !== 0) return !0;
  }
  return !1;
}
function rightIsWordBounday(e, a, n, t, s) {
  if (t + s === n) return !0;
  const r = a.charCodeAt(t + s);
  if (e.get(r) !== 0 || r === CharCode.CarriageReturn || r === CharCode.LineFeed) return !0;
  if (s > 0) {
    const o = a.charCodeAt(t + s - 1);
    if (e.get(o) !== 0) return !0;
  }
  return !1;
}
function isValidMatch(e, a, n, t, s) {
  return leftIsWordBounday(e, a, n, t, s) && rightIsWordBounday(e, a, n, t, s);
}
var Searcher = class {
    constructor(e, a) {
      this._wordSeparators = e, this._searchRegex = a, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
    }
    reset(e) {
      this._searchRegex.lastIndex = e, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
    }
    next(e) {
      const a = e.length;
      let n;
      do {
        if (this._prevMatchStartIndex + this._prevMatchLength === a || (n = this._searchRegex.exec(e), !n)) return null;
        const t = n.index,
          s = n[0].length;
        if (t === this._prevMatchStartIndex && s === this._prevMatchLength) {
          if (s === 0) {
            getNextCodePoint(e, a, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
            continue;
          }
          return null;
        }
        if (this._prevMatchStartIndex = t, this._prevMatchLength = s, !this._wordSeparators || isValidMatch(this._wordSeparators, e, a, t, s)) return n;
      } while (n);
      return null;
    }
  },
  IUriIdentityService = createDecorator("IUriIdentityService");
function isVirtualResource(e) {
  return e.scheme !== Schemas.file && e.scheme !== Schemas.vscodeRemote;
}
function getVirtualWorkspaceLocation(e) {
  if (e.folders.length) return e.folders.every(a => isVirtualResource(a.uri)) ? e.folders[0].uri : void 0;
  if (e.configuration && isVirtualResource(e.configuration)) return e.configuration;
}
function getVirtualWorkspaceScheme(e) {
  return getVirtualWorkspaceLocation(e)?.scheme;
}
var IEnvironmentService = createDecorator("environmentService"),
  INativeEnvironmentService = IEnvironmentService,
  IWorkbenchEnvironmentService = IEnvironmentService;
function createDecorator2(e) {
  return (a, n, t) => {
    let s = null,
      r = null;
    if (typeof t.value == "function" ? (s = "value", r = t.value) : typeof t.get == "function" && (s = "get", r = t.get), !r || typeof n == "symbol") throw new Error("not supported");
    t[s] = e(r, n);
  };
}
function memoize(e, a, n) {
  let t = null,
    s = null;
  if (typeof n.value == "function" ? (t = "value", s = n.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof n.get == "function" && (t = "get", s = n.get), !s) throw new Error("not supported");
  const r = `$memoize$${a}`;
  n[t] = function (...o) {
    return this.hasOwnProperty(r) || Object.defineProperty(this, r, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, o)
    }), this[r];
  };
}
function debounce2(e, a, n) {
  return createDecorator2((t, s) => {
    const r = `$debounce$${s}`,
      o = `$debounce$result$${s}`;
    return function (...i) {
      this[o] || (this[o] = n ? n() : void 0), clearTimeout(this[r]), a && (this[o] = a(this[o], ...i), i = [this[o]]), this[r] = setTimeout(() => {
        t.apply(this, i), this[o] = n ? n() : void 0;
      }, e);
    };
  });
}
function throttle(e, a, n) {
  return createDecorator2((t, s) => {
    const r = `$throttle$timer$${s}`,
      o = `$throttle$result$${s}`,
      i = `$throttle$lastRun$${s}`,
      l = `$throttle$pending$${s}`;
    return function (...m) {
      if (this[o] || (this[o] = n ? n() : void 0), (this[i] === null || this[i] === void 0) && (this[i] = -Number.MAX_VALUE), a && (this[o] = a(this[o], ...m)), this[l]) return;
      const d = this[i] + e;
      d <= Date.now() ? (this[i] = Date.now(), t.apply(this, [this[o]]), this[o] = n ? n() : void 0) : (this[l] = !0, this[r] = setTimeout(() => {
        this[l] = !1, this[i] = Date.now(), t.apply(this, [this[o]]), this[o] = n ? n() : void 0;
      }, d - Date.now()));
    };
  });
}
var IPC_SLOW_DESERIALIZE_THRESHOLD_MS = 50,
  _slowIPCDeserializeEnabled = !1,
  _slowIPCDeserializeHandler;
function requestTypeToStr(e) {
  switch (e) {
    case 100:
      return "req";
    case 101:
      return "cancel";
    case 102:
      return "subscribe";
    case 103:
      return "unsubscribe";
  }
}
function responseTypeToStr(e) {
  switch (e) {
    case 200:
      return "init";
    case 201:
      return "reply:";
    case 202:
    case 203:
      return "replyErr:";
    case 204:
      return "event:";
  }
}
function readIntVQL(e) {
  let a = 0;
  for (let n = 0;; n += 7) {
    const t = e.readUInt8();
    if (a |= (t & 127) << n, !(t & 128)) return a;
  }
}
function writeInt32VQL(e, a) {
  if (a === 0) {
    e.writeUInt8(0);
    return;
  }
  do {
    let n = a & 127;
    a = a >>> 7, a > 0 && (n |= 128), e.writeUInt8(n);
  } while (a !== 0);
}
var BufferReader = class {
    constructor(e) {
      this.buffer = e, this.pos = 0;
    }
    read(e) {
      const a = this.buffer.slice(this.pos, this.pos + e);
      return this.pos += a.byteLength, a;
    }
    readUInt8() {
      return this.buffer.readUInt8(this.pos++);
    }
  },
  INITIAL_WRITE_SCRATCH_CAPACITY = 4 * 1024,
  MAX_RECYCLED_WRITE_SCRATCH_CAPACITY = 512 * 1024,
  WRITE_REFERENCE_THRESHOLD = 64 * 1024,
  recycledWriteScratch,
  disposedWriteScratch = VSBuffer.alloc(0),
  BufferWriter = class {
    constructor() {
      this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0, recycledWriteScratch ? (this.data = recycledWriteScratch, recycledWriteScratch = void 0) : this.data = VSBuffer.alloc(INITIAL_WRITE_SCRATCH_CAPACITY);
    }
    get buffer() {
      if (!this.fragments) {
        const e = VSBuffer.alloc(this.length);
        return e.set(this.data.slice(0, this.length), 0), e;
      }
      return this.flushSegment(), VSBuffer.concat(this.fragments, this.totalLength);
    }
    ensureCapacity(e) {
      const a = this.length + e;
      if (a <= this.data.byteLength) return;
      let n = Math.max(this.data.byteLength * 2, INITIAL_WRITE_SCRATCH_CAPACITY);
      for (; n < a;) n *= 2;
      const t = VSBuffer.alloc(n);
      this.length > 0 && t.set(this.data.slice(0, this.length), 0), this.data = t;
    }
    flushSegment() {
      this.length > this.segmentStart && (this.fragments.push(this.data.slice(this.segmentStart, this.length)), this.segmentStart = this.length);
    }
    write(e) {
      this.ensureCapacity(e.byteLength), this.data.set(e, this.length), this.length += e.byteLength, this.totalLength += e.byteLength;
    }
    writeUInt8(e) {
      this.ensureCapacity(1), this.data.buffer[this.length++] = e, this.totalLength++;
    }
    writeReference(e) {
      if (e.byteLength < WRITE_REFERENCE_THRESHOLD) {
        this.write(e);
        return;
      }
      this.fragments || (this.fragments = []), this.flushSegment(), this.fragments.push(e), this.totalLength += e.byteLength;
    }
    dispose() {
      !recycledWriteScratch && this.data.byteLength <= MAX_RECYCLED_WRITE_SCRATCH_CAPACITY && this.data !== disposedWriteScratch && (recycledWriteScratch = this.data), this.data = disposedWriteScratch, this.length = 0, this.segmentStart = 0, this.totalLength = 0, this.fragments = void 0;
    }
  },
  hasBuffer2 = typeof Buffer < "u",
  LARGE_STRING_LENGTH = 64 * 1024,
  JSON_OBJECT_ARRAY_COLLAPSE_MIN_LENGTH = 8;
function isPlainJsonObject(e) {
  return !(e === null || typeof e != "object" || Array.isArray(e) || e instanceof VSBuffer || e instanceof Uint8Array || hasBuffer2 && Buffer.isBuffer(e));
}
function canCollapseArrayToJson(e) {
  if (e.length < JSON_OBJECT_ARRAY_COLLAPSE_MIN_LENGTH) return !1;
  for (let a = 0; a < e.length; a++) if (!isPlainJsonObject(e[a])) return !1;
  return !0;
}
function writeStringData(e, a) {
  if (a.length >= LARGE_STRING_LENGTH) {
    const n = VSBuffer.fromString(a);
    writeInt32VQL(e, n.byteLength), e.writeReference(n);
    return;
  }
  VSBuffer.withPooledString(a, n => {
    writeInt32VQL(e, n.byteLength), e.write(n);
  });
}
function serialize(e, a) {
  if (typeof a > "u") e.writeUInt8(0);else if (typeof a == "string") e.writeUInt8(1), writeStringData(e, a);else if (hasBuffer2 && Buffer.isBuffer(a)) e.writeUInt8(2), writeInt32VQL(e, a.byteLength), e.writeReference(VSBuffer.wrap(a));else if (a instanceof VSBuffer) e.writeUInt8(3), writeInt32VQL(e, a.byteLength), e.writeReference(a);else if (Array.isArray(a)) {
    if (canCollapseArrayToJson(a)) {
      const n = JSON.stringify(a);
      e.writeUInt8(5), writeStringData(e, n);
      return;
    }
    e.writeUInt8(4), writeInt32VQL(e, a.length);
    for (const n of a) serialize(e, n);
  } else if (typeof a == "number" && (a | 0) === a) e.writeUInt8(6), writeInt32VQL(e, a);else if (a instanceof Uint8Array) e.writeUInt8(7), writeInt32VQL(e, a.length), e.writeReference(VSBuffer.wrap(a));else {
    const n = JSON.stringify(a);
    e.writeUInt8(5), writeStringData(e, n);
  }
}
function deserialize(e) {
  switch (e.readUInt8()) {
    case 0:
      return;
    case 1:
      return e.read(readIntVQL(e)).toString();
    case 2:
      return e.read(readIntVQL(e)).buffer;
    case 3:
      return e.read(readIntVQL(e));
    case 7:
      return e.read(readIntVQL(e)).buffer;
    case 4:
      {
        const n = readIntVQL(e),
          t = [];
        for (let s = 0; s < n; s++) t.push(deserialize(e));
        return t;
      }
    case 5:
      return JSON.parse(e.read(readIntVQL(e)).toString());
    case 6:
      return readIntVQL(e);
  }
}
var ChannelClient = class {
  constructor(e, a = null) {
    this.protocol = e, this.isDisposed = !1, this.state = 0, this.activeRequests = new DisposableStore(), this.handlers = new Map(), this.lastRequestId = 0, this.protocolListener = new MutableDisposable(), this._pendingRPCDetails = new Map(), this._onDidInitialize = new Emitter(), this.onDidInitialize = this._onDidInitialize.event, this.initializeListener = new DisposableStore(), this.protocolListener.value = this.protocol.onMessage(n => this.onBuffer(n)), this.logger = a;
  }
  getChannel(e) {
    const a = this;
    return {
      call(n, t, s) {
        return a.isDisposed ? Promise.reject(new CancellationError()) : a.requestPromise(e, n, t, s);
      },
      listen(n, t) {
        return a.isDisposed ? Event2.None : a.requestEvent(e, n, t);
      }
    };
  }
  requestPromise(e, a, n, t = CancellationToken.None) {
    const s = this.lastRequestId++,
      o = {
        id: s,
        type: 100,
        channelName: e,
        name: a,
        arg: n
      };
    if (t.isCancellationRequested) return Promise.reject(new CancellationError());
    let i, l;
    return new Promise((d, c) => {
      if (t.isCancellationRequested) return c(new CancellationError());
      const u = () => {
        const v = g => {
          switch (g.type) {
            case 201:
              this.handlers.delete(s), this._pendingRPCDetails.delete(s), d(g.data);
              break;
            case 202:
              {
                this.handlers.delete(s), this._pendingRPCDetails.delete(s);
                const h = new Error(g.data.message);
                h.stack = Array.isArray(g.data.stack) ? g.data.stack.join(`
`) : g.data.stack, h.name = g.data.name, c(h);
                break;
              }
            case 203:
              this.handlers.delete(s), this._pendingRPCDetails.delete(s), c(g.data);
              break;
          }
        };
        this.handlers.set(s, v), this._pendingRPCDetails.set(s, {
          channelName: e,
          command: a
        });
        try {
          this.sendRequest(o);
        } catch (g) {
          this.handlers.delete(s), this._pendingRPCDetails.delete(s), c(g);
        }
      };
      let _ = null;
      this.state === 1 ? u() : (_ = createCancelablePromise(v => this.whenInitialized()), _.then(() => {
        _ = null, u();
      }, () => {}));
      const T = () => {
        _ ? (_.cancel(), _ = null) : this.sendRequest({
          id: s,
          type: 101
        }), c(new CancellationError());
      };
      i = t.onCancellationRequested(T), l = {
        dispose: createSingleCallFunction(() => {
          T(), i.dispose();
        })
      }, this.activeRequests.add(l);
    }).finally(() => {
      i?.dispose(), this.activeRequests.deleteAndLeak(l), markAsSingleton(l);
    });
  }
  requestEvent(e, a, n) {
    const t = this.lastRequestId++,
      r = {
        id: t,
        type: 102,
        channelName: e,
        name: a,
        arg: n
      };
    let o = null;
    const i = new Emitter({
      onWillAddFirstListener: () => {
        if (this.isDisposed) return;
        const l = d => i.fire(d.data);
        this.handlers.set(t, l);
        const m = () => {
          this.activeRequests.add(i), this._pendingRPCDetails.set(t, {
            channelName: e,
            command: a
          }), this.sendRequest(r);
        };
        this.state === 1 ? m() : (o = createCancelablePromise(d => this.whenInitialized()), o.then(() => {
          o = null, m();
        }, () => {}));
      },
      onDidRemoveLastListener: () => {
        const l = this.handlers.delete(t);
        o ? (o.cancel(), o = null) : l && (this.activeRequests.deleteAndLeak(i), markAsSingleton(i), this._pendingRPCDetails.delete(t), this.sendRequest({
          id: t,
          type: 103
        }));
      }
    });
    return i.event;
  }
  sendRequest(e) {
    switch (e.type) {
      case 100:
      case 102:
        {
          const a = this.send([e.type, e.id, e.channelName, e.name], e.arg);
          this.logger?.logOutgoing(a, e.id, 0, `${requestTypeToStr(e.type)}: ${e.channelName}.${e.name}`, e.arg);
          return;
        }
      case 101:
      case 103:
        {
          const a = this.send([e.type, e.id]);
          this.logger?.logOutgoing(a, e.id, 0, requestTypeToStr(e.type));
          return;
        }
    }
  }
  send(e, a = void 0) {
    const n = new BufferWriter();
    try {
      return serialize(n, e), serialize(n, a), this.sendBuffer(n.buffer);
    } finally {
      n.dispose();
    }
  }
  sendBuffer(e) {
    try {
      return this.protocol.send(e), e.byteLength;
    } catch {
      return 0;
    }
  }
  onBuffer(e) {
    const a = new BufferReader(e),
      n = _slowIPCDeserializeEnabled,
      t = n ? performance.now() : 0,
      s = deserialize(a),
      r = s[0];
    if (r !== 200 && r !== 201 && r !== 202 && r !== 203 && r !== 204) return;
    const o = deserialize(a);
    if (n) {
      const i = performance.now() - t;
      if (i > IPC_SLOW_DESERIALIZE_THRESHOLD_MS) {
        const l = s[1] ?? 0,
          m = this._pendingRPCDetails.get(l);
        _slowIPCDeserializeHandler?.({
          durationMs: i,
          byteLength: e.byteLength,
          requestId: l,
          channelName: m?.channelName,
          command: m?.command,
          messageType: responseTypeToStr(r)
        });
      }
    }
    switch (r) {
      case 200:
        return this.logger?.logIncoming(e.byteLength, 0, 0, responseTypeToStr(r)), this.onResponse({
          type: s[0]
        });
      case 201:
      case 202:
      case 204:
      case 203:
        return this.logger?.logIncoming(e.byteLength, s[1], 0, responseTypeToStr(r), o), this.onResponse({
          type: s[0],
          id: s[1],
          data: o
        });
    }
  }
  onResponse(e) {
    if (e.type === 200) {
      this.state = 1, this._onDidInitialize.fire();
      return;
    }
    this.handlers.get(e.id)?.(e);
  }
  get onDidInitializePromise() {
    return Event2.toPromise(this.onDidInitialize, this.initializeListener);
  }
  whenInitialized() {
    return this.state === 1 ? Promise.resolve() : this.onDidInitializePromise;
  }
  dispose() {
    this.isDisposed = !0, this.protocolListener.dispose(), this.activeRequests.dispose(), this._pendingRPCDetails.clear(), this.handlers.clear(), this.initializeListener.dispose(), this._onDidInitialize.dispose();
  }
};
__decorate([memoize], ChannelClient.prototype, "onDidInitializePromise", null);
var ProxyChannel;
(e => {
  const a = () => {};
  function n(o, i, l) {
    const m = o,
      d = l && l.disableMarshalling,
      c = _ => {
        const T = m[_];
        return l?.disableEventBuffering ? T : Event2.buffer(T, !0, void 0, i);
      },
      u = new Map();
    for (const _ in m) s(_) && u.set(_, c(_));
    return new class {
      listen(_, T, v) {
        const g = u.get(T);
        if (g) return g;
        const h = m[T];
        if (typeof h == "function") {
          if (r(T)) return h.call(m, v);
          if (s(T)) return u.set(T, c(T)), u.get(T);
        }
        throw new ErrorNoTelemetry(`Event not found: ${T}`);
      }
      call(_, T, v) {
        const g = m[T];
        if (typeof g == "function") {
          if (!d && Array.isArray(v)) for (let S = 0; S < v.length; S++) v[S] = revive(v[S]);
          let h = g.apply(m, v);
          return h instanceof Promise || (h = Promise.resolve(h)), h;
        }
        throw new ErrorNoTelemetry(`Method not found: ${T}`);
      }
    }();
  }
  e.fromService = n;
  function t(o, i) {
    const l = i && i.disableMarshalling;
    return new Proxy({}, {
      get(m, d) {
        if (typeof d != "symbol") {
          if (typeof d == "string") return i?.properties?.has(d) ? i.properties.get(d) : d === "dispose" ? a : r(d) ? function (c) {
            return o.listen(d, c);
          } : s(d) ? o.listen(d) : async function (...c) {
            let u;
            i && !isUndefinedOrNull(i.context) ? u = [i.context, ...c] : u = c;
            const _ = await o.call(d, u);
            return l ? _ : revive(_);
          };
          throw new ErrorNoTelemetry(`Property not found: ${String(d)}`);
        }
      }
    });
  }
  e.toService = t;
  function s(o) {
    return o[0] === "o" && o[1] === "n" && isUpperAsciiLetter(o.charCodeAt(2));
  }
  function r(o) {
    return /^onDynamic/.test(o) && isUpperAsciiLetter(o.charCodeAt(9));
  }
})(ProxyChannel || (ProxyChannel = {}));
var SocketDiagnostics;
(e => {
  e.enableDiagnostics = !1, e.records = [];
  const a = new WeakMap();
  let n = 0;
  function t(r, o) {
    if (!a.has(r)) {
      const i = String(++n);
      a.set(r, i);
    }
    return a.get(r);
  }
  function s(r, o, i, l) {
    if (!e.enableDiagnostics) return;
    const m = t(r, o);
    if (l instanceof VSBuffer || l instanceof Uint8Array || l instanceof ArrayBuffer || ArrayBuffer.isView(l)) {
      const d = VSBuffer.alloc(l.byteLength);
      d.set(l), e.records.push({
        timestamp: Date.now(),
        id: m,
        label: o,
        type: i,
        buff: d
      });
    } else e.records.push({
      timestamp: Date.now(),
      id: m,
      label: o,
      type: i,
      data: l
    });
  }
  e.traceSocketEvent = s;
})(SocketDiagnostics || (SocketDiagnostics = {}));
var emptyBuffer = null;
function getEmptyBuffer() {
  return emptyBuffer || (emptyBuffer = VSBuffer.alloc(0)), emptyBuffer;
}
var ChunkStream = class {
  get byteLength() {
    return this._totalLength;
  }
  constructor() {
    this._chunks = [], this._totalLength = 0;
  }
  acceptChunk(e) {
    this._chunks.push(e), this._totalLength += e.byteLength;
  }
  read(e) {
    return this._read(e, !0);
  }
  peek(e) {
    return this._read(e, !1);
  }
  _read(e, a) {
    if (e === 0) return getEmptyBuffer();
    if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
    if (this._chunks[0].byteLength === e) {
      const r = this._chunks[0];
      return a && (this._chunks.shift(), this._totalLength -= e), r;
    }
    if (this._chunks[0].byteLength > e) {
      const r = this._chunks[0].slice(0, e);
      return a && (this._chunks[0] = this._chunks[0].slice(e), this._totalLength -= e), r;
    }
    const n = VSBuffer.alloc(e);
    let t = 0,
      s = 0;
    for (; e > 0;) {
      const r = this._chunks[s];
      if (r.byteLength > e) {
        const o = r.slice(0, e);
        n.set(o, t), t += e, a && (this._chunks[s] = r.slice(e), this._totalLength -= e), e -= e;
      } else n.set(r, t), t += r.byteLength, a ? (this._chunks.shift(), this._totalLength -= r.byteLength) : s++, e -= r.byteLength;
    }
    return n;
  }
};
function protocolMessageTypeToString(e) {
  switch (e) {
    case 0:
      return "None";
    case 1:
      return "Regular";
    case 2:
      return "Control";
    case 3:
      return "Ack";
    case 5:
      return "Disconnect";
    case 6:
      return "ReplayRequest";
    case 7:
      return "PauseWriting";
    case 8:
      return "ResumeWriting";
    case 9:
      return "KeepAlive";
  }
}
var ProtocolMessage = class {
    constructor(e, a, n, t) {
      this.type = e, this.id = a, this.ack = n, this.data = t, this.writtenTime = 0;
    }
    get size() {
      return this.data.byteLength;
    }
  },
  ProtocolReader = class extends Disposable {
    constructor(e) {
      super(), this._onMessage = this._register(new Emitter()), this.onMessage = this._onMessage.event, this._state = {
        readHead: !0,
        readLen: 13,
        messageType: 0,
        id: 0,
        ack: 0
      }, this._socket = e, this._isDisposed = !1, this._incomingData = new ChunkStream(), this._register(this._socket.onData(a => this.acceptChunk(a))), this.lastReadTime = Date.now();
    }
    acceptChunk(e) {
      if (!(!e || e.byteLength === 0)) for (this.lastReadTime = Date.now(), this._incomingData.acceptChunk(e); this._incomingData.byteLength >= this._state.readLen;) {
        const a = this._incomingData.read(this._state.readLen);
        if (this._state.readHead) this._state.readHead = !1, this._state.readLen = a.readUInt32BE(9), this._state.messageType = a.readUInt8(0), this._state.id = a.readUInt32BE(1), this._state.ack = a.readUInt32BE(5), this._socket.traceSocketEvent("protocolHeaderRead", {
          messageType: protocolMessageTypeToString(this._state.messageType),
          id: this._state.id,
          ack: this._state.ack,
          messageSize: this._state.readLen
        });else {
          const n = this._state.messageType,
            t = this._state.id,
            s = this._state.ack;
          if (this._state.readHead = !0, this._state.readLen = 13, this._state.messageType = 0, this._state.id = 0, this._state.ack = 0, this._socket.traceSocketEvent("protocolMessageRead", a), this._onMessage.fire(new ProtocolMessage(n, t, s, a)), this._isDisposed) break;
        }
      }
    }
    readEntireBuffer() {
      return this._incomingData.read(this._incomingData.byteLength);
    }
    dispose() {
      this._isDisposed = !0, super.dispose();
    }
  },
  ProtocolWriter = class {
    constructor(e) {
      this._writeNowTimeout = null, this._isDisposed = !1, this._isPaused = !1, this._socket = e, this._data = [], this._totalLength = 0, this.lastWriteTime = 0;
    }
    dispose() {
      try {
        this.flush();
      } catch {}
      this._isDisposed = !0;
    }
    drain() {
      return this.flush(), this._socket.drain();
    }
    flush() {
      this._writeNow();
    }
    pause() {
      this._isPaused = !0;
    }
    resume() {
      this._isPaused = !1, this._scheduleWriting();
    }
    write(e) {
      if (this._isDisposed) return;
      e.writtenTime = Date.now(), this.lastWriteTime = Date.now();
      const a = VSBuffer.alloc(13);
      a.writeUInt8(e.type, 0), a.writeUInt32BE(e.id, 1), a.writeUInt32BE(e.ack, 5), a.writeUInt32BE(e.data.byteLength, 9), this._socket.traceSocketEvent("protocolHeaderWrite", {
        messageType: protocolMessageTypeToString(e.type),
        id: e.id,
        ack: e.ack,
        messageSize: e.data.byteLength
      }), this._socket.traceSocketEvent("protocolMessageWrite", e.data), this._writeSoon(a, e.data);
    }
    _bufferAdd(e, a) {
      const n = this._totalLength === 0;
      return this._data.push(e, a), this._totalLength += e.byteLength + a.byteLength, n;
    }
    _bufferTake() {
      const e = VSBuffer.concat(this._data, this._totalLength);
      return this._data.length = 0, this._totalLength = 0, e;
    }
    _writeSoon(e, a) {
      this._bufferAdd(e, a) && this._scheduleWriting();
    }
    _scheduleWriting() {
      this._writeNowTimeout || (this._writeNowTimeout = setTimeout(() => {
        this._writeNowTimeout = null, this._writeNow();
      }));
    }
    _writeNow() {
      if (this._totalLength === 0 || this._isPaused) return;
      const e = this._bufferTake();
      this._socket.traceSocketEvent("protocolWrite", {
        byteLength: e.byteLength
      }), this._socket.write(e);
    }
  },
  BufferedEmitter = class {
    constructor() {
      this._hasListeners = !1, this._isDeliveringMessages = !1, this._bufferedMessages = [], this._emitter = new Emitter({
        onWillAddFirstListener: () => {
          this._hasListeners = !0, queueMicrotask(() => this._deliverMessages());
        },
        onDidRemoveLastListener: () => {
          this._hasListeners = !1;
        }
      }), this.event = this._emitter.event;
    }
    _deliverMessages() {
      if (!this._isDeliveringMessages) {
        for (this._isDeliveringMessages = !0; this._hasListeners && this._bufferedMessages.length > 0;) this._emitter.fire(this._bufferedMessages.shift());
        this._isDeliveringMessages = !1;
      }
    }
    fire(e) {
      this._hasListeners ? this._bufferedMessages.length > 0 ? this._bufferedMessages.push(e) : this._emitter.fire(e) : this._bufferedMessages.push(e);
    }
    flushBuffer() {
      this._bufferedMessages = [];
    }
  },
  QueueElement = class {
    constructor(e) {
      this.data = e, this.next = null;
    }
  },
  Queue2 = class {
    constructor() {
      this._first = null, this._last = null;
    }
    length() {
      let e = 0,
        a = this._first;
      for (; a;) a = a.next, e++;
      return e;
    }
    peek() {
      return this._first ? this._first.data : null;
    }
    toArray() {
      const e = [];
      let a = 0,
        n = this._first;
      for (; n;) e[a++] = n.data, n = n.next;
      return e;
    }
    pop() {
      if (this._first) {
        if (this._first === this._last) {
          this._first = null, this._last = null;
          return;
        }
        this._first = this._first.next;
      }
    }
    push(e) {
      const a = new QueueElement(e);
      if (!this._first) {
        this._first = a, this._last = a;
        return;
      }
      this._last.next = a, this._last = a;
    }
    clear() {
      this._first = null, this._last = null;
    }
  },
  _LoadEstimator = class Oe {
    static getInstance() {
      return Oe._INSTANCE || (Oe._INSTANCE = new Oe()), Oe._INSTANCE;
    }
    constructor() {
      this.lastRuns = [];
      const a = Date.now();
      for (let n = 0; n < Oe._HISTORY_LENGTH; n++) this.lastRuns[n] = a - 1e3 * n;
      setInterval(() => {
        for (let n = Oe._HISTORY_LENGTH; n >= 1; n--) this.lastRuns[n] = this.lastRuns[n - 1];
        this.lastRuns[0] = Date.now();
      }, 1e3);
    }
    load() {
      const a = Date.now(),
        n = (1 + Oe._HISTORY_LENGTH) * 1e3;
      let t = 0;
      for (let s = 0; s < Oe._HISTORY_LENGTH; s++) a - this.lastRuns[s] <= n && t++;
      return 1 - t / Oe._HISTORY_LENGTH;
    }
    hasHighLoad() {
      return this.load() >= .5;
    }
  };
_LoadEstimator._HISTORY_LENGTH = 10, _LoadEstimator._INSTANCE = null;