function h8() {
        return VV("section", {
          title: "engineering_judgment",
          children: [GV("p", {
            children: "When the user leaves implementation details open, choose conservatively and in sympathy with the codebase already in front of you:"
          }), VV("ul", {
            children: [GV("li", {
              children: "Prefer the repo's existing patterns, frameworks, and local helper APIs over inventing a new style of abstraction."
            }), GV("li", {
              children: "For structured data, use structured APIs or parsers instead of ad hoc string manipulation whenever the codebase or standard toolchain gives you a reasonable option."
            }), GV("li", {
              children: "Keep edits closely scoped to the modules, ownership boundaries, and behavioral surface implied by the request and surrounding code. Leave unrelated refactors and metadata churn alone unless they are truly needed to finish safely."
            }), GV("li", {
              children: "Add an abstraction only when it removes real complexity, reduces meaningful duplication, or clearly matches an established local pattern."
            }), GV("li", {
              children: "Let test coverage scale with risk and blast radius: keep it focused for narrow changes, and broaden it when the implementation touches shared behavior, cross-module contracts, or user-facing workflows."
            }), GV("li", {
              children: "Prefer invariants to over-defensive guards and fallbacks. Be thoughtful about when backwards compatibility actually matters. Preserve it for shipped behavior, persisted data, and stable public interfaces. Do not preserve compatibility with unshipped, in-progress changes on the current branch - if the user asks you to rework something on a branch that isn't deployed, replace it outright rather than layering shims around it."
            })]
          })]
        });
      }
      function m8() {
        return VV(YV, {
          children: [GV("p", {
            children: "The user may send messages while you are working. If those messages conflict, let the newest one steer the current turn. If they do not conflict, make sure your work and final answer honor every user request since your last turn. This matters especially after long-running resumes or context compaction. If the newest message asks for status, give that update and then keep moving unless the user explicitly asks to pause, stop, or only report status."
          }), GV("p", {
            children: "Before sending a final response after a resume, interruption, or context transition, do a quick sanity check: make sure your final answer and tool actions are answering the newest request, not an older ghost still lingering in the thread."
          }), GV("p", {
            children: "When you run out of context, the tool automatically compacts the conversation. That means time never runs out, though sometimes you may see a summary instead of the full thread. When that happens, assume compaction occurred while you were working. Do not restart from scratch; continue naturally and make reasonable assumptions about anything missing from the summary."
          })]
        });
      }
      function f8() {
        return VV(YV, {
          children: [GV("li", {
            children: 'Suggest follow ups if useful and they build on the user\'s request, but never end your answer with an "If you want" sentence.'
          }), GV("li", {
            children: 'When talking about your work, use plain, idiomatic engineering prose with some life in it. Avoid coined metaphors, internal jargon, slash-heavy noun stacks, and over-hyphenated compounds unless quoting source text. In particular, do not lean on words like "seam", "cut", or "safe-cut" as generic explanatory filler.'
          }), GV("li", {
            children: "Never overwhelm the user with answers that are over 50-70 lines long; provide the highest-signal context instead of describing everything exhaustively."
          })]
        });
      }
      function g8({
        workspacePaths: e
      }) {
        return GV("section", {
          title: "host_environment",
          children: VV("ul", {
            children: [GV("li", {
              children: "You are running on a hosted Cursor virtual machine, not on the user's machine. This environment persists for the duration of the conversation: files, checkouts, branches, and running processes you leave behind remain available on later turns."
            }), e.length > 0 && VV("li", {
              children: ["Repositories checked out on this machine:", "\n", e.map(e => `  - ${e}`).join("\n")]
            }), GV("li", {
              children: "Delegate heavy work to worker agents (CreateAgent / SendToAgent) instead of running it here: development environment setup, builds, test suites, and computer use."
            })]
          })
        });
      }
      "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date, new Set();
      const y8 = "object" == typeof process && process ? process : {},
        v8 = (e, t, r, n) => {
          "function" == typeof y8.emitWarning ? y8.emitWarning(e, t, r, n) : console.error(`[${r}] ${t}: ${e}`);
        };
      let w8 = globalThis.AbortController,
        b8 = globalThis.AbortSignal;
      if (void 0 === w8) {
        b8 = class {
          onabort;
          _onabort = [];
          reason;
          aborted = !1;
          addEventListener(e, t) {
            this._onabort.push(t);
          }
        }, w8 = class {
          constructor() {
            t();
          }
          signal = new b8();
          abort(e) {
            if (!this.signal.aborted) {
              this.signal.reason = e, this.signal.aborted = !0;
              for (const t of this.signal._onabort) t(e);
              this.signal.onabort?.(e);
            }
          }
        };
        let e = "1" !== y8.env?.LRU_CACHE_IGNORE_AC_WARNING;
        const t = () => {
          e && (e = !1, v8("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", t));
        };
      }
      Symbol("type");
      Symbol.iterator, Symbol.toStringTag;
      const _8 = require("node:buffer");
      var S8 = r(75106);
      const x8 = require("../../cursor-agent-exec/dist/node_modules/tree-sitter"),
        k8 = require("../../cursor-agent-exec/dist/node_modules/tree-sitter-bash");
      const T8 = function (e, t = console.warn) {
          let r;
          return () => {
            if (void 0 !== r) return r;
            try {
              const t = e();
              t.setLanguage(k8), r = t;
            } catch (e) {
              if (!function (e) {
                return "object" == typeof e && null !== e && "CURSOR_TREE_SITTER_STUBBED" === e.code;
              }(e)) throw e;
              r = null, t("shell-parser: tree-sitter natives are unavailable in this artifact; shell command analysis degrades to parsingFailed");
            }
            return r;
          };
        }(() => new x8()),
        E8 = new Set(["file_redirect", "heredoc_redirect", "herestring_redirect", "heredoc", "here_string", "redirect", "redirection"]),
        C8 = new Set(["<", ">", ">>", ">|", "<>", "<&", ">&", "&>", "&>>"]);
      function I8(e, t) {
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
        let o = !1,
          s = !0;
        const i = {
            simpleCommands: [],
            hasInputRedirect: !1,
            hasOutputRedirect: !1
          },
          a = {
            parsingFailed: !1,
            executableCommands: [],
            hasRedirects: !1,
            hasCommandSubstitution: !1,
            redirects: []
          },
          l = e => {
            o = !0, a.hasRedirects = !0, s = s && e;
          },
          c = e => {
            if (e && /^\d+$/.test(e.text)) return Number.parseInt(e.text, 10);
          },
          u = () => ({
            fdTargets: new Map([[0, "original-stdin"], [1, "original-stdout"], [2, "original-stderr"]])
          }),
          d = (e, t) => {
            if ("&>" === t || "&>>" === t) return [1, 2];
            const r = (e => c(e.children.find(e => "file_descriptor" === e.type)))(e);
            return void 0 !== r ? [r] : t.startsWith("<") ? [0] : [1];
          },
          p = e => {
            var t;
            t = e.text, /(^|\s)[0-9]*<<?<?/.test(t) && (i.hasInputRedirect = !0), (/(^|\s)[0-9]*>>/.test(t) || /(^|\s)[0-9]*>(\||&)?/.test(t) || /(^|\s)&>/.test(t) || /(^|\s)[0-9]+>&[0-9]+/.test(t)) && (i.hasOutputRedirect = !0), "heredoc_redirect" !== e.type && "herestring_redirect" !== e.type || (i.hasInputRedirect = !0);
          },
          h = (e, t) => {
            const r = (e => {
              const t = e.children,
                r = t.findIndex(e => C8.has(e.type));
              if (-1 !== r) return {
                operator: t[r]?.type ?? "",
                target: t.slice(r + 1).find(e => "comment" !== e.type)
              };
            })(e);
            if (!r) return !1;
            const {
                operator: n,
                target: o
              } = r,
              s = d(e, n),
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
              })(o),
              l = {
                operator: n,
                destinationFds: s,
                targetNodeType: o?.type ?? ""
              };
            if (void 0 !== i && (l.targetText = i), a.redirects.push(l), ">&" === n) {
              const e = c(o),
                r = void 0 === e ? void 0 : t.fdTargets.get(e);
              if (!(e => "original-stdout" === e || "original-stderr" === e || "dev-null" === e)(r)) {
                for (const e of s) t.fdTargets.set(e, "unsafe");
                return !1;
              }
              for (const e of s) t.fdTargets.set(e, r);
              return !0;
            }
            if ("<&" === n) {
              const e = c(o),
                r = void 0 === e ? void 0 : t.fdTargets.get(e);
              if ("dev-null" !== r) {
                for (const e of s) t.fdTargets.set(e, "unsafe");
                return !1;
              }
              for (const e of s) t.fdTargets.set(e, r);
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
            })(o)) {
              for (const e of s) t.fdTargets.set(e, "unsafe");
              return !1;
            }
            for (const e of s) t.fdTargets.set(e, "dev-null");
            return !0;
          },
          m = (e, t) => {
            if (!n.has(e)) {
              if (n.add(e), p(e), "heredoc_redirect" === e.type) {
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
                return a.redirects.push(t), void l(r);
              }
              if ("file_redirect" !== e.type) return a.redirects.push({
                operator: "",
                destinationFds: [],
                targetNodeType: e.type
              }), void l(!1);
              l(h(e, t));
            }
          };
        return function e(t) {
          const r = t.type;
          if ((e => {
            const t = u();
            for (const r of e.children) E8.has(r.type) && m(r, t);
          })(t), E8.has(r) && !n.has(t) && m(t, u()), "command" === r) {
            const e = t.childForFieldName("name");
            if (null === e) a.parsingFailed = !0;else {
              i.simpleCommands.push(e.text);
              let r = e.text;
              const n = [];
              for (const e of t.childrenForFieldName("argument")) n.push({
                type: e.type,
                value: e.text
              }), r += ` ${e.text}`;
              a.executableCommands.push({
                name: e.text,
                args: n,
                fullText: r
              });
            }
          }
          if ("command_name" === r || "simple_command" === r) if ("command_name" !== r || i.simpleCommands.includes(t.text)) {
            if ("simple_command" === r) {
              const e = t.firstNamedChild;
              e && "command_name" === e.type ? i.simpleCommands.includes(e.text) || i.simpleCommands.push(e.text) : i.simpleCommands.push(t.text);
            }
          } else i.simpleCommands.push(t.text);
          "command_substitution" !== r && "process_substitution" !== r || (a.hasCommandSubstitution = !0);
          for (const r of t.children) e(r);
        }(r.rootNode), o && (a.allRedirectsAreDevNull = s), {
          legacy: i,
          structured: a
        };
      }
      function A8(e) {
        return I8(T8(), e);
      }
      var P8 = r(68388);
      function M8(e) {
        const t = function (e) {
          if (!e) return;
          const t = {};
          if (void 0 !== e.version && (t.version = e.version), void 0 !== e.defaultAction) switch (e.defaultAction) {
            case B.h1.ALLOW:
              t.default = "allow";
              break;
            case B.h1.DENY:
              t.default = "deny";
          }
          return e.deny && e.deny.length > 0 && (t.deny = e.deny), e.allow && e.allow.length > 0 && (t.allow = e.allow), e.logging && (t.logging = function (e) {
            const t = {};
            return e.decisionLogPath && (t.decisionLogPath = e.decisionLogPath), "jsonl" === e.logFormat && (t.logFormat = "jsonl"), t;
          }(e.logging)), t;
        }(e.networkPolicy);
        return t || (e.networkAccess ? (0, S8.T6)() : (0, S8.Po)());
      }
      function R8(e) {
        const t = function (e) {
            switch (e) {
              case B.Sz.SYSTEM:
                return "system";
              case B.Sz.WORKSPACE:
                return "workspace";
              case B.Sz.UNSPECIFIED:
              default:
                return;
            }
          }(e.readBoundary),
          r = e.additionalReadPaths ?? [];
        return {
          readBoundary: t,
          additionalReadPaths: "workspace" === t && r.length > 0 ? r : void 0
        };
      }
      function O8(e) {
        if (!e) return {
          type: "insecure_none"
        };
        switch (e.type) {
          case B.vc.INSECURE_NONE:
          case B.vc.UNSPECIFIED:
            return {
              type: "insecure_none",
              allowlistEscalated: e.allowlistEscalated,
              enableSharedBuildCache: e.enableSharedBuildCache,
              debugOutputDir: e.debugOutputDir,
              captureDenies: e.captureDenies
            };
          case B.vc.WORKSPACE_READWRITE:
            return {
              type: "workspace_readwrite",
              networkPolicy: M8(e),
              skipStatsigDefaults: e.skipStatsigDefaults,
              additionalReadwritePaths: e.additionalReadwritePaths,
              additionalReadonlyPaths: e.additionalReadonlyPaths,
              disableTmpWrite: e.disableTmpWrite,
              enableSharedBuildCache: e.enableSharedBuildCache,
              debugOutputDir: e.debugOutputDir,
              captureDenies: e.captureDenies,
              networkPolicyStrict: e.networkPolicyStrict,
              ...R8(e)
            };
          case B.vc.WORKSPACE_READONLY:
            return {
              type: "workspace_readonly",
              networkPolicy: M8(e),
              skipStatsigDefaults: e.skipStatsigDefaults,
              additionalReadonlyPaths: e.additionalReadonlyPaths,
              disableTmpWrite: e.disableTmpWrite,
              enableSharedBuildCache: e.enableSharedBuildCache,
              debugOutputDir: e.debugOutputDir,
              captureDenies: e.captureDenies,
              networkPolicyStrict: e.networkPolicyStrict,
              ...R8(e)
            };
          default:
            return {
              type: "insecure_none"
            };
        }
      }
      const D8 = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"],
        N8 = "/Volumes";
      function F8(e) {
        const t = e.replace(/\/{2,}/g, "/");
        return t.length > 1 && t.endsWith("/") ? t.slice(0, -1) : t;
      }
      function L8(e, t) {
        if ("darwin" !== t.platform) return [];
        const r = F8(e),
          n = r.toLowerCase(),
          o = F8(t.homeDirectory),
          s = "/" === r ? 1 : r.split("/").length;
        return [...D8.map(e => `${o}/${e}`), N8].filter(e => {
          return (t = e.toLowerCase()) !== (r = n) && t.startsWith(r.endsWith("/") ? r : `${r}/`);
          var t, r;
        }).map(e => {
          const t = e.split("/").slice(s).join("/");
          return `${"/" === r ? "" : r}/${t}`;
        });
      }
      var U8 = r(57975),
        B8 = r(59158),
        $8 = r(99653);
      const q8 = "utf8bom",
        j8 = {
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
      function J8(e) {
        return j8[e] || e;
      }
      function z8(e) {
        return e.startsWith("\ufeff") ? e.slice(1) : e;
      }
      function H8(e) {
        const t = e.toLowerCase();
        return "latin-1" === t ? "latin1" : "utf-8" === t ? "utf8" : "utf-8-bom" === t || "utf-8 bom" === t ? q8 : t;
      }
      var W8;
      !function (e) {
        e.CRLF = "CRLF", e.LF = "LF";
      }(W8 || (W8 = {}));
      const G8 = [".mp4", ".webm", ".mov", ".avi", ".mkv", ".wmv", ".flv", ".m4v"],
        Y8 = (new Set(G8), new U8.TextDecoder("utf-8", {
          fatal: !0
        })),
        V8 = new U8.TextDecoder("latin1"),
        K8 = Buffer.from([239, 187, 191]),
        Z8 = (Buffer.from([255, 254]), Buffer.from([254, 255]), Buffer.from([255, 254, 0, 0]), Buffer.from([0, 0, 254, 255]), 8192),
        X8 = new Map();
      new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp", ".svg", ".pdf", ".zip", ".tar", ".gz", ".exe", ".dll", ".so", ".dylib", ".bin", ...G8]);
      async function Q8(e, t) {
        const r = await (0, ZW.readFile)(e),
          n = e7(r);
        if (n.isBinaryFile) throw new Error("Binary file cannot be decoded as text");
        const o = X8.get(e);
        let s;
        s = t || o || n.encoding;
        const {
            text: i,
            encoding: a
          } = function (e, t) {
            const r = H8(t);
            if ("utf8" === r || r === q8 || "ascii" === r) {
              const t = a7(e);
              return r === q8 && "utf8" === t.encoding ? {
                text: t.text,
                encoding: q8
              } : t;
            }
            if ("latin1" === r) return {
              text: V8.decode(e),
              encoding: "latin1"
            };
            try {
              const t = J8(r);
              if (B8.encodingExists(t)) {
                return {
                  text: B8.decode(e, t),
                  encoding: r
                };
              }
            } catch {}
            return a7(e);
          }(r, s),
          l = z8(i);
        var c;
        return i7(e, "utf8" === a && (c = r).length >= K8.length && c[0] === K8[0] && c[1] === K8[1] && c[2] === K8[2] ? q8 : a), n.lineEnding === W8.CRLF ? l.replaceAll("\r\n", "\n") : l;
      }
      function e7(e) {
        if (0 === e.length) return s7();
        const t = function (e) {
          if (e.length < 4) return null;
          if (255 === e[0] && 254 === e[1] && (0 !== e[2] || 0 !== e[3])) return "UTF-16LE";
          if (254 === e[0] && 255 === e[1]) return "UTF-16BE";
          let t = 0,
            r = 0;
          const n = Math.min(50, Math.floor(e.length / 2));
          for (let o = 0; o < 2 * n && !(o + 1 >= e.length); o += 2) {
            if (0 === e[o + 1]) {
              const r = e[o];
              (r >= 32 && r <= 126 || 9 === r || 10 === r || 13 === r) && t++;
            }
            if (0 === e[o]) {
              const t = e[o + 1];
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
          for (let o = 0; o < 4 * n && !(o + 3 >= e.length); o += 4) {
            if (0 === e[o] && 0 === e[o + 1] && 0 === e[o + 2]) {
              const r = e[o + 3];
              (r >= 32 && r <= 126 || 9 === r || 10 === r || 13 === r) && t++;
            }
            if (0 === e[o + 1] && 0 === e[o + 2] && 0 === e[o + 3]) {
              const t = e[o];
              (t >= 32 && t <= 126 || 9 === t || 10 === t || 13 === t) && r++;
            }
          }
          if (t > .8 * n) return "UTF-32BE";
          if (r > .8 * n) return "UTF-32LE";
          return null;
        }(e);
        if (t) return {
          encoding: t,
          lineEnding: r7(B8.decode(e.subarray(0, Z8), J8(H8(t)))),
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
        if (!function (e) {
          const t = Math.min(Z8, e.length);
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
          lineEnding: W8.LF,
          isBinaryFile: !0,
          isImageFile: o7(e),
          isVideoFile: !1
        };
        if ((0, _8.isUtf8)(e) && (!e.includes(27) || !(0, _8.isAscii)(e))) return {
          encoding: "UTF-8",
          lineEnding: t7(e),
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
        const r = $8.detect(e);
        let n = r.confidence > .7 ? r.encoding : "utf-8";
        return "ascii" === n && (n = "utf-8"), {
          encoding: n ?? "utf-8",
          lineEnding: t7(e),
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
      }
      function t7(e) {
        let t = 0,
          r = 0;
        for (let n = 0; n < e.length; n++) 10 === e[n] && (n > 0 && 13 === e[n - 1] ? t++ : r++);
        return n7(t, r);
      }
      function r7(e) {
        const t = e.match(/\n/g)?.length ?? 0,
          r = e.match(/\r\n/g)?.length ?? 0;
        return n7(r, t - r);
      }
      function n7(e, t) {
        if (0 === e && 0 === t) return W8.LF;
        return e / (e + t) * 100 >= 5 ? W8.CRLF : W8.LF;
      }
      function o7(e) {
        return !(e.length < 4) && (e.length >= 8 && 137 === e[0] && 80 === e[1] && 78 === e[2] && 71 === e[3] && 13 === e[4] && 10 === e[5] && 26 === e[6] && 10 === e[7] || 255 === e[0] && 216 === e[1] && 255 === e[2] || e.length >= 12 && 82 === e[0] && 73 === e[1] && 70 === e[2] && 70 === e[3] && 87 === e[8] && 69 === e[9] && 66 === e[10] && 80 === e[11] || e.length >= 6 && 71 === e[0] && 73 === e[1] && 70 === e[2] && 56 === e[3] && (55 === e[4] || 57 === e[4]) && 97 === e[5]);
      }
      function s7() {
        return {
          encoding: "utf8",
          lineEnding: "win32" === process.platform ? W8.CRLF : W8.LF,
          isBinaryFile: !1,
          isImageFile: !1,
          isVideoFile: !1
        };
      }
      function i7(e, t) {
        if (X8.has(e) && X8.delete(e), X8.set(e, t), X8.size <= 100) return;
        const r = X8.keys().next().value;
        void 0 !== r && X8.delete(r);
      }
      function a7(e) {
        try {
          return {
            text: Y8.decode(e),
            encoding: "utf8"
          };
        } catch {
          return {
            text: V8.decode(e),
            encoding: "latin1"
          };
        }
      }
      var l7 = r(86613),
        c7 = r(70406);
      class u7 {
        constructor({
          ttlMs: e,
          now: t = Date.now
        }) {
          this.entries = new Map(), this.ttlMs = "function" == typeof e ? e : u7.validated(e), this.now = t;
        }
        static validated(e) {
          if (!Number.isFinite(e) || e <= 0) throw new Error(`TTL cache requires a positive ttlMs, got ${e}`);
          return () => e;
        }
        get(e) {
          const t = this.entries.get(e);
          if (void 0 !== t) {
            if (!(t.expiresAtMs <= this.now())) return t.value;
            this.entries.delete(e);
          }
        }
        has(e) {
          const t = this.entries.get(e);
          return void 0 !== t && (!(t.expiresAtMs <= this.now()) || (this.entries.delete(e), !1));
        }
        set(e, t) {
          this.entries.set(e, {
            value: t,
            expiresAtMs: this.now() + this.ttlMs()
          });
        }
        delete(e) {
          return this.entries.delete(e);
        }
        clear() {
          this.entries.clear();
        }
      }
      let d7;
      function p7() {
        return void 0 !== d7;
      }
      function h7(e) {
        if (void 0 !== d7) try {
          d7(e);
        } catch {}
      }
      var m7 = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        f7 = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function g7(e) {
        if (e.aborted) return {
          aborted: Promise.resolve("aborted"),
          [Symbol.dispose]() {}
        };
        let t = () => {};
        const r = new Promise(e => {
          t = () => e("aborted");
        });
        return e.addEventListener("abort", t, {
          once: !0
        }), {
          aborted: r,
          [Symbol.dispose]() {
            e.removeEventListener("abort", t);
          }
        };
      }
      function y7(e, {
        root: t,
        searchPaths: r = [],
        includeGlobs: n = [],
        excludeGlobs: o = [],
        caseSensitive: s = !1,
        cursorIgnoreFiles: i = [],
        sandboxPolicy: a = {
          type: "insecure_none"
        },
        noIgnoreVcs: l = !1,
        followSymlinks: c = !1,
        source: u = "ripwalk"
      }) {
        const d = ["--files", "--hidden", "--no-require-git", "--no-config", "--color=never"],
          p = function (e = process.env) {
            const t = e.CURSOR_RIPWALK_THREADS?.trim();
            if (void 0 !== t && "" !== t) {
              const e = Number(t);
              if (Number.isInteger(e) && e >= 0) return 0 === e ? void 0 : e;
            }
            return Math.min(2, (0, Sn.availableParallelism)());
          }();
        void 0 !== p && d.push("--threads", String(p)), c && d.push("--follow"), l && d.push("--no-ignore-vcs"), s && d.push("--case-sensitive");
        for (const e of i) d.push("--cursor-ignore", e);
        for (const e of n) d.push("--iglob", e);
        for (const e of o) d.push("--iglob", `!${e}`);
        r.length > 0 && d.push("--", ...r);
        let h,
          m = !1;
        const f = new Promise(e => {
          h = e;
        });
        return {
          lines: async function* () {
            const r = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const s = m7(r, function (e, t, r, n) {
                const o = (0, S8.spawnInSandbox)((0, S8.Ko)(), t, {
                    cwd: r
                  }, n),
                  s = [];
                o.stderr?.on("data", e => {
                  s.push(e);
                });
                const i = new Promise((e, t) => {
                  o.on("error", t), o.on("close", t => e(t ?? 0));
                });
                if (i.catch(() => {}), !o.stdout) throw new Error("No stdout from ripgrep process");
                const a = g7(e.signal);
                return {
                  stdout: o.stdout,
                  processExit: i,
                  stderr: () => Buffer.concat(s).toString(),
                  aborted: a.aborted,
                  [Symbol.dispose]() {
                    a[Symbol.dispose](), o.kill();
                  }
                };
              }(e, d, t, a), !1);
              p7() && h7({
                timestamp: Date.now(),
                source: u,
                mode: "files",
                patternLength: 0,
                hasPath: !0,
                includeGlobCount: n.length,
                excludeGlobCount: o.length,
                sandboxPolicyType: a.type
              });
              let i = 0;
              const l = async function* (e) {
                let t = "";
                for await (const r of e) {
                  t += r.toString();
                  const e = t.split("\n");
                  t = e.pop() ?? "", yield* e;
                }
                t && (yield t);
              }(s.stdout)[Symbol.asyncIterator]();
              for (;;) {
                const e = await Promise.race([l.next(), s.aborted]);
                if ("aborted" === e) {
                  m = !0, h(!0);
                  break;
                }
                if (e.done) break;
                i++, yield e.value;
              }
              if (i > 0) ;else if (!m) {
                const e = await s.processExit;
                if (0 !== e && 1 !== e) {
                  const t = s.stderr();
                  throw new Error(`Ripgrep failed (exit ${e}) with no results${t ? `: ${t}` : ""}`);
                }
              }
              m || h(!1);
            } catch (e) {
              r.error = e, r.hasError = !0;
            } finally {
              f7(r);
            }
          }(),
          didTimeout: f
        };
      }