var H_e = function (e, t, r) {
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
        K_e = function (e) {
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
      const V_e = (0, te.Pu)("agent.tools.str_replace.total", {
          description: "Total str-replace operations",
          labelNames: []
        }),
        Y_e = (0, te.Pu)("agent.tools.str_replace.success", {
          description: "Successful str-replace operations",
          labelNames: []
        }),
        Q_e = (0, te.Pu)("agent.tools.str_replace.error", {
          description: "Failed str-replace operations",
          labelNames: ["error_type"]
        }),
        X_e = (0, te.v5)("agent.tools.str_replace.latency_ms", {
          description: "Latency of str-replace operations in milliseconds",
          labelNames: []
        }),
        Z_e = (0, te.Pu)("agent.tools.str_replace.whitespace_insensitive", {
          description: "Number of times whitespace-insensitive fallback was used",
          labelNames: []
        }),
        ebe = (0, te.v5)("agent.tools.str_replace.lines_modified", {
          description: "Number of lines modified in str-replace operations",
          labelNames: []
        });
      function tbe(e) {
        return new L.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      const rbe = ys.Ik({
          path: ys.Yj().describe("The absolute path to the file to modify"),
          old_string: ys.Yj().describe("The text to replace"),
          new_string: ys.Yj().describe("The text to replace it with (must be different from old_string)"),
          replace_all: ys.zM().optional().describe("Replace all occurrences of old_string (default false)")
        }),
        nbe = ys.Ik({
          file_path: ys.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
          old_string: ys.Yj().describe("The text to replace"),
          new_string: ys.Yj().describe("The text to replace it with (must be different from old_string)"),
          replace_all: ys.zM().optional().describe("Replace all occurences of old_string (default false)").default(!1)
        });
      const sbe = (e, t, r, n, s, o, i) => {
        const a = Ive,
          c = function (e) {
            if ("dsv3-1018" === e) return "search_replace";
            return "StrReplace";
          }(s),
          l = "dsv3-1018" === s ? nbe : rbe;
        const u = "dsv3-1018" === s ? {
          path: "file_path",
          streamField: "new_string",
          fileOperationLockManager: r
        } : {
          path: "path",
          streamField: "new_string",
          fileOperationLockManager: r
        };
        return Vz("STR_REPLACE", {
          name: c,
          descriptionGenerator: e => function (e, t, r) {
            switch (e) {
              case "cursor-0226":
                return "Performs exact string replacements in files.";
              case "dsv3-1018":
                return "Performs exact string replacements in files.\n\nUsage:\n- When editing text, ensure you preserve the exact indentation (tabs/spaces) as it appears before.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- Only use emojis if the user explicitly requests it. Avoid adding emojis to files unless asked.\n- The edit will FAIL if old_string is not unique in the file. Either provide a larger string with more surrounding context to make it unique or use replace_all to change every instance of old_string.\n- Use replace_all for replacing and renaming strings across the file. This parameter is useful if you want to rename a variable for instance.\n- To create or overwrite a file, you should prefer the write tool.";
              default:
                {
                  const e = _z(t, "WRITE");
                  return `Performs exact string replacements in files.\n\nUsage:\n- When editing text, ensure you preserve the exact indentation (tabs/spaces) as it appears before.\n- Only use emojis if the user explicitly requests it. Avoid adding emojis to files unless asked.\n- The edit will FAIL if old_string is not unique in the file. Either provide a larger string with more surrounding context to make it unique or use replace_all to change every instance of old_string.${r?.isComposer15 ? "\n- The edit will FAIL if path isn’t given as the first argument. Always provide path first." : ""}\n- Use replace_all for replacing and renaming strings across the file. This parameter is useful if you want to rename a variable for instance.\n- Optional parameter: replace_all (boolean, default false) — if true, replaces all occurrences of old_string in the file.\n\nIf you want to create a new file, use the ${e} tool instead.`;
                }
            }
          }(s, e.allTools, o),
          parameters: l,
          execute: Eve(l, async (r, s, o, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = H_e(c, (0, Ju.VI)(r.withName("strReplaceExecute")), !1),
                u = performance.now();
              let d = !1,
                p = 0;
              V_e.increment(l.ctx, 1);
              const m = "path" in o ? o.path : o.file_path,
                h = new Z_.g$({
                  path: m,
                  streamContent: o.new_string
                }),
                f = new Z_.T6({
                  args: h,
                  result: void 0
                }),
                g = await s.executeToolCall(l.ctx, tbe(f), a.toolCallId, async r => {
                  const s = await Rve(r, e, m, async (e, r) => {
                    try {
                      const n = Gve(e, {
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
                      d = n.usedWhitespaceInsensitive, d && Z_e.increment(e, 1);
                      const {
                        diffString: s,
                        linesAdded: a,
                        linesRemoved: c
                      } = await zve({
                        original: r,
                        new: n.contentsAfterEdit,
                        filePath: m,
                        fileChangeType: "modified",
                        skip: i?.omitEditDiffString
                      });
                      p = a + c;
                      const l = function (e, t, r) {
                        return t ? `${r} ${1 === r ? "occurrence" : "occurrences"} in file ${e} ${1 === r ? "has" : "have"} been updated.` : `The file ${e} has been updated.`;
                      }(m, o.replace_all, n.occurrencesModified);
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
                      throw t instanceof rve ? r = "string_not_found" : t instanceof nve ? r = "ambiguous_string" : t instanceof sve ? r = "empty_string" : t instanceof ove && (r = "identical_strings"), Q_e.increment(e, 1, {
                        error_type: r
                      }), t;
                    }
                  }, a, n);
                  return Cve(r, m, s, {
                    omitBeforeAfterFileStates: i?.omitEditBeforeAfterFileStates
                  });
                }, e => tbe(new Z_.T6({
                  ...f,
                  result: e
                })), a.hookContextCollector),
                y = performance.now() - u;
              return X_e.histogram(l.ctx, y), "success" === g.result.case && (Y_e.increment(l.ctx, 1), ebe.histogram(l.ctx, p)), g;
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              K_e(c);
            }
          }, _ve(new Z_.T6()), u),
          render: a,
          serializeError: xve
        });
      };
      const obe = /(^\/(?:Users|home)\/[^/]+\/\.cursor\/)worktries(?=\/|$)/g;
      function ibe(e) {
        return e.replace(obe, "$1worktrees");
      }
      var abe = function (e, t, r) {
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
        cbe = function (e) {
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
      const lbe = ys.Ik({
          path: ys.Yj().describe("The absolute path to the file to modify"),
          contents: ys.Yj().describe("The contents to write to the file")
        }),
        ube = ys.Ik({
          file_path: ys.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
          contents: ys.Yj().describe("The contents of the file to write")
        }),
        dbe = (e, t, r, n, s, o) => {
          const i = e.get(DG._As),
            a = async (t, n, s, a) => {
              const c = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const l = abe(c, (0, Ju.VI)(t.withName("writeExecute")), !1),
                  u = ibe("file_path" in s ? s.file_path : s.path),
                  d = s.contents,
                  p = new Z_.g$({
                    path: u,
                    streamContent: d
                  }),
                  m = new Z_.T6({
                    args: p,
                    result: void 0
                  });
                return await n.executeToolCall(l.ctx, _ve(m), a.toolCallId, async t => {
                  const n = new ioe.a2({
                      path: u,
                      toolCallId: a.toolCallId
                    }),
                    c = qz(`${a.toolCallId}-read`),
                    l = await i.execute(t, n, {
                      execId: c,
                      hookContextCollector: a.hookContextCollector
                    });
                  if (void 0 === l.result.case) throw new Yz({
                    error: "Unknown error",
                    clientVisibleErrorMessage: "Unknown error",
                    modelVisibleErrorMessage: "Unknown error"
                  });
                  let d;
                  switch (l.result.case) {
                    case "success":
                      if ("content" !== l.result.value.output.case) throw new qve("File is not a text file (binary data)", "File is not a text file (binary data)");
                      d = l.result.value.output.value;
                      break;
                    case "fileNotFound":
                      d = void 0;
                      break;
                    case "permissionDenied":
                      {
                        const e = l.result.value,
                          t = e.path.length > 0 ? e.path : u;
                        throw new Ove(t, `Read permission denied: ${t}`, `Read permission denied: ${t}`);
                      }
                    case "error":
                      throw new Yz({
                        error: l.result.value.error,
                        clientVisibleErrorMessage: l.result.value.error,
                        modelVisibleErrorMessage: l.result.value.error
                      });
                    case "rejected":
                      throw new Dve(u, l.result.value.reason, l.result.value.reason);
                    case "invalidFile":
                      throw new Jve(u, l.result.value.reason);
                    default:
                      l.result;
                      throw new Error(`Unhandled readResult.result: ${String(l.result)}`);
                  }
                  const {
                      diffString: p,
                      linesAdded: m,
                      linesRemoved: h
                    } = await zve({
                      original: d ?? "",
                      new: s.contents,
                      filePath: u,
                      fileChangeType: void 0 === d ? "added" : "modified",
                      skip: o?.omitEditDiffString
                    }),
                    f = `Wrote contents to ${u}`,
                    g = await Uve(t, e, u, s.contents, {
                      resultForModel: f,
                      linesAdded: m,
                      linesRemoved: h,
                      diffString: p,
                      originalContent: d
                    }, a, r);
                  return Cve(t, u, g, {
                    omitBeforeAfterFileStates: o?.omitEditBeforeAfterFileStates
                  });
                }, e => _ve(new Z_.T6({
                  ...m,
                  result: e
                })), a.hookContextCollector);
              } catch (e) {
                c.error = e, c.hasError = !0;
              } finally {
                cbe(c);
              }
            },
            c = Ive,
            l = "dsv3-1018" === n ? "write" : "Write";
          if ("dsv3-1018" === n) return Vz("WRITE", {
            name: l,
            descriptionGenerator: e => "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- If this is an existing file, you MUST use the read_file tool first to read the file's contents.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.",
            parameters: ube,
            execute: Eve(ube, a, _ve(new Z_.T6()), {
              path: "file_path",
              streamField: "contents",
              fileOperationLockManager: t
            }),
            render: c,
            serializeError: xve
          });
          return Vz("WRITE", {
            name: l,
            descriptionGenerator: e => "cursor-0226" === n ? "Writes a file to the local filesystem." : s?.isComposer15 ? "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- If this is an existing file, you MUST use the read_file tool first to read the file's contents.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.\n- The write will FAIL if path isn’t given as the first argument. Always provide path first." : "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.",
            parameters: lbe,
            execute: Eve(lbe, a, _ve(new Z_.T6()), {
              path: "path",
              streamField: "contents",
              fileOperationLockManager: t
            }),
            render: c,
            serializeError: xve
          });
        };
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      ys.Ik({
        url: ys.Yj().describe("The URL to fetch")
      });
      var pbe = function (e, t, r) {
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
        mbe = function (e) {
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
      const hbe = (0, pe.h)("agent/tools/generate-image"),
        fbe = (0, te.Pu)("agent.tools.generate_image.write_result", {
          description: "Generate image write results by case and location",
          labelNames: ["result", "location", "operation", "is_readonly"]
        }),
        gbe = (0, te.Pu)("agent.tools.generate_image.abort", {
          description: "Generate image aborts by phase and normalized reason",
          labelNames: ["phase", "abort_reason_type"]
        }),
        ybe = (0, te.Pu)("agent.tools.generate_image.execute.finished", {
          description: "Generate image tool execute outcomes",
          labelNames: ["outcome"]
        }),
        wbe = (0, te.Pu)("agent.tools.generate_image.execute.error", {
          description: "Generate image tool execute failures by stage",
          labelNames: ["stage"]
        }),
        vbe = (0, te.v5)("agent.tools.generate_image.execute.duration_ms", {
          description: "End-to-end generate image execute latency in milliseconds",
          labelNames: ["outcome"]
        }),
        _be = (0, te.Pu)("agent.tools.generate_image.render.finished", {
          description: "Generate image tool render outcomes",
          labelNames: ["outcome"]
        }),
        bbe = (0, te.Pu)("agent.tools.generate_image.short_prompt", {
          description: "Generate image invocations where the description was rejected as too short or suspicious",
          labelNames: ["word_count"]
        });
      function Sbe(e, t) {
        wbe.increment(e, 1, {
          stage: t
        });
      }
      function kbe(e, t) {
        ybe.increment(e, 1, {
          outcome: t
        });
      }
      function xbe(e) {
        const t = e.abortReasonName ?? "",
          r = `${e.abortReasonName ?? ""} ${e.abortReasonMessage ?? ""}`.toLowerCase();
        return "ToolCallAbortedError" === t || /user|cancel|cancelled|canceled/.test(r) ? "user_abort" : /disconnect|connection|socket|client closed|broken pipe|econnreset/.test(r) ? "client_disconnect" : /timeout|timed out|deadline|etimedout/.test(r) ? "request_timeout" : "internal_error";
      }
      function Ebe(e, t, r) {
        return nt(t, Ye.PATH) ? st(r) : e;
      }
      function Ibe(e = 2) {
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
      function Tbe(e) {
        return new L.Dm_({
          tool: {
            case: "generateImageToolCall",
            value: e
          }
        });
      }
      const Cbe = ys.Ik({
        description: ys.Yj().describe("A detailed description of the image."),
        filename: ys.Yj().optional().describe("Optional filename for the generated image (e.g., 'diagram.png'). Do not include a directory path - the tool automatically handles where to save and how to display the image. If not provided, a timestamped filename will be generated."),
        reference_image_paths: ys.YO(ys.Yj()).optional().describe("Optional array of file paths to reference images as additional inputs."),
        aspect_ratio: ys.k5(["1:1", "4:3", "3:4", "16:9", "9:16"]).optional().describe('Optional aspect ratio for the generated image. Supported values are "1:1", "4:3", "3:4", "16:9", and "9:16".')
      });
      function Pbe(e) {
        switch (kr.extname(e).toLowerCase()) {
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
      const Abe = e => `Successfully generated image at: ${e}\nAlways use this absolute path when referring to the image. Do not repeat this image as a Markdown reference; it is already displayed to the user.`;
      const Rbe = "moderation_blocked";
      function Mbe(e) {
        const t = ys.Ik({
            error: ys.Ik({
              reason: ys.Yj().optional(),
              message: ys.Yj().optional(),
              provider: ys.Ik({
                body: ys.Yj().optional()
              }).optional()
            }).optional()
          }),
          r = ys.Ik({
            error: ys.Ik({
              code: ys.Yj().optional(),
              message: ys.Yj().optional()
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
      function Jbe(e) {
        if (e instanceof Error && "ImageGenerationContentSafetyError" === e.name) return !0;
        if ("object" != typeof e || null === e) return !1;
        const t = e,
          r = Mbe(t.response?.data);
        return r.code === Rbe || r.reason === Rbe || void 0 !== t.cause && Jbe(t.cause);
      }
      const Obe = "The image provider blocked this request under its content policy. This often happens when the description names trademarked characters, brands, or real people. Try describing the subject in your own words instead.";
      function Bbe(e) {
        if (Jbe(e)) return Obe;
        const t = Dbe(e);
        return void 0 === t ? Nbe(e) : 429 === t ? `The image provider is rate limiting requests right now (status ${t}). Try again in a moment.` : t >= 400 && t < 500 ? "Unable to generate an image from this description. Try rewording it." : `The image provider is temporarily unavailable (status ${t}). Try again in a moment.`;
      }
      function Dbe(e) {
        if ("object" != typeof e || null === e) return;
        const t = e;
        return "number" == typeof t.response?.status ? t.response.status : void 0 !== t.cause ? Dbe(t.cause) : void 0;
      }
      function qbe(e) {
        if ("object" != typeof e || null === e) return;
        const t = e,
          r = "number" == typeof t.response?.status ? t.response.status : void 0,
          n = "string" == typeof t.response?.statusText ? t.response.statusText : void 0,
          s = t.response?.data,
          o = function (e) {
            const {
              message: t,
              code: r
            } = Mbe(e);
            if (void 0 === t && void 0 === r) return;
            return `${void 0 !== t ? t : "Image generation request rejected by provider"}${void 0 !== r ? ` (code=${r})` : ""}`;
          }(s);
        if (void 0 !== r || void 0 !== o) {
          const e = [];
          return void 0 !== r && e.push(n && n.trim().length > 0 ? `status=${r} ${n}` : `status=${r}`), void 0 !== o && e.push(`provider_error=${o}`), e.join(", ");
        }
        return void 0 !== t.cause ? qbe(t.cause) : void 0;
      }
      function Nbe(e) {
        return e instanceof Error ? e.message : String(e);
      }
      function Fbe(e) {
        const t = Nbe(e),
          r = qbe(e);
        return r ? t.includes(r) ? t : `${t}. ${r}` : t;
      }
      function Ube(e) {
        return 400 === e ? Ez.INVALID_ARGS : Ez.PROVIDER_ERROR;
      }
      function Lbe() {
        return new Xz(Ez.CONTENT_REFUSED, {
          clientVisibleErrorMessage: Obe,
          modelVisibleErrorMessage: Obe,
          error: Obe
        });
      }
      async function $be(e, t, r, n, s) {
        if (0 === r.length) return [];
        return (await Promise.all(r.map(async r => {
          try {
            return ((t, r) => {
              const n = Ebe(t, s, "image_path");
              if ("success" !== r.result.case) return hbe.warn(e, "[generate-image] ref image read failed", {
                imagePath: n
              }), null;
              const o = r.result.value.output;
              return "data" === o.case && o.value && 0 !== o.value.length ? (hbe.info(e, "[generate-image] ref image read success", {
                imagePath: n,
                dataLength: o.value.length
              }), {
                data: Buffer.from(o.value).toString("base64"),
                mimeType: Pbe(t)
              }) : (hbe.warn(e, "[generate-image] ref image read empty", {
                imagePath: n
              }), null);
            })(r, await t.execute(e, new ioe.a2({
              path: r,
              toolCallId: n
            })));
          } catch (t) {
            const n = Ebe(r, s, "image_path");
            return hbe.error(e, "[generate-image] ref image read failed", {
              imagePath: n,
              error: t instanceof Error ? t.message : String(t)
            }), null;
          }
        }))).filter(e => null !== e);
      }
      function jbe(e) {
        return e.includes(",") ? e.split(",")[1] : e;
      }
      function Gbe(e) {
        return kr.basename((0, T9.oL)(e));
      }
      function zbe(e) {
        const {
          projectFolder: t,
          filename: r,
          artifactsFolder: n
        } = e;
        return n ? kr.join(n, "assets", r) : kr.join(t, "assets", r);
      }
      function Wbe(e, t) {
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
                error: new tW(r(t))
              };
            }
          case "rejected":
            {
              const t = `rejected (reason=${e.value.reason})`;
              return {
                detail: t,
                error: e.value.reason.includes("Failed to find tool call context") ? new Error(r(t)) : new eW(r(t))
              };
            }
          case "noSpace":
            {
              const e = "No space left on device";
              return {
                detail: e,
                error: new Xz(Ez.BAD_USER_DEVICE_STATE, {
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
      async function Hbe(e, {
        imageBytes: t,
        mimeType: r
      }) {
        return Buffer.from((await VV(e, t, {
          mimeType: r ?? "image/png",
          source: "generate_image"
        })).data).toString("base64");
      }
      async function Kbe(e, t, r) {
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
            const n = kr.extname(e);
            return `${n.length > 0 ? e.slice(0, -n.length) : e}${r}`;
          }(Gbe(s), i),
          u = zbe({
            projectFolder: n,
            filename: l,
            artifactsFolder: a
          }),
          d = Buffer.from(jbe(o), "base64"),
          p = Ebe(u, r.privacyMode ?? Vc.Y.UNSPECIFIED, "output_path"),
          m = await t.execute(e, new qH.hY({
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
        if (fbe.increment(e, 1, {
          result: h,
          location: c,
          operation: f.operation,
          is_readonly: f.isReadonly
        }), "success" !== m.result.case) {
          if ("permissionDenied" === m.result.case && m.result.value.isReadonly) return new W.k4({
            result: {
              case: "error",
              value: new W.Ly({
                error: Nz
              })
            }
          });
          const t = m.result.case ?? "undefined",
            r = Wbe(m.result, "image");
          throw hbe.error(e, "[generate-image] write failed", {
            outputPath: p,
            resultCase: t,
            error: r.detail
          }), r.error;
        }
        hbe.info(e, "[generate-image] write success", {
          outputPath: p,
          size: d.length
        });
        const g = a ? "" : await Hbe(e, {
          imageBytes: d,
          mimeType: i
        });
        return new W.k4({
          result: {
            case: "success",
            value: new W.gS({
              filePath: u,
              imageData: g
            })
          }
        });
      }