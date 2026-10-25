var win32 = {
    resolve(...t) {
      let e = "",
        n = "",
        r = !1;
      for (let i = t.length - 1; i >= -1; i--) {
        let s;
        if (i >= 0) {
          if (s = t[i], validateString(s, `paths[${i}]`), s.length === 0) continue;
        } else e.length === 0 ? s = cwd() : (s = env[`=${e}`] || cwd(), (s === void 0 || s.slice(0, 2).toLowerCase() !== e.toLowerCase() && s.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (s = `${e}\\`));
        const o = s.length;
        let a = 0,
          u = "",
          l = !1;
        const f = s.charCodeAt(0);
        if (o === 1) isPathSeparator(f) && (a = 1, l = !0);else if (isPathSeparator(f)) {
          if (l = !0, isPathSeparator(s.charCodeAt(1))) {
            let c = 2,
              m = c;
            for (; c < o && !isPathSeparator(s.charCodeAt(c));) c++;
            if (c < o && c !== m) {
              const h = s.slice(m, c);
              for (m = c; c < o && isPathSeparator(s.charCodeAt(c));) c++;
              if (c < o && c !== m) {
                for (m = c; c < o && !isPathSeparator(s.charCodeAt(c));) c++;
                (c === o || c !== m) && (u = `\\\\${h}\\${s.slice(m, c)}`, a = c);
              }
            }
          } else a = 1;
        } else isWindowsDeviceRoot(f) && s.charCodeAt(1) === CHAR_COLON && (u = s.slice(0, 2), a = 2, o > 2 && isPathSeparator(s.charCodeAt(2)) && (l = !0, a = 3));
        if (u.length > 0) if (e.length > 0) {
          if (u.toLowerCase() !== e.toLowerCase()) continue;
        } else e = u;
        if (r) {
          if (e.length > 0) break;
        } else if (n = `${s.slice(a)}\\${n}`, r = l, l && e.length > 0) break;
      }
      return n = normalizeString(n, !r, "\\", isPathSeparator), r ? `${e}\\${n}` : `${e}${n}` || ".";
    },
    normalize(t) {
      validateString(t, "path");
      const e = t.length;
      if (e === 0) return ".";
      let n = 0,
        r,
        i = !1;
      const s = t.charCodeAt(0);
      if (e === 1) return isPosixPathSeparator(s) ? "\\" : t;
      if (isPathSeparator(s)) {
        if (i = !0, isPathSeparator(t.charCodeAt(1))) {
          let a = 2,
            u = a;
          for (; a < e && !isPathSeparator(t.charCodeAt(a));) a++;
          if (a < e && a !== u) {
            const l = t.slice(u, a);
            for (u = a; a < e && isPathSeparator(t.charCodeAt(a));) a++;
            if (a < e && a !== u) {
              for (u = a; a < e && !isPathSeparator(t.charCodeAt(a));) a++;
              if (a === e) return `\\\\${l}\\${t.slice(u)}\\`;
              a !== u && (r = `\\\\${l}\\${t.slice(u, a)}`, n = a);
            }
          }
        } else n = 1;
      } else isWindowsDeviceRoot(s) && t.charCodeAt(1) === CHAR_COLON && (r = t.slice(0, 2), n = 2, e > 2 && isPathSeparator(t.charCodeAt(2)) && (i = !0, n = 3));
      let o = n < e ? normalizeString(t.slice(n), !i, "\\", isPathSeparator) : "";
      if (o.length === 0 && !i && (o = "."), o.length > 0 && isPathSeparator(t.charCodeAt(e - 1)) && (o += "\\"), !i && r === void 0 && t.includes(":")) {
        if (o.length >= 2 && isWindowsDeviceRoot(o.charCodeAt(0)) && o.charCodeAt(1) === CHAR_COLON) return `.\\${o}`;
        let a = t.indexOf(":");
        do if (a === e - 1 || isPathSeparator(t.charCodeAt(a + 1))) return `.\\${o}`; while ((a = t.indexOf(":", a + 1)) !== -1);
      }
      return r === void 0 ? i ? `\\${o}` : o : i ? `${r}\\${o}` : `${r}${o}`;
    },
    isAbsolute(t) {
      validateString(t, "path");
      const e = t.length;
      if (e === 0) return !1;
      const n = t.charCodeAt(0);
      return isPathSeparator(n) || e > 2 && isWindowsDeviceRoot(n) && t.charCodeAt(1) === CHAR_COLON && isPathSeparator(t.charCodeAt(2));
    },
    join(...t) {
      if (t.length === 0) return ".";
      let e, n;
      for (let s = 0; s < t.length; ++s) {
        const o = t[s];
        validateString(o, "path"), o.length > 0 && (e === void 0 ? e = n = o : e += `\\${o}`);
      }
      if (e === void 0) return ".";
      let r = !0,
        i = 0;
      if (typeof n == "string" && isPathSeparator(n.charCodeAt(0))) {
        ++i;
        const s = n.length;
        s > 1 && isPathSeparator(n.charCodeAt(1)) && (++i, s > 2 && (isPathSeparator(n.charCodeAt(2)) ? ++i : r = !1));
      }
      if (r) {
        for (; i < e.length && isPathSeparator(e.charCodeAt(i));) i++;
        i >= 2 && (e = `\\${e.slice(i)}`);
      }
      return win32.normalize(e);
    },
    relative(t, e) {
      if (validateString(t, "from"), validateString(e, "to"), t === e) return "";
      const n = win32.resolve(t),
        r = win32.resolve(e);
      if (n === r || (t = n.toLowerCase(), e = r.toLowerCase(), t === e)) return "";
      if (n.length !== t.length || r.length !== e.length) {
        const g = n.split("\\"),
          p = r.split("\\");
        g[g.length - 1] === "" && g.pop(), p[p.length - 1] === "" && p.pop();
        const E = g.length,
          d = p.length,
          w = E < d ? E : d;
        let b;
        for (b = 0; b < w && g[b].toLowerCase() === p[b].toLowerCase(); b++);
        return b === 0 ? r : b === w ? d > w ? p.slice(b).join("\\") : E > w ? "..\\".repeat(E - 1 - b) + ".." : "" : "..\\".repeat(E - b) + p.slice(b).join("\\");
      }
      let i = 0;
      for (; i < t.length && t.charCodeAt(i) === CHAR_BACKWARD_SLASH;) i++;
      let s = t.length;
      for (; s - 1 > i && t.charCodeAt(s - 1) === CHAR_BACKWARD_SLASH;) s--;
      const o = s - i;
      let a = 0;
      for (; a < e.length && e.charCodeAt(a) === CHAR_BACKWARD_SLASH;) a++;
      let u = e.length;
      for (; u - 1 > a && e.charCodeAt(u - 1) === CHAR_BACKWARD_SLASH;) u--;
      const l = u - a,
        f = o < l ? o : l;
      let c = -1,
        m = 0;
      for (; m < f; m++) {
        const g = t.charCodeAt(i + m);
        if (g !== e.charCodeAt(a + m)) break;
        g === CHAR_BACKWARD_SLASH && (c = m);
      }
      if (m !== f) {
        if (c === -1) return r;
      } else {
        if (l > f) {
          if (e.charCodeAt(a + m) === CHAR_BACKWARD_SLASH) return r.slice(a + m + 1);
          if (m === 2) return r.slice(a + m);
        }
        o > f && (t.charCodeAt(i + m) === CHAR_BACKWARD_SLASH ? c = m : m === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let h = "";
      for (m = i + c + 1; m <= s; ++m) (m === s || t.charCodeAt(m) === CHAR_BACKWARD_SLASH) && (h += h.length === 0 ? ".." : "\\..");
      return a += c, h.length > 0 ? `${h}${r.slice(a, u)}` : (r.charCodeAt(a) === CHAR_BACKWARD_SLASH && ++a, r.slice(a, u));
    },
    toNamespacedPath(t) {
      if (typeof t != "string" || t.length === 0) return t;
      const e = win32.resolve(t);
      if (e.length <= 2) return t;
      if (e.charCodeAt(0) === CHAR_BACKWARD_SLASH) {
        if (e.charCodeAt(1) === CHAR_BACKWARD_SLASH) {
          const n = e.charCodeAt(2);
          if (n !== CHAR_QUESTION_MARK && n !== CHAR_DOT) return `\\\\?\\UNC\\${e.slice(2)}`;
        }
      } else if (isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && e.charCodeAt(2) === CHAR_BACKWARD_SLASH) return `\\\\?\\${e}`;
      return e;
    },
    dirname(t) {
      validateString(t, "path");
      const e = t.length;
      if (e === 0) return ".";
      let n = -1,
        r = 0;
      const i = t.charCodeAt(0);
      if (e === 1) return isPathSeparator(i) ? t : ".";
      if (isPathSeparator(i)) {
        if (n = r = 1, isPathSeparator(t.charCodeAt(1))) {
          let a = 2,
            u = a;
          for (; a < e && !isPathSeparator(t.charCodeAt(a));) a++;
          if (a < e && a !== u) {
            for (u = a; a < e && isPathSeparator(t.charCodeAt(a));) a++;
            if (a < e && a !== u) {
              for (u = a; a < e && !isPathSeparator(t.charCodeAt(a));) a++;
              if (a === e) return t;
              a !== u && (n = r = a + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(i) && t.charCodeAt(1) === CHAR_COLON && (n = e > 2 && isPathSeparator(t.charCodeAt(2)) ? 3 : 2, r = n);
      let s = -1,
        o = !0;
      for (let a = e - 1; a >= r; --a) if (isPathSeparator(t.charCodeAt(a))) {
        if (!o) {
          s = a;
          break;
        }
      } else o = !1;
      if (s === -1) {
        if (n === -1) return ".";
        s = n;
      }
      return t.slice(0, s);
    },
    basename(t, e) {
      e !== void 0 && validateString(e, "suffix"), validateString(t, "path");
      let n = 0,
        r = -1,
        i = !0,
        s;
      if (t.length >= 2 && isWindowsDeviceRoot(t.charCodeAt(0)) && t.charCodeAt(1) === CHAR_COLON && (n = 2), e !== void 0 && e.length > 0 && e.length <= t.length) {
        if (e === t) return "";
        let o = e.length - 1,
          a = -1;
        for (s = t.length - 1; s >= n; --s) {
          const u = t.charCodeAt(s);
          if (isPathSeparator(u)) {
            if (!i) {
              n = s + 1;
              break;
            }
          } else a === -1 && (i = !1, a = s + 1), o >= 0 && (u === e.charCodeAt(o) ? --o === -1 && (r = s) : (o = -1, r = a));
        }
        return n === r ? r = a : r === -1 && (r = t.length), t.slice(n, r);
      }
      for (s = t.length - 1; s >= n; --s) if (isPathSeparator(t.charCodeAt(s))) {
        if (!i) {
          n = s + 1;
          break;
        }
      } else r === -1 && (i = !1, r = s + 1);
      return r === -1 ? "" : t.slice(n, r);
    },
    extname(t) {
      validateString(t, "path");
      let e = 0,
        n = -1,
        r = 0,
        i = -1,
        s = !0,
        o = 0;
      t.length >= 2 && t.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(t.charCodeAt(0)) && (e = r = 2);
      for (let a = t.length - 1; a >= e; --a) {
        const u = t.charCodeAt(a);
        if (isPathSeparator(u)) {
          if (!s) {
            r = a + 1;
            break;
          }
          continue;
        }
        i === -1 && (s = !1, i = a + 1), u === CHAR_DOT ? n === -1 ? n = a : o !== 1 && (o = 1) : n !== -1 && (o = -1);
      }
      return n === -1 || i === -1 || o === 0 || o === 1 && n === i - 1 && n === r + 1 ? "" : t.slice(n, i);
    },
    format: _format.bind(null, "\\"),
    parse(t) {
      validateString(t, "path");
      const e = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (t.length === 0) return e;
      const n = t.length;
      let r = 0,
        i = t.charCodeAt(0);
      if (n === 1) return isPathSeparator(i) ? (e.root = e.dir = t, e) : (e.base = e.name = t, e);
      if (isPathSeparator(i)) {
        if (r = 1, isPathSeparator(t.charCodeAt(1))) {
          let c = 2,
            m = c;
          for (; c < n && !isPathSeparator(t.charCodeAt(c));) c++;
          if (c < n && c !== m) {
            for (m = c; c < n && isPathSeparator(t.charCodeAt(c));) c++;
            if (c < n && c !== m) {
              for (m = c; c < n && !isPathSeparator(t.charCodeAt(c));) c++;
              c === n ? r = c : c !== m && (r = c + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(i) && t.charCodeAt(1) === CHAR_COLON) {
        if (n <= 2) return e.root = e.dir = t, e;
        if (r = 2, isPathSeparator(t.charCodeAt(2))) {
          if (n === 3) return e.root = e.dir = t, e;
          r = 3;
        }
      }
      r > 0 && (e.root = t.slice(0, r));
      let s = -1,
        o = r,
        a = -1,
        u = !0,
        l = t.length - 1,
        f = 0;
      for (; l >= r; --l) {
        if (i = t.charCodeAt(l), isPathSeparator(i)) {
          if (!u) {
            o = l + 1;
            break;
          }
          continue;
        }
        a === -1 && (u = !1, a = l + 1), i === CHAR_DOT ? s === -1 ? s = l : f !== 1 && (f = 1) : s !== -1 && (f = -1);
      }
      return a !== -1 && (s === -1 || f === 0 || f === 1 && s === a - 1 && s === o + 1 ? e.base = e.name = t.slice(o, a) : (e.name = t.slice(o, s), e.base = t.slice(o, a), e.ext = t.slice(s, a))), o > 0 && o !== r ? e.dir = t.slice(0, o - 1) : e.dir = e.root, e;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  posixCwd = (() => {
    if (platformIsWin32) {
      const t = /\\/g;
      return () => {
        const e = cwd().replace(t, "/");
        return e.slice(e.indexOf("/"));
      };
    }
    return () => cwd();
  })(),
  posix = {
    resolve(...t) {
      let e = "",
        n = !1;
      for (let r = t.length - 1; r >= 0 && !n; r--) {
        const i = t[r];
        validateString(i, `paths[${r}]`), i.length !== 0 && (e = `${i}/${e}`, n = i.charCodeAt(0) === CHAR_FORWARD_SLASH);
      }
      if (!n) {
        const r = posixCwd();
        e = `${r}/${e}`, n = r.charCodeAt(0) === CHAR_FORWARD_SLASH;
      }
      return e = normalizeString(e, !n, "/", isPosixPathSeparator), n ? `/${e}` : e.length > 0 ? e : ".";
    },
    normalize(t) {
      if (validateString(t, "path"), t.length === 0) return ".";
      const e = t.charCodeAt(0) === CHAR_FORWARD_SLASH,
        n = t.charCodeAt(t.length - 1) === CHAR_FORWARD_SLASH;
      return t = normalizeString(t, !e, "/", isPosixPathSeparator), t.length === 0 ? e ? "/" : n ? "./" : "." : (n && (t += "/"), e ? `/${t}` : t);
    },
    isAbsolute(t) {
      return validateString(t, "path"), t.length > 0 && t.charCodeAt(0) === CHAR_FORWARD_SLASH;
    },
    join(...t) {
      if (t.length === 0) return ".";
      const e = [];
      for (let n = 0; n < t.length; ++n) {
        const r = t[n];
        validateString(r, "path"), r.length > 0 && e.push(r);
      }
      return e.length === 0 ? "." : posix.normalize(e.join("/"));
    },
    relative(t, e) {
      if (validateString(t, "from"), validateString(e, "to"), t === e || (t = posix.resolve(t), e = posix.resolve(e), t === e)) return "";
      const n = 1,
        r = t.length,
        i = r - n,
        s = 1,
        o = e.length - s,
        a = i < o ? i : o;
      let u = -1,
        l = 0;
      for (; l < a; l++) {
        const c = t.charCodeAt(n + l);
        if (c !== e.charCodeAt(s + l)) break;
        c === CHAR_FORWARD_SLASH && (u = l);
      }
      if (l === a) if (o > a) {
        if (e.charCodeAt(s + l) === CHAR_FORWARD_SLASH) return e.slice(s + l + 1);
        if (l === 0) return e.slice(s + l);
      } else i > a && (t.charCodeAt(n + l) === CHAR_FORWARD_SLASH ? u = l : l === 0 && (u = 0));
      let f = "";
      for (l = n + u + 1; l <= r; ++l) (l === r || t.charCodeAt(l) === CHAR_FORWARD_SLASH) && (f += f.length === 0 ? ".." : "/..");
      return `${f}${e.slice(s + u)}`;
    },
    toNamespacedPath(t) {
      return t;
    },
    dirname(t) {
      if (validateString(t, "path"), t.length === 0) return ".";
      const e = t.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let n = -1,
        r = !0;
      for (let i = t.length - 1; i >= 1; --i) if (t.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!r) {
          n = i;
          break;
        }
      } else r = !1;
      return n === -1 ? e ? "/" : "." : e && n === 1 ? "//" : t.slice(0, n);
    },
    basename(t, e) {
      e !== void 0 && validateString(e, "suffix"), validateString(t, "path");
      let n = 0,
        r = -1,
        i = !0,
        s;
      if (e !== void 0 && e.length > 0 && e.length <= t.length) {
        if (e === t) return "";
        let o = e.length - 1,
          a = -1;
        for (s = t.length - 1; s >= 0; --s) {
          const u = t.charCodeAt(s);
          if (u === CHAR_FORWARD_SLASH) {
            if (!i) {
              n = s + 1;
              break;
            }
          } else a === -1 && (i = !1, a = s + 1), o >= 0 && (u === e.charCodeAt(o) ? --o === -1 && (r = s) : (o = -1, r = a));
        }
        return n === r ? r = a : r === -1 && (r = t.length), t.slice(n, r);
      }
      for (s = t.length - 1; s >= 0; --s) if (t.charCodeAt(s) === CHAR_FORWARD_SLASH) {
        if (!i) {
          n = s + 1;
          break;
        }
      } else r === -1 && (i = !1, r = s + 1);
      return r === -1 ? "" : t.slice(n, r);
    },
    extname(t) {
      validateString(t, "path");
      let e = -1,
        n = 0,
        r = -1,
        i = !0,
        s = 0;
      for (let o = t.length - 1; o >= 0; --o) {
        const a = t[o];
        if (a === "/") {
          if (!i) {
            n = o + 1;
            break;
          }
          continue;
        }
        r === -1 && (i = !1, r = o + 1), a === "." ? e === -1 ? e = o : s !== 1 && (s = 1) : e !== -1 && (s = -1);
      }
      return e === -1 || r === -1 || s === 0 || s === 1 && e === r - 1 && e === n + 1 ? "" : t.slice(e, r);
    },
    format: _format.bind(null, "/"),
    parse(t) {
      validateString(t, "path");
      const e = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (t.length === 0) return e;
      const n = t.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let r;
      n ? (e.root = "/", r = 1) : r = 0;
      let i = -1,
        s = 0,
        o = -1,
        a = !0,
        u = t.length - 1,
        l = 0;
      for (; u >= r; --u) {
        const f = t.charCodeAt(u);
        if (f === CHAR_FORWARD_SLASH) {
          if (!a) {
            s = u + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = u + 1), f === CHAR_DOT ? i === -1 ? i = u : l !== 1 && (l = 1) : i !== -1 && (l = -1);
      }
      if (o !== -1) {
        const f = s === 0 && n ? 1 : s;
        i === -1 || l === 0 || l === 1 && i === o - 1 && i === s + 1 ? e.base = e.name = t.slice(f, o) : (e.name = t.slice(f, i), e.base = t.slice(f, o), e.ext = t.slice(i, o));
      }
      return s > 0 ? e.dir = t.slice(0, s - 1) : n && (e.dir = "/"), e;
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
function isPathSeparator2(t) {
  return t === 47 || t === 92;
}
function toSlashes(t) {
  return t.replace(/[\\/]/g, posix.sep);
}
function toPosixPath(t) {
  return t.indexOf("/") === -1 && (t = toSlashes(t)), /^[a-zA-Z]:(\/|$)/.test(t) && (t = "/" + t), t;
}
function getRoot(t, e = posix.sep) {
  if (!t) return "";
  const n = t.length,
    r = t.charCodeAt(0);
  if (isPathSeparator2(r)) {
    if (isPathSeparator2(t.charCodeAt(1)) && !isPathSeparator2(t.charCodeAt(2))) {
      let s = 3;
      const o = s;
      for (; s < n && !isPathSeparator2(t.charCodeAt(s)); s++);
      if (o !== s && !isPathSeparator2(t.charCodeAt(s + 1))) {
        for (s += 1; s < n; s++) if (isPathSeparator2(t.charCodeAt(s))) return t.slice(0, s + 1).replace(/[\\/]/g, e);
      }
    }
    return e;
  } else if (isWindowsDriveLetter(r) && t.charCodeAt(1) === 58) return isPathSeparator2(t.charCodeAt(2)) ? t.slice(0, 2) + e : t.slice(0, 2);
  let i = t.indexOf("://");
  if (i !== -1) {
    for (i += 3; i < n; i++) if (isPathSeparator2(t.charCodeAt(i))) return t.slice(0, i + 1);
  }
  return "";
}
function prefixEqualCaseSensitive(t, e, n) {
  return n === 0 ? !0 : t.charCodeAt(0) !== e.charCodeAt(0) ? !1 : n === 1 ? !0 : t.charCodeAt(n - 1) !== e.charCodeAt(n - 1) ? !1 : t.startsWith(e);
}
function prefixEqualIgnoreCase(t, e, n) {
  for (let r = 0; r < n; r++) {
    let i = t.charCodeAt(r),
      s = e.charCodeAt(r);
    if (i !== s) {
      if (i >= 128 || s >= 128) return compareSubstringIgnoreCase(t, e, r, n, r, n) === 0;
      if (i >= 97 && i <= 122 && (i -= 32), s >= 97 && s <= 122 && (s -= 32), i !== s) return !1;
    }
  }
  return !0;
}
function isEqualOrParent(t, e, n, r = sep) {
  if (t === e) return !0;
  if (!t || !e) return !1;
  const i = t.length,
    s = e.length;
  if (s > i) return !1;
  const o = r.charCodeAt(0),
    a = e.charCodeAt(s - 1) === o;
  if (s < i && !a && t.charCodeAt(s) !== o) return !1;
  if (n) {
    if (!prefixEqualIgnoreCase(t, e, s)) return !1;
  } else if (!prefixEqualCaseSensitive(t, e, s)) return !1;
  return s === i || a ? !0 : t.charCodeAt(s) === o;
}
function isWindowsDriveLetter(t) {
  return t >= 65 && t <= 90 || t >= 97 && t <= 122;
}
var _schemePattern = /^\w[\w\d+.-]*$/,
  _singleSlashStart = /^\//,
  _doubleSlashStart = /^\/\//;
function _validateUri(t, e) {
  if (!t.scheme && e) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${t.authority}", path: "${t.path}", query: "${t.query}", fragment: "${t.fragment}"}`);
  if (t.scheme && !_schemePattern.test(t.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (t.path) {
    if (t.authority) {
      if (!_singleSlashStart.test(t.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (_doubleSlashStart.test(t.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function _schemeFix(t, e) {
  return !t && !e ? "file" : t;
}
function _referenceResolution(t, e) {
  switch (t) {
    case "https":
    case "http":
    case "file":
      e ? e[0] !== _slash && (e = _slash + e) : e = _slash;
      break;
  }
  return e;
}
var _empty = "",
  _slash = "/",
  _regexp = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  URI = class Et {
    static isUri(e) {
      return e instanceof Et ? !0 : e ? typeof e.authority == "string" && typeof e.fragment == "string" && typeof e.path == "string" && typeof e.query == "string" && typeof e.scheme == "string" && typeof e.fsPath == "string" && typeof e.with == "function" && typeof e.toString == "function" : !1;
    }
    constructor(e, n, r, i, s, o = !1) {
      typeof e == "object" ? (this.scheme = e.scheme || _empty, this.authority = e.authority || _empty, this.path = e.path || _empty, this.query = e.query || _empty, this.fragment = e.fragment || _empty) : (this.scheme = _schemeFix(e, o), this.authority = n || _empty, this.path = _referenceResolution(this.scheme, r || _empty), this.query = i || _empty, this.fragment = s || _empty, _validateUri(this, o));
    }
    get fsPath() {
      return uriToFsPath(this, !1);
    }
    with(e) {
      if (!e) return this;
      let {
        scheme: n,
        authority: r,
        path: i,
        query: s,
        fragment: o
      } = e;
      return n === void 0 ? n = this.scheme : n === null && (n = _empty), r === void 0 ? r = this.authority : r === null && (r = _empty), i === void 0 ? i = this.path : i === null && (i = _empty), s === void 0 ? s = this.query : s === null && (s = _empty), o === void 0 ? o = this.fragment : o === null && (o = _empty), n === this.scheme && r === this.authority && i === this.path && s === this.query && o === this.fragment ? this : new Uri(n, r, i, s, o);
    }
    static parse(e, n = !1) {
      const r = _regexp.exec(e);
      return r ? new Uri(r[2] || _empty, percentDecode(r[4] || _empty), percentDecode(r[5] || _empty), percentDecode(r[7] || _empty), percentDecode(r[9] || _empty), n) : new Uri(_empty, _empty, _empty, _empty, _empty);
    }
    static file(e) {
      let n = _empty;
      if (isWindows && (e = e.replace(/\\/g, _slash)), e[0] === _slash && e[1] === _slash) {
        const r = e.indexOf(_slash, 2);
        r === -1 ? (n = e.substring(2), e = _slash) : (n = e.substring(2, r), e = e.substring(r) || _slash);
      }
      return new Uri("file", n, e, _empty, _empty);
    }
    static from(e, n) {
      return new Uri(e.scheme, e.authority, e.path, e.query, e.fragment, n);
    }
    static joinPath(e, ...n) {
      if (!e.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let r;
      return isWindows && e.scheme === "file" ? r = Et.file(win32.join(uriToFsPath(e, !0), ...n)).path : r = posix.join(e.path, ...n), e.with({
        path: r
      });
    }
    toString(e = !1) {
      return _asFormatted(this, e);
    }
    toJSON() {
      return this;
    }
    static revive(e) {
      if (e) {
        if (e instanceof Et) return e;
        {
          const n = new Uri(e);
          return n._formatted = e.external ?? null, n._fsPath = e._sep === _pathSepMarker ? e.fsPath ?? null : null, n;
        }
      } else return e;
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
    toString(t = !1) {
      return t ? _asFormatted(this, !0) : (this._formatted || (this._formatted = _asFormatted(this, !1)), this._formatted);
    }
    toJSON() {
      const t = {
        $mid: 1
      };
      return this._fsPath && (t.fsPath = this._fsPath, t._sep = _pathSepMarker), this._formatted && (t.external = this._formatted), this.path && (t.path = this.path), this.scheme && (t.scheme = this.scheme), this.authority && (t.authority = this.authority), this.query && (t.query = this.query), this.fragment && (t.fragment = this.fragment), t;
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
function encodeURIComponentFast(t, e, n) {
  let r,
    i = -1;
  for (let s = 0; s < t.length; s++) {
    const o = t.charCodeAt(s);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || e && o === 47 || n && o === 91 || n && o === 93 || n && o === 58) i !== -1 && (r += encodeURIComponent(t.substring(i, s)), i = -1), r !== void 0 && (r += t.charAt(s));else {
      r === void 0 && (r = t.substr(0, s));
      const a = encodeTable[o];
      a !== void 0 ? (i !== -1 && (r += encodeURIComponent(t.substring(i, s)), i = -1), r += a) : i === -1 && (i = s);
    }
  }
  return i !== -1 && (r += encodeURIComponent(t.substring(i))), r !== void 0 ? r : t;
}
function encodeURIComponentMinimal(t) {
  let e;
  for (let n = 0; n < t.length; n++) {
    const r = t.charCodeAt(n);
    r === 35 || r === 63 ? (e === void 0 && (e = t.substr(0, n)), e += encodeTable[r]) : e !== void 0 && (e += t[n]);
  }
  return e !== void 0 ? e : t;
}
function uriToFsPath(t, e) {
  let n;
  return t.authority && t.path.length > 1 && t.scheme === "file" ? n = `//${t.authority}${t.path}` : t.path.charCodeAt(0) === 47 && (t.path.charCodeAt(1) >= 65 && t.path.charCodeAt(1) <= 90 || t.path.charCodeAt(1) >= 97 && t.path.charCodeAt(1) <= 122) && t.path.charCodeAt(2) === 58 ? e ? n = t.path.substr(1) : n = t.path[1].toLowerCase() + t.path.substr(2) : n = t.path, isWindows && (n = n.replace(/\//g, "\\")), n;
}
function _asFormatted(t, e) {
  const n = e ? encodeURIComponentMinimal : encodeURIComponentFast;
  let r = "",
    {
      scheme: i,
      authority: s,
      path: o,
      query: a,
      fragment: u
    } = t;
  if (i && (r += i, r += ":"), (s || i === "file") && (r += _slash, r += _slash), s) {
    let l = s.indexOf("@");
    if (l !== -1) {
      const f = s.substr(0, l);
      s = s.substr(l + 1), l = f.lastIndexOf(":"), l === -1 ? r += n(f, !1, !1) : (r += n(f.substr(0, l), !1, !1), r += ":", r += n(f.substr(l + 1), !1, !0)), r += "@";
    }
    s = s.toLowerCase(), l = s.lastIndexOf(":"), l === -1 ? r += n(s, !1, !0) : (r += n(s.substr(0, l), !1, !0), r += s.substr(l));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const l = o.charCodeAt(1);
      l >= 65 && l <= 90 && (o = `/${String.fromCharCode(l + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const l = o.charCodeAt(0);
      l >= 65 && l <= 90 && (o = `${String.fromCharCode(l + 32)}:${o.substr(2)}`);
    }
    r += n(o, !0, !1);
  }
  return a && (r += "?", r += n(a, !1, !1)), u && (r += "#", r += e ? u : encodeURIComponentFast(u, !1, !1)), r;
}
function decodeURIComponentGraceful(t) {
  try {
    return decodeURIComponent(t);
  } catch {
    return t.length > 3 ? t.substr(0, 3) + decodeURIComponentGraceful(t.substr(3)) : t;
  }
}
var _rEncodedAsHex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function percentDecode(t) {
  return t.match(_rEncodedAsHex) ? t.replace(_rEncodedAsHex, e => decodeURIComponentGraceful(e)) : t;
}
var Schemas;
(t => {
  t.inMemory = "inmemory", t.vscode = "vscode", t.internal = "private", t.walkThrough = "walkThrough", t.walkThroughSnippet = "walkThroughSnippet", t.http = "http", t.https = "https", t.file = "file", t.git = "git", t.mailto = "mailto", t.untitled = "untitled", t.data = "data", t.command = "command", t.vscodeRemote = "vscode-remote", t.vscodeRemoteResource = "vscode-remote-resource", t.vscodeManagedRemoteResource = "vscode-managed-remote-resource", t.vscodeUserData = "vscode-userdata", t.vscodeCustomEditor = "vscode-custom-editor", t.vscodeNotebook = "vscode-notebook", t.vscodeNotebookCell = "vscode-notebook-cell", t.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", t.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", t.vscodeNotebookCellOutput = "vscode-notebook-cell-output", t.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", t.vscodeNotebookMetadata = "vscode-notebook-metadata", t.vscodeInteractiveInput = "vscode-interactive-input", t.vscodeSettings = "vscode-settings", t.vscodeWorkspaceTrust = "vscode-workspace-trust", t.vscodeTerminal = "vscode-terminal", t.terminal = "terminal", t.vscodeChatCodeBlock = "vscode-chat-code-block", t.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", t.vscodeChatSesssion = "vscode-chat-editor", t.webviewPanel = "webview-panel", t.vscodeWebview = "vscode-webview", t.extension = "extension", t.aiChat = "cursor.aichat", t.contextObject = "cursor.context-object", t.composer = "cursor.composer", t.aiSettings = "cursor.aisettings", t.tinderDiffEditor = "cursor.tinderdiffeditor", t.vscodeFileResource = "vscode-file", t.cursorRpcDevtools = "cursor-rpc-devtools", t.tmp = "tmp", t.vsls = "vsls", t.vscodeSourceControl = "vscode-scm", t.commentsInput = "comment", t.codeSetting = "code-setting", t.cursorDev = "cursor-dev-utils", t.outputChannel = "output", t.accessibleView = "accessible-view", t.backgroundComposer = "cursor.backgroundcomposer", t.cursorAgent = "cursor.agent", t.bugbot = "cursor.bugbot", t.backgroundComposerPeek = "background-composer-peek", t.cursorPlan = "cursor-plan", t.cursorWorker = "cursor-worker", t.reviewChanges = "cursor.reviewchanges", t.cursorBlame = "cursor.blame", t.cursorFileBlame = "cursor.fileblame";
})(Schemas || (Schemas = {}));
var connectionTokenQueryName = "tkn",
  RemoteAuthoritiesImpl = class {
    constructor() {
      this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
    }
    setPreferredWebSchema(t) {
      this._preferredWebSchema = t;
    }
    setDelegate(t) {
      this._delegate = t;
    }
    setServerRootPath(t, e) {
      this._serverRootPath = posix.join(e ?? "/", getServerProductSegment(t));
    }
    getServerRootPath() {
      return this._serverRootPath;
    }
    get _remoteResourcesPath() {
      return posix.join(this._serverRootPath, Schemas.vscodeRemoteResource);
    }
    set(t, e, n) {
      this._hosts[t] = e, this._ports[t] = n;
    }
    setConnectionToken(t, e) {
      this._connectionTokens[t] = e;
    }
    getPreferredWebSchema() {
      return this._preferredWebSchema;
    }
    rewrite(t) {
      if (this._delegate) try {
        return this._delegate(t);
      } catch (o) {
        return onUnexpectedError(o), t;
      }
      const e = t.authority;
      let n = this._hosts[e];
      n && n.indexOf(":") !== -1 && n.indexOf("[") === -1 && (n = `[${n}]`);
      const r = this._ports[e],
        i = this._connectionTokens[e];
      let s = `path=${encodeURIComponent(t.path)}`;
      return typeof i == "string" && (s += `&${connectionTokenQueryName}=${encodeURIComponent(i)}`), URI.from({
        scheme: isWeb ? this._preferredWebSchema : Schemas.vscodeRemoteResource,
        authority: `${n}:${r}`,
        path: this._remoteResourcesPath,
        query: s
      });
    }
  },
  RemoteAuthorities = new RemoteAuthoritiesImpl();
function getServerProductSegment(t) {
  return `${t.quality ?? "oss"}-${t.commit ?? "dev"}`;
}
var VSCODE_AUTHORITY = "vscode-app",
  _FileAccessImpl = class bt {
    asBrowserUri(e) {
      const n = this.toUri(e);
      return this.uriToBrowserUri(n);
    }
    uriToBrowserUri(e) {
      return e.scheme === Schemas.vscodeRemote ? RemoteAuthorities.rewrite(e) : e.scheme === Schemas.file && (isNative || webWorkerOrigin === `${Schemas.vscodeFileResource}://${bt.FALLBACK_AUTHORITY}`) ? e.with({
        scheme: Schemas.vscodeFileResource,
        authority: e.authority || bt.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : e;
    }
    asFileUri(e) {
      const n = this.toUri(e);
      return this.uriToFileUri(n);
    }
    uriToFileUri(e) {
      return e.scheme === Schemas.vscodeFileResource ? e.with({
        scheme: Schemas.file,
        authority: e.authority !== bt.FALLBACK_AUTHORITY ? e.authority : null,
        query: null,
        fragment: null
      }) : e;
    }
    toUri(e) {
      if (URI.isUri(e)) return e;
      if (globalThis._VSCODE_FILE_ROOT) {
        const n = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(n)) return URI.joinPath(URI.parse(n, !0), e);
        const r = join(n, e);
        return URI.file(r);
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
(t => {
  const e = new Map([["1", {
    "Cross-Origin-Opener-Policy": "same-origin"
  }], ["2", {
    "Cross-Origin-Embedder-Policy": "require-corp"
  }], ["3", {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
  }]]);
  t.CoopAndCoep = Object.freeze(e.get("3"));
  const n = "vscode-coi";
  function r(s) {
    let o;
    typeof s == "string" ? o = new URL(s).searchParams : s instanceof URL ? o = s.searchParams : URI.isUri(s) && (o = new URL(s.toString(!0)).searchParams);
    const a = o?.get(n);
    if (a) return e.get(a);
  }
  t.getHeadersFromQuery = r;
  function i(s, o, a) {
    if (!globalThis.crossOriginIsolated) return;
    const u = o && a ? "3" : a ? "2" : "1";
    s instanceof URLSearchParams ? s.set(n, u) : s[n] = u;
  }
  t.addSearchParam = i;
})(COI || (COI = {}));
function originalFSPath(t) {
  return uriToFsPath(t, !0);
}