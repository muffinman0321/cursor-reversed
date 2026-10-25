var win32 = {
    resolve(...e) {
      let t = "",
        n = "",
        i = !1;
      for (let r = e.length - 1; r >= -1; r--) {
        let s;
        if (r >= 0) {
          if (s = e[r], validateString(s, `paths[${r}]`), s.length === 0) continue;
        } else t.length === 0 ? s = cwd() : (s = env[`=${t}`] || cwd(), (s === void 0 || s.slice(0, 2).toLowerCase() !== t.toLowerCase() && s.charCodeAt(2) === CHAR_BACKWARD_SLASH) && (s = `${t}\\`));
        const o = s.length;
        let l = 0,
          a = "",
          u = !1;
        const f = s.charCodeAt(0);
        if (o === 1) isPathSeparator(f) && (l = 1, u = !0);else if (isPathSeparator(f)) {
          if (u = !0, isPathSeparator(s.charCodeAt(1))) {
            let c = 2,
              h = c;
            for (; c < o && !isPathSeparator(s.charCodeAt(c));) c++;
            if (c < o && c !== h) {
              const p = s.slice(h, c);
              for (h = c; c < o && isPathSeparator(s.charCodeAt(c));) c++;
              if (c < o && c !== h) {
                for (h = c; c < o && !isPathSeparator(s.charCodeAt(c));) c++;
                (c === o || c !== h) && (a = `\\\\${p}\\${s.slice(h, c)}`, l = c);
              }
            }
          } else l = 1;
        } else isWindowsDeviceRoot(f) && s.charCodeAt(1) === CHAR_COLON && (a = s.slice(0, 2), l = 2, o > 2 && isPathSeparator(s.charCodeAt(2)) && (u = !0, l = 3));
        if (a.length > 0) if (t.length > 0) {
          if (a.toLowerCase() !== t.toLowerCase()) continue;
        } else t = a;
        if (i) {
          if (t.length > 0) break;
        } else if (n = `${s.slice(l)}\\${n}`, i = u, u && t.length > 0) break;
      }
      return n = normalizeString(n, !i, "\\", isPathSeparator), i ? `${t}\\${n}` : `${t}${n}` || ".";
    },
    normalize(e) {
      validateString(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let n = 0,
        i,
        r = !1;
      const s = e.charCodeAt(0);
      if (t === 1) return isPosixPathSeparator(s) ? "\\" : e;
      if (isPathSeparator(s)) {
        if (r = !0, isPathSeparator(e.charCodeAt(1))) {
          let l = 2,
            a = l;
          for (; l < t && !isPathSeparator(e.charCodeAt(l));) l++;
          if (l < t && l !== a) {
            const u = e.slice(a, l);
            for (a = l; l < t && isPathSeparator(e.charCodeAt(l));) l++;
            if (l < t && l !== a) {
              for (a = l; l < t && !isPathSeparator(e.charCodeAt(l));) l++;
              if (l === t) return `\\\\${u}\\${e.slice(a)}\\`;
              l !== a && (i = `\\\\${u}\\${e.slice(a, l)}`, n = l);
            }
          }
        } else n = 1;
      } else isWindowsDeviceRoot(s) && e.charCodeAt(1) === CHAR_COLON && (i = e.slice(0, 2), n = 2, t > 2 && isPathSeparator(e.charCodeAt(2)) && (r = !0, n = 3));
      let o = n < t ? normalizeString(e.slice(n), !r, "\\", isPathSeparator) : "";
      if (o.length === 0 && !r && (o = "."), o.length > 0 && isPathSeparator(e.charCodeAt(t - 1)) && (o += "\\"), !r && i === void 0 && e.includes(":")) {
        if (o.length >= 2 && isWindowsDeviceRoot(o.charCodeAt(0)) && o.charCodeAt(1) === CHAR_COLON) return `.\\${o}`;
        let l = e.indexOf(":");
        do if (l === t - 1 || isPathSeparator(e.charCodeAt(l + 1))) return `.\\${o}`; while ((l = e.indexOf(":", l + 1)) !== -1);
      }
      return i === void 0 ? r ? `\\${o}` : o : r ? `${i}\\${o}` : `${i}${o}`;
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
      for (let s = 0; s < e.length; ++s) {
        const o = e[s];
        validateString(o, "path"), o.length > 0 && (t === void 0 ? t = n = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let i = !0,
        r = 0;
      if (typeof n == "string" && isPathSeparator(n.charCodeAt(0))) {
        ++r;
        const s = n.length;
        s > 1 && isPathSeparator(n.charCodeAt(1)) && (++r, s > 2 && (isPathSeparator(n.charCodeAt(2)) ? ++r : i = !1));
      }
      if (i) {
        for (; r < t.length && isPathSeparator(t.charCodeAt(r));) r++;
        r >= 2 && (t = `\\${t.slice(r)}`);
      }
      return win32.normalize(t);
    },
    relative(e, t) {
      if (validateString(e, "from"), validateString(t, "to"), e === t) return "";
      const n = win32.resolve(e),
        i = win32.resolve(t);
      if (n === i || (e = n.toLowerCase(), t = i.toLowerCase(), e === t)) return "";
      if (n.length !== e.length || i.length !== t.length) {
        const m = n.split("\\"),
          g = i.split("\\");
        m[m.length - 1] === "" && m.pop(), g[g.length - 1] === "" && g.pop();
        const _ = m.length,
          E = g.length,
          d = _ < E ? _ : E;
        let L;
        for (L = 0; L < d && m[L].toLowerCase() === g[L].toLowerCase(); L++);
        return L === 0 ? i : L === d ? E > d ? g.slice(L).join("\\") : _ > d ? "..\\".repeat(_ - 1 - L) + ".." : "" : "..\\".repeat(_ - L) + g.slice(L).join("\\");
      }
      let r = 0;
      for (; r < e.length && e.charCodeAt(r) === CHAR_BACKWARD_SLASH;) r++;
      let s = e.length;
      for (; s - 1 > r && e.charCodeAt(s - 1) === CHAR_BACKWARD_SLASH;) s--;
      const o = s - r;
      let l = 0;
      for (; l < t.length && t.charCodeAt(l) === CHAR_BACKWARD_SLASH;) l++;
      let a = t.length;
      for (; a - 1 > l && t.charCodeAt(a - 1) === CHAR_BACKWARD_SLASH;) a--;
      const u = a - l,
        f = o < u ? o : u;
      let c = -1,
        h = 0;
      for (; h < f; h++) {
        const m = e.charCodeAt(r + h);
        if (m !== t.charCodeAt(l + h)) break;
        m === CHAR_BACKWARD_SLASH && (c = h);
      }
      if (h !== f) {
        if (c === -1) return i;
      } else {
        if (u > f) {
          if (t.charCodeAt(l + h) === CHAR_BACKWARD_SLASH) return i.slice(l + h + 1);
          if (h === 2) return i.slice(l + h);
        }
        o > f && (e.charCodeAt(r + h) === CHAR_BACKWARD_SLASH ? c = h : h === 2 && (c = 3)), c === -1 && (c = 0);
      }
      let p = "";
      for (h = r + c + 1; h <= s; ++h) (h === s || e.charCodeAt(h) === CHAR_BACKWARD_SLASH) && (p += p.length === 0 ? ".." : "\\..");
      return l += c, p.length > 0 ? `${p}${i.slice(l, a)}` : (i.charCodeAt(l) === CHAR_BACKWARD_SLASH && ++l, i.slice(l, a));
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
      const r = e.charCodeAt(0);
      if (t === 1) return isPathSeparator(r) ? e : ".";
      if (isPathSeparator(r)) {
        if (n = i = 1, isPathSeparator(e.charCodeAt(1))) {
          let l = 2,
            a = l;
          for (; l < t && !isPathSeparator(e.charCodeAt(l));) l++;
          if (l < t && l !== a) {
            for (a = l; l < t && isPathSeparator(e.charCodeAt(l));) l++;
            if (l < t && l !== a) {
              for (a = l; l < t && !isPathSeparator(e.charCodeAt(l));) l++;
              if (l === t) return e;
              l !== a && (n = i = l + 1);
            }
          }
        }
      } else isWindowsDeviceRoot(r) && e.charCodeAt(1) === CHAR_COLON && (n = t > 2 && isPathSeparator(e.charCodeAt(2)) ? 3 : 2, i = n);
      let s = -1,
        o = !0;
      for (let l = t - 1; l >= i; --l) if (isPathSeparator(e.charCodeAt(l))) {
        if (!o) {
          s = l;
          break;
        }
      } else o = !1;
      if (s === -1) {
        if (n === -1) return ".";
        s = n;
      }
      return e.slice(0, s);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let n = 0,
        i = -1,
        r = !0,
        s;
      if (e.length >= 2 && isWindowsDeviceRoot(e.charCodeAt(0)) && e.charCodeAt(1) === CHAR_COLON && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          l = -1;
        for (s = e.length - 1; s >= n; --s) {
          const a = e.charCodeAt(s);
          if (isPathSeparator(a)) {
            if (!r) {
              n = s + 1;
              break;
            }
          } else l === -1 && (r = !1, l = s + 1), o >= 0 && (a === t.charCodeAt(o) ? --o === -1 && (i = s) : (o = -1, i = l));
        }
        return n === i ? i = l : i === -1 && (i = e.length), e.slice(n, i);
      }
      for (s = e.length - 1; s >= n; --s) if (isPathSeparator(e.charCodeAt(s))) {
        if (!r) {
          n = s + 1;
          break;
        }
      } else i === -1 && (r = !1, i = s + 1);
      return i === -1 ? "" : e.slice(n, i);
    },
    extname(e) {
      validateString(e, "path");
      let t = 0,
        n = -1,
        i = 0,
        r = -1,
        s = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === CHAR_COLON && isWindowsDeviceRoot(e.charCodeAt(0)) && (t = i = 2);
      for (let l = e.length - 1; l >= t; --l) {
        const a = e.charCodeAt(l);
        if (isPathSeparator(a)) {
          if (!s) {
            i = l + 1;
            break;
          }
          continue;
        }
        r === -1 && (s = !1, r = l + 1), a === CHAR_DOT ? n === -1 ? n = l : o !== 1 && (o = 1) : n !== -1 && (o = -1);
      }
      return n === -1 || r === -1 || o === 0 || o === 1 && n === r - 1 && n === i + 1 ? "" : e.slice(n, r);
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
        r = e.charCodeAt(0);
      if (n === 1) return isPathSeparator(r) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (isPathSeparator(r)) {
        if (i = 1, isPathSeparator(e.charCodeAt(1))) {
          let c = 2,
            h = c;
          for (; c < n && !isPathSeparator(e.charCodeAt(c));) c++;
          if (c < n && c !== h) {
            for (h = c; c < n && isPathSeparator(e.charCodeAt(c));) c++;
            if (c < n && c !== h) {
              for (h = c; c < n && !isPathSeparator(e.charCodeAt(c));) c++;
              c === n ? i = c : c !== h && (i = c + 1);
            }
          }
        }
      } else if (isWindowsDeviceRoot(r) && e.charCodeAt(1) === CHAR_COLON) {
        if (n <= 2) return t.root = t.dir = e, t;
        if (i = 2, isPathSeparator(e.charCodeAt(2))) {
          if (n === 3) return t.root = t.dir = e, t;
          i = 3;
        }
      }
      i > 0 && (t.root = e.slice(0, i));
      let s = -1,
        o = i,
        l = -1,
        a = !0,
        u = e.length - 1,
        f = 0;
      for (; u >= i; --u) {
        if (r = e.charCodeAt(u), isPathSeparator(r)) {
          if (!a) {
            o = u + 1;
            break;
          }
          continue;
        }
        l === -1 && (a = !1, l = u + 1), r === CHAR_DOT ? s === -1 ? s = u : f !== 1 && (f = 1) : s !== -1 && (f = -1);
      }
      return l !== -1 && (s === -1 || f === 0 || f === 1 && s === l - 1 && s === o + 1 ? t.base = t.name = e.slice(o, l) : (t.name = e.slice(o, s), t.base = e.slice(o, l), t.ext = e.slice(s, l))), o > 0 && o !== i ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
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
        const r = e[i];
        validateString(r, `paths[${i}]`), r.length !== 0 && (t = `${r}/${t}`, n = r.charCodeAt(0) === CHAR_FORWARD_SLASH);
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
        r = i - n,
        s = 1,
        o = t.length - s,
        l = r < o ? r : o;
      let a = -1,
        u = 0;
      for (; u < l; u++) {
        const c = e.charCodeAt(n + u);
        if (c !== t.charCodeAt(s + u)) break;
        c === CHAR_FORWARD_SLASH && (a = u);
      }
      if (u === l) if (o > l) {
        if (t.charCodeAt(s + u) === CHAR_FORWARD_SLASH) return t.slice(s + u + 1);
        if (u === 0) return t.slice(s + u);
      } else r > l && (e.charCodeAt(n + u) === CHAR_FORWARD_SLASH ? a = u : u === 0 && (a = 0));
      let f = "";
      for (u = n + a + 1; u <= i; ++u) (u === i || e.charCodeAt(u) === CHAR_FORWARD_SLASH) && (f += f.length === 0 ? ".." : "/..");
      return `${f}${t.slice(s + a)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (validateString(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === CHAR_FORWARD_SLASH;
      let n = -1,
        i = !0;
      for (let r = e.length - 1; r >= 1; --r) if (e.charCodeAt(r) === CHAR_FORWARD_SLASH) {
        if (!i) {
          n = r;
          break;
        }
      } else i = !1;
      return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && validateString(t, "suffix"), validateString(e, "path");
      let n = 0,
        i = -1,
        r = !0,
        s;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          l = -1;
        for (s = e.length - 1; s >= 0; --s) {
          const a = e.charCodeAt(s);
          if (a === CHAR_FORWARD_SLASH) {
            if (!r) {
              n = s + 1;
              break;
            }
          } else l === -1 && (r = !1, l = s + 1), o >= 0 && (a === t.charCodeAt(o) ? --o === -1 && (i = s) : (o = -1, i = l));
        }
        return n === i ? i = l : i === -1 && (i = e.length), e.slice(n, i);
      }
      for (s = e.length - 1; s >= 0; --s) if (e.charCodeAt(s) === CHAR_FORWARD_SLASH) {
        if (!r) {
          n = s + 1;
          break;
        }
      } else i === -1 && (r = !1, i = s + 1);
      return i === -1 ? "" : e.slice(n, i);
    },
    extname(e) {
      validateString(e, "path");
      let t = -1,
        n = 0,
        i = -1,
        r = !0,
        s = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const l = e[o];
        if (l === "/") {
          if (!r) {
            n = o + 1;
            break;
          }
          continue;
        }
        i === -1 && (r = !1, i = o + 1), l === "." ? t === -1 ? t = o : s !== 1 && (s = 1) : t !== -1 && (s = -1);
      }
      return t === -1 || i === -1 || s === 0 || s === 1 && t === i - 1 && t === n + 1 ? "" : e.slice(t, i);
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
      let r = -1,
        s = 0,
        o = -1,
        l = !0,
        a = e.length - 1,
        u = 0;
      for (; a >= i; --a) {
        const f = e.charCodeAt(a);
        if (f === CHAR_FORWARD_SLASH) {
          if (!l) {
            s = a + 1;
            break;
          }
          continue;
        }
        o === -1 && (l = !1, o = a + 1), f === CHAR_DOT ? r === -1 ? r = a : u !== 1 && (u = 1) : r !== -1 && (u = -1);
      }
      if (o !== -1) {
        const f = s === 0 && n ? 1 : s;
        r === -1 || u === 0 || u === 1 && r === o - 1 && r === s + 1 ? t.base = t.name = e.slice(f, o) : (t.name = e.slice(f, r), t.base = e.slice(f, o), t.ext = e.slice(r, o));
      }
      return s > 0 ? t.dir = e.slice(0, s - 1) : n && (t.dir = "/"), t;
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
  Schemas;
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
    set(e, t, n) {
      this._hosts[e] = t, this._ports[e] = n;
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
      let n = this._hosts[t];
      n && n.indexOf(":") !== -1 && n.indexOf("[") === -1 && (n = `[${n}]`);
      const i = this._ports[t],
        r = this._connectionTokens[t];
      let s = `path=${encodeURIComponent(e.path)}`;
      return typeof r == "string" && (s += `&${connectionTokenQueryName}=${encodeURIComponent(r)}`), URI.from({
        scheme: isWeb ? this._preferredWebSchema : Schemas.vscodeRemoteResource,
        authority: `${n}:${i}`,
        path: this._remoteResourcesPath,
        query: s
      });
    }
  },
  RemoteAuthorities = new RemoteAuthoritiesImpl();
function getServerProductSegment(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var VSCODE_AUTHORITY = "vscode-app",
  _FileAccessImpl = class ne {
    asBrowserUri(t) {
      const n = this.toUri(t);
      return this.uriToBrowserUri(n);
    }
    uriToBrowserUri(t) {
      return t.scheme === Schemas.vscodeRemote ? RemoteAuthorities.rewrite(t) : t.scheme === Schemas.file && (isNative || webWorkerOrigin === `${Schemas.vscodeFileResource}://${ne.FALLBACK_AUTHORITY}`) ? t.with({
        scheme: Schemas.vscodeFileResource,
        authority: t.authority || ne.FALLBACK_AUTHORITY,
        query: null,
        fragment: null
      }) : t;
    }
    asFileUri(t) {
      const n = this.toUri(t);
      return this.uriToFileUri(n);
    }
    uriToFileUri(t) {
      return t.scheme === Schemas.vscodeFileResource ? t.with({
        scheme: Schemas.file,
        authority: t.authority !== ne.FALLBACK_AUTHORITY ? t.authority : null,
        query: null,
        fragment: null
      }) : t;
    }
    toUri(t) {
      if (URI.isUri(t)) return t;
      if (globalThis._VSCODE_FILE_ROOT) {
        const n = globalThis._VSCODE_FILE_ROOT;
        if (/^\w[\w\d+.-]*:\/\//.test(n)) return URI.joinPath(URI.parse(n, !0), t);
        const i = join(n, t);
        return URI.file(i);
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
  const n = "vscode-coi";
  function i(s) {
    let o;
    typeof s == "string" ? o = new URL(s).searchParams : s instanceof URL ? o = s.searchParams : URI.isUri(s) && (o = new URL(s.toString(!0)).searchParams);
    const l = o?.get(n);
    if (l) return t.get(l);
  }
  e.getHeadersFromQuery = i;
  function r(s, o, l) {
    if (!globalThis.crossOriginIsolated) return;
    const a = o && l ? "3" : l ? "2" : "1";
    s instanceof URLSearchParams ? s.set(n, a) : s[n] = a;
  }
  e.addSearchParam = r;
})(COI || (COI = {}));
var _schemePattern = /^\w[\w\d+.-]*$/,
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
  URI = class ie {
    static isUri(t) {
      return t instanceof ie ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
    }
    constructor(t, n, i, r, s, o = !1) {
      typeof t == "object" ? (this.scheme = t.scheme || _empty, this.authority = t.authority || _empty, this.path = t.path || _empty, this.query = t.query || _empty, this.fragment = t.fragment || _empty) : (this.scheme = _schemeFix(t, o), this.authority = n || _empty, this.path = _referenceResolution(this.scheme, i || _empty), this.query = r || _empty, this.fragment = s || _empty, _validateUri(this, o));
    }
    get fsPath() {
      return uriToFsPath(this, !1);
    }
    with(t) {
      if (!t) return this;
      let {
        scheme: n,
        authority: i,
        path: r,
        query: s,
        fragment: o
      } = t;
      return n === void 0 ? n = this.scheme : n === null && (n = _empty), i === void 0 ? i = this.authority : i === null && (i = _empty), r === void 0 ? r = this.path : r === null && (r = _empty), s === void 0 ? s = this.query : s === null && (s = _empty), o === void 0 ? o = this.fragment : o === null && (o = _empty), n === this.scheme && i === this.authority && r === this.path && s === this.query && o === this.fragment ? this : new Uri(n, i, r, s, o);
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
      return isWindows && t.scheme === "file" ? i = ie.file(win32.join(uriToFsPath(t, !0), ...n)).path : i = posix.join(t.path, ...n), t.with({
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
        if (t instanceof ie) return t;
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
    r = -1;
  for (let s = 0; s < e.length; s++) {
    const o = e.charCodeAt(s);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || n && o === 91 || n && o === 93 || n && o === 58) r !== -1 && (i += encodeURIComponent(e.substring(r, s)), r = -1), i !== void 0 && (i += e.charAt(s));else {
      i === void 0 && (i = e.substr(0, s));
      const l = encodeTable[o];
      l !== void 0 ? (r !== -1 && (i += encodeURIComponent(e.substring(r, s)), r = -1), i += l) : r === -1 && (r = s);
    }
  }
  return r !== -1 && (i += encodeURIComponent(e.substring(r))), i !== void 0 ? i : e;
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
      scheme: r,
      authority: s,
      path: o,
      query: l,
      fragment: a
    } = e;
  if (r && (i += r, i += ":"), (s || r === "file") && (i += _slash, i += _slash), s) {
    let u = s.indexOf("@");
    if (u !== -1) {
      const f = s.substr(0, u);
      s = s.substr(u + 1), u = f.lastIndexOf(":"), u === -1 ? i += n(f, !1, !1) : (i += n(f.substr(0, u), !1, !1), i += ":", i += n(f.substr(u + 1), !1, !0)), i += "@";
    }
    s = s.toLowerCase(), u = s.lastIndexOf(":"), u === -1 ? i += n(s, !1, !0) : (i += n(s.substr(0, u), !1, !0), i += s.substr(u));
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
  return l && (i += "?", i += n(l, !1, !1)), a && (i += "#", i += t ? a : encodeURIComponentFast(a, !1, !1)), i;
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