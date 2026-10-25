var Ye = class {
  static Min(...e) {
    if (e.length === 0) throw new TypeError();
    let n = e[0];
    for (let a = 1; a < e.length; a++) {
      const r = e[a];
      r.isBefore(n) && (n = r);
    }
    return n;
  }
  static Max(...e) {
    if (e.length === 0) throw new TypeError();
    let n = e[0];
    for (let a = 1; a < e.length; a++) {
      const r = e[a];
      r.isAfter(n) && (n = r);
    }
    return n;
  }
  static isPosition(e) {
    if (!e) return !1;
    if (e instanceof Ye) return !0;
    const {
      line: n,
      character: a
    } = e;
    return typeof n == "number" && typeof a == "number";
  }
  static of(e) {
    if (e instanceof Ye) return e;
    if (this.isPosition(e)) return new Ye(e.line, e.character);
    throw new Error("Invalid argument, is NOT a position-like object");
  }
  get line() {
    return this._line;
  }
  get character() {
    return this._character;
  }
  constructor(e, n) {
    if (e < 0) throw Ze("line must be non-negative");
    if (n < 0) throw Ze("character must be non-negative");
    this._line = e, this._character = n;
  }
  isBefore(e) {
    return this._line < e._line ? !0 : e._line < this._line ? !1 : this._character < e._character;
  }
  isBeforeOrEqual(e) {
    return this._line < e._line ? !0 : e._line < this._line ? !1 : this._character <= e._character;
  }
  isAfter(e) {
    return !this.isBeforeOrEqual(e);
  }
  isAfterOrEqual(e) {
    return !this.isBefore(e);
  }
  isEqual(e) {
    return this._line === e._line && this._character === e._character;
  }
  compareTo(e) {
    return this._line < e._line ? -1 : this._line > e.line ? 1 : this._character < e._character ? -1 : this._character > e._character ? 1 : 0;
  }
  translate(e, n = 0) {
    if (e === null || n === null) throw Ze();
    let a;
    return typeof e > "u" ? a = 0 : typeof e == "number" ? a = e : (a = typeof e.lineDelta == "number" ? e.lineDelta : 0, n = typeof e.characterDelta == "number" ? e.characterDelta : 0), a === 0 && n === 0 ? this : new Ye(this.line + a, this.character + n);
  }
  with(e, n = this.character) {
    if (e === null || n === null) throw Ze();
    let a;
    return typeof e > "u" ? a = this.line : typeof e == "number" ? a = e : (a = typeof e.line == "number" ? e.line : this.line, n = typeof e.character == "number" ? e.character : this.character), a === this.line && n === this.character ? this : new Ye(a, n);
  }
  toJSON() {
    return {
      line: this.line,
      character: this.character
    };
  }
  [Symbol.for("debug.description")]() {
    return `(${this.line}:${this.character})`;
  }
};
Ye = J([Pe], Ye);
var Be = class {
  static isRange(e) {
    return e instanceof Be ? !0 : e ? Ye.isPosition(e.start) && Ye.isPosition(e.end) : !1;
  }
  static of(e) {
    if (e instanceof Be) return e;
    if (this.isRange(e)) return new Be(e.start, e.end);
    throw new Error("Invalid argument, is NOT a range-like object");
  }
  get start() {
    return this._start;
  }
  get end() {
    return this._end;
  }
  constructor(e, n, a, r) {
    let s, o;
    if (typeof e == "number" && typeof n == "number" && typeof a == "number" && typeof r == "number" ? (s = new Ye(e, n), o = new Ye(a, r)) : Ye.isPosition(e) && Ye.isPosition(n) && (s = Ye.of(e), o = Ye.of(n)), !s || !o) throw new Error("Invalid arguments");
    s.isBefore(o) ? (this._start = s, this._end = o) : (this._start = o, this._end = s);
  }
  contains(e) {
    return Be.isRange(e) ? this.contains(e.start) && this.contains(e.end) : Ye.isPosition(e) ? !(Ye.of(e).isBefore(this._start) || this._end.isBefore(e)) : !1;
  }
  isEqual(e) {
    return this._start.isEqual(e._start) && this._end.isEqual(e._end);
  }
  intersection(e) {
    const n = Ye.Max(e.start, this._start),
      a = Ye.Min(e.end, this._end);
    if (!n.isAfter(a)) return new Be(n, a);
  }
  union(e) {
    if (this.contains(e)) return this;
    if (e.contains(this)) return e;
    const n = Ye.Min(e.start, this._start),
      a = Ye.Max(e.end, this.end);
    return new Be(n, a);
  }
  get isEmpty() {
    return this._start.isEqual(this._end);
  }
  get isSingleLine() {
    return this._start.line === this._end.line;
  }
  with(e, n = this.end) {
    if (e === null || n === null) throw Ze();
    let a;
    return e ? Ye.isPosition(e) ? a = e : (a = e.start || this.start, n = e.end || this.end) : a = this.start, a.isEqual(this._start) && n.isEqual(this.end) ? this : new Be(a, n);
  }
  toJSON() {
    return [this.start, this.end];
  }
  [Symbol.for("debug.description")]() {
    return bq(this);
  }
};
Be = J([Pe], Be);
var Ls = class extends Be {
  static isSelection(e) {
    return e instanceof Ls ? !0 : e ? Be.isRange(e) && Ye.isPosition(e.anchor) && Ye.isPosition(e.active) && typeof e.isReversed == "boolean" : !1;
  }
  get anchor() {
    return this._anchor;
  }
  get active() {
    return this._active;
  }
  constructor(e, n, a, r) {
    let s, o;
    if (typeof e == "number" && typeof n == "number" && typeof a == "number" && typeof r == "number" ? (s = new Ye(e, n), o = new Ye(a, r)) : Ye.isPosition(e) && Ye.isPosition(n) && (s = Ye.of(e), o = Ye.of(n)), !s || !o) throw new Error("Invalid arguments");
    super(s, o), this._anchor = s, this._active = o;
  }
  get isReversed() {
    return this._anchor === this._end;
  }
  toJSON() {
    return {
      start: this.start,
      end: this.end,
      active: this.active,
      anchor: this.anchor
    };
  }
  [Symbol.for("debug.description")]() {
    return iNe(this);
  }
};
Ls = J([Pe], Ls);
function bq(e) {
  return e.isEmpty ? `[${e.start.line}:${e.start.character})` : `[${e.start.line}:${e.start.character} -> ${e.end.line}:${e.end.character})`;
}
function iNe(e) {
  let n = bq(e);
  return e.isEmpty || (e.active.isEqual(e.start) ? n = `|${n}` : n = `${n}|`), n;
}
var Dq = e => {
    if (typeof e != "string" || e.length === 0 || !/^[0-9A-Za-z_\-]+$/.test(e)) throw Ze("connectionToken");
  },
  lNe = class {
    static isResolvedAuthority(e) {
      return e && typeof e == "object" && typeof e.host == "string" && typeof e.port == "number" && (e.connectionToken === void 0 || typeof e.connectionToken == "string");
    }
    constructor(e, n, a) {
      if (typeof e != "string" || e.length === 0) throw Ze("host");
      if (typeof n != "number" || n === 0 || Math.round(n) !== n) throw Ze("port");
      typeof a < "u" && Dq(a), this.host = e, this.port = Math.round(n), this.connectionToken = a;
    }
  },
  aE = class {
    constructor(e, n, a) {
      this.makeConnection = e, this.connectionToken = n, this.tunnelFactory = a, typeof n < "u" && Dq(n);
    }
    static isManagedResolvedAuthority(e) {
      return e && typeof e == "object" && typeof e.makeConnection == "function" && (e.tunnelFactory === void 0 || typeof e.tunnelFactory == "function") && (e.connectionToken === void 0 || typeof e.connectionToken == "string");
    }
  },
  ld = class $I extends Error {
    static NotAvailable(n, a) {
      return new $I(n, ts.NotAvailable, a);
    }
    static TemporarilyNotAvailable(n) {
      return new $I(n, ts.TemporarilyNotAvailable);
    }
    constructor(n, a = ts.Unknown, r) {
      super(n), this._message = n, this._code = a, this._detail = r, Object.setPrototypeOf(this, $I.prototype);
    }
  },
  Gs = (e => (e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF", e))(Gs || {}),
  p_ = (e => (e[e.Replace = 1] = "Replace", e[e.Append = 2] = "Append", e[e.Prepend = 3] = "Prepend", e))(p_ || {}),
  ur = class {
    static isTextEdit(e) {
      return e instanceof ur ? !0 : e ? Be.isRange(e) && typeof e.newText == "string" : !1;
    }
    static replace(e, n) {
      return new ur(e, n);
    }
    static insert(e, n) {
      return ur.replace(new Be(e, e), n);
    }
    static delete(e) {
      return ur.replace(e, "");
    }
    static setEndOfLine(e) {
      const n = new ur(new Be(new Ye(0, 0), new Ye(0, 0)), "");
      return n.newEol = e, n;
    }
    get range() {
      return this._range;
    }
    set range(e) {
      if (e && !Be.isRange(e)) throw Ze("range");
      this._range = e;
    }
    get newText() {
      return this._newText || "";
    }
    set newText(e) {
      if (e && typeof e != "string") throw Ze("newText");
      this._newText = e;
    }
    get newEol() {
      return this._newEol;
    }
    set newEol(e) {
      if (e && typeof e != "number") throw Ze("newEol");
      this._newEol = e;
    }
    constructor(e, n) {
      this._range = e, this._newText = n;
    }
    toJSON() {
      return {
        range: this.range,
        newText: this.newText,
        newEol: this._newEol
      };
    }
  };
ur = J([Pe], ur);
var xs = class {
  static isNotebookCellEdit(e) {
    return e instanceof xs ? !0 : e ? Uo.isNotebookRange(e) && Array.isArray(e.newCells) : !1;
  }
  static replaceCells(e, n) {
    return new xs(e, n);
  }
  static insertCells(e, n) {
    return new xs(new Uo(e, e), n);
  }
  static deleteCells(e) {
    return new xs(e, []);
  }
  static updateCellMetadata(e, n) {
    const a = new xs(new Uo(e, e), []);
    return a.newCellMetadata = n, a;
  }
  static updateNotebookMetadata(e) {
    const n = new xs(new Uo(0, 0), []);
    return n.newNotebookMetadata = e, n;
  }
  constructor(e, n) {
    this.range = e, this.newCells = n;
  }
};
xs = J([Pe], xs);
var gO = class zI {
    static isSnippetTextEdit(n) {
      return n instanceof zI ? !0 : n ? Be.isRange(n.range) && Ar.isSnippetString(n.snippet) : !1;
    }
    static replace(n, a) {
      return new zI(n, a);
    }
    static insert(n, a) {
      return zI.replace(new Be(n, n), a);
    }
    constructor(n, a) {
      this.range = n, this.snippet = a;
    }
  },
  rm = (e => (e[e.File = 1] = "File", e[e.Text = 2] = "Text", e[e.Cell = 3] = "Cell", e[e.CellReplace = 5] = "CellReplace", e[e.Snippet = 6] = "Snippet", e))(rm || {}),
  sm = class {
    constructor() {
      this._edits = [];
    }
    _allEntries() {
      return this._edits;
    }
    renameFile(e, n, a, r) {
      this._edits.push({
        _type: 1,
        from: e,
        to: n,
        options: a,
        metadata: r
      });
    }
    createFile(e, n, a) {
      this._edits.push({
        _type: 1,
        from: void 0,
        to: e,
        options: n,
        metadata: a
      });
    }
    deleteFile(e, n, a) {
      this._edits.push({
        _type: 1,
        from: e,
        to: void 0,
        options: n,
        metadata: a
      });
    }
    replaceNotebookMetadata(e, n, a) {
      this._edits.push({
        _type: 3,
        metadata: a,
        uri: e,
        edit: {
          editType: 5,
          metadata: n
        }
      });
    }
    replaceNotebookCells(e, n, a, r) {
      const s = n.start,
        o = n.end;
      (s !== o || a.length > 0) && this._edits.push({
        _type: 5,
        uri: e,
        index: s,
        count: o - s,
        cells: a,
        metadata: r
      });
    }
    replaceNotebookCellMetadata(e, n, a, r) {
      this._edits.push({
        _type: 3,
        metadata: r,
        uri: e,
        edit: {
          editType: 3,
          index: n,
          metadata: a
        }
      });
    }
    replace(e, n, a, r) {
      this._edits.push({
        _type: 2,
        uri: e,
        edit: new ur(n, a),
        metadata: r
      });
    }
    insert(e, n, a, r) {
      this.replace(e, new Be(n, n), a, r);
    }
    delete(e, n, a) {
      this.replace(e, n, "", a);
    }
    has(e) {
      return this._edits.some(n => n._type === 2 && n.uri.toString() === e.toString());
    }
    set(e, n) {
      if (n) for (const a of n) {
        if (!a) continue;
        let r, s;
        Array.isArray(a) ? (r = a[0], s = a[1]) : r = a, xs.isNotebookCellEdit(r) ? r.newCellMetadata ? this.replaceNotebookCellMetadata(e, r.range.start, r.newCellMetadata, s) : r.newNotebookMetadata ? this.replaceNotebookMetadata(e, r.newNotebookMetadata, s) : this.replaceNotebookCells(e, r.range, r.newCells, s) : gO.isSnippetTextEdit(r) ? this._edits.push({
          _type: 6,
          uri: e,
          range: r.range,
          edit: r.snippet,
          metadata: s,
          keepWhitespace: r.keepWhitespace
        }) : this._edits.push({
          _type: 2,
          uri: e,
          edit: r,
          metadata: s
        });
      } else {
        for (let a = 0; a < this._edits.length; a++) {
          const r = this._edits[a];
          switch (r._type) {
            case 2:
            case 6:
            case 3:
            case 5:
              r.uri.toString() === e.toString() && (this._edits[a] = void 0);
              break;
          }
        }
        sve(this._edits);
      }
    }
    get(e) {
      const n = [];
      for (const a of this._edits) a._type === 2 && a.uri.toString() === e.toString() && n.push(a.edit);
      return n;
    }
    entries() {
      const e = new Ua();
      for (const n of this._edits) if (n._type === 2) {
        let a = e.get(n.uri);
        a || (a = [n.uri, []], e.set(n.uri, a)), a[1].push(n.edit);
      }
      return [...e.values()];
    }
    get size() {
      return this.entries().length;
    }
    toJSON() {
      return this.entries();
    }
  };
sm = J([Pe], sm);
var Ar = class {
  constructor(e) {
    this._tabstop = 1, this.value = e || "";
  }
  static isSnippetString(e) {
    return e instanceof Ar ? !0 : e ? typeof e.value == "string" : !1;
  }
  static _escape(e) {
    return e.replace(/\$|}|\\/g, "\\$&");
  }
  appendText(e) {
    return this.value += Ar._escape(e), this;
  }
  appendTabstop(e = this._tabstop++) {
    return this.value += "$", this.value += e, this;
  }
  appendPlaceholder(e, n = this._tabstop++) {
    if (typeof e == "function") {
      const a = new Ar();
      a._tabstop = this._tabstop, e(a), this._tabstop = a._tabstop, e = a.value;
    } else e = Ar._escape(e);
    return this.value += "${", this.value += n, this.value += ":", this.value += e, this.value += "}", this;
  }
  appendChoice(e, n = this._tabstop++) {
    const a = e.map(r => r.replaceAll(/[|\\,]/g, "\\$&")).join(",");
    return this.value += "${", this.value += n, this.value += "|", this.value += a, this.value += "|}", this;
  }
  appendVariable(e, n) {
    if (typeof n == "function") {
      const a = new Ar();
      a._tabstop = this._tabstop, n(a), this._tabstop = a._tabstop, n = a.value;
    } else typeof n == "string" && (n = n.replace(/\$|}/g, "\\$&"));
    return this.value += "${", this.value += e, n && (this.value += ":", this.value += n), this.value += "}", this;
  }
};
Ar = J([Pe], Ar);
var md = (e => (e[e.Unnecessary = 1] = "Unnecessary", e[e.Deprecated = 2] = "Deprecated", e))(md || {}),
  _t = (e => (e[e.Hint = 3] = "Hint", e[e.Information = 2] = "Information", e[e.Warning = 1] = "Warning", e[e.Error = 0] = "Error", e))(_t || {}),
  jt = class {
    static isLocation(e) {
      return e instanceof jt ? !0 : e ? Be.isRange(e.range) && A.isUri(e.uri) : !1;
    }
    constructor(e, n) {
      if (this.uri = e, n) if (Be.isRange(n)) this.range = Be.of(n);else if (Ye.isPosition(n)) this.range = new Be(n, n);else throw new Error("Illegal argument");
    }
    toJSON() {
      return {
        uri: this.uri,
        range: this.range
      };
    }
  };
jt = J([Pe], jt);
var __ = class {
  static is(e) {
    return e ? typeof e.message == "string" && e.location && Be.isRange(e.location.range) && A.isUri(e.location.uri) : !1;
  }
  constructor(e, n) {
    this.location = e, this.message = n;
  }
  static isEqual(e, n) {
    return e === n ? !0 : !e || !n ? !1 : e.message === n.message && e.location.range.isEqual(n.location.range) && e.location.uri.toString() === n.location.uri.toString();
  }
};
__ = J([Pe], __);
var tE = class {
  constructor(e, n, a = 0) {
    if (!Be.isRange(e)) throw new TypeError("range must be set");
    if (!n) throw new TypeError("message must be set");
    this.range = e, this.message = n, this.severity = a;
  }
  toJSON() {
    return {
      severity: _t[this.severity],
      message: this.message,
      range: this.range,
      source: this.source,
      code: this.code
    };
  }
  static isEqual(e, n) {
    return e === n ? !0 : !e || !n ? !1 : e.message === n.message && e.severity === n.severity && e.code === n.code && e.severity === n.severity && e.source === n.source && e.range.isEqual(n.range) && fr(e.tags, n.tags) && fr(e.relatedInformation, n.relatedInformation, __.isEqual);
  }
};
tE = J([Pe], tE);
var rE = class {
  constructor(e, n) {
    if (!e) throw new Error("Illegal argument, contents must be defined");
    Array.isArray(e) ? this.contents = e : this.contents = [e], this.range = n;
  }
};
rE = J([Pe], rE);
var sE = class extends rE {
  constructor(e, n, a, r) {
    super(e, n), this.canIncreaseVerbosity = a, this.canDecreaseVerbosity = r;
  }
};
sE = J([Pe], sE);
var Uq = (e => (e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease", e))(Uq || {}),
  kO = (e => (e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write", e))(kO || {}),
  oE = class {
    constructor(e, n = 0) {
      this.range = e, this.kind = n;
    }
    toJSON() {
      return {
        range: this.range,
        kind: kO[this.kind]
      };
    }
  };
oE = J([Pe], oE);
var iE = class {
  constructor(e, n) {
    this.uri = e, this.highlights = n;
  }
  toJSON() {
    return {
      uri: this.uri,
      highlights: this.highlights.map(e => e.toJSON())
    };
  }
};
iE = J([Pe], iE);
var xn = (e => (e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter", e))(xn || {}),
  lE = (e => (e[e.Deprecated = 1] = "Deprecated", e))(lE || {}),
  cd = class {
    static validate(e) {
      if (!e.name) throw new Error("name must not be falsy");
    }
    constructor(e, n, a, r, s) {
      this.name = e, this.kind = n, this.containerName = s, typeof a == "string" && (this.containerName = a), r instanceof jt ? this.location = r : a instanceof Be && (this.location = new jt(r, a)), cd.validate(this);
    }
    toJSON() {
      return {
        name: this.name,
        kind: xn[this.kind],
        location: this.location,
        containerName: this.containerName
      };
    }
  };
cd = J([Pe], cd);
var om = class {
  static validate(e) {
    if (!e.name) throw new Error("name must not be falsy");
    if (!e.range.contains(e.selectionRange)) throw new Error("selectionRange must be contained in fullRange");
    e.children?.forEach(om.validate);
  }
  constructor(e, n, a, r, s) {
    this.name = e, this.detail = n, this.kind = a, this.range = r, this.selectionRange = s, this.children = [], om.validate(this);
  }
};
om = J([Pe], om);
var mE = (e => (e[e.Invoke = 1] = "Invoke", e[e.Automatic = 2] = "Automatic", e))(mE || {}),
  T_ = class {
    constructor(e, n) {
      this.title = e, this.kind = n;
    }
  };
T_ = J([Pe], T_);
var Un = class {
  constructor(e) {
    this.value = e;
  }
  append(e) {
    return new Un(this.value ? this.value + Un.sep + e : e);
  }
  intersects(e) {
    return this.contains(e) || e.contains(this);
  }
  contains(e) {
    return this.value === e.value || e.value.startsWith(this.value + Un.sep);
  }
};
Un.sep = ".", Un = J([Pe], Un), Un.Empty = new Un(""), Un.QuickFix = Un.Empty.append("quickfix"), Un.Refactor = Un.Empty.append("refactor"), Un.RefactorExtract = Un.Refactor.append("extract"), Un.RefactorInline = Un.Refactor.append("inline"), Un.RefactorMove = Un.Refactor.append("move"), Un.RefactorRewrite = Un.Refactor.append("rewrite"), Un.Source = Un.Empty.append("source"), Un.SourceOrganizeImports = Un.Source.append("organizeImports"), Un.SourceFixAll = Un.Source.append("fixAll"), Un.Notebook = Un.Empty.append("notebook");
var g_ = class {
  constructor(e, n) {
    if (this.range = e, this.parent = n, n && !n.range.contains(this.range)) throw new Error("Invalid argument: parent must contain this range");
  }
};
g_ = J([Pe], g_);
var vO = class {
    constructor(e, n, a, r, s, o) {
      this.kind = e, this.name = n, this.detail = a, this.uri = r, this.range = s, this.selectionRange = o;
    }
  },
  wq = class {
    constructor(e, n) {
      this.fromRanges = n, this.from = e;
    }
  },
  Lq = class {
    constructor(e, n) {
      this.fromRanges = n, this.to = e;
    }
  },
  k_ = (e => (e[e.Information = 0] = "Information", e[e.Warning = 1] = "Warning", e[e.Error = 2] = "Error", e))(k_ || {}),
  cE = class {
    constructor(e, n) {
      this.range = e, this.command = n;
    }
    get isResolved() {
      return !!this.command;
    }
  };
cE = J([Pe], cE);
var At = class {
  constructor(e, n = !1) {
    eE(this, pt), TO(this, pt, new C8(e, {
      supportThemeIcons: n
    }));
  }
  static isMarkdownString(e) {
    return e instanceof At ? !0 : e && e.appendCodeblock && e.appendMarkdown && e.appendText && e.value !== void 0;
  }
  get value() {
    return Na(this, pt).value;
  }
  set value(e) {
    Na(this, pt).value = e;
  }
  get isTrusted() {
    return Na(this, pt).isTrusted;
  }
  set isTrusted(e) {
    Na(this, pt).isTrusted = e;
  }
  get supportThemeIcons() {
    return Na(this, pt).supportThemeIcons;
  }
  set supportThemeIcons(e) {
    Na(this, pt).supportThemeIcons = e;
  }
  get supportHtml() {
    return Na(this, pt).supportHtml;
  }
  set supportHtml(e) {
    Na(this, pt).supportHtml = e;
  }
  get baseUri() {
    return Na(this, pt).baseUri;
  }
  set baseUri(e) {
    Na(this, pt).baseUri = e;
  }
  appendText(e) {
    return Na(this, pt).appendText(e), this;
  }
  appendMarkdown(e) {
    return Na(this, pt).appendMarkdown(e), this;
  }
  appendCodeblock(e, n) {
    return Na(this, pt).appendCodeblock(n ?? "", e), this;
  }
};
pt = new WeakMap(), At = J([Pe], At);
var hO = class {
  constructor(e, n) {
    this.label = e, this.documentation = n;
  }
};
hO = J([Pe], hO);
var fO = class {
  constructor(e, n) {
    this.label = e, this.documentation = n, this.parameters = [];
  }
};
fO = J([Pe], fO);
var EO = class {
  constructor() {
    this.activeSignature = 0, this.activeParameter = 0, this.signatures = [];
  }
};
EO = J([Pe], EO);
var Gq = (e => (e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange", e))(Gq || {}),
  xq = (e => (e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter", e))(xq || {}),
  dE = class {
    constructor(e) {
      this.value = e;
    }
  };
dE = J([Pe], dE);
var uE = class {
  constructor(e, n, a) {
    this.position = e, this.label = n, this.kind = a;
  }
};
uE = J([Pe], uE);
var v_ = (e => (e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", e))(v_ || {}),
  Le = (e => (e[e.Text = 0] = "Text", e[e.Method = 1] = "Method", e[e.Function = 2] = "Function", e[e.Constructor = 3] = "Constructor", e[e.Field = 4] = "Field", e[e.Variable = 5] = "Variable", e[e.Class = 6] = "Class", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Unit = 10] = "Unit", e[e.Value = 11] = "Value", e[e.Enum = 12] = "Enum", e[e.Keyword = 13] = "Keyword", e[e.Snippet = 14] = "Snippet", e[e.Color = 15] = "Color", e[e.File = 16] = "File", e[e.Reference = 17] = "Reference", e[e.Folder = 18] = "Folder", e[e.EnumMember = 19] = "EnumMember", e[e.Constant = 20] = "Constant", e[e.Struct = 21] = "Struct", e[e.Event = 22] = "Event", e[e.Operator = 23] = "Operator", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e))(Le || {}),
  pE = (e => (e[e.Deprecated = 1] = "Deprecated", e))(pE || {}),
  _E = class {
    constructor(e, n) {
      this.label = e, this.kind = n;
    }
    toJSON() {
      return {
        label: this.label,
        kind: this.kind && Le[this.kind],
        detail: this.detail,
        documentation: this.documentation,
        sortText: this.sortText,
        filterText: this.filterText,
        preselect: this.preselect,
        insertText: this.insertText,
        textEdit: this.textEdit
      };
    }
  };
_E = J([Pe], _E);
var dd = class {
  constructor(e = [], n = !1) {
    this.items = e, this.isIncomplete = n;
  }
};
dd = J([Pe], dd);
var RO = class {
  constructor(e, n, a) {
    this.insertText = e, this.range = n, this.command = a;
  }
};
RO = J([Pe], RO);
var SO = class {
  constructor(e) {
    this.commands = void 0, this.suppressSuggestions = void 0, this.items = e;
  }
};
SO = J([Pe], SO);
var ud = (e => (e[e.Unknown = 0] = "Unknown", e[e.Word = 1] = "Word", e[e.Line = 2] = "Line", e[e.Suggest = 3] = "Suggest", e))(ud || {}),
  TE = (e => (e[e.Active = -1] = "Active", e[e.Beside = -2] = "Beside", e[e.One = 1] = "One", e[e.Two = 2] = "Two", e[e.Three = 3] = "Three", e[e.Four = 4] = "Four", e[e.Five = 5] = "Five", e[e.Six = 6] = "Six", e[e.Seven = 7] = "Seven", e[e.Eight = 8] = "Eight", e[e.Nine = 9] = "Nine", e))(TE || {}),
  im = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(im || {});
function mNe(e, n) {
  return `${Dn.toKey(e)}.${n}`;
}
var Bs = (e => (e[e.Off = 0] = "Off", e[e.On = 1] = "On", e[e.Relative = 2] = "Relative", e[e.Interval = 3] = "Interval", e))(Bs || {}),
  h_ = (e => (e[e.Manual = 1] = "Manual", e[e.AfterDelay = 2] = "AfterDelay", e[e.FocusOut = 3] = "FocusOut", e))(h_ || {}),
  yO = (e => (e[e.Default = 0] = "Default", e[e.InCenter = 1] = "InCenter", e[e.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", e[e.AtTop = 3] = "AtTop", e))(yO || {}),
  f_ = (e => (e[e.Keyboard = 1] = "Keyboard", e[e.Mouse = 2] = "Mouse", e[e.Command = 3] = "Command", e))(f_ || {}),
  E_ = (e => (e[e.Addition = 1] = "Addition", e[e.Deletion = 2] = "Deletion", e[e.Modification = 3] = "Modification", e))(E_ || {}),
  gE = (e => (e[e.Undo = 1] = "Undo", e[e.Redo = 2] = "Redo", e))(gE || {}),
  pd = (e => (e[e.OpenOpen = 0] = "OpenOpen", e[e.ClosedClosed = 1] = "ClosedClosed", e[e.OpenClosed = 2] = "OpenClosed", e[e.ClosedOpen = 3] = "ClosedOpen", e))(pd || {});
(e => {
  function n(a) {
    switch (a) {
      case "keyboard":
        return 1;
      case "mouse":
        return 2;
      case "api":
      case "code.jump":
      case "code.navigation":
        return 3;
    }
  }
  e.fromValue = n;
})(f_ || (f_ = {}));
var R_ = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(R_ || {});
(e => {
  function n(a) {
    switch (a) {
      case 0:
        return "other";
      case 1:
        return "comment";
      case 2:
        return "string";
      case 3:
        return "regex";
    }
    return "other";
  }
  e.toString = n;
})(R_ || (R_ = {}));
var kE = class {
  constructor(e, n) {
    if (n && !A.isUri(n)) throw Ze("target");
    if (!Be.isRange(e) || e.isEmpty) throw Ze("range");
    this.range = e, this.target = n;
  }
};
kE = J([Pe], kE);
var _d = class {
  constructor(e, n, a, r) {
    this.red = e, this.green = n, this.blue = a, this.alpha = r;
  }
};
_d = J([Pe], _d);
var vE = class {
  constructor(e, n) {
    if (n && !(n instanceof _d)) throw Ze("color");
    if (!Be.isRange(e) || e.isEmpty) throw Ze("range");
    this.range = e, this.color = n;
  }
};
vE = J([Pe], vE);
var hE = class {
  constructor(e) {
    if (!e || typeof e != "string") throw Ze("label");
    this.label = e;
  }
};
hE = J([Pe], hE);
var Bq = (e => (e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Information = 2] = "Information", e))(Bq || {}),
  Fq = (e => (e[e.Unknown = 0] = "Unknown", e[e.Shutdown = 1] = "Shutdown", e[e.Process = 2] = "Process", e[e.User = 3] = "User", e[e.Extension = 4] = "Extension", e))(Fq || {}),
  fE = (e => (e[e.Low = 0] = "Low", e[e.Medium = 1] = "Medium", e[e.High = 2] = "High", e))(fE || {}),
  qq = (e => (e[e.Sh = 1] = "Sh", e[e.Bash = 2] = "Bash", e[e.Fish = 3] = "Fish", e[e.Csh = 4] = "Csh", e[e.Ksh = 5] = "Ksh", e[e.Zsh = 6] = "Zsh", e[e.CommandPrompt = 7] = "CommandPrompt", e[e.GitBash = 8] = "GitBash", e[e.PowerShell = 9] = "PowerShell", e[e.Python = 10] = "Python", e[e.Julia = 11] = "Julia", e[e.NuShell = 12] = "NuShell", e[e.Node = 13] = "Node", e))(qq || {}),
  cNe = class {
    constructor(e, n, a) {
      if (this.startIndex = e, this.length = n, this.tooltip = a, typeof e != "number" || e < 0) throw Ze("startIndex");
      if (typeof n != "number" || n < 1) throw Ze("length");
      if (a !== void 0 && typeof a != "string") throw Ze("tooltip");
    }
  },
  dNe = class {
    constructor(e) {
      this.uri = e;
    }
  },
  uNe = class {
    constructor(e) {
      this.terminalCommand = e;
    }
  },
  Hq = (e => (e[e.Panel = 1] = "Panel", e[e.Editor = 2] = "Editor", e))(Hq || {}),
  pNe = class {
    constructor(e) {
      if (this.options = e, typeof e != "object") throw Ze("options");
    }
  },
  Vq = (e => (e[e.File = 0] = "File", e[e.Folder = 1] = "Folder", e[e.Method = 2] = "Method", e[e.Alias = 3] = "Alias", e[e.Argument = 4] = "Argument", e[e.Option = 5] = "Option", e[e.OptionValue = 6] = "OptionValue", e[e.Flag = 7] = "Flag", e))(Vq || {}),
  _Ne = class {
    constructor(e, n, a, r, s, o, i, l, m) {
      this.label = e, this.icon = n, this.detail = a, this.documentation = r, this.isFile = s, this.isDirectory = o, this.isKeyword = i, this.replacementIndex = l ?? 0, this.replacementLength = m ?? 0;
    }
  },
  TNe = class {
    constructor(e, n) {
      this.items = e ?? [], this.resourceRequestConfig = n;
    }
  },
  Wq = (e => (e[e.Always = 1] = "Always", e[e.Silent = 2] = "Silent", e[e.Never = 3] = "Never", e))(Wq || {}),
  Kq = (e => (e.Changed = "changed", e.ProcessStarted = "processStarted", e.ProcessEnded = "processEnded", e.Terminated = "terminated", e.Start = "start", e.AcquiredInput = "acquiredInput", e.DependsOnStarted = "dependsOnStarted", e.Active = "active", e.Inactive = "inactive", e.End = "end", e.ProblemMatcherStarted = "problemMatcherStarted", e.ProblemMatcherEnded = "problemMatcherEnded", e.ProblemMatcherFoundErrors = "problemMatcherFoundErrors", e))(Kq || {}),
  $q = (e => (e[e.Shared = 1] = "Shared", e[e.Dedicated = 2] = "Dedicated", e[e.New = 3] = "New", e))($q || {}),
  st = class {
    constructor(e, n) {
      if (this.label = n, typeof e != "string" || typeof n != "string") throw Ze("name");
      this._id = e;
    }
    static from(e) {
      switch (e) {
        case "clean":
          return st.Clean;
        case "build":
          return st.Build;
        case "rebuild":
          return st.Rebuild;
        case "test":
          return st.Test;
        default:
          return;
      }
    }
    get id() {
      return this._id;
    }
  };
st.Clean = new st("clean", "Clean"), st.Build = new st("build", "Build"), st.Rebuild = new st("rebuild", "Rebuild"), st.Test = new st("test", "Test"), st = J([Pe], st);
function zq(e) {
  let n = "";
  for (let a = 0; a < e.length; a++) n += e[a].replace(/,/g, ",,") + ",";
  return n;
}
var Td = class {
  constructor(e, n, a) {
    if (typeof e != "string") throw Ze("process");
    this._args = [], this._process = e, n !== void 0 && (Array.isArray(n) ? (this._args = n, this._options = a) : this._options = n);
  }
  get process() {
    return this._process;
  }
  set process(e) {
    if (typeof e != "string") throw Ze("process");
    this._process = e;
  }
  get args() {
    return this._args;
  }
  set args(e) {
    Array.isArray(e) || (e = []), this._args = e;
  }
  get options() {
    return this._options;
  }
  set options(e) {
    this._options = e;
  }
  computeId() {
    const e = [];
    if (e.push("process"), this._process !== void 0 && e.push(this._process), this._args && this._args.length > 0) for (const n of this._args) e.push(n);
    return zq(e);
  }
};
Td = J([Pe], Td);
var lm = class {
  constructor(e, n, a) {
    if (this._args = [], Array.isArray(n)) {
      if (!e) throw Ze("command can't be undefined or null");
      if (typeof e != "string" && typeof e.value != "string") throw Ze("command");
      this._command = e, n && (this._args = n), this._options = a;
    } else {
      if (typeof e != "string") throw Ze("commandLine");
      this._commandLine = e, this._options = n;
    }
  }
  get commandLine() {
    return this._commandLine;
  }
  set commandLine(e) {
    if (typeof e != "string") throw Ze("commandLine");
    this._commandLine = e;
  }
  get command() {
    return this._command ? this._command : "";
  }
  set command(e) {
    if (typeof e != "string" && typeof e.value != "string") throw Ze("command");
    this._command = e;
  }
  get args() {
    return this._args;
  }
  set args(e) {
    this._args = e || [];
  }
  get options() {
    return this._options;
  }
  set options(e) {
    this._options = e;
  }
  computeId() {
    const e = [];
    if (e.push("shell"), this._commandLine !== void 0 && e.push(this._commandLine), this._command !== void 0 && e.push(typeof this._command == "string" ? this._command : this._command.value), this._args && this._args.length > 0) for (const n of this._args) e.push(typeof n == "string" ? n : n.value);
    return zq(e);
  }
};
lm = J([Pe], lm);