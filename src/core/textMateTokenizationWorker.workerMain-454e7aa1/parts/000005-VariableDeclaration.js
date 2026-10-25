var _empty = "",
  _slash = "/",
  _regexp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  URI = class J {
    static isUri(t) {
      return t instanceof J ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
    }
    constructor(t, n, i, s, r, o = !1) {
      typeof t == "object" ? (this.scheme = t.scheme || _empty, this.authority = t.authority || _empty, this.path = t.path || _empty, this.query = t.query || _empty, this.fragment = t.fragment || _empty) : (this.scheme = _schemeFix(t, o), this.authority = n || _empty, this.path = _referenceResolution(this.scheme, i || _empty), this.query = s || _empty, this.fragment = r || _empty, _validateUri(this, o));
    }
    get fsPath() {
      return uriToFsPath(this, !1);
    }
    with(t) {
      if (!t) return this;
      let {
        scheme: n,
        authority: i,
        path: s,
        query: r,
        fragment: o
      } = t;
      return n === void 0 ? n = this.scheme : n === null && (n = _empty), i === void 0 ? i = this.authority : i === null && (i = _empty), s === void 0 ? s = this.path : s === null && (s = _empty), r === void 0 ? r = this.query : r === null && (r = _empty), o === void 0 ? o = this.fragment : o === null && (o = _empty), n === this.scheme && i === this.authority && s === this.path && r === this.query && o === this.fragment ? this : new Uri(n, i, s, r, o);
    }
    static parse(t, n = !1) {
      const i = _regexp.exec(t);
      return i ? new Uri(i[2] || _empty, percentDecode(i[4] || _empty), percentDecode(i[5] || _empty), percentDecode(i[7] || _empty), percentDecode(i[9] || _empty), n) : new Uri(_empty, _empty, _empty, _empty, _empty);
    }
    static file(t) {
      let n = _empty;
      if (isWindows && (t = t.replace(/\\/g, _slash)), t[0] === _slash && t[1] === _slash) {
        const i = t.indexOf(_slash, 2);
        i === -1 ? (n = t.substring(2), t = _slash) : (n = t.substring(2, i), t = t.substring(i) || _slash);
      }
      return new Uri("file", n, t, _empty, _empty);
    }
    static from(t, n) {
      return new Uri(t.scheme, t.authority, t.path, t.query, t.fragment, n);
    }
    static joinPath(t, ...n) {
      if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let i;
      return isWindows && t.scheme === "file" ? i = J.file(win32.join(uriToFsPath(t, !0), ...n)).path : i = posix.join(t.path, ...n), t.with({
        path: i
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
        if (t instanceof J) return t;
        {
          const n = new Uri(t);
          return n._formatted = t.external ?? null, n._fsPath = t._sep === _pathSepMarker ? t.fsPath ?? null : null, n;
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
function encodeURIComponentFast(e, t, n) {
  let i,
    s = -1;
  for (let r = 0; r < e.length; r++) {
    const o = e.charCodeAt(r);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || n && o === 91 || n && o === 93 || n && o === 58) s !== -1 && (i += encodeURIComponent(e.substring(s, r)), s = -1), i !== void 0 && (i += e.charAt(r));else {
      i === void 0 && (i = e.substr(0, r));
      const a = encodeTable[o];
      a !== void 0 ? (s !== -1 && (i += encodeURIComponent(e.substring(s, r)), s = -1), i += a) : s === -1 && (s = r);
    }
  }
  return s !== -1 && (i += encodeURIComponent(e.substring(s))), i !== void 0 ? i : e;
}
function encodeURIComponentMinimal(e) {
  let t;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    i === 35 || i === 63 ? (t === void 0 && (t = e.substr(0, n)), t += encodeTable[i]) : t !== void 0 && (t += e[n]);
  }
  return t !== void 0 ? t : e;
}
function uriToFsPath(e, t) {
  let n;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? n = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? n = e.path.substr(1) : n = e.path[1].toLowerCase() + e.path.substr(2) : n = e.path, isWindows && (n = n.replace(/\//g, "\\")), n;
}
function _asFormatted(e, t) {
  const n = t ? encodeURIComponentMinimal : encodeURIComponentFast;
  let i = "",
    {
      scheme: s,
      authority: r,
      path: o,
      query: a,
      fragment: l
    } = e;
  if (s && (i += s, i += ":"), (r || s === "file") && (i += _slash, i += _slash), r) {
    let u = r.indexOf("@");
    if (u !== -1) {
      const d = r.substr(0, u);
      r = r.substr(u + 1), u = d.lastIndexOf(":"), u === -1 ? i += n(d, !1, !1) : (i += n(d.substr(0, u), !1, !1), i += ":", i += n(d.substr(u + 1), !1, !0)), i += "@";
    }
    r = r.toLowerCase(), u = r.lastIndexOf(":"), u === -1 ? i += n(r, !1, !0) : (i += n(r.substr(0, u), !1, !0), i += r.substr(u));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const u = o.charCodeAt(1);
      u >= 65 && u <= 90 && (o = `/${String.fromCharCode(u + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const u = o.charCodeAt(0);
      u >= 65 && u <= 90 && (o = `${String.fromCharCode(u + 32)}:${o.substr(2)}`);
    }
    i += n(o, !0, !1);
  }
  return a && (i += "?", i += n(a, !1, !1)), l && (i += "#", i += t ? l : encodeURIComponentFast(l, !1, !1)), i;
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
  const n = e.length,
    i = e.charCodeAt(0);
  if (isPathSeparator2(i)) {
    if (isPathSeparator2(e.charCodeAt(1)) && !isPathSeparator2(e.charCodeAt(2))) {
      let r = 3;
      const o = r;
      for (; r < n && !isPathSeparator2(e.charCodeAt(r)); r++);
      if (o !== r && !isPathSeparator2(e.charCodeAt(r + 1))) {
        for (r += 1; r < n; r++) if (isPathSeparator2(e.charCodeAt(r))) return e.slice(0, r + 1).replace(/[\\/]/g, t);
      }
    }
    return t;
  } else if (isWindowsDriveLetter(i) && e.charCodeAt(1) === 58) return isPathSeparator2(e.charCodeAt(2)) ? e.slice(0, 2) + t : e.slice(0, 2);
  let s = e.indexOf("://");
  if (s !== -1) {
    for (s += 3; s < n; s++) if (isPathSeparator2(e.charCodeAt(s))) return e.slice(0, s + 1);
  }
  return "";
}
function prefixEqualCaseSensitive(e, t, n) {
  return n === 0 ? !0 : e.charCodeAt(0) !== t.charCodeAt(0) ? !1 : n === 1 ? !0 : e.charCodeAt(n - 1) !== t.charCodeAt(n - 1) ? !1 : e.startsWith(t);
}
function prefixEqualIgnoreCase(e, t, n) {
  for (let i = 0; i < n; i++) {
    let s = e.charCodeAt(i),
      r = t.charCodeAt(i);
    if (s !== r) {
      if (s >= 128 || r >= 128) return compareSubstringIgnoreCase(e, t, i, n, i, n) === 0;
      if (s >= 97 && s <= 122 && (s -= 32), r >= 97 && r <= 122 && (r -= 32), s !== r) return !1;
    }
  }
  return !0;
}
function isEqualOrParent(e, t, n, i = sep) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  const s = e.length,
    r = t.length;
  if (r > s) return !1;
  const o = i.charCodeAt(0),
    a = t.charCodeAt(r - 1) === o;
  if (r < s && !a && e.charCodeAt(r) !== o) return !1;
  if (n) {
    if (!prefixEqualIgnoreCase(e, t, r)) return !1;
  } else if (!prefixEqualCaseSensitive(e, t, r)) return !1;
  return r === s || a ? !0 : e.charCodeAt(r) === o;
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
    compare(e, t, n = !1) {
      return e === t ? 0 : compare(this.getComparisonKey(e, n), this.getComparisonKey(t, n));
    }
    isEqual(e, t, n = !1) {
      return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, n) === this.getComparisonKey(t, n);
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
    isEqualOrParent(e, t, n = !1) {
      if (e.scheme === t.scheme) {
        if (e.scheme === Schemas.file) return isEqualOrParent(originalFSPath(e), originalFSPath(t), this._ignorePathCasing(e)) && e.query === t.query && (n || e.fragment === t.fragment);
        if (isEqualAuthority(e.authority, t.authority)) return isEqualOrParent(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (n || e.fragment === t.fragment);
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
        const s = relative(originalFSPath(e), originalFSPath(t));
        return isWindows ? toSlashes(s) : s;
      }
      let n = e.path || "/";
      const i = t.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const r = Math.min(n.length, i.length); s < r && !(n.charCodeAt(s) !== i.charCodeAt(s) && n.charAt(s).toLowerCase() !== i.charAt(s).toLowerCase()); s++);
        n = i.substr(0, s) + n.substr(s);
      }
      return posix.relative(n, i);
    }
    resolvePath(e, t) {
      if (e.scheme === Schemas.file) {
        const n = URI.file(resolve(originalFSPath(e), t));
        return e.with({
          authority: n.authority,
          path: n.path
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
        const n = originalFSPath(e);
        return n.length > getRoot(n).length && n[n.length - 1] === t;
      } else {
        const n = e.path;
        return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, t = sep) {
      return hasTrailingPathSeparator(e, t) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, t = sep) {
      let n = !1;
      if (e.scheme === Schemas.file) {
        const i = originalFSPath(e);
        n = i !== void 0 && i.length === getRoot(i).length && i[i.length - 1] === t;
      } else {
        t = "/";
        const i = e.path;
        n = i.length === 1 && i.charCodeAt(i.length - 1) === 47;
      }
      return !n && !hasTrailingPathSeparator(e, t) ? e.with({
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
  function t(n) {
    const i = new Map();
    n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
      const [a, l] = o.split(":");
      a && l && i.set(a, l);
    });
    const r = n.path.substring(0, n.path.indexOf(";"));
    return r && i.set(e.META_DATA_MIME, r), i;
  }
  e.parseMetaData = t;
})(DataUri || (DataUri = {}));
var TMScopeRegistry = class {
    constructor() {
      this._scopeNameToLanguageRegistration = Object.create(null);
    }
    reset() {
      this._scopeNameToLanguageRegistration = Object.create(null);
    }
    register(e) {
      if (this._scopeNameToLanguageRegistration[e.scopeName]) {
        const t = this._scopeNameToLanguageRegistration[e.scopeName];
        isEqual(t.location, e.location) || console.warn(`Overwriting grammar scope name to file mapping for scope ${e.scopeName}.
Old grammar file: ${t.location.toString()}.
New grammar file: ${e.location.toString()}`);
      }
      this._scopeNameToLanguageRegistration[e.scopeName] = e;
    }
    getGrammarDefinition(e) {
      return this._scopeNameToLanguageRegistration[e] || null;
    }
  },
  missingTMGrammarErrorMessage = "No TM Grammar registered for this language.",
  TMGrammarFactory = class extends Disposable {
    constructor(e, t, n, i) {
      super(), this._host = e, this._initialState = n.INITIAL, this._scopeRegistry = new TMScopeRegistry(), this._injections = {}, this._injectedEmbeddedLanguages = {}, this._languageToScope = new Map(), this._grammarRegistry = this._register(new n.Registry({
        onigLib: i,
        loadGrammar: async s => {
          const r = this._scopeRegistry.getGrammarDefinition(s);
          if (!r) return this._host.logTrace(`No grammar found for scope ${s}`), null;
          const o = r.location;
          try {
            const a = await this._host.readFile(o);
            return n.parseRawGrammar(a, o.path);
          } catch (a) {
            return this._host.logError(`Unable to load and parse grammar for scope ${s} from ${o}`, a), null;
          }
        },
        getInjections: s => {
          const r = s.split(".");
          let o = [];
          for (let a = 1; a <= r.length; a++) {
            const l = r.slice(0, a).join(".");
            o = [...o, ...(this._injections[l] || [])];
          }
          return o;
        }
      }));
      for (const s of t) {
        if (this._scopeRegistry.register(s), s.injectTo) {
          for (const r of s.injectTo) {
            let o = this._injections[r];
            o || (this._injections[r] = o = []), o.push(s.scopeName);
          }
          if (s.embeddedLanguages) for (const r of s.injectTo) {
            let o = this._injectedEmbeddedLanguages[r];
            o || (this._injectedEmbeddedLanguages[r] = o = []), o.push(s.embeddedLanguages);
          }
        }
        s.language && this._languageToScope.set(s.language, s.scopeName);
      }
    }
    has(e) {
      return this._languageToScope.has(e);
    }
    setTheme(e, t) {
      this._grammarRegistry.setTheme(e, t);
    }
    getColorMap() {
      return this._grammarRegistry.getColorMap();
    }
    async createGrammar(e, t) {
      const n = this._languageToScope.get(e);
      if (typeof n != "string") throw new Error(missingTMGrammarErrorMessage);
      const i = this._scopeRegistry.getGrammarDefinition(n);
      if (!i) throw new Error(missingTMGrammarErrorMessage);
      const s = i.embeddedLanguages;
      if (this._injectedEmbeddedLanguages[n]) {
        const a = this._injectedEmbeddedLanguages[n];
        for (const l of a) for (const u of Object.keys(l)) s[u] = l[u];
      }
      const r = Object.keys(s).length > 0;
      let o;
      try {
        o = await this._grammarRegistry.loadGrammarWithConfiguration(n, t, {
          embeddedLanguages: s,
          tokenTypes: i.tokenTypes,
          balancedBracketSelectors: i.balancedBracketSelectors,
          unbalancedBracketSelectors: i.unbalancedBracketSelectors
        });
      } catch (a) {
        throw a.message && a.message.startsWith("No grammar provided for") ? new Error(missingTMGrammarErrorMessage) : a;
      }
      return {
        languageId: e,
        grammar: o,
        initialState: this._initialState,
        containsEmbeddedLanguages: r,
        sourceExtensionId: i.sourceExtensionId
      };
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
        i = "";
      return i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i;
    };
  })(),
  canASAR = !1,
  DefineCall = class {
    constructor(e, t, n) {
      this.id = e, this.dependencies = t, this.callback = n;
    }
  },
  _AMDModuleImporter = class {
    constructor() {
      this._isWebWorker = typeof self == "object" && self.constructor && self.constructor.name === "DedicatedWorkerGlobalScope", this._isRenderer = typeof document == "object", this._defineCalls = [], this._state = 1;
    }
    _initialize() {
      if (this._state === 1) {
        if (globalThis.define) {
          this._state = 3;
          return;
        }
      } else return;
      this._state = 2, globalThis.define = (t, n, i) => {
        typeof t != "string" && (i = n, n = t, t = null), (typeof n != "object" || !Array.isArray(n)) && (i = n, n = null), this._defineCalls.push(new DefineCall(t, n, i));
      }, globalThis.define.amd = !0, this._isRenderer ? this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? window.trustedTypes?.createPolicy("amdLoader", {
        createScriptURL(t) {
          if (t.startsWith(window.location.origin) || t.startsWith(`${Schemas.vscodeFileResource}://${VSCODE_AUTHORITY}`)) return t;
          throw new Error(`[trusted_script_src] Invalid script url: ${t}`);
        }
      }) : this._isWebWorker && (this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? globalThis.trustedTypes?.createPolicy("amdLoader", {
        createScriptURL(t) {
          return t;
        }
      }));
    }
    async load(t) {
      if (this._initialize(), this._state === 3) return new Promise(o => {
        const a = generateUuid();
        globalThis.define(a, [t], function (l) {
          o(l);
        });
      });
      const n = await (this._isWebWorker ? this._workerLoadScript(t) : this._isRenderer ? this._rendererLoadScript(t) : this._nodeJSLoadScript(t));
      if (!n) {
        console.warn(`Did not receive a define call from script ${t}`);
        return;
      }
      const i = {},
        s = [],
        r = [];
      if (Array.isArray(n.dependencies)) for (const o of n.dependencies) o === "exports" ? s.push(i) : r.push(o);
      if (r.length > 0) throw new Error(`Cannot resolve dependencies for script ${t}. The dependencies are: ${r.join(", ")}`);
      return typeof n.callback == "function" ? n.callback(...s) ?? i : n.callback;
    }
    _rendererLoadScript(t) {
      return new Promise((n, i) => {
        const s = document.createElement("script");
        s.setAttribute("async", "async"), s.setAttribute("type", "text/javascript");
        const r = () => {
            s.removeEventListener("load", o), s.removeEventListener("error", a);
          },
          o = l => {
            r(), n(this._defineCalls.pop());
          },
          a = l => {
            r(), i(l);
          };
        s.addEventListener("load", o), s.addEventListener("error", a), this._amdPolicy && (t = this._amdPolicy.createScriptURL(t)), s.setAttribute("src", t), window.document.getElementsByTagName("head")[0].appendChild(s);
      });
    }
    async _workerLoadScript(t) {
      return this._amdPolicy && (t = this._amdPolicy.createScriptURL(t)), await import(t), this._defineCalls.pop();
    }
    async _nodeJSLoadScript(t) {
      try {
        const n = (await import("fs")).default,
          i = (await import("vm")).default,
          s = (await import("module")).default,
          r = URI.parse(t).fsPath,
          o = n.readFileSync(r).toString(),
          a = s.wrap(o.replace(/^#!.*/, ""));
        return new i.Script(a).runInThisContext().apply(), this._defineCalls.pop();
      } catch (n) {
        throw n;
      }
    }
  };
_AMDModuleImporter.INSTANCE = new _AMDModuleImporter();
var AMDModuleImporter = _AMDModuleImporter,
  cache = new Map();
async function importAMDNodeModule(e, t, n) {
  n === void 0 && (n = !!(globalThis._VSCODE_PRODUCT_JSON ?? globalThis.vscode?.context?.configuration()?.product)?.commit);
  const i = t ? `${e}/${t}` : e;
  if (cache.has(i)) return cache.get(i);
  let s;
  if (/^\w[\w\d+.-]*:\/\//.test(i)) s = i;else {
    const l = `${canASAR && n && !isWeb ? nodeModulesAsarPath : nodeModulesPath}/${i}`;
    s = FileAccess.asBrowserUri(l).toString(!0);
  }
  const r = AMDModuleImporter.INSTANCE.load(s);
  return cache.set(i, r), r;
}
var MicrotaskDelay = Symbol("MicrotaskDelay"),
  RunOnceScheduler = class {
    constructor(e, t) {
      this.timeoutToken = -1, this.runner = e, this.timeout = t, this.timeoutHandler = this.onTimeout.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
    }
    schedule(e = this.timeout) {
      this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
    }
    get delay() {
      return this.timeout;
    }
    set delay(e) {
      this.timeout = e;
    }
    isScheduled() {
      return this.timeoutToken !== -1;
    }
    flush() {
      this.isScheduled() && (this.cancel(), this.doRun());
    }
    onTimeout() {
      this.timeoutToken = -1, this.runner && this.doRun();
    }
    doRun() {
      this.runner?.();
    }
  },
  runWhenGlobalIdle,
  _runWhenIdle;
(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? _runWhenIdle = (e, t, n) => {
    setTimeout0(() => {
      if (i) return;
      const s = Date.now() + 15;
      t(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let i = !1;
    return {
      dispose() {
        i || (i = !0);
      }
    };
  } : _runWhenIdle = (e, t, n) => {
    const i = e.requestIdleCallback(t, typeof n == "number" ? {
      timeout: n
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(i));
      }
    };
  }, runWhenGlobalIdle = (e, t) => _runWhenIdle(globalThis, e, t);
})();
var Promises;
(e => {
  async function t(i) {
    let s;
    const r = await Promise.all(i.map(o => o.then(a => a, a => {
      s || (s = a);
    })));
    if (typeof s < "u") throw s;
    return r;
  }
  e.settled = t;
  function n(i) {
    return new Promise(async (s, r) => {
      try {
        await i(s, r);
      } catch (o) {
        r(o);
      }
    });
  }
  e.withAsyncBody = n;
})(Promises || (Promises = {}));
var _AsyncIterableObject = class D {
  static fromArray(t) {
    return new D(n => {
      n.emitMany(t);
    });
  }
  static fromPromise(t) {
    return new D(async n => {
      n.emitMany(await t);
    });
  }
  static fromPromisesResolveOrder(t) {
    return new D(async n => {
      await Promise.all(t.map(async i => n.emitOne(await i)));
    });
  }
  static merge(t) {
    return new D(async n => {
      await Promise.all(t.map(async i => {
        for await (const s of i) n.emitOne(s);
      }));
    });
  }
  constructor(t, n) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = n, this._onStateChanged = new Emitter(), queueMicrotask(async () => {
      const i = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(t(i)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        i.emitOne = void 0, i.emitMany = void 0, i.reject = void 0;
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
  static map(t, n) {
    return new D(async i => {
      for await (const s of t) i.emitOne(n(s));
    });
  }
  map(t) {
    return D.map(this, t);
  }
  static filter(t, n) {
    return new D(async i => {
      for await (const s of t) n(s) && i.emitOne(s);
    });
  }
  filter(t) {
    return D.filter(this, t);
  }
  static coalesce(t) {
    return D.filter(t, n => !!n);
  }
  coalesce() {
    return D.coalesce(this);
  }
  static async toPromise(t) {
    const n = [];
    for await (const i of t) n.push(i);
    return n;
  }
  toPromise() {
    return D.toPromise(this);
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
var DebugNameData = class {
    constructor(e, t, n) {
      this.owner = e, this.debugNameSource = t, this.referenceFn = n;
    }
    getDebugName(e) {
      return getDebugName(e, this);
    }
  },
  countPerName = new Map(),
  cachedDebugName = new WeakMap();
function getDebugName(e, t) {
  const n = cachedDebugName.get(e);
  if (n) return n;
  const i = computeDebugName(e, t);
  if (i) {
    let s = countPerName.get(i) ?? 0;
    s++, countPerName.set(i, s);
    const r = s === 1 ? i : `${i}#${s}`;
    return cachedDebugName.set(e, r), r;
  }
}
function computeDebugName(e, t) {
  const n = cachedDebugName.get(e);
  if (n) return n;
  const i = t.owner ? formatOwner(t.owner) + "." : "";
  let s;
  const r = t.debugNameSource;
  if (r !== void 0) if (typeof r == "function") {
    if (s = r(), s !== void 0) return i + s;
  } else return i + r;
  const o = t.referenceFn;
  if (o !== void 0 && (s = getFunctionName(o), s !== void 0)) return i + s;
  if (t.owner !== void 0) {
    const a = findKey(t.owner, e);
    if (a !== void 0) return i + a;
  }
}
function findKey(e, t) {
  for (const n in e) if (e[n] === t) return n;
}
var countPerClassName = new Map(),
  ownerId = new WeakMap();
function formatOwner(e) {
  const t = ownerId.get(e);
  if (t) return t;
  const n = getClassName(e) ?? "Object";
  let i = countPerClassName.get(n) ?? 0;
  i++, countPerClassName.set(n, i);
  const s = i === 1 ? n : `${n}#${i}`;
  return ownerId.set(e, s), s;
}
function getClassName(e) {
  const t = e.constructor;
  if (t) return t.name === "Object" ? void 0 : t.name;
}
function getFunctionName(e) {
  const t = e.toString(),
    i = /\/\*\*\s*@description\s*([^*]*)\*\//.exec(t);
  return (i ? i[1] : void 0)?.trim();
}
var strictEquals = (e, t) => e === t,
  globalObservableLogger;
function addLogger(e) {
  globalObservableLogger ? globalObservableLogger instanceof ComposedLogger ? globalObservableLogger.loggers.push(e) : globalObservableLogger = new ComposedLogger([globalObservableLogger, e]) : globalObservableLogger = e;
}
function getLogger() {
  return globalObservableLogger;
}
var globalObservableLoggerFn = void 0;
function setLogObservableFn(e) {
  globalObservableLoggerFn = e;
}
function logObservable(e) {
  globalObservableLoggerFn && globalObservableLoggerFn(e);
}
var ComposedLogger = class {
    constructor(e) {
      this.loggers = e;
    }
    handleObservableCreated(e) {
      for (const t of this.loggers) t.handleObservableCreated(e);
    }
    handleOnListenerCountChanged(e, t) {
      for (const n of this.loggers) n.handleOnListenerCountChanged(e, t);
    }
    handleObservableUpdated(e, t) {
      for (const n of this.loggers) n.handleObservableUpdated(e, t);
    }
    handleAutorunCreated(e) {
      for (const t of this.loggers) t.handleAutorunCreated(e);
    }
    handleAutorunDisposed(e) {
      for (const t of this.loggers) t.handleAutorunDisposed(e);
    }
    handleAutorunDependencyChanged(e, t, n) {
      for (const i of this.loggers) i.handleAutorunDependencyChanged(e, t, n);
    }
    handleAutorunStarted(e) {
      for (const t of this.loggers) t.handleAutorunStarted(e);
    }
    handleAutorunFinished(e) {
      for (const t of this.loggers) t.handleAutorunFinished(e);
    }
    handleDerivedDependencyChanged(e, t, n) {
      for (const i of this.loggers) i.handleDerivedDependencyChanged(e, t, n);
    }
    handleDerivedCleared(e) {
      for (const t of this.loggers) t.handleDerivedCleared(e);
    }
    handleBeginTransaction(e) {
      for (const t of this.loggers) t.handleBeginTransaction(e);
    }
    handleEndTransaction(e) {
      for (const t of this.loggers) t.handleEndTransaction(e);
    }
  },
  _recomputeInitiallyAndOnChange;
function _setRecomputeInitiallyAndOnChange(e) {
  _recomputeInitiallyAndOnChange = e;
}
var _keepObserved;
function _setKeepObserved(e) {
  _keepObserved = e;
}
var _derived;
function _setDerivedOpts(e) {
  _derived = e;
}
var ConvenientObservable = class {
    get TChange() {
      return null;
    }
    reportChanges() {
      this.get();
    }
    read(e) {
      return e ? e.readObservable(this) : this.get();
    }
    map(e, t) {
      const n = t === void 0 ? void 0 : e,
        i = t === void 0 ? e : t;
      return _derived({
        owner: n,
        debugName: () => {
          const s = getFunctionName(i);
          if (s !== void 0) return s;
          const o = /^\s*\(?\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*\)?\s*=>\s*\1(?:\??)\.([a-zA-Z_$][a-zA-Z_$0-9]*)\s*$/.exec(i.toString());
          if (o) return `${this.debugName}.${o[2]}`;
          if (!n) return `${this.debugName} (mapped)`;
        },
        debugReferenceFn: i
      }, s => i(this.read(s), s));
    }
    flatten() {
      return _derived({
        owner: void 0,
        debugName: () => `${this.debugName} (flattened)`
      }, e => this.read(e).read(e));
    }
    recomputeInitiallyAndOnChange(e, t) {
      return e.add(_recomputeInitiallyAndOnChange(this, t)), this;
    }
    keepObserved(e) {
      return e.add(_keepObserved(this)), this;
    }
    get debugValue() {
      return this.get();
    }
  },
  BaseObservable = class extends ConvenientObservable {
    constructor() {
      super(), this._observers = new Set(), getLogger()?.handleObservableCreated(this);
    }
    addObserver(e) {
      const t = this._observers.size;
      this._observers.add(e), t === 0 && this.onFirstObserverAdded(), t !== this._observers.size && getLogger()?.handleOnListenerCountChanged(this, this._observers.size);
    }
    removeObserver(e) {
      const t = this._observers.delete(e);
      t && this._observers.size === 0 && this.onLastObserverRemoved(), t && getLogger()?.handleOnListenerCountChanged(this, this._observers.size);
    }
    onFirstObserverAdded() {}
    onLastObserverRemoved() {}
    log() {
      const e = !!getLogger();
      return logObservable(this), e || getLogger()?.handleObservableCreated(this), this;
    }
    debugGetObservers() {
      return this._observers;
    }
  };
function transaction(e, t) {
  const n = new TransactionImpl(e, t);
  try {
    e(n);
  } finally {
    n.finish();
  }
}
function subtransaction(e, t, n) {
  e ? t(e) : transaction(t, n);
}
var TransactionImpl = class {
  constructor(e, t) {
    this._fn = e, this._getDebugName = t, this._updatingObservers = [], getLogger()?.handleBeginTransaction(this);
  }
  getDebugName() {
    return this._getDebugName ? this._getDebugName() : getFunctionName(this._fn);
  }
  updateObserver(e, t) {
    if (!this._updatingObservers) {
      handleBugIndicatingErrorRecovery("Transaction already finished!"), transaction(n => {
        n.updateObserver(e, t);
      });
      return;
    }
    this._updatingObservers.push({
      observer: e,
      observable: t
    }), e.beginUpdate(t);
  }
  finish() {
    const e = this._updatingObservers;
    if (!e) {
      handleBugIndicatingErrorRecovery("transaction.finish() has already been called!");
      return;
    }
    for (let t = 0; t < e.length; t++) {
      const {
        observer: n,
        observable: i
      } = e[t];
      n.endUpdate(i);
    }
    this._updatingObservers = null, getLogger()?.handleEndTransaction(this);
  }
  debugGetUpdatingObservers() {
    return this._updatingObservers;
  }
};
function handleBugIndicatingErrorRecovery(e) {
  const t = new Error("BugIndicatingErrorRecovery: " + e);
  onUnexpectedError(t), console.error("recovered from an error that indicates a bug", t);
}
function observableValue(e, t) {
  let n;
  return typeof e == "string" ? n = new DebugNameData(void 0, e, void 0) : n = new DebugNameData(e, void 0, void 0), new ObservableValue(n, t, strictEquals);
}