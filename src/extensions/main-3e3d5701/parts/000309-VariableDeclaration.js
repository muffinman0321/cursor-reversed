const ixe = ys.Ik({
          pattern: ys.Yj().describe("The regular expression pattern to search for in file contents"),
          path: ys.Yj().optional().describe("File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace root."),
          glob: ys.Yj().optional().describe('Glob pattern to filter files (e.g. "*.js", "*.{ts,tsx}") - maps to rg --glob'),
          output_mode: ys.k5(["content", "files_with_matches", "count"]).describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".').default("content").optional(),
          "-B": qye().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
          "-A": qye().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
          "-C": qye().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
          "-i": ys.vk(sxe, ys.zM().optional().describe("Case insensitive search (rg -i) Defaults to false").default(!1)),
          type: ys.Yj().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."),
          head_limit: qye(ys.ai().min(0)).optional().describe('Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'),
          offset: qye(ys.ai().min(0)).optional().describe('Skip first N entries. For "content" mode: skips first N matches. For "files_with_matches" and "count" modes: skips first N files. Use with head_limit for pagination.'),
          multiline: ys.vk(sxe, ys.zM().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.").default(!1))
        }),
        axe = ys.Ik({
          pattern: ys.Yj().describe("The regular expression pattern to search for in file contents (rg --regexp)"),
          path: ys.Yj().optional().describe("File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace roots."),
          glob: ys.Yj().optional().describe('Glob pattern (rg --glob GLOB -- PATH) to filter files (e.g. "*.js", "*.{ts,tsx}").'),
          output_mode: ys.k5(["content", "files_with_matches", "count"]).describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".').default("content").optional(),
          "-B": qye().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
          "-A": qye().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
          "-C": qye().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
          "-i": ys.vk(sxe, ys.zM().optional().describe("Case insensitive search (rg -i) Defaults to false").default(!1)),
          type: ys.Yj().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."),
          head_limit: qye(ys.ai().min(0)).optional().describe('Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'),
          offset: qye(ys.ai().min(0)).optional().describe('Skip first N entries. For "content" mode: skips first N matches. For "files_with_matches" and "count" modes: skips first N files. Use with head_limit for pagination.'),
          multiline: ys.vk(sxe, ys.zM().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.").default(!1))
        }),
        cxe = (e, t, r) => {
          const n = e.get(DG.u8v);
          t = t ?? "latest";
          const s = !0 === r?.enableBroadGlobGuard,
            o = new Fke(),
            i = r?.semanticSearchReminderMinPatterns ?? 5;
          let a = !1;
          const c = function (e) {
              switch (e) {
                case "dsv3-1018":
                  return "grep";
                case "cursor-0226":
                case "dsv3-1205":
                case "latest":
                case "haiku":
                  return "Grep";
                case "gpt5-codex":
                case "codex-cloud":
                  return "rg";
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(t),
            l = function (e) {
              switch (e) {
                case "cursor-0226":
                  return 'A search tool built on ripgrep. Results are capped to several thousand output lines for responsiveness; when truncation occurs, the results report "at least" counts, but are otherwise accurate.';
                case "gpt5-codex":
                case "codex-cloud":
                  return 'Search the workspace with ripgrep.\n\n- Use this tool instead of shell rg; respects .gitignore and .cursorignore\n- Default scope is the workspace root; set path (absolute path) to narrow it\n- Supply a regex pattern; escape metacharacters, e.g. "functionCall\\(", "\\{", "\\}"\n- Prefer type over broad glob; wildcard globs like * bypass ignore rules and slow searches\n- Enable multiline only when a match spans lines—it can degrade performance\n- Context flags (-A, -B, -C) only affect content output\n- If results show "at least …", the output was truncated; tighten the query or raise head_limit';
                case "dsv3-1018":
                  return 'A powerful search tool built on ripgrep\n\nUsage:\n- Prefer grep for exact symbol/string searches. Whenever possible, use this instead of terminal grep/rg. This tool is faster and respects .gitignore/.cursorignore.\n- Supports full regex syntax, e.g. "log.*Error", "function\\s+\\w+". Ensure you escape special chars to get exact matches, e.g. "functionCall\\("\n- Avoid overly broad glob patterns (e.g., \'--glob *\') as they bypass .gitignore rules and may be slow\n- Only use \'type\' (or \'glob\' for file types) when certain of the file type needed. Note: import paths may not match source file types (.js vs .ts)\n- Output modes: "content" shows matching lines (default), "files_with_matches" shows only file paths, "count" shows match counts per file\n- Pattern syntax: Uses ripgrep (not grep) - literal braces need escaping (e.g. use interface\\{\\} to find interface{} in Go code)\n- Multiline matching: By default patterns match within single lines only. For cross-line patterns like struct \\{[\\s\\S]*?field, use multiline: true\n- Results are capped for responsiveness; truncated results show "at least" counts.\n- Content output follows ripgrep format: \'-\' for context lines, \':\' for match lines, and all lines grouped by file.\n- Unsaved or out of workspace active editors are also searched and show "(unsaved)" or "(out of workspace)". Use absolute paths to read/edit these files.';
                case "dsv3-1205":
                case "latest":
                case "haiku":
                  return 'A powerful search tool built on ripgrep\nUsage:\n- Prefer using Grep for search tasks when you know the exact symbols or strings to search for. Whenever possible, use this tool instead of invoking grep or rg as a terminal command. The Grep tool has been optimized for speed and file restrictions inside Cursor.\n- Supports full regex syntax (e.g., "log.*Error", "function\\s+\\w+")\n- Filter files with glob parameter (e.g., ".js", "**/.tsx") or type parameter (e.g., "js", "py", "rust")\n- Output modes: "content" shows matching lines (default), "files_with_matches" shows only file paths, "count" shows match counts\n- Pattern syntax: Uses ripgrep (not grep) - literal braces need escaping (use interface\\{\\} to find interface{} in Go code)\n- Multiline matching: By default patterns match within single lines only. For cross-line patterns like struct \\{[\\s\\S]*?field, use multiline: true\n- Results are capped to several thousand output lines for responsiveness; when truncation occurs, the results report "at least" counts, but are otherwise accurate.\n- Content output formatting closely follows ripgrep output format: \'-\' for context lines, \':\' for match lines, and all context/match lines below each file group.';
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(t),
            u = "dsv3-1018" === t ? axe : ixe;
          return Vz("GREP", {
            name: c,
            descriptionGenerator: e => l,
            parameters: u,
            execute: iW(u, async (e, t, r, i) => {
              const a = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const u = Qke(a, (0, Ju.VI)(e.withName("grepExecute")), !1);
                if ("" === r.pattern) throw txe('pattern is empty. Pass "." to match every line.');
                for (const e of ["-A", "-B", "-C"]) {
                  const t = r[e];
                  if (void 0 !== t && t < 0) throw txe(`${e} is ${t}. Pass 0 or more context lines.`);
                }
                if (s && void 0 !== (l = r.glob) && exe.has(l.trim())) throw function (e) {
                  return txe(`Glob pattern "${e}" matches every file and is not allowed. Use a more specific glob or no glob.`);
                }(r.glob.trim());
                const d = r.path;
                if (SQ(u.ctx, d, "grep"), void 0 !== d && (0, NH.XG)(d)) {
                  const e = bd(u.ctx),
                    t = void 0 !== e ? function (e) {
                      let t = encodeURIComponent(e);
                      return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
                    }(e) : void 0,
                    n = (c = function (e) {
                      const t = e.split(/[/\\]+/).filter(Boolean);
                      return t.length > 0 ? t[t.length - 1] : e;
                    }(d)).endsWith(".txt") ? c.slice(0, -4) : c.endsWith(".json") ? c.slice(0, -5) : c,
                    s = void 0 !== e ? n === e || n === t : void 0;
                  Zke.info(u.ctx, "Model accessed agent transcript path", {
                    tool: "grep",
                    toolCallId: i.toolCallId,
                    targetPath: d,
                    pattern: r.pattern,
                    wasOwnTranscript: s
                  });
                }
                const p = oxe(r.offset, Math.floor) ?? 0,
                  m = oxe(r.head_limit, Math.ceil) || void 0,
                  h = new jk.Qj({
                    pattern: r.pattern,
                    path: r.path,
                    glob: r.glob,
                    type: r.type,
                    outputMode: r.output_mode,
                    multiline: r.multiline,
                    caseInsensitive: r["-i"],
                    contextBefore: oxe(r["-B"], Math.ceil),
                    contextAfter: oxe(r["-A"], Math.ceil),
                    context: oxe(r["-C"], Math.ceil),
                    toolCallId: i.toolCallId
                  }),
                  f = new jk.Qj({
                    ...h,
                    headLimit: m,
                    offset: p
                  }),
                  g = new ux.j({
                    args: f,
                    result: void 0
                  }),
                  y = o.get(h);
                let w;
                const v = await t.executeToolCall(u.ctx, rxe(g), i.toolCallId, async e => {
                  if (void 0 !== y) return y;
                  const t = qz(i.toolCallId),
                    r = await n.execute(e, h, {
                      execId: t,
                      hookContextCollector: i.hookContextCollector
                    });
                  switch (r.result.case) {
                    case "success":
                      return r;
                    case "error":
                      throw wke(r.result.value.error, {
                        pattern: h.pattern
                      });
                    default:
                      throw new Error(`Unexpected result case: ${r.result.case}`);
                  }
                }, e => (w = Wke(e, p, m), rxe(new ux.j({
                  ...g,
                  result: w
                }))), i.hookContextCollector);
                return void 0 === y && o.set(h, v), bQ(d) && void 0 !== w && kQ(u.ctx, Buffer.byteLength(zke(w), "utf8"), "grep"), w;
              } catch (e) {
                a.error = e, a.hasError = !0;
              } finally {
                Xke(a);
              }
              var c, l;
            }, rxe(new ux.j())),
            render: async (e, t, n) => {
              const s = sc(zke(t));
              if (!0 === r?.boostSemanticSearch && !a && "success" === t.result.case) {
                const r = t.result.value.pattern.split("|").length;
                if (r >= i) {
                  const t = n.allTools.SEMANTIC_SEARCH,
                    o = n.allTools.GREP;
                  if (t && o) return a = !0, Zke.info(e, "Showing semantic search reminder for Grep result", {
                    pipeAlternatives: r,
                    semanticSearchReminderMinPatterns: i
                  }), oc(s, `For how/where/what questions or searches that involve multiple possible terms, prefer \`${t.name}\` or use in parallel with \`${o.name}\`. It searches by meaning, so it can find relevant code that exact-text search misses. This can be faster than using many \`${o.name}\` calls.`);
                }
              }
              return s;
            },
            serializeError: e => {
              const t = Gz(e instanceof Error ? e.message : String(e), 15e3, !0).output;
              return rxe(new ux.j({
                result: new jk.Ud({
                  result: {
                    case: "error",
                    value: new jk.ts({
                      error: t
                    })
                  }
                })
              }));
            }
          });
        };
      var lxe = function (e, t, r) {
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
        uxe = function (e) {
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
      function dxe(e) {
        return new L.Dm_({
          tool: {
            case: "lsToolCall",
            value: e
          }
        });
      }
      class pxe extends Xz {
        constructor(e) {
          const t = "The operation timed out";
          super(Ez.TIMEOUT, {
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: t,
            error: t
          }), this.directoryTreeRoot = e;
        }
      }
      pxe.telemetryName = "LsToolCallTimeoutError";
      const mxe = ys.Ik({
          target_directory: ys.Yj().describe("Path to directory to list contents of."),
          ignore_globs: ys.YO(ys.Yj()).optional().describe('Optional array of glob patterns to ignore.\nAll patterns match anywhere in the target directory. Patterns not starting with "**/" are automatically prepended with "**/".\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - ignore all .js files\n\t- "**/node_modules/**" - ignore all node_modules directories\n\t- "**/test/**/test_*.ts" - ignore all test_*.ts files in any test directory')
        }),
        hxe = (e, t) => {
          const r = e.get(DG.bL4);
          const n = function (e) {
              switch (e) {
                case "dsv3-1018":
                  return "list_dir";
                case "cursor-0226":
                case "dsv3-1205":
                case "latest":
                case "gpt5-codex":
                case "codex-cloud":
                case "haiku":
                  return "LS";
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(t = t ?? "latest"),
            s = function (e) {
              switch (e) {
                case "dsv3-1018":
                  return "Lists files and directories in a given path.\nThe 'target_directory' parameter can be relative to the workspace root or absolute.\nYou can optionally provide an array of glob patterns to ignore with the \"ignore_globs\" parameter.\n\nOther details:\n- The result does not display dot-files and dot-directories.";
                case "cursor-0226":
                case "dsv3-1205":
                case "latest":
                case "gpt5-codex":
                case "codex-cloud":
                case "haiku":
                  return "Lists files and directories in a given path.\nThe 'target_directory' parameter must be an absolute path.\nYou can optionally provide an array of glob patterns to ignore with the \"ignore_globs\" parameter.\n\nOther details:\n- The result does not display dot-files and dot-directories.";
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(t);
          return Vz("LS", {
            name: n,
            descriptionGenerator: e => s,
            parameters: mxe,
            execute: iW(mxe, async (e, t, n, s) => {
              const o = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = lxe(o, (0, Ju.VI)(e.withName("lsExecute")), !1),
                  a = new gx.xe({
                    path: ibe(n.target_directory),
                    ignore: n.ignore_globs,
                    toolCallId: s.toolCallId
                  }),
                  c = new qx.q({
                    args: a,
                    result: void 0
                  }),
                  l = await t.executeToolCall(i.ctx, dxe(c), s.toolCallId, async e => {
                    const t = qz(s.toolCallId),
                      n = await r.execute(e, a, {
                        execId: t,
                        hookContextCollector: s.hookContextCollector
                      });
                    switch (n.result.case) {
                      case "success":
                        return n;
                      case "timeout":
                        throw new pxe(n.result.value.directoryTreeRoot);
                      case "error":
                        throw function (e) {
                          const t = e.toLowerCase();
                          return t.includes("timed out") ? new Xz(Ez.TIMEOUT, {
                            clientVisibleErrorMessage: e,
                            modelVisibleErrorMessage: e,
                            error: e
                          }) : t.includes("does not exist") || t.includes("filtered out") || t.includes("(os error 3)") || t.includes("is not a directory") ? new tW(e) : new Error(e);
                        }(n.result.value.error);
                      case "rejected":
                        throw new eW(n.result.value.reason);
                      default:
                        throw new Error(`Unexpected result case: ${n.result.case}`);
                    }
                  }, e => dxe(new qx.q({
                    ...c,
                    result: e
                  })), s.hookContextCollector);
                return l;
              } catch (e) {
                o.error = e, o.hasError = !0;
              } finally {
                uxe(o);
              }
            }, dxe(new qx.q())),
            render: async (e, t, r) => {
              let n;
              if (void 0 === t.result.case) n = "Tool call unexpectedly didn't return result. Try using terminal command to list the directory instead.";else switch (t.result.case) {
                case "success":
                case "timeout":
                  if (!t.result.value.directoryTreeRoot) {
                    n = "Tool call unexpectedly didn't return result. Try using terminal command to list the directory instead.";
                    break;
                  }
                  n = function (e) {
                    if (e.childrenWereProcessed && 0 === e.childrenDirs.length && 0 === e.childrenFiles.length) {
                      const t = e.absPath.endsWith("/") ? "" : "/";
                      return `${e.absPath}${t}\n... no children found ...`;
                    }
                    const t = 1e4,
                      r = EK(e, t);
                    let n = r.result;
                    const s = [];
                    if (r.atLeastOneExtensionCountRendered && s.push("File extension counts do not include files ignored by .gitignore."), !e.childrenWereProcessed || n.length > t) {
                      if (n.length > t) {
                        n = n.slice(0, t);
                        const e = n.lastIndexOf("\n");
                        e > 0 && (n = n.slice(0, e + 1));
                      }
                      n += "    ...\n", s.push("target_directory is too large (either too many children or their names are too long). Immediate children were truncated. Try doing more specific search or use terminal tool.");
                    }
                    return 1 === s.length ? n += `\nNote: ${s[0]}` : s.length > 1 && (n += `\nNote:\n - ${s.join("\n - ")}`), n;
                  }(t.result.value.directoryTreeRoot), "timeout" === t.result.case && (n += "\n\nNote: The operation timed out after 5 seconds. The result is incomplete.");
                  break;
                case "error":
                  n = `Error listing directory: ${t.result.value.error}`;
                  break;
                case "rejected":
                  n = `Rejected: ${t.result.value.reason}`;
                  break;
                default:
                  t.result;
                  throw new Error("Unexpected result case");
              }
              return sc(n);
            },
            serializeError: e => {
              if (e instanceof pxe) return dxe(new qx.q({
                result: new gx.fv({
                  result: {
                    case: "timeout",
                    value: new gx.ze({
                      directoryTreeRoot: e.directoryTreeRoot
                    })
                  }
                })
              }));
              const t = e instanceof Error ? e.message : String(e);
              let r = new gx.fv({
                result: {
                  case: "error",
                  value: new gx.uj({
                    error: t
                  })
                }
              });
              return e instanceof eW && (r = new gx.fv({
                result: {
                  case: "rejected",
                  value: new gx.k2({
                    reason: e.message
                  })
                }
              })), dxe(new qx.q({
                result: r
              }));
            }
          });
        };
      var fxe = r(87158);
      function gxe(e) {
        return new L.Dm_({
          tool: {
            case: "shellToolCall",
            value: e
          }
        });
      }
      function yxe(e, t, r, n) {
        const s = Date.now();
        var o;
        gpe(o = t.toolCallId), fpe.set(o, "");
        return {
          startTime: s,
          handleShellEvent: async (r, s) => {
            switch (s.type) {
              case "stdout":
                if (s.data) {
                  if (ype(t.toolCallId, s.data), !0 === n?.suppressOutputDeltas) break;
                  await e.emitToolCallDelta(r, t.toolCallId, new L.V1v({
                    delta: {
                      case: "shellToolCallDelta",
                      value: new TD.Nl({
                        delta: {
                          case: "stdout",
                          value: new TD.Ag({
                            content: s.data
                          })
                        }
                      })
                    }
                  }));
                }
                break;
              case "stderr":
                if (s.data) {
                  if (ype(t.toolCallId, s.data), !0 === n?.suppressOutputDeltas) break;
                  await e.emitToolCallDelta(r, t.toolCallId, new L.V1v({
                    delta: {
                      case: "shellToolCallDelta",
                      value: new TD.Nl({
                        delta: {
                          case: "stderr",
                          value: new TD.zw({
                            content: s.data
                          })
                        }
                      })
                    }
                  }));
                }
            }
          }
        };
      }
      var wxe = function (e, t, r) {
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
        vxe = function (e) {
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
      const _xe = ys.Ik({
        command: ys.Yj().describe("The bash command to execute")
      });
      function bxe(e) {
        switch (e.case) {
          case "success":
            return e.value.exitCode;
          case "failure":
            return e.value.aborted ? -1 : e.value.exitCode;
          case "spawnError":
          case "timeout":
          case "rejected":
          case "permissionDenied":
          case void 0:
            return -1;
          default:
            throw new Error(`Unhandled result case: ${e}`);
        }
      }
      function Sxe(e) {
        const t = function (e) {
            switch (e.case) {
              case "success":
              case "failure":
                {
                  const {
                    outputHead: t,
                    outputTail: r,
                    elidedChars: n
                  } = e.value;
                  return void 0 !== t && void 0 !== r && void 0 !== n ? {
                    outputHead: t,
                    outputTail: r,
                    elidedChars: n
                  } : void 0;
                }
              case "spawnError":
              case "timeout":
              case "rejected":
              case "permissionDenied":
              case void 0:
                return;
              default:
                throw new Error(`Unhandled result case: ${e}`);
            }
          }(e.result),
          r = function (e) {
            switch (e.case) {
              case "success":
              case "failure":
                return e.value.interleavedOutput ?? `${e.value.stdout}${e.value.stderr}`;
              case "spawnError":
              case "timeout":
              case "rejected":
              case "permissionDenied":
              case void 0:
                return "";
              default:
                throw new Error(`Unhandled result case: ${e}`);
            }
          }(e.result),
          n = void 0 !== t ? {
            returncode: bxe(e.result),
            output_head: t.outputHead,
            output_tail: t.outputTail,
            elided_chars: t.elidedChars,
            warning: "Output too long."
          } : r.length <= 1e4 ? {
            returncode: bxe(e.result),
            output: r
          } : {
            returncode: bxe(e.result),
            output_head: r.slice(0, 5e3),
            output_tail: r.slice(-5e3),
            elided_chars: r.length - 1e4,
            warning: "Output too long."
          },
          s = function (e) {
            switch (e.case) {
              case "failure":
                return e.value.aborted && e.value.stderr.length > 0 ? e.value.stderr : void 0;
              case "spawnError":
                return `An error occurred while executing the command: ${e.value.error}`;
              case "timeout":
                return `An error occurred while executing the command: Command timed out after ${e.value.timeoutMs}ms`;
              case "rejected":
                return `An error occurred while executing the command: ${e.value.reason}`;
              case "permissionDenied":
                return `An error occurred while executing the command: ${e.value.error}`;
              case "success":
                return;
              case void 0:
                return "action was not executed";
              default:
                throw new Error(`Unhandled result case: ${e}`);
            }
          }(e.result);
        return void 0 !== s && (n.exception_info = s), JSON.stringify(n, null, 2);
      }
      const kxe = e => {
        const t = e.get(DG.JP);
        return Vz("MINI_SWE_AGENT_BASH", {
          name: "bash",
          descriptionGenerator: () => "Execute a bash command",
          parameters: _xe,
          execute: iW(_xe, async (e, r, n, s) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = wxe(o, (0, Ju.VI)(e.withName("miniSweAgentBashExecute")), !1),
                a = (0, fxe.UD)(n.command),
                c = new BB.a({
                  command: n.command,
                  timeout: 3e4,
                  toolCallId: s.toolCallId,
                  simpleCommands: a.legacy.simpleCommands,
                  hasInputRedirect: a.legacy.hasInputRedirect,
                  hasOutputRedirect: a.legacy.hasOutputRedirect,
                  parsingResult: a.structured
                }),
                l = new TD.$M({
                  args: c,
                  result: void 0
                });
              return await r.executeToolCall(i.ctx, gxe(l), s.toolCallId, async e => {
                const r = qz(s.toolCallId);
                return await t.execute(e, c, {
                  execId: r,
                  hookContextCollector: s.hookContextCollector
                });
              }, e => gxe(new TD.$M({
                ...l,
                result: e
              })), s.hookContextCollector);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              vxe(o);
            }
          }, gxe(new TD.$M())),
          render: async (e, t, r) => sc(Sxe(t)),
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return gxe(new TD.$M({
              result: new BB.W4({
                result: {
                  case: "spawnError",
                  value: new BB.mJ({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };