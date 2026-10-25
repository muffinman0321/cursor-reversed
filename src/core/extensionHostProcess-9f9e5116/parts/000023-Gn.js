function Gn(e, n) {
  return Jl.parse(e, n);
}
Gn.options = Gn.setOptions = function (e) {
  return Jl.setOptions(e), Gn.defaults = Jl.defaults, I8(Gn.defaults), Gn;
}, Gn.getDefaults = LM, Gn.defaults = Yl, Gn.use = function (...e) {
  return Jl.use(...e), Gn.defaults = Jl.defaults, I8(Gn.defaults), Gn;
}, Gn.walkTokens = function (e, n) {
  return Jl.walkTokens(e, n);
}, Gn.parseInline = Jl.parseInline, Gn.Parser = Xl, Gn.parser = Xl.parse, Gn.Renderer = Cf, Gn.TextRenderer = VM, Gn.Lexer = jl, Gn.lexer = jl.lex, Gn.Tokenizer = Ef, Gn.Hooks = If, Gn.parse = Gn;
var Vgt = Gn.options,
  Wgt = Gn.setOptions,
  Kgt = Gn.use,
  $gt = Gn.walkTokens,
  zgt = Gn.parseInline,
  Ygt = Xl.parse,
  jgt = jl.lex;
T();
var bs = Object.freeze({
    text: "text/plain",
    binary: "application/octet-stream",
    unknown: "application/unknown",
    markdown: "text/markdown",
    latex: "text/latex",
    uriList: "text/uri-list",
    html: "text/html"
  }),
  bIe = /^(.+)\/(.+?)(;.+)?$/;
function q8(e, n) {
  const a = bIe.exec(e);
  return a ? `${a[1].toLowerCase()}/${a[2].toLowerCase()}${a[3] ?? ""}` : n ? void 0 : e;
}
T();
var ut = Symbol("unset"),
  DIe = class {
    constructor() {
      this.root = new WM(), this._size = 0;
    }
    get size() {
      return this._size;
    }
    get nodes() {
      return this.root.children?.values() || Yr.empty();
    }
    get entries() {
      return this.root.children?.entries() || Yr.empty();
    }
    insert(e, n, a) {
      this.opNode(e, r => r._value = n, a);
    }
    mutate(e, n) {
      this.opNode(e, a => a._value = n(a._value === ut ? void 0 : a._value));
    }
    mutatePath(e, n) {
      this.opNode(e, () => {}, a => n(a));
    }
    delete(e) {
      const n = this.getPathToKey(e);
      if (!n) return;
      let a = n.length - 1;
      const r = n[a].node._value;
      if (r !== ut) {
        for (this._size--, n[a].node._value = ut; a > 0; a--) {
          const {
            node: s,
            part: o
          } = n[a];
          if (s.children?.size || s._value !== ut) break;
          n[a - 1].node.children.delete(o);
        }
        return r;
      }
    }
    *deleteRecursive(e) {
      const n = this.getPathToKey(e);
      if (!n) return;
      const a = n[n.length - 1].node;
      for (let r = n.length - 1; r > 0; r--) {
        const s = n[r - 1];
        if (s.node.children.delete(n[r].part), s.node.children.size > 0 || s.node._value !== ut) break;
      }
      for (const r of H8(a)) r._value !== ut && (this._size--, yield r._value);
      a === this.root && (this.root._value = ut, this.root.children = void 0);
    }
    find(e) {
      let n = this.root;
      for (const a of e) {
        const r = n.children?.get(a);
        if (!r) return;
        n = r;
      }
      return n._value === ut ? void 0 : n._value;
    }
    hasKeyOrParent(e) {
      let n = this.root;
      for (const a of e) {
        const r = n.children?.get(a);
        if (!r) return !1;
        if (r._value !== ut) return !0;
        n = r;
      }
      return !1;
    }
    hasKeyOrChildren(e) {
      let n = this.root;
      for (const a of e) {
        const r = n.children?.get(a);
        if (!r) return !1;
        n = r;
      }
      return !0;
    }
    hasKey(e) {
      let n = this.root;
      for (const a of e) {
        const r = n.children?.get(a);
        if (!r) return !1;
        n = r;
      }
      return n._value !== ut;
    }
    getPathToKey(e) {
      const n = [{
        part: "",
        node: this.root
      }];
      let a = 0;
      for (const r of e) {
        const s = n[a].node.children?.get(r);
        if (!s) return;
        n.push({
          part: r,
          node: s
        }), a++;
      }
      return n;
    }
    opNode(e, n, a) {
      let r = this.root;
      for (const i of e) {
        if (r.children) {
          if (r.children.has(i)) r = r.children.get(i);else {
            const l = new WM();
            r.children.set(i, l), r = l;
          }
        } else {
          const l = new WM();
          r.children = new Map([[i, l]]), r = l;
        }
        a?.(r);
      }
      const s = r._value === ut ? 0 : 1;
      n(r);
      const o = r._value === ut ? 0 : 1;
      this._size += o - s;
    }
    *values() {
      for (const {
        _value: e
      } of H8(this.root)) e !== ut && (yield e);
    }
  };
function* H8(e) {
  const n = [e];
  for (; n.length > 0;) {
    const a = n.pop();
    if (yield a, a.children) for (const r of a.children.values()) n.push(r);
  }
}
var WM = class {
  constructor() {
    this._value = ut;
  }
  get value() {
    return this._value === ut ? void 0 : this._value;
  }
  set value(e) {
    this._value = e === void 0 ? ut : e;
  }
};
T(), T();
var mr = class kc {
    constructor(n, a) {
      this.lineNumber = n, this.column = a;
    }
    with(n = this.lineNumber, a = this.column) {
      return n === this.lineNumber && a === this.column ? this : new kc(n, a);
    }
    delta(n = 0, a = 0) {
      return this.with(Math.max(1, this.lineNumber + n), Math.max(1, this.column + a));
    }
    equals(n) {
      return kc.equals(this, n);
    }
    static equals(n, a) {
      return !n && !a ? !0 : !!n && !!a && n.lineNumber === a.lineNumber && n.column === a.column;
    }
    isBefore(n) {
      return kc.isBefore(this, n);
    }
    static isBefore(n, a) {
      return n.lineNumber < a.lineNumber ? !0 : a.lineNumber < n.lineNumber ? !1 : n.column < a.column;
    }
    isBeforeOrEqual(n) {
      return kc.isBeforeOrEqual(this, n);
    }
    static isBeforeOrEqual(n, a) {
      return n.lineNumber < a.lineNumber ? !0 : a.lineNumber < n.lineNumber ? !1 : n.column <= a.column;
    }
    static compare(n, a) {
      const r = n.lineNumber | 0,
        s = a.lineNumber | 0;
      if (r === s) {
        const o = n.column | 0,
          i = a.column | 0;
        return o - i;
      }
      return r - s;
    }
    clone() {
      return new kc(this.lineNumber, this.column);
    }
    toString() {
      return "(" + this.lineNumber + "," + this.column + ")";
    }
    static lift(n) {
      return new kc(n.lineNumber, n.column);
    }
    static isIPosition(n) {
      return n && typeof n.lineNumber == "number" && typeof n.column == "number";
    }
    toJSON() {
      return {
        lineNumber: this.lineNumber,
        column: this.column
      };
    }
  },
  Mn = class sa {
    constructor(n, a, r, s) {
      let o, i, l, m;
      n == null || typeof n == "number" || Number.isNaN(n) ? (o = n, i = a, l = r, m = s) : "startLineNumber" in n && "startColumn" in n ? (o = n.startLineNumber, i = n.startColumn, l = n.endLineNumber, m = n.endColumn) : (o = n.startLineNumber, i = 1, l = n.endLineNumberExclusive, m = 1), o > l || o === l && i > m ? (this.startLineNumber = l, this.startColumn = m, this.endLineNumber = o, this.endColumn = i) : (this.startLineNumber = o, this.startColumn = i, this.endLineNumber = l, this.endColumn = m);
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
      return sa.isEmpty(this);
    }
    static isEmpty(n) {
      return n.startLineNumber === n.endLineNumber && n.startColumn === n.endColumn;
    }
    containsPosition(n) {
      return sa.containsPosition(this, n);
    }
    static containsPosition(n, a) {
      return !(a.lineNumber < n.startLineNumber || a.lineNumber > n.endLineNumber || a.lineNumber === n.startLineNumber && a.column < n.startColumn || a.lineNumber === n.endLineNumber && a.column > n.endColumn);
    }
    static strictContainsPosition(n, a) {
      return !(a.lineNumber < n.startLineNumber || a.lineNumber > n.endLineNumber || a.lineNumber === n.startLineNumber && a.column <= n.startColumn || a.lineNumber === n.endLineNumber && a.column >= n.endColumn);
    }
    containsRange(n) {
      return sa.containsRange(this, n);
    }
    static containsRange(n, a) {
      return !(a.startLineNumber < n.startLineNumber || a.endLineNumber < n.startLineNumber || a.startLineNumber > n.endLineNumber || a.endLineNumber > n.endLineNumber || a.startLineNumber === n.startLineNumber && a.startColumn < n.startColumn || a.endLineNumber === n.endLineNumber && a.endColumn > n.endColumn);
    }
    strictContainsRange(n) {
      return sa.strictContainsRange(this, n);
    }
    static strictContainsRange(n, a) {
      return !(a.startLineNumber < n.startLineNumber || a.endLineNumber < n.startLineNumber || a.startLineNumber > n.endLineNumber || a.endLineNumber > n.endLineNumber || a.startLineNumber === n.startLineNumber && a.startColumn <= n.startColumn || a.endLineNumber === n.endLineNumber && a.endColumn >= n.endColumn);
    }
    plusRange(n) {
      return sa.plusRange(this, n);
    }
    static getRangeAbove(n, a) {
      const r = Math.max(n.startLineNumber - a, 1),
        s = n.startLineNumber;
      return new sa(r, n.startColumn, s, n.startColumn);
    }
    static getRangeOnBelow(n, a, r) {
      const s = n.endLineNumber,
        o = Math.min(n.endLineNumber + a, r);
      return new sa(s, n.endColumn, o, n.endColumn);
    }
    static getExtendedRange(n, a, r) {
      const s = Math.max(n.startLineNumber - a, 0),
        o = Math.min(n.endLineNumber + a, r);
      return new sa(s, n.startColumn, o, n.endColumn);
    }
    static plusRange(n, a) {
      let r, s, o, i;
      return a.startLineNumber < n.startLineNumber ? (r = a.startLineNumber, s = a.startColumn) : a.startLineNumber === n.startLineNumber ? (r = a.startLineNumber, s = Math.min(a.startColumn, n.startColumn)) : (r = n.startLineNumber, s = n.startColumn), a.endLineNumber > n.endLineNumber ? (o = a.endLineNumber, i = a.endColumn) : a.endLineNumber === n.endLineNumber ? (o = a.endLineNumber, i = Math.max(a.endColumn, n.endColumn)) : (o = n.endLineNumber, i = n.endColumn), new sa(r, s, o, i);
    }
    intersectRanges(n) {
      return sa.intersectRanges(this, n);
    }
    static intersectRanges(n, a) {
      let r = n.startLineNumber,
        s = n.startColumn,
        o = n.endLineNumber,
        i = n.endColumn;
      const l = a.startLineNumber,
        m = a.startColumn,
        d = a.endLineNumber,
        u = a.endColumn;
      return r < l ? (r = l, s = m) : r === l && (s = Math.max(s, m)), o > d ? (o = d, i = u) : o === d && (i = Math.min(i, u)), r > o || r === o && s > i ? null : new sa(r, s, o, i);
    }
    static inverseEditRange(n, a) {
      return {
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.startLineNumber + a.split(`
`).length - 1,
        endColumn: a.lastIndexOf(`
`) === -1 ? n.startColumn + a.length : a.length - a.lastIndexOf(`
`)
      };
    }
    whereIs(n) {
      return n.endLineNumber < this.startLineNumber || n.endLineNumber === this.startLineNumber && n.endColumn <= this.startColumn ? "before" : n.startLineNumber > this.endLineNumber || n.startLineNumber === this.endLineNumber && n.startColumn >= this.endColumn ? "after" : "overlapping";
    }
    static rangeAfterEdit(n, a) {
      const r = sa.lift(n).whereIs(a.range);
      switch (r) {
        case "overlapping":
          throw new Error("Range is overlapping. The range after edit is ambiguous.");
        case "after":
          return n;
        case "before":
          {
            const s = a.text.split(`
`).length - 1 - (a.range.endLineNumber - a.range.startLineNumber);
            if (a.range.endLineNumber < n.startLineNumber) return {
              startLineNumber: n.startLineNumber + s,
              startColumn: n.startColumn,
              endLineNumber: n.endLineNumber + s,
              endColumn: n.endColumn
            };
            {
              const o = a.text.lastIndexOf(`
`) === -1 ? a.text.length : a.text.length - a.text.lastIndexOf(`
`) - 1,
                i = a.range.startLineNumber === a.range.endLineNumber ? a.range.endColumn - a.range.startColumn : a.range.endColumn - 1,
                l = o - i;
              return {
                startLineNumber: n.startLineNumber + s,
                startColumn: n.startColumn + l,
                endLineNumber: n.endLineNumber + s,
                endColumn: n.startLineNumber === n.endLineNumber ? n.endColumn + l : n.endColumn
              };
            }
          }
        default:
          {
            const s = r;
            return n;
          }
      }
    }
    equalsRange(n) {
      return sa.equalsRange(this, n);
    }
    static equalsRange(n, a) {
      return !n && !a ? !0 : !!n && !!a && n.startLineNumber === a.startLineNumber && n.startColumn === a.startColumn && n.endLineNumber === a.endLineNumber && n.endColumn === a.endColumn;
    }
    getEndPosition() {
      return sa.getEndPosition(this);
    }
    static getEndPosition(n) {
      return new mr(n.endLineNumber, n.endColumn);
    }
    getStartPosition() {
      return sa.getStartPosition(this);
    }
    static getStartPosition(n) {
      return new mr(n.startLineNumber, n.startColumn);
    }
    toString() {
      return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
    }
    setEndPosition(n, a) {
      return new sa(this.startLineNumber, this.startColumn, n, a);
    }
    setStartPosition(n, a) {
      return new sa(n, a, this.endLineNumber, this.endColumn);
    }
    collapseToStart() {
      return sa.collapseToStart(this);
    }
    static collapseToStart(n) {
      return new sa(n.startLineNumber, n.startColumn, n.startLineNumber, n.startColumn);
    }
    collapseToEnd() {
      return sa.collapseToEnd(this);
    }
    static collapseToEnd(n) {
      return new sa(n.endLineNumber, n.endColumn, n.endLineNumber, n.endColumn);
    }
    delta(n) {
      return new sa(this.startLineNumber + n, this.startColumn, this.endLineNumber + n, this.endColumn);
    }
    isSingleLine() {
      return this.startLineNumber === this.endLineNumber;
    }
    static fromPositions(n, a = n) {
      return new sa(n.lineNumber, n.column, a.lineNumber, a.column);
    }
    static lift(n) {
      return n ? new sa(n.startLineNumber, n.startColumn, n.endLineNumber, n.endColumn) : null;
    }
    static isIRange(n) {
      return n && typeof n.startLineNumber == "number" && typeof n.startColumn == "number" && typeof n.endLineNumber == "number" && typeof n.endColumn == "number";
    }
    static areIntersectingOrTouching(n, a) {
      return !(n.endLineNumber < a.startLineNumber || n.endLineNumber === a.startLineNumber && n.endColumn < a.startColumn || a.endLineNumber < n.startLineNumber || a.endLineNumber === n.startLineNumber && a.endColumn < n.startColumn);
    }
    static areIntersecting(n, a) {
      return !(n.endLineNumber < a.startLineNumber || n.endLineNumber === a.startLineNumber && n.endColumn <= a.startColumn || a.endLineNumber < n.startLineNumber || a.endLineNumber === n.startLineNumber && a.endColumn <= n.startColumn);
    }
    static areOnlyIntersecting(n, a) {
      return !(n.endLineNumber < a.startLineNumber - 1 || n.endLineNumber === a.startLineNumber && n.endColumn < a.startColumn - 1 || a.endLineNumber < n.startLineNumber - 1 || a.endLineNumber === n.startLineNumber && a.endColumn < n.startColumn - 1);
    }
    static compareRangesUsingStarts(n, a) {
      if (n && a) {
        const o = n.startLineNumber | 0,
          i = a.startLineNumber | 0;
        if (o === i) {
          const l = n.startColumn | 0,
            m = a.startColumn | 0;
          if (l === m) {
            const d = n.endLineNumber | 0,
              u = a.endLineNumber | 0;
            if (d === u) {
              const p = n.endColumn | 0,
                _ = a.endColumn | 0;
              return p - _;
            }
            return d - u;
          }
          return l - m;
        }
        return o - i;
      }
      return (n ? 1 : 0) - (a ? 1 : 0);
    }
    static compareRangesUsingEnds(n, a) {
      return n.endLineNumber === a.endLineNumber ? n.endColumn === a.endColumn ? n.startLineNumber === a.startLineNumber ? n.startColumn - a.startColumn : n.startLineNumber - a.startLineNumber : n.endColumn - a.endColumn : n.endLineNumber - a.endLineNumber;
    }
    static spansMultipleLines(n) {
      return n.endLineNumber > n.startLineNumber;
    }
    toJSON() {
      return this;
    }
  };
T();
var s_ = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(s_ || {});
T(), T(), T();
var V8 = class {
    constructor() {
      this._tokenizationSupports = new Map(), this._factories = new Map(), this._requestedLanguages = new Set(), this._onDidChange = new w(), this.onDidChange = this._onDidChange.event, this._colorMap = null;
    }
    handleChange(e) {
      this._onDidChange.fire({
        changedLanguages: e,
        changedColorMap: !1
      });
    }
    register(e, n) {
      return this._tokenizationSupports.set(e, n), this.handleChange([e]), de(() => {
        this._tokenizationSupports.get(e) === n && (this._tokenizationSupports.delete(e), this.handleChange([e]));
      });
    }
    get(e) {
      return this._tokenizationSupports.get(e) || null;
    }
    registerFactory(e, n) {
      this._factories.get(e)?.dispose();
      const a = new UIe(this, e, n);
      this._factories.set(e, a), this._requestedLanguages.has(e) && a.resolve().catch(On);
      const r = new WeakRef(a);
      return de(() => {
        const s = this._factories.get(e),
          o = r.deref();
        !s || !o || s !== o || (this._factories.delete(e), s.dispose());
      });
    }
    async getOrCreate(e) {
      this._requestedLanguages.add(e);
      const n = this.get(e);
      if (n) return n;
      const a = this._factories.get(e);
      return !a || a.isResolved ? null : (await a.resolve(), this.get(e));
    }
    isResolved(e) {
      if (this.get(e)) return !0;
      const a = this._factories.get(e);
      return !!(!a || a.isResolved);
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
  UIe = class extends pe {
    constructor(e, n, a) {
      super(), this._registry = e, this._languageId = n, this._factory = a, this._isDisposed = !1, this._resolvePromise = null, this._isResolved = !1;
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
  xe = (e => (e[e.Method = 0] = "Method", e[e.Function = 1] = "Function", e[e.Constructor = 2] = "Constructor", e[e.Field = 3] = "Field", e[e.Variable = 4] = "Variable", e[e.Class = 5] = "Class", e[e.Struct = 6] = "Struct", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Event = 10] = "Event", e[e.Operator = 11] = "Operator", e[e.Unit = 12] = "Unit", e[e.Value = 13] = "Value", e[e.Constant = 14] = "Constant", e[e.Enum = 15] = "Enum", e[e.EnumMember = 16] = "EnumMember", e[e.Keyword = 17] = "Keyword", e[e.Text = 18] = "Text", e[e.Color = 19] = "Color", e[e.File = 20] = "File", e[e.Reference = 21] = "Reference", e[e.Customcolor = 22] = "Customcolor", e[e.Folder = 23] = "Folder", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e[e.Snippet = 27] = "Snippet", e))(xe || {}),
  W8;
(e => {
  const n = new Map();
  n.set(0, Ne.symbolMethod), n.set(1, Ne.symbolFunction), n.set(2, Ne.symbolConstructor), n.set(3, Ne.symbolField), n.set(4, Ne.symbolVariable), n.set(5, Ne.symbolClass), n.set(6, Ne.symbolStruct), n.set(7, Ne.symbolInterface), n.set(8, Ne.symbolModule), n.set(9, Ne.symbolProperty), n.set(10, Ne.symbolEvent), n.set(11, Ne.symbolOperator), n.set(12, Ne.symbolUnit), n.set(13, Ne.symbolValue), n.set(15, Ne.symbolEnum), n.set(14, Ne.symbolConstant), n.set(15, Ne.symbolEnum), n.set(16, Ne.symbolEnumMember), n.set(17, Ne.symbolKeyword), n.set(27, Ne.symbolSnippet), n.set(18, Ne.symbolText), n.set(19, Ne.symbolColor), n.set(20, Ne.symbolFile), n.set(21, Ne.symbolReference), n.set(22, Ne.symbolCustomColor), n.set(23, Ne.symbolFolder), n.set(24, Ne.symbolTypeParameter), n.set(25, Ne.account), n.set(26, Ne.issues);
  function a(i) {
    let l = n.get(i);
    return l || (console.info("No codicon found for CompletionItemKind " + i), l = Ne.symbolProperty), l;
  }
  e.toIcon = a;
  function r(i) {
    switch (i) {
      case 0:
        return h(828, null);
      case 1:
        return h(829, null);
      case 2:
        return h(830, null);
      case 3:
        return h(831, null);
      case 4:
        return h(832, null);
      case 5:
        return h(833, null);
      case 6:
        return h(834, null);
      case 7:
        return h(835, null);
      case 8:
        return h(836, null);
      case 9:
        return h(837, null);
      case 10:
        return h(838, null);
      case 11:
        return h(839, null);
      case 12:
        return h(840, null);
      case 13:
        return h(841, null);
      case 14:
        return h(842, null);
      case 15:
        return h(843, null);
      case 16:
        return h(844, null);
      case 17:
        return h(845, null);
      case 18:
        return h(846, null);
      case 19:
        return h(847, null);
      case 20:
        return h(848, null);
      case 21:
        return h(849, null);
      case 22:
        return h(850, null);
      case 23:
        return h(851, null);
      case 24:
        return h(852, null);
      case 25:
        return h(853, null);
      case 26:
        return h(854, null);
      case 27:
        return h(855, null);
      default:
        return "";
    }
  }
  e.toLabel = r;
  const s = new Map();
  s.set("method", 0), s.set("function", 1), s.set("constructor", 2), s.set("field", 3), s.set("variable", 4), s.set("class", 5), s.set("struct", 6), s.set("interface", 7), s.set("module", 8), s.set("property", 9), s.set("event", 10), s.set("operator", 11), s.set("unit", 12), s.set("value", 13), s.set("constant", 14), s.set("enum", 15), s.set("enum-member", 16), s.set("enumMember", 16), s.set("keyword", 17), s.set("snippet", 27), s.set("text", 18), s.set("color", 19), s.set("file", 20), s.set("reference", 21), s.set("customcolor", 22), s.set("folder", 23), s.set("type-parameter", 24), s.set("typeParameter", 24), s.set("account", 25), s.set("issue", 26);
  function o(i, l) {
    let m = s.get(i);
    return typeof m > "u" && !l && (m = 9), m;
  }
  e.fromString = o;
})(W8 || (W8 = {}));
var KM = (e => (e[e.Deprecated = 1] = "Deprecated", e))(KM || {}),
  ad = (e => (e[e.None = 0] = "None", e[e.KeepWhitespace = 1] = "KeepWhitespace", e[e.InsertAsSnippet = 4] = "InsertAsSnippet", e))(ad || {}),
  Af = (e => (e[e.Word = 0] = "Word", e[e.Line = 1] = "Line", e[e.Suggest = 2] = "Suggest", e))(Af || {}),
  Nf = (e => (e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", e))(Nf || {}),
  $M = (e => (e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit", e))($M || {}),
  zM = (e => (e[e.Invoke = 1] = "Invoke", e[e.Auto = 2] = "Auto", e))(zM || {});
function wIe(e) {
  return e && A.isUri(e.uri) && Mn.isIRange(e.range) && (Mn.isIRange(e.originSelectionRange) || Mn.isIRange(e.targetSelectionRange));
}
var $n = (e => (e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter", e))($n || {}),
  Xgt = {
    17: h(856, null),
    16: h(857, null),
    4: h(858, null),
    13: h(859, null),
    8: h(860, null),
    9: h(861, null),
    21: h(862, null),
    23: h(863, null),
    7: h(864, null),
    0: h(865, null),
    11: h(866, null),
    10: h(867, null),
    19: h(868, null),
    5: h(869, null),
    1: h(870, null),
    2: h(871, null),
    20: h(872, null),
    15: h(873, null),
    18: h(874, null),
    24: h(875, null),
    3: h(876, null),
    6: h(877, null),
    14: h(878, null),
    22: h(879, null),
    25: h(880, null),
    12: h(881, null)
  },
  YM = (e => (e[e.Deprecated = 1] = "Deprecated", e))(YM || {}),
  K8;
(e => {
  const n = new Map();
  n.set(0, Ne.symbolFile), n.set(1, Ne.symbolModule), n.set(2, Ne.symbolNamespace), n.set(3, Ne.symbolPackage), n.set(4, Ne.symbolClass), n.set(5, Ne.symbolMethod), n.set(6, Ne.symbolProperty), n.set(7, Ne.symbolField), n.set(8, Ne.symbolConstructor), n.set(9, Ne.symbolEnum), n.set(10, Ne.symbolInterface), n.set(11, Ne.symbolFunction), n.set(12, Ne.symbolVariable), n.set(13, Ne.symbolConstant), n.set(14, Ne.symbolString), n.set(15, Ne.symbolNumber), n.set(16, Ne.symbolBoolean), n.set(17, Ne.symbolArray), n.set(18, Ne.symbolObject), n.set(19, Ne.symbolKey), n.set(20, Ne.symbolNull), n.set(21, Ne.symbolEnumMember), n.set(22, Ne.symbolStruct), n.set(23, Ne.symbolEvent), n.set(24, Ne.symbolOperator), n.set(25, Ne.symbolTypeParameter);
  function a(o) {
    let i = n.get(o);
    return i || (console.info("No codicon found for SymbolKind " + o), i = Ne.symbolProperty), i;
  }
  e.toIcon = a;
  const r = new Map();
  r.set(0, 20), r.set(1, 8), r.set(2, 8), r.set(3, 8), r.set(4, 5), r.set(5, 0), r.set(6, 9), r.set(7, 3), r.set(8, 2), r.set(9, 15), r.set(10, 7), r.set(11, 1), r.set(12, 4), r.set(13, 14), r.set(14, 18), r.set(15, 13), r.set(16, 13), r.set(17, 13), r.set(18, 13), r.set(19, 17), r.set(20, 13), r.set(21, 16), r.set(22, 6), r.set(23, 10), r.set(24, 11), r.set(25, 24);
  function s(o) {
    let i = r.get(o);
    return i === void 0 && (console.info("No completion kind found for SymbolKind " + o), i = 20), i;
  }
  e.toCompletionKind = s;
})(K8 || (K8 = {}));
var Ql = class Ck {
  constructor(n) {
    this.value = n;
  }
  static fromValue(n) {
    switch (n) {
      case "comment":
        return Ck.Comment;
      case "imports":
        return Ck.Imports;
      case "region":
        return Ck.Region;
    }
    return new Ck(n);
  }
};
Ql.Comment = new Ql("comment"), Ql.Imports = new Ql("imports"), Ql.Region = new Ql("region");
var td = Ql,
  jM = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(jM || {}),
  XM;
(e => {
  function n(a) {
    return !a || typeof a != "object" ? !1 : typeof a.id == "string" && typeof a.title == "string";
  }
  e.is = n;
})(XM || (XM = {}));
var o_ = (e => (e[e.Collapsed = 0] = "Collapsed", e[e.Expanded = 1] = "Expanded", e))(o_ || {}),
  Mf = (e => (e[e.Unresolved = 0] = "Unresolved", e[e.Resolved = 1] = "Resolved", e))(Mf || {}),
  Of = (e => (e[e.Current = 0] = "Current", e[e.Outdated = 1] = "Outdated", e))(Of || {}),
  Jgt = new V8(),
  Qgt = new V8(),
  JM = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(JM || {});
T(), T();
var Pf = (e => (e[e.Ignore = 0] = "Ignore", e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e[e.AI = 4] = "AI", e[e.Success = 5] = "Success", e))(Pf || {});
(e => {
  const n = "error",
    a = "warning",
    r = "warn",
    s = "info",
    o = "ignore",
    i = "success";
  function l(d) {
    return d ? yr(n, d) ? 3 : yr(a, d) || yr(r, d) ? 2 : yr(s, d) ? 1 : yr(i, d) ? 5 : 0 : 0;
  }
  e.fromValue = l;
  function m(d) {
    switch (d) {
      case 3:
        return n;
      case 2:
        return a;
      case 1:
        return s;
      case 5:
        return i;
      default:
        return o;
    }
  }
  e.toString = m;
})(Pf || (Pf = {}));
var na = Pf,
  Yt = (e => (e[e.Hint = 1] = "Hint", e[e.Info = 2] = "Info", e[e.AI = 3] = "AI", e[e.Warning = 4] = "Warning", e[e.Error = 8] = "Error", e))(Yt || {});
(e => {
  function n(m, d) {
    return d - m;
  }
  e.compare = n;
  const a = Object.create(null);
  a[8] = h(2112, null), a[4] = h(2113, null), a[2] = h(2114, null), a[3] = "AI Hint";
  function r(m) {
    return a[m] || "";
  }
  e.toString = r;
  const s = Object.create(null);
  s[8] = h(2115, null), s[4] = h(2116, null), s[2] = h(2117, null);
  function o(m) {
    return s[m] || "";
  }
  e.toStringPlural = o;
  function i(m) {
    switch (m) {
      case na.Error:
        return 8;
      case na.Warning:
        return 4;
      case na.Info:
        return 2;
      case na.Ignore:
        return 1;
      case na.AI:
        return 3;
      case na.Success:
        return 2;
    }
  }
  e.fromSeverity = i;
  function l(m) {
    switch (m) {
      case 8:
        return na.Error;
      case 4:
        return na.Warning;
      case 2:
        return na.Info;
      case 1:
        return na.Ignore;
      case 3:
        return na.AI;
    }
  }
  e.toSeverity = l;
})(Yt || (Yt = {}));
var $8;
(e => {
  function a(s) {
    return r(s, !0);
  }
  e.makeKey = a;
  function r(s, o) {
    const i = [""];
    return s.source ? i.push(s.source.replace("\xA6", "\\\xA6")) : i.push(""), s.code ? typeof s.code == "string" ? i.push(s.code.replace("\xA6", "\\\xA6")) : i.push(s.code.value.replace("\xA6", "\\\xA6")) : i.push(""), s.severity !== void 0 && s.severity !== null ? i.push(Yt.toString(s.severity)) : i.push(""), s.message && o ? i.push(s.message.replace("\xA6", "\\\xA6")) : i.push(""), s.startLineNumber !== void 0 && s.startLineNumber !== null ? i.push(s.startLineNumber.toString()) : i.push(""), s.startColumn !== void 0 && s.startColumn !== null ? i.push(s.startColumn.toString()) : i.push(""), s.endLineNumber !== void 0 && s.endLineNumber !== null ? i.push(s.endLineNumber.toString()) : i.push(""), s.endColumn !== void 0 && s.endColumn !== null ? i.push(s.endColumn.toString()) : i.push(""), i.push(""), i.join("\xA6");
  }
  e.makeKeyOptionalMessage = r;
})($8 || ($8 = {}));
var Zgt = _e("markerService");
T(), T();
var LIe = class {
    constructor() {
      this.data = new Map();
    }
    add(e, n) {
      mt(Ke(e)), mt(Hn(n)), mt(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, n);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        RB(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  Ya = new LIe();
T(), T();
var GIe = class {
    constructor() {
      this._value = "", this._pos = 0;
    }
    reset(e) {
      return this._value = e, this._pos = 0, this;
    }
    next() {
      return this._pos += 1, this;
    }
    hasNext() {
      return this._pos < this._value.length - 1;
    }
    cmp(e) {
      const n = e.charCodeAt(0),
        a = this._value.charCodeAt(this._pos);
      return n - a;
    }
    value() {
      return this._value[this._pos];
    }
  },
  xIe = class {
    constructor(e = !0) {
      this._caseSensitive = e;
    }
    reset(e) {
      return this._value = e, this._from = 0, this._to = 0, this.next();
    }
    hasNext() {
      return this._to < this._value.length;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
        if (e) this._from++;else break;
      } else e = !1;
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? jA(e, this._value, 0, e.length, this._from, this._to) : Ll(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  z8 = class {
    constructor(e = !0, n = !0) {
      this._splitOnBackslash = e, this._caseSensitive = n;
    }
    reset(e) {
      this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
      for (let n = e.length - 1; n >= 0; n--, this._valueLen--) {
        const a = this._value.charCodeAt(n);
        if (!(a === 47 || this._splitOnBackslash && a === 92)) break;
      }
      return this.next();
    }
    hasNext() {
      return this._to < this._valueLen;
    }
    next() {
      this._from = this._to;
      let e = !0;
      for (; this._to < this._valueLen; this._to++) {
        const n = this._value.charCodeAt(this._to);
        if (n === 47 || this._splitOnBackslash && n === 92) {
          if (e) this._from++;else break;
        } else e = !1;
      }
      return this;
    }
    cmp(e) {
      return this._caseSensitive ? jA(e, this._value, 0, e.length, this._from, this._to) : Ll(e, this._value, 0, e.length, this._from, this._to);
    }
    value() {
      return this._value.substring(this._from, this._to);
    }
  },
  Y8 = class {
    constructor(e, n) {
      this._ignorePathCasing = e, this._ignoreQueryAndFragment = n, this._states = [], this._stateIdx = 0;
    }
    reset(e) {
      return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new z8(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
    }
    next() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
    }
    hasNext() {
      return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
    }
    cmp(e) {
      if (this._states[this._stateIdx] === 1) return qB(e, this._value.scheme);
      if (this._states[this._stateIdx] === 2) return qB(e, this._value.authority);
      if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
      if (this._states[this._stateIdx] === 4) return wl(e, this._value.query);
      if (this._states[this._stateIdx] === 5) return wl(e, this._value.fragment);
      throw new Error();
    }
    value() {
      if (this._states[this._stateIdx] === 1) return this._value.scheme;
      if (this._states[this._stateIdx] === 2) return this._value.authority;
      if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
      if (this._states[this._stateIdx] === 4) return this._value.query;
      if (this._states[this._stateIdx] === 5) return this._value.fragment;
      throw new Error();
    }
  },
  j8 = class y2 {
    static wrap(n) {
      return n === void 0 ? y2.Val : n;
    }
    static unwrap(n) {
      return n === y2.Val ? void 0 : n;
    }
  };
j8.Val = Symbol("undefined_placeholder");