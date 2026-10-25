var win32 = {
    resolve(...n) {
      let e = "",
        t = "",
        a = !1;
      for (let s = n.length - 1; s >= -1; s--) {
        let r;
        if (s >= 0) {
          if (r = n[s], validateString(r, `paths[${s}]`), r.length === 0) continue;
        } else e.length === 0 ? r = cwd() : (r = env[`=${e}`] || cwd(), (r === void 0 || r.slice(0, 2).toLowerCase() !== e.toLowerCase() && r.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (r = `${e}\\`));
        const o = r.length;
        let i = 0,
          l = "",
          c = !1;
        const u = r.charCodeAt(0);
        if (o === 1) isPathSeparator(u) && (i = 1, c = !0);else if (isPathSeparator(u)) {
          if (c = !0, isPathSeparator(r.charCodeAt(1))) {
            let m = 2,
              d = m;
            for (; m < o && !isPathSeparator(r.charCodeAt(m));) m++;
            if (m < o && m !== d) {
              const g = r.slice(d, m);
              for (d = m; m < o && isPathSeparator(r.charCodeAt(m));) m++;
              if (m < o && m !== d) {
                for (d = m; m < o && !isPathSeparator(r.charCodeAt(m));) m++;
                (m === o || m !== d) && (l = `\\\\${g}\\${r.slice(d, m)}`, i = m);
              }
            }
          } else i = 1;
        } else isWindowsDeviceRoot(u) && r.charCodeAt(1) === CHAR_COLON && (l = r.slice(0, 2), i = 2, o > 2 && isPathSeparator(r.charCodeAt(2)) && (c = !0, i = 3));
        if (l.length > 0) if (e.length > 0) {
          if (l.toLowerCase() !== e.toLowerCase()) continue;
        } else e = l;
        if (a) {
          if (e.length > 0) break;
        } else if (t = `${r.slice(i)}\\${t}`, a = c, c && e.length > 0) break;
      }
      return t = normalizeString(t, !a, "\\", isPathSeparator), a ? `${e}\\${t}` : `${e}${t}` || ".";
    },
    normalize(n) {
      validateString(n, "path");
      const e = n.length;
      if (e === 0) return ".";
      let t = 0,
        a,
        s = !1;
      const r = n.charCodeAt(0);
      if (e === 1) return isPosixPathSeparator(r) ? "\\" : n;
      if (isPathSeparator(r)) {
        if (s = !0, isPathSeparator(n.charCodeAt(1))) {
          let i = 2,
            l = i;
          for (; i < e && !isPathSeparator(n.charCodeAt(i));) i++;
          if (i < e && i !== l) {
            const c = n.slice(l, i);
            for (l = i; i < e && isPathSeparator(n.charCodeAt(i));) i++;
            if (i < e && i !== l) {
              for (l = i; i < e && !isPathSeparator(n.charCodeAt(i));) i++;
              if (i === e) return `\\\\${c}\\${n.slice(l)}\\`;
              i !== l && (a = `\\\\${c}\\${n.slice(l, i)}`, t = i);
            }
          }
        } else t = 1;
      } else isWindowsDeviceRoot(r) && n.charCodeAt(1) === CHAR_COLON && (a = n.slice(0, 2), t = 2, e > 2 && isPathSeparator(n.charCodeAt(2)) && (s = !0, t = 3));
      let o = t < e ? normalizeString(n.slice(t), !s, "\\", isPathSeparator) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && isPathSeparator(n.charCodeAt(e - 1)) && (o += "\\"), !s && a === void 0 && n.includes(":")) {
        if (o.length >= 2 && isWindowsDeviceRoot(o.charCodeAt(0)) && o.charCodeAt(1) === CHAR_COLON) return `.\\${o}`;
        let i = n.indexOf(":");
        do if (i === e - 1 || isPathSeparator(n.charCodeAt(i + 1))) return `.\\${o}`; while ((i = n.indexOf(":", i + 1)) !== -1);
      }
      return a === void 0 ? s ? `\\${o}` : o : s ? `${a}\\${o}` : `${a}${o}`;
    },
    isAbsolute(n) {
      validateString(n, "path");
      const e = n.length;
      if (e === 0) return !1;
      const t = n.charCodeAt(0);
      return isPathSeparator(t) || e > 2 && isWindowsDeviceRoot(t) && n.charCodeAt(1) === CHAR_COLON && isPathSeparator(n.charCodeAt(2));
    },
    join(...n) {
      if (n.length === 0) return ".";
      let e, t;
      for (let r = 0; r < n.length; ++r) {
        const o = n[r];
        validateString(o, "path"), o.length > 0 && (e === void 0 ? e = t = o : e += `\\${o}`);
      }
      if (e === void 0) return ".";
      let a = !0,
        s = 0;
      if (typeof t == "string" && isPathSeparator(t.charCodeAt(0))) {
        ++s;
        const r = t.length;
        r > 1 && isPathSeparator(t.charCodeAt(1)) && (++s, r > 2 && (isPathSeparator(t.charCodeAt(2)) ? ++s : a = !1));
      }
      if (a) {
        for (; s < e.length && isPathSeparator(e.charCodeAt(s));) s++;
        s >= 2 && (e = `\\${e.slice(s)}`);
      }
      return win32.normalize(e);
    },
    relative(n, e) {
      if (validateString(n, "from"), validateString(e, "to"), n === e) return "";
      const t = win32.resolve(n),
        a = win32.resolve(e);
      if (t === a || (n = t.toLowerCase(), e = a.toLowerCase(), n === e)) return "";
      if (t.length !== n.length || a.length !== e.length) {
        const k = t.split("\\"),
          y = a.split("\\");
        k[k.length - 1] === "" && k.pop(), y[y.length - 1] === "" && y.pop();
        const b = k.length,
          N = y.length,
          I = b < N ? b : N;
        let w;
        for (w = 0; w < I && k[w].toLowerCase() === y[w].toLowerCase(); w++);
        return w === 0 ? a : w === I ? N > I ? y.slice(w).join("\\") : b > I ? "..\\".repeat(b - 1 - w) + ".." : "" : "..\\".repeat(b - w) + y.slice(w).join("\\");
      }
      let s = 0;
      for (; s < n.length && n.charCodeAt(s) === CHAR_BACKWARD_SLASH;) s++;
      let r = n.length;
      for (; r - 1 > s && n.charCodeAt(r - 1) === CHAR_BACKWARD_SLASH;) r--;
      const o = r - s;
      let i = 0;
      for (; i < e.length && e.charCodeAt(i) === CHAR_BACKWARD_SLASH;) i++;
      let l = e.length;
      for (; l - 1 > i && e.charCodeAt(l - 1) === CHAR_BACKWARD_SLASH;) l--;
      const c = l - i,
        u = o < c ? o : c;
      let m = -1,
        d = 0;
      for (; d < u; d++) {
        const k = n.charCodeAt(s + d);
        if (k !== e.charCodeAt(i + d)) break;
        k === CHAR_BACKWARD_SLASH && (m = d);
      }
      if (d !== u) {
        if (m === -1) return a;
      } else {
        if (c > u) {
          if (e.charCodeAt(i + d) === CHAR_BACKWARD_SLASH) return a.slice(i + d + 1);
          if (d === 2) return a.slice(i + d);
        }
        o > u && (n.charCodeAt(s + d) === CHAR_BACKWARD_SLASH ? m = d : d === 2 && (m = 3)), m === -1 && (m = 0);
      }
      let g = "";
      for (d = s + m + 1; d <= r; ++d) (d === r || n.charCodeAt(d) === CHAR_BACKWARD_SLASH) && (g += g.length === 0 ? ".." : "\\..");
      return i += m, g.length > 0 ? `${g}${a.slice(i, l)}` : (a.charCodeAt(i) === CHAR_BACKWARD_SLASH && ++i, a.slice(i, l));
    },
    toNamespacedPath(n) {
      if (typeof n != "string" || n.length === 0) return n;
      const e = win32.resolve(n);
      if (e.length <= 2) return n;
      if (e.charCodeAt(0) === CHAR_BACKWARD_SLASH) {
        if (e.charCodeAt(1) === CHAR_BACKWARD_SLASH) {
          const t = e.charCodeAt(2);
          if (t !== CHAR_QUESTION_MARK && t !== CHAR_DOT) return `\\\\?\\UNC\\${e.slice(2)}`;
        }
      } else if (isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && e.charCodeAt(2) === CHAR_BACKWARD_SLASH) return `\\\\?\\${e}`;
      return e;
    },
    dirname(n) {
      validateString(n, "path");
      const e = n.length;
      if (e === 0) return ".";
      let t = -1,
        a = 0;
      const s = n.charCodeAt(0);
      if (e === 1) return isPathSeparator(s) ? n : ".";
      if (isPathSeparator(s)) {
        if (t = a = 1, isPathSeparator(n.charCodeAt(1))) {
          let i = 2,
            l = i;
          for (; i < e && !isPathSeparator(n.charCodeAt(i));) i++;
          if (i < e && i !== l) {
            for (l = i; i < e && isPathSeparator(n.charCodeAt(i));) i++;
            if (i < e && i !== l) {
              for (l = i; i < e && !isPathSeparator(n.charCodeAt(i));) i++;
              if (i === e) return n;
              i !== l && (t = a = i + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(s) && n.charCodeAt(1) === CHAR_COLON && (t = e > 2 && isPathSeparator(n.charCodeAt(2)) ? 3 : 2, a = t);
      let r = -1,
        o = !0;
      for (let i = e - 1; i >= a; --i) if (isPathSeparator(n.charCodeAt(i))) {
        if (!o) {
          r = i;
          break;
        }
      } else o = !1;
      if (r === -1) {
        if (t === -1) return ".";
        r = t;
      }
      return n.slice(0, r);
    },
    basename(n, e) {
      e !== void 0 && validateString(e, "suffix"), validateString(n, "path");
      let t = 0,
        a = -1,
        s = !0,
        r;
      if (n.length >= 2 && isWindowsDeviceRoot(n.charCodeAt(0)) && n.charCodeAt(1) === CHAR_COLON && (t = 2), e !== void 0 && e.length > 0 && e.length <= n.length) {
        if (e === n) return "";
        let o = e.length - 1,
          i = -1;
        for (r = n.length - 1; r >= t; --r) {
          const l = n.charCodeAt(r);
          if (isPathSeparator(l)) {
            if (!s) {
              t = r + 1;
              break;
            }
          } else i === -1 && (s = !1, i = r + 1), o >= 0 && (l === e.charCodeAt(o) ? --o === -1 && (a = r) : (o = -1, a = i));
        }
        return t === a ? a = i : a === -1 && (a = n.length), n.slice(t, a);
      }
      for (r = n.length - 1; r >= t; --r) if (isPathSeparator(n.charCodeAt(r))) {
        if (!s) {
          t = r + 1;
          break;
        }
      } else a === -1 && (s = !1, a = r + 1);
      return a === -1 ? "" : n.slice(t, a);
    },
    extname(n) {
      validateString(n, "path");
      let e = 0,
        t = -1,
        a = 0,
        s = -1,
        r = !0,
        o = 0;
      n.length >= 2 && n.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(n.charCodeAt(0)) && (e = a = 2);
      for (let i = n.length - 1; i >= e; --i) {
        const l = n.charCodeAt(i);
        if (isPathSeparator(l)) {
          if (!r) {
            a = i + 1;
            break;
          }
          continue;
        }
        s === -1 && (r = !1, s = i + 1), l === CHAR_DOT ? t === -1 ? t = i : o !== 1 && (o = 1) : t !== -1 && (o = -1);
      }
      return t === -1 || s === -1 || o === 0 || o === 1 && t === s - 1 && t === a + 1 ? "" : n.slice(t, s);
    },
    format: _format.bind(null, "\\"),
    parse(n) {
      validateString(n, "path");
      const e = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (n.length === 0) return e;
      const t = n.length;
      let a = 0,
        s = n.charCodeAt(0);
      if (t === 1) return isPathSeparator(s) ? (e.root = e.dir = n, e) : (e.base = e.name = n, e);
      if (isPathSeparator(s)) {
        if (a = 1, isPathSeparator(n.charCodeAt(1))) {
          let m = 2,
            d = m;
          for (; m < t && !isPathSeparator(n.charCodeAt(m));) m++;
          if (m < t && m !== d) {
            for (d = m; m < t && isPathSeparator(n.charCodeAt(m));) m++;
            if (m < t && m !== d) {
              for (d = m; m < t && !isPathSeparator(n.charCodeAt(m));) m++;
              m === t ? a = m : m !== d && (a = m + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(s) && n.charCodeAt(1) === CHAR_COLON) {
        if (t <= 2) return e.root = e.dir = n, e;
        if (a = 2, isPathSeparator(n.charCodeAt(2))) {
          if (t === 3) return e.root = e.dir = n, e;
          a = 3;
        }
      }
      a > 0 && (e.root = n.slice(0, a));
      let r = -1,
        o = a,
        i = -1,
        l = !0,
        c = n.length - 1,
        u = 0;
      for (; c >= a; --c) {
        if (s = n.charCodeAt(c), isPathSeparator(s)) {
          if (!l) {
            o = c + 1;
            break;
          }
          continue;
        }
        i === -1 && (l = !1, i = c + 1), s === CHAR_DOT ? r === -1 ? r = c : u !== 1 && (u = 1) : r !== -1 && (u = -1);
      }
      return i !== -1 && (r === -1 || u === 0 || u === 1 && r === i - 1 && r === o + 1 ? e.base = e.name = n.slice(o, i) : (e.name = n.slice(o, r), e.base = n.slice(o, i), e.ext = n.slice(r, i))), o > 0 && o !== a ? e.dir = n.slice(0, o - 1) : e.dir = e.root, e;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  posixCwd = (() => {
    if (platformIsWin32) {
      const n = /\\/g;
      return () => {
        const e = cwd().replace(n, "/");
        return e.slice(e.indexOf("/"));
      };
    }
    return () => cwd();
  })(),
  posix = {
    resolve(...n) {
      let e = "",
        t = !1;
      for (let a = n.length - 1; a >= 0 && !t; a--) {
        const s = n[a];
        validateString(s, `paths[${a}]`), s.length !== 0 && (e = `${s}/${e}`, t = s.charCodeAt(0) === CHAR_FORWARD_SLASH);
      }
      if (!t) {
        const a = posixCwd();
        e = `${a}/${e}`, t = a.charCodeAt(0) === CHAR_FORWARD_SLASH;
      }
      return e = normalizeString(e, !t, "/", isPosixPathSeparator), t ? `/${e}` : e.length > 0 ? e : ".";
    },
    normalize(n) {
      if (validateString(n, "path"), n.length === 0) return ".";
      const e = n.charCodeAt(0) === CHAR_FORWARD_SLASH,
        t = n.charCodeAt(n.length - 1) === CHAR_FORWARD_SLASH;
      return n = normalizeString(n, !e, "/", isPosixPathSeparator), n.length === 0 ? e ? "/" : t ? "./" : "." : (t && (n += "/"), e ? `/${n}` : n);
    },
    isAbsolute(n) {
      return validateString(n, "path"), n.length > 0 && n.charCodeAt(0) === CHAR_FORWARD_SLASH;
    },
    join(...n) {
      if (n.length === 0) return ".";
      const e = [];
      for (let t = 0; t < n.length; ++t) {
        const a = n[t];
        validateString(a, "path"), a.length > 0 && e.push(a);
      }
      return e.length === 0 ? "." : posix.normalize(e.join("/"));
    },
    relative(n, e) {
      if (validateString(n, "from"), validateString(e, "to"), n === e || (n = posix.resolve(n), e = posix.resolve(e), n === e)) return "";
      const t = 1,
        a = n.length,
        s = a - t,
        r = 1,
        o = e.length - r,
        i = s < o ? s : o;
      let l = -1,
        c = 0;
      for (; c < i; c++) {
        const m = n.charCodeAt(t + c);
        if (m !== e.charCodeAt(r + c)) break;
        m === CHAR_FORWARD_SLASH && (l = c);
      }
      if (c === i) if (o > i) {
        if (e.charCodeAt(r + c) === CHAR_FORWARD_SLASH) return e.slice(r + c + 1);
        if (c === 0) return e.slice(r + c);
      } else s > i && (n.charCodeAt(t + c) === CHAR_FORWARD_SLASH ? l = c : c === 0 && (l = 0));
      let u = "";
      for (c = t + l + 1; c <= a; ++c) (c === a || n.charCodeAt(c) === CHAR_FORWARD_SLASH) && (u += u.length === 0 ? ".." : "/..");
      return `${u}${e.slice(r + l)}`;
    },
    toNamespacedPath(n) {
      return n;
    },
    dirname(n) {
      if (validateString(n, "path"), n.length === 0) return ".";
      const e = n.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let t = -1,
        a = !0;
      for (let s = n.length - 1; s >= 1; --s) if (n.charCodeAt(s) === CHAR_FORWARD_SLASH) {
        if (!a) {
          t = s;
          break;
        }
      } else a = !1;
      return t === -1 ? e ? "/" : "." : e && t === 1 ? "//" : n.slice(0, t);
    },
    basename(n, e) {
      e !== void 0 && validateString(e, "suffix"), validateString(n, "path");
      let t = 0,
        a = -1,
        s = !0,
        r;
      if (e !== void 0 && e.length > 0 && e.length <= n.length) {
        if (e === n) return "";
        let o = e.length - 1,
          i = -1;
        for (r = n.length - 1; r >= 0; --r) {
          const l = n.charCodeAt(r);
          if (l === CHAR_FORWARD_SLASH) {
            if (!s) {
              t = r + 1;
              break;
            }
          } else i === -1 && (s = !1, i = r + 1), o >= 0 && (l === e.charCodeAt(o) ? --o === -1 && (a = r) : (o = -1, a = i));
        }
        return t === a ? a = i : a === -1 && (a = n.length), n.slice(t, a);
      }
      for (r = n.length - 1; r >= 0; --r) if (n.charCodeAt(r) === CHAR_FORWARD_SLASH) {
        if (!s) {
          t = r + 1;
          break;
        }
      } else a === -1 && (s = !1, a = r + 1);
      return a === -1 ? "" : n.slice(t, a);
    },
    extname(n) {
      validateString(n, "path");
      let e = -1,
        t = 0,
        a = -1,
        s = !0,
        r = 0;
      for (let o = n.length - 1; o >= 0; --o) {
        const i = n[o];
        if (i === "/") {
          if (!s) {
            t = o + 1;
            break;
          }
          continue;
        }
        a === -1 && (s = !1, a = o + 1), i === "." ? e === -1 ? e = o : r !== 1 && (r = 1) : e !== -1 && (r = -1);
      }
      return e === -1 || a === -1 || r === 0 || r === 1 && e === a - 1 && e === t + 1 ? "" : n.slice(e, a);
    },
    format: _format.bind(null, "/"),
    parse(n) {
      validateString(n, "path");
      const e = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (n.length === 0) return e;
      const t = n.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let a;
      t ? (e.root = "/", a = 1) : a = 0;
      let s = -1,
        r = 0,
        o = -1,
        i = !0,
        l = n.length - 1,
        c = 0;
      for (; l >= a; --l) {
        const u = n.charCodeAt(l);
        if (u === CHAR_FORWARD_SLASH) {
          if (!i) {
            r = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (i = !1, o = l + 1), u === CHAR_DOT ? s === -1 ? s = l : c !== 1 && (c = 1) : s !== -1 && (c = -1);
      }
      if (o !== -1) {
        const u = r === 0 && t ? 1 : r;
        s === -1 || c === 0 || c === 1 && s === o - 1 && s === r + 1 ? e.base = e.name = n.slice(u, o) : (e.name = n.slice(u, s), e.base = n.slice(u, o), e.ext = n.slice(s, o));
      }
      return r > 0 ? e.dir = n.slice(0, r - 1) : t && (e.dir = "/"), e;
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
function isPathSeparator2(n) {
  return n === 47 || n === 92;
}
function toSlashes(n) {
  return n.replace(/[\\/]/g, posix.sep);
}
function toPosixPath(n) {
  return n.indexOf("/") === -1 && (n = toSlashes(n)), /^[a-zA-Z]:(\/|$)/.test(n) && (n = "/" + n), n;
}
function getRoot(n, e = posix.sep) {
  if (!n) return "";
  const t = n.length,
    a = n.charCodeAt(0);
  if (isPathSeparator2(a)) {
    if (isPathSeparator2(n.charCodeAt(1)) && !isPathSeparator2(n.charCodeAt(2))) {
      let r = 3;
      const o = r;
      for (; r < t && !isPathSeparator2(n.charCodeAt(r)); r++);
      if (o !== r && !isPathSeparator2(n.charCodeAt(r + 1))) {
        for (r += 1; r < t; r++) if (isPathSeparator2(n.charCodeAt(r))) return n.slice(0, r + 1).replace(/[\\/]/g, e);
      }
    }
    return e;
  } else if (isWindowsDriveLetter(a) && n.charCodeAt(1) === 58) return isPathSeparator2(n.charCodeAt(2)) ? n.slice(0, 2) + e : n.slice(0, 2);
  let s = n.indexOf("://");
  if (s !== -1) {
    for (s += 3; s < t; s++) if (isPathSeparator2(n.charCodeAt(s))) return n.slice(0, s + 1);
  }
  return "";
}
function prefixEqualCaseSensitive(n, e, t) {
  return t === 0 ? !0 : n.charCodeAt(0) !== e.charCodeAt(0) ? !1 : t === 1 ? !0 : n.charCodeAt(t - 1) !== e.charCodeAt(t - 1) ? !1 : n.startsWith(e);
}
function prefixEqualIgnoreCase(n, e, t) {
  for (let a = 0; a < t; a++) {
    let s = n.charCodeAt(a),
      r = e.charCodeAt(a);
    if (s !== r) {
      if (s >= 128 || r >= 128) return compareSubstringIgnoreCase(n, e, a, t, a, t) === 0;
      if (s >= 97 && s <= 122 && (s -= 32), r >= 97 && r <= 122 && (r -= 32), s !== r) return !1;
    }
  }
  return !0;
}
function isEqualOrParent(n, e, t, a = sep) {
  if (n === e) return !0;
  if (!n || !e) return !1;
  const s = n.length,
    r = e.length;
  if (r > s) return !1;
  const o = a.charCodeAt(0),
    i = e.charCodeAt(r - 1) === o;
  if (r < s && !i && n.charCodeAt(r) !== o) return !1;
  if (t) {
    if (!prefixEqualIgnoreCase(n, e, r)) return !1;
  } else if (!prefixEqualCaseSensitive(n, e, r)) return !1;
  return r === s || i ? !0 : n.charCodeAt(r) === o;
}
function isWindowsDriveLetter(n) {
  return n >= 65 && n <= 90 || n >= 97 && n <= 122;
}
var hasBuffer = typeof Buffer < "u",
  indexOfTable = new Lazy(() => new Uint8Array(256)),
  textEncoder,
  textDecoder,
  MAX_POOLED_ENCODE_SCRATCH_BYTES = 512 * 1024,
  pooledEncodeScratch = null,
  pooledEncodeScratchInUse = !1,
  hasWarnedNestedPooledEncode = !1,
  _oversizeVSBufferDecodeThreshold = 1 / 0,
  _oversizeVSBufferDecodeHandler,
  _largeVSBufferAllocationThreshold = 1 / 0,
  _largeVSBufferAllocationHandler;
function reportLargeVSBufferAllocation(n, e) {
  if (_largeVSBufferAllocationHandler && n.byteLength >= _largeVSBufferAllocationThreshold) try {
    _largeVSBufferAllocationHandler({
      buffer: n,
      byteLength: n.byteLength,
      source: e
    });
  } catch {}
}
var VSBuffer = class D {
  static alloc(e) {
    let t;
    return hasBuffer ? t = new D(Buffer.allocUnsafe(e)) : t = new D(new Uint8Array(e)), reportLargeVSBufferAllocation(t, "alloc"), t;
  }
  static wrap(e) {
    hasBuffer && !Buffer.isBuffer(e) && (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength));
    const t = new D(e);
    return reportLargeVSBufferAllocation(t, "wrap"), t;
  }
  static fromString(e, t) {
    return !(t?.dontUseNodeBuffer || !1) && hasBuffer ? new D(Buffer.from(e)) : (textEncoder || (textEncoder = new TextEncoder()), new D(textEncoder.encode(e)));
  }
  static withPooledString(e, t) {
    if (hasBuffer) return t(D.fromString(e));
    if (pooledEncodeScratchInUse) return hasWarnedNestedPooledEncode || (hasWarnedNestedPooledEncode = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), t(D.fromString(e));
    const a = e.length * 3;
    if (a > MAX_POOLED_ENCODE_SCRATCH_BYTES) return t(D.fromString(e));
    if (textEncoder || (textEncoder = new TextEncoder()), !pooledEncodeScratch || pooledEncodeScratch.byteLength < a) {
      let r = pooledEncodeScratch ? pooledEncodeScratch.byteLength * 2 : 16384;
      for (; r < a;) r *= 2;
      pooledEncodeScratch = new Uint8Array(r);
    }
    const s = textEncoder.encodeInto(e, pooledEncodeScratch).written;
    pooledEncodeScratchInUse = !0;
    try {
      return t(new D(pooledEncodeScratch.subarray(0, s)));
    } finally {
      pooledEncodeScratchInUse = !1;
    }
  }
  static fromByteArray(e) {
    const t = D.alloc(e.length);
    for (let a = 0, s = e.length; a < s; a++) t.buffer[a] = e[a];
    return t;
  }
  static concat(e, t) {
    if (typeof t > "u") {
      t = 0;
      for (let r = 0, o = e.length; r < o; r++) t += e[r].byteLength;
    }
    const a = D.alloc(t);
    let s = 0;
    for (let r = 0, o = e.length; r < o; r++) {
      const i = e[r];
      a.set(i, s), s += i.byteLength;
    }
    return a;
  }
  constructor(e) {
    this.buffer = e, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const e = D.alloc(this.byteLength);
    return e.set(this), e;
  }
  toString() {
    if (hasBuffer) return this.buffer.toString();
    if (_oversizeVSBufferDecodeHandler && this.buffer.byteLength > _oversizeVSBufferDecodeThreshold) try {
      _oversizeVSBufferDecodeHandler(this.buffer.byteLength);
    } catch {}
    return textDecoder || (textDecoder = new TextDecoder()), textDecoder.decode(this.buffer);
  }
  slice(e, t) {
    return new D(this.buffer.subarray(e, t));
  }
  set(e, t) {
    if (e instanceof D) this.buffer.set(e.buffer, t);else if (e instanceof Uint8Array) this.buffer.set(e, t);else if (e instanceof ArrayBuffer) this.buffer.set(new Uint8Array(e), t);else if (ArrayBuffer.isView(e)) this.buffer.set(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), t);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(e) {
    return readUInt32BE(this.buffer, e);
  }
  writeUInt32BE(e, t) {
    writeUInt32BE(this.buffer, e, t);
  }
  readUInt32LE(e) {
    return readUInt32LE(this.buffer, e);
  }
  writeUInt32LE(e, t) {
    writeUInt32LE(this.buffer, e, t);
  }
  readUInt8(e) {
    return readUInt8(this.buffer, e);
  }
  writeUInt8(e, t) {
    writeUInt8(this.buffer, e, t);
  }
  indexOf(e, t = 0) {
    return binaryIndexOf(this.buffer, e instanceof D ? e.buffer : e, t);
  }
  equals(e) {
    return this === e ? !0 : this.byteLength !== e.byteLength ? !1 : this.buffer.every((t, a) => t === e.buffer[a]);
  }
};
function binaryIndexOf(n, e, t = 0) {
  const a = e.byteLength,
    s = n.byteLength;
  if (a === 0) return 0;
  if (a === 1) return n.indexOf(e[0]);
  if (a > s - t) return -1;
  const r = indexOfTable.value;
  r.fill(e.length);
  for (let c = 0; c < e.length; c++) r[e[c]] = e.length - c - 1;
  let o = t + e.length - 1,
    i = o,
    l = -1;
  for (; o < s;) if (n[o] === e[i]) {
    if (i === 0) {
      l = o;
      break;
    }
    o--, i--;
  } else o += Math.max(e.length - i, r[n[o]]), i = e.length - 1;
  return l;
}
function readUInt32BE(n, e) {
  return n[e] * 2 ** 24 + n[e + 1] * 2 ** 16 + n[e + 2] * 2 ** 8 + n[e + 3];
}
function writeUInt32BE(n, e, t) {
  n[t + 3] = e, e = e >>> 8, n[t + 2] = e, e = e >>> 8, n[t + 1] = e, e = e >>> 8, n[t] = e;
}
function readUInt32LE(n, e) {
  return n[e + 0] << 0 >>> 0 | n[e + 1] << 8 >>> 0 | n[e + 2] << 16 >>> 0 | n[e + 3] << 24 >>> 0;
}
function writeUInt32LE(n, e, t) {
  n[t + 0] = e & 255, e = e >>> 8, n[t + 1] = e & 255, e = e >>> 8, n[t + 2] = e & 255, e = e >>> 8, n[t + 3] = e & 255;
}
function readUInt8(n, e) {
  return n[e];
}
function writeUInt8(n, e, t) {
  n[t] = e;
}
var _schemePattern = /^\w[\w\d+.-]*$/,
  _singleSlashStart = /^\//,
  _doubleSlashStart = /^\/\//;
function _validateUri(n, e) {
  if (!n.scheme && e) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${n.authority}", path: "${n.path}", query: "${n.query}", fragment: "${n.fragment}"}`);
  if (n.scheme && !_schemePattern.test(n.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (n.path) {
    if (n.authority) {
      if (!_singleSlashStart.test(n.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (_doubleSlashStart.test(n.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function _schemeFix(n, e) {
  return !n && !e ? "file" : n;
}
function _referenceResolution(n, e) {
  switch (n) {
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
  URI = class en {
    static isUri(e) {
      return e instanceof en ? !0 : e ? typeof e.authority == "string" && typeof e.fragment == "string" && typeof e.path == "string" && typeof e.query == "string" && typeof e.scheme == "string" && typeof e.fsPath == "string" && typeof e.with == "function" && typeof e.toString == "function" : !1;
    }
    constructor(e, t, a, s, r, o = !1) {
      typeof e == "object" ? (this.scheme = e.scheme || _empty, this.authority = e.authority || _empty, this.path = e.path || _empty, this.query = e.query || _empty, this.fragment = e.fragment || _empty) : (this.scheme = _schemeFix(e, o), this.authority = t || _empty, this.path = _referenceResolution(this.scheme, a || _empty), this.query = s || _empty, this.fragment = r || _empty, _validateUri(this, o));
    }
    get fsPath() {
      return uriToFsPath(this, !1);
    }
    with(e) {
      if (!e) return this;
      let {
        scheme: t,
        authority: a,
        path: s,
        query: r,
        fragment: o
      } = e;
      return t === void 0 ? t = this.scheme : t === null && (t = _empty), a === void 0 ? a = this.authority : a === null && (a = _empty), s === void 0 ? s = this.path : s === null && (s = _empty), r === void 0 ? r = this.query : r === null && (r = _empty), o === void 0 ? o = this.fragment : o === null && (o = _empty), t === this.scheme && a === this.authority && s === this.path && r === this.query && o === this.fragment ? this : new Uri(t, a, s, r, o);
    }
    static parse(e, t = !1) {
      const a = _regexp.exec(e);
      return a ? new Uri(a[2] || _empty, percentDecode(a[4] || _empty), percentDecode(a[5] || _empty), percentDecode(a[7] || _empty), percentDecode(a[9] || _empty), t) : new Uri(_empty, _empty, _empty, _empty, _empty);
    }
    static file(e) {
      let t = _empty;
      if (isWindows && (e = e.replace(/\\/g, _slash)), e[0] === _slash && e[1] === _slash) {
        const a = e.indexOf(_slash, 2);
        a === -1 ? (t = e.substring(2), e = _slash) : (t = e.substring(2, a), e = e.substring(a) || _slash);
      }
      return new Uri("file", t, e, _empty, _empty);
    }
    static from(e, t) {
      return new Uri(e.scheme, e.authority, e.path, e.query, e.fragment, t);
    }
    static joinPath(e, ...t) {
      if (!e.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let a;
      return isWindows && e.scheme === "file" ? a = en.file(win32.join(uriToFsPath(e, !0), ...t)).path : a = posix.join(e.path, ...t), e.with({
        path: a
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
        if (e instanceof en) return e;
        {
          const t = new Uri(e);
          return t._formatted = e.external ?? null, t._fsPath = e._sep === _pathSepMarker ? e.fsPath ?? null : null, t;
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
    toString(n = !1) {
      return n ? _asFormatted(this, !0) : (this._formatted || (this._formatted = _asFormatted(this, !1)), this._formatted);
    }
    toJSON() {
      const n = {
        $mid: 1
      };
      return this._fsPath && (n.fsPath = this._fsPath, n._sep = _pathSepMarker), this._formatted && (n.external = this._formatted), this.path && (n.path = this.path), this.scheme && (n.scheme = this.scheme), this.authority && (n.authority = this.authority), this.query && (n.query = this.query), this.fragment && (n.fragment = this.fragment), n;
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
function encodeURIComponentFast(n, e, t) {
  let a,
    s = -1;
  for (let r = 0; r < n.length; r++) {
    const o = n.charCodeAt(r);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || e && o === 47 || t && o === 91 || t && o === 93 || t && o === 58) s !== -1 && (a += encodeURIComponent(n.substring(s, r)), s = -1), a !== void 0 && (a += n.charAt(r));else {
      a === void 0 && (a = n.substr(0, r));
      const i = encodeTable[o];
      i !== void 0 ? (s !== -1 && (a += encodeURIComponent(n.substring(s, r)), s = -1), a += i) : s === -1 && (s = r);
    }
  }
  return s !== -1 && (a += encodeURIComponent(n.substring(s))), a !== void 0 ? a : n;
}
function encodeURIComponentMinimal(n) {
  let e;
  for (let t = 0; t < n.length; t++) {
    const a = n.charCodeAt(t);
    a === 35 || a === 63 ? (e === void 0 && (e = n.substr(0, t)), e += encodeTable[a]) : e !== void 0 && (e += n[t]);
  }
  return e !== void 0 ? e : n;
}
function uriToFsPath(n, e) {
  let t;
  return n.authority && n.path.length > 1 && n.scheme === "file" ? t = `//${n.authority}${n.path}` : n.path.charCodeAt(0) === 47 && (n.path.charCodeAt(1) >= 65 && n.path.charCodeAt(1) <= 90 || n.path.charCodeAt(1) >= 97 && n.path.charCodeAt(1) <= 122) && n.path.charCodeAt(2) === 58 ? e ? t = n.path.substr(1) : t = n.path[1].toLowerCase() + n.path.substr(2) : t = n.path, isWindows && (t = t.replace(/\//g, "\\")), t;
}
function _asFormatted(n, e) {
  const t = e ? encodeURIComponentMinimal : encodeURIComponentFast;
  let a = "",
    {
      scheme: s,
      authority: r,
      path: o,
      query: i,
      fragment: l
    } = n;
  if (s && (a += s, a += ":"), (r || s === "file") && (a += _slash, a += _slash), r) {
    let c = r.indexOf("@");
    if (c !== -1) {
      const u = r.substr(0, c);
      r = r.substr(c + 1), c = u.lastIndexOf(":"), c === -1 ? a += t(u, !1, !1) : (a += t(u.substr(0, c), !1, !1), a += ":", a += t(u.substr(c + 1), !1, !0)), a += "@";
    }
    r = r.toLowerCase(), c = r.lastIndexOf(":"), c === -1 ? a += t(r, !1, !0) : (a += t(r.substr(0, c), !1, !0), a += r.substr(c));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const c = o.charCodeAt(1);
      c >= 65 && c <= 90 && (o = `/${String.fromCharCode(c + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const c = o.charCodeAt(0);
      c >= 65 && c <= 90 && (o = `${String.fromCharCode(c + 32)}:${o.substr(2)}`);
    }
    a += t(o, !0, !1);
  }
  return i && (a += "?", a += t(i, !1, !1)), l && (a += "#", a += e ? l : encodeURIComponentFast(l, !1, !1)), a;
}
function decodeURIComponentGraceful(n) {
  try {
    return decodeURIComponent(n);
  } catch {
    return n.length > 3 ? n.substr(0, 3) + decodeURIComponentGraceful(n.substr(3)) : n;
  }
}
var _rEncodedAsHex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function percentDecode(n) {
  return n.match(_rEncodedAsHex) ? n.replace(_rEncodedAsHex, e => decodeURIComponentGraceful(e)) : n;
}
var Schemas;