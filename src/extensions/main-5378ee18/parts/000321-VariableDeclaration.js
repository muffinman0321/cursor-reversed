var kHe = function (e, t, r) {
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
        THe = function (e) {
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
      function EHe(e) {
        return new X.Dm_({
          tool: {
            case: "readLintsToolCall",
            value: e
          }
        });
      }
      const CHe = ys.Ik({
          paths: JIe(ys.YO(ys.Yj()), {
            field: "paths",
            primitiveItems: !0
          }).optional().describe("Optional. An array of paths to files or directories to read linter errors for. You can use either relative paths in the workspace or absolute paths. If provided, returns diagnostics for the specified files/directories only. If not provided, returns diagnostics for all files in the workspace.")
        }),
        IHe = (e, t) => OY("MOCK_READ_LINTS", {
          name: "dsv3-1018" === (t = t ?? "latest") ? "read_lints" : "ReadLints",
          descriptionGenerator: e => "Read and display linter errors from the current workspace. You can provide paths to specific files or directories, or omit the argument to get diagnostics for all files.\n\n- If a file path is provided, returns diagnostics for that file only\n- If a directory path is provided, returns diagnostics for all files within that directory\n- If no path is provided, returns diagnostics for all files in the workspace\n- This tool can return linter errors that were already present before your edits, so avoid calling it with a very wide scope of files\n- NEVER call this tool on a file unless you've edited it or are about to edit it",
          parameters: CHe,
          execute: zY(CHe, async (e, t, r, n) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const s = kHe(o, (0, ph.VI)(e.withName("mockReadLintsExecute")), !1),
                i = new CM.u7({
                  paths: r.paths
                }),
                a = new CM.pP({
                  args: i,
                  result: void 0
                });
              return await t.executeToolCall(s.ctx, EHe(a), n.toolCallId, async e => new CM.Qi({
                result: {
                  case: "success",
                  value: new CM.Yk({
                    fileDiagnostics: [],
                    totalFiles: 0,
                    totalDiagnostics: 0
                  })
                }
              }), e => EHe(new CM.pP({
                ...a,
                result: e
              })));
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              THe(o);
            }
          }, EHe(new CM.pP())),
          render: async (e, {
            result: t
          }, r) => {
            switch (t.case) {
              case "success":
                return $c("No linter errors found.");
              case "error":
                return $c(`Error: ${t.value.errorMessage}`);
              case void 0:
                return $c("Unknown error");
              default:
                throw new Error(`Unhandled result case: ${t}`);
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return EHe(new CM.pP({
              result: new CM.Qi({
                result: {
                  case: "error",
                  value: new CM.Tm({
                    errorMessage: t
                  })
                }
              })
            }));
          }
        }),
        AHe = 1e5,
        PHe = 2e3;
      function MHe(e) {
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
      function RHe(e) {
        const t = function (e) {
          const t = $qe(e);
          return t.success ? t.notebook : void 0;
        }(e);
        if (!t) return e;
        const r = [];
        return t.cells.forEach((e, t) => {
          const n = [`${`\nCell ${t}:`}\n${`\`\`\`\n${qqe(e)}\`\`\``}`];
          if (e.outputs && e.outputs.length > 0) {
            let r = "";
            for (const t of e.outputs) {
              if (r.length >= PHe) break;
              const e = MHe(t);
              e && (r.length > 0 && !r.endsWith("\n") && (r += "\n"), r += e);
            }
            if (r.length > 0) {
              const e = r.length > PHe;
              r = r.substring(0, PHe);
              let o = `Cell ${t} output:`;
              e && (o = `Cell ${t} output (truncated at 2000 chars):`);
              const s = `\`\`\`\n${r}\`\`\``;
              n.push(`${o}\n${s}`);
            }
          }
          r.push(n.join("\n\n"));
        }), 0 === r.length ? "Notebook is empty (0 cells)" : `${r.join("\n\n")}\n\n`;
      }
      const OHe = function (e) {
        return e.endsWith(".ipynb");
      };
      const DHe = [37, 80, 68, 70],
        NHe = /\.pdf$/i;
      function FHe(e, t) {
        return !!function (e) {
          return !(e.length < DHe.length) && DHe.every((t, r) => e[r] === t);
        }(e) || !(!t || !NHe.test(t));
      }
      const {
          dir: LHe,
          extension: UHe
        } = RBe(require("url").pathToFileURL(__filename).href, "pdf-worker"),
        BHe = Object.fromEntries(Object.entries(process.env).filter(([e, t]) => "NSOLID_STATSD" !== e && void 0 !== t));
      let $He;
      function qHe() {
        return "sea" in process.versions;
      }
      async function jHe(e) {
        const t = {
          bytes: e
        };
        if (qHe()) {
          const {
            default: e
          } = await Promise.all([r.e(652), r.e(565)]).then(r.bind(r, 11565));
          return (await e(t)).text;
        }
        return (await function () {
          if (qHe()) throw new Error("Piscina worker pool is not available in the self-contained worker SEA");
          return void 0 === $He && ($He = new MBe.Piscina({
            minThreads: 1,
            maxThreads: Math.max(1, Math.floor(Sn.availableParallelism() / 4)),
            execArgv: "ts" === UHe ? ["--experimental-strip-types"] : void 0,
            env: BHe
          })), $He;
        }().run(t, {
          filename: xn.join(LHe, `./pdf-worker.${UHe}`)
        })).text;
      }
      var JHe = function (e, t, r) {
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
        zHe = function (e) {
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
      const HHe = (0, dt.h)("tools/read"),
        WHe = new Map(),
        GHe = $m({
          name: "same_step_read_race"
        });
      function YHe(e, t) {
        switch (e.result.case) {
          case "fileNotFound":
            return "file_not_found";
          case "invalidFile":
            return e.result.value.reason.startsWith(Zu) ? "partial_image" : void 0;
          case "error":
            return void 0 !== hZ(t) ? "partial_image" : void 0;
          default:
            return;
        }
      }
      const VHe = new Set(["ApplyPatch", "AwaitShell", "CopyToBox", "EditNotebook", "MultiEdit", "MultiStrReplace", "Shell", "StrReplace", "Write", "edit_notebook", "run_terminal_cmd", "search_replace", "write"]);
      const KHe = /\.(zip|tar|gz|exe|dll|so|dylib|bin|mp4|webm|mov|avi|mkv|wmv|flv|m4v)$/i;
      function ZHe(e) {
        const t = e.split(/[/\\]+/).filter(Boolean);
        return t.length > 0 ? t[t.length - 1] : e;
      }
      function XHe(e) {
        const t = e.replace(/\\/g, "/").replace(/\/+$/, "").replace(/\/SKILL\.md$/i, ""),
          r = t.split("/").filter(Boolean);
        return r.length > 0 ? r[r.length - 1] ?? t : ZHe(t);
      }
      function QHe(e) {
        return e.replace(/\\/g, "/").replace(/\/+$/, "");
      }
      function eWe(e) {
        return `__skill_reminder__:${e}`;
      }
      const tWe = (0, et.v5)("agent.tools.read.errors", {
          description: "Number of errors per read operation",
          labelNames: []
        }),
        rWe = (0, et.Pu)("agent.tools.read.total", {
          description: "Total file read operations",
          labelNames: []
        }),
        nWe = (0, et.Pu)("agent.tools.read.success", {
          description: "Successful file read operations by requested scope",
          labelNames: ["read_scope", "repeat_status", "exceeded_limit", "explicit_desc"]
        }),
        oWe = (0, et.v5)("agent.tools.read.returned_lines", {
          description: "Number of lines returned by successful file reads",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        sWe = (0, et.v5)("agent.tools.read.total_file_lines", {
          description: "Total number of lines in successfully read files",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        iWe = (0, et.v5)("agent.tools.read.file_size_bytes", {
          description: "Size in bytes of successfully read files",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        aWe = (0, et.v5)("agent.tools.read.returned_bytes", {
          description: "Number of bytes returned by successful file reads",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        }),
        lWe = (0, et.v5)("agent.tools.read.coverage_percent", {
          description: "Percentage of file lines returned by successful file reads",
          labelNames: ["read_scope", "repeat_status", "explicit_desc"]
        });
      function cWe(e, t, r, n, o, s) {
        const i = {
          read_scope: r,
          repeat_status: n,
          explicit_desc: s
        };
        nWe.increment(e, 1, {
          ...i,
          exceeded_limit: t.exceededLimit ? "true" : "false"
        }), sWe.histogram(e, t.totalLines, i), iWe.histogram(e, t.fileSize, i);
        const a = function (e) {
          if (e.exceededLimit) return;
          const t = e.readRange;
          return t ? Math.max(0, t.endLine - t.startLine + 1) : void 0;
        }(t);
        void 0 !== a && (oWe.histogram(e, a, i), t.totalLines > 0 && lWe.histogram(e, a / t.totalLines * 100, i));
        const l = function (e, t) {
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
        }(t, o);
        void 0 !== l && aWe.histogram(e, l, i);
      }
      function uWe(e) {
        return new X.Dm_({
          tool: {
            case: "readToolCall",
            value: e
          }
        });
      }
      function dWe(e, t, r, n, o, s) {
        return e.length > AHe ? new tR.uX({
          result: {
            case: "success",
            value: new tR.A2({
              output: {
                case: "content",
                value: ""
              },
              isEmpty: !1,
              exceededLimit: !0,
              totalLines: t,
              fileSize: r,
              path: n,
              readRange: o,
              includeLineNumbers: s
            })
          }
        }) : new tR.uX({
          result: {
            case: "success",
            value: new tR.A2({
              output: {
                case: "content",
                value: e
              },
              isEmpty: 0 === t && "" === e,
              exceededLimit: !1,
              totalLines: t,
              fileSize: r,
              path: n,
              readRange: o,
              includeLineNumbers: s
            })
          }
        });
      }
      function pWe(e) {
        return void 0 === e ? void 0 : Math.min(2147483647, Math.max(-2147483648, e));
      }
      function hWe(e, t, r) {
        if (void 0 === t && void 0 === r) return;
        const n = t ?? 1,
          o = r ?? (n < 0 ? Math.abs(n) : e),
          s = n < 0 ? Math.max(0, e + n) : Math.max(0, n - 1),
          i = Math.min(e, s + o);
        if (s >= e) throw new BY(`Offset ${t} is beyond file length (${e} lines)`);
        return {
          startIndex: s,
          endIndex: i,
          readRange: new tR.E8({
            startLine: s + 1,
            endLine: i
          })
        };
      }
      function mWe(e = {}) {
        const t = e.requireInt ? ys.ai().int() : ys.ai(),
          r = e.includeNegativeOffset ?? !1,
          n = r ? "The line number to start reading from. Positive values are 1-indexed from the start of the file. Negative values count backwards from the end (e.g. -1 is the last line). Only provide if the file is too large to read at once." : "The line number to start reading from. Only provide if the file is too large to read at once.",
          o = r ? "Offset must be >= 1 or <= -1." : "Offset must be >= 1.";
        return qUe(t).optional().refine(e => void 0 === e || 0 === e || e >= 1 || !!(r && e <= -1), o).transform(e => {
          if (void 0 !== e) return 0 === e ? 1 : e;
        }).describe(n);
      }
      function fWe(e = {}) {
        return qUe(e.requireInt ? ys.ai().int() : ys.ai()).optional().refine(e => void 0 === e || e >= 1, "Limit must be >= 1.").describe("The number of lines to read. Only provide if the file is too large to read at once.");
      }
      function gWe(e) {
        const t = e ? "" : " Lines are numbered starting at 1, using the format LINE_NUMBER|LINE_CONTENT.";
        return ys.zM().optional().describe(`Whether to include line numbers in the output.${t} Prefer using this only when needed, e.g. for citing codeblocks to the user. Defaults to false.`);
      }
      function yWe({
        includeEnableLineNumbers: e,
        includeNegativeOffset: t,
        useSparseReadLineNumbers: r
      }) {
        const n = ys.Ik({
          path: ys.Yj().describe("The absolute path of the file to read."),
          offset: mWe({
            requireInt: !0,
            includeNegativeOffset: t
          }),
          limit: fWe({
            requireInt: !0
          })
        });
        return e ? n.extend({
          include_line_numbers: gWe(r)
        }) : n;
      }
      function vWe({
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
              const r = ys.Ik({
                target_file: ys.Yj().describe("The path of the file to read. You can use either a relative path in the workspace or an absolute path. If an absolute path is provided, it will be preserved as is."),
                offset: mWe({
                  requireInt: !0
                }),
                limit: fWe({
                  requireInt: !0
                })
              });
              return e ? r.extend({
                include_line_numbers: gWe(t)
              }) : r;
            }({
              includeEnableLineNumbers: t,
              useSparseReadLineNumbers: n
            });
          case "cursor-0226":
            return yWe({
              includeEnableLineNumbers: t,
              includeNegativeOffset: !0,
              useSparseReadLineNumbers: n
            });
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
            return yWe({
              includeEnableLineNumbers: t,
              includeNegativeOffset: r,
              useSparseReadLineNumbers: n
            });
          case "haiku":
            return function ({
              includeEnableLineNumbers: e,
              useSparseReadLineNumbers: t
            }) {
              const r = ys.Ik({
                path: ys.Yj().describe("The absolute path of the file to read."),
                line_range: ys.YO(ys.ai().int()).min(2).max(2).refine(([e, t]) => e >= 1 && t >= e, "line_range must be [start_line, end_line] with 1 <= start_line <= end_line.").optional().describe("Optional. A two-element array [start_line, end_line] specifying the range of lines to read (1-indexed, inclusive). Example: [100, 150] reads lines 100 through 150.")
              });
              return e ? r.extend({
                include_line_numbers: gWe(t)
              }) : r;
            }({
              includeEnableLineNumbers: t,
              useSparseReadLineNumbers: n
            });
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }