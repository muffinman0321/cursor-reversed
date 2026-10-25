!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ceaee562-44cf-5bd1-bc57-0192381d3f8c");
  } catch (e) {}
}();
function getNLSMessages() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function getNLSLanguage() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var isPseudo = getNLSLanguage() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function _format(e, t) {
  let n;
  return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (i, s) => {
    const r = parseInt(s, 10),
      o = t[r];
    let a = i;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), isPseudo && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function localize(e, t, ...n) {
  return _format(typeof e == "number" ? lookupMessage(e, t) : t, n);
}
function lookupMessage(e, t) {
  const n = getNLSMessages()?.[e];
  if (typeof n != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return n;
}
var LANGUAGE_DEFAULT = "en",
  _isWindows = !1,
  _isMacintosh = !1,
  _isLinux = !1,
  _isLinuxSnap = !1,
  _isNative = !1,
  _isWeb = !1,
  _isElectron = !1,
  _isIOS = !1,
  _isCI = !1,
  _isMobile = !1,
  _locale = void 0,
  _language = LANGUAGE_DEFAULT,
  _platformLocale = LANGUAGE_DEFAULT,
  _translationsConfigFile = void 0,
  _userAgent = void 0,
  $globalThis = globalThis,
  nodeProcess = void 0;
typeof $globalThis.vscode < "u" && typeof $globalThis.vscode.process < "u" ? nodeProcess = $globalThis.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (nodeProcess = process);
var isElectronProcess = typeof nodeProcess?.versions?.electron == "string",
  isElectronRenderer = isElectronProcess && nodeProcess?.type === "renderer";
if (typeof nodeProcess == "object") {
  _isWindows = nodeProcess.platform === "win32", _isMacintosh = nodeProcess.platform === "darwin", _isLinux = nodeProcess.platform === "linux", _isLinuxSnap = _isLinux && !!nodeProcess.env.SNAP && !!nodeProcess.env.SNAP_REVISION, _isElectron = isElectronProcess, _isCI = !!nodeProcess.env.CI || !!nodeProcess.env.BUILD_ARTIFACTSTAGINGDIRECTORY, _locale = LANGUAGE_DEFAULT, _language = LANGUAGE_DEFAULT;
  const e = nodeProcess.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    _locale = t.userLocale, _platformLocale = t.osLocale, _language = t.resolvedLanguage || LANGUAGE_DEFAULT, _translationsConfigFile = t.languagePack?.translationsConfigFile;
  } catch {}
  _isNative = !0;
} else typeof navigator == "object" && !isElectronRenderer ? (_userAgent = navigator.userAgent, _isWindows = _userAgent.indexOf("Windows") >= 0, _isMacintosh = _userAgent.indexOf("Macintosh") >= 0, _isIOS = (_userAgent.indexOf("Macintosh") >= 0 || _userAgent.indexOf("iPad") >= 0 || _userAgent.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, _isLinux = _userAgent.indexOf("Linux") >= 0, _isMobile = _userAgent?.indexOf("Mobi") >= 0, _isWeb = !0, _language = getNLSLanguage() || LANGUAGE_DEFAULT, _locale = navigator.language.toLowerCase(), _platformLocale = _locale) : console.error("Unable to resolve platform.");
var _platform = 0;
_isMacintosh ? _platform = 1 : _isWindows ? _platform = 3 : _isLinux && (_platform = 2);
var isWindows = _isWindows,
  isMacintosh = _isMacintosh,
  isLinux = _isLinux,
  isNative = _isNative,
  isWeb = _isWeb,
  isWebWorker = _isWeb && typeof $globalThis.importScripts == "function",
  webWorkerOrigin = isWebWorker ? $globalThis.origin : void 0,
  userAgent = _userAgent,
  language = _language,
  Language;
(e => {
  function t() {
    return language;
  }
  e.value = t;
  function n() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  e.isDefaultVariant = n;
  function i() {
    return language === "en";
  }
  e.isDefault = i;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const e = [];
      $globalThis.addEventListener("message", n => {
        if (n.data && n.data.vscodeScheduleAsyncWork) for (let i = 0, s = e.length; i < s; i++) {
          const r = e[i];
          if (r.id === n.data.vscodeScheduleAsyncWork) {
            e.splice(i, 1), r.callback();
            return;
          }
        }
      });
      let t = 0;
      return n => {
        const i = ++t;
        e.push({
          id: i,
          callback: n
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: i
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  isChrome = !!(userAgent && userAgent.indexOf("Chrome") >= 0),
  isFirefox = !!(userAgent && userAgent.indexOf("Firefox") >= 0),
  isSafari = !!(!isChrome && userAgent && userAgent.indexOf("Safari") >= 0),
  isEdge = !!(userAgent && userAgent.indexOf("Edg/") >= 0),
  isAndroid = !!(userAgent && userAgent.indexOf("Android") >= 0),
  arch = nodeProcess?.arch,
  platformString = nodeProcess?.platform,
  nodeVersion = nodeProcess?.versions?.node,
  safeProcess,
  vscodeGlobal = globalThis.vscode;
if (typeof vscodeGlobal < "u" && typeof vscodeGlobal.process < "u") {
  const e = vscodeGlobal.process;
  safeProcess = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? safeProcess = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : safeProcess = {
  get platform() {
    return isWindows ? "win32" : isMacintosh ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var cwd = safeProcess.cwd,
  env = safeProcess.env,
  platform = safeProcess.platform,
  arch2 = safeProcess.arch,
  CHAR_UPPERCASE_A = 65,
  CHAR_LOWERCASE_A = 97,
  CHAR_UPPERCASE_Z = 90,
  CHAR_LOWERCASE_Z = 122,
  CHAR_DOT = 46,
  CHAR_FORWARD_SLASH = 47,
  CHAR_BACKWARD_SLASH = 92,
  CHAR_COLON = 58,
  CHAR_QUESTION_MARK = 63,
  ErrorInvalidArgType = class extends Error {
    constructor(e, t, n) {
      let i;
      typeof t == "string" && t.indexOf("not ") === 0 ? (i = "must not be", t = t.replace(/^not /, "")) : i = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let r = `The "${e}" ${s} ${i} of type ${t}`;
      r += `. Received type ${typeof n}`, super(r), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function validateObject(e, t) {
  if (e === null || typeof e != "object") throw new ErrorInvalidArgType(t, "Object", e);
}
function validateString(e, t) {
  if (typeof e != "string") throw new ErrorInvalidArgType(t, "string", e);
}
var platformIsWin32 = platform === "win32";
function isPathSeparator(e) {
  return e === CHAR_FORWARD_SLASH || e === CHAR_BACKWARD_SLASH;
}
function isPosixPathSeparator(e) {
  return e === CHAR_FORWARD_SLASH;
}
function isWindowsDeviceRoot(e) {
  return e >= CHAR_UPPERCASE_A && e <= CHAR_UPPERCASE_Z || e >= CHAR_LOWERCASE_A && e <= CHAR_LOWERCASE_Z;
}
function normalizeString(e, t, n, i) {
  let s = "",
    r = 0,
    o = -1,
    a = 0,
    l = 0;
  for (let u = 0; u <= e.length; ++u) {
    if (u < e.length) l = e.charCodeAt(u);else {
      if (i(l)) break;
      l = CHAR_FORWARD_SLASH;
    }
    if (i(l)) {
      if (!(o === u - 1 || a === 1)) if (a === 2) {
        if (s.length < 2 || r !== 2 || s.charCodeAt(s.length - 1) !== CHAR_DOT || s.charCodeAt(s.length - 2) !== CHAR_DOT) {
          if (s.length > 2) {
            const d = s.lastIndexOf(n);
            d === -1 ? (s = "", r = 0) : (s = s.slice(0, d), r = s.length - 1 - s.lastIndexOf(n)), o = u, a = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", r = 0, o = u, a = 0;
            continue;
          }
        }
        t && (s += s.length > 0 ? `${n}..` : "..", r = 2);
      } else s.length > 0 ? s += `${n}${e.slice(o + 1, u)}` : s = e.slice(o + 1, u), r = u - o - 1;
      o = u, a = 0;
    } else l === CHAR_DOT && a !== -1 ? ++a : a = -1;
  }
  return s;
}
function formatExt(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function _format2(e, t) {
  validateObject(t, "pathObject");
  const n = t.dir || t.root,
    i = t.base || `${t.name || ""}${formatExt(t.ext)}`;
  return n ? n === t.root ? `${n}${i}` : `${n}${e}${i}` : i;
}
var win32 = {
    resolve(...e) {
      let t = "",
        n = "",
        i = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let r;
        if (s >= 0) {
          if (r = e[s], validateString(r, `paths[${s}]`), r.length === 0) continue;
        } else t.length === 0 ? r = cwd() : (r = env[`=${t}`] || cwd(), (r === void 0 || r.slice(0, 2).toLowerCase() !== t.toLowerCase() && r.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (r = `${t}\\`));
        const o = r.length;
        let a = 0,
          l = "",
          u = !1;
        const d = r.charCodeAt(0);
        if (o === 1) isPathSeparator(d) && (a = 1, u = !0);else if (isPathSeparator(d)) {
          if (u = !0, isPathSeparator(r.charCodeAt(1))) {
            let c = 2,
              g = c;
            for (; c < o && !isPathSeparator(r.charCodeAt(c));) c++;
            if (c < o && c !== g) {
              const w = r.slice(g, c);
              for (g = c; c < o && isPathSeparator(r.charCodeAt(c));) c++;
              if (c < o && c !== g) {
                for (g = c; c < o && !isPathSeparator(r.charCodeAt(c));) c++;
                (c === o || c !== g) && (l = `\\\\${w}\\${r.slice(g, c)}`, a = c);
              }
            }
          } else a = 1;
        } else isWindowsDeviceRoot(d) && r.charCodeAt(1) === CHAR_COLON && (l = r.slice(0, 2), a = 2, o > 2 && isPathSeparator(r.charCodeAt(2)) && (u = !0, a = 3));
        if (l.length > 0) if (t.length > 0) {
          if (l.toLowerCase() !== t.toLowerCase()) continue;
        } else t = l;
        if (i) {
          if (t.length > 0) break;
        } else if (n = `${r.slice(a)}\\${n}`, i = u, u && t.length > 0) break;
      }
      return n = normalizeString(n, !i, "\\", isPathSeparator), i ? `${t}\\${n}` : `${t}${n}` || ".";
    },
    normalize(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let n = 0,
        i,
        s = !1;
      const r = e.charCodeAt(0);
      if (t === 1) return isPosixPathSeparator(r) ? "\\" : e;
      if (isPathSeparator(r)) {
        if (s = !0, isPathSeparator(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            const u = e.slice(l, a);
            for (l = a; a < t && isPathSeparator(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${u}\\${e.slice(l)}\\`;
              a !== l && (i = `\\\\${u}\\${e.slice(l, a)}`, n = a);
            }
          }
        } else n = 1;
      } else isWindowsDeviceRoot(r) && e.charCodeAt(1) === CHAR_COLON && (i = e.slice(0, 2), n = 2, t > 2 && isPathSeparator(e.charCodeAt(2)) && (s = !0, n = 3));
      let o = n < t ? normalizeString(e.slice(n), !s, "\\", isPathSeparator) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && isPathSeparator(e.charCodeAt(t - 1)) && (o += "\\"), !s && i === void 0 && e.includes(":")) {
        if (o.length >= 2 && isWindowsDeviceRoot(o.charCodeAt(0)) && o.charCodeAt(1) === CHAR_COLON) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || isPathSeparator(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return i === void 0 ? s ? `\\${o}` : o : s ? `${i}\\${o}` : `${i}${o}`;
    },
    isAbsolute(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const n = e.charCodeAt(0);
      return isPathSeparator(n) || t > 2 && isWindowsDeviceRoot(n) && e.charCodeAt(1) === CHAR_COLON && isPathSeparator(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, n;
      for (let r = 0; r < e.length; ++r) {
        const o = e[r];
        validateString(o, "path"), o.length > 0 && (t === void 0 ? t = n = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let i = !0,
        s = 0;
      if (typeof n == "string" && isPathSeparator(n.charCodeAt(0))) {
        ++s;
        const r = n.length;
        r > 1 && isPathSeparator(n.charCodeAt(1)) && (++s, r > 2 && (isPathSeparator(n.charCodeAt(2)) ? ++s : i = !1));
      }
      if (i) {
        for (; s < t.length && isPathSeparator(t.charCodeAt(s));) s++;
        s >= 2 && (t = `\\${t.slice(s)}`);
      }
      return win32.normalize(t);
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t) return "";
      const n = win32.resolve(e),
        i = win32.resolve(t);
      if (n === i || (e = n.toLowerCase(), t = i.toLowerCase(), e === t)) return "";
      if (n.length !== e.length || i.length !== t.length) {
        const T = n.split("\\"),
          O = i.split("\\");
        T[T.length - 1] === "" && T.pop(), O[O.length - 1] === "" && O.pop();
        const R = T.length,
          M = O.length,
          P = R < M ? R : M;
        let A;
        for (A = 0; A < P && T[A].toLowerCase() === O[A].toLowerCase(); A++);
        return A === 0 ? i : A === P ? M > P ? O.slice(A).join("\\") : R > P ? "..\\".repeat(R - 1 - A) + ".." : "" : "..\\".repeat(R - A) + O.slice(A).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === CHAR_BACKWARD_SLASH;) s++;
      let r = e.length;
      for (; r - 1 > s && e.charCodeAt(r - 1) === CHAR_BACKWARD_SLASH;) r--;
      const o = r - s;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === CHAR_BACKWARD_SLASH;) a++;
      let l = t.length;
      for (; l - 1 > a && t.charCodeAt(l - 1) === CHAR_BACKWARD_SLASH;) l--;
      const u = l - a,
        d = o < u ? o : u;
      let c = -1,
        g = 0;
      for (; g < d; g++) {
        const T = e.charCodeAt(s + g);
        if (T !== t.charCodeAt(a + g)) break;
        T === CHAR_BACKWARD_SLASH && (c = g);
      }
      if (g !== d) {
        if (c === -1) return i;
      } else {
        if (u > d) {
          if (t.charCodeAt(a + g) === CHAR_BACKWARD_SLASH) return i.slice(a + g + 1);
          if (g === 2) return i.slice(a + g);
        }
        o > d && (e.charCodeAt(s + g) === CHAR_BACKWARD_SLASH ? c = g : g === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let w = "";
      for (g = s + c + 1; g <= r; ++g) (g === r || e.charCodeAt(g) === CHAR_BACKWARD_SLASH) && (w += w.length === 0 ? ".." : "\\..");
      return a += c, w.length > 0 ? `${w}${i.slice(a, l)}` : (i.charCodeAt(a) === CHAR_BACKWARD_SLASH && ++a, i.slice(a, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = win32.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === CHAR_BACKWARD_SLASH) {
        if (t.charCodeAt(1) === CHAR_BACKWARD_SLASH) {
          const n = t.charCodeAt(2);
          if (n !== CHAR_QUESTION_MARK && n !== CHAR_DOT) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (isWindowsDeviceRoot(t.charCodeAt(0)) && t.charCodeAt(1) === CHAR_COLON && t.charCodeAt(2) === CHAR_BACKWARD_SLASH) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let n = -1,
        i = 0;
      const s = e.charCodeAt(0);
      if (t === 1) return isPathSeparator(s) ? e : ".";
      if (isPathSeparator(s)) {
        if (n = i = 1, isPathSeparator(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            for (l = a; a < t && isPathSeparator(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== l && (n = i = a + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(s) && e.charCodeAt(1) === CHAR_COLON && (n = t > 2 && isPathSeparator(e.charCodeAt(2)) ? 3 : 2, i = n);
      let r = -1,
        o = !0;
      for (let a = t - 1; a >= i; --a) if (isPathSeparator(e.charCodeAt(a))) {
        if (!o) {
          r = a;
          break;
        }
      } else o = !1;
      if (r === -1) {
        if (n === -1) return ".";
        r = n;
      }
      return e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let n = 0,
        i = -1,
        s = !0,
        r;
      if (e.length >= 2 && isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (r = e.length - 1; r >= n; --r) {
          const l = e.charCodeAt(r);
          if (isPathSeparator(l)) {
            if (!s) {
              n = r + 1;
              break;
            }
          } else a === -1 && (s = !1, a = r + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (i = r) : (o = -1, i = a));
        }
        return n === i ? i = a : i === -1 && (i = e.length), e.slice(n, i);
      }
      for (r = e.length - 1; r >= n; --r) if (isPathSeparator(e.charCodeAt(r))) {
        if (!s) {
          n = r + 1;
          break;
        }
      } else i === -1 && (s = !1, i = r + 1);
      return i === -1 ? "" : e.slice(n, i);
    },
    extname(e) {
      validateString(e, "path");
      let t = 0,
        n = -1,
        i = 0,
        s = -1,
        r = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(e.charCodeAt(0)) && (t = i = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const l = e.charCodeAt(a);
        if (isPathSeparator(l)) {
          if (!r) {
            i = a + 1;
            break;
          }
          continue;
        }
        s === -1 && (r = !1, s = a + 1), l === CHAR_DOT ? n === -1 ? n = a : o !== 1 && (o = 1) : n !== -1 && (o = -1);
      }
      return n === -1 || s === -1 || o === 0 || o === 1 && n === s - 1 && n === i + 1 ? "" : e.slice(n, s);
    },
    format: _format2.bind(null, "\\"),
    parse(e) {
      validateString(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const n = e.length;
      let i = 0,
        s = e.charCodeAt(0);
      if (n === 1) return isPathSeparator(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (isPathSeparator(s)) {
        if (i = 1, isPathSeparator(e.charCodeAt(1))) {
          let c = 2,
            g = c;
          for (; c < n && !isPathSeparator(e.charCodeAt(c));) c++;
          if (c < n && c !== g) {
            for (g = c; c < n && isPathSeparator(e.charCodeAt(c));) c++;
            if (c < n && c !== g) {
              for (g = c; c < n && !isPathSeparator(e.charCodeAt(c));) c++;
              c === n ? i = c : c !== g && (i = c + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(s) && e.charCodeAt(1) === CHAR_COLON) {
        if (n <= 2) return t.root = t.dir = e, t;
        if (i = 2, isPathSeparator(e.charCodeAt(2))) {
          if (n === 3) return t.root = t.dir = e, t;
          i = 3;
        }
      }
      i > 0 && (t.root = e.slice(0, i));
      let r = -1,
        o = i,
        a = -1,
        l = !0,
        u = e.length - 1,
        d = 0;
      for (; u >= i; --u) {
        if (s = e.charCodeAt(u), isPathSeparator(s)) {
          if (!l) {
            o = u + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = u + 1), s === CHAR_DOT ? r === -1 ? r = u : d !== 1 && (d = 1) : r !== -1 && (d = -1);
      }
      return a !== -1 && (r === -1 || d === 0 || d === 1 && r === a - 1 && r === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, r), t.base = e.slice(o, a), t.ext = e.slice(r, a))), o > 0 && o !== i ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  posixCwd = (() => {
    if (platformIsWin32) {
      const e = /\\/g;
      return () => {
        const t = cwd().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => cwd();
  })(),
  posix = {
    resolve(...e) {
      let t = "",
        n = !1;
      for (let i = e.length - 1; i >= 0 && !n; i--) {
        const s = e[i];
        validateString(s, `paths[${i}]`), s.length !== 0 && (t = `${s}/${t}`, n = s.charCodeAt(0) === CHAR_FORWARD_SLASH);
      }
      if (!n) {
        const i = posixCwd();
        t = `${i}/${t}`, n = i.charCodeAt(0) === CHAR_FORWARD_SLASH;
      }
      return t = normalizeString(t, !n, "/", isPosixPathSeparator), n ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH,
        n = e.charCodeAt(e.length - 1) === CHAR_FORWARD_SLASH;
      return e = normalizeString(e, !t, "/", isPosixPathSeparator), e.length === 0 ? t ? "/" : n ? "./" : "." : (n && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return validateString(e, "path"), e.length > 0 && e.charCodeAt(0) === CHAR_FORWARD_SLASH;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let n = 0; n < e.length; ++n) {
        const i = e[n];
        validateString(i, "path"), i.length > 0 && t.push(i);
      }
      return t.length === 0 ? "." : posix.normalize(t.join("/"));
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t || (e = posix.resolve(e), t = posix.resolve(t), e === t)) return "";
      const n = 1,
        i = e.length,
        s = i - n,
        r = 1,
        o = t.length - r,
        a = s < o ? s : o;
      let l = -1,
        u = 0;
      for (; u < a; u++) {
        const c = e.charCodeAt(n + u);
        if (c !== t.charCodeAt(r + u)) break;
        c === CHAR_FORWARD_SLASH && (l = u);
      }
      if (u === a) if (o > a) {
        if (t.charCodeAt(r + u) === CHAR_FORWARD_SLASH) return t.slice(r + u + 1);
        if (u === 0) return t.slice(r + u);
      } else s > a && (e.charCodeAt(n + u) === CHAR_FORWARD_SLASH ? l = u : u === 0 && (l = 0));
      let d = "";
      for (u = n + l + 1; u <= i; ++u) (u === i || e.charCodeAt(u) === CHAR_FORWARD_SLASH) && (d += d.length === 0 ? ".." : "/..");
      return `${d}${t.slice(r + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let n = -1,
        i = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === CHAR_FORWARD_SLASH) {
        if (!i) {
          n = s;
          break;
        }
      } else i = !1;
      return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let n = 0,
        i = -1,
        s = !0,
        r;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (r = e.length - 1; r >= 0; --r) {
          const l = e.charCodeAt(r);
          if (l === CHAR_FORWARD_SLASH) {
            if (!s) {
              n = r + 1;
              break;
            }
          } else a === -1 && (s = !1, a = r + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (i = r) : (o = -1, i = a));
        }
        return n === i ? i = a : i === -1 && (i = e.length), e.slice(n, i);
      }
      for (r = e.length - 1; r >= 0; --r) if (e.charCodeAt(r) === CHAR_FORWARD_SLASH) {
        if (!s) {
          n = r + 1;
          break;
        }
      } else i === -1 && (s = !1, i = r + 1);
      return i === -1 ? "" : e.slice(n, i);
    },
    extname(e) {
      validateString(e, "path");
      let t = -1,
        n = 0,
        i = -1,
        s = !0,
        r = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!s) {
            n = o + 1;
            break;
          }
          continue;
        }
        i === -1 && (s = !1, i = o + 1), a === "." ? t === -1 ? t = o : r !== 1 && (r = 1) : t !== -1 && (r = -1);
      }
      return t === -1 || i === -1 || r === 0 || r === 1 && t === i - 1 && t === n + 1 ? "" : e.slice(t, i);
    },
    format: _format2.bind(null, "/"),
    parse(e) {
      validateString(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const n = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let i;
      n ? (t.root = "/", i = 1) : i = 0;
      let s = -1,
        r = 0,
        o = -1,
        a = !0,
        l = e.length - 1,
        u = 0;
      for (; l >= i; --l) {
        const d = e.charCodeAt(l);
        if (d === CHAR_FORWARD_SLASH) {
          if (!a) {
            r = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = l + 1), d === CHAR_DOT ? s === -1 ? s = l : u !== 1 && (u = 1) : s !== -1 && (u = -1);
      }
      if (o !== -1) {
        const d = r === 0 && n ? 1 : r;
        s === -1 || u === 0 || u === 1 && s === o - 1 && s === r + 1 ? t.base = t.name = e.slice(d, o) : (t.name = e.slice(d, s), t.base = e.slice(d, o), t.ext = e.slice(s, o));
      }
      return r > 0 ? t.dir = e.slice(0, r - 1) : n && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
posix.win32 = win32.win32 = win32, posix.posix = win32.posix = posix;
var normalize = platformIsWin32 ? win32.normalize : posix.normalize,
  isAbsolute = platformIsWin32 ? win32.isAbsolute : posix.isAbsolute,
  join = platformIsWin32 ? win32.join : posix.join,
  resolve = platformIsWin32 ? win32.resolve : posix.resolve,
  relative = platformIsWin32 ? win32.relative : posix.relative,
  dirname = platformIsWin32 ? win32.dirname : posix.dirname,
  basename = platformIsWin32 ? win32.basename : posix.basename,
  extname = platformIsWin32 ? win32.extname : posix.extname,
  format = platformIsWin32 ? win32.format : posix.format,
  parse = platformIsWin32 ? win32.parse : posix.parse,
  toNamespacedPath = platformIsWin32 ? win32.toNamespacedPath : posix.toNamespacedPath,
  sep = platformIsWin32 ? win32.sep : posix.sep,
  delimiter = platformIsWin32 ? win32.delimiter : posix.delimiter,
  ErrorHandler = class {
    constructor() {
      this.listeners = [], this.unexpectedErrorHandler = function (e) {
        setTimeout(() => {
          throw e.stack ? ErrorNoTelemetry.isErrorNoTelemetry(e) ? new ErrorNoTelemetry(e.message + `

` + e.stack) : new Error(e.message + `

` + e.stack) : e;
        }, 0);
      };
    }
    addListener(e) {
      return this.listeners.push(e), () => {
        this._removeListener(e);
      };
    }
    emit(e) {
      this.listeners.forEach(t => {
        t(e);
      });
    }
    _removeListener(e) {
      this.listeners.splice(this.listeners.indexOf(e), 1);
    }
    setUnexpectedErrorHandler(e) {
      this.unexpectedErrorHandler = e;
    }
    getUnexpectedErrorHandler() {
      return this.unexpectedErrorHandler;
    }
    onUnexpectedError(e) {
      this.unexpectedErrorHandler(e), this.emit(e);
    }
    onUnexpectedExternalError(e) {
      this.unexpectedErrorHandler(e);
    }
  },
  errorHandler = new ErrorHandler();
function onBugIndicatingError(e) {
  errorHandler.onUnexpectedError(e);
}
function onUnexpectedError(e) {
  isCancellationError(e) || errorHandler.onUnexpectedError(e);
}
function transformErrorForSerialization(e) {
  if (e instanceof Error) {
    const {
        name: t,
        message: n,
        cause: i
      } = e,
      s = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: t,
      message: n,
      stack: s,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(e),
      cause: i ? transformErrorForSerialization(i) : void 0,
      code: e.code
    };
  }
  return e;
}
var canceledName = "Canceled";
function isCancellationError(e) {
  return e instanceof CancellationError ? !0 : e instanceof Error && e.name === canceledName && e.message === canceledName;
}
var CancellationError = class extends Error {
    constructor() {
      if (super(canceledName), this.name = this.message, _cancellationErrorLoggingEnabled && typeof console < "u" && shouldLogCancellationDebugTrace()) {
        const e = new Error().stack ?? "";
        ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING.some(t => e.includes(t)) && console.trace("[DebugCancellation] CancellationError created");
      }
    }
  },
  ErrorNoTelemetry = class te extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof te) return t;
      const n = new te();
      return n.message = t.message, n.stack = t.stack, n;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  BugIndicatingError = class de extends Error {
    constructor(t) {
      super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, de.prototype);
    }
  },
  ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  CANCELLATION_DEBUG_TRACE_THROTTLE_MS = 5e3,
  _nextCancellationDebugTraceTime = 0;
function shouldLogCancellationDebugTrace() {
  const e = Date.now();
  return e < _nextCancellationDebugTraceTime ? !1 : (_nextCancellationDebugTraceTime = e + CANCELLATION_DEBUG_TRACE_THROTTLE_MS, !0);
}
var _cancellationErrorLoggingEnabled = !1,
  _a,
  _b;
function groupBy(e, t) {
  const n = Object.create(null);
  for (const i of e) {
    const s = t(i);
    let r = n[s];
    r || (r = n[s] = []), r.push(i);
  }
  return n;
}
var SetWithKey = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[_a] = "SetWithKey";
    for (const n of e) this.add(n);
  }
  get size() {
    return this._map.size;
  }
  add(e) {
    const t = this.toKey(e);
    return this._map.set(t, e), this;
  }
  delete(e) {
    return this._map.delete(this.toKey(e));
  }
  has(e) {
    return this._map.has(this.toKey(e));
  }
  *entries() {
    for (const e of this._map.values()) yield [e, e];
  }
  keys() {
    return this.values();
  }
  *values() {
    for (const e of this._map.values()) yield e;
  }
  clear() {
    this._map.clear();
  }
  forEach(e, t) {
    this._map.forEach(n => e.call(t, n, n, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(e, t) {
  const n = this;
  let i = !1,
    s;
  return function () {
    if (i) return s;
    if (i = !0, t) try {
      s = e.apply(n, arguments);
    } finally {
      t();
    } else s = e.apply(n, arguments);
    return s;
  };
}
function findLastMonotonous(e, t) {
  const n = findLastIdxMonotonous(e, t);
  return n === -1 ? void 0 : e[n];
}
function findLastIdxMonotonous(e, t, n = 0, i = e.length) {
  let s = n,
    r = i;
  for (; s < r;) {
    const o = Math.floor((s + r) / 2);
    t(e[o]) ? s = o + 1 : r = o;
  }
  return s - 1;
}
function findFirstIdxMonotonousOrArrLen(e, t, n = 0, i = e.length) {
  let s = n,
    r = i;
  for (; s < r;) {
    const o = Math.floor((s + r) / 2);
    t(e[o]) ? r = o : s = o + 1;
  }
  return s;
}
var _MonotonousArray = class he {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (he.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const i of this._array) if (this._prevFindLastPredicate(i) && !t(i)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const n = findLastIdxMonotonous(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
  }
};
_MonotonousArray.assertInvariants = !1;
function arrayInsert(e, t, n) {
  const i = e.slice(0, t),
    s = e.slice(t);
  return i.concat(n, s);
}
var CompareResult;
(e => {
  function t(r) {
    return r < 0;
  }
  e.isLessThan = t;
  function n(r) {
    return r <= 0;
  }
  e.isLessThanOrEqual = n;
  function i(r) {
    return r > 0;
  }
  e.isGreaterThan = i;
  function s(r) {
    return r === 0;
  }
  e.isNeitherLessOrGreaterThan = s, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(e, t) {
  return (n, i) => t(e(n), e(i));
}
var numberComparator = (e, t) => e - t,
  _CallbackIterable = class ne {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(n => (t(n), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(n => (t.push(n), !0)), t;
    }
    filter(t) {
      return new ne(n => this.iterate(i => t(i) ? n(i) : !0));
    }
    map(t) {
      return new ne(n => this.iterate(i => n(t(i))));
    }
    some(t) {
      let n = !1;
      return this.iterate(i => (n = t(i), !n)), n;
    }
    findFirst(t) {
      let n;
      return this.iterate(i => t(i) ? (n = i, !1) : !0), n;
    }
    findLast(t) {
      let n;
      return this.iterate(i => (t(i) && (n = i), !0)), n;
    }
    findLastMaxBy(t) {
      let n,
        i = !0;
      return this.iterate(s => ((i || CompareResult.isGreaterThan(t(s, n))) && (i = !1, n = s), !0)), n;
    }
  };
_CallbackIterable.empty = new _CallbackIterable(e => {});
var _a2,
  _b2,
  _c,
  ResourceMapEntry = class {
    constructor(e, t) {
      this.uri = e, this.value = t;
    }
  };
function isEntries(e) {
  return Array.isArray(e);
}
var _ResourceMap = class q {
  constructor(t, n) {
    if (this[_a2] = "ResourceMap", t instanceof q) this.map = new Map(t.map), this.toKey = n ?? q.defaultToKey;else if (isEntries(t)) {
      this.map = new Map(), this.toKey = n ?? q.defaultToKey;
      for (const [i, s] of t) this.set(i, s);
    } else this.map = new Map(), this.toKey = t ?? q.defaultToKey;
  }
  set(t, n) {
    return this.map.set(this.toKey(t), new ResourceMapEntry(t, n)), this;
  }
  get(t) {
    return this.map.get(this.toKey(t))?.value;
  }
  has(t) {
    return this.map.has(this.toKey(t));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  delete(t) {
    return this.map.delete(this.toKey(t));
  }
  forEach(t, n) {
    typeof n < "u" && (t = t.bind(n));
    for (const [i, s] of this.map) t(s.value, s.uri, this);
  }
  *values() {
    for (const t of this.map.values()) yield t.value;
  }
  *keys() {
    for (const t of this.map.values()) yield t.uri;
  }
  *entries() {
    for (const t of this.map.values()) yield [t.uri, t.value];
  }
  *[(_a2 = Symbol.toStringTag, Symbol.iterator)]() {
    for (const [, t] of this.map) yield [t.uri, t.value];
  }
};
_ResourceMap.defaultToKey = e => e.toString();