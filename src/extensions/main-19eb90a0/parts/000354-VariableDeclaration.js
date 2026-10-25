var xH = r(43135),
        EH = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        CH = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function TH(e) {
        return new ts.Dm_({
          tool: {
            case: "readLintsToolCall",
            value: e
          }
        });
      }
      const PH = nt.Ik({
          paths: MT(nt.YO(nt.Yj()), {
            field: "paths",
            primitiveItems: !0
          }).optional().describe("Optional. An array of paths to files or directories to read linter errors for. You can use either relative paths in the workspace or absolute paths. If provided, returns diagnostics for the specified files/directories only. If not provided, returns diagnostics for all files in the workspace.")
        }),
        AH = (e, t) => Ar("MOCK_READ_LINTS", {
          name: "dsv3-1018" === (t = t ?? "latest") ? "read_lints" : "ReadLints",
          descriptionGenerator: e => "Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.\n\n- If a file path is provided, returns diagnostics for that file only\n- If a directory path is provided, returns diagnostics for all files within that directory\n- If no path is provided, returns diagnostics for all files in the workspace\n- This tool can return linter errors that were already present before your edits, so avoid calling it with a very wide scope of files\n- NEVER call this tool on a file unless you've edited it or are about to edit it",
          parameters: PH,
          execute: $r(PH, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = EH(s, (0, d.VI)(e.withName("mockReadLintsExecute")), !1),
                i = new xH.u7({
                  paths: r.paths
                }),
                a = new xH.pP({
                  args: i,
                  result: void 0
                });
              return await t.executeToolCall(o.ctx, TH(a), n.toolCallId, async e => new xH.Qi({
                result: {
                  case: "success",
                  value: new xH.Yk({
                    fileDiagnostics: [],
                    totalFiles: 0,
                    totalDiagnostics: 0
                  })
                }
              }), e => TH(new xH.pP({
                ...a,
                result: e
              })));
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              CH(s);
            }
          }, TH(new xH.pP())),
          render: async (e, {
            result: t
          }, r) => {
            switch (t.case) {
              case "success":
                return (0, l.hU)("No linter errors found.");
              case "error":
                return (0, l.hU)(`Error: ${t.value.errorMessage}`);
              case void 0:
                return (0, l.hU)("Unknown error");
              default:
                throw new Error(`Unhandled result case: ${t}`);
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return TH(new xH.pP({
              result: new xH.Qi({
                result: {
                  case: "error",
                  value: new xH.Tm({
                    errorMessage: t
                  })
                }
              })
            }));
          }
        }),
        JH = 1e5,
        RH = 2e3;
      function BH(e) {
        if (e && "object" == typeof e) {
          if ("error" === e.output_type && e.traceback) {
            const t = String.fromCharCode(27),
              r = new RegExp(`${t}\\[[0-9;]*m`, "g");
            return e.traceback.map(e => e.replace(r, "")).join("\n");
          }
          if (("execute_result" === e.output_type || "display_data" === e.output_type) && e.data && "object" == typeof e.data) return function (e) {
            if (e["text/plain"]) {
              const t = e["text/plain"];
              if ("string" == typeof t) return t;
              if (Array.isArray(t)) return t.filter(e => "string" == typeof e).join("");
            }
            if (e["text/markdown"]) {
              const t = e["text/markdown"];
              if ("string" == typeof t) return t;
              if (Array.isArray(t)) return t.filter(e => "string" == typeof e).join("");
            }
          }(e.data);
          if (e.text) {
            if ("string" == typeof e.text) return e.text;
            if (Array.isArray(e.text)) {
              const t = e.text.filter(e => "string" == typeof e);
              if (t.length > 0) return t.join("");
            }
          }
        }
      }
      function MH(e) {
        const t = function (e) {
          const t = PL(e);
          return t.success ? t.notebook : void 0;
        }(e);
        if (!t) return e;
        const r = [];
        return t.cells.forEach((e, t) => {
          const n = [`${`\nCell ${t}:`}\n${`\`\`\`\n${AL(e)}\`\`\``}`];
          if (e.outputs && e.outputs.length > 0) {
            let r = "";
            for (const t of e.outputs) {
              if (r.length >= RH) break;
              const e = BH(t);
              e && (r.length > 0 && !r.endsWith("\n") && (r += "\n"), r += e);
            }
            if (r.length > 0) {
              const e = r.length > RH;
              r = r.substring(0, RH);
              let s = `Cell ${t} output:`;
              e && (s = `Cell ${t} output (truncated at 2000 chars):`);
              const o = `\`\`\`\n${r}\`\`\``;
              n.push(`${s}\n${o}`);
            }
          }
          r.push(n.join("\n\n"));
        }), 0 === r.length ? "Notebook is empty (0 cells)" : `${r.join("\n\n")}\n\n`;
      }
      const qH = function (e) {
        return e.endsWith(".ipynb");
      };
      var OH = r(42506);
      const DH = [37, 80, 68, 70],
        NH = /\.pdf$/i;
      function UH(e, t) {
        return !!function (e) {
          return !(e.length < DH.length) && DH.every((t, r) => e[r] === t);
        }(e) || !(!t || !NH.test(t));
      }
      const {
          dir: FH,
          extension: $H
        } = gF(require("url").pathToFileURL(__filename).href, "pdf-worker"),
        LH = Object.fromEntries(Object.entries(process.env).filter(([e, t]) => "NSOLID_STATSD" !== e && void 0 !== t));
      let jH;
      function GH() {
        return "sea" in process.versions;
      }
      async function zH() {
        const e = jH;
        jH = void 0, await e?.destroy();
      }
      async function HH(e) {
        const t = {
          bytes: e
        };
        if (GH()) {
          const {
            default: e
          } = await Promise.all([r.e(652), r.e(565)]).then(r.bind(r, 11565));
          return (await e(t)).text;
        }
        return (await function () {
          if (GH()) throw new Error("Piscina worker pool is not available in the self-contained worker SEA");
          return void 0 === jH && (jH = new fF.Piscina({
            minThreads: 1,
            maxThreads: Math.max(1, Math.floor(z.availableParallelism() / 4)),
            execArgv: "ts" === $H ? ["--experimental-strip-types"] : void 0,
            env: LH
          })), jH;
        }().run(t, {
          filename: Ss.join(FH, `./pdf-worker.${$H}`)
        })).text;
      }
      var WH = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        KH = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const VH = (0, u.h)("tools/read"),
        YH = new Map(),
        ZH = U({
          name: "same_step_read_race"
        });
      const QH = new Set(["ApplyPatch", "AwaitShell", "CopyToBox", "EditNotebook", "MultiEdit", "MultiStrReplace", "Shell", "StrReplace", "Write", "edit_notebook", "run_terminal_cmd", "search_replace", "write"]);
      const XH = /\.(zip|tar|gz|exe|dll|so|dylib|bin|mp4|webm|mov|avi|mkv|wmv|flv|m4v)$/i;
      function eW(e) {
        const t = e.split(/[/\\]+/).filter(Boolean);
        return t.length > 0 ? t[t.length - 1] : e;
      }
      function tW(e) {
        const t = e.replace(/\\/g, "/").replace(/\/+$/, "").replace(/\/SKILL\.md$/i, ""),
          r = t.split("/").filter(Boolean);
        return r.length > 0 ? r[r.length - 1] ?? t : eW(t);
      }
      function rW(e) {
        return e.replace(/\\/g, "/").replace(/\/+$/, "");
      }
      function nW(e) {
        return `__skill_reminder__:${e}`;
      }
      const sW = (0, p.v5)("agent.tools.read.errors", {
          description: "Number of errors per read operation",
          labelNames: []
        }),
        oW = (0, p.Pu)("agent.tools.read.total", {
          description: "Total file read operations",
          labelNames: []
        }),
        iW = (0, p.Pu)("agent.tools.read.success", {
          description: "Successful file read operations by requested scope",
          labelNames: ["read_scope", "repeat_status", "exceeded_limit", "explicit_desc"]
        }),
        aW = (0, p.v5)("agent.tools.read.returned_lines", {
          description: "Number of lines returned by successful file reads",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        cW = (0, p.v5)("agent.tools.read.total_file_lines", {
          description: "Total number of lines in successfully read files",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        lW = (0, p.v5)("agent.tools.read.file_size_bytes", {
          description: "Size in bytes of successfully read files",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        uW = (0, p.v5)("agent.tools.read.returned_bytes", {
          description: "Number of bytes returned by successful file reads",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        dW = (0, p.v5)("agent.tools.read.coverage_percent", {
          description: "Percentage of file lines returned by successful file reads",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        });
      function pW(e, t, r, n, s, o) {
        const i = {
          read_scope: r,
          repeat_status: n,
          explicit_desc: o
        };
        iW.increment(e, 1, {
          ...i,
          exceeded_limit: t.exceededLimit ? "true" : "false"
        }), cW.histogram(e, t.totalLines, i), lW.histogram(e, t.fileSize, i);
        const a = function (e) {
          if (e.exceededLimit) return;
          const t = e.readRange;
          return t ? Math.max(0, t.endLine - t.startLine + 1) : void 0;
        }(t);
        void 0 !== a && (aW.histogram(e, a, i), t.totalLines > 0 && dW.histogram(e, a / t.totalLines * 100, i));
        const c = function (e, t) {
          const r = e.output;
          if (r && !e.exceededLimit) switch (r.case) {
            case "content":
              return Buffer.byteLength(r.value, "utf8");
            case "data":
              return r.value.byteLength;
            case "contentBlobId":
            case "dataBlobId":
              return t;
            case void 0:
              return;
          }
        }(t, s);
        void 0 !== c && uW.histogram(e, c, i);
      }
      function mW(e) {
        return new ts.Dm_({
          tool: {
            case: "readToolCall",
            value: e
          }
        });
      }
      function hW(e, t, r, n, s, o) {
        return e.length > JH ? new OH.uX({
          result: {
            case: "success",
            value: new OH.A2({
              output: {
                case: "content",
                value: ""
              },
              isEmpty: !1,
              exceededLimit: !0,
              totalLines: t,
              fileSize: r,
              path: n,
              readRange: s,
              includeLineNumbers: o
            })
          }
        }) : new OH.uX({
          result: {
            case: "success",
            value: new OH.A2({
              output: {
                case: "content",
                value: e
              },
              isEmpty: 0 === t && "" === e,
              exceededLimit: !1,
              totalLines: t,
              fileSize: r,
              path: n,
              readRange: s,
              includeLineNumbers: o
            })
          }
        });
      }
      function fW(e) {
        return void 0 === e ? void 0 : Math.min(2147483647, Math.max(-2147483648, e));
      }
      function gW(e, t, r) {
        if (void 0 === t && void 0 === r) return;
        const n = t ?? 1,
          s = r ?? (n < 0 ? Math.abs(n) : e),
          o = n < 0 ? Math.max(0, e + n) : Math.max(0, n - 1),
          i = Math.min(e, o + s);
        if (o >= e) throw new Or(`Offset ${t} is beyond file length (${e} lines)`);
        return {
          startIndex: o,
          endIndex: i,
          readRange: new OH.E8({
            startLine: o + 1,
            endLine: i
          })
        };
      }
      function yW(e = {}) {
        const t = e.requireInt ? nt.ai().int() : nt.ai(),
          r = e.includeNegativeOffset ?? !1,
          n = r ? "The line number to start reading from. Positive values are 1-indexed from the start of the file. Negative values count backwards from the end (e.g. -1 is the last line). Only provide if the file is too large to read at once." : "The line number to start reading from. Only provide if the file is too large to read at once.",
          s = r ? "Offset must be >= 1 or <= -1." : "Offset must be >= 1.";
        return SU(t).optional().refine(e => void 0 === e || 0 === e || e >= 1 || !!(r && e <= -1), s).transform(e => {
          if (void 0 !== e) return 0 === e ? 1 : e;
        }).describe(n);
      }
      function wW(e = {}) {
        return SU(e.requireInt ? nt.ai().int() : nt.ai()).optional().refine(e => void 0 === e || e >= 1, "Limit must be >= 1.").describe("The number of lines to read. Only provide if the file is too large to read at once.");
      }
      function vW(e) {
        const t = e ? "" : " Lines are numbered starting at 1, using the format LINE_NUMBER|LINE_CONTENT.";
        return nt.zM().optional().describe(`Whether to include line numbers in the output.${t} Prefer using this only when needed, e.g. for citing codeblocks to the user. Defaults to false.`);
      }
      function _W({
        includeEnableLineNumbers: e,
        includeNegativeOffset: t,
        useSparseReadLineNumbers: r
      }) {
        const n = nt.Ik({
          path: nt.Yj().describe("The absolute path of the file to read."),
          offset: yW({
            requireInt: !0,
            includeNegativeOffset: t
          }),
          limit: wW({
            requireInt: !0
          })
        });
        return e ? n.extend({
          include_line_numbers: vW(r)
        }) : n;
      }
      function bW({
        version: e,
        includeEnableLineNumbers: t,
        includeNegativeOffset: r,
        useSparseReadLineNumbers: n
      }) {
        switch (e) {
          case "dsv3-1018":
            return function ({
              includeEnableLineNumbers: e,
              useSparseReadLineNumbers: t
            }) {
              const r = nt.Ik({
                target_file: nt.Yj().describe("The path of the file to read. You can use either a relative path in the workspace or an absolute path. If an absolute path is provided, it will be preserved as is."),
                offset: yW({
                  requireInt: !0
                }),
                limit: wW({
                  requireInt: !0
                })
              });
              return e ? r.extend({
                include_line_numbers: vW(t)
              }) : r;
            }({
              includeEnableLineNumbers: t,
              useSparseReadLineNumbers: n
            });
          case "cursor-0226":
            return _W({
              includeEnableLineNumbers: t,
              includeNegativeOffset: !0,
              useSparseReadLineNumbers: n
            });
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
            return _W({
              includeEnableLineNumbers: t,
              includeNegativeOffset: r,
              useSparseReadLineNumbers: n
            });
          case "haiku":
            return function ({
              includeEnableLineNumbers: e,
              useSparseReadLineNumbers: t
            }) {
              const r = nt.Ik({
                path: nt.Yj().describe("The absolute path of the file to read."),
                line_range: nt.YO(nt.ai().int()).min(2).max(2).refine(([e, t]) => e >= 1 && t >= e, "line_range must be [start_line, end_line] with 1 <= start_line <= end_line.").optional().describe("Optional. A two-element array [start_line, end_line] specifying the range of lines to read (1-indexed, inclusive). Example: [100, 150] reads lines 100 through 150.")
              });
              return e ? r.extend({
                include_line_numbers: vW(t)
              }) : r;
            }({
              includeEnableLineNumbers: t,
              useSparseReadLineNumbers: n
            });
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }