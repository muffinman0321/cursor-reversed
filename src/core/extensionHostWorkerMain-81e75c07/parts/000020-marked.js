function marked(e, a) {
  return markedInstance.parse(e, a);
}
marked.options = marked.setOptions = function (e) {
  return markedInstance.setOptions(e), marked.defaults = markedInstance.defaults, changeDefaults(marked.defaults), marked;
}, marked.getDefaults = _getDefaults, marked.defaults = _defaults, marked.use = function (...e) {
  return markedInstance.use(...e), marked.defaults = markedInstance.defaults, changeDefaults(marked.defaults), marked;
}, marked.walkTokens = function (e, a) {
  return markedInstance.walkTokens(e, a);
}, marked.parseInline = markedInstance.parseInline, marked.Parser = _Parser3, marked.parser = _Parser3.parse, marked.Renderer = _Renderer, marked.TextRenderer = _TextRenderer, marked.Lexer = _Lexer, marked.lexer = _Lexer.lex, marked.Tokenizer = _Tokenizer, marked.Hooks = _Hooks, marked.parse = marked;
var options = marked.options,
  setOptions = marked.setOptions,
  use = marked.use,
  walkTokens = marked.walkTokens,
  parseInline = marked.parseInline,
  parser = _Parser3.parse,
  lexer = _Lexer.lex;
function stringify2(e) {
  return JSON.stringify(e, replacer);
}
function parse3(e) {
  let a = JSON.parse(e);
  return a = revive(a), a;
}
function replacer(e, a) {
  return a instanceof RegExp ? {
    $mid: 2,
    source: a.source,
    flags: a.flags
  } : a;
}
var hasOwnProperty3 = Object.prototype.hasOwnProperty;
function revive(e, a = 0) {
  if (typeof e != "object" || e === null || a > 200) return e;
  switch (e.$mid) {
    case 1:
      return URI.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let n = 0; n < e.length; ++n) {
    const t = e[n];
    if (t !== null && typeof t == "object") {
      const s = revive(t, a + 1);
      s !== t && (e[n] = s);
    }
  } else {
    if (e instanceof VSBuffer || e instanceof Uint8Array) return e;
    for (const n in e) if (hasOwnProperty3.call(e, n)) {
      const t = e[n];
      if (t !== null && typeof t == "object") {
        const s = revive(t, a + 1);
        s !== t && (e[n] = s);
      }
    }
  }
  return e;
}
var Mimes = Object.freeze({
    text: "text/plain",
    binary: "application/octet-stream",
    unknown: "application/unknown",
    markdown: "text/markdown",
    latex: "text/latex",
    uriList: "text/uri-list",
    html: "text/html"
  }),
  _simplePattern = /^(.+)\/(.+?)(;.+)?$/;
function normalizeMimeType(e, a) {
  const n = _simplePattern.exec(e);
  return n ? `${n[1].toLowerCase()}/${n[2].toLowerCase()}${n[3] ?? ""}` : a ? void 0 : e;
}
function deepClone(e) {
  if (!e || typeof e != "object" || e instanceof RegExp) return e;
  const a = Array.isArray(e) ? [] : {};
  return Object.entries(e).forEach(([n, t]) => {
    a[n] = t && typeof t == "object" ? deepClone(t) : t;
  }), a;
}
function deepFreeze(e) {
  if (!e || typeof e != "object") return e;
  const a = [e];
  for (; a.length > 0;) {
    const n = a.shift();
    Object.freeze(n);
    for (const t in n) if (_hasOwnProperty.call(n, t)) {
      const s = n[t];
      typeof s == "object" && !Object.isFrozen(s) && !isTypedArray(s) && a.push(s);
    }
  }
  return e;
}
var _hasOwnProperty = Object.prototype.hasOwnProperty;
function cloneAndChange(e, a) {
  return _cloneAndChange(e, a, new Set());
}
function _cloneAndChange(e, a, n) {
  if (isUndefinedOrNull(e)) return e;
  const t = a(e);
  if (typeof t < "u") return t;
  if (Array.isArray(e)) {
    const s = [];
    for (const r of e) s.push(_cloneAndChange(r, a, n));
    return s;
  }
  if (isObject(e)) {
    if (n.has(e)) throw new Error("Cannot clone recursive data-structure");
    n.add(e);
    const s = {};
    for (const r in e) _hasOwnProperty.call(e, r) && (s[r] = _cloneAndChange(e[r], a, n));
    return n.delete(e), s;
  }
  return e;
}
function mixin(e, a, n = !0) {
  return isObject(e) ? (isObject(a) && Object.keys(a).forEach(t => {
    t in e ? n && (isObject(e[t]) && isObject(a[t]) ? mixin(e[t], a[t], n) : e[t] = a[t]) : e[t] = a[t];
  }), e) : a;
}
function equals2(e, a) {
  if (e === a) return !0;
  if (e == null || a === null || a === void 0 || typeof e != typeof a || typeof e != "object" || Array.isArray(e) !== Array.isArray(a)) return !1;
  let n, t;
  if (Array.isArray(e)) {
    if (e.length !== a.length) return !1;
    for (n = 0; n < e.length; n++) if (!equals2(e[n], a[n])) return !1;
  } else {
    const s = [];
    for (t in e) s.push(t);
    s.sort();
    const r = [];
    for (t in a) r.push(t);
    if (r.sort(), !equals2(s, r)) return !1;
    for (n = 0; n < s.length; n++) if (!equals2(e[s[n]], a[s[n]])) return !1;
  }
  return !0;
}
function safeStringify2(e) {
  const a = new Set();
  return JSON.stringify(e, (n, t) => {
    if (isObject(t) || Array.isArray(t)) {
      if (a.has(t)) return "[Circular]";
      a.add(t);
    }
    return typeof t == "bigint" ? `[BigInt ${t.toString()}]` : t;
  });
}
function filter(e, a) {
  const n = Object.create(null);
  for (const [t, s] of Object.entries(e)) a(t, s) && (n[t] = s);
  return n;
}
var unset = Symbol("unset"),
  WellDefinedPrefixTree = class {
    constructor() {
      this.root = new Node2(), this._size = 0;
    }
    get size() {
      return this._size;
    }
    get nodes() {
      return this.root.children?.values() || Iterable.empty();
    }
    get entries() {
      return this.root.children?.entries() || Iterable.empty();
    }
    insert(e, a, n) {
      this.opNode(e, t => t._value = a, n);
    }
    mutate(e, a) {
      this.opNode(e, n => n._value = a(n._value === unset ? void 0 : n._value));
    }
    mutatePath(e, a) {
      this.opNode(e, () => {}, n => a(n));
    }
    delete(e) {
      const a = this.getPathToKey(e);
      if (!a) return;
      let n = a.length - 1;
      const t = a[n].node._value;
      if (t !== unset) {
        for (this._size--, a[n].node._value = unset; n > 0; n--) {
          const {
            node: s,
            part: r
          } = a[n];
          if (s.children?.size || s._value !== unset) break;
          a[n - 1].node.children.delete(r);
        }
        return t;
      }
    }
    *deleteRecursive(e) {
      const a = this.getPathToKey(e);
      if (!a) return;
      const n = a[a.length - 1].node;
      for (let t = a.length - 1; t > 0; t--) {
        const s = a[t - 1];
        if (s.node.children.delete(a[t].part), s.node.children.size > 0 || s.node._value !== unset) break;
      }
      for (const t of bfsIterate(n)) t._value !== unset && (this._size--, yield t._value);
      n === this.root && (this.root._value = unset, this.root.children = void 0);
    }
    find(e) {
      let a = this.root;
      for (const n of e) {
        const t = a.children?.get(n);
        if (!t) return;
        a = t;
      }
      return a._value === unset ? void 0 : a._value;
    }
    hasKeyOrParent(e) {
      let a = this.root;
      for (const n of e) {
        const t = a.children?.get(n);
        if (!t) return !1;
        if (t._value !== unset) return !0;
        a = t;
      }
      return !1;
    }
    hasKeyOrChildren(e) {
      let a = this.root;
      for (const n of e) {
        const t = a.children?.get(n);
        if (!t) return !1;
        a = t;
      }
      return !0;
    }
    hasKey(e) {
      let a = this.root;
      for (const n of e) {
        const t = a.children?.get(n);
        if (!t) return !1;
        a = t;
      }
      return a._value !== unset;
    }
    getPathToKey(e) {
      const a = [{
        part: "",
        node: this.root
      }];
      let n = 0;
      for (const t of e) {
        const s = a[n].node.children?.get(t);
        if (!s) return;
        a.push({
          part: t,
          node: s
        }), n++;
      }
      return a;
    }
    opNode(e, a, n) {
      let t = this.root;
      for (const o of e) {
        if (t.children) {
          if (t.children.has(o)) t = t.children.get(o);else {
            const i = new Node2();
            t.children.set(o, i), t = i;
          }
        } else {
          const i = new Node2();
          t.children = new Map([[o, i]]), t = i;
        }
        n?.(t);
      }
      const s = t._value === unset ? 0 : 1;
      a(t);
      const r = t._value === unset ? 0 : 1;
      this._size += r - s;
    }
    *values() {
      for (const {
        _value: e
      } of bfsIterate(this.root)) e !== unset && (yield e);
    }
  };
function* bfsIterate(e) {
  const a = [e];
  for (; a.length > 0;) {
    const n = a.pop();
    if (yield n, n.children) for (const t of n.children.values()) a.push(t);
  }
}
var Node2 = class {
    constructor() {
      this._value = unset;
    }
    get value() {
      return this._value === unset ? void 0 : this._value;
    }
    set value(e) {
      this._value = e === void 0 ? unset : e;
    }
  },
  Position = class Be {
    constructor(a, n) {
      this.lineNumber = a, this.column = n;
    }
    with(a = this.lineNumber, n = this.column) {
      return a === this.lineNumber && n === this.column ? this : new Be(a, n);
    }
    delta(a = 0, n = 0) {
      return this.with(Math.max(1, this.lineNumber + a), Math.max(1, this.column + n));
    }
    equals(a) {
      return Be.equals(this, a);
    }
    static equals(a, n) {
      return !a && !n ? !0 : !!a && !!n && a.lineNumber === n.lineNumber && a.column === n.column;
    }
    isBefore(a) {
      return Be.isBefore(this, a);
    }
    static isBefore(a, n) {
      return a.lineNumber < n.lineNumber ? !0 : n.lineNumber < a.lineNumber ? !1 : a.column < n.column;
    }
    isBeforeOrEqual(a) {
      return Be.isBeforeOrEqual(this, a);
    }
    static isBeforeOrEqual(a, n) {
      return a.lineNumber < n.lineNumber ? !0 : n.lineNumber < a.lineNumber ? !1 : a.column <= n.column;
    }
    static compare(a, n) {
      const t = a.lineNumber | 0,
        s = n.lineNumber | 0;
      if (t === s) {
        const r = a.column | 0,
          o = n.column | 0;
        return r - o;
      }
      return t - s;
    }
    clone() {
      return new Be(this.lineNumber, this.column);
    }
    toString() {
      return "(" + this.lineNumber + "," + this.column + ")";
    }
    static lift(a) {
      return new Be(a.lineNumber, a.column);
    }
    static isIPosition(a) {
      return a && typeof a.lineNumber == "number" && typeof a.column == "number";
    }
    toJSON() {
      return {
        lineNumber: this.lineNumber,
        column: this.column
      };
    }
  },
  Range = class de {
    constructor(a, n, t, s) {
      let r, o, i, l;
      a == null || typeof a == "number" || Number.isNaN(a) ? (r = a, o = n, i = t, l = s) : "startLineNumber" in a && "startColumn" in a ? (r = a.startLineNumber, o = a.startColumn, i = a.endLineNumber, l = a.endColumn) : (r = a.startLineNumber, o = 1, i = a.endLineNumberExclusive, l = 1), r > i || r === i && o > l ? (this.startLineNumber = i, this.startColumn = l, this.endLineNumber = r, this.endColumn = o) : (this.startLineNumber = r, this.startColumn = o, this.endLineNumber = i, this.endColumn = l);
    }
    asIRange() {
      return {
        startLineNumber: this.startLineNumber,
        startColumn: this.startColumn,
        endLineNumber: this.endLineNumber,
        endColumn: this.endColumn
      };
    }
    isEmpty() {
      return de.isEmpty(this);
    }
    static isEmpty(a) {
      return a.startLineNumber === a.endLineNumber && a.startColumn === a.endColumn;
    }
    containsPosition(a) {
      return de.containsPosition(this, a);
    }
    static containsPosition(a, n) {
      return !(n.lineNumber < a.startLineNumber || n.lineNumber > a.endLineNumber || n.lineNumber === a.startLineNumber && n.column < a.startColumn || n.lineNumber === a.endLineNumber && n.column > a.endColumn);
    }
    static strictContainsPosition(a, n) {
      return !(n.lineNumber < a.startLineNumber || n.lineNumber > a.endLineNumber || n.lineNumber === a.startLineNumber && n.column <= a.startColumn || n.lineNumber === a.endLineNumber && n.column >= a.endColumn);
    }
    containsRange(a) {
      return de.containsRange(this, a);
    }
    static containsRange(a, n) {
      return !(n.startLineNumber < a.startLineNumber || n.endLineNumber < a.startLineNumber || n.startLineNumber > a.endLineNumber || n.endLineNumber > a.endLineNumber || n.startLineNumber === a.startLineNumber && n.startColumn < a.startColumn || n.endLineNumber === a.endLineNumber && n.endColumn > a.endColumn);
    }
    strictContainsRange(a) {
      return de.strictContainsRange(this, a);
    }
    static strictContainsRange(a, n) {
      return !(n.startLineNumber < a.startLineNumber || n.endLineNumber < a.startLineNumber || n.startLineNumber > a.endLineNumber || n.endLineNumber > a.endLineNumber || n.startLineNumber === a.startLineNumber && n.startColumn <= a.startColumn || n.endLineNumber === a.endLineNumber && n.endColumn >= a.endColumn);
    }
    plusRange(a) {
      return de.plusRange(this, a);
    }
    static getRangeAbove(a, n) {
      const t = Math.max(a.startLineNumber - n, 1),
        s = a.startLineNumber;
      return new de(t, a.startColumn, s, a.startColumn);
    }
    static getRangeOnBelow(a, n, t) {
      const s = a.endLineNumber,
        r = Math.min(a.endLineNumber + n, t);
      return new de(s, a.endColumn, r, a.endColumn);
    }
    static getExtendedRange(a, n, t) {
      const s = Math.max(a.startLineNumber - n, 0),
        r = Math.min(a.endLineNumber + n, t);
      return new de(s, a.startColumn, r, a.endColumn);
    }
    static plusRange(a, n) {
      let t, s, r, o;
      return n.startLineNumber < a.startLineNumber ? (t = n.startLineNumber, s = n.startColumn) : n.startLineNumber === a.startLineNumber ? (t = n.startLineNumber, s = Math.min(n.startColumn, a.startColumn)) : (t = a.startLineNumber, s = a.startColumn), n.endLineNumber > a.endLineNumber ? (r = n.endLineNumber, o = n.endColumn) : n.endLineNumber === a.endLineNumber ? (r = n.endLineNumber, o = Math.max(n.endColumn, a.endColumn)) : (r = a.endLineNumber, o = a.endColumn), new de(t, s, r, o);
    }
    intersectRanges(a) {
      return de.intersectRanges(this, a);
    }
    static intersectRanges(a, n) {
      let t = a.startLineNumber,
        s = a.startColumn,
        r = a.endLineNumber,
        o = a.endColumn;
      const i = n.startLineNumber,
        l = n.startColumn,
        m = n.endLineNumber,
        d = n.endColumn;
      return t < i ? (t = i, s = l) : t === i && (s = Math.max(s, l)), r > m ? (r = m, o = d) : r === m && (o = Math.min(o, d)), t > r || t === r && s > o ? null : new de(t, s, r, o);
    }
    static inverseEditRange(a, n) {
      return {
        startLineNumber: a.startLineNumber,
        startColumn: a.startColumn,
        endLineNumber: a.startLineNumber + n.split(`
`).length - 1,
        endColumn: n.lastIndexOf(`
`) === -1 ? a.startColumn + n.length : n.length - n.lastIndexOf(`
`)
      };
    }
    whereIs(a) {
      return a.endLineNumber < this.startLineNumber || a.endLineNumber === this.startLineNumber && a.endColumn <= this.startColumn ? "before" : a.startLineNumber > this.endLineNumber || a.startLineNumber === this.endLineNumber && a.startColumn >= this.endColumn ? "after" : "overlapping";
    }
    static rangeAfterEdit(a, n) {
      const t = de.lift(a).whereIs(n.range);
      switch (t) {
        case "overlapping":
          throw new Error("Range is overlapping. The range after edit is ambiguous.");
        case "after":
          return a;
        case "before":
          {
            const s = n.text.split(`
`).length - 1 - (n.range.endLineNumber - n.range.startLineNumber);
            if (n.range.endLineNumber < a.startLineNumber) return {
              startLineNumber: a.startLineNumber + s,
              startColumn: a.startColumn,
              endLineNumber: a.endLineNumber + s,
              endColumn: a.endColumn
            };
            {
              const r = n.text.lastIndexOf(`
`) === -1 ? n.text.length : n.text.length - n.text.lastIndexOf(`
`) - 1,
                o = n.range.startLineNumber === n.range.endLineNumber ? n.range.endColumn - n.range.startColumn : n.range.endColumn - 1,
                i = r - o;
              return {
                startLineNumber: a.startLineNumber + s,
                startColumn: a.startColumn + i,
                endLineNumber: a.endLineNumber + s,
                endColumn: a.startLineNumber === a.endLineNumber ? a.endColumn + i : a.endColumn
              };
            }
          }
        default:
          {
            const s = t;
            return a;
          }
      }
    }
    equalsRange(a) {
      return de.equalsRange(this, a);
    }
    static equalsRange(a, n) {
      return !a && !n ? !0 : !!a && !!n && a.startLineNumber === n.startLineNumber && a.startColumn === n.startColumn && a.endLineNumber === n.endLineNumber && a.endColumn === n.endColumn;
    }
    getEndPosition() {
      return de.getEndPosition(this);
    }
    static getEndPosition(a) {
      return new Position(a.endLineNumber, a.endColumn);
    }
    getStartPosition() {
      return de.getStartPosition(this);
    }
    static getStartPosition(a) {
      return new Position(a.startLineNumber, a.startColumn);
    }
    toString() {
      return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
    }
    setEndPosition(a, n) {
      return new de(this.startLineNumber, this.startColumn, a, n);
    }
    setStartPosition(a, n) {
      return new de(a, n, this.endLineNumber, this.endColumn);
    }
    collapseToStart() {
      return de.collapseToStart(this);
    }
    static collapseToStart(a) {
      return new de(a.startLineNumber, a.startColumn, a.startLineNumber, a.startColumn);
    }
    collapseToEnd() {
      return de.collapseToEnd(this);
    }
    static collapseToEnd(a) {
      return new de(a.endLineNumber, a.endColumn, a.endLineNumber, a.endColumn);
    }
    delta(a) {
      return new de(this.startLineNumber + a, this.startColumn, this.endLineNumber + a, this.endColumn);
    }
    isSingleLine() {
      return this.startLineNumber === this.endLineNumber;
    }
    static fromPositions(a, n = a) {
      return new de(a.lineNumber, a.column, n.lineNumber, n.column);
    }
    static lift(a) {
      return a ? new de(a.startLineNumber, a.startColumn, a.endLineNumber, a.endColumn) : null;
    }
    static isIRange(a) {
      return a && typeof a.startLineNumber == "number" && typeof a.startColumn == "number" && typeof a.endLineNumber == "number" && typeof a.endColumn == "number";
    }
    static areIntersectingOrTouching(a, n) {
      return !(a.endLineNumber < n.startLineNumber || a.endLineNumber === n.startLineNumber && a.endColumn < n.startColumn || n.endLineNumber < a.startLineNumber || n.endLineNumber === a.startLineNumber && n.endColumn < a.startColumn);
    }
    static areIntersecting(a, n) {
      return !(a.endLineNumber < n.startLineNumber || a.endLineNumber === n.startLineNumber && a.endColumn <= n.startColumn || n.endLineNumber < a.startLineNumber || n.endLineNumber === a.startLineNumber && n.endColumn <= a.startColumn);
    }
    static areOnlyIntersecting(a, n) {
      return !(a.endLineNumber < n.startLineNumber - 1 || a.endLineNumber === n.startLineNumber && a.endColumn < n.startColumn - 1 || n.endLineNumber < a.startLineNumber - 1 || n.endLineNumber === a.startLineNumber && n.endColumn < a.startColumn - 1);
    }
    static compareRangesUsingStarts(a, n) {
      if (a && n) {
        const r = a.startLineNumber | 0,
          o = n.startLineNumber | 0;
        if (r === o) {
          const i = a.startColumn | 0,
            l = n.startColumn | 0;
          if (i === l) {
            const m = a.endLineNumber | 0,
              d = n.endLineNumber | 0;
            if (m === d) {
              const c = a.endColumn | 0,
                u = n.endColumn | 0;
              return c - u;
            }
            return m - d;
          }
          return i - l;
        }
        return r - o;
      }
      return (a ? 1 : 0) - (n ? 1 : 0);
    }
    static compareRangesUsingEnds(a, n) {
      return a.endLineNumber === n.endLineNumber ? a.endColumn === n.endColumn ? a.startLineNumber === n.startLineNumber ? a.startColumn - n.startColumn : a.startLineNumber - n.startLineNumber : a.endColumn - n.endColumn : a.endLineNumber - n.endLineNumber;
    }
    static spansMultipleLines(a) {
      return a.endLineNumber > a.startLineNumber;
    }
    toJSON() {
      return this;
    }
  },
  StandardTokenType = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(StandardTokenType || {}),
  TokenizationRegistry = class {
    constructor() {
      this._tokenizationSupports = new Map(), this._factories = new Map(), this._requestedLanguages = new Set(), this._onDidChange = new Emitter(), this.onDidChange = this._onDidChange.event, this._colorMap = null;
    }
    handleChange(e) {
      this._onDidChange.fire({
        changedLanguages: e,
        changedColorMap: !1
      });
    }
    register(e, a) {
      return this._tokenizationSupports.set(e, a), this.handleChange([e]), toDisposable(() => {
        this._tokenizationSupports.get(e) === a && (this._tokenizationSupports.delete(e), this.handleChange([e]));
      });
    }
    get(e) {
      return this._tokenizationSupports.get(e) || null;
    }
    registerFactory(e, a) {
      this._factories.get(e)?.dispose();
      const n = new TokenizationSupportFactoryData(this, e, a);
      this._factories.set(e, n), this._requestedLanguages.has(e) && n.resolve().catch(onUnexpectedError);
      const t = new WeakRef(n);
      return toDisposable(() => {
        const s = this._factories.get(e),
          r = t.deref();
        !s || !r || s !== r || (this._factories.delete(e), s.dispose());
      });
    }
    async getOrCreate(e) {
      this._requestedLanguages.add(e);
      const a = this.get(e);
      if (a) return a;
      const n = this._factories.get(e);
      return !n || n.isResolved ? null : (await n.resolve(), this.get(e));
    }
    isResolved(e) {
      if (this.get(e)) return !0;
      const n = this._factories.get(e);
      return !!(!n || n.isResolved);
    }
    setColorMap(e) {
      this._colorMap = e, this._onDidChange.fire({
        changedLanguages: Array.from(this._tokenizationSupports.keys()),
        changedColorMap: !0
      });
    }
    getColorMap() {
      return this._colorMap;
    }
    getDefaultBackground() {
      return this._colorMap && this._colorMap.length > 2 ? this._colorMap[2] : null;
    }
  },
  TokenizationSupportFactoryData = class extends Disposable {
    constructor(e, a, n) {
      super(), this._registry = e, this._languageId = a, this._factory = n, this._isDisposed = !1, this._resolvePromise = null, this._isResolved = !1;
    }
    get isResolved() {
      return this._isResolved;
    }
    dispose() {
      this._isDisposed = !0, super.dispose();
    }
    async resolve() {
      return this._resolvePromise || (this._resolvePromise = this._create()), this._resolvePromise;
    }
    async _create() {
      const e = await this._factory.tokenizationSupport;
      this._isResolved = !0, e && !this._isDisposed && this._register(this._registry.register(this._languageId, e));
    }
  },
  CompletionItemKind = (e => (e[e.Method = 0] = "Method", e[e.Function = 1] = "Function", e[e.Constructor = 2] = "Constructor", e[e.Field = 3] = "Field", e[e.Variable = 4] = "Variable", e[e.Class = 5] = "Class", e[e.Struct = 6] = "Struct", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Event = 10] = "Event", e[e.Operator = 11] = "Operator", e[e.Unit = 12] = "Unit", e[e.Value = 13] = "Value", e[e.Constant = 14] = "Constant", e[e.Enum = 15] = "Enum", e[e.EnumMember = 16] = "EnumMember", e[e.Keyword = 17] = "Keyword", e[e.Text = 18] = "Text", e[e.Color = 19] = "Color", e[e.File = 20] = "File", e[e.Reference = 21] = "Reference", e[e.Customcolor = 22] = "Customcolor", e[e.Folder = 23] = "Folder", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e[e.Snippet = 27] = "Snippet", e))(CompletionItemKind || {}),
  CompletionItemKinds;
(e => {
  const a = new Map();
  a.set(0, Codicon.symbolMethod), a.set(1, Codicon.symbolFunction), a.set(2, Codicon.symbolConstructor), a.set(3, Codicon.symbolField), a.set(4, Codicon.symbolVariable), a.set(5, Codicon.symbolClass), a.set(6, Codicon.symbolStruct), a.set(7, Codicon.symbolInterface), a.set(8, Codicon.symbolModule), a.set(9, Codicon.symbolProperty), a.set(10, Codicon.symbolEvent), a.set(11, Codicon.symbolOperator), a.set(12, Codicon.symbolUnit), a.set(13, Codicon.symbolValue), a.set(15, Codicon.symbolEnum), a.set(14, Codicon.symbolConstant), a.set(15, Codicon.symbolEnum), a.set(16, Codicon.symbolEnumMember), a.set(17, Codicon.symbolKeyword), a.set(27, Codicon.symbolSnippet), a.set(18, Codicon.symbolText), a.set(19, Codicon.symbolColor), a.set(20, Codicon.symbolFile), a.set(21, Codicon.symbolReference), a.set(22, Codicon.symbolCustomColor), a.set(23, Codicon.symbolFolder), a.set(24, Codicon.symbolTypeParameter), a.set(25, Codicon.account), a.set(26, Codicon.issues);
  function n(o) {
    let i = a.get(o);
    return i || (console.info("No codicon found for CompletionItemKind " + o), i = Codicon.symbolProperty), i;
  }
  e.toIcon = n;
  function t(o) {
    switch (o) {
      case 0:
        return localize(828, null);
      case 1:
        return localize(829, null);
      case 2:
        return localize(830, null);
      case 3:
        return localize(831, null);
      case 4:
        return localize(832, null);
      case 5:
        return localize(833, null);
      case 6:
        return localize(834, null);
      case 7:
        return localize(835, null);
      case 8:
        return localize(836, null);
      case 9:
        return localize(837, null);
      case 10:
        return localize(838, null);
      case 11:
        return localize(839, null);
      case 12:
        return localize(840, null);
      case 13:
        return localize(841, null);
      case 14:
        return localize(842, null);
      case 15:
        return localize(843, null);
      case 16:
        return localize(844, null);
      case 17:
        return localize(845, null);
      case 18:
        return localize(846, null);
      case 19:
        return localize(847, null);
      case 20:
        return localize(848, null);
      case 21:
        return localize(849, null);
      case 22:
        return localize(850, null);
      case 23:
        return localize(851, null);
      case 24:
        return localize(852, null);
      case 25:
        return localize(853, null);
      case 26:
        return localize(854, null);
      case 27:
        return localize(855, null);
      default:
        return "";
    }
  }
  e.toLabel = t;
  const s = new Map();
  s.set("method", 0), s.set("function", 1), s.set("constructor", 2), s.set("field", 3), s.set("variable", 4), s.set("class", 5), s.set("struct", 6), s.set("interface", 7), s.set("module", 8), s.set("property", 9), s.set("event", 10), s.set("operator", 11), s.set("unit", 12), s.set("value", 13), s.set("constant", 14), s.set("enum", 15), s.set("enum-member", 16), s.set("enumMember", 16), s.set("keyword", 17), s.set("snippet", 27), s.set("text", 18), s.set("color", 19), s.set("file", 20), s.set("reference", 21), s.set("customcolor", 22), s.set("folder", 23), s.set("type-parameter", 24), s.set("typeParameter", 24), s.set("account", 25), s.set("issue", 26);
  function r(o, i) {
    let l = s.get(o);
    return typeof l > "u" && !i && (l = 9), l;
  }
  e.fromString = r;
})(CompletionItemKinds || (CompletionItemKinds = {}));
var CompletionItemTag = (e => (e[e.Deprecated = 1] = "Deprecated", e))(CompletionItemTag || {}),
  CompletionItemInsertTextRule = (e => (e[e.None = 0] = "None", e[e.KeepWhitespace = 1] = "KeepWhitespace", e[e.InsertAsSnippet = 4] = "InsertAsSnippet", e))(CompletionItemInsertTextRule || {}),
  PartialAcceptTriggerKind = (e => (e[e.Word = 0] = "Word", e[e.Line = 1] = "Line", e[e.Suggest = 2] = "Suggest", e))(PartialAcceptTriggerKind || {}),
  CompletionTriggerKind = (e => (e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", e))(CompletionTriggerKind || {}),
  InlineCompletionTriggerKind = (e => (e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit", e))(InlineCompletionTriggerKind || {}),
  CodeActionTriggerType = (e => (e[e.Invoke = 1] = "Invoke", e[e.Auto = 2] = "Auto", e))(CodeActionTriggerType || {});
function isLocationLink(e) {
  return e && URI.isUri(e.uri) && Range.isIRange(e.range) && (Range.isIRange(e.originSelectionRange) || Range.isIRange(e.targetSelectionRange));
}
var SymbolKind = (e => (e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter", e))(SymbolKind || {}),
  symbolKindNames = {
    17: localize(856, null),
    16: localize(857, null),
    4: localize(858, null),
    13: localize(859, null),
    8: localize(860, null),
    9: localize(861, null),
    21: localize(862, null),
    23: localize(863, null),
    7: localize(864, null),
    0: localize(865, null),
    11: localize(866, null),
    10: localize(867, null),
    19: localize(868, null),
    5: localize(869, null),
    1: localize(870, null),
    2: localize(871, null),
    20: localize(872, null),
    15: localize(873, null),
    18: localize(874, null),
    24: localize(875, null),
    3: localize(876, null),
    6: localize(877, null),
    14: localize(878, null),
    22: localize(879, null),
    25: localize(880, null),
    12: localize(881, null)
  },
  SymbolTag = (e => (e[e.Deprecated = 1] = "Deprecated", e))(SymbolTag || {}),
  SymbolKinds;
(e => {
  const a = new Map();
  a.set(0, Codicon.symbolFile), a.set(1, Codicon.symbolModule), a.set(2, Codicon.symbolNamespace), a.set(3, Codicon.symbolPackage), a.set(4, Codicon.symbolClass), a.set(5, Codicon.symbolMethod), a.set(6, Codicon.symbolProperty), a.set(7, Codicon.symbolField), a.set(8, Codicon.symbolConstructor), a.set(9, Codicon.symbolEnum), a.set(10, Codicon.symbolInterface), a.set(11, Codicon.symbolFunction), a.set(12, Codicon.symbolVariable), a.set(13, Codicon.symbolConstant), a.set(14, Codicon.symbolString), a.set(15, Codicon.symbolNumber), a.set(16, Codicon.symbolBoolean), a.set(17, Codicon.symbolArray), a.set(18, Codicon.symbolObject), a.set(19, Codicon.symbolKey), a.set(20, Codicon.symbolNull), a.set(21, Codicon.symbolEnumMember), a.set(22, Codicon.symbolStruct), a.set(23, Codicon.symbolEvent), a.set(24, Codicon.symbolOperator), a.set(25, Codicon.symbolTypeParameter);
  function n(r) {
    let o = a.get(r);
    return o || (console.info("No codicon found for SymbolKind " + r), o = Codicon.symbolProperty), o;
  }
  e.toIcon = n;
  const t = new Map();
  t.set(0, 20), t.set(1, 8), t.set(2, 8), t.set(3, 8), t.set(4, 5), t.set(5, 0), t.set(6, 9), t.set(7, 3), t.set(8, 2), t.set(9, 15), t.set(10, 7), t.set(11, 1), t.set(12, 4), t.set(13, 14), t.set(14, 18), t.set(15, 13), t.set(16, 13), t.set(17, 13), t.set(18, 13), t.set(19, 17), t.set(20, 13), t.set(21, 16), t.set(22, 6), t.set(23, 10), t.set(24, 11), t.set(25, 24);
  function s(r) {
    let o = t.get(r);
    return o === void 0 && (console.info("No completion kind found for SymbolKind " + r), o = 20), o;
  }
  e.toCompletionKind = s;
})(SymbolKinds || (SymbolKinds = {}));
var _FoldingRangeKind = class sa {
  constructor(a) {
    this.value = a;
  }
  static fromValue(a) {
    switch (a) {
      case "comment":
        return sa.Comment;
      case "imports":
        return sa.Imports;
      case "region":
        return sa.Region;
    }
    return new sa(a);
  }
};
_FoldingRangeKind.Comment = new _FoldingRangeKind("comment"), _FoldingRangeKind.Imports = new _FoldingRangeKind("imports"), _FoldingRangeKind.Region = new _FoldingRangeKind("region");
var FoldingRangeKind = _FoldingRangeKind,
  NewSymbolNameTriggerKind = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(NewSymbolNameTriggerKind || {}),
  Command;
(e => {
  function a(n) {
    return !n || typeof n != "object" ? !1 : typeof n.id == "string" && typeof n.title == "string";
  }
  e.is = a;
})(Command || (Command = {}));
var CommentThreadCollapsibleState = (e => (e[e.Collapsed = 0] = "Collapsed", e[e.Expanded = 1] = "Expanded", e))(CommentThreadCollapsibleState || {}),
  CommentThreadState = (e => (e[e.Unresolved = 0] = "Unresolved", e[e.Resolved = 1] = "Resolved", e))(CommentThreadState || {}),
  CommentThreadApplicability = (e => (e[e.Current = 0] = "Current", e[e.Outdated = 1] = "Outdated", e))(CommentThreadApplicability || {}),
  TokenizationRegistry2 = new TokenizationRegistry(),
  TreeSitterTokenizationRegistry = new TokenizationRegistry(),
  InlineEditTriggerKind = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(InlineEditTriggerKind || {}),
  Severity = (e => (e[e.Ignore = 0] = "Ignore", e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e[e.AI = 4] = "AI", e[e.Success = 5] = "Success", e))(Severity || {});
(e => {
  const a = "error",
    n = "warning",
    t = "warn",
    s = "info",
    r = "ignore",
    o = "success";
  function i(m) {
    return m ? equalsIgnoreCase(a, m) ? 3 : equalsIgnoreCase(n, m) || equalsIgnoreCase(t, m) ? 2 : equalsIgnoreCase(s, m) ? 1 : equalsIgnoreCase(o, m) ? 5 : 0 : 0;
  }
  e.fromValue = i;
  function l(m) {
    switch (m) {
      case 3:
        return a;
      case 2:
        return n;
      case 1:
        return s;
      case 5:
        return o;
      default:
        return r;
    }
  }
  e.toString = l;
})(Severity || (Severity = {}));
var severity_default = Severity,
  MarkerSeverity = (e => (e[e.Hint = 1] = "Hint", e[e.Info = 2] = "Info", e[e.AI = 3] = "AI", e[e.Warning = 4] = "Warning", e[e.Error = 8] = "Error", e))(MarkerSeverity || {});
(e => {
  function a(l, m) {
    return m - l;
  }
  e.compare = a;
  const n = Object.create(null);
  n[8] = localize(2112, null), n[4] = localize(2113, null), n[2] = localize(2114, null), n[3] = "AI Hint";
  function t(l) {
    return n[l] || "";
  }
  e.toString = t;
  const s = Object.create(null);
  s[8] = localize(2115, null), s[4] = localize(2116, null), s[2] = localize(2117, null);
  function r(l) {
    return s[l] || "";
  }
  e.toStringPlural = r;
  function o(l) {
    switch (l) {
      case severity_default.Error:
        return 8;
      case severity_default.Warning:
        return 4;
      case severity_default.Info:
        return 2;
      case severity_default.Ignore:
        return 1;
      case severity_default.AI:
        return 3;
      case severity_default.Success:
        return 2;
    }
  }
  e.fromSeverity = o;
  function i(l) {
    switch (l) {
      case 8:
        return severity_default.Error;
      case 4:
        return severity_default.Warning;
      case 2:
        return severity_default.Info;
      case 1:
        return severity_default.Ignore;
      case 3:
        return severity_default.AI;
    }
  }
  e.toSeverity = i;
})(MarkerSeverity || (MarkerSeverity = {}));
var IMarkerData;