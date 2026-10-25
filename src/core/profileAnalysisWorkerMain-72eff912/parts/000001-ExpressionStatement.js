!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "b28efeca-4868-5d82-9c7c-a498fd71bb0a");
  } catch (e) {}
}();
function getNLSLanguage() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var isPseudo = getNLSLanguage() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0,
  LANGUAGE_DEFAULT = "en",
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
  function s() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  e.isDefaultVariant = s;
  function r() {
    return language === "en";
  }
  e.isDefault = r;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const e = [];
      $globalThis.addEventListener("message", s => {
        if (s.data && s.data.vscodeScheduleAsyncWork) for (let r = 0, i = e.length; r < i; r++) {
          const n = e[r];
          if (n.id === s.data.vscodeScheduleAsyncWork) {
            e.splice(r, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return s => {
        const r = ++t;
        e.push({
          id: r,
          callback: s
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: r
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
    constructor(e, t, s) {
      let r;
      typeof t == "string" && t.indexOf("not ") === 0 ? (r = "must not be", t = t.replace(/^not /, "")) : r = "must be";
      const i = e.indexOf(".") !== -1 ? "property" : "argument";
      let n = `The "${e}" ${i} ${r} of type ${t}`;
      n += `. Received type ${typeof s}`, super(n), this.code = "ERR_INVALID_ARG_TYPE";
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
function normalizeString(e, t, s, r) {
  let i = "",
    n = 0,
    a = -1,
    o = 0,
    l = 0;
  for (let h = 0; h <= e.length; ++h) {
    if (h < e.length) l = e.charCodeAt(h);else {
      if (r(l)) break;
      l = CHAR_FORWARD_SLASH;
    }
    if (r(l)) {
      if (!(a === h - 1 || o === 1)) if (o === 2) {
        if (i.length < 2 || n !== 2 || i.charCodeAt(i.length - 1) !== CHAR_DOT || i.charCodeAt(i.length - 2) !== CHAR_DOT) {
          if (i.length > 2) {
            const u = i.lastIndexOf(s);
            u === -1 ? (i = "", n = 0) : (i = i.slice(0, u), n = i.length - 1 - i.lastIndexOf(s)), a = h, o = 0;
            continue;
          } else if (i.length !== 0) {
            i = "", n = 0, a = h, o = 0;
            continue;
          }
        }
        t && (i += i.length > 0 ? `${s}..` : "..", n = 2);
      } else i.length > 0 ? i += `${s}${e.slice(a + 1, h)}` : i = e.slice(a + 1, h), n = h - a - 1;
      a = h, o = 0;
    } else l === CHAR_DOT && o !== -1 ? ++o : o = -1;
  }
  return i;
}
function formatExt(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function _format(e, t) {
  validateObject(t, "pathObject");
  const s = t.dir || t.root,
    r = t.base || `${t.name || ""}${formatExt(t.ext)}`;
  return s ? s === t.root ? `${s}${r}` : `${s}${e}${r}` : r;
}
var win32 = {
    resolve(...e) {
      let t = "",
        s = "",
        r = !1;
      for (let i = e.length - 1; i >= -1; i--) {
        let n;
        if (i >= 0) {
          if (n = e[i], validateString(n, `paths[${i}]`), n.length === 0) continue;
        } else t.length === 0 ? n = cwd() : (n = env[`=${t}`] || cwd(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (n = `${t}\\`));
        const a = n.length;
        let o = 0,
          l = "",
          h = !1;
        const u = n.charCodeAt(0);
        if (a === 1) isPathSeparator(u) && (o = 1, h = !0);else if (isPathSeparator(u)) {
          if (h = !0, isPathSeparator(n.charCodeAt(1))) {
            let c = 2,
              p = c;
            for (; c < a && !isPathSeparator(n.charCodeAt(c));) c++;
            if (c < a && c !== p) {
              const A = n.slice(p, c);
              for (p = c; c < a && isPathSeparator(n.charCodeAt(c));) c++;
              if (c < a && c !== p) {
                for (p = c; c < a && !isPathSeparator(n.charCodeAt(c));) c++;
                (c === a || c !== p) && (l = `\\\\${A}\\${n.slice(p, c)}`, o = c);
              }
            }
          } else o = 1;
        } else isWindowsDeviceRoot(u) && n.charCodeAt(1) === CHAR_COLON && (l = n.slice(0, 2), o = 2, a > 2 && isPathSeparator(n.charCodeAt(2)) && (h = !0, o = 3));
        if (l.length > 0) if (t.length > 0) {
          if (l.toLowerCase() !== t.toLowerCase()) continue;
        } else t = l;
        if (r) {
          if (t.length > 0) break;
        } else if (s = `${n.slice(o)}\\${s}`, r = h, h && t.length > 0) break;
      }
      return s = normalizeString(s, !r, "\\", isPathSeparator), r ? `${t}\\${s}` : `${t}${s}` || ".";
    },
    normalize(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let s = 0,
        r,
        i = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return isPosixPathSeparator(n) ? "\\" : e;
      if (isPathSeparator(n)) {
        if (i = !0, isPathSeparator(e.charCodeAt(1))) {
          let o = 2,
            l = o;
          for (; o < t && !isPathSeparator(e.charCodeAt(o));) o++;
          if (o < t && o !== l) {
            const h = e.slice(l, o);
            for (l = o; o < t && isPathSeparator(e.charCodeAt(o));) o++;
            if (o < t && o !== l) {
              for (l = o; o < t && !isPathSeparator(e.charCodeAt(o));) o++;
              if (o === t) return `\\\\${h}\\${e.slice(l)}\\`;
              o !== l && (r = `\\\\${h}\\${e.slice(l, o)}`, s = o);
            }
          }
        } else s = 1;
      } else isWindowsDeviceRoot(n) && e.charCodeAt(1) === CHAR_COLON && (r = e.slice(0, 2), s = 2, t > 2 && isPathSeparator(e.charCodeAt(2)) && (i = !0, s = 3));
      let a = s < t ? normalizeString(e.slice(s), !i, "\\", isPathSeparator) : "";
      if (a.length === 0 && !i && (a = "."), a.length > 0 && isPathSeparator(e.charCodeAt(t - 1)) && (a += "\\"), !i && r === void 0 && e.includes(":")) {
        if (a.length >= 2 && isWindowsDeviceRoot(a.charCodeAt(0)) && a.charCodeAt(1) === CHAR_COLON) return `.\\${a}`;
        let o = e.indexOf(":");
        do if (o === t - 1 || isPathSeparator(e.charCodeAt(o + 1))) return `.\\${a}`; while ((o = e.indexOf(":", o + 1)) !== -1);
      }
      return r === void 0 ? i ? `\\${a}` : a : i ? `${r}\\${a}` : `${r}${a}`;
    },
    isAbsolute(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const s = e.charCodeAt(0);
      return isPathSeparator(s) || t > 2 && isWindowsDeviceRoot(s) && e.charCodeAt(1) === CHAR_COLON && isPathSeparator(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, s;
      for (let n = 0; n < e.length; ++n) {
        const a = e[n];
        validateString(a, "path"), a.length > 0 && (t === void 0 ? t = s = a : t += `\\${a}`);
      }
      if (t === void 0) return ".";
      let r = !0,
        i = 0;
      if (typeof s == "string" && isPathSeparator(s.charCodeAt(0))) {
        ++i;
        const n = s.length;
        n > 1 && isPathSeparator(s.charCodeAt(1)) && (++i, n > 2 && (isPathSeparator(s.charCodeAt(2)) ? ++i : r = !1));
      }
      if (r) {
        for (; i < t.length && isPathSeparator(t.charCodeAt(i));) i++;
        i >= 2 && (t = `\\${t.slice(i)}`);
      }
      return win32.normalize(t);
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t) return "";
      const s = win32.resolve(e),
        r = win32.resolve(t);
      if (s === r || (e = s.toLowerCase(), t = r.toLowerCase(), e === t)) return "";
      if (s.length !== e.length || r.length !== t.length) {
        const k = s.split("\\"),
          I = r.split("\\");
        k[k.length - 1] === "" && k.pop(), I[I.length - 1] === "" && I.pop();
        const S = k.length,
          D = I.length,
          R = S < D ? S : D;
        let E;
        for (E = 0; E < R && k[E].toLowerCase() === I[E].toLowerCase(); E++);
        return E === 0 ? r : E === R ? D > R ? I.slice(E).join("\\") : S > R ? "..\\".repeat(S - 1 - E) + ".." : "" : "..\\".repeat(S - E) + I.slice(E).join("\\");
      }
      let i = 0;
      for (; i < e.length && e.charCodeAt(i) === CHAR_BACKWARD_SLASH;) i++;
      let n = e.length;
      for (; n - 1 > i && e.charCodeAt(n - 1) === CHAR_BACKWARD_SLASH;) n--;
      const a = n - i;
      let o = 0;
      for (; o < t.length && t.charCodeAt(o) === CHAR_BACKWARD_SLASH;) o++;
      let l = t.length;
      for (; l - 1 > o && t.charCodeAt(l - 1) === CHAR_BACKWARD_SLASH;) l--;
      const h = l - o,
        u = a < h ? a : h;
      let c = -1,
        p = 0;
      for (; p < u; p++) {
        const k = e.charCodeAt(i + p);
        if (k !== t.charCodeAt(o + p)) break;
        k === CHAR_BACKWARD_SLASH && (c = p);
      }
      if (p !== u) {
        if (c === -1) return r;
      } else {
        if (h > u) {
          if (t.charCodeAt(o + p) === CHAR_BACKWARD_SLASH) return r.slice(o + p + 1);
          if (p === 2) return r.slice(o + p);
        }
        a > u && (e.charCodeAt(i + p) === CHAR_BACKWARD_SLASH ? c = p : p === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let A = "";
      for (p = i + c + 1; p <= n; ++p) (p === n || e.charCodeAt(p) === CHAR_BACKWARD_SLASH) && (A += A.length === 0 ? ".." : "\\..");
      return o += c, A.length > 0 ? `${A}${r.slice(o, l)}` : (r.charCodeAt(o) === CHAR_BACKWARD_SLASH && ++o, r.slice(o, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = win32.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === CHAR_BACKWARD_SLASH) {
        if (t.charCodeAt(1) === CHAR_BACKWARD_SLASH) {
          const s = t.charCodeAt(2);
          if (s !== CHAR_QUESTION_MARK && s !== CHAR_DOT) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (isWindowsDeviceRoot(t.charCodeAt(0)) && t.charCodeAt(1) === CHAR_COLON && t.charCodeAt(2) === CHAR_BACKWARD_SLASH) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let s = -1,
        r = 0;
      const i = e.charCodeAt(0);
      if (t === 1) return isPathSeparator(i) ? e : ".";
      if (isPathSeparator(i)) {
        if (s = r = 1, isPathSeparator(e.charCodeAt(1))) {
          let o = 2,
            l = o;
          for (; o < t && !isPathSeparator(e.charCodeAt(o));) o++;
          if (o < t && o !== l) {
            for (l = o; o < t && isPathSeparator(e.charCodeAt(o));) o++;
            if (o < t && o !== l) {
              for (l = o; o < t && !isPathSeparator(e.charCodeAt(o));) o++;
              if (o === t) return e;
              o !== l && (s = r = o + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(i) && e.charCodeAt(1) === CHAR_COLON && (s = t > 2 && isPathSeparator(e.charCodeAt(2)) ? 3 : 2, r = s);
      let n = -1,
        a = !0;
      for (let o = t - 1; o >= r; --o) if (isPathSeparator(e.charCodeAt(o))) {
        if (!a) {
          n = o;
          break;
        }
      } else a = !1;
      if (n === -1) {
        if (s === -1) return ".";
        n = s;
      }
      return e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let s = 0,
        r = -1,
        i = !0,
        n;
      if (e.length >= 2 && isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && (s = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let a = t.length - 1,
          o = -1;
        for (n = e.length - 1; n >= s; --n) {
          const l = e.charCodeAt(n);
          if (isPathSeparator(l)) {
            if (!i) {
              s = n + 1;
              break;
            }
          } else o === -1 && (i = !1, o = n + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (r = n) : (a = -1, r = o));
        }
        return s === r ? r = o : r === -1 && (r = e.length), e.slice(s, r);
      }
      for (n = e.length - 1; n >= s; --n) if (isPathSeparator(e.charCodeAt(n))) {
        if (!i) {
          s = n + 1;
          break;
        }
      } else r === -1 && (i = !1, r = n + 1);
      return r === -1 ? "" : e.slice(s, r);
    },
    extname(e) {
      validateString(e, "path");
      let t = 0,
        s = -1,
        r = 0,
        i = -1,
        n = !0,
        a = 0;
      e.length >= 2 && e.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(e.charCodeAt(0)) && (t = r = 2);
      for (let o = e.length - 1; o >= t; --o) {
        const l = e.charCodeAt(o);
        if (isPathSeparator(l)) {
          if (!n) {
            r = o + 1;
            break;
          }
          continue;
        }
        i === -1 && (n = !1, i = o + 1), l === CHAR_DOT ? s === -1 ? s = o : a !== 1 && (a = 1) : s !== -1 && (a = -1);
      }
      return s === -1 || i === -1 || a === 0 || a === 1 && s === i - 1 && s === r + 1 ? "" : e.slice(s, i);
    },
    format: _format.bind(null, "\\"),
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
      const s = e.length;
      let r = 0,
        i = e.charCodeAt(0);
      if (s === 1) return isPathSeparator(i) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (isPathSeparator(i)) {
        if (r = 1, isPathSeparator(e.charCodeAt(1))) {
          let c = 2,
            p = c;
          for (; c < s && !isPathSeparator(e.charCodeAt(c));) c++;
          if (c < s && c !== p) {
            for (p = c; c < s && isPathSeparator(e.charCodeAt(c));) c++;
            if (c < s && c !== p) {
              for (p = c; c < s && !isPathSeparator(e.charCodeAt(c));) c++;
              c === s ? r = c : c !== p && (r = c + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(i) && e.charCodeAt(1) === CHAR_COLON) {
        if (s <= 2) return t.root = t.dir = e, t;
        if (r = 2, isPathSeparator(e.charCodeAt(2))) {
          if (s === 3) return t.root = t.dir = e, t;
          r = 3;
        }
      }
      r > 0 && (t.root = e.slice(0, r));
      let n = -1,
        a = r,
        o = -1,
        l = !0,
        h = e.length - 1,
        u = 0;
      for (; h >= r; --h) {
        if (i = e.charCodeAt(h), isPathSeparator(i)) {
          if (!l) {
            a = h + 1;
            break;
          }
          continue;
        }
        o === -1 && (l = !1, o = h + 1), i === CHAR_DOT ? n === -1 ? n = h : u !== 1 && (u = 1) : n !== -1 && (u = -1);
      }
      return o !== -1 && (n === -1 || u === 0 || u === 1 && n === o - 1 && n === a + 1 ? t.base = t.name = e.slice(a, o) : (t.name = e.slice(a, n), t.base = e.slice(a, o), t.ext = e.slice(n, o))), a > 0 && a !== r ? t.dir = e.slice(0, a - 1) : t.dir = t.root, t;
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
        s = !1;
      for (let r = e.length - 1; r >= 0 && !s; r--) {
        const i = e[r];
        validateString(i, `paths[${r}]`), i.length !== 0 && (t = `${i}/${t}`, s = i.charCodeAt(0) === CHAR_FORWARD_SLASH);
      }
      if (!s) {
        const r = posixCwd();
        t = `${r}/${t}`, s = r.charCodeAt(0) === CHAR_FORWARD_SLASH;
      }
      return t = normalizeString(t, !s, "/", isPosixPathSeparator), s ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH,
        s = e.charCodeAt(e.length - 1) === CHAR_FORWARD_SLASH;
      return e = normalizeString(e, !t, "/", isPosixPathSeparator), e.length === 0 ? t ? "/" : s ? "./" : "." : (s && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return validateString(e, "path"), e.length > 0 && e.charCodeAt(0) === CHAR_FORWARD_SLASH;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let s = 0; s < e.length; ++s) {
        const r = e[s];
        validateString(r, "path"), r.length > 0 && t.push(r);
      }
      return t.length === 0 ? "." : posix.normalize(t.join("/"));
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t || (e = posix.resolve(e), t = posix.resolve(t), e === t)) return "";
      const s = 1,
        r = e.length,
        i = r - s,
        n = 1,
        a = t.length - n,
        o = i < a ? i : a;
      let l = -1,
        h = 0;
      for (; h < o; h++) {
        const c = e.charCodeAt(s + h);
        if (c !== t.charCodeAt(n + h)) break;
        c === CHAR_FORWARD_SLASH && (l = h);
      }
      if (h === o) if (a > o) {
        if (t.charCodeAt(n + h) === CHAR_FORWARD_SLASH) return t.slice(n + h + 1);
        if (h === 0) return t.slice(n + h);
      } else i > o && (e.charCodeAt(s + h) === CHAR_FORWARD_SLASH ? l = h : h === 0 && (l = 0));
      let u = "";
      for (h = s + l + 1; h <= r; ++h) (h === r || e.charCodeAt(h) === CHAR_FORWARD_SLASH) && (u += u.length === 0 ? ".." : "/..");
      return `${u}${t.slice(n + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let s = -1,
        r = !0;
      for (let i = e.length - 1; i >= 1; --i) if (e.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!r) {
          s = i;
          break;
        }
      } else r = !1;
      return s === -1 ? t ? "/" : "." : t && s === 1 ? "//" : e.slice(0, s);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let s = 0,
        r = -1,
        i = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let a = t.length - 1,
          o = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const l = e.charCodeAt(n);
          if (l === CHAR_FORWARD_SLASH) {
            if (!i) {
              s = n + 1;
              break;
            }
          } else o === -1 && (i = !1, o = n + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (r = n) : (a = -1, r = o));
        }
        return s === r ? r = o : r === -1 && (r = e.length), e.slice(s, r);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === CHAR_FORWARD_SLASH) {
        if (!i) {
          s = n + 1;
          break;
        }
      } else r === -1 && (i = !1, r = n + 1);
      return r === -1 ? "" : e.slice(s, r);
    },
    extname(e) {
      validateString(e, "path");
      let t = -1,
        s = 0,
        r = -1,
        i = !0,
        n = 0;
      for (let a = e.length - 1; a >= 0; --a) {
        const o = e[a];
        if (o === "/") {
          if (!i) {
            s = a + 1;
            break;
          }
          continue;
        }
        r === -1 && (i = !1, r = a + 1), o === "." ? t === -1 ? t = a : n !== 1 && (n = 1) : t !== -1 && (n = -1);
      }
      return t === -1 || r === -1 || n === 0 || n === 1 && t === r - 1 && t === s + 1 ? "" : e.slice(t, r);
    },
    format: _format.bind(null, "/"),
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
      const s = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let r;
      s ? (t.root = "/", r = 1) : r = 0;
      let i = -1,
        n = 0,
        a = -1,
        o = !0,
        l = e.length - 1,
        h = 0;
      for (; l >= r; --l) {
        const u = e.charCodeAt(l);
        if (u === CHAR_FORWARD_SLASH) {
          if (!o) {
            n = l + 1;
            break;
          }
          continue;
        }
        a === -1 && (o = !1, a = l + 1), u === CHAR_DOT ? i === -1 ? i = l : h !== 1 && (h = 1) : i !== -1 && (h = -1);
      }
      if (a !== -1) {
        const u = n === 0 && s ? 1 : n;
        i === -1 || h === 0 || h === 1 && i === a - 1 && i === n + 1 ? t.base = t.name = e.slice(u, a) : (t.name = e.slice(u, i), t.base = e.slice(u, a), t.ext = e.slice(i, a));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : s && (t.dir = "/"), t;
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
  delimiter = platformIsWin32 ? win32.delimiter : posix.delimiter;
function findLastIdxMonotonous(e, t, s = 0, r = e.length) {
  let i = s,
    n = r;
  for (; i < n;) {
    const a = Math.floor((i + n) / 2);
    t(e[a]) ? i = a + 1 : n = a;
  }
  return i - 1;
}
var _MonotonousArray = class e1 {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (e1.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const r of this._array) if (this._prevFindLastPredicate(r) && !t(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const s = findLastIdxMonotonous(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = s + 1, s === -1 ? void 0 : this._array[s];
  }
};
_MonotonousArray.assertInvariants = !1;
var ErrorHandler = class {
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
function onUnexpectedError(e) {
  isCancellationError(e) || errorHandler.onUnexpectedError(e);
}
function transformErrorForSerialization(e) {
  if (e instanceof Error) {
    const {
        name: t,
        message: s,
        cause: r
      } = e,
      i = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: t,
      message: s,
      stack: i,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(e),
      cause: r ? transformErrorForSerialization(r) : void 0,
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
  ErrorNoTelemetry = class K extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof K) return t;
      const s = new K();
      return s.message = t.message, s.stack = t.stack, s;
    }
    static isErrorNoTelemetry(t) {
      return t.name === "CodeExpectedError";
    }
  },
  ALLOWLIST_FOR_CANCELLATION_ERROR_LOGGING = ["composerChatService", "composerService", "composerUtilsService", "composerAgentService", "composerCapabilities", "composerDecisionsService", "aiServiceImpl", "toolsV2Service", "toolsV2HandlerRegistryService", "agentCompatService", "mockAgentStreamController", "mockComposerStreamController", "toolFormer", "ToolFormer", "tool", "agent", "Agent", "stream", "Stream", "ComposerFullInputBox", "composerActions", "cancelAll", "abortChatAndWaitForFinish", "abortGenerationUUID"],
  CANCELLATION_DEBUG_TRACE_THROTTLE_MS = 5e3,
  _nextCancellationDebugTraceTime = 0;
function shouldLogCancellationDebugTrace() {
  const e = Date.now();
  return e < _nextCancellationDebugTraceTime ? !1 : (_nextCancellationDebugTraceTime = e + CANCELLATION_DEBUG_TRACE_THROTTLE_MS, !0);
}
var _cancellationErrorLoggingEnabled = !1;
function shuffle(e, t) {
  let s;
  if (typeof t == "number") {
    let r = t;
    s = () => {
      const i = Math.sin(r++) * 179426549;
      return i - Math.floor(i);
    };
  } else s = Math.random;
  for (let r = e.length - 1; r > 0; r -= 1) {
    const i = Math.floor(s() * (r + 1)),
      n = e[r];
    e[r] = e[i], e[i] = n;
  }
}
var CompareResult;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function s(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = s;
  function r(n) {
    return n > 0;
  }
  e.isGreaterThan = r;
  function i(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = i, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(e, t) {
  return (s, r) => t(e(s), e(r));
}
var numberComparator = (e, t) => e - t,
  _CallbackIterable = class G {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(s => (t(s), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(s => (t.push(s), !0)), t;
    }
    filter(t) {
      return new G(s => this.iterate(r => t(r) ? s(r) : !0));
    }
    map(t) {
      return new G(s => this.iterate(r => s(t(r))));
    }
    some(t) {
      let s = !1;
      return this.iterate(r => (s = t(r), !s)), s;
    }
    findFirst(t) {
      let s;
      return this.iterate(r => t(r) ? (s = r, !1) : !0), s;
    }
    findLast(t) {
      let s;
      return this.iterate(r => (t(r) && (s = r), !0)), s;
    }
    findLastMaxBy(t) {
      let s,
        r = !0;
      return this.iterate(i => ((r || CompareResult.isGreaterThan(t(i, s))) && (r = !1, s = i), !0)), s;
    }
  };
_CallbackIterable.empty = new _CallbackIterable(e => {});
var _a, _b;
function groupBy(e, t) {
  const s = Object.create(null);
  for (const r of e) {
    const i = t(r);
    let n = s[i];
    n || (n = s[i] = []), n.push(r);
  }
  return s;
}
var SetWithKey = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[_a] = "SetWithKey";
    for (const s of e) this.add(s);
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
    this._map.forEach(s => e.call(t, s, s, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(e, t) {
  const s = this;
  let r = !1,
    i;
  return function () {
    if (r) return i;
    if (r = !0, t) try {
      i = e.apply(s, arguments);
    } finally {
      t();
    } else i = e.apply(s, arguments);
    return i;
  };
}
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
var _ResourceMap = class M {
  constructor(t, s) {
    if (this[_a2] = "ResourceMap", t instanceof M) this.map = new Map(t.map), this.toKey = s ?? M.defaultToKey;else if (isEntries(t)) {
      this.map = new Map(), this.toKey = s ?? M.defaultToKey;
      for (const [r, i] of t) this.set(r, i);
    } else this.map = new Map(), this.toKey = t ?? M.defaultToKey;
  }
  set(t, s) {
    return this.map.set(this.toKey(t), new ResourceMapEntry(t, s)), this;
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
  forEach(t, s) {
    typeof s < "u" && (t = t.bind(s));
    for (const [r, i] of this.map) t(i.value, i.uri, this);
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