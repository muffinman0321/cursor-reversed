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
        const d = n.charCodeAt(0);
        if (o === 1) isPathSeparator(d) && (a = 1, u = !0);else if (isPathSeparator(d)) {
          if (u = !0, isPathSeparator(n.charCodeAt(1))) {
            let c = 2,
              m = c;
            for (; c < o && !isPathSeparator(n.charCodeAt(c));) c++;
            if (c < o && c !== m) {
              const A = n.slice(m, c);
              for (m = c; c < o && isPathSeparator(n.charCodeAt(c));) c++;
              if (c < o && c !== m) {
                for (m = c; c < o && !isPathSeparator(n.charCodeAt(c));) c++;
                (c === o || c !== m) && (l = `\\\\${A}\\${n.slice(m, c)}`, a = c);
              }
            }
          } else a = 1;
        } else isWindowsDeviceRoot(d) && n.charCodeAt(1) === CHAR_COLON && (l = n.slice(0, 2), a = 2, o > 2 && isPathSeparator(n.charCodeAt(2)) && (u = !0, a = 3));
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
        const N = r.split("\\"),
          T = s.split("\\");
        N[N.length - 1] === "" && N.pop(), T[T.length - 1] === "" && T.pop();
        const k = N.length,
          R = T.length,
          D = k < R ? k : R;
        let E;
        for (E = 0; E < D && N[E].toLowerCase() === T[E].toLowerCase(); E++);
        return E === 0 ? s : E === D ? R > D ? T.slice(E).join("\\") : k > D ? "..\\".repeat(k - 1 - E) + ".." : "" : "..\\".repeat(k - E) + T.slice(E).join("\\");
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
        d = o < u ? o : u;
      let c = -1,
        m = 0;
      for (; m < d; m++) {
        const N = e.charCodeAt(i + m);
        if (N !== t.charCodeAt(a + m)) break;
        N === CHAR_BACKWARD_SLASH && (c = m);
      }
      if (m !== d) {
        if (c === -1) return s;
      } else {
        if (u > d) {
          if (t.charCodeAt(a + m) === CHAR_BACKWARD_SLASH) return s.slice(a + m + 1);
          if (m === 2) return s.slice(a + m);
        }
        o > d && (e.charCodeAt(i + m) === CHAR_BACKWARD_SLASH ? c = m : m === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let A = "";
      for (m = i + c + 1; m <= n; ++m) (m === n || e.charCodeAt(m) === CHAR_BACKWARD_SLASH) && (A += A.length === 0 ? ".." : "\\..");
      return a += c, A.length > 0 ? `${A}${s.slice(a, l)}` : (s.charCodeAt(a) === CHAR_BACKWARD_SLASH && ++a, s.slice(a, l));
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
            m = c;
          for (; c < r && !isPathSeparator(e.charCodeAt(c));) c++;
          if (c < r && c !== m) {
            for (m = c; c < r && isPathSeparator(e.charCodeAt(c));) c++;
            if (c < r && c !== m) {
              for (m = c; c < r && !isPathSeparator(e.charCodeAt(c));) c++;
              c === r ? s = c : c !== m && (s = c + 1);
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
        d = 0;
      for (; u >= s; --u) {
        if (i = e.charCodeAt(u), isPathSeparator(i)) {
          if (!l) {
            o = u + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = u + 1), i === CHAR_DOT ? n === -1 ? n = u : d !== 1 && (d = 1) : n !== -1 && (d = -1);
      }
      return a !== -1 && (n === -1 || d === 0 || d === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== s ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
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
      let d = "";
      for (u = r + l + 1; u <= s; ++u) (u === s || e.charCodeAt(u) === CHAR_FORWARD_SLASH) && (d += d.length === 0 ? ".." : "/..");
      return `${d}${t.slice(n + l)}`;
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
        const d = e.charCodeAt(l);
        if (d === CHAR_FORWARD_SLASH) {
          if (!a) {
            n = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = l + 1), d === CHAR_DOT ? i === -1 ? i = l : u !== 1 && (u = 1) : i !== -1 && (u = -1);
      }
      if (o !== -1) {
        const d = n === 0 && r ? 1 : n;
        i === -1 || u === 0 || u === 1 && i === o - 1 && i === n + 1 ? t.base = t.name = e.slice(d, o) : (t.name = e.slice(d, i), t.base = e.slice(d, o), t.ext = e.slice(i, o));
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
  indexOfTable = new Lazy(() => new Uint8Array(256)),
  MAX_POOLED_ENCODE_SCRATCH_BYTES = 512 * 1024,
  _schemePattern = /^\w[\w\d+.-]*$/,
  _singleSlashStart = /^\//,
  _doubleSlashStart = /^\/\//;
function _validateUri(e, t) {
  if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !_schemePattern.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!_singleSlashStart.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (_doubleSlashStart.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function _schemeFix(e, t) {
  return !e && !t ? "file" : e;
}
function _referenceResolution(e, t) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      t ? t[0] !== _slash && (t = _slash + t) : t = _slash;
      break;
  }
  return t;
}
var _empty = "",
  _slash = "/",
  _regexp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  URI = class V {
    static isUri(t) {
      return t instanceof V ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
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
      return isWindows && t.scheme === "file" ? s = V.file(win32.join(uriToFsPath(t, !0), ...r)).path : s = posix.join(t.path, ...r), t.with({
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
        if (t instanceof V) return t;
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
      const d = n.substr(0, u);
      n = n.substr(u + 1), u = d.lastIndexOf(":"), u === -1 ? s += r(d, !1, !1) : (s += r(d.substr(0, u), !1, !1), s += ":", s += r(d.substr(u + 1), !1, !0)), s += "@";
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
var Schemas;
(e => {
  e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
})(Schemas || (Schemas = {}));
var connectionTokenQueryName = "tkn",
  RemoteAuthoritiesImpl = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(e) {
      this._preferredWebSchema = e;
    }
    setDelegate(e) {
      this._delegate = e;
    }
    setServerRootPath(e, t) {
      this._serverRootPath = posix.join(t ?? "/", getServerProductSegment(e));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return posix.join(this._serverRootPath, Schemas.vscodeRemoteResource);
    }
    set(e, t, r) {
      this._hosts[e] = t, this._ports[e] = r;
    }
    setConnectionToken(e, t) {
      this._connectionTokens[e] = t;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(e) {
      if (this._delegate) try {
        return this._delegate(e);
      } catch (o) {
        return onUnexpectedError(o), e;
      }
      const t = e.authority;
      let r = this._hosts[t];
      r && r.indexOf(":") !== -1 && r.indexOf("[") === -1 && (r = `[${r}]`);
      const s = this._ports[t],
        i = this._connectionTokens[t];
      let n = `path=${encodeURIComponent(e.path)}`;
      return typeof i == "string" && (n += `&${connectionTokenQueryName}=${encodeURIComponent(i)}`), URI.from({
        scheme: isWeb ? this._preferredWebSchema : Schemas.vscodeRemoteResource,
        authority: `${r}:${s}`,
        path: this._remoteResourcesPath,
        query: n
      });
    }
  },
  RemoteAuthorities = new RemoteAuthoritiesImpl();
function getServerProductSegment(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var nodeModulesPath = "vs/../../node_modules",
  nodeModulesAsarPath = "vs/../../node_modules.asar",
  VSCODE_AUTHORITY = "vscode-app",
  _FileAccessImpl = class K {
    asBrowserUri(t) {
      const r = this.toUri(t);
      return this.uriToBrowserUri(r);
    }
    uriToBrowserUri(t) {
      return t.scheme === Schemas.vscodeRemote ? RemoteAuthorities.rewrite(t) : t.scheme === Schemas.file && (isNative || webWorkerOrigin === `${Schemas.vscodeFileResource}://${K.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: Schemas.vscodeFileResource,
        authority: t.authority || K.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const r = this.toUri(t);
      return this.uriToFileUri(r);
    }
    uriToFileUri(t) {
      return t.scheme === Schemas.vscodeFileResource ? t.with({
        scheme: Schemas.file,
        authority: t.authority !== K.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (URI.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const r = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(r)) return URI.joinPath(URI.parse(r, !0), t);
        const s = join(r, t);
        return URI.file(s);
      }
      throw new Error("Cannot determine URI for module id!");
    }
  };
_FileAccessImpl.FALLBACK_AUTHORITY = VSCODE_AUTHORITY;
var FileAccessImpl = _FileAccessImpl,
  FileAccess = new FileAccessImpl(),
  CacheControlheaders = Object.freeze({
    "Cache-Control": "no-cache, no-store"
  }),
  DocumentPolicyheaders = Object.freeze({
    "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
  }),
  COI;
(e => {
  const t = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  e.CoopAndCoep = Object.freeze(t.get("3"));
  const r = "vscode-coi";
  function s(n) {
    let o;
    typeof n == "string" ? o = new URL(n).searchParams : n instanceof URL ? o = n.searchParams : URI.isUri(n) && (o = new URL(n.toString(!0)).searchParams);
    const a = o?.get(r);
    if (a) return t.get(a);
  }
  e.getHeadersFromQuery = s;
  function i(n, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const l = o && a ? "3" : a ? "2" : "1";
    n instanceof URLSearchParams ? n.set(r, l) : n[r] = l;
  }
  e.addSearchParam = i;
})(COI || (COI = {}));
var _hex = [];
for (let e = 0; e < 256; e++) _hex.push(e.toString(16).padStart(2, "0"));