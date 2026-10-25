var _empty = "",
  _slash = "/",
  _regexp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  URI = class H {
    static isUri(t) {
      return t instanceof H ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
    }
    constructor(t, r, s, i, n, o = !1) {
      typeof t == "object" ? (this.scheme = t.scheme || _empty, this.authority = t.authority || _empty, this.path = t.path || _empty, this.query = t.query || _empty, this.fragment = t.fragment || _empty) : (this.scheme = _schemeFix(t, o), this.authority = r || _empty, this.path = _referenceResolution(this.scheme, s || _empty), this.query = i || _empty, this.fragment = n || _empty, _validateUri(this, o));
    }
    get fsPath() {
      return uriToFsPath(this, !1);
    }
    with(t) {
      if (!t) return this;
      let {
        scheme: r,
        authority: s,
        path: i,
        query: n,
        fragment: o
      } = t;
      return r === void 0 ? r = this.scheme : r === null && (r = _empty), s === void 0 ? s = this.authority : s === null && (s = _empty), i === void 0 ? i = this.path : i === null && (i = _empty), n === void 0 ? n = this.query : n === null && (n = _empty), o === void 0 ? o = this.fragment : o === null && (o = _empty), r === this.scheme && s === this.authority && i === this.path && n === this.query && o === this.fragment ? this : new Uri(r, s, i, n, o);
    }
    static parse(t, r = !1) {
      const s = _regexp.exec(t);
      return s ? new Uri(s[2] || _empty, percentDecode(s[4] || _empty), percentDecode(s[5] || _empty), percentDecode(s[7] || _empty), percentDecode(s[9] || _empty), r) : new Uri(_empty, _empty, _empty, _empty, _empty);
    }
    static file(t) {
      let r = _empty;
      if (isWindows && (t = t.replace(/\\/g, _slash)), t[0] === _slash && t[1] === _slash) {
        const s = t.indexOf(_slash, 2);
        s === -1 ? (r = t.substring(2), t = _slash) : (r = t.substring(2, s), t = t.substring(s) || _slash);
      }
      return new Uri("file", r, t, _empty, _empty);
    }
    static from(t, r) {
      return new Uri(t.scheme, t.authority, t.path, t.query, t.fragment, r);
    }
    static joinPath(t, ...r) {
      if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let s;
      return isWindows && t.scheme === "file" ? s = H.file(win32.join(uriToFsPath(t, !0), ...r)).path : s = posix.join(t.path, ...r), t.with({
        path: s
      });
    }
    toString(t = !1) {
      return _asFormatted(this, t);
    }
    toJSON() {
      return this;
    }
    static revive(t) {
      if (t) {
        if (t instanceof H) return t;
        {
          const r = new Uri(t);
          return r._formatted = t.external ?? null, r._fsPath = t._sep === _pathSepMarker ? t.fsPath ?? null : null, r;
        }
      } else return t;
    }
    [Symbol.for("debug.description")]() {
      return `URI(${this.toString()})`;
    }
  },
  _pathSepMarker = isWindows ? 1 : void 0,
  Uri = class extends URI {
    constructor() {
      super(...arguments), this._formatted = null, this._fsPath = null;
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = uriToFsPath(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? _asFormatted(this, !0) : (this._formatted || (this._formatted = _asFormatted(this, !1)), this._formatted);
    }
    toJSON() {
      const e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = _pathSepMarker), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  },
  encodeTable = {
    58: "%3A",
    47: "%2F",
    63: "%3F",
    35: "%23",
    91: "%5B",
    93: "%5D",
    64: "%40",
    33: "%21",
    36: "%24",
    38: "%26",
    39: "%27",
    40: "%28",
    41: "%29",
    42: "%2A",
    43: "%2B",
    44: "%2C",
    59: "%3B",
    61: "%3D",
    32: "%20"
  };
function encodeURIComponentFast(e, t, r) {
  let s,
    i = -1;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || r && o === 91 || r && o === 93 || r && o === 58) i !== -1 && (s += encodeURIComponent(e.substring(i, n)), i = -1), s !== void 0 && (s += e.charAt(n));else {
      s === void 0 && (s = e.substr(0, n));
      const a = encodeTable[o];
      a !== void 0 ? (i !== -1 && (s += encodeURIComponent(e.substring(i, n)), i = -1), s += a) : i === -1 && (i = n);
    }
  }
  return i !== -1 && (s += encodeURIComponent(e.substring(i))), s !== void 0 ? s : e;
}
function encodeURIComponentMinimal(e) {
  let t;
  for (let r = 0; r < e.length; r++) {
    const s = e.charCodeAt(r);
    s === 35 || s === 63 ? (t === void 0 && (t = e.substr(0, r)), t += encodeTable[s]) : t !== void 0 && (t += e[r]);
  }
  return t !== void 0 ? t : e;
}
function uriToFsPath(e, t) {
  let r;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? r = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? r = e.path.substr(1) : r = e.path[1].toLowerCase() + e.path.substr(2) : r = e.path, isWindows && (r = r.replace(/\//g, "\\")), r;
}
function _asFormatted(e, t) {
  const r = t ? encodeURIComponentMinimal : encodeURIComponentFast;
  let s = "",
    {
      scheme: i,
      authority: n,
      path: o,
      query: a,
      fragment: l
    } = e;
  if (i && (s += i, s += ":"), (n || i === "file") && (s += _slash, s += _slash), n) {
    let u = n.indexOf("@");
    if (u !== -1) {
      const h = n.substr(0, u);
      n = n.substr(u + 1), u = h.lastIndexOf(":"), u === -1 ? s += r(h, !1, !1) : (s += r(h.substr(0, u), !1, !1), s += ":", s += r(h.substr(u + 1), !1, !0)), s += "@";
    }
    n = n.toLowerCase(), u = n.lastIndexOf(":"), u === -1 ? s += r(n, !1, !0) : (s += r(n.substr(0, u), !1, !0), s += n.substr(u));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const u = o.charCodeAt(1);
      u >= 65 && u <= 90 && (o = `/${String.fromCharCode(u + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const u = o.charCodeAt(0);
      u >= 65 && u <= 90 && (o = `${String.fromCharCode(u + 32)}:${o.substr(2)}`);
    }
    s += r(o, !0, !1);
  }
  return a && (s += "?", s += r(a, !1, !1)), l && (s += "#", s += t ? l : encodeURIComponentFast(l, !1, !1)), s;
}
function decodeURIComponentGraceful(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + decodeURIComponentGraceful(e.substr(3)) : e;
  }
}
var _rEncodedAsHex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function percentDecode(e) {
  return e.match(_rEncodedAsHex) ? e.replace(_rEncodedAsHex, t => decodeURIComponentGraceful(t)) : e;
}
function isPathSeparator2(e) {
  return e === 47 || e === 92;
}
function toSlashes(e) {
  return e.replace(/[\\/]/g, posix.sep);
}
function toPosixPath(e) {
  return e.indexOf("/") === -1 && (e = toSlashes(e)), /^[a-zA-Z]:(\/|$)/.test(e) && (e = "/" + e), e;
}
function getRoot(e, t = posix.sep) {
  if (!e) return "";
  const r = e.length,
    s = e.charCodeAt(0);
  if (isPathSeparator2(s)) {
    if (isPathSeparator2(e.charCodeAt(1)) && !isPathSeparator2(e.charCodeAt(2))) {
      let n = 3;
      const o = n;
      for (; n < r && !isPathSeparator2(e.charCodeAt(n)); n++);
      if (o !== n && !isPathSeparator2(e.charCodeAt(n + 1))) {
        for (n += 1; n < r; n++) if (isPathSeparator2(e.charCodeAt(n))) return e.slice(0, n + 1).replace(/[\\/]/g, t);
      }
    }
    return t;
  } else if (isWindowsDriveLetter(s) && e.charCodeAt(1) === 58) return isPathSeparator2(e.charCodeAt(2)) ? e.slice(0, 2) + t : e.slice(0, 2);
  let i = e.indexOf("://");
  if (i !== -1) {
    for (i += 3; i < r; i++) if (isPathSeparator2(e.charCodeAt(i))) return e.slice(0, i + 1);
  }
  return "";
}
function prefixEqualCaseSensitive(e, t, r) {
  return r === 0 ? !0 : e.charCodeAt(0) !== t.charCodeAt(0) ? !1 : r === 1 ? !0 : e.charCodeAt(r - 1) !== t.charCodeAt(r - 1) ? !1 : e.startsWith(t);
}
function prefixEqualIgnoreCase(e, t, r) {
  for (let s = 0; s < r; s++) {
    let i = e.charCodeAt(s),
      n = t.charCodeAt(s);
    if (i !== n) {
      if (i >= 128 || n >= 128) return compareSubstringIgnoreCase(e, t, s, r, s, r) === 0;
      if (i >= 97 && i <= 122 && (i -= 32), n >= 97 && n <= 122 && (n -= 32), i !== n) return !1;
    }
  }
  return !0;
}
function isEqualOrParent(e, t, r, s = sep) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const i = e.length,
    n = t.length;
  if (n > i) return !1;
  const o = s.charCodeAt(0),
    a = t.charCodeAt(n - 1) === o;
  if (n < i && !a && e.charCodeAt(n) !== o) return !1;
  if (r) {
    if (!prefixEqualIgnoreCase(e, t, n)) return !1;
  } else if (!prefixEqualCaseSensitive(e, t, n)) return !1;
  return n === i || a ? !0 : e.charCodeAt(n) === o;
}
function isWindowsDriveLetter(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function originalFSPath(e) {
  return uriToFsPath(e, !0);
}
var ExtUri = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, t, r = !1) {
      return e === t ? 0 : compare(this.getComparisonKey(e, r), this.getComparisonKey(t, r));
    }
    isEqual(e, t, r = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, r) === this.getComparisonKey(t, r);
    }
    getComparisonKey(e, t = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: t ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, t, r = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === Schemas.file) return isEqualOrParent(originalFSPath(e), originalFSPath(t), this._ignorePathCasing(e)) && e.query === t.query && (r || e.fragment === t.fragment);
        if (isEqualAuthority(e.authority, t.authority)) return isEqualOrParent(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (r || e.fragment === t.fragment);
      }
      return !1;
    }
    joinPath(e, ...t) {
      return URI.joinPath(e, ...t);
    }
    basenameOrAuthority(e) {
      return basename2(e) || e.authority;
    }
    basename(e) {
      return posix.basename(e.path);
    }
    extname(e) {
      return posix.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let t;
      return e.scheme === Schemas.file ? t = URI.file(dirname(originalFSPath(e))).path : (t = posix.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
        path: t
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let t;
      return e.scheme === Schemas.file ? t = URI.file(normalize(originalFSPath(e))).path : t = posix.normalize(e.path), e.with({
        path: t
      });
    }
    relativePath(e, t) {
      if (e.scheme !== t.scheme || !isEqualAuthority(e.authority, t.authority)) return;
      if (e.scheme === Schemas.file) {
        const i = relative(originalFSPath(e), originalFSPath(t));
        return isWindows ? toSlashes(i) : i;
      }
      let r = e.path || "/";
      const s = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let i = 0;
        for (const n = Math.min(r.length, s.length); i < n && !(r.charCodeAt(i) !== s.charCodeAt(i) && r.charAt(i).toLowerCase() !== s.charAt(i).toLowerCase()); i++);
        r = s.substr(0, i) + r.substr(i);
      }
      return posix.relative(r, s);
    }
    resolvePath(e, t) {
      if (e.scheme === Schemas.file) {
        const r = URI.file(resolve(originalFSPath(e), t));
        return e.with({
          authority: r.authority,
          path: r.path
        });
      }
      return t = toPosixPath(t), e.with({
        path: posix.resolve(e.path, t)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, t) {
      return e === t || e !== void 0 && t !== void 0 && equalsIgnoreCase(e, t);
    }
    hasTrailingPathSeparator(e, t = sep) {
      if (e.scheme === Schemas.file) {
        const r = originalFSPath(e);
        return r.length > getRoot(r).length && r[r.length - 1] === t;
      } else {
        const r = e.path;
        return r.length > 1 && r.charCodeAt(r.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = sep) {
      return hasTrailingPathSeparator(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = sep) {
      let r = !1;
      if (e.scheme === Schemas.file) {
        const s = originalFSPath(e);
        r = s !== void 0 && s.length === getRoot(s).length && s[s.length - 1] === t;
      } else {
        t = "/";
        const s = e.path;
        r = s.length === 1 && s.charCodeAt(s.length - 1) === 47;
      }
      return !r && !hasTrailingPathSeparator(e, t) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  extUri = new ExtUri(() => !1),
  extUriBiasedIgnorePathCase = new ExtUri(e => e.scheme === Schemas.file ? !isLinux : !0),
  extUriIgnorePathCase = new ExtUri(e => !0),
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
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function t(r) {
    const s = new Map();
    r.path.substring(r.path.indexOf(";") + 1, r.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, l] = o.split(":");
      a && l && s.set(a, l);
    });
    const n = r.path.substring(0, r.path.indexOf(";"));
    return n && s.set(e.META_DATA_MIME, n), s;
  }
  e.parseMetaData = t;
})(DataUri || (DataUri = {}));
var Position = class O {
    constructor(t, r) {
      this.lineNumber = t, this.column = r;
    }
    with(t = this.lineNumber, r = this.column) {
      return t === this.lineNumber && r === this.column ? this : new O(t, r);
    }
    delta(t = 0, r = 0) {
      return this.with(Math.max(1, this.lineNumber + t), Math.max(1, this.column + r));
    }
    equals(t) {
      return O.equals(this, t);
    }
    static equals(t, r) {
      return !t && !r ? !0 : !!t && !!r && t.lineNumber === r.lineNumber && t.column === r.column;
    }
    isBefore(t) {
      return O.isBefore(this, t);
    }
    static isBefore(t, r) {
      return t.lineNumber < r.lineNumber ? !0 : r.lineNumber < t.lineNumber ? !1 : t.column < r.column;
    }
    isBeforeOrEqual(t) {
      return O.isBeforeOrEqual(this, t);
    }
    static isBeforeOrEqual(t, r) {
      return t.lineNumber < r.lineNumber ? !0 : r.lineNumber < t.lineNumber ? !1 : t.column <= r.column;
    }
    static compare(t, r) {
      const s = t.lineNumber | 0,
        i = r.lineNumber | 0;
      if (s === i) {
        const n = t.column | 0,
          o = r.column | 0;
        return n - o;
      }
      return s - i;
    }
    clone() {
      return new O(this.lineNumber, this.column);
    }
    toString() {
      return "(" + this.lineNumber + "," + this.column + ")";
    }
    static lift(t) {
      return new O(t.lineNumber, t.column);
    }
    static isIPosition(t) {
      return t && typeof t.lineNumber == "number" && typeof t.column == "number";
    }
    toJSON() {
      return {
        lineNumber: this.lineNumber,
        column: this.column
      };
    }
  },
  Range = class A {
    constructor(t, r, s, i) {
      let n, o, a, l;
      t == null || typeof t == "number" || Number.isNaN(t) ? (n = t, o = r, a = s, l = i) : "startLineNumber" in t && "startColumn" in t ? (n = t.startLineNumber, o = t.startColumn, a = t.endLineNumber, l = t.endColumn) : (n = t.startLineNumber, o = 1, a = t.endLineNumberExclusive, l = 1), n > a || n === a && o > l ? (this.startLineNumber = a, this.startColumn = l, this.endLineNumber = n, this.endColumn = o) : (this.startLineNumber = n, this.startColumn = o, this.endLineNumber = a, this.endColumn = l);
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
      return A.isEmpty(this);
    }
    static isEmpty(t) {
      return t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn;
    }
    containsPosition(t) {
      return A.containsPosition(this, t);
    }
    static containsPosition(t, r) {
      return !(r.lineNumber < t.startLineNumber || r.lineNumber > t.endLineNumber || r.lineNumber === t.startLineNumber && r.column < t.startColumn || r.lineNumber === t.endLineNumber && r.column > t.endColumn);
    }
    static strictContainsPosition(t, r) {
      return !(r.lineNumber < t.startLineNumber || r.lineNumber > t.endLineNumber || r.lineNumber === t.startLineNumber && r.column <= t.startColumn || r.lineNumber === t.endLineNumber && r.column >= t.endColumn);
    }
    containsRange(t) {
      return A.containsRange(this, t);
    }
    static containsRange(t, r) {
      return !(r.startLineNumber < t.startLineNumber || r.endLineNumber < t.startLineNumber || r.startLineNumber > t.endLineNumber || r.endLineNumber > t.endLineNumber || r.startLineNumber === t.startLineNumber && r.startColumn < t.startColumn || r.endLineNumber === t.endLineNumber && r.endColumn > t.endColumn);
    }
    strictContainsRange(t) {
      return A.strictContainsRange(this, t);
    }
    static strictContainsRange(t, r) {
      return !(r.startLineNumber < t.startLineNumber || r.endLineNumber < t.startLineNumber || r.startLineNumber > t.endLineNumber || r.endLineNumber > t.endLineNumber || r.startLineNumber === t.startLineNumber && r.startColumn <= t.startColumn || r.endLineNumber === t.endLineNumber && r.endColumn >= t.endColumn);
    }
    plusRange(t) {
      return A.plusRange(this, t);
    }
    static getRangeAbove(t, r) {
      const s = Math.max(t.startLineNumber - r, 1),
        i = t.startLineNumber;
      return new A(s, t.startColumn, i, t.startColumn);
    }
    static getRangeOnBelow(t, r, s) {
      const i = t.endLineNumber,
        n = Math.min(t.endLineNumber + r, s);
      return new A(i, t.endColumn, n, t.endColumn);
    }
    static getExtendedRange(t, r, s) {
      const i = Math.max(t.startLineNumber - r, 0),
        n = Math.min(t.endLineNumber + r, s);
      return new A(i, t.startColumn, n, t.endColumn);
    }
    static plusRange(t, r) {
      let s, i, n, o;
      return r.startLineNumber < t.startLineNumber ? (s = r.startLineNumber, i = r.startColumn) : r.startLineNumber === t.startLineNumber ? (s = r.startLineNumber, i = Math.min(r.startColumn, t.startColumn)) : (s = t.startLineNumber, i = t.startColumn), r.endLineNumber > t.endLineNumber ? (n = r.endLineNumber, o = r.endColumn) : r.endLineNumber === t.endLineNumber ? (n = r.endLineNumber, o = Math.max(r.endColumn, t.endColumn)) : (n = t.endLineNumber, o = t.endColumn), new A(s, i, n, o);
    }
    intersectRanges(t) {
      return A.intersectRanges(this, t);
    }
    static intersectRanges(t, r) {
      let s = t.startLineNumber,
        i = t.startColumn,
        n = t.endLineNumber,
        o = t.endColumn;
      const a = r.startLineNumber,
        l = r.startColumn,
        u = r.endLineNumber,
        h = r.endColumn;
      return s < a ? (s = a, i = l) : s === a && (i = Math.max(i, l)), n > u ? (n = u, o = h) : n === u && (o = Math.min(o, h)), s > n || s === n && i > o ? null : new A(s, i, n, o);
    }
    static inverseEditRange(t, r) {
      return {
        startLineNumber: t.startLineNumber,
        startColumn: t.startColumn,
        endLineNumber: t.startLineNumber + r.split(`
`).length - 1,
        endColumn: r.lastIndexOf(`
`) === -1 ? t.startColumn + r.length : r.length - r.lastIndexOf(`
`)
      };
    }
    whereIs(t) {
      return t.endLineNumber < this.startLineNumber || t.endLineNumber === this.startLineNumber && t.endColumn <= this.startColumn ? "before" : t.startLineNumber > this.endLineNumber || t.startLineNumber === this.endLineNumber && t.startColumn >= this.endColumn ? "after" : "overlapping";
    }
    static rangeAfterEdit(t, r) {
      const s = A.lift(t).whereIs(r.range);
      switch (s) {
        case "overlapping":
          throw new Error("Range is overlapping. The range after edit is ambiguous.");
        case "after":
          return t;
        case "before":
          {
            const i = r.text.split(`
`).length - 1 - (r.range.endLineNumber - r.range.startLineNumber);
            if (r.range.endLineNumber < t.startLineNumber) return {
              startLineNumber: t.startLineNumber + i,
              startColumn: t.startColumn,
              endLineNumber: t.endLineNumber + i,
              endColumn: t.endColumn
            };
            {
              const n = r.text.lastIndexOf(`
`) === -1 ? r.text.length : r.text.length - r.text.lastIndexOf(`
`) - 1,
                o = r.range.startLineNumber === r.range.endLineNumber ? r.range.endColumn - r.range.startColumn : r.range.endColumn - 1,
                a = n - o;
              return {
                startLineNumber: t.startLineNumber + i,
                startColumn: t.startColumn + a,
                endLineNumber: t.endLineNumber + i,
                endColumn: t.startLineNumber === t.endLineNumber ? t.endColumn + a : t.endColumn
              };
            }
          }
        default:
          {
            const i = s;
            return t;
          }
      }
    }
    equalsRange(t) {
      return A.equalsRange(this, t);
    }
    static equalsRange(t, r) {
      return !t && !r ? !0 : !!t && !!r && t.startLineNumber === r.startLineNumber && t.startColumn === r.startColumn && t.endLineNumber === r.endLineNumber && t.endColumn === r.endColumn;
    }
    getEndPosition() {
      return A.getEndPosition(this);
    }
    static getEndPosition(t) {
      return new Position(t.endLineNumber, t.endColumn);
    }
    getStartPosition() {
      return A.getStartPosition(this);
    }
    static getStartPosition(t) {
      return new Position(t.startLineNumber, t.startColumn);
    }
    toString() {
      return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
    }
    setEndPosition(t, r) {
      return new A(this.startLineNumber, this.startColumn, t, r);
    }
    setStartPosition(t, r) {
      return new A(t, r, this.endLineNumber, this.endColumn);
    }
    collapseToStart() {
      return A.collapseToStart(this);
    }
    static collapseToStart(t) {
      return new A(t.startLineNumber, t.startColumn, t.startLineNumber, t.startColumn);
    }
    collapseToEnd() {
      return A.collapseToEnd(this);
    }
    static collapseToEnd(t) {
      return new A(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn);
    }
    delta(t) {
      return new A(this.startLineNumber + t, this.startColumn, this.endLineNumber + t, this.endColumn);
    }
    isSingleLine() {
      return this.startLineNumber === this.endLineNumber;
    }
    static fromPositions(t, r = t) {
      return new A(t.lineNumber, t.column, r.lineNumber, r.column);
    }
    static lift(t) {
      return t ? new A(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : null;
    }
    static isIRange(t) {
      return t && typeof t.startLineNumber == "number" && typeof t.startColumn == "number" && typeof t.endLineNumber == "number" && typeof t.endColumn == "number";
    }
    static areIntersectingOrTouching(t, r) {
      return !(t.endLineNumber < r.startLineNumber || t.endLineNumber === r.startLineNumber && t.endColumn < r.startColumn || r.endLineNumber < t.startLineNumber || r.endLineNumber === t.startLineNumber && r.endColumn < t.startColumn);
    }
    static areIntersecting(t, r) {
      return !(t.endLineNumber < r.startLineNumber || t.endLineNumber === r.startLineNumber && t.endColumn <= r.startColumn || r.endLineNumber < t.startLineNumber || r.endLineNumber === t.startLineNumber && r.endColumn <= t.startColumn);
    }
    static areOnlyIntersecting(t, r) {
      return !(t.endLineNumber < r.startLineNumber - 1 || t.endLineNumber === r.startLineNumber && t.endColumn < r.startColumn - 1 || r.endLineNumber < t.startLineNumber - 1 || r.endLineNumber === t.startLineNumber && r.endColumn < t.startColumn - 1);
    }
    static compareRangesUsingStarts(t, r) {
      if (t && r) {
        const n = t.startLineNumber | 0,
          o = r.startLineNumber | 0;
        if (n === o) {
          const a = t.startColumn | 0,
            l = r.startColumn | 0;
          if (a === l) {
            const u = t.endLineNumber | 0,
              h = r.endLineNumber | 0;
            if (u === h) {
              const c = t.endColumn | 0,
                _ = r.endColumn | 0;
              return c - _;
            }
            return u - h;
          }
          return a - l;
        }
        return n - o;
      }
      return (t ? 1 : 0) - (r ? 1 : 0);
    }
    static compareRangesUsingEnds(t, r) {
      return t.endLineNumber === r.endLineNumber ? t.endColumn === r.endColumn ? t.startLineNumber === r.startLineNumber ? t.startColumn - r.startColumn : t.startLineNumber - r.startLineNumber : t.endColumn - r.endColumn : t.endLineNumber - r.endLineNumber;
    }
    static spansMultipleLines(t) {
      return t.endLineNumber > t.startLineNumber;
    }
    toJSON() {
      return this;
    }
  },
  MicrotaskDelay = Symbol("MicrotaskDelay"),
  runWhenGlobalIdle,
  _runWhenIdle;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? _runWhenIdle = (e, t, r) => {
    setTimeout0(() => {
      if (s) return;
      const i = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, i - Date.now());
        }
      }));
    });
    let s = !1;
    return {
      dispose() {
        s || (s = !0);
      }
    };
  } : _runWhenIdle = (e, t, r) => {
    const s = e.requestIdleCallback(t, typeof r == "number" ? {
      timeout: r
    } : void 0);
    let i = !1;
    return {
      dispose() {
        i || (i = !0, e.cancelIdleCallback(s));
      }
    };
  }, runWhenGlobalIdle = (e, t) => _runWhenIdle(globalThis, e, t);
})();
var Promises;
(e => {
  async function t(s) {
    let i;
    const n = await Promise.all(s.map(o => o.then(a => a, a => {
      i || (i = a);
    })));
    if (typeof i < "u") throw i;
    return n;
  }
  e.settled = t;
  function r(s) {
    return new Promise(async (i, n) => {
      try {
        await s(i, n);
      } catch (o) {
        n(o);
      }
    });
  }
  e.withAsyncBody = r;
})(Promises || (Promises = {}));
var _AsyncIterableObject = class R {
  static fromArray(t) {
    return new R(r => {
      r.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new R(async r => {
      r.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new R(async r => {
      await Promise.all(t.map(async s => r.emitOne(await s)));
    });
  }
  static merge(t) {
    return new R(async r => {
      await Promise.all(t.map(async s => {
        for await (const i of s) r.emitOne(i);
      }));
    });
  }
  constructor(t, r) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = r, this._onStateChanged = new Emitter(), queueMicrotask(async () => {
      const s = {
        emitOne: i => this.emitOne(i),
        emitMany: i => this.emitMany(i),
        reject: i => this.reject(i)
      };
      try {
        await Promise.resolve(t(s)), this.resolve();
      } catch (i) {
        this.reject(i);
      } finally {
        s.emitOne = void 0, s.emitMany = void 0, s.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let t = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (t < this._results.length) return {
            done: !1,
            value: this._results[t++]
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
  static map(t, r) {
    return new R(async s => {
      for await (const i of t) s.emitOne(r(i));
    });
  }
  map(t) {
    return R.map(this, t);
  }
  static filter(t, r) {
    return new R(async s => {
      for await (const i of t) r(i) && s.emitOne(i);
    });
  }
  filter(t) {
    return R.filter(this, t);
  }
  static coalesce(t) {
    return R.filter(t, r => !!r);
  }
  coalesce() {
    return R.coalesce(this);
  }
  static async toPromise(t) {
    const r = [];
    for await (const s of t) r.push(s);
    return r;
  }
  toPromise() {
    return R.toPromise(this);
  }
  emitOne(t) {
    this._state === 0 && (this._results.push(t), this._onStateChanged.fire());
  }
  emitMany(t) {
    this._state === 0 && (this._results = this._results.concat(t), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(t) {
    this._state === 0 && (this._state = 2, this._error = t, this._onStateChanged.fire());
  }
};
_AsyncIterableObject.EMPTY = _AsyncIterableObject.fromArray([]);
var USUAL_WORD_SEPARATORS = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
function createWordRegExp(e = "") {
  let t = "(-?\\d*\\.\\d\\w*)|([^";
  for (const r of USUAL_WORD_SEPARATORS) e.indexOf(r) >= 0 || (t += "\\" + r);
  return t += "\\s]+)", new RegExp(t, "g");
}
var DEFAULT_WORD_REGEXP = createWordRegExp();
function ensureValidWordDefinition(e) {
  let t = DEFAULT_WORD_REGEXP;
  if (e && e instanceof RegExp) if (e.global) t = e;else {
    let r = "g";
    e.ignoreCase && (r += "i"), e.multiline && (r += "m"), e.unicode && (r += "u"), t = new RegExp(e.source, r);
  }
  return t.lastIndex = 0, t;
}
var _defaultConfig = new LinkedList();
_defaultConfig.unshift({
  maxLen: 1e3,
  windowSize: 15,
  timeBudget: 150
});
function getWordAtText(e, t, r, s, i) {
  if (t = ensureValidWordDefinition(t), i || (i = Iterable.first(_defaultConfig)), r.length > i.maxLen) {
    let u = e - i.maxLen / 2;
    return u < 0 ? u = 0 : s += u, r = r.substring(u, e + i.maxLen / 2), getWordAtText(e, t, r, s, i);
  }
  const n = Date.now(),
    o = e - 1 - s;
  let a = -1,
    l = null;
  for (let u = 1; !(Date.now() - n >= i.timeBudget); u++) {
    const h = o - i.windowSize * u;
    t.lastIndex = Math.max(0, h);
    const c = _findRegexMatchEnclosingPosition(t, r, o, a);
    if (!c && l || (l = c, h <= 0)) break;
    a = h;
  }
  if (l) {
    const u = {
      word: l[0],
      startColumn: s + 1 + l.index,
      endColumn: s + 1 + l.index + l[0].length
    };
    return t.lastIndex = 0, u;
  }
  return null;
}
function _findRegexMatchEnclosingPosition(e, t, r, s) {
  let i;
  for (; i = e.exec(t);) {
    const n = i.index || 0;
    if (n <= r && e.lastIndex >= r) return i;
    if (s > 0 && n > s) return null;
  }
  return null;
}
function toUint32(e) {
  return e < 0 ? 0 : e > 4294967295 ? 4294967295 : e | 0;
}