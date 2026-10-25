!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "858e4819-0bed-5243-8c10-cca3e7bf412b");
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
  function r() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  e.isDefaultVariant = r;
  function s() {
    return language === "en";
  }
  e.isDefault = s;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const e = [];
      $globalThis.addEventListener("message", r => {
        if (r.data && r.data.vscodeScheduleAsyncWork) for (let s = 0, i = e.length; s < i; s++) {
          const n = e[s];
          if (n.id === r.data.vscodeScheduleAsyncWork) {
            e.splice(s, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return r => {
        const s = ++t;
        e.push({
          id: s,
          callback: r
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: s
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
    constructor(e, t, r) {
      let s;
      typeof t == "string" && t.indexOf("not ") === 0 ? (s = "must not be", t = t.replace(/^not /, "")) : s = "must be";
      const i = e.indexOf(".") !== -1 ? "property" : "argument";
      let n = `The "${e}" ${i} ${s} of type ${t}`;
      n += `. Received type ${typeof r}`, super(n), this.code = "ERR_INVALID_ARG_TYPE";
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
function normalizeString(e, t, r, s) {
  let i = "",
    n = 0,
    o = -1,
    a = 0,
    l = 0;
  for (let u = 0; u <= e.length; ++u) {
    if (u < e.length) l = e.charCodeAt(u);else {
      if (s(l)) break;
      l = CHAR_FORWARD_SLASH;
    }
    if (s(l)) {
      if (!(o === u - 1 || a === 1)) if (a === 2) {
        if (i.length < 2 || n !== 2 || i.charCodeAt(i.length - 1) !== CHAR_DOT || i.charCodeAt(i.length - 2) !== CHAR_DOT) {
          if (i.length > 2) {
            const h = i.lastIndexOf(r);
            h === -1 ? (i = "", n = 0) : (i = i.slice(0, h), n = i.length - 1 - i.lastIndexOf(r)), o = u, a = 0;
            continue;
          } else if (i.length !== 0) {
            i = "", n = 0, o = u, a = 0;
            continue;
          }
        }
        t && (i += i.length > 0 ? `${r}..` : "..", n = 2);
      } else i.length > 0 ? i += `${r}${e.slice(o + 1, u)}` : i = e.slice(o + 1, u), n = u - o - 1;
      o = u, a = 0;
    } else l === CHAR_DOT && a !== -1 ? ++a : a = -1;
  }
  return i;
}
function formatExt(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function _format(e, t) {
  validateObject(t, "pathObject");
  const r = t.dir || t.root,
    s = t.base || `${t.name || ""}${formatExt(t.ext)}`;
  return r ? r === t.root ? `${r}${s}` : `${r}${e}${s}` : s;
}
var win32 = {
    resolve(...e) {
      let t = "",
        r = "",
        s = !1;
      for (let i = e.length - 1; i >= -1; i--) {
        let n;
        if (i >= 0) {
          if (n = e[i], validateString(n, `paths[${i}]`), n.length === 0) continue;
        } else t.length === 0 ? n = cwd() : (n = env[`=${t}`] || cwd(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (n = `${t}\\`));
        const o = n.length;
        let a = 0,
          l = "",
          u = !1;
        const h = n.charCodeAt(0);
        if (o === 1) isPathSeparator(h) && (a = 1, u = !0);else if (isPathSeparator(h)) {
          if (u = !0, isPathSeparator(n.charCodeAt(1))) {
            let c = 2,
              _ = c;
            for (; c < o && !isPathSeparator(n.charCodeAt(c));) c++;
            if (c < o && c !== _) {
              const N = n.slice(_, c);
              for (_ = c; c < o && isPathSeparator(n.charCodeAt(c));) c++;
              if (c < o && c !== _) {
                for (_ = c; c < o && !isPathSeparator(n.charCodeAt(c));) c++;
                (c === o || c !== _) && (l = `\\\\${N}\\${n.slice(_, c)}`, a = c);
              }
            }
          } else a = 1;
        } else isWindowsDeviceRoot(h) && n.charCodeAt(1) === CHAR_COLON && (l = n.slice(0, 2), a = 2, o > 2 && isPathSeparator(n.charCodeAt(2)) && (u = !0, a = 3));
        if (l.length > 0) if (t.length > 0) {
          if (l.toLowerCase() !== t.toLowerCase()) continue;
        } else t = l;
        if (s) {
          if (t.length > 0) break;
        } else if (r = `${n.slice(a)}\\${r}`, s = u, u && t.length > 0) break;
      }
      return r = normalizeString(r, !s, "\\", isPathSeparator), s ? `${t}\\${r}` : `${t}${r}` || ".";
    },
    normalize(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = 0,
        s,
        i = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return isPosixPathSeparator(n) ? "\\" : e;
      if (isPathSeparator(n)) {
        if (i = !0, isPathSeparator(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            const u = e.slice(l, a);
            for (l = a; a < t && isPathSeparator(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${u}\\${e.slice(l)}\\`;
              a !== l && (s = `\\\\${u}\\${e.slice(l, a)}`, r = a);
            }
          }
        } else r = 1;
      } else isWindowsDeviceRoot(n) && e.charCodeAt(1) === CHAR_COLON && (s = e.slice(0, 2), r = 2, t > 2 && isPathSeparator(e.charCodeAt(2)) && (i = !0, r = 3));
      let o = r < t ? normalizeString(e.slice(r), !i, "\\", isPathSeparator) : "";
      if (o.length === 0 && !i && (o = "."), o.length > 0 && isPathSeparator(e.charCodeAt(t - 1)) && (o += "\\"), !i && s === void 0 && e.includes(":")) {
        if (o.length >= 2 && isWindowsDeviceRoot(o.charCodeAt(0)) && o.charCodeAt(1) === CHAR_COLON) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || isPathSeparator(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return s === void 0 ? i ? `\\${o}` : o : i ? `${s}\\${o}` : `${s}${o}`;
    },
    isAbsolute(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const r = e.charCodeAt(0);
      return isPathSeparator(r) || t > 2 && isWindowsDeviceRoot(r) && e.charCodeAt(1) === CHAR_COLON && isPathSeparator(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, r;
      for (let n = 0; n < e.length; ++n) {
        const o = e[n];
        validateString(o, "path"), o.length > 0 && (t === void 0 ? t = r = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let s = !0,
        i = 0;
      if (typeof r == "string" && isPathSeparator(r.charCodeAt(0))) {
        ++i;
        const n = r.length;
        n > 1 && isPathSeparator(r.charCodeAt(1)) && (++i, n > 2 && (isPathSeparator(r.charCodeAt(2)) ? ++i : s = !1));
      }
      if (s) {
        for (; i < t.length && isPathSeparator(t.charCodeAt(i));) i++;
        i >= 2 && (t = `\\${t.slice(i)}`);
      }
      return win32.normalize(t);
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t) return "";
      const r = win32.resolve(e),
        s = win32.resolve(t);
      if (r === s || (e = r.toLowerCase(), t = s.toLowerCase(), e === t)) return "";
      if (r.length !== e.length || s.length !== t.length) {
        const y = r.split("\\"),
          x = s.split("\\");
        y[y.length - 1] === "" && y.pop(), x[x.length - 1] === "" && x.pop();
        const P = y.length,
          I = x.length,
          M = P < I ? P : I;
        let E;
        for (E = 0; E < M && y[E].toLowerCase() === x[E].toLowerCase(); E++);
        return E === 0 ? s : E === M ? I > M ? x.slice(E).join("\\") : P > M ? "..\\".repeat(P - 1 - E) + ".." : "" : "..\\".repeat(P - E) + x.slice(E).join("\\");
      }
      let i = 0;
      for (; i < e.length && e.charCodeAt(i) === CHAR_BACKWARD_SLASH;) i++;
      let n = e.length;
      for (; n - 1 > i && e.charCodeAt(n - 1) === CHAR_BACKWARD_SLASH;) n--;
      const o = n - i;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === CHAR_BACKWARD_SLASH;) a++;
      let l = t.length;
      for (; l - 1 > a && t.charCodeAt(l - 1) === CHAR_BACKWARD_SLASH;) l--;
      const u = l - a,
        h = o < u ? o : u;
      let c = -1,
        _ = 0;
      for (; _ < h; _++) {
        const y = e.charCodeAt(i + _);
        if (y !== t.charCodeAt(a + _)) break;
        y === CHAR_BACKWARD_SLASH && (c = _);
      }
      if (_ !== h) {
        if (c === -1) return s;
      } else {
        if (u > h) {
          if (t.charCodeAt(a + _) === CHAR_BACKWARD_SLASH) return s.slice(a + _ + 1);
          if (_ === 2) return s.slice(a + _);
        }
        o > h && (e.charCodeAt(i + _) === CHAR_BACKWARD_SLASH ? c = _ : _ === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let N = "";
      for (_ = i + c + 1; _ <= n; ++_) (_ === n || e.charCodeAt(_) === CHAR_BACKWARD_SLASH) && (N += N.length === 0 ? ".." : "\\..");
      return a += c, N.length > 0 ? `${N}${s.slice(a, l)}` : (s.charCodeAt(a) === CHAR_BACKWARD_SLASH && ++a, s.slice(a, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = win32.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === CHAR_BACKWARD_SLASH) {
        if (t.charCodeAt(1) === CHAR_BACKWARD_SLASH) {
          const r = t.charCodeAt(2);
          if (r !== CHAR_QUESTION_MARK && r !== CHAR_DOT) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (isWindowsDeviceRoot(t.charCodeAt(0)) && t.charCodeAt(1) === CHAR_COLON && t.charCodeAt(2) === CHAR_BACKWARD_SLASH) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = -1,
        s = 0;
      const i = e.charCodeAt(0);
      if (t === 1) return isPathSeparator(i) ? e : ".";
      if (isPathSeparator(i)) {
        if (r = s = 1, isPathSeparator(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            for (l = a; a < t && isPathSeparator(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !isPathSeparator(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== l && (r = s = a + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(i) && e.charCodeAt(1) === CHAR_COLON && (r = t > 2 && isPathSeparator(e.charCodeAt(2)) ? 3 : 2, s = r);
      let n = -1,
        o = !0;
      for (let a = t - 1; a >= s; --a) if (isPathSeparator(e.charCodeAt(a))) {
        if (!o) {
          n = a;
          break;
        }
      } else o = !1;
      if (n === -1) {
        if (r === -1) return ".";
        n = r;
      }
      return e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let r = 0,
        s = -1,
        i = !0,
        n;
      if (e.length >= 2 && isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && (r = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= r; --n) {
          const l = e.charCodeAt(n);
          if (isPathSeparator(l)) {
            if (!i) {
              r = n + 1;
              break;
            }
          } else a === -1 && (i = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (s = n) : (o = -1, s = a));
        }
        return r === s ? s = a : s === -1 && (s = e.length), e.slice(r, s);
      }
      for (n = e.length - 1; n >= r; --n) if (isPathSeparator(e.charCodeAt(n))) {
        if (!i) {
          r = n + 1;
          break;
        }
      } else s === -1 && (i = !1, s = n + 1);
      return s === -1 ? "" : e.slice(r, s);
    },
    extname(e) {
      validateString(e, "path");
      let t = 0,
        r = -1,
        s = 0,
        i = -1,
        n = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(e.charCodeAt(0)) && (t = s = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const l = e.charCodeAt(a);
        if (isPathSeparator(l)) {
          if (!n) {
            s = a + 1;
            break;
          }
          continue;
        }
        i === -1 && (n = !1, i = a + 1), l === CHAR_DOT ? r === -1 ? r = a : o !== 1 && (o = 1) : r !== -1 && (o = -1);
      }
      return r === -1 || i === -1 || o === 0 || o === 1 && r === i - 1 && r === s + 1 ? "" : e.slice(r, i);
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
      const r = e.length;
      let s = 0,
        i = e.charCodeAt(0);
      if (r === 1) return isPathSeparator(i) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (isPathSeparator(i)) {
        if (s = 1, isPathSeparator(e.charCodeAt(1))) {
          let c = 2,
            _ = c;
          for (; c < r && !isPathSeparator(e.charCodeAt(c));) c++;
          if (c < r && c !== _) {
            for (_ = c; c < r && isPathSeparator(e.charCodeAt(c));) c++;
            if (c < r && c !== _) {
              for (_ = c; c < r && !isPathSeparator(e.charCodeAt(c));) c++;
              c === r ? s = c : c !== _ && (s = c + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(i) && e.charCodeAt(1) === CHAR_COLON) {
        if (r <= 2) return t.root = t.dir = e, t;
        if (s = 2, isPathSeparator(e.charCodeAt(2))) {
          if (r === 3) return t.root = t.dir = e, t;
          s = 3;
        }
      }
      s > 0 && (t.root = e.slice(0, s));
      let n = -1,
        o = s,
        a = -1,
        l = !0,
        u = e.length - 1,
        h = 0;
      for (; u >= s; --u) {
        if (i = e.charCodeAt(u), isPathSeparator(i)) {
          if (!l) {
            o = u + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = u + 1), i === CHAR_DOT ? n === -1 ? n = u : h !== 1 && (h = 1) : n !== -1 && (h = -1);
      }
      return a !== -1 && (n === -1 || h === 0 || h === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== s ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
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
        r = !1;
      for (let s = e.length - 1; s >= 0 && !r; s--) {
        const i = e[s];
        validateString(i, `paths[${s}]`), i.length !== 0 && (t = `${i}/${t}`, r = i.charCodeAt(0) === CHAR_FORWARD_SLASH);
      }
      if (!r) {
        const s = posixCwd();
        t = `${s}/${t}`, r = s.charCodeAt(0) === CHAR_FORWARD_SLASH;
      }
      return t = normalizeString(t, !r, "/", isPosixPathSeparator), r ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH,
        r = e.charCodeAt(e.length - 1) === CHAR_FORWARD_SLASH;
      return e = normalizeString(e, !t, "/", isPosixPathSeparator), e.length === 0 ? t ? "/" : r ? "./" : "." : (r && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return validateString(e, "path"), e.length > 0 && e.charCodeAt(0) === CHAR_FORWARD_SLASH;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let r = 0; r < e.length; ++r) {
        const s = e[r];
        validateString(s, "path"), s.length > 0 && t.push(s);
      }
      return t.length === 0 ? "." : posix.normalize(t.join("/"));
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t || (e = posix.resolve(e), t = posix.resolve(t), e === t)) return "";
      const r = 1,
        s = e.length,
        i = s - r,
        n = 1,
        o = t.length - n,
        a = i < o ? i : o;
      let l = -1,
        u = 0;
      for (; u < a; u++) {
        const c = e.charCodeAt(r + u);
        if (c !== t.charCodeAt(n + u)) break;
        c === CHAR_FORWARD_SLASH && (l = u);
      }
      if (u === a) if (o > a) {
        if (t.charCodeAt(n + u) === CHAR_FORWARD_SLASH) return t.slice(n + u + 1);
        if (u === 0) return t.slice(n + u);
      } else i > a && (e.charCodeAt(r + u) === CHAR_FORWARD_SLASH ? l = u : u === 0 && (l = 0));
      let h = "";
      for (u = r + l + 1; u <= s; ++u) (u === s || e.charCodeAt(u) === CHAR_FORWARD_SLASH) && (h += h.length === 0 ? ".." : "/..");
      return `${h}${t.slice(n + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let r = -1,
        s = !0;
      for (let i = e.length - 1; i >= 1; --i) if (e.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!s) {
          r = i;
          break;
        }
      } else s = !1;
      return r === -1 ? t ? "/" : "." : t && r === 1 ? "//" : e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let r = 0,
        s = -1,
        i = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const l = e.charCodeAt(n);
          if (l === CHAR_FORWARD_SLASH) {
            if (!i) {
              r = n + 1;
              break;
            }
          } else a === -1 && (i = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (s = n) : (o = -1, s = a));
        }
        return r === s ? s = a : s === -1 && (s = e.length), e.slice(r, s);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === CHAR_FORWARD_SLASH) {
        if (!i) {
          r = n + 1;
          break;
        }
      } else s === -1 && (i = !1, s = n + 1);
      return s === -1 ? "" : e.slice(r, s);
    },
    extname(e) {
      validateString(e, "path");
      let t = -1,
        r = 0,
        s = -1,
        i = !0,
        n = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!i) {
            r = o + 1;
            break;
          }
          continue;
        }
        s === -1 && (i = !1, s = o + 1), a === "." ? t === -1 ? t = o : n !== 1 && (n = 1) : t !== -1 && (n = -1);
      }
      return t === -1 || s === -1 || n === 0 || n === 1 && t === s - 1 && t === r + 1 ? "" : e.slice(t, s);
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
      const r = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let s;
      r ? (t.root = "/", s = 1) : s = 0;
      let i = -1,
        n = 0,
        o = -1,
        a = !0,
        l = e.length - 1,
        u = 0;
      for (; l >= s; --l) {
        const h = e.charCodeAt(l);
        if (h === CHAR_FORWARD_SLASH) {
          if (!a) {
            n = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = l + 1), h === CHAR_DOT ? i === -1 ? i = l : u !== 1 && (u = 1) : i !== -1 && (u = -1);
      }
      if (o !== -1) {
        const h = n === 0 && r ? 1 : n;
        i === -1 || u === 0 || u === 1 && i === o - 1 && i === n + 1 ? t.base = t.name = e.slice(h, o) : (t.name = e.slice(h, i), t.base = e.slice(h, o), t.ext = e.slice(i, o));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : r && (t.dir = "/"), t;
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
function onUnexpectedError(e) {
  isCancellationError(e) || errorHandler.onUnexpectedError(e);
}
function transformErrorForSerialization(e) {
  if (e instanceof Error) {
    const {
        name: t,
        message: r,
        cause: s
      } = e,
      i = e.stacktrace || e.stack;
    return {
      $isError: !0,
      name: t,
      message: r,
      stack: i,
      noTelemetry: ErrorNoTelemetry.isErrorNoTelemetry(e),
      cause: s ? transformErrorForSerialization(s) : void 0,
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
  ErrorNoTelemetry = class G extends Error {
    constructor(t) {
      super(t), this.name = "CodeExpectedError";
    }
    static fromError(t) {
      if (t instanceof G) return t;
      const r = new G();
      return r.message = t.message, r.stack = t.stack, r;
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
var _cancellationErrorLoggingEnabled = !1,
  _a,
  _b;
function groupBy(e, t) {
  const r = Object.create(null);
  for (const s of e) {
    const i = t(s);
    let n = r[i];
    n || (n = r[i] = []), n.push(s);
  }
  return r;
}
var SetWithKey = class {
  constructor(e, t) {
    this.toKey = t, this._map = new Map(), this[_a] = "SetWithKey";
    for (const r of e) this.add(r);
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
    this._map.forEach(r => e.call(t, r, r, this));
  }
  [(_b = Symbol.iterator, _a = Symbol.toStringTag, _b)]() {
    return this.values();
  }
};
function createSingleCallFunction(e, t) {
  const r = this;
  let s = !1,
    i;
  return function () {
    if (s) return i;
    if (s = !0, t) try {
      i = e.apply(r, arguments);
    } finally {
      t();
    } else i = e.apply(r, arguments);
    return i;
  };
}
function findLastIdxMonotonous(e, t, r = 0, s = e.length) {
  let i = r,
    n = s;
  for (; i < n;) {
    const o = Math.floor((i + n) / 2);
    t(e[o]) ? i = o + 1 : n = o;
  }
  return i - 1;
}
var _MonotonousArray = class r1 {
  constructor(t) {
    this._array = t, this._findLastMonotonousLastIdx = 0;
  }
  findLastMonotonous(t) {
    if (r1.assertInvariants) {
      if (this._prevFindLastPredicate) {
        for (const s of this._array) if (this._prevFindLastPredicate(s) && !t(s)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
      }
      this._prevFindLastPredicate = t;
    }
    const r = findLastIdxMonotonous(this._array, t, this._findLastMonotonousLastIdx);
    return this._findLastMonotonousLastIdx = r + 1, r === -1 ? void 0 : this._array[r];
  }
};
_MonotonousArray.assertInvariants = !1;
var CompareResult;
(e => {
  function t(n) {
    return n < 0;
  }
  e.isLessThan = t;
  function r(n) {
    return n <= 0;
  }
  e.isLessThanOrEqual = r;
  function s(n) {
    return n > 0;
  }
  e.isGreaterThan = s;
  function i(n) {
    return n === 0;
  }
  e.isNeitherLessOrGreaterThan = i, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
})(CompareResult || (CompareResult = {}));
function compareBy(e, t) {
  return (r, s) => t(e(r), e(s));
}
var numberComparator = (e, t) => e - t,
  _CallbackIterable = class Q {
    constructor(t) {
      this.iterate = t;
    }
    forEach(t) {
      this.iterate(r => (t(r), !0));
    }
    toArray() {
      const t = [];
      return this.iterate(r => (t.push(r), !0)), t;
    }
    filter(t) {
      return new Q(r => this.iterate(s => t(s) ? r(s) : !0));
    }
    map(t) {
      return new Q(r => this.iterate(s => r(t(s))));
    }
    some(t) {
      let r = !1;
      return this.iterate(s => (r = t(s), !r)), r;
    }
    findFirst(t) {
      let r;
      return this.iterate(s => t(s) ? (r = s, !1) : !0), r;
    }
    findLast(t) {
      let r;
      return this.iterate(s => (t(s) && (r = s), !0)), r;
    }
    findLastMaxBy(t) {
      let r,
        s = !0;
      return this.iterate(i => ((s || CompareResult.isGreaterThan(t(i, r))) && (s = !1, r = i), !0)), r;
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
var _ResourceMap = class W {
  constructor(t, r) {
    if (this[_a2] = "ResourceMap", t instanceof W) this.map = new Map(t.map), this.toKey = r ?? W.defaultToKey;else if (isEntries(t)) {
      this.map = new Map(), this.toKey = r ?? W.defaultToKey;
      for (const [s, i] of t) this.set(s, i);
    } else this.map = new Map(), this.toKey = t ?? W.defaultToKey;
  }
  set(t, r) {
    return this.map.set(this.toKey(t), new ResourceMapEntry(t, r)), this;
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
  forEach(t, r) {
    typeof r < "u" && (t = t.bind(r));
    for (const [s, i] of this.map) t(i.value, i.uri, this);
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