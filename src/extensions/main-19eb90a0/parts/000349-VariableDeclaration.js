var DL = function (e, t, r) {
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
        NL = function (e) {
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
      const UL = (0, p.Pu)("agent.tools.str_replace.total", {
          description: "Total str-replace operations",
          labelNames: []
        }),
        FL = (0, p.Pu)("agent.tools.str_replace.success", {
          description: "Successful str-replace operations",
          labelNames: []
        }),
        $L = (0, p.Pu)("agent.tools.str_replace.error", {
          description: "Failed str-replace operations",
          labelNames: ["error_type"]
        }),
        LL = (0, p.v5)("agent.tools.str_replace.latency_ms", {
          description: "Latency of str-replace operations in milliseconds",
          labelNames: []
        }),
        jL = (0, p.Pu)("agent.tools.str_replace.whitespace_insensitive", {
          description: "Number of times whitespace-insensitive fallback was used",
          labelNames: []
        }),
        GL = (0, p.v5)("agent.tools.str_replace.lines_modified", {
          description: "Number of lines modified in str-replace operations",
          labelNames: []
        });
      function zL(e) {
        return new ts.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      const HL = nt.Ik({
          path: nt.Yj().describe("The absolute path to the file to modify"),
          old_string: nt.Yj().describe("The text to replace"),
          new_string: nt.Yj().describe("The text to replace it with (must be different from old_string)"),
          replace_all: nt.zM().optional().describe("Replace all occurrences of old_string (default false)")
        }),
        WL = nt.Ik({
          file_path: nt.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
          old_string: nt.Yj().describe("The text to replace"),
          new_string: nt.Yj().describe("The text to replace it with (must be different from old_string)"),
          replace_all: nt.zM().optional().describe("Replace all occurences of old_string (default false)").default(!1)
        });
      const KL = (e, t, r, n, s, o, i) => {
        const a = h$,
          c = function (e) {
            if ("dsv3-1018" === e) return "search_replace";
            return "StrReplace";
          }(s),
          l = "dsv3-1018" === s ? WL : HL;
        const u = "dsv3-1018" === s ? {
          path: "file_path",
          streamField: "new_string",
          fileOperationLockManager: r
        } : {
          path: "path",
          streamField: "new_string",
          fileOperationLockManager: r
        };
        return Ar("STR_REPLACE", {
          name: c,
          descriptionGenerator: e => function (e, t, r) {
            switch (e) {
              case "cursor-0226":
                return "Performs exact string replacements in files.";
              case "dsv3-1018":
                return "Performs exact string replacements in files.\n\nUsage:\n- When editing text, ensure you preserve the exact indentation (tabs/spaces) as it appears before.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- Only use emojis if the user explicitly requests it. Avoid adding emojis to files unless asked.\n- The edit will FAIL if old_string is not unique in the file. Either provide a larger string with more surrounding context to make it unique or use replace_all to change every instance of old_string.\n- Use replace_all for replacing and renaming strings across the file. This parameter is useful if you want to rename a variable for instance.\n- To create or overwrite a file, you should prefer the write tool.";
              default:
                {
                  const e = tr(t, "WRITE");
                  return `Performs exact string replacements in files.\n\nUsage:\n- When editing text, ensure you preserve the exact indentation (tabs/spaces) as it appears before.\n- Only use emojis if the user explicitly requests it. Avoid adding emojis to files unless asked.\n- The edit will FAIL if old_string is not unique in the file. Either provide a larger string with more surrounding context to make it unique or use replace_all to change every instance of old_string.${r?.isComposer15 ? "\n- The edit will FAIL if path isn’t given as the first argument. Always provide path first." : ""}\n- Use replace_all for replacing and renaming strings across the file. This parameter is useful if you want to rename a variable for instance.\n- Optional parameter: replace_all (boolean, default false) — if true, replaces all occurrences of old_string in the file.\n\nIf you want to create a new file, use the ${e} tool instead.`;
                }
            }
          }(s, e.allTools, o),
          parameters: l,
          execute: m$(l, async (r, s, o, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = DL(c, (0, d.VI)(r.withName("strReplaceExecute")), !1),
                u = performance.now();
              let p = !1,
                m = 0;
              UL.increment(l.ctx, 1);
              const h = "path" in o ? o.path : o.file_path,
                f = new Ve.g$({
                  path: h,
                  streamContent: o.new_string
                }),
                g = new Ve.T6({
                  args: f,
                  result: void 0
                }),
                y = await s.executeToolCall(l.ctx, zL(g), a.toolCallId, async r => {
                  const s = await v$(r, e, h, async (e, r) => {
                    try {
                      const n = R$(e, {
                        formattingOptions: t,
                        contentsBeforeEdit: r,
                        eolSequence: "\n",
                        edit: {
                          old_string: o.old_string,
                          new_string: o.new_string,
                          replace_all: o.replace_all
                        },
                        includeLineNumbers: !0 !== o.replace_all,
                        multiFile: !1,
                        useWhitespaceInsensitiveFallback: !0
                      });
                      p = n.usedWhitespaceInsensitive, p && jL.increment(e, 1);
                      const {
                        diffString: s,
                        linesAdded: a,
                        linesRemoved: c
                      } = await B$({
                        original: r,
                        new: n.contentsAfterEdit,
                        filePath: h,
                        fileChangeType: "modified",
                        skip: i?.omitEditDiffString
                      });
                      m = a + c;
                      const l = function (e, t, r) {
                        return t ? `${r} ${1 === r ? "occurrence" : "occurrences"} in file ${e} ${1 === r ? "has" : "have"} been updated.` : `The file ${e} has been updated.`;
                      }(h, o.replace_all, n.occurrencesModified);
                      return {
                        modified: n.contentsAfterEdit,
                        edit: {
                          resultForModel: l,
                          linesAdded: a,
                          linesRemoved: c,
                          diffString: s
                        }
                      };
                    } catch (t) {
                      let r = "unknown";
                      throw t instanceof jF ? r = "string_not_found" : t instanceof GF ? r = "ambiguous_string" : t instanceof zF ? r = "empty_string" : t instanceof HF && (r = "identical_strings"), $L.increment(e, 1, {
                        error_type: r
                      }), t;
                    }
                  }, a, n);
                  return g$(r, h, s, {
                    omitBeforeAfterFileStates: i?.omitEditBeforeAfterFileStates
                  });
                }, e => zL(new Ve.T6({
                  ...g,
                  result: e
                })), a.hookContextCollector),
                w = performance.now() - u;
              return LL.histogram(l.ctx, w), "success" === y.result.case && (FL.increment(l.ctx, 1), GL.histogram(l.ctx, m)), y;
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              NL(c);
            }
          }, c$(new Ve.T6()), u),
          render: a,
          serializeError: p$
        });
      };
      const VL = /(^\/(?:Users|home)\/[^/]+\/\.cursor\/)worktries(?=\/|$)/g;
      function YL(e) {
        return e.replace(VL, "$1worktrees");
      }
      var ZL = function (e, t, r) {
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
        QL = function (e) {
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
      const XL = nt.Ik({
          path: nt.Yj().describe("The absolute path to the file to modify"),
          contents: nt.Yj().describe("The contents to write to the file")
        }),
        ej = nt.Ik({
          file_path: nt.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
          contents: nt.Yj().describe("The contents of the file to write")
        }),
        tj = (e, t, r, n, s, o) => {
          const i = e.get(gt._As),
            a = async (t, n, s, a) => {
              const c = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const l = ZL(c, (0, d.VI)(t.withName("writeExecute")), !1),
                  u = YL("file_path" in s ? s.file_path : s.path),
                  p = s.contents,
                  m = new Ve.g$({
                    path: u,
                    streamContent: p
                  }),
                  h = new Ve.T6({
                    args: m,
                    result: void 0
                  });
                return await n.executeToolCall(l.ctx, c$(h), a.toolCallId, async t => {
                  const n = new oE.a2({
                      path: u,
                      toolCallId: a.toolCallId
                    }),
                    c = wr(`${a.toolCallId}-read`),
                    l = await i.execute(t, n, {
                      execId: c,
                      hookContextCollector: a.hookContextCollector
                    });
                  if (void 0 === l.result.case) throw new Jr({
                    error: "Unknown error",
                    clientVisibleErrorMessage: "Unknown error",
                    modelVisibleErrorMessage: "Unknown error"
                  });
                  let d;
                  switch (l.result.case) {
                    case "success":
                      if ("content" !== l.result.value.output.case) throw new x$("File is not a text file (binary data)", "File is not a text file (binary data)");
                      d = l.result.value.output.value;
                      break;
                    case "fileNotFound":
                      d = void 0;
                      break;
                    case "permissionDenied":
                      {
                        const e = l.result.value,
                          t = e.path.length > 0 ? e.path : u;
                        throw new S$(t, `Read permission denied: ${t}`, `Read permission denied: ${t}`);
                      }
                    case "error":
                      throw new Jr({
                        error: l.result.value.error,
                        clientVisibleErrorMessage: l.result.value.error,
                        modelVisibleErrorMessage: l.result.value.error
                      });
                    case "rejected":
                      throw new I$(u, l.result.value.reason, l.result.value.reason);
                    case "invalidFile":
                      throw new b$(u, l.result.value.reason);
                    default:
                      l.result;
                      throw new Error(`Unhandled readResult.result: ${String(l.result)}`);
                  }
                  const {
                      diffString: p,
                      linesAdded: m,
                      linesRemoved: h
                    } = await B$({
                      original: d ?? "",
                      new: s.contents,
                      filePath: u,
                      fileChangeType: void 0 === d ? "added" : "modified",
                      skip: o?.omitEditDiffString
                    }),
                    f = `Wrote contents to ${u}`,
                    g = await T$(t, e, u, s.contents, {
                      resultForModel: f,
                      linesAdded: m,
                      linesRemoved: h,
                      diffString: p,
                      originalContent: d
                    }, a, r);
                  return g$(t, u, g, {
                    omitBeforeAfterFileStates: o?.omitEditBeforeAfterFileStates
                  });
                }, e => c$(new Ve.T6({
                  ...h,
                  result: e
                })), a.hookContextCollector);
              } catch (e) {
                c.error = e, c.hasError = !0;
              } finally {
                QL(c);
              }
            },
            c = h$,
            l = "dsv3-1018" === n ? "write" : "Write";
          if ("dsv3-1018" === n) return Ar("WRITE", {
            name: l,
            descriptionGenerator: e => "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- If this is an existing file, you MUST use the read_file tool first to read the file's contents.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.",
            parameters: ej,
            execute: m$(ej, a, c$(new Ve.T6()), {
              path: "file_path",
              streamField: "contents",
              fileOperationLockManager: t
            }),
            render: c,
            serializeError: p$
          });
          return Ar("WRITE", {
            name: l,
            descriptionGenerator: e => "cursor-0226" === n ? "Writes a file to the local filesystem." : s?.isComposer15 ? "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- If this is an existing file, you MUST use the read_file tool first to read the file's contents.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.\n- The write will FAIL if path isn’t given as the first argument. Always provide path first." : "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.",
            parameters: XL,
            execute: m$(XL, a, c$(new Ve.T6()), {
              path: "path",
              streamField: "contents",
              fileOperationLockManager: t
            }),
            render: c,
            serializeError: p$
          });
        };
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      nt.Ik({
        url: nt.Yj().describe("The URL to fetch")
      });
      var rj = r(97747),
        nj = function (e, t, r) {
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
        sj = function (e) {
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
      const oj = (0, u.h)("agent/tools/generate-image"),
        ij = (0, p.Pu)("agent.tools.generate_image.write_result", {
          description: "Generate image write results by case and location",
          labelNames: ["result", "location", "operation", "is_readonly"]
        }),
        aj = (0, p.Pu)("agent.tools.generate_image.abort", {
          description: "Generate image aborts by phase and normalized reason",
          labelNames: ["phase", "abort_reason_type"]
        }),
        cj = (0, p.Pu)("agent.tools.generate_image.execute.finished", {
          description: "Generate image tool execute outcomes",
          labelNames: ["outcome"]
        }),
        lj = (0, p.Pu)("agent.tools.generate_image.execute.error", {
          description: "Generate image tool execute failures by stage",
          labelNames: ["stage"]
        }),
        uj = (0, p.v5)("agent.tools.generate_image.execute.duration_ms", {
          description: "End-to-end generate image execute latency in milliseconds",
          labelNames: ["outcome"]
        }),
        dj = (0, p.Pu)("agent.tools.generate_image.render.finished", {
          description: "Generate image tool render outcomes",
          labelNames: ["outcome"]
        }),
        pj = (0, p.Pu)("agent.tools.generate_image.short_prompt", {
          description: "Generate image invocations where the description was rejected as too short or suspicious",
          labelNames: ["word_count"]
        });
      function mj(e, t) {
        lj.increment(e, 1, {
          stage: t
        });
      }
      function hj(e, t) {
        cj.increment(e, 1, {
          outcome: t
        });
      }
      function fj(e) {
        const t = e.abortReasonName ?? "",
          r = `${e.abortReasonName ?? ""} ${e.abortReasonMessage ?? ""}`.toLowerCase();
        return "ToolCallAbortedError" === t || /user|cancel|cancelled|canceled/.test(r) ? "user_abort" : /disconnect|connection|socket|client closed|broken pipe|econnreset/.test(r) ? "client_disconnect" : /timeout|timed out|deadline|etimedout/.test(r) ? "request_timeout" : "internal_error";
      }
      function gj(e, t, r) {
        return (0, g.Bl)(t, g.po.PATH) ? (0, g.Ms)(r) : e;
      }
      function yj(e = 2) {
        const t = Math.trunc(Number(e));
        if (!Number.isFinite(t) || t < 1) throw new RangeError(`createImageGenerationConcurrencyLimiter: maxConcurrent must be a finite number >= 1, got ${e}`);
        let r = 0;
        const n = [];
        return {
          async acquire() {
            r < t ? r++ : await new Promise(e => {
              n.push(e);
            });
          },
          release() {
            const e = n.shift();
            e ? e() : r > 0 && r--;
          }
        };
      }
      function wj(e) {
        return new ts.Dm_({
          tool: {
            case: "generateImageToolCall",
            value: e
          }
        });
      }
      const vj = nt.Ik({
        description: nt.Yj().describe("A detailed description of the image."),
        filename: nt.Yj().optional().describe("Optional filename for the generated image (e.g., 'diagram.png'). Do not include a directory path - the tool automatically handles where to save and how to display the image. If not provided, a timestamped filename will be generated."),
        reference_image_paths: nt.YO(nt.Yj()).optional().describe("Optional array of file paths to reference images as additional inputs."),
        aspect_ratio: nt.k5(["1:1", "4:3", "3:4", "16:9", "9:16"]).optional().describe('Optional aspect ratio for the generated image. Supported values are "1:1", "4:3", "3:4", "16:9", and "9:16".')
      });
      function _j(e) {
        switch (Ss.extname(e).toLowerCase()) {
          case ".jpg":
          case ".jpeg":
            return "image/jpeg";
          case ".gif":
            return "image/gif";
          case ".webp":
            return "image/webp";
          default:
            return "image/png";
        }
      }
      const bj = e => `Successfully generated image at: ${e}\nAlways use this absolute path when referring to the image. Do not repeat this image as a Markdown reference; it is already displayed to the user.`;
      const Sj = "moderation_blocked";
      function kj(e) {
        const t = nt.Ik({
            error: nt.Ik({
              reason: nt.Yj().optional(),
              message: nt.Yj().optional(),
              provider: nt.Ik({
                body: nt.Yj().optional()
              }).optional()
            }).optional()
          }),
          r = nt.Ik({
            error: nt.Ik({
              code: nt.Yj().optional(),
              message: nt.Yj().optional()
            }).optional()
          }),
          n = t.safeParse(e);
        if (!n.success || void 0 === n.data.error) return {};
        const s = n.data.error;
        let o, i;
        const a = s.provider?.body;
        if (void 0 !== a) {
          const e = (() => {
              try {
                return JSON.parse(a);
              } catch {
                return;
              }
            })(),
            t = r.safeParse(e);
          t.success && (o = t.data.error?.code?.trim(), i = t.data.error?.message?.trim());
        }
        const c = s.reason?.trim();
        return {
          code: o && o.length > 0 ? o : void 0,
          reason: c && c.length > 0 ? c : void 0,
          message: i && i.length > 0 ? i : s.message && s.message.trim().length > 0 ? s.message.trim() : void 0
        };
      }
      function Ij(e) {
        if (e instanceof Error && "ImageGenerationContentSafetyError" === e.name) return !0;
        if ("object" != typeof e || null === e) return !1;
        const t = e,
          r = kj(t.response?.data);
        return r.code === Sj || r.reason === Sj || void 0 !== t.cause && Ij(t.cause);
      }
      const xj = "The image provider blocked this request under its content policy. This often happens when the description names trademarked characters, brands, or real people. Try describing the subject in your own words instead.";
      function Ej(e) {
        if (Ij(e)) return xj;
        const t = Cj(e);
        return void 0 === t ? Pj(e) : 429 === t ? `The image provider is rate limiting requests right now (status ${t}). Try again in a moment.` : t >= 400 && t < 500 ? "Unable to generate an image from this description. Try rewording it." : `The image provider is temporarily unavailable (status ${t}). Try again in a moment.`;
      }
      function Cj(e) {
        if ("object" != typeof e || null === e) return;
        const t = e;
        return "number" == typeof t.response?.status ? t.response.status : void 0 !== t.cause ? Cj(t.cause) : void 0;
      }
      function Tj(e) {
        if ("object" != typeof e || null === e) return;
        const t = e,
          r = "number" == typeof t.response?.status ? t.response.status : void 0,
          n = "string" == typeof t.response?.statusText ? t.response.statusText : void 0,
          s = t.response?.data,
          o = function (e) {
            const {
              message: t,
              code: r
            } = kj(e);
            if (void 0 === t && void 0 === r) return;
            return `${void 0 !== t ? t : "Image generation request rejected by provider"}${void 0 !== r ? ` (code=${r})` : ""}`;
          }(s);
        if (void 0 !== r || void 0 !== o) {
          const e = [];
          return void 0 !== r && e.push(n && n.trim().length > 0 ? `status=${r} ${n}` : `status=${r}`), void 0 !== o && e.push(`provider_error=${o}`), e.join(", ");
        }
        return void 0 !== t.cause ? Tj(t.cause) : void 0;
      }
      function Pj(e) {
        return e instanceof Error ? e.message : String(e);
      }
      function Aj(e) {
        const t = Pj(e),
          r = Tj(e);
        return r ? t.includes(r) ? t : `${t}. ${r}` : t;
      }
      function Jj(e) {
        return 400 === e ? ir.INVALID_ARGS : ir.PROVIDER_ERROR;
      }
      function Rj() {
        return new Br(ir.CONTENT_REFUSED, {
          clientVisibleErrorMessage: xj,
          modelVisibleErrorMessage: xj,
          error: xj
        });
      }
      async function Bj(e, t, r, n, s) {
        if (0 === r.length) return [];
        return (await Promise.all(r.map(async r => {
          try {
            return ((t, r) => {
              const n = gj(t, s, "image_path");
              if ("success" !== r.result.case) return oj.warn(e, "[generate-image] ref image read failed", {
                imagePath: n
              }), null;
              const o = r.result.value.output;
              return "data" === o.case && o.value && 0 !== o.value.length ? (oj.info(e, "[generate-image] ref image read success", {
                imagePath: n,
                dataLength: o.value.length
              }), {
                data: Buffer.from(o.value).toString("base64"),
                mimeType: _j(t)
              }) : (oj.warn(e, "[generate-image] ref image read empty", {
                imagePath: n
              }), null);
            })(r, await t.execute(e, new oE.a2({
              path: r,
              toolCallId: n
            })));
          } catch (t) {
            const n = gj(r, s, "image_path");
            return oj.error(e, "[generate-image] ref image read failed", {
              imagePath: n,
              error: t instanceof Error ? t.message : String(t)
            }), null;
          }
        }))).filter(e => null !== e);
      }
      function Mj(e) {
        return e.includes(",") ? e.split(",")[1] : e;
      }
      function qj(e) {
        return Ss.basename((0, Iw.oL)(e));
      }
      function Oj(e) {
        const {
          projectFolder: t,
          filename: r,
          artifactsFolder: n
        } = e;
        return n ? Ss.join(n, "assets", r) : Ss.join(t, "assets", r);
      }
      function Dj(e, t) {
        const r = e => `Failed to save generated ${t}: ${e}`;
        switch (e.case) {
          case "error":
            return {
              detail: e.value.error,
              error: new Error(r(e.value.error))
            };
          case "permissionDenied":
            {
              const t = `permission denied (operation=${e.value.operation}, isReadonly=${e.value.isReadonly}, error=${e.value.error})`;
              return {
                detail: t,
                error: new Or(r(t))
              };
            }
          case "rejected":
            {
              const t = `rejected (reason=${e.value.reason})`;
              return {
                detail: t,
                error: e.value.reason.includes("Failed to find tool call context") ? new Error(r(t)) : new qr(r(t))
              };
            }
          case "noSpace":
            {
              const e = "No space left on device";
              return {
                detail: e,
                error: new Br(ir.BAD_USER_DEVICE_STATE, {
                  clientVisibleErrorMessage: r(e),
                  modelVisibleErrorMessage: r(e),
                  error: r(e)
                })
              };
            }
          case void 0:
            return {
              detail: "unknown result case",
              error: new Error(r("unknown result case"))
            };
          default:
            return e;
        }
      }
      async function Nj(e, {
        imageBytes: t,
        mimeType: r
      }) {
        return Buffer.from((await $i(e, t, {
          mimeType: r ?? "image/png",
          source: "generate_image"
        })).data).toString("base64");
      }
      async function Uj(e, t, r) {
        const {
            projectFolder: n,
            filePath: s,
            imageData: o,
            mimeType: i,
            artifactsFolder: a
          } = r,
          c = a ? "artifacts" : "project",
          l = function (e, t) {
            if (void 0 === t) return e;
            const r = function (e) {
              switch (e.split(";", 1)[0]?.trim().toLowerCase()) {
                case "image/gif":
                  return ".gif";
                case "image/jpeg":
                  return ".jpg";
                case "image/png":
                  return ".png";
                case "image/webp":
                  return ".webp";
                default:
                  return;
              }
            }(t);
            if (void 0 === r) return e;
            const n = Ss.extname(e);
            return `${n.length > 0 ? e.slice(0, -n.length) : e}${r}`;
          }(qj(s), i),
          u = Oj({
            projectFolder: n,
            filename: l,
            artifactsFolder: a
          }),
          d = Buffer.from(Mj(o), "base64"),
          p = gj(u, r.privacyMode ?? Ye.Y.UNSPECIFIED, "output_path"),
          m = await t.execute(e, new ks.hY({
            path: u,
            fileBytes: new Uint8Array(d),
            returnFileContentAfterWrite: !1
          })),
          h = m.result.case ?? "undefined",
          f = function (e) {
            return "permissionDenied" !== e.result.case ? {
              operation: "n/a",
              isReadonly: "n/a"
            } : {
              operation: e.result.value.operation || "unknown",
              isReadonly: e.result.value.isReadonly ? "true" : "false"
            };
          }(m);
        if (ij.increment(e, 1, {
          result: h,
          location: c,
          operation: f.operation,
          is_readonly: f.isReadonly
        }), "success" !== m.result.case) {
          if ("permissionDenied" === m.result.case && m.result.value.isReadonly) return new rj.k4({
            result: {
              case: "error",
              value: new rj.Ly({
                error: vr
              })
            }
          });
          const t = m.result.case ?? "undefined",
            r = Dj(m.result, "image");
          throw oj.error(e, "[generate-image] write failed", {
            outputPath: p,
            resultCase: t,
            error: r.detail
          }), r.error;
        }
        oj.info(e, "[generate-image] write success", {
          outputPath: p,
          size: d.length
        });
        const g = a ? "" : await Nj(e, {
          imageBytes: d,
          mimeType: i
        });
        return new rj.k4({
          result: {
            case: "success",
            value: new rj.gS({
              filePath: u,
              imageData: g
            })
          }
        });
      }
      const Fj = ["ignore", "skip", "stop", "noop"];