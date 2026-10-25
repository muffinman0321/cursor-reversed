87158(e, t, r) {
      "use strict";

      r.d(t, {
        UD: () => l
      });
      var n = r(55461),
        s = r(80686);
      const o = function (e, t = console.warn) {
          let r;
          return () => {
            if (void 0 !== r) return r;
            try {
              const t = e();
              t.setLanguage(s), r = t;
            } catch (e) {
              if (!function (e) {
                return "object" == typeof e && null !== e && "CURSOR_TREE_SITTER_STUBBED" === e.code;
              }(e)) throw e;
              r = null, t("shell-parser: tree-sitter natives are unavailable in this artifact; shell command analysis degrades to parsingFailed");
            }
            return r;
          };
        }(() => new n()),
        i = new Set(["file_redirect", "heredoc_redirect", "herestring_redirect", "heredoc", "here_string", "redirect", "redirection"]),
        a = new Set(["<", ">", ">>", ">|", "<>", "<&", ">&", "&>", "&>>"]);
      function c(e, t) {
        if (null === e) return {
          legacy: {
            simpleCommands: [],
            hasInputRedirect: !1,
            hasOutputRedirect: !1
          },
          structured: {
            parsingFailed: !0,
            executableCommands: [],
            hasRedirects: !1,
            hasCommandSubstitution: !1,
            redirects: []
          }
        };
        const r = e.parse(t),
          n = new WeakSet();
        let s = !1,
          o = !0;
        const c = {
            simpleCommands: [],
            hasInputRedirect: !1,
            hasOutputRedirect: !1
          },
          l = {
            parsingFailed: !1,
            executableCommands: [],
            hasRedirects: !1,
            hasCommandSubstitution: !1,
            redirects: []
          },
          u = e => {
            s = !0, l.hasRedirects = !0, o = o && e;
          },
          d = e => {
            if (e && /^\d+$/.test(e.text)) return Number.parseInt(e.text, 10);
          },
          p = () => ({
            fdTargets: new Map([[0, "original-stdin"], [1, "original-stdout"], [2, "original-stderr"]])
          }),
          m = (e, t) => {
            if ("&>" === t || "&>>" === t) return [1, 2];
            const r = (e => d(e.children.find(e => "file_descriptor" === e.type)))(e);
            return void 0 !== r ? [r] : t.startsWith("<") ? [0] : [1];
          },
          h = e => {
            var t;
            t = e.text, /(^|\s)[0-9]*<<?<?/.test(t) && (c.hasInputRedirect = !0), (/(^|\s)[0-9]*>>/.test(t) || /(^|\s)[0-9]*>(\||&)?/.test(t) || /(^|\s)&>/.test(t) || /(^|\s)[0-9]+>&[0-9]+/.test(t)) && (c.hasOutputRedirect = !0), "heredoc_redirect" !== e.type && "herestring_redirect" !== e.type || (c.hasInputRedirect = !0);
          },
          f = (e, t) => {
            const r = (e => {
              const t = e.children,
                r = t.findIndex(e => a.has(e.type));
              if (-1 !== r) return {
                operator: t[r]?.type ?? "",
                target: t.slice(r + 1).find(e => "comment" !== e.type)
              };
            })(e);
            if (!r) return !1;
            const {
                operator: n,
                target: s
              } = r,
              o = m(e, n),
              i = (e => {
                if (e) {
                  if ("word" === e.type) return 0 === e.namedChildren.length ? e.text : void 0;
                  if ("number" === e.type) return e.text;
                  if ("raw_string" === e.type) {
                    if (e.text.length < 2) return;
                    return e.text.slice(1, -1);
                  }
                  if ("string" === e.type) {
                    const t = e.namedChildren;
                    if (0 === t.length || t.some(e => "string_content" !== e.type)) return;
                    return t.map(e => e.text).join("");
                  }
                }
              })(s),
              c = {
                operator: n,
                destinationFds: o,
                targetNodeType: s?.type ?? ""
              };
            if (void 0 !== i && (c.targetText = i), l.redirects.push(c), ">&" === n) {
              const e = d(s),
                r = void 0 === e ? void 0 : t.fdTargets.get(e);
              if (!(e => "original-stdout" === e || "original-stderr" === e || "dev-null" === e)(r)) {
                for (const e of o) t.fdTargets.set(e, "unsafe");
                return !1;
              }
              for (const e of o) t.fdTargets.set(e, r);
              return !0;
            }
            if ("<&" === n) {
              const e = d(s),
                r = void 0 === e ? void 0 : t.fdTargets.get(e);
              if ("dev-null" !== r) {
                for (const e of o) t.fdTargets.set(e, "unsafe");
                return !1;
              }
              for (const e of o) t.fdTargets.set(e, r);
              return !0;
            }
            if (!(e => {
              if (!e) return !1;
              if ("word" === e.type) return "/dev/null" === e.text;
              if ("raw_string" === e.type) return "'/dev/null'" === e.text;
              if ("string" === e.type) {
                const t = e.namedChildren;
                return 1 === t.length && "string_content" === t[0]?.type && "/dev/null" === t[0].text;
              }
              return !1;
            })(s)) {
              for (const e of o) t.fdTargets.set(e, "unsafe");
              return !1;
            }
            for (const e of o) t.fdTargets.set(e, "dev-null");
            return !0;
          },
          g = (e, t) => {
            if (!n.has(e)) {
              if (n.add(e), h(e), "heredoc_redirect" === e.type) {
                const {
                  redirect: t,
                  isAllowlistSafe: r
                } = (e => {
                  const t = (e => {
                      const t = e.parent;
                      if ("redirected_statement" !== t?.type) return;
                      const r = t.children.find(e => "command" === e.type),
                        n = r?.childForFieldName("name");
                      return n?.text;
                    })(e),
                    r = void 0 !== t && !(e => {
                      let t = e.parent;
                      for (; t;) {
                        if ("command_substitution" === t.type && "string" !== t.parent?.type) return !0;
                        t = t.parent;
                      }
                      return !1;
                    })(e),
                    n = {
                      operator: r ? "<<" : "",
                      destinationFds: r ? [0] : [],
                      targetNodeType: e.type
                    };
                  return r && (n.targetText = t), {
                    redirect: n,
                    isAllowlistSafe: r
                  };
                })(e);
                return l.redirects.push(t), void u(r);
              }
              if ("file_redirect" !== e.type) return l.redirects.push({
                operator: "",
                destinationFds: [],
                targetNodeType: e.type
              }), void u(!1);
              u(f(e, t));
            }
          };
        return function e(t) {
          const r = t.type;
          if ((e => {
            const t = p();
            for (const r of e.children) i.has(r.type) && g(r, t);
          })(t), i.has(r) && !n.has(t) && g(t, p()), "command" === r) {
            const e = t.childForFieldName("name");
            if (null === e) l.parsingFailed = !0;else {
              c.simpleCommands.push(e.text);
              let r = e.text;
              const n = [];
              for (const e of t.childrenForFieldName("argument")) n.push({
                type: e.type,
                value: e.text
              }), r += ` ${e.text}`;
              l.executableCommands.push({
                name: e.text,
                args: n,
                fullText: r
              });
            }
          }
          if ("command_name" === r || "simple_command" === r) if ("command_name" !== r || c.simpleCommands.includes(t.text)) {
            if ("simple_command" === r) {
              const e = t.firstNamedChild;
              e && "command_name" === e.type ? c.simpleCommands.includes(e.text) || c.simpleCommands.push(e.text) : c.simpleCommands.push(t.text);
            }
          } else c.simpleCommands.push(t.text);
          "command_substitution" !== r && "process_substitution" !== r || (l.hasCommandSubstitution = !0);
          for (const r of t.children) e(r);
        }(r.rootNode), s && (l.allRedirectsAreDevNull = o), {
          legacy: c,
          structured: l
        };
      }
      function l(e) {
        return c(o(), e);
      }
    },
    46842(e, t, r) {
      "use strict";

      r.d(t, {
        Yd: () => S,
        lt: () => R,
        Bh: () => A,
        zV: () => J,
        d8: () => E,
        yR: () => T,
        x3: () => P
      });
      var n = r(4573),
        s = r(51455),
        o = r(76760),
        i = r(57975),
        a = r(59158),
        c = r(99653);
      const l = "utf8bom",
        u = {
          "windows-1250": "cp1250",
          "windows-1251": "cp1251",
          "windows-1252": "cp1252",
          "windows-1253": "cp1253",
          "windows-1254": "cp1254",
          "windows-1255": "cp1255",
          "windows-1256": "cp1256",
          "windows-1257": "cp1257",
          "windows-1258": "cp1258",
          "iso-8859-1": "iso88591",
          "iso-8859-2": "iso88592",
          "iso-8859-5": "iso88595",
          "iso-8859-6": "iso88596",
          "iso-8859-7": "iso88597",
          "iso-8859-8": "iso88598",
          "iso-8859-9": "iso88599",
          "iso-8859-15": "iso885915",
          "iso-8859-16": "iso885916",
          shift_jis: "shiftjis",
          "euc-jp": "eucjp",
          "euc-kr": "euckr",
          "iso-2022-jp": "iso2022jp",
          "iso-2022-kr": "iso2022kr",
          gb2312: "gb2312",
          gbk: "gbk",
          gb18030: "gb18030",
          big5: "big5",
          "big5-hkscs": "big5hkscs",
          "koi8-r": "koi8r",
          "koi8-u": "koi8u",
          ibm855: "cp855",
          ibm866: "cp866",
          maccyrillic: "maccyrillic",
          "utf-16le": "utf16le",
          "utf-16be": "utf16be",
          "utf-32le": "utf32le",
          "utf-32be": "utf32be",
          johab: "johab",
          cp949: "cp949",
          cp932: "cp932"
        };
      function d(e) {
        return u[e] || e;
      }
      function p(e) {
        return e.startsWith("\ufeff") ? e.slice(1) : e;
      }
      function m(e) {
        const t = e.toLowerCase();
        return "latin-1" === t ? "latin1" : "utf-8" === t ? "utf8" : "utf-8-bom" === t || "utf-8 bom" === t ? l : t;
      }
      var h;
      !function (e) {
        e.CRLF = "CRLF", e.LF = "LF";
      }(h || (h = {}));
      const f = [".mp4", ".webm", ".mov", ".avi", ".mkv", ".wmv", ".flv", ".m4v"],
        g = new Set(f),
        y = new i.TextDecoder("utf-8", {
          fatal: !0
        }),
        w = new i.TextDecoder("latin1"),
        v = Buffer.from([239, 187, 191]),
        _ = {
          utf16le: Buffer.from([255, 254]),
          utf16be: Buffer.from([254, 255]),
          utf32le: Buffer.from([255, 254, 0, 0]),
          utf32be: Buffer.from([0, 0, 254, 255])
        },
        b = 8192,
        S = new Map(),
        k = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp", ".svg", ".pdf", ".zip", ".tar", ".gz", ".exe", ".dll", ".so", ".dylib", ".bin", ...f]),
        I = /\.(png|jpg|jpeg|gif|webp|ico|bmp|svg)$/i;
      function x(e) {
        const t = e.toLowerCase(),
          r = t.lastIndexOf(".");
        return -1 === r ? "" : t.substring(r);
      }
      function E(e) {
        const t = x(e);
        return g.has(t);
      }
      function C(e) {
        const t = x(e);
        return {
          encoding: "binary",
          lineEnding: h.LF,
          isBinaryFile: !0,
          isImageFile: I.test(t),
          isVideoFile: g.has(t)
        };
      }
      async function T(e, t) {
        const r = await (0, s.readFile)(e),
          n = B(r);
        if (n.isBinaryFile) throw new Error("Binary file cannot be decoded as text");
        const o = S.get(e);
        let i;
        i = t || o || n.encoding;
        const {
            text: c,
            encoding: u
          } = function (e, t) {
            const r = m(t);
            if ("utf8" === r || r === l || "ascii" === r) {
              const t = L(e);
              return r === l && "utf8" === t.encoding ? {
                text: t.text,
                encoding: l
              } : t;
            }
            if ("latin1" === r) return {
              text: w.decode(e),
              encoding: "latin1"
            };
            try {
              const t = d(r);
              if (a.encodingExists(t)) {
                return {
                  text: a.decode(e, t),
                  encoding: r
                };
              }
            } catch {}
            return L(e);
          }(r, i),
          f = p(c);
        var g;
        return $(e, "utf8" === u && (g = r).length >= v.length && g[0] === v[0] && g[1] === v[1] && g[2] === v[2] ? l : u), n.lineEnding === h.CRLF ? f.replaceAll("\r\n", "\n") : f;
      }
      async function P(e, t, r, n) {
        const {
          buffer: o
        } = await A(e, t, r, n);
        await (0, s.writeFile)(e, o);
      }
      async function A(e, t, r, n) {
        let s;
        try {
          s = r ? await async function (e, t) {
            try {
              return await J(e);
            } catch {}
            const r = x(e);
            if (k.has(r)) return C(e);
            try {
              return await async function (e) {
                const t = new Map();
                let r = 0;
                const n = 100;
                for await (const s of U(e)) {
                  if (r >= n) break;
                  try {
                    const e = await J(s);
                    if (!e.isBinaryFile) {
                      const r = `${e.encoding}:${e.lineEnding}`,
                        n = t.get(r);
                      if (n) {
                        if (n.count++, n.count >= 3) return n.format;
                      } else t.set(r, {
                        format: e,
                        count: 1
                      });
                    }
                    r++;
                  } catch (e) {}
                }
                let s;
                for (const e of t.values()) (!s || e.count > s.count) && (s = e);
                if (s) return s.format;
                return F();
              }(t);
            } catch {
              return F();
            }
          }(e, r) : await J(e);
        } catch {
          const t = x(e);
          s = k.has(t) ? C(e) : F();
        }
        const o = S.get(e);
        let i;
        if (!s.isBinaryFile) {
          let t;
          t = m(n || o || s.encoding);
          const r = t === l || "utf8" === t && !n && (await j(e, v)),
            a = _[d(t)];
          r ? i = v : a && (await j(e, a)) && (i = a), s = {
            ...s,
            encoding: r ? l : t
          }, $(e, s.encoding);
        }
        const c = R(t);
        if (s.lineEnding === h.CRLF && (t = t.replace(/(?<!\r)\n/g, "\r\n")), "binary" === s.encoding) {
          const e = function (e) {
            const t = e.trim().replace(/\s/g, ""),
              r = /^[A-Za-z0-9+/]*={0,2}$/,
              n = 50,
              s = .5;
            if (t.length > n && r.test(t)) try {
              const e = Buffer.from(t, "base64");
              if (e.length > 0) {
                const r = Math.floor(t.length * s);
                if (e.length >= r) return e;
              }
            } catch {}
            return Buffer.from(e, "latin1");
          }(t);
          return {
            lines: c,
            buffer: e,
            format: s
          };
        }
        const u = a.encode(i ? p(t) : t, s.encoding === l ? "utf8" : s.encoding, {
          defaultEncoding: "utf8"
        });
        return {
          lines: c,
          buffer: i ? Buffer.concat([i, u]) : u,
          format: s
        };
      }
      async function J(e) {
        const t = B((r = await N(e)).length === b ? function (e) {
          for (let t = e.length - 1; t >= Math.max(0, e.length - 3); t--) {
            const r = e[t];
            if (r < 128) return e;
            if (r >= 192) {
              const n = r >= 240 ? 4 : r >= 224 ? 3 : 2;
              return e.length - t < n ? e.subarray(0, t) : e;
            }
          }
          return e;
        }(r) : r);
        var r;
        return t.isBinaryFile ? {
          ...t,
          isVideoFile: E(e)
        } : {
          ...t,
          isVideoFile: !1
        };
      }
      function R(e) {
        if ("" === e) return 1;
        let t = 1;
        for (let r = 0; r < e.length; r++) "\n" === e[r] && t++;
        return t;
      }
      function B(e) {
        if (0 === e.length) return F();
        const t = function (e) {
          if (e.length < 4) return null;
          if (255 === e[0] && 254 === e[1] && (0 !== e[2] || 0 !== e[3])) return "UTF-16LE";
          if (254 === e[0] && 255 === e[1]) return "UTF-16BE";
          let t = 0,
            r = 0;
          const n = Math.min(50, Math.floor(e.length / 2));
          for (let s = 0; s < 2 * n && !(s + 1 >= e.length); s += 2) {
            if (0 === e[s + 1]) {
              const r = e[s];
              (r >= 32 && r <= 126 || 9 === r || 10 === r || 13 === r) && t++;
            }
            if (0 === e[s]) {
              const t = e[s + 1];
              (t >= 32 && t <= 126 || 9 === t || 10 === t || 13 === t) && r++;
            }
          }
          if (t > .8 * n) return "UTF-16LE";
          if (r > .8 * n) return "UTF-16BE";
          return null;
        }(e) ?? function (e) {
          if (e.length < 8) return null;
          if (0 === e[0] && 0 === e[1] && 254 === e[2] && 255 === e[3]) return "UTF-32BE";
          if (255 === e[0] && 254 === e[1] && 0 === e[2] && 0 === e[3]) return "UTF-32LE";
          let t = 0,
            r = 0;
          const n = Math.min(50, Math.floor(e.length / 4));
          for (let s = 0; s < 4 * n && !(s + 3 >= e.length); s += 4) {
            if (0 === e[s] && 0 === e[s + 1] && 0 === e[s + 2]) {
              const r = e[s + 3];
              (r >= 32 && r <= 126 || 9 === r || 10 === r || 13 === r) && t++;
            }
            if (0 === e[s + 1] && 0 === e[s + 2] && 0 === e[s + 3]) {
              const t = e[s];
              (t >= 32 && t <= 126 || 9 === t || 10 === t || 13 === t) && r++;
            }
          }
          if (t > .8 * n) return "UTF-32BE";
          if (r > .8 * n) return "UTF-32LE";
          return null;
        }(e);
        if (t) return {
          encoding: t,
          lineEnding: q(a.decode(e.subarray(0, b), d(m(t)))),
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
        if (!function (e) {
          const t = Math.min(b, e.length);
          if (0 === t) return !0;
          for (let r = 0; r < t; r++) if (0 === e[r]) return !1;
          let r = 0;
          for (let n = 0; n < t; n++) {
            const t = e[n];
            t < 32 && 9 !== t && 10 !== t && 13 !== t && r++;
          }
          return r / t * 100 < 5;
        }(e)) return {
          encoding: "binary",
          lineEnding: h.LF,
          isBinaryFile: !0,
          isImageFile: D(e),
          isVideoFile: !1
        };
        if ((0, n.isUtf8)(e) && (!e.includes(27) || !(0, n.isAscii)(e))) return {
          encoding: "UTF-8",
          lineEnding: M(e),
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
        const r = c.detect(e);
        let s = r.confidence > .7 ? r.encoding : "utf-8";
        return "ascii" === s && (s = "utf-8"), {
          encoding: s ?? "utf-8",
          lineEnding: M(e),
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
      }
      function M(e) {
        let t = 0,
          r = 0;
        for (let n = 0; n < e.length; n++) 10 === e[n] && (n > 0 && 13 === e[n - 1] ? t++ : r++);
        return O(t, r);
      }
      function q(e) {
        const t = e.match(/\n/g)?.length ?? 0,
          r = e.match(/\r\n/g)?.length ?? 0;
        return O(r, t - r);
      }
      function O(e, t) {
        if (0 === e && 0 === t) return h.LF;
        return e / (e + t) * 100 >= 5 ? h.CRLF : h.LF;
      }
      function D(e) {
        return !(e.length < 4) && (e.length >= 8 && 137 === e[0] && 80 === e[1] && 78 === e[2] && 71 === e[3] && 13 === e[4] && 10 === e[5] && 26 === e[6] && 10 === e[7] || 255 === e[0] && 216 === e[1] && 255 === e[2] || e.length >= 12 && 82 === e[0] && 73 === e[1] && 70 === e[2] && 70 === e[3] && 87 === e[8] && 69 === e[9] && 66 === e[10] && 80 === e[11] || e.length >= 6 && 71 === e[0] && 73 === e[1] && 70 === e[2] && 56 === e[3] && (55 === e[4] || 57 === e[4]) && 97 === e[5]);
      }
      async function N(e) {
        const t = await (0, s.open)(e, "r");
        try {
          const e = Buffer.allocUnsafe(b),
            {
              bytesRead: r
            } = await t.read(e, 0, b, 0);
          return e.subarray(0, r);
        } finally {
          await t.close();
        }
      }
      async function* U(e) {
        const t = new Set(["node_modules", ".git", ".svn", ".hg", "dist", "build", "out", ".next", ".cache", "coverage", "__pycache__", ".venv", "venv", ".turbo"]);
        try {
          const r = await (0, s.readdir)(e, {
            withFileTypes: !0
          });
          for (const n of r) {
            if (n.name.startsWith(".") && ".gitignore" !== n.name) continue;
            const r = (0, o.join)(e, n.name);
            n.isDirectory() ? t.has(n.name) || (yield* U(r)) : n.isFile() && (yield r);
          }
        } catch (e) {
          return;
        }
      }
      function F() {
        return {
          encoding: "utf8",
          lineEnding: "win32" === process.platform ? h.CRLF : h.LF,
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
      }
      function $(e, t) {
        if (S.has(e) && S.delete(e), S.set(e, t), S.size <= 100) return;
        const r = S.keys().next().value;
        void 0 !== r && S.delete(r);
      }
      function L(e) {
        try {
          return {
            text: y.decode(e),
            encoding: "utf8"
          };
        } catch {
          return {
            text: w.decode(e),
            encoding: "latin1"
          };
        }
      }
      async function j(e, t) {
        try {
          return (await N(e)).subarray(0, t.length).equals(t);
        } catch {
          return !1;
        }
      }
    },
    81001(e, t, r) {
      "use strict";

      r.d(t, {
        q: () => n
      });
      class n {
        constructor(e) {
          if (e.startsWith("file://")) {
            if (!this.isValidFileUrl(e)) throw new Error(`Invalid file URL: ${e}`);
            this.urlString = e;
          } else {
            const t = this.resolvePath(e);
            this.urlString = this.pathToFileUrl(t);
          }
        }
        isValidFileUrl(e) {
          try {
            return "file:" === new URL(e).protocol;
          } catch {
            return !1;
          }
        }
        resolvePath(e) {
          if (e.includes("\\") && (e = e.replace(/\\/g, "/")), /^[a-zA-Z]:\//.test(e) || /^\//.test(e)) return e;
          const t = e.split("/"),
            r = [];
          for (let e = 0; e < t.length; e++) {
            const n = t[e];
            ".." === n ? r.pop() : "." !== n && "" !== n && r.push(n);
          }
          return 0 === r.length ? "." : `/${r.join("/")}`;
        }
        pathToFileUrl(e) {
          if (/^[a-zA-Z]:\//.test(e)) {
            return `file:///${e.charAt(0).toLowerCase()}:${e.substring(2).replace(/\\/g, "/")}`;
          }
          e.startsWith("/") || (e = `/${e}`);
          return `file://${encodeURIComponent(e).replace(/%2F/g, "/")}`;
        }
        fileUrlToPath(e) {
          try {
            const t = new URL(e);
            if (t.pathname.startsWith("/") && /^\/[a-zA-Z]:\//.test(t.pathname)) {
              const e = t.pathname[1].toUpperCase();
              return `${e}:${t.pathname.substring(3)}`;
            }
            return decodeURIComponent(t.pathname);
          } catch {
            throw new Error(`Invalid file URL format: ${e}`);
          }
        }
        get fsPath() {
          return this.toPath();
        }
        static fromPath(e) {
          return new n(e);
        }
        static fromUrl(e) {
          if (!e.startsWith("file://")) throw new Error(`Expected file:// URL, got: ${e}`);
          return new n(e);
        }
        static fromString(e) {
          return new n(e);
        }
        toPath() {
          return this.fileUrlToPath(this.urlString);
        }
        toString() {
          return this.urlString;
        }
        serialize() {
          return this.toString();
        }
        toURL() {
          try {
            return new URL(this.urlString);
          } catch {
            throw new Error(`Invalid URL format: ${this.urlString}`);
          }
        }
        getFilename() {
          const e = this.toPath(),
            t = e.includes("\\") ? "\\" : "/";
          return e.split(t).pop() || "";
        }
        getDirectory() {
          const e = this.toPath(),
            t = e.includes("\\") ? "\\" : "/",
            r = e.lastIndexOf(t);
          return -1 === r ? e : e.substring(0, r);
        }
        equals(e) {
          return this.urlString === e.urlString;
        }
        toJSON() {
          return this.toString();
        }
      }
      const s = {
        isFileUrl: e => e.startsWith("file://"),
        pathToUrl: e => new n(e).toString(),
        urlToPath: e => new n(e).toPath()
      };
      r.d(t, ["P", 0, s]);
    },
    60896(e, t, r) {
      "use strict";

      r.d(t, {
        $Y: () => a,
        Ib: () => i,
        be: () => o
      });
      var n = r(70890);
      const s = () => ({});
      function o(e, t) {
        return n(e, {
          ...t,
          engines: {
            ...t?.engines,
            js: s,
            javascript: s
          }
        });
      }
      function i(e, t, r) {
        return n.stringify({
          content: e,
          data: {}
        }, t, r);
      }
      function a(e) {
        const t = (e.matter ?? "").trim(),
          r = e.language?.toLowerCase();
        return t.length > 0 && "js" !== r && "javascript" !== r ? `---\n${t}\n---` : i("", e.data ?? {}).trim();
      }
    }