const aHe = ys.Ik({
          pattern: ys.Yj().describe("The regular expression pattern to search for in file contents"),
          path: ys.Yj().optional().describe("File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace root."),
          glob: ys.Yj().optional().describe('Glob pattern to filter files (e.g. "*.js", "*.{ts,tsx}") - maps to rg --glob'),
          output_mode: ys.k5(["content", "files_with_matches", "count"]).describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".').default("content").optional(),
          "-B": qUe().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
          "-A": qUe().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
          "-C": qUe().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
          "-i": ys.vk(sHe, ys.zM().optional().describe("Case insensitive search (rg -i) Defaults to false").default(!1)),
          type: ys.Yj().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."),
          head_limit: qUe(ys.ai().min(0)).optional().describe('Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'),
          offset: qUe(ys.ai().min(0)).optional().describe('Skip first N entries. For "content" mode: skips first N matches. For "files_with_matches" and "count" modes: skips first N files. Use with head_limit for pagination.'),
          multiline: ys.vk(sHe, ys.zM().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.").default(!1))
        }),
        lHe = ys.Ik({
          pattern: ys.Yj().describe("The regular expression pattern to search for in file contents (rg --regexp)"),
          path: ys.Yj().optional().describe("File or directory to search in (rg pattern -- PATH). Defaults to Cursor workspace roots."),
          glob: ys.Yj().optional().describe('Glob pattern (rg --glob GLOB -- PATH) to filter files (e.g. "*.js", "*.{ts,tsx}").'),
          output_mode: ys.k5(["content", "files_with_matches", "count"]).describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "content".').default("content").optional(),
          "-B": qUe().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
          "-A": qUe().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
          "-C": qUe().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
          "-i": ys.vk(sHe, ys.zM().optional().describe("Case insensitive search (rg -i) Defaults to false").default(!1)),
          type: ys.Yj().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than glob for standard file types."),
          head_limit: qUe(ys.ai().min(0)).optional().describe('Limit output size. For "content" mode: limits total matches shown. For "files_with_matches" and "count" modes: limits number of files.'),
          offset: qUe(ys.ai().min(0)).optional().describe('Skip first N entries. For "content" mode: skips first N matches. For "files_with_matches" and "count" modes: skips first N files. Use with head_limit for pagination.'),
          multiline: ys.vk(sHe, ys.zM().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.").default(!1))
        }),
        cHe = (e, t, r) => {
          const n = e.get(GW.u8v);
          t = t ?? "latest";
          const o = !0 === r?.enableBroadGlobGuard,
            s = new $ze(),
            i = r?.semanticSearchReminderMinPatterns ?? 5;
          let a = !1;
          const l = function (e) {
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
            c = function (e) {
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
            u = "dsv3-1018" === t ? lHe : aHe;
          return OY("GREP", {
            name: l,
            descriptionGenerator: e => c,
            parameters: u,
            execute: zY(u, async (e, t, r, i) => {
              const a = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const u = Xze(a, (0, ph.VI)(e.withName("grepExecute")), !1);
                if ("" === r.pattern) throw rHe('pattern is empty. Pass "." to match every line.');
                for (const e of ["-A", "-B", "-C"]) {
                  const t = r[e];
                  if (void 0 !== t && t < 0) throw rHe(`${e} is ${t}. Pass 0 or more context lines.`);
                }
                if (o && void 0 !== (c = r.glob) && tHe.has(c.trim())) throw function (e) {
                  return rHe(`Glob pattern "${e}" matches every file and is not allowed. Use a more specific glob or no glob.`);
                }(r.glob.trim());
                const d = r.path;
                if (L0(u.ctx, d, "grep"), void 0 !== d && (0, _K.XG)(d)) {
                  const e = em(u.ctx),
                    t = void 0 !== e ? function (e) {
                      let t = encodeURIComponent(e);
                      return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
                    }(e) : void 0,
                    n = (l = function (e) {
                      const t = e.split(/[/\\]+/).filter(Boolean);
                      return t.length > 0 ? t[t.length - 1] : e;
                    }(d)).endsWith(".txt") ? l.slice(0, -4) : l.endsWith(".json") ? l.slice(0, -5) : l,
                    o = void 0 !== e ? n === e || n === t : void 0;
                  eHe.info(u.ctx, "Model accessed agent transcript path", {
                    tool: "grep",
                    toolCallId: i.toolCallId,
                    targetPath: d,
                    pattern: r.pattern,
                    wasOwnTranscript: o
                  });
                }
                const p = iHe(r.offset, Math.floor) ?? 0,
                  h = iHe(r.head_limit, Math.ceil) || void 0,
                  m = new _E.Qj({
                    pattern: r.pattern,
                    path: r.path,
                    glob: r.glob,
                    type: r.type,
                    outputMode: r.output_mode,
                    multiline: r.multiline,
                    caseInsensitive: r["-i"],
                    contextBefore: iHe(r["-B"], Math.ceil),
                    contextAfter: iHe(r["-A"], Math.ceil),
                    context: iHe(r["-C"], Math.ceil),
                    toolCallId: i.toolCallId
                  }),
                  f = new _E.Qj({
                    ...m,
                    headLimit: h,
                    offset: p
                  }),
                  g = new jE.j({
                    args: f,
                    result: void 0
                  }),
                  y = s.get(m);
                let v;
                const w = await t.executeToolCall(u.ctx, nHe(g), i.toolCallId, async e => {
                  if (void 0 !== y) return y;
                  const t = _Y(i.toolCallId),
                    r = await n.execute(e, m, {
                      execId: t,
                      hookContextCollector: i.hookContextCollector
                    });
                  switch (r.result.case) {
                    case "success":
                      return r;
                    case "error":
                      throw wze(r.result.value.error, {
                        pattern: m.pattern
                      });
                    default:
                      throw new Error(`Unexpected result case: ${r.result.case}`);
                  }
                }, e => (v = Gze(e, p, h), nHe(new jE.j({
                  ...g,
                  result: v
                }))), i.hookContextCollector);
                return void 0 === y && s.set(m, w), F0(d) && void 0 !== v && U0(u.ctx, Buffer.byteLength(Wze(v), "utf8"), "grep"), v;
              } catch (e) {
                a.error = e, a.hasError = !0;
              } finally {
                Qze(a);
              }
              var l, c;
            }, nHe(new jE.j())),
            render: async (e, t, n) => {
              const o = $c(Wze(t));
              if (!0 === r?.boostSemanticSearch && !a && "success" === t.result.case) {
                const r = t.result.value.pattern.split("|").length;
                if (r >= i) {
                  const t = n.allTools.SEMANTIC_SEARCH,
                    s = n.allTools.GREP;
                  if (t && s) return a = !0, eHe.info(e, "Showing semantic search reminder for Grep result", {
                    pipeAlternatives: r,
                    semanticSearchReminderMinPatterns: i
                  }), qc(o, `For how/where/what questions or searches that involve multiple possible terms, prefer \`${t.name}\` or use in parallel with \`${s.name}\`. It searches by meaning, so it can find relevant code that exact-text search misses. This can be faster than using many \`${s.name}\` calls.`);
                }
              }
              return o;
            },
            serializeError: e => {
              const t = IY(e instanceof Error ? e.message : String(e), 15e3, !0).output;
              return nHe(new jE.j({
                result: new _E.Ud({
                  result: {
                    case: "error",
                    value: new _E.ts({
                      error: t
                    })
                  }
                })
              }));
            }
          });
        };
      var uHe = function (e, t, r) {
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
        dHe = function (e) {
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
      function pHe(e) {
        return new X.Dm_({
          tool: {
            case: "lsToolCall",
            value: e
          }
        });
      }
      class hHe extends FY {
        constructor(e) {
          const t = "The operation timed out";
          super(cY.TIMEOUT, {
            clientVisibleErrorMessage: t,
            modelVisibleErrorMessage: t,
            error: t
          }), this.directoryTreeRoot = e;
        }
      }
      hHe.telemetryName = "LsToolCallTimeoutError";
      const mHe = ys.Ik({
          target_directory: ys.Yj().describe("Path to directory to list contents of."),
          ignore_globs: ys.YO(ys.Yj()).optional().describe('Optional array of glob patterns to ignore.\nAll patterns match anywhere in the target directory. Patterns not starting with "**/" are automatically prepended with "**/".\n\nExamples:\n\t- "*.js" (becomes "**/*.js") - ignore all .js files\n\t- "**/node_modules/**" - ignore all node_modules directories\n\t- "**/test/**/test_*.ts" - ignore all test_*.ts files in any test directory')
        }),
        fHe = (e, t) => {
          const r = e.get(GW.bL4);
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
            o = function (e) {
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
          return OY("LS", {
            name: n,
            descriptionGenerator: e => o,
            parameters: mHe,
            execute: zY(mHe, async (e, t, n, o) => {
              const s = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const i = uHe(s, (0, ph.VI)(e.withName("lsExecute")), !1),
                  a = new j.xe({
                    path: aje(n.target_directory),
                    ignore: n.ignore_globs,
                    toolCallId: o.toolCallId
                  }),
                  l = new mC.q({
                    args: a,
                    result: void 0
                  }),
                  c = await t.executeToolCall(i.ctx, pHe(l), o.toolCallId, async e => {
                    const t = _Y(o.toolCallId),
                      n = await r.execute(e, a, {
                        execId: t,
                        hookContextCollector: o.hookContextCollector
                      });
                    switch (n.result.case) {
                      case "success":
                        return n;
                      case "timeout":
                        throw new hHe(n.result.value.directoryTreeRoot);
                      case "error":
                        throw function (e) {
                          const t = e.toLowerCase();
                          return t.includes("timed out") ? new FY(cY.TIMEOUT, {
                            clientVisibleErrorMessage: e,
                            modelVisibleErrorMessage: e,
                            error: e
                          }) : t.includes("does not exist") || t.includes("filtered out") || t.includes("(os error 3)") || t.includes("is not a directory") ? new BY(e) : new Error(e);
                        }(n.result.value.error);
                      case "rejected":
                        throw new UY(n.result.value.reason);
                      default:
                        throw new Error(`Unexpected result case: ${n.result.case}`);
                    }
                  }, e => pHe(new mC.q({
                    ...l,
                    result: e
                  })), o.hookContextCollector);
                return c;
              } catch (e) {
                s.error = e, s.hasError = !0;
              } finally {
                dHe(s);
              }
            }, pHe(new mC.q())),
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
                      r = lZ(e, t);
                    let n = r.result;
                    const o = [];
                    if (r.atLeastOneExtensionCountRendered && o.push("File extension counts do not include files ignored by .gitignore."), !e.childrenWereProcessed || n.length > t) {
                      if (n.length > t) {
                        n = n.slice(0, t);
                        const e = n.lastIndexOf("\n");
                        e > 0 && (n = n.slice(0, e + 1));
                      }
                      n += "    ...\n", o.push("target_directory is too large (either too many children or their names are too long). Immediate children were truncated. Try doing more specific search or use terminal tool.");
                    }
                    return 1 === o.length ? n += `\nNote: ${o[0]}` : o.length > 1 && (n += `\nNote:\n - ${o.join("\n - ")}`), n;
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
              return $c(n);
            },
            serializeError: e => {
              if (e instanceof hHe) return pHe(new mC.q({
                result: new j.fv({
                  result: {
                    case: "timeout",
                    value: new j.ze({
                      directoryTreeRoot: e.directoryTreeRoot
                    })
                  }
                })
              }));
              const t = e instanceof Error ? e.message : String(e);
              let r = new j.fv({
                result: {
                  case: "error",
                  value: new j.uj({
                    error: t
                  })
                }
              });
              return e instanceof UY && (r = new j.fv({
                result: {
                  case: "rejected",
                  value: new j.k2({
                    reason: e.message
                  })
                }
              })), pHe(new mC.q({
                result: r
              }));
            }
          });
        };
      function gHe(e) {
        return new X.Dm_({
          tool: {
            case: "shellToolCall",
            value: e
          }
        });
      }
      function yHe(e, t, r, n) {
        const o = Date.now();
        var s;
        xOe(s = t.toolCallId), SOe.set(s, "");
        return {
          startTime: o,
          handleShellEvent: async (r, o) => {
            switch (o.type) {
              case "stdout":
                if (o.data) {
                  if (kOe(t.toolCallId, o.data), !0 === n?.suppressOutputDeltas) break;
                  await e.emitToolCallDelta(r, t.toolCallId, new X.V1v({
                    delta: {
                      case: "shellToolCallDelta",
                      value: new KU.Nl({
                        delta: {
                          case: "stdout",
                          value: new KU.Ag({
                            content: o.data
                          })
                        }
                      })
                    }
                  }));
                }
                break;
              case "stderr":
                if (o.data) {
                  if (kOe(t.toolCallId, o.data), !0 === n?.suppressOutputDeltas) break;
                  await e.emitToolCallDelta(r, t.toolCallId, new X.V1v({
                    delta: {
                      case: "shellToolCallDelta",
                      value: new KU.Nl({
                        delta: {
                          case: "stderr",
                          value: new KU.zw({
                            content: o.data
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
      var vHe = function (e, t, r) {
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
        wHe = function (e) {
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
      const bHe = ys.Ik({
        command: ys.Yj().describe("The bash command to execute")
      });
      function _He(e) {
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
      function SHe(e) {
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
            returncode: _He(e.result),
            output_head: t.outputHead,
            output_tail: t.outputTail,
            elided_chars: t.elidedChars,
            warning: "Output too long."
          } : r.length <= 1e4 ? {
            returncode: _He(e.result),
            output: r
          } : {
            returncode: _He(e.result),
            output_head: r.slice(0, 5e3),
            output_tail: r.slice(-5e3),
            elided_chars: r.length - 1e4,
            warning: "Output too long."
          },
          o = function (e) {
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
        return void 0 !== o && (n.exception_info = o), JSON.stringify(n, null, 2);
      }
      const xHe = e => {
        const t = e.get(GW.JP);
        return OY("MINI_SWE_AGENT_BASH", {
          name: "bash",
          descriptionGenerator: () => "Execute a bash command",
          parameters: bHe,
          execute: zY(bHe, async (e, r, n, o) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = vHe(s, (0, ph.VI)(e.withName("miniSweAgentBashExecute")), !1),
                a = A8(n.command),
                l = new $.a({
                  command: n.command,
                  timeout: 3e4,
                  toolCallId: o.toolCallId,
                  simpleCommands: a.legacy.simpleCommands,
                  hasInputRedirect: a.legacy.hasInputRedirect,
                  hasOutputRedirect: a.legacy.hasOutputRedirect,
                  parsingResult: a.structured
                }),
                c = new KU.$M({
                  args: l,
                  result: void 0
                });
              return await r.executeToolCall(i.ctx, gHe(c), o.toolCallId, async e => {
                const r = _Y(o.toolCallId);
                return await t.execute(e, l, {
                  execId: r,
                  hookContextCollector: o.hookContextCollector
                });
              }, e => gHe(new KU.$M({
                ...c,
                result: e
              })), o.hookContextCollector);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              wHe(s);
            }
          }, gHe(new KU.$M())),
          render: async (e, t, r) => $c(SHe(t)),
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return gHe(new KU.$M({
              result: new $.W4({
                result: {
                  case: "spawnError",
                  value: new $.mJ({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };