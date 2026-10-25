function wL(e, t) {
        let r = t;
        const n = [];
        let s = [],
          o = [];
        const i = [];
        let a = "keep";
        for (; r < e.length;) {
          const t = e[r];
          if (["@@", pL, mL].some(e => t.startsWith(e.trim()))) break;
          if ("***" === t) break;
          if (t.startsWith("***")) {
            if (t.startsWith("*** Delete File:")) throw new lL("Delete File is not supported for apply_patch. Please use the delete_file tool instead. Be very careful deleting files that have existing code from the user; ask the user for confirmation first!");
            throw new lL(`Unexpected line found in update hunk: '${t}'. Every line should start with ' ' (context line), '+' (added line), or '-' (removed line)`);
          }
          r += 1;
          const c = a;
          let l = t;
          "+" === l[0] ? a = "add" : "-" === l[0] ? a = "delete" : " " === l[0] ? a = "keep" : (a = "keep", l = ` ${l}`), l = l.slice(1), "keep" === a && c !== a && ((o.length || s.length) && i.push({
            orig_index: n.length - s.length,
            del_lines: s,
            ins_lines: o
          }), s = [], o = []), "delete" === a ? (s.push(l), n.push(l)) : "add" === a ? o.push(l) : n.push(l);
        }
        return (o.length || s.length) && i.push({
          orig_index: n.length - s.length,
          del_lines: s,
          ins_lines: o
        }), r < e.length && e[r] === mL ? (r += 1, [n, i, r, !0]) : [n, i, r, !1];
      }
      function vL(e, t, r) {
        if (0 === t.length) return [r, 0];
        const n = (n, s, o) => {
            const i = new Array(e.length);
            for (let a = r; a + t.length <= e.length; a++) {
              for (let r = 0; r < t.length; r++) {
                const t = a + r;
                void 0 === i[t] && (i[t] = gL(n(e[t])));
              }
              if (i.slice(a, a + t.length).join("\n") === s) return [a, o];
            }
            return null;
          },
          s = n(e => e, gL(t.join("\n")), 0);
        if (null !== s) return s;
        const o = n(e => e.trimEnd(), gL(t.map(e => e.trimEnd()).join("\n")), 1);
        if (null !== o) return o;
        const i = n(e => e.trim(), gL(t.map(e => e.trim()).join("\n")), 100);
        return null !== i ? i : [-1, 0];
      }
      function _L(e, t, r, n) {
        if (n) {
          let [n, s] = vL(e, t, e.length - t.length);
          return -1 !== n ? [n, s] : ([n, s] = vL(e, t, r), [n, s + 1e4]);
        }
        return vL(e, t, r);
      }
      var bL = function (e, t, r) {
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
        SL = function (e) {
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
      function kL(e) {
        return new ts.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      const IL = nt.Ik({
        patch: nt.Yj().describe("The patch to apply to the file")
      });
      const xL = (e, t, r, n, s) => Ar("APPLY_PATCH", {
          name: "ApplyPatch",
          descriptionGenerator: e => 'Use this tool to edit files.\nYour patch language is a stripped-down, file-oriented diff format designed to be easy to parse and safe to apply. You can think of it as a high-level envelope:\n\n*** Begin Patch\n[ one file section ]\n*** End Patch\n\nWithin that envelope, you get one file operation.\nYou MUST include a header to specify the action you are taking.\nEach operation starts with one of two headers:\n\n*** Add File: <path> - create a new file. Every following line is a + line (the initial contents).\n*** Update File: <path> - patch an existing file in place (optionally with a rename).\n\nThen one or more "hunks", each introduced by @@ (optionally followed by a hunk header).\nWithin a hunk each line starts with:\n\nFor instructions on [context_before] and [context_after]:\n- By default, show 3 lines of code immediately above and 3 lines immediately below each change. If a change is within 3 lines of a previous change, do NOT duplicate the first change\'s [context_after] lines in the second change\'s [context_before] lines.\n- If 3 lines of context is insufficient to uniquely identify the snippet of code within the file, use the @@ operator to indicate the class or function to which the snippet belongs. For instance, we might have:\n@@ class BaseClass\n[3 lines of pre-context]\n- [old_code]\n+ [new_code]\n[3 lines of post-context]\n\n- If a code block is repeated so many times in a class or function such that even a single `@@` statement and 3 lines of context cannot uniquely identify the snippet of code, you can use multiple `@@` statements to jump to the right context. For instance:\n\n@@ class BaseClass\n@@ \tdef method():\n[3 lines of pre-context]\n- [old_code]\n+ [new_code]\n[3 lines of post-context]\n\nThe full grammar definition is below:\nPatch := Begin { FileOp } End\nBegin := "*** Begin Patch" NEWLINE\nEnd := "*** End Patch" NEWLINE\nFileOp := AddFile | UpdateFile\nAddFile := "*** Add File: " path NEWLINE { "+" line NEWLINE }\nUpdateFile := "*** Update File: " path NEWLINE { Hunk }\nHunk := "@@" [ header ] NEWLINE { HunkLine } [ "*** End of File" NEWLINE ]\nHunkLine := (" " | "-" | "+") text NEWLINE\n\nExample for Update File:\n*** Begin Patch\n*** Update File: pygorithm/searching/binary_search.py\n@@ class BaseClass\n@@     def search():\n-          pass\n+          raise NotImplementedError()\n\n@@ class Subclass\n@@     def search():\n-          pass\n+          raise NotImplementedError()\n*** End Patch\n\nExample for Add File:\n*** Begin Patch\n*** Add File: [path/to/file]\n+ [new_code]\n*** End Patch\n\nIt is important to remember:\n- You must only include one file per call\n- You must include a header with your intended action (Add/Update)\n- You must prefix new lines with ` +` even when creating a new file\n\nAll file paths must be absolute paths. Make sure to read the file before applying a patch to get the latest file content, unless you are creating a new file.\n',
          parameters: IL,
          execute: Lr(async (t, o, i, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = bL(c, (0, d.VI)(t.withName("applyPatchExecute")), !1),
                u = P$(function (e) {
                  const t = e.trim();
                  if (!t.startsWith("{")) return e;
                  let r;
                  try {
                    r = JSON.parse(t);
                  } catch {
                    return e;
                  }
                  if (null === r || "object" != typeof r || Array.isArray(r)) return e;
                  const n = Object.keys(r),
                    s = r.patch;
                  return 1 === n.length && "patch" === n[0] && "string" == typeof s ? s : e;
                }(i).trim(), "\n"),
                p = J$(u);
              if (void 0 === p) throw new Mr("Missing *** Add/Update File header.");
              const m = p,
                h = (bL(c, await r.waitForLock(l.ctx, m), !1), new Ve.g$({
                  path: m
                })),
                f = new Ve.T6({
                  args: h,
                  result: void 0
                });
              o.emitPartialToolCall(l.ctx, a.toolCallId, kL(f));
              const g = await o.executeToolCall(l.ctx, kL(f), a.toolCallId, async t => {
                try {
                  const r = await v$(t, e, m, async (e, t) => {
                    const r = u,
                      n = P$(t, "\n");
                    let o = !1;
                    try {
                      const e = r.split("\n");
                      if (e[0].includes("PATCH") && e.splice(0, 1), e[e.length - 1].includes("PATCH") && e.splice(e.length - 1, 1), e.length < 2 || !e[0]?.startsWith(dL) || !e[e.length - 1]?.startsWith(pL)) {
                        const e = `Invalid patch format. Your diff must begin with ${dL} and end with ${pL}.`;
                        throw new C$({
                          error: e,
                          clientVisibleErrorMessage: "Invalid patch format",
                          modelVisibleErrorMessage: e
                        });
                      }
                      o = e[1]?.startsWith("*** Add File") ?? !1, (e[1]?.startsWith("*** Update File") || e[1]?.startsWith("*** Add File")) && e.splice(1, 1);
                      const i = new yL(e);
                      i.index = 1;
                      const a = i.parse(n),
                        c = t.includes("\r\n") ? "\r\n" : "\n",
                        {
                          citations: l,
                          newLines: u
                        } = i.apply_patch(n, a),
                        {
                          diffString: d,
                          linesAdded: p,
                          linesRemoved: h
                        } = await B$({
                          original: t,
                          new: u.join("\n"),
                          filePath: m,
                          fileChangeType: "modified",
                          skip: s?.omitEditDiffString
                        }),
                        f = P$(u.join("\n"), c);
                      let g = "";
                      return g = l.length > 0 ? `The file ${m} has been updated.` : "No changes to the file were made.", {
                        modified: f,
                        edit: {
                          resultForModel: g,
                          linesAdded: p,
                          linesRemoved: h,
                          diffString: d
                        }
                      };
                    } catch (e) {
                      if (e instanceof Jr) throw e;
                      if (e instanceof lL) {
                        const t = o ? "There was an error applying the patch, and it was NOT applied. Make sure to follow the patch format and add `+` to the beginning of each line.\n\n" + e.message : "There was an error applying the patch, and it was NOT applied. Read the file before trying again as the user may have changed the file since you last read it.\n\n" + e.message;
                        throw new C$({
                          error: e.message,
                          modelVisibleErrorMessage: t,
                          clientVisibleErrorMessage: "Invalid patch provided"
                        });
                      }
                      const t = e instanceof Error ? e.message : "Unknown error";
                      throw new Jr({
                        clientVisibleErrorMessage: "Error applying patch",
                        modelVisibleErrorMessage: t,
                        error: t
                      });
                    }
                  }, a, n);
                  return g$(t, m, r, {
                    omitBeforeAfterFileStates: s?.omitEditBeforeAfterFileStates
                  });
                } catch (r) {
                  if (!(r instanceof _$)) throw r;
                  const o = u.split("\n");
                  if (o[0].includes("PATCH") && o.splice(0, 1), o[o.length - 1].includes("PATCH") && o.splice(o.length - 1, 1), o.length < 2 || !o[0]?.startsWith(dL) || !o[o.length - 1]?.startsWith(pL)) {
                    const e = `Invalid patch format. Your diff must begin with ${dL} and end with ${pL}.`;
                    throw new C$({
                      error: e,
                      modelVisibleErrorMessage: e,
                      clientVisibleErrorMessage: "Invalid patch format"
                    });
                  }
                  (o[1]?.startsWith("*** Update File") || o[1]?.startsWith("*** Add File")) && o.splice(1, 1);
                  const i = new yL(o);
                  let c, l;
                  i.index = 1;
                  try {
                    c = i.parse("");
                  } catch (e) {
                    if (e instanceof lL) {
                      const t = "There was an error applying the patch, and it was NOT applied. Make sure to follow the patch format and add `+` to the beginning of each line.\n\n" + e.message;
                      throw new C$({
                        error: e.message,
                        modelVisibleErrorMessage: t,
                        clientVisibleErrorMessage: "Invalid patch provided"
                      });
                    }
                    throw e;
                  }
                  try {
                    l = i.apply_patch("", c).newLines;
                  } catch (e) {
                    if (e instanceof lL) {
                      const t = "There was an error applying the patch, and it was NOT applied. Make sure to follow the patch format and add `+` to the beginning of each line.\n\n" + e.message;
                      throw new C$({
                        error: e.message,
                        modelVisibleErrorMessage: t,
                        clientVisibleErrorMessage: "Invalid patch provided"
                      });
                    }
                    throw e;
                  }
                  const {
                      diffString: d,
                      linesAdded: p,
                      linesRemoved: h
                    } = await B$({
                      original: "",
                      new: l.join("\n"),
                      filePath: m,
                      fileChangeType: "added",
                      skip: s?.omitEditDiffString
                    }),
                    f = l.join("\n"),
                    g = `Success. Updated the following files:\nA ${m}`,
                    y = await T$(t, e, m, f, {
                      resultForModel: g,
                      linesAdded: p,
                      linesRemoved: h,
                      diffString: d,
                      originalContent: void 0
                    }, a, n);
                  return g$(t, m, y, {
                    omitBeforeAfterFileStates: s?.omitEditBeforeAfterFileStates
                  });
                }
              }, e => kL(new Ve.T6({
                ...f,
                result: e
              })), a.hookContextCollector);
              return g;
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              SL(c);
            }
          }, c$(new Ve.T6()), {
            onStreamingChunk: () => {
              let e = !1;
              return t => {
                if (e) return;
                const r = J$(t);
                return r ? (e = !0, kL(new Ve.T6({
                  args: new Ve.g$({
                    path: r,
                    streamContent: void 0
                  }),
                  result: void 0
                }))) : void 0;
              };
            },
            onStreamingDelta: () => {
              let e = !1,
                t = "";
              return r => {
                if (e) return t.length > 0 && (t = ""), new ts.V1v({
                  delta: {
                    case: "editToolCallDelta",
                    value: new Ve.fw({
                      streamContentDelta: r
                    })
                  }
                });
                t += r;
                J$(t) && (e = !0);
              };
            },
            onArgPreservationChunk: () => {
              let e = !1;
              return t => {
                if (e) return;
                const r = J$(t);
                return r ? (e = !0, kL(new Ve.T6({
                  args: new Ve.g$({
                    path: r,
                    streamContent: t
                  }),
                  result: void 0
                }))) : void 0;
              };
            }
          }),
          render: h$,
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return c$(new Ve.T6({
              result: new Ve.Kc({
                result: {
                  case: "error",
                  value: new Ve.F({
                    path: "",
                    error: t
                  })
                }
              })
            }));
          },
          customToolFormat: {
            type: "grammar",
            definition: 'start: begin_patch hunk end_patch\nbegin_patch: "*** Begin Patch" LF\nend_patch: "*** End Patch" LF?\n\nhunk: add_hunk | update_hunk\nadd_hunk: "*** Add File: " filename LF add_line+\nupdate_hunk: "*** Update File: " filename LF change?\n\nfilename: /(.+)/\nadd_line: "+" /(.*)/ LF -> line\n\nchange: (change_context | change_line)+ eof_line?\n\nchange_context: ("@@" | "@@ " /(.+)/) LF\nchange_line: ("+" | "-" | " ") /(.*)/ LF\neof_line: "*** End of File" LF\n\n%import common.LF\n',
            syntax: "lark"
          }
        }),
        EL = nt.Ik({
          output_type: nt.Yj().optional(),
          text: nt.KC([nt.Yj(), nt.YO(nt.Yj())]).optional(),
          data: nt.g1(nt.L5()).optional(),
          ename: nt.Yj().optional(),
          evalue: nt.Yj().optional(),
          traceback: nt.YO(nt.Yj()).optional()
        }),
        CL = nt.Ik({
          cell_type: nt.k5(["code", "markdown", "raw"]),
          metadata: nt.g1(nt.L5()).optional().default({}),
          source: nt.KC([nt.Yj(), nt.YO(nt.Yj())]),
          execution_count: nt.KC([nt.ai(), nt.ch()]).optional(),
          outputs: nt.YO(EL).optional(),
          id: nt.Yj().optional()
        }),
        TL = nt.Ik({
          cells: nt.YO(CL),
          metadata: nt.g1(nt.L5()).optional().default({}),
          nbformat: nt.ai().optional(),
          nbformat_minor: nt.ai().optional()
        });
      function PL(e) {
        let t;
        try {
          t = JSON.parse(e);
        } catch (e) {
          return {
            success: !1,
            error: "Failed to parse notebook as JSON",
            errorDetails: "The notebook file is not valid JSON"
          };
        }
        const r = TL.safeParse(t);
        if (!r.success) {
          const e = r.error.errors.map(e => `${e.path.join(".")}: ${e.message}`).join(", ");
          return {
            success: !1,
            error: `Invalid notebook structure: ${e}`,
            errorDetails: `The notebook file does not match the expected Jupyter notebook format: ${e}`
          };
        }
        return {
          success: !0,
          notebook: r.data
        };
      }
      function AL(e) {
        const t = e.source;
        return Array.isArray(t) ? t.join("") : t || "";
      }
      function JL(e) {
        return e.split("\n").map((e, t, r) => t < r.length - 1 ? `${e}\n` : e);
      }
      var RL = function (e, t, r) {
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
        BL = function (e) {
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
      function ML(e) {
        return new ts.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      const qL = nt.Ik({
          target_notebook: nt.Yj().describe("The path to the notebook file you want to edit. You can use either a relative path in the workspace or an absolute path. If an absolute path is provided, it will be preserved as is."),
          cell_idx: SU().describe("The index of the cell to edit (0-based)"),
          is_new_cell: HB().describe("If true, a new cell will be created at the specified cell index. If false, the cell at the specified cell index will be edited."),
          cell_language: nt.Yj().describe("The language of the cell to edit. Should be STRICTLY one of these: 'python', 'markdown', 'javascript', 'typescript', 'r', 'sql', 'shell', 'raw' or 'other'."),
          old_string: nt.Yj().describe("The text to replace (must be unique within the cell, and must match the cell contents exactly, including all whitespace and indentation)."),
          new_string: nt.Yj().describe("The edited text to replace the old_string or the content for the new cell.")
        }),
        OL = (e, t, r, n, s = "latest", o, i) => {
          const a = h$;
          return Ar("EDIT_NOTEBOOK", {
            name: function (e) {
              switch (e) {
                case "dsv3-1018":
                  return "edit_notebook";
                case "cursor-0226":
                case "dsv3-1205":
                case "latest":
                case "gpt5-codex":
                case "codex-cloud":
                case "haiku":
                  return "EditNotebook";
                default:
                  throw new Error(`Unhandled version: ${e}`);
              }
            }(s),
            descriptionGenerator: e => "cursor-0226" === s ? "Use this tool to edit a jupyter notebook cell.\nCell indices are 0-based. 'old_string' and 'new_string' should be a valid cell content, i.e. WITHOUT any JSON syntax that notebook files use under the hood. If you need to create a new notebook, just set 'is_new_cell' to true and cell_idx to 0." : "Use this tool to edit a jupyter notebook cell. Use ONLY this tool to edit notebooks.\n\nThis tool supports editing existing cells and creating new cells:\n\t- If you need to edit an existing cell, set 'is_new_cell' to false and provide the 'old_string' and 'new_string'.\n\t\t-- The tool will replace ONE occurrence of 'old_string' with 'new_string' in the specified cell.\n\t- If you need to create a new cell, set 'is_new_cell' to true and provide the 'new_string' (and keep 'old_string' empty).\n\t- It's critical that you set the 'is_new_cell' flag correctly!\n\t- This tool does NOT support cell deletion, but you can delete the content of a cell by passing an empty string as the 'new_string'.\n\nOther requirements:\n\t- Cell indices are 0-based.\n\t- 'old_string' and 'new_string' should be a valid cell content, i.e. WITHOUT any JSON syntax that notebook files use under the hood.\n\t- The old_string MUST uniquely identify the specific instance you want to change. This means:\n\t\t-- Include AT LEAST 3-5 lines of context BEFORE the change point\n\t\t-- Include AT LEAST 3-5 lines of context AFTER the change point\n\t- This tool can only change ONE instance at a time. If you need to change multiple instances:\n\t\t-- Make separate calls to this tool for each instance\n\t\t-- Each call must uniquely identify its specific instance using extensive context\n\t- This tool might save markdown cells as \"raw\" cells. Don't try to change it, it's fine. We need it to properly display the diff.\n\t- If you need to create a new notebook, just set 'is_new_cell' to true and cell_idx to 0.\n\t- ALWAYS generate arguments in the following order: target_notebook, cell_idx, is_new_cell, cell_language, old_string, new_string.\n\t- Prefer editing existing cells over creating new ones!\n\t- ALWAYS provide ALL required arguments (including BOTH old_string and new_string). NEVER call this tool without providing 'new_string'.",
            parameters: qL,
            execute: m$(qL, async (r, s, o, a) => {
              const c = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const l = RL(c, (0, d.VI)(r.withName("editNotebookExecute")), !1),
                  u = new Ve.g$({
                    path: o.target_notebook,
                    streamContent: o.new_string
                  }),
                  p = new Ve.T6({
                    args: u,
                    result: void 0
                  });
                return await s.executeToolCall(l.ctx, ML(p), a.toolCallId, async r => {
                  const s = await v$(r, e, o.target_notebook, async (e, r) => {
                    const n = PL(r);
                    if (!n.success) throw new Br(ir.UNEXPECTED_ENVIRONMENT, {
                      error: n.error,
                      clientVisibleErrorMessage: "Invalid notebook format",
                      modelVisibleErrorMessage: n.errorDetails || n.error
                    });
                    const s = n.notebook;
                    if (o.is_new_cell) {
                      if ("" !== o.old_string) throw new Jr({
                        error: "old_string must be empty when creating a new cell",
                        clientVisibleErrorMessage: "Invalid arguments for creating new cell",
                        modelVisibleErrorMessage: "old_string must be empty when is_new_cell is true"
                      });
                      const e = "markdown" === (a = o.cell_language) ? "markdown" : "raw" === a ? "raw" : "code",
                        t = function (e) {
                          const t = e.nbformat || 0,
                            r = e.nbformat_minor || 0;
                          return t >= 5 || 4 === t && r >= 5;
                        }(s) ? (0, J.randomUUID)().replace(/-/g, "").substring(0, 8) : void 0,
                        r = function (e) {
                          const {
                              content: t,
                              cellType: r,
                              cellId: n
                            } = e,
                            s = {
                              cell_type: r,
                              metadata: {},
                              source: JL(t),
                              ...(n && {
                                id: n
                              })
                            };
                          return "code" === r ? {
                            ...s,
                            execution_count: null,
                            outputs: []
                          } : s;
                        }({
                          content: o.new_string,
                          cellType: e,
                          cellId: t
                        });
                      s.cells.splice(o.cell_idx, 0, r);
                      const n = JSON.stringify(s, null, 2),
                        {
                          diffString: c,
                          linesAdded: l,
                          linesRemoved: u
                        } = await B$({
                          original: "",
                          new: o.new_string,
                          filePath: o.target_notebook,
                          fileChangeType: "modified",
                          skip: i?.omitEditDiffString
                        });
                      return {
                        modified: n,
                        edit: {
                          resultForModel: `A new ${o.cell_language} cell was created at index ${o.cell_idx} in notebook ${o.target_notebook}.`,
                          linesAdded: l,
                          linesRemoved: u,
                          diffString: c,
                          beforeContentToReturn: "",
                          afterContentToReturn: o.new_string
                        }
                      };
                    }
                    {
                      if (o.cell_idx < 0 || o.cell_idx >= s.cells.length) throw new Br(ir.UNEXPECTED_ENVIRONMENT, {
                        error: `Cell index ${o.cell_idx} out of range`,
                        clientVisibleErrorMessage: "Cell index out of range",
                        modelVisibleErrorMessage: `Cell index ${o.cell_idx} is out of range. The notebook has ${s.cells.length} cells (indices 0-${s.cells.length - 1}).`
                      });
                      const r = s.cells[o.cell_idx];
                      if (!r || void 0 === r.source) throw new Jr({
                        error: `Cell at index ${o.cell_idx} is invalid`,
                        clientVisibleErrorMessage: "Invalid cell",
                        modelVisibleErrorMessage: `Cell at index ${o.cell_idx} does not have a valid source field`
                      });
                      const n = AL(r);
                      let a;
                      if ("" === o.old_string) {
                        if ("" !== n) throw new Br(ir.UNEXPECTED_ENVIRONMENT, {
                          error: "old_string is empty but cell has content",
                          clientVisibleErrorMessage: "Model failed to call the tool with correct arguments.",
                          modelVisibleErrorMessage: "old_string is empty but the cell has existing content. Provide the content to replace in old_string."
                        });
                        a = o.new_string;
                      } else {
                        a = R$(e, {
                          formattingOptions: t,
                          contentsBeforeEdit: n,
                          eolSequence: "\n",
                          edit: {
                            old_string: o.old_string,
                            new_string: o.new_string,
                            replace_all: !1
                          },
                          includeLineNumbers: !0,
                          multiFile: !1,
                          useWhitespaceInsensitiveFallback: !0
                        }).contentsAfterEdit;
                      }
                      r.source = JL(a);
                      const c = JSON.stringify(s, null, 2),
                        {
                          diffString: l,
                          linesAdded: u,
                          linesRemoved: d
                        } = await B$({
                          original: n,
                          new: a,
                          filePath: o.target_notebook,
                          fileChangeType: "modified",
                          skip: i?.omitEditDiffString
                        });
                      return {
                        modified: c,
                        edit: {
                          resultForModel: `The notebook cell at index ${o.cell_idx} in ${o.target_notebook} has been updated.`,
                          linesAdded: u,
                          linesRemoved: d,
                          diffString: l,
                          beforeContentToReturn: n,
                          afterContentToReturn: a
                        }
                      };
                    }
                    var a;
                  }, a, n);
                  return g$(r, o.target_notebook, s, {
                    omitBeforeAfterFileStates: i?.omitEditBeforeAfterFileStates
                  });
                }, e => ML(new Ve.T6({
                  ...p,
                  result: e
                })), a.hookContextCollector);
              } catch (e) {
                c.error = e, c.hasError = !0;
              } finally {
                BL(c);
              }
            }, c$(new Ve.T6()), {
              path: "target_notebook",
              streamField: "new_string",
              fileOperationLockManager: r
            }),
            serializeError: p$,
            render: a
          });
        };
      "function" == typeof SuppressedError && SuppressedError;
      nt.Ik({
        file_path: nt.Yj().describe("The absolute path to the file to modify"),
        edits: nt.YO(nt.Ik({
          old_string: nt.Yj().describe("The text to replace"),
          new_string: nt.Yj().describe("The text to replace it with"),
          replace_all: nt.zM().optional().describe("Replace all occurences of old_string (default false)")
        })).describe("Array of edit operations to perform sequentially on the file")
      }), nt.Ik({
        file_path: nt.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
        edits: nt.YO(nt.Ik({
          old_string: nt.Yj().describe("The text to replace"),
          new_string: nt.Yj().describe("The text to replace it with"),
          replace_all: nt.zM().optional().describe("Replace all occurences of old_string (default false)")
        })).describe("Array of edit operations to perform sequentially on the file")
      });