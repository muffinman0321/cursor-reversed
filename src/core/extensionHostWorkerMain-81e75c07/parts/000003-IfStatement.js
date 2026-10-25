if (typeof nodeProcess == "object") {
  _isWindows = nodeProcess.platform === "win32", _isMacintosh = nodeProcess.platform === "darwin", _isLinux = nodeProcess.platform === "linux", _isLinuxSnap = _isLinux && !!nodeProcess.env.SNAP && !!nodeProcess.env.SNAP_REVISION, _isElectron = isElectronProcess, _isCI = !!nodeProcess.env.CI || !!nodeProcess.env.BUILD_ARTIFACTSTAGINGDIRECTORY, _locale = LANGUAGE_DEFAULT, _language = LANGUAGE_DEFAULT;
  const e = nodeProcess.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const a = JSON.parse(e);
    _locale = a.userLocale, _platformLocale = a.osLocale, _language = a.resolvedLanguage || LANGUAGE_DEFAULT, _translationsConfigFile = a.languagePack?.translationsConfigFile;
  } catch {}
  _isNative = !0;
} else typeof navigator == "object" && !isElectronRenderer ? (_userAgent = navigator.userAgent, _isWindows = _userAgent.indexOf("Windows") >= 0, _isMacintosh = _userAgent.indexOf("Macintosh") >= 0, _isIOS = (_userAgent.indexOf("Macintosh") >= 0 || _userAgent.indexOf("iPad") >= 0 || _userAgent.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, _isLinux = _userAgent.indexOf("Linux") >= 0, _isMobile = _userAgent?.indexOf("Mobi") >= 0, _isWeb = !0, _language = getNLSLanguage() || LANGUAGE_DEFAULT, _locale = navigator.language.toLowerCase(), _platformLocale = _locale) : console.error("Unable to resolve platform.");
var Platform = (e => (e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows", e))(Platform || {});
function PlatformToString(e) {
  switch (e) {
    case 0:
      return "Web";
    case 1:
      return "Mac";
    case 2:
      return "Linux";
    case 3:
      return "Windows";
  }
}
var _platform = 0;
_isMacintosh ? _platform = 1 : _isWindows ? _platform = 3 : _isLinux && (_platform = 2);
var isWindows = _isWindows,
  isMacintosh = _isMacintosh,
  isLinux = _isLinux,
  isNative = _isNative,
  isWeb = _isWeb,
  isWebWorker = _isWeb && typeof $globalThis.importScripts == "function",
  webWorkerOrigin = isWebWorker ? $globalThis.origin : void 0,
  isCI = _isCI,
  userAgent = _userAgent,
  language = _language,
  Language;
(e => {
  function a() {
    return language;
  }
  e.value = a;
  function n() {
    return language.length === 2 ? language === "en" : language.length >= 3 ? language[0] === "e" && language[1] === "n" && language[2] === "-" : !1;
  }
  e.isDefaultVariant = n;
  function t() {
    return language === "en";
  }
  e.isDefault = t;
})(Language || (Language = {}));
var setTimeout0IsFaster = typeof $globalThis.postMessage == "function" && !$globalThis.importScripts,
  setTimeout0 = (() => {
    if (setTimeout0IsFaster) {
      const e = [];
      $globalThis.addEventListener("message", n => {
        if (n.data && n.data.vscodeScheduleAsyncWork) for (let t = 0, s = e.length; t < s; t++) {
          const r = e[t];
          if (r.id === n.data.vscodeScheduleAsyncWork) {
            e.splice(t, 1), r.callback();
            return;
          }
        }
      });
      let a = 0;
      return n => {
        const t = ++a;
        e.push({
          id: t,
          callback: n
        }), $globalThis.postMessage({
          vscodeScheduleAsyncWork: t
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  OperatingSystem = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))(OperatingSystem || {}),
  OS = _isMacintosh || _isIOS ? 2 : _isWindows ? 1 : 3,
  _isLittleEndian = !0,
  _isLittleEndianComputed = !1;
function isLittleEndian() {
  if (!_isLittleEndianComputed) {
    _isLittleEndianComputed = !0;
    const e = new Uint8Array(2);
    e[0] = 1, e[1] = 2, _isLittleEndian = new Uint16Array(e.buffer)[0] === 513;
  }
  return _isLittleEndian;
}
var isChrome = !!(userAgent && userAgent.indexOf("Chrome") >= 0),
  isFirefox = !!(userAgent && userAgent.indexOf("Firefox") >= 0),
  isSafari = !!(!isChrome && userAgent && userAgent.indexOf("Safari") >= 0),
  isEdge = !!(userAgent && userAgent.indexOf("Edg/") >= 0),
  isAndroid = !!(userAgent && userAgent.indexOf("Android") >= 0),
  arch = nodeProcess?.arch,
  platformString = nodeProcess?.platform,
  nodeVersion = nodeProcess?.versions?.node,
  UIKind = (e => (e[e.Desktop = 1] = "Desktop", e[e.Web = 2] = "Web", e))(UIKind || {}),
  WINDOWS_SESSION_TEARDOWN_EXIT_CODES = new Set([3221226091, 1073807364]);
function createMessageOfType(e) {
  const a = VSBuffer.alloc(1);
  switch (e) {
    case 0:
      a.writeUInt8(1, 0);
      break;
    case 1:
      a.writeUInt8(2, 0);
      break;
    case 2:
      a.writeUInt8(3, 0);
      break;
  }
  return a;
}
function isMessageOfType(e, a) {
  if (e.byteLength !== 1) return !1;
  switch (e.readUInt8(0)) {
    case 1:
      return a === 0;
    case 2:
      return a === 1;
    case 3:
      return a === 2;
    default:
      return !1;
  }
}
function _definePolyfillMarks(e) {
  const a = [];
  typeof e == "number" && a.push("code/timeOrigin", e);
  function n(r, o) {
    a.push(r, o?.startTime ?? Date.now());
  }
  function t() {
    const r = [];
    for (let o = 0; o < a.length; o += 2) r.push({
      name: a[o],
      startTime: a[o + 1]
    });
    return r;
  }
  function s(r) {
    for (let o = a.length - 2; o >= 0; o -= 2) a[o] === r && a.splice(o, 2);
  }
  return {
    mark: n,
    getMarks: t,
    clearMarks: s
  };
}
function _define() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return _definePolyfillMarks();
    {
      const e = new Map();
      return {
        mark(a, n) {
          if (!e.has(a)) {
            const [t] = performance.getEntriesByName(a, "mark");
            t && e.set(a, t.startTime);
          }
          e.has(a) && performance.clearMarks(a), performance.mark(a, n);
        },
        clearMarks(a) {
          e.delete(a), performance.clearMarks(a);
        },
        getMarks() {
          let a = performance.timeOrigin;
          typeof a != "number" && (a = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const n = [];
          for (const [s, r] of e) n.push({
            name: s,
            startTime: r
          });
          for (const s of performance.getEntriesByType("mark")) n.push({
            name: s.name,
            startTime: s.startTime
          });
          n.sort((s, r) => s.startTime - r.startTime);
          const t = [{
            name: "code/timeOrigin",
            startTime: Math.round(a)
          }];
          for (const s of n) t.push({
            name: s.name,
            startTime: Math.round(a + s.startTime)
          });
          return t;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return _definePolyfillMarks(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), _definePolyfillMarks();
}
function _factory(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = _define()), e.MonacoPerformanceMarks;
}
var perf = _factory(globalThis),
  mark = perf.mark,
  getMarks = perf.getMarks,
  clearMarks = perf.clearMarks,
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
    constructor(e, a, n) {
      let t;
      typeof a == "string" && a.indexOf("not ") === 0 ? (t = "must not be", a = a.replace(/^not /, "")) : t = "must be";
      const s = e.indexOf(".") !== -1 ? "property" : "argument";
      let r = `The "${e}" ${s} ${t} of type ${a}`;
      r += `. Received type ${typeof n}`, super(r), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function validateObject(e, a) {
  if (e === null || typeof e != "object") throw new ErrorInvalidArgType(a, "Object", e);
}
function validateString(e, a) {
  if (typeof e != "string") throw new ErrorInvalidArgType(a, "string", e);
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
function normalizeString(e, a, n, t) {
  let s = "",
    r = 0,
    o = -1,
    i = 0,
    l = 0;
  for (let m = 0; m <= e.length; ++m) {
    if (m < e.length) l = e.charCodeAt(m);else {
      if (t(l)) break;
      l = CHAR_FORWARD_SLASH;
    }
    if (t(l)) {
      if (!(o === m - 1 || i === 1)) if (i === 2) {
        if (s.length < 2 || r !== 2 || s.charCodeAt(s.length - 1) !== CHAR_DOT || s.charCodeAt(s.length - 2) !== CHAR_DOT) {
          if (s.length > 2) {
            const d = s.lastIndexOf(n);
            d === -1 ? (s = "", r = 0) : (s = s.slice(0, d), r = s.length - 1 - s.lastIndexOf(n)), o = m, i = 0;
            continue;
          } else if (s.length !== 0) {
            s = "", r = 0, o = m, i = 0;
            continue;
          }
        }
        a && (s += s.length > 0 ? `${n}..` : "..", r = 2);
      } else s.length > 0 ? s += `${n}${e.slice(o + 1, m)}` : s = e.slice(o + 1, m), r = m - o - 1;
      o = m, i = 0;
    } else l === CHAR_DOT && i !== -1 ? ++i : i = -1;
  }
  return s;
}
function formatExt(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function _format2(e, a) {
  validateObject(a, "pathObject");
  const n = a.dir || a.root,
    t = a.base || `${a.name || ""}${formatExt(a.ext)}`;
  return n ? n === a.root ? `${n}${t}` : `${n}${e}${t}` : t;
}
var win32 = {
    resolve(...e) {
      let a = "",
        n = "",
        t = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let r;
        if (s >= 0) {
          if (r = e[s], validateString(r, `paths[${s}]`), r.length === 0) continue;
        } else a.length === 0 ? r = cwd() : (r = env[`=${a}`] || cwd(), (r === void 0 || r.slice(0, 2).toLowerCase() !== a.toLowerCase() && r.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (r = `${a}\\`));
        const o = r.length;
        let i = 0,
          l = "",
          m = !1;
        const d = r.charCodeAt(0);
        if (o === 1) isPathSeparator(d) && (i = 1, m = !0);else if (isPathSeparator(d)) {
          if (m = !0, isPathSeparator(r.charCodeAt(1))) {
            let c = 2,
              u = c;
            for (; c < o && !isPathSeparator(r.charCodeAt(c));) c++;
            if (c < o && c !== u) {
              const _ = r.slice(u, c);
              for (u = c; c < o && isPathSeparator(r.charCodeAt(c));) c++;
              if (c < o && c !== u) {
                for (u = c; c < o && !isPathSeparator(r.charCodeAt(c));) c++;
                (c === o || c !== u) && (l = `\\\\${_}\\${r.slice(u, c)}`, i = c);
              }
            }
          } else i = 1;
        } else isWindowsDeviceRoot(d) && r.charCodeAt(1) === CHAR_COLON && (l = r.slice(0, 2), i = 2, o > 2 && isPathSeparator(r.charCodeAt(2)) && (m = !0, i = 3));
        if (l.length > 0) if (a.length > 0) {
          if (l.toLowerCase() !== a.toLowerCase()) continue;
        } else a = l;
        if (t) {
          if (a.length > 0) break;
        } else if (n = `${r.slice(i)}\\${n}`, t = m, m && a.length > 0) break;
      }
      return n = normalizeString(n, !t, "\\", isPathSeparator), t ? `${a}\\${n}` : `${a}${n}` || ".";
    },
    normalize(e) {
      validateString(e, "path");
      const a = e.length;
      if (a === 0) return ".";
      let n = 0,
        t,
        s = !1;
      const r = e.charCodeAt(0);
      if (a === 1) return isPosixPathSeparator(r) ? "\\" : e;
      if (isPathSeparator(r)) {
        if (s = !0, isPathSeparator(e.charCodeAt(1))) {
          let i = 2,
            l = i;
          for (; i < a && !isPathSeparator(e.charCodeAt(i));) i++;
          if (i < a && i !== l) {
            const m = e.slice(l, i);
            for (l = i; i < a && isPathSeparator(e.charCodeAt(i));) i++;
            if (i < a && i !== l) {
              for (l = i; i < a && !isPathSeparator(e.charCodeAt(i));) i++;
              if (i === a) return `\\\\${m}\\${e.slice(l)}\\`;
              i !== l && (t = `\\\\${m}\\${e.slice(l, i)}`, n = i);
            }
          }
        } else n = 1;
      } else isWindowsDeviceRoot(r) && e.charCodeAt(1) === CHAR_COLON && (t = e.slice(0, 2), n = 2, a > 2 && isPathSeparator(e.charCodeAt(2)) && (s = !0, n = 3));
      let o = n < a ? normalizeString(e.slice(n), !s, "\\", isPathSeparator) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && isPathSeparator(e.charCodeAt(a - 1)) && (o += "\\"), !s && t === void 0 && e.includes(":")) {
        if (o.length >= 2 && isWindowsDeviceRoot(o.charCodeAt(0)) && o.charCodeAt(1) === CHAR_COLON) return `.\\${o}`;
        let i = e.indexOf(":");
        do if (i === a - 1 || isPathSeparator(e.charCodeAt(i + 1))) return `.\\${o}`; while ((i = e.indexOf(":", i + 1)) !== -1);
      }
      return t === void 0 ? s ? `\\${o}` : o : s ? `${t}\\${o}` : `${t}${o}`;
    },
    isAbsolute(e) {
      validateString(e, "path");
      const a = e.length;
      if (a === 0) return !1;
      const n = e.charCodeAt(0);
      return isPathSeparator(n) || a > 2 && isWindowsDeviceRoot(n) && e.charCodeAt(1) === CHAR_COLON && isPathSeparator(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let a, n;
      for (let r = 0; r < e.length; ++r) {
        const o = e[r];
        validateString(o, "path"), o.length > 0 && (a === void 0 ? a = n = o : a += `\\${o}`);
      }
      if (a === void 0) return ".";
      let t = !0,
        s = 0;
      if (typeof n == "string" && isPathSeparator(n.charCodeAt(0))) {
        ++s;
        const r = n.length;
        r > 1 && isPathSeparator(n.charCodeAt(1)) && (++s, r > 2 && (isPathSeparator(n.charCodeAt(2)) ? ++s : t = !1));
      }
      if (t) {
        for (; s < a.length && isPathSeparator(a.charCodeAt(s));) s++;
        s >= 2 && (a = `\\${a.slice(s)}`);
      }
      return win32.normalize(a);
    },
    relative(e, a) {
      if (validateString(e, "from"), validateString(a, "to"), e === a) return "";
      const n = win32.resolve(e),
        t = win32.resolve(a);
      if (n === t || (e = n.toLowerCase(), a = t.toLowerCase(), e === a)) return "";
      if (n.length !== e.length || t.length !== a.length) {
        const T = n.split("\\"),
          v = t.split("\\");
        T[T.length - 1] === "" && T.pop(), v[v.length - 1] === "" && v.pop();
        const g = T.length,
          h = v.length,
          S = g < h ? g : h;
        let y;
        for (y = 0; y < S && T[y].toLowerCase() === v[y].toLowerCase(); y++);
        return y === 0 ? t : y === S ? h > S ? v.slice(y).join("\\") : g > S ? "..\\".repeat(g - 1 - y) + ".." : "" : "..\\".repeat(g - y) + v.slice(y).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === CHAR_BACKWARD_SLASH;) s++;
      let r = e.length;
      for (; r - 1 > s && e.charCodeAt(r - 1) === CHAR_BACKWARD_SLASH;) r--;
      const o = r - s;
      let i = 0;
      for (; i < a.length && a.charCodeAt(i) === CHAR_BACKWARD_SLASH;) i++;
      let l = a.length;
      for (; l - 1 > i && a.charCodeAt(l - 1) === CHAR_BACKWARD_SLASH;) l--;
      const m = l - i,
        d = o < m ? o : m;
      let c = -1,
        u = 0;
      for (; u < d; u++) {
        const T = e.charCodeAt(s + u);
        if (T !== a.charCodeAt(i + u)) break;
        T === CHAR_BACKWARD_SLASH && (c = u);
      }
      if (u !== d) {
        if (c === -1) return t;
      } else {
        if (m > d) {
          if (a.charCodeAt(i + u) === CHAR_BACKWARD_SLASH) return t.slice(i + u + 1);
          if (u === 2) return t.slice(i + u);
        }
        o > d && (e.charCodeAt(s + u) === CHAR_BACKWARD_SLASH ? c = u : u === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let _ = "";
      for (u = s + c + 1; u <= r; ++u) (u === r || e.charCodeAt(u) === CHAR_BACKWARD_SLASH) && (_ += _.length === 0 ? ".." : "\\..");
      return i += c, _.length > 0 ? `${_}${t.slice(i, l)}` : (t.charCodeAt(i) === CHAR_BACKWARD_SLASH && ++i, t.slice(i, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const a = win32.resolve(e);
      if (a.length <= 2) return e;
      if (a.charCodeAt(0) === CHAR_BACKWARD_SLASH) {
        if (a.charCodeAt(1) === CHAR_BACKWARD_SLASH) {
          const n = a.charCodeAt(2);
          if (n !== CHAR_QUESTION_MARK && n !== CHAR_DOT) return `\\\\?\\UNC\\${a.slice(2)}`;
        }
      } else if (isWindowsDeviceRoot(a.charCodeAt(0)) && a.charCodeAt(1) === CHAR_COLON && a.charCodeAt(2) === CHAR_BACKWARD_SLASH) return `\\\\?\\${a}`;
      return a;
    },
    dirname(e) {
      validateString(e, "path");
      const a = e.length;
      if (a === 0) return ".";
      let n = -1,
        t = 0;
      const s = e.charCodeAt(0);
      if (a === 1) return isPathSeparator(s) ? e : ".";
      if (isPathSeparator(s)) {
        if (n = t = 1, isPathSeparator(e.charCodeAt(1))) {
          let i = 2,
            l = i;
          for (; i < a && !isPathSeparator(e.charCodeAt(i));) i++;
          if (i < a && i !== l) {
            for (l = i; i < a && isPathSeparator(e.charCodeAt(i));) i++;
            if (i < a && i !== l) {
              for (l = i; i < a && !isPathSeparator(e.charCodeAt(i));) i++;
              if (i === a) return e;
              i !== l && (n = t = i + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(s) && e.charCodeAt(1) === CHAR_COLON && (n = a > 2 && isPathSeparator(e.charCodeAt(2)) ? 3 : 2, t = n);
      let r = -1,
        o = !0;
      for (let i = a - 1; i >= t; --i) if (isPathSeparator(e.charCodeAt(i))) {
        if (!o) {
          r = i;
          break;
        }
      } else o = !1;
      if (r === -1) {
        if (n === -1) return ".";
        r = n;
      }
      return e.slice(0, r);
    },
    basename(e, a) {
      a !== void 0 && validateString(a, "suffix"), validateString(e, "path");
      let n = 0,
        t = -1,
        s = !0,
        r;
      if (e.length >= 2 && isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && (n = 2), a !== void 0 && a.length > 0 && a.length <= e.length) {
        if (a === e) return "";
        let o = a.length - 1,
          i = -1;
        for (r = e.length - 1; r >= n; --r) {
          const l = e.charCodeAt(r);
          if (isPathSeparator(l)) {
            if (!s) {
              n = r + 1;
              break;
            }
          } else i === -1 && (s = !1, i = r + 1), o >= 0 && (l === a.charCodeAt(o) ? --o === -1 && (t = r) : (o = -1, t = i));
        }
        return n === t ? t = i : t === -1 && (t = e.length), e.slice(n, t);
      }
      for (r = e.length - 1; r >= n; --r) if (isPathSeparator(e.charCodeAt(r))) {
        if (!s) {
          n = r + 1;
          break;
        }
      } else t === -1 && (s = !1, t = r + 1);
      return t === -1 ? "" : e.slice(n, t);
    },
    extname(e) {
      validateString(e, "path");
      let a = 0,
        n = -1,
        t = 0,
        s = -1,
        r = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(e.charCodeAt(0)) && (a = t = 2);
      for (let i = e.length - 1; i >= a; --i) {
        const l = e.charCodeAt(i);
        if (isPathSeparator(l)) {
          if (!r) {
            t = i + 1;
            break;
          }
          continue;
        }
        s === -1 && (r = !1, s = i + 1), l === CHAR_DOT ? n === -1 ? n = i : o !== 1 && (o = 1) : n !== -1 && (o = -1);
      }
      return n === -1 || s === -1 || o === 0 || o === 1 && n === s - 1 && n === t + 1 ? "" : e.slice(n, s);
    },
    format: _format2.bind(null, "\\"),
    parse(e) {
      validateString(e, "path");
      const a = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return a;
      const n = e.length;
      let t = 0,
        s = e.charCodeAt(0);
      if (n === 1) return isPathSeparator(s) ? (a.root = a.dir = e, a) : (a.base = a.name = e, a);
      if (isPathSeparator(s)) {
        if (t = 1, isPathSeparator(e.charCodeAt(1))) {
          let c = 2,
            u = c;
          for (; c < n && !isPathSeparator(e.charCodeAt(c));) c++;
          if (c < n && c !== u) {
            for (u = c; c < n && isPathSeparator(e.charCodeAt(c));) c++;
            if (c < n && c !== u) {
              for (u = c; c < n && !isPathSeparator(e.charCodeAt(c));) c++;
              c === n ? t = c : c !== u && (t = c + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(s) && e.charCodeAt(1) === CHAR_COLON) {
        if (n <= 2) return a.root = a.dir = e, a;
        if (t = 2, isPathSeparator(e.charCodeAt(2))) {
          if (n === 3) return a.root = a.dir = e, a;
          t = 3;
        }
      }
      t > 0 && (a.root = e.slice(0, t));
      let r = -1,
        o = t,
        i = -1,
        l = !0,
        m = e.length - 1,
        d = 0;
      for (; m >= t; --m) {
        if (s = e.charCodeAt(m), isPathSeparator(s)) {
          if (!l) {
            o = m + 1;
            break;
          }
          continue;
        }
        i === -1 && (l = !1, i = m + 1), s === CHAR_DOT ? r === -1 ? r = m : d !== 1 && (d = 1) : r !== -1 && (d = -1);
      }
      return i !== -1 && (r === -1 || d === 0 || d === 1 && r === i - 1 && r === o + 1 ? a.base = a.name = e.slice(o, i) : (a.name = e.slice(o, r), a.base = e.slice(o, i), a.ext = e.slice(r, i))), o > 0 && o !== t ? a.dir = e.slice(0, o - 1) : a.dir = a.root, a;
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
        const a = cwd().replace(e, "/");
        return a.slice(a.indexOf("/"));
      };
    }
    return () => cwd();
  })(),
  posix = {
    resolve(...e) {
      let a = "",
        n = !1;
      for (let t = e.length - 1; t >= 0 && !n; t--) {
        const s = e[t];
        validateString(s, `paths[${t}]`), s.length !== 0 && (a = `${s}/${a}`, n = s.charCodeAt(0) === CHAR_FORWARD_SLASH);
      }
      if (!n) {
        const t = posixCwd();
        a = `${t}/${a}`, n = t.charCodeAt(0) === CHAR_FORWARD_SLASH;
      }
      return a = normalizeString(a, !n, "/", isPosixPathSeparator), n ? `/${a}` : a.length > 0 ? a : ".";
    },
    normalize(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const a = e.charCodeAt(0) === CHAR_FORWARD_SLASH,
        n = e.charCodeAt(e.length - 1) === CHAR_FORWARD_SLASH;
      return e = normalizeString(e, !a, "/", isPosixPathSeparator), e.length === 0 ? a ? "/" : n ? "./" : "." : (n && (e += "/"), a ? `/${e}` : e);
    },
    isAbsolute(e) {
      return validateString(e, "path"), e.length > 0 && e.charCodeAt(0) === CHAR_FORWARD_SLASH;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const a = [];
      for (let n = 0; n < e.length; ++n) {
        const t = e[n];
        validateString(t, "path"), t.length > 0 && a.push(t);
      }
      return a.length === 0 ? "." : posix.normalize(a.join("/"));
    },
    relative(e, a) {
      if (validateString(e, "from"), validateString(a, "to"), e === a || (e = posix.resolve(e), a = posix.resolve(a), e === a)) return "";
      const n = 1,
        t = e.length,
        s = t - n,
        r = 1,
        o = a.length - r,
        i = s < o ? s : o;
      let l = -1,
        m = 0;
      for (; m < i; m++) {
        const c = e.charCodeAt(n + m);
        if (c !== a.charCodeAt(r + m)) break;
        c === CHAR_FORWARD_SLASH && (l = m);
      }
      if (m === i) if (o > i) {
        if (a.charCodeAt(r + m) === CHAR_FORWARD_SLASH) return a.slice(r + m + 1);
        if (m === 0) return a.slice(r + m);
      } else s > i && (e.charCodeAt(n + m) === CHAR_FORWARD_SLASH ? l = m : m === 0 && (l = 0));
      let d = "";
      for (m = n + l + 1; m <= t; ++m) (m === t || e.charCodeAt(m) === CHAR_FORWARD_SLASH) && (d += d.length === 0 ? ".." : "/..");
      return `${d}${a.slice(r + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const a = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let n = -1,
        t = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === CHAR_FORWARD_SLASH) {
        if (!t) {
          n = s;
          break;
        }
      } else t = !1;
      return n === -1 ? a ? "/" : "." : a && n === 1 ? "//" : e.slice(0, n);
    },
    basename(e, a) {
      a !== void 0 && validateString(a, "suffix"), validateString(e, "path");
      let n = 0,
        t = -1,
        s = !0,
        r;
      if (a !== void 0 && a.length > 0 && a.length <= e.length) {
        if (a === e) return "";
        let o = a.length - 1,
          i = -1;
        for (r = e.length - 1; r >= 0; --r) {
          const l = e.charCodeAt(r);
          if (l === CHAR_FORWARD_SLASH) {
            if (!s) {
              n = r + 1;
              break;
            }
          } else i === -1 && (s = !1, i = r + 1), o >= 0 && (l === a.charCodeAt(o) ? --o === -1 && (t = r) : (o = -1, t = i));
        }
        return n === t ? t = i : t === -1 && (t = e.length), e.slice(n, t);
      }
      for (r = e.length - 1; r >= 0; --r) if (e.charCodeAt(r) === CHAR_FORWARD_SLASH) {
        if (!s) {
          n = r + 1;
          break;
        }
      } else t === -1 && (s = !1, t = r + 1);
      return t === -1 ? "" : e.slice(n, t);
    },
    extname(e) {
      validateString(e, "path");
      let a = -1,
        n = 0,
        t = -1,
        s = !0,
        r = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const i = e[o];
        if (i === "/") {
          if (!s) {
            n = o + 1;
            break;
          }
          continue;
        }
        t === -1 && (s = !1, t = o + 1), i === "." ? a === -1 ? a = o : r !== 1 && (r = 1) : a !== -1 && (r = -1);
      }
      return a === -1 || t === -1 || r === 0 || r === 1 && a === t - 1 && a === n + 1 ? "" : e.slice(a, t);
    },
    format: _format2.bind(null, "/"),
    parse(e) {
      validateString(e, "path");
      const a = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return a;
      const n = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let t;
      n ? (a.root = "/", t = 1) : t = 0;
      let s = -1,
        r = 0,
        o = -1,
        i = !0,
        l = e.length - 1,
        m = 0;
      for (; l >= t; --l) {
        const d = e.charCodeAt(l);
        if (d === CHAR_FORWARD_SLASH) {
          if (!i) {
            r = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (i = !1, o = l + 1), d === CHAR_DOT ? s === -1 ? s = l : m !== 1 && (m = 1) : s !== -1 && (m = -1);
      }
      if (o !== -1) {
        const d = r === 0 && n ? 1 : r;
        s === -1 || m === 0 || m === 1 && s === o - 1 && s === r + 1 ? a.base = a.name = e.slice(d, o) : (a.name = e.slice(d, s), a.base = e.slice(d, o), a.ext = e.slice(s, o));
      }
      return r > 0 ? a.dir = e.slice(0, r - 1) : n && (a.dir = "/"), a;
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
  shortcutEvent = Object.freeze(function (e, a) {
    const n = setTimeout(e.bind(a), 0);
    return {
      dispose() {
        clearTimeout(n);
      }
    };
  }),
  CancellationToken;
(e => {
  function a(n) {
    return n === e.None || n === e.Cancelled || n instanceof MutableToken ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
  }
  e.isCancellationToken = a, e.None = Object.freeze({
    isCancellationRequested: !1,
    onCancellationRequested: Event2.None
  }), e.Cancelled = Object.freeze({
    isCancellationRequested: !0,
    onCancellationRequested: shortcutEvent
  });
})(CancellationToken || (CancellationToken = {}));
var MutableToken = class {
    constructor() {
      this._isCancelled = !1, this._emitter = null;
    }
    cancel() {
      this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      return this._isCancelled ? shortcutEvent : (this._emitter || (this._emitter = new Emitter()), this._emitter.event);
    }
    dispose() {
      this._emitter && (this._emitter.dispose(), this._emitter = null);
    }
  },
  CancellationTokenSource = class {
    constructor(e) {
      this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
    }
    get token() {
      return this._token || (this._token = new MutableToken()), this._token;
    }
    cancel() {
      this._token ? this._token instanceof MutableToken && this._token.cancel() : this._token = CancellationToken.Cancelled;
    }
    dispose(e = !1) {
      e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof MutableToken && this._token.dispose() : this._token = CancellationToken.None;
    }
  };
function cancellationTokenSourceFromAbortSignal(e) {
  const a = new CancellationTokenSource();
  let n;
  e && (e.aborted ? a.cancel() : (n = () => a.cancel(), e.addEventListener("abort", n, {
    once: !0
  })));
  const t = () => {
    e && n && e.removeEventListener("abort", n), a.dispose();
  };
  return {
    get token() {
      return a.token;
    },
    dispose: t,
    [Symbol.dispose]: t
  };
}
function identity(e) {
  return e;
}
var LRUCachedFunction = class {
  constructor(e, a) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = identity) : (this._fn = a, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const a = this._computeKey(e);
    return this.lastArgKey !== a && (this.lastArgKey = a, this.lastCache = this._fn(e)), this.lastCache;
  }
};
function isFalsyOrWhitespace(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
var _format2Regexp = /{([^}]+)}/g;
function format2(e, a) {
  return Object.keys(a).length === 0 ? e : e.replace(_format2Regexp, (n, t) => a[t] ?? n);
}
function escapeRegExpCharacters(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function count(e, a) {
  let n = 0,
    t = e.indexOf(a);
  for (; t !== -1;) n++, t = e.indexOf(a, t + a.length);
  return n;
}
function rtrim(e, a) {
  if (!e || !a) return e;
  const n = a.length,
    t = e.length;
  if (n === 1) {
    let r = t;
    const o = a.charCodeAt(0);
    for (; r > 0 && e.charCodeAt(r - 1) === o;) r--;
    return e.substring(0, r);
  }
  let s = t;
  for (; s > 0 && e.endsWith(a, s);) s -= n;
  return e.substring(0, s);
}
function createRegExp(e, a, n = {}) {
  if (!e) throw new Error("Cannot create regex from empty string");
  a || (e = escapeRegExpCharacters(e)), n.wholeWord && (/\B/.test(e.charAt(0)) || (e = "\\b" + e), /\B/.test(e.charAt(e.length - 1)) || (e = e + "\\b"));
  let t = "";
  return n.global && (t += "g"), n.matchCase || (t += "i"), n.multiline && (t += "m"), n.unicode && (t += "u"), new RegExp(e, t);
}
function regExpLeadsToEndlessLoop(e) {
  return e.source === "^" || e.source === "^$" || e.source === "$" || e.source === "^\\s*$" ? !1 : !!(e.exec("") && e.lastIndex === 0);
}
function splitLines(e) {
  return e.split(/\r\n|\r|\n/);
}
function firstNonWhitespaceIndex(e) {
  for (let a = 0, n = e.length; a < n; a++) {
    const t = e.charCodeAt(a);
    if (t !== 32 && t !== 9) return a;
  }
  return -1;
}
function lastNonWhitespaceIndex(e, a = e.length - 1) {
  for (let n = a; n >= 0; n--) {
    const t = e.charCodeAt(n);
    if (t !== 32 && t !== 9) return n;
  }
  return -1;
}
function compare(e, a) {
  return e < a ? -1 : e > a ? 1 : 0;
}
function compareSubstring(e, a, n = 0, t = e.length, s = 0, r = a.length) {
  for (; n < t && s < r; n++, s++) {
    const l = e.charCodeAt(n),
      m = a.charCodeAt(s);
    if (l < m) return -1;
    if (l > m) return 1;
  }
  const o = t - n,
    i = r - s;
  return o < i ? -1 : o > i ? 1 : 0;
}
function compareIgnoreCase(e, a) {
  return compareSubstringIgnoreCase(e, a, 0, e.length, 0, a.length);
}
function compareSubstringIgnoreCase(e, a, n = 0, t = e.length, s = 0, r = a.length) {
  for (; n < t && s < r; n++, s++) {
    let l = e.charCodeAt(n),
      m = a.charCodeAt(s);
    if (l === m) continue;
    if (l >= 128 || m >= 128) return compareSubstring(e.toLowerCase(), a.toLowerCase(), n, t, s, r);
    isLowerAsciiLetter(l) && (l -= 32), isLowerAsciiLetter(m) && (m -= 32);
    const d = l - m;
    if (d !== 0) return d;
  }
  const o = t - n,
    i = r - s;
  return o < i ? -1 : o > i ? 1 : 0;
}
function isLowerAsciiLetter(e) {
  return e >= 97 && e <= 122;
}
function isUpperAsciiLetter(e) {
  return e >= 65 && e <= 90;
}
function equalsIgnoreCase(e, a) {
  return e.length === a.length && compareSubstringIgnoreCase(e, a) === 0;
}
function startsWithIgnoreCase(e, a) {
  const n = a.length;
  return a.length > e.length ? !1 : compareSubstringIgnoreCase(e, a, 0, n) === 0;
}
function endsWithIgnoreCase(e, a) {
  const n = e.length,
    t = n - a.length;
  return t >= 0 && compareSubstringIgnoreCase(e, a, t, n) === 0;
}
function commonPrefixLength(e, a) {
  const n = Math.min(e.length, a.length);
  let t;
  for (t = 0; t < n; t++) if (e.charCodeAt(t) !== a.charCodeAt(t)) return t;
  return n;
}
function isHighSurrogate(e) {
  return 55296 <= e && e <= 56319;
}
function isLowSurrogate(e) {
  return 56320 <= e && e <= 57343;
}
function computeCodePoint(e, a) {
  return (e - 55296 << 10) + (a - 56320) + 65536;
}
function getNextCodePoint(e, a, n) {
  const t = e.charCodeAt(n);
  if (isHighSurrogate(t) && n + 1 < a) {
    const s = e.charCodeAt(n + 1);
    if (isLowSurrogate(s)) return computeCodePoint(t, s);
  }
  return t;
}
function getPrevCodePoint(e, a) {
  const n = e.charCodeAt(a - 1);
  if (isLowSurrogate(n) && a > 1) {
    const t = e.charCodeAt(a - 2);
    if (isHighSurrogate(t)) return computeCodePoint(t, n);
  }
  return n;
}