var AbstractLogger = class extends Disposable {
    constructor() {
      super(...arguments), this.level = DEFAULT_LOG_LEVEL, this._onDidChangeLogLevel = this._register(new Emitter()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
    }
    get isDisposed() {
      return this._store.isDisposed;
    }
    setLevel(e) {
      this.level !== e && (this.level = e, this._onDidChangeLogLevel.fire(this.level));
    }
    getLevel() {
      return this.level;
    }
    checkLogLevel(e) {
      return canLog(this.level, e);
    }
    canLog(e) {
      return this._store.isDisposed ? !1 : this.checkLogLevel(e);
    }
  },
  AbstractMessageLogger = class extends AbstractLogger {
    constructor(e) {
      super(), this.logAlways = e;
    }
    checkLogLevel(e) {
      return this.logAlways || super.checkLogLevel(e);
    }
    trace(e, ...a) {
      this.canLog(1) && this.log(1, format3([e, ...a], !0));
    }
    debug(e, ...a) {
      this.canLog(2) && this.log(2, format3([e, ...a]));
    }
    info(e, ...a) {
      this.canLog(3) && this.log(3, format3([e, ...a]));
    }
    warn(e, ...a) {
      this.canLog(4) && this.log(4, format3([e, ...a]));
    }
    error(e, ...a) {
      if (this.canLog(5)) if (e instanceof Error) {
        const n = Array.prototype.slice.call(arguments);
        n[0] = e.stack, this.log(5, format3(n));
      } else this.log(5, format3([e, ...a]));
    }
    flush() {}
  },
  MultiplexLogger = class extends AbstractLogger {
    constructor(e) {
      super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
    }
    setLevel(e) {
      for (const a of this.loggers) a.setLevel(e);
      super.setLevel(e);
    }
    trace(e, ...a) {
      for (const n of this.loggers) n.trace(e, ...a);
    }
    debug(e, ...a) {
      for (const n of this.loggers) n.debug(e, ...a);
    }
    info(e, ...a) {
      for (const n of this.loggers) n.info(e, ...a);
    }
    warn(e, ...a) {
      for (const n of this.loggers) n.warn(e, ...a);
    }
    error(e, ...a) {
      for (const n of this.loggers) n.error(e, ...a);
    }
    flush() {
      for (const e of this.loggers) e.flush();
    }
    dispose() {
      for (const e of this.loggers) e.dispose();
      super.dispose();
    }
  },
  AbstractLoggerService = class extends Disposable {
    constructor(e, a, n) {
      if (super(), this.logLevel = e, this.logsHome = a, this._loggers = new ResourceMap(), this._onDidChangeLoggers = this._register(new Emitter()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new Emitter()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new Emitter()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, n) for (const t of n) this._loggers.set(t.resource, {
        logger: void 0,
        info: t
      });
    }
    getLoggerEntry(e) {
      return isString(e) ? [...this._loggers.values()].find(a => a.info.id === e) : this._loggers.get(e);
    }
    getLogger(e) {
      return this.getLoggerEntry(e)?.logger;
    }
    createLogger(e, a) {
      const n = this.toResource(e),
        t = isString(e) ? e : a?.id ?? hash(n.toString()).toString(16);
      let s = this._loggers.get(n)?.logger;
      const r = a?.logLevel === "always" ? 1 : a?.logLevel;
      s || (s = this.doCreateLogger(n, r ?? this.getLogLevel(n) ?? this.logLevel, {
        ...a,
        id: t
      }));
      const o = {
        logger: s,
        info: {
          resource: n,
          id: t,
          logLevel: r,
          name: a?.name,
          hidden: a?.hidden,
          group: a?.group,
          extensionId: a?.extensionId,
          workspaceId: a?.workspaceId,
          when: a?.when
        }
      };
      return this.registerLogger(o.info), this._loggers.set(n, o), s;
    }
    toResource(e) {
      return isString(e) ? joinPath(this.logsHome, `${e}.log`) : e;
    }
    setLogLevel(e, a) {
      if (URI.isUri(e)) {
        const n = e,
          t = a,
          s = this._loggers.get(n);
        s && t !== s.info.logLevel && (s.info.logLevel = t === this.logLevel ? void 0 : t, s.logger?.setLevel(t), this._loggers.set(s.info.resource, s), this._onDidChangeLogLevel.fire([n, t]));
      } else {
        this.logLevel = e;
        for (const [n, t] of this._loggers.entries()) this._loggers.get(n)?.info.logLevel === void 0 && t.logger?.setLevel(this.logLevel);
        this._onDidChangeLogLevel.fire(this.logLevel);
      }
    }
    setVisibility(e, a) {
      const n = this.getLoggerEntry(e);
      n && a !== !n.info.hidden && (n.info.hidden = !a, this._loggers.set(n.info.resource, n), this._onDidChangeVisibility.fire([n.info.resource, a]));
    }
    getLogLevel(e) {
      let a;
      return e && (a = this._loggers.get(e)?.info.logLevel), a ?? this.logLevel;
    }
    registerLogger(e) {
      const a = this._loggers.get(e.resource);
      a ? a.info.hidden !== e.hidden && this.setVisibility(e.resource, !e.hidden) : (this._loggers.set(e.resource, {
        info: e,
        logger: void 0
      }), this._onDidChangeLoggers.fire({
        added: [e],
        removed: []
      }));
    }
    deregisterLogger(e) {
      const a = this.toResource(e),
        n = this._loggers.get(a);
      n && (n.logger && n.logger.dispose(), this._loggers.delete(a), this._onDidChangeLoggers.fire({
        added: [],
        removed: [n.info]
      }));
    }
    *getRegisteredLoggers() {
      for (const e of this._loggers.values()) yield e.info;
    }
    getRegisteredLogger(e) {
      return this._loggers.get(e)?.info;
    }
    dispose() {
      this._loggers.forEach(e => e.logger?.dispose()), this._loggers.clear(), super.dispose();
    }
  };
function LogLevelToString(e) {
  switch (e) {
    case 1:
      return "trace";
    case 2:
      return "debug";
    case 3:
      return "info";
    case 4:
      return "warn";
    case 5:
      return "error";
    case 0:
      return "off";
  }
}
function parseLogLevel(e) {
  switch (e) {
    case "trace":
      return 1;
    case "debug":
      return 2;
    case "info":
      return 3;
    case "warn":
      return 4;
    case "error":
      return 5;
    case "critical":
      return 5;
    case "off":
      return 0;
  }
}
var CONTEXT_LOG_LEVEL = new RawContextKey("logLevel", LogLevelToString(3)),
  SyncDescriptor = class {
    constructor(e, a = [], n = !1, t = !1) {
      this.ctor = e, this.staticArguments = a, this.supportsDelayedInstantiation = n, this.supportsLazyInstantiation = t;
    }
  },
  _registry = [],
  _windowScopedIds = new Set();
function registerSingleton(e, a, n, t) {
  a instanceof SyncDescriptor || (a = new SyncDescriptor(a, [], !!n, n === 2)), _registry.push([e, a]), t === 1 && _windowScopedIds.add(e);
}
function getSingletonServiceDescriptors() {
  return _registry;
}
var ServiceCollection = class {
    constructor(...e) {
      this._entries = new Map();
      for (const [a, n] of e) this.set(a, n);
    }
    set(e, a) {
      const n = this._entries.get(e);
      return this._entries.set(e, a), n;
    }
    has(e) {
      return this._entries.has(e);
    }
    get(e) {
      return this._entries.get(e);
    }
  },
  IExtHostRpcService = createDecorator("IExtHostRpcService"),
  ExtHostRpcService = class {
    constructor(e) {
      this.getProxy = e.getProxy.bind(e), this.set = e.set.bind(e), this.dispose = e.dispose.bind(e), this.assertRegistered = e.assertRegistered.bind(e), this.drain = e.drain.bind(e), this.getDiagnostics = e.getDiagnostics.bind(e);
    }
  },
  _hex = [];
for (let e = 0; e < 256; e++) _hex.push(e.toString(16).padStart(2, "0"));
var generateUuid = (function () {
    if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
    const e = new Uint8Array(16);
    return function () {
      crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
      let n = 0,
        t = "";
      return t += _hex[e[n++]], t += _hex[e[n++]], t += _hex[e[n++]], t += _hex[e[n++]], t += "-", t += _hex[e[n++]], t += _hex[e[n++]], t += "-", t += _hex[e[n++]], t += _hex[e[n++]], t += "-", t += _hex[e[n++]], t += _hex[e[n++]], t += "-", t += _hex[e[n++]], t += _hex[e[n++]], t += _hex[e[n++]], t += _hex[e[n++]], t += _hex[e[n++]], t += _hex[e[n++]], t;
    };
  })(),
  UriList = Object.freeze({
    create: e => distinct(e.map(a => a.toString())).join(`\r
`),
    split: e => e.split(`\r
`),
    parse: e => UriList.split(e).filter(a => !a.startsWith("#"))
  }),
  codeBuffer = new Uint32Array(10),
  modernConsonants = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]),
  modernVowels = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]),
  modernFinalConsonants = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]),
  compatibilityJamo = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
function or(...e) {
  return function (a, n) {
    for (let t = 0, s = e.length; t < s; t++) {
      const r = e[t](a, n);
      if (r) return r;
    }
    return null;
  };
}
var matchesStrictPrefix = _matchesPrefix.bind(void 0, !1),
  matchesPrefix = _matchesPrefix.bind(void 0, !0);
function _matchesPrefix(e, a, n) {
  if (!n || n.length < a.length) return null;
  let t;
  return e ? t = startsWithIgnoreCase(n, a) : t = n.indexOf(a) === 0, t ? a.length > 0 ? [{
    start: 0,
    end: a.length
  }] : [] : null;
}
function matchesContiguousSubString(e, a) {
  const n = a.toLowerCase().indexOf(e.toLowerCase());
  return n === -1 ? null : [{
    start: n,
    end: n + e.length
  }];
}
function matchesSubString(e, a) {
  return _matchesSubString(e.toLowerCase(), a.toLowerCase(), 0, 0);
}
function _matchesSubString(e, a, n, t) {
  if (n === e.length) return [];
  if (t === a.length) return null;
  if (e[n] === a[t]) {
    let s = null;
    return (s = _matchesSubString(e, a, n + 1, t + 1)) ? join3({
      start: t,
      end: t + 1
    }, s) : null;
  }
  return _matchesSubString(e, a, n, t + 1);
}
function isLower(e) {
  return 97 <= e && e <= 122;
}
function isUpper(e) {
  return 65 <= e && e <= 90;
}
function isNumber2(e) {
  return 48 <= e && e <= 57;
}
function isWhitespace(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
var wordSeparators = new Set();
"()[]{}<>`'\"-/;:,.?!".split("").forEach(e => wordSeparators.add(e.charCodeAt(0)));
function isAlphanumeric(e) {
  return isLower(e) || isUpper(e) || isNumber2(e);
}
function join3(e, a) {
  return a.length === 0 ? a = [e] : e.end === a[0].start ? a[0].start = e.start : a.unshift(e), a;
}
function nextAnchor(e, a) {
  for (let n = a; n < e.length; n++) {
    const t = e.charCodeAt(n);
    if (isUpper(t) || isNumber2(t) || n > 0 && !isAlphanumeric(e.charCodeAt(n - 1))) return n;
  }
  return e.length;
}
function _matchesCamelCase(e, a, n, t) {
  if (n === e.length) return [];
  if (t === a.length) return null;
  if (e[n] !== a[t].toLowerCase()) return null;
  {
    let s = null,
      r = t + 1;
    for (s = _matchesCamelCase(e, a, n + 1, t + 1); !s && (r = nextAnchor(a, r)) < a.length;) s = _matchesCamelCase(e, a, n + 1, r), r++;
    return s === null ? null : join3({
      start: t,
      end: t + 1
    }, s);
  }
}
function analyzeCamelCaseWord(e) {
  let a = 0,
    n = 0,
    t = 0,
    s = 0,
    r = 0;
  for (let d = 0; d < e.length; d++) r = e.charCodeAt(d), isUpper(r) && a++, isLower(r) && n++, isAlphanumeric(r) && t++, isNumber2(r) && s++;
  const o = a / e.length,
    i = n / e.length,
    l = t / e.length,
    m = s / e.length;
  return {
    upperPercent: o,
    lowerPercent: i,
    alphaPercent: l,
    numericPercent: m
  };
}
function isUpperCaseWord(e) {
  const {
    upperPercent: a,
    lowerPercent: n
  } = e;
  return n === 0 && a > .6;
}
function isCamelCaseWord(e) {
  const {
    upperPercent: a,
    lowerPercent: n,
    alphaPercent: t,
    numericPercent: s
  } = e;
  return n > .2 && a < .8 && t > .6 && s < .2;
}
function isCamelCasePattern(e) {
  let a = 0,
    n = 0,
    t = 0,
    s = 0;
  for (let r = 0; r < e.length; r++) t = e.charCodeAt(r), isUpper(t) && a++, isLower(t) && n++, isWhitespace(t) && s++;
  return (a === 0 || n === 0) && s === 0 ? e.length <= 30 : a <= 5;
}
function matchesCamelCase(e, a) {
  if (!a || (a = a.trim(), a.length === 0) || !isCamelCasePattern(e)) return null;
  a.length > 60 && (a = a.substring(0, 60));
  const n = analyzeCamelCaseWord(a);
  if (!isCamelCaseWord(n)) {
    if (!isUpperCaseWord(n)) return null;
    a = a.toLowerCase();
  }
  let t = null,
    s = 0;
  for (e = e.toLowerCase(); s < a.length && (t = _matchesCamelCase(e, a, 0, s)) === null;) s = nextAnchor(a, s + 1);
  return t;
}
var fuzzyContiguousFilter = or(matchesPrefix, matchesCamelCase, matchesContiguousSubString),
  fuzzySeparateFilter = or(matchesPrefix, matchesCamelCase, matchesSubString),
  fuzzyRegExpCache = new LRUCache(1e4),
  _maxLen = 128;
function initTable() {
  const e = [],
    a = [];
  for (let n = 0; n <= _maxLen; n++) a[n] = 0;
  for (let n = 0; n <= _maxLen; n++) e.push(a.slice(0));
  return e;
}
function initArr(e) {
  const a = [];
  for (let n = 0; n <= e; n++) a[n] = 0;
  return a;
}
var _minWordMatchPos = initArr(2 * _maxLen),
  _maxWordMatchPos = initArr(2 * _maxLen),
  _diag = initTable(),
  _table = initTable(),
  _arrows = initTable(),
  FuzzyScore;
(e => {
  e.Default = [-100, 0];
  function a(n) {
    return !n || n.length === 2 && n[0] === -100 && n[1] === 0;
  }
  e.isDefault = a;
})(FuzzyScore || (FuzzyScore = {}));
var FuzzyScoreOptions = class {
  constructor(e, a) {
    this.firstMatchCanBeWeak = e, this.boostFullMatch = a;
  }
};
FuzzyScoreOptions.default = {
  boostFullMatch: !0,
  firstMatchCanBeWeak: !1
};
var _codiconFontCharacters = Object.create(null);
function register(e, a) {
  if (isString(a)) {
    const n = _codiconFontCharacters[a];
    if (n === void 0) throw new Error(`${e} references an unknown codicon: ${a}`);
    a = n;
  }
  return _codiconFontCharacters[e] = a, {
    id: e
  };
}
function getCodiconFontCharacters() {
  return _codiconFontCharacters;
}