var Yqe = function (e, t, r) {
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
        Vqe = function (e) {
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
      const Kqe = (0, et.Pu)("agent.tools.str_replace.total", {
          description: "Total str-replace operations",
          labelNames: []
        }),
        Zqe = (0, et.Pu)("agent.tools.str_replace.success", {
          description: "Successful str-replace operations",
          labelNames: []
        }),
        Xqe = (0, et.Pu)("agent.tools.str_replace.error", {
          description: "Failed str-replace operations",
          labelNames: ["error_type"]
        }),
        Qqe = (0, et.v5)("agent.tools.str_replace.latency_ms", {
          description: "Latency of str-replace operations in milliseconds",
          labelNames: []
        }),
        eje = (0, et.Pu)("agent.tools.str_replace.whitespace_insensitive", {
          description: "Number of times whitespace-insensitive fallback was used",
          labelNames: []
        }),
        tje = (0, et.v5)("agent.tools.str_replace.lines_modified", {
          description: "Number of lines modified in str-replace operations",
          labelNames: []
        });
      function rje(e) {
        return new X.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      const nje = ys.Ik({
          path: ys.Yj().describe("The absolute path to the file to modify"),
          old_string: ys.Yj().describe("The text to replace"),
          new_string: ys.Yj().describe("The text to replace it with (must be different from old_string)"),
          replace_all: ys.zM().optional().describe("Replace all occurrences of old_string (default false)")
        }),
        oje = ys.Ik({
          file_path: ys.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
          old_string: ys.Yj().describe("The text to replace"),
          new_string: ys.Yj().describe("The text to replace it with (must be different from old_string)"),
          replace_all: ys.zM().optional().describe("Replace all occurences of old_string (default false)").default(!1)
        });
      const sje = (e, t, r, n, o, s, i) => {
        const a = C$e,
          l = function (e) {
            if ("dsv3-1018" === e) return "search_replace";
            return "StrReplace";
          }(o),
          c = "dsv3-1018" === o ? oje : nje;
        const u = "dsv3-1018" === o ? {
          path: "file_path",
          streamField: "new_string",
          fileOperationLockManager: r
        } : {
          path: "path",
          streamField: "new_string",
          fileOperationLockManager: r
        };
        return OY("STR_REPLACE", {
          name: l,
          descriptionGenerator: e => function (e, t, r) {
            switch (e) {
              case "cursor-0226":
                return "Performs exact string replacements in files.";
              case "dsv3-1018":
                return "Performs exact string replacements in files.\n\nUsage:\n- When editing text, ensure you preserve the exact indentation (tabs/spaces) as it appears before.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- Only use emojis if the user explicitly requests it. Avoid adding emojis to files unless asked.\n- The edit will FAIL if old_string is not unique in the file. Either provide a larger string with more surrounding context to make it unique or use replace_all to change every instance of old_string.\n- Use replace_all for replacing and renaming strings across the file. This parameter is useful if you want to rename a variable for instance.\n- To create or overwrite a file, you should prefer the write tool.";
              default:
                {
                  const e = oY(t, "WRITE");
                  return `Performs exact string replacements in files.\n\nUsage:\n- When editing text, ensure you preserve the exact indentation (tabs/spaces) as it appears before.\n- Only use emojis if the user explicitly requests it. Avoid adding emojis to files unless asked.\n- The edit will FAIL if old_string is not unique in the file. Either provide a larger string with more surrounding context to make it unique or use replace_all to change every instance of old_string.${r?.isComposer15 ? "\n- The edit will FAIL if path isn’t given as the first argument. Always provide path first." : ""}\n- Use replace_all for replacing and renaming strings across the file. This parameter is useful if you want to rename a variable for instance.\n- Optional parameter: replace_all (boolean, default false) — if true, replaces all occurrences of old_string in the file.\n\nIf you want to create a new file, use the ${e} tool instead.`;
                }
            }
          }(o, e.allTools, s),
          parameters: c,
          execute: E$e(c, async (r, o, s, a) => {
            const l = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const c = Yqe(l, (0, ph.VI)(r.withName("strReplaceExecute")), !1),
                u = performance.now();
              let d = !1,
                p = 0;
              Kqe.increment(c.ctx, 1);
              const h = "path" in s ? s.path : s.file_path,
                m = new Rx.g$({
                  path: h,
                  streamContent: s.new_string
                }),
                f = new Rx.T6({
                  args: m,
                  result: void 0
                }),
                g = await o.executeToolCall(c.ctx, rje(f), a.toolCallId, async r => {
                  const o = await R$e(r, e, h, async (e, r) => {
                    try {
                      const n = H$e(e, {
                        formattingOptions: t,
                        contentsBeforeEdit: r,
                        eolSequence: "\n",
                        edit: {
                          old_string: s.old_string,
                          new_string: s.new_string,
                          replace_all: s.replace_all
                        },
                        includeLineNumbers: !0 !== s.replace_all,
                        multiFile: !1,
                        useWhitespaceInsensitiveFallback: !0
                      });
                      d = n.usedWhitespaceInsensitive, d && eje.increment(e, 1);
                      const {
                        diffString: o,
                        linesAdded: a,
                        linesRemoved: l
                      } = await W$e({
                        original: r,
                        new: n.contentsAfterEdit,
                        filePath: h,
                        fileChangeType: "modified",
                        skip: i?.omitEditDiffString
                      });
                      p = a + l;
                      const c = function (e, t, r) {
                        return t ? `${r} ${1 === r ? "occurrence" : "occurrences"} in file ${e} ${1 === r ? "has" : "have"} been updated.` : `The file ${e} has been updated.`;
                      }(h, s.replace_all, n.occurrencesModified);
                      return {
                        modified: n.contentsAfterEdit,
                        edit: {
                          resultForModel: c,
                          linesAdded: a,
                          linesRemoved: l,
                          diffString: o
                        }
                      };
                    } catch (t) {
                      let r = "unknown";
                      throw t instanceof n$e ? r = "string_not_found" : t instanceof o$e ? r = "ambiguous_string" : t instanceof s$e ? r = "empty_string" : t instanceof i$e && (r = "identical_strings"), Xqe.increment(e, 1, {
                        error_type: r
                      }), t;
                    }
                  }, a, n);
                  return A$e(r, h, o, {
                    omitBeforeAfterFileStates: i?.omitEditBeforeAfterFileStates
                  });
                }, e => rje(new Rx.T6({
                  ...f,
                  result: e
                })), a.hookContextCollector),
                y = performance.now() - u;
              return Qqe.histogram(c.ctx, y), "success" === g.result.case && (Zqe.increment(c.ctx, 1), tje.histogram(c.ctx, p)), g;
            } catch (e) {
              l.error = e, l.hasError = !0;
            } finally {
              Vqe(l);
            }
          }, _$e(new Rx.T6()), u),
          render: a,
          serializeError: T$e
        });
      };
      const ije = /(^\/(?:Users|home)\/[^/]+\/\.cursor\/)worktries(?=\/|$)/g;
      function aje(e) {
        return e.replace(ije, "$1worktrees");
      }
      var lje = function (e, t, r) {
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
        cje = function (e) {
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
      const uje = ys.Ik({
          path: ys.Yj().describe("The absolute path to the file to modify"),
          contents: ys.Yj().describe("The contents to write to the file")
        }),
        dje = ys.Ik({
          file_path: ys.Yj().describe("The path to the file to modify. Always specify the target file as the first argument. You can use either a relative path in the workspace or an absolute path."),
          contents: ys.Yj().describe("The contents of the file to write")
        }),
        pje = (e, t, r, n, o, s) => {
          const i = e.get(GW._As),
            a = async (t, n, o, a) => {
              const l = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const c = lje(l, (0, ph.VI)(t.withName("writeExecute")), !1),
                  u = aje("file_path" in o ? o.file_path : o.path),
                  d = o.contents,
                  p = new Rx.g$({
                    path: u,
                    streamContent: d
                  }),
                  h = new Rx.T6({
                    args: p,
                    result: void 0
                  });
                return await n.executeToolCall(c.ctx, _$e(h), a.toolCallId, async t => {
                  const n = new mG.a2({
                      path: u,
                      toolCallId: a.toolCallId
                    }),
                    l = _Y(`${a.toolCallId}-read`),
                    c = await i.execute(t, n, {
                      execId: l,
                      hookContextCollector: a.hookContextCollector
                    });
                  if (void 0 === c.result.case) throw new DY({
                    error: "Unknown error",
                    clientVisibleErrorMessage: "Unknown error",
                    modelVisibleErrorMessage: "Unknown error"
                  });
                  let d;
                  switch (c.result.case) {
                    case "success":
                      if ("content" !== c.result.value.output.case) throw new U$e("File is not a text file (binary data)", "File is not a text file (binary data)");
                      d = c.result.value.output.value;
                      break;
                    case "fileNotFound":
                      d = void 0;
                      break;
                    case "permissionDenied":
                      {
                        const e = c.result.value,
                          t = e.path.length > 0 ? e.path : u;
                        throw new N$e(t, `Read permission denied: ${t}`, `Read permission denied: ${t}`);
                      }
                    case "error":
                      throw new DY({
                        error: c.result.value.error,
                        clientVisibleErrorMessage: c.result.value.error,
                        modelVisibleErrorMessage: c.result.value.error
                      });
                    case "rejected":
                      throw new L$e(u, c.result.value.reason, c.result.value.reason);
                    case "invalidFile":
                      throw new D$e(u, c.result.value.reason);
                    default:
                      c.result;
                      throw new Error(`Unhandled readResult.result: ${String(c.result)}`);
                  }
                  const {
                      diffString: p,
                      linesAdded: h,
                      linesRemoved: m
                    } = await W$e({
                      original: d ?? "",
                      new: o.contents,
                      filePath: u,
                      fileChangeType: void 0 === d ? "added" : "modified",
                      skip: s?.omitEditDiffString
                    }),
                    f = `Wrote contents to ${u}`,
                    g = await q$e(t, e, u, o.contents, {
                      resultForModel: f,
                      linesAdded: h,
                      linesRemoved: m,
                      diffString: p,
                      originalContent: d
                    }, a, r);
                  return A$e(t, u, g, {
                    omitBeforeAfterFileStates: s?.omitEditBeforeAfterFileStates
                  });
                }, e => _$e(new Rx.T6({
                  ...h,
                  result: e
                })), a.hookContextCollector);
              } catch (e) {
                l.error = e, l.hasError = !0;
              } finally {
                cje(l);
              }
            },
            l = C$e,
            c = "dsv3-1018" === n ? "write" : "Write";
          if ("dsv3-1018" === n) return OY("WRITE", {
            name: c,
            descriptionGenerator: e => "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- If this is an existing file, you MUST use the read_file tool first to read the file's contents.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.",
            parameters: dje,
            execute: E$e(dje, a, _$e(new Rx.T6()), {
              path: "file_path",
              streamField: "contents",
              fileOperationLockManager: t
            }),
            render: l,
            serializeError: T$e
          });
          return OY("WRITE", {
            name: c,
            descriptionGenerator: e => "cursor-0226" === n ? "Writes a file to the local filesystem." : o?.isComposer15 ? "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- If this is an existing file, you MUST use the read_file tool first to read the file's contents.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.\n- The write will FAIL if path isn’t given as the first argument. Always provide path first." : "Writes a file to the local filesystem.\n\nUsage:\n- This tool will overwrite the existing file if there is one at the provided path.\n- ALWAYS prefer editing existing files in the codebase. NEVER write new files unless explicitly required.\n- NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.",
            parameters: uje,
            execute: E$e(uje, a, _$e(new Rx.T6()), {
              path: "path",
              streamField: "contents",
              fileOperationLockManager: t
            }),
            render: l,
            serializeError: T$e
          });
        };
      "function" == typeof SuppressedError && SuppressedError;
      Error;
      ys.Ik({
        url: ys.Yj().describe("The URL to fetch")
      });
      var hje = function (e, t, r) {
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
        mje = function (e) {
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
      const fje = (0, dt.h)("agent/tools/generate-image"),
        gje = (0, et.Pu)("agent.tools.generate_image.write_result", {
          description: "Generate image write results by case and location",
          labelNames: ["result", "location", "operation", "is_readonly"]
        }),
        yje = (0, et.Pu)("agent.tools.generate_image.abort", {
          description: "Generate image aborts by phase and normalized reason",
          labelNames: ["phase", "abort_reason_type"]
        }),
        vje = (0, et.Pu)("agent.tools.generate_image.execute.finished", {
          description: "Generate image tool execute outcomes",
          labelNames: ["outcome"]
        }),
        wje = (0, et.Pu)("agent.tools.generate_image.execute.error", {
          description: "Generate image tool execute failures by stage",
          labelNames: ["stage"]
        }),
        bje = (0, et.v5)("agent.tools.generate_image.execute.duration_ms", {
          description: "End-to-end generate image execute latency in milliseconds",
          labelNames: ["outcome"]
        }),
        _je = (0, et.Pu)("agent.tools.generate_image.render.finished", {
          description: "Generate image tool render outcomes",
          labelNames: ["outcome"]
        }),
        Sje = (0, et.Pu)("agent.tools.generate_image.short_prompt", {
          description: "Generate image invocations where the description was rejected as too short or suspicious",
          labelNames: ["word_count"]
        });
      function xje(e, t) {
        wje.increment(e, 1, {
          stage: t
        });
      }
      function kje(e, t) {
        vje.increment(e, 1, {
          outcome: t
        });
      }
      function Tje(e) {
        const t = e.abortReasonName ?? "",
          r = `${e.abortReasonName ?? ""} ${e.abortReasonMessage ?? ""}`.toLowerCase();
        return "ToolCallAbortedError" === t || /user|cancel|cancelled|canceled/.test(r) ? "user_abort" : /disconnect|connection|socket|client closed|broken pipe|econnreset/.test(r) ? "client_disconnect" : /timeout|timed out|deadline|etimedout/.test(r) ? "request_timeout" : "internal_error";
      }
      function Eje(e, t, r) {
        return rr(t, Vt.PATH) ? nr(r) : e;
      }
      function Cje(e = 2) {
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
      function Ije(e) {
        return new X.Dm_({
          tool: {
            case: "generateImageToolCall",
            value: e
          }
        });
      }
      const Aje = ys.Ik({
        description: ys.Yj().describe("A detailed description of the image."),
        filename: ys.Yj().optional().describe("Optional filename for the generated image (e.g., 'diagram.png'). Do not include a directory path - the tool automatically handles where to save and how to display the image. If not provided, a timestamped filename will be generated."),
        reference_image_paths: ys.YO(ys.Yj()).optional().describe("Optional array of file paths to reference images as additional inputs."),
        aspect_ratio: ys.k5(["1:1", "4:3", "3:4", "16:9", "9:16"]).optional().describe('Optional aspect ratio for the generated image. Supported values are "1:1", "4:3", "3:4", "16:9", and "9:16".')
      });
      function Pje(e) {
        switch (xn.extname(e).toLowerCase()) {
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
      const Mje = e => `Successfully generated image at: ${e}\nAlways use this absolute path when referring to the image. Do not repeat this image as a Markdown reference; it is already displayed to the user.`;
      const Rje = "moderation_blocked";
      function Oje(e) {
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
        const o = n.data.error;
        let s, i;
        const a = o.provider?.body;
        if (void 0 !== a) {
          const e = (() => {
              try {
                return JSON.parse(a);
              } catch {
                return;
              }
            })(),
            t = r.safeParse(e);
          t.success && (s = t.data.error?.code?.trim(), i = t.data.error?.message?.trim());
        }
        const l = o.reason?.trim();
        return {
          code: s && s.length > 0 ? s : void 0,
          reason: l && l.length > 0 ? l : void 0,
          message: i && i.length > 0 ? i : o.message && o.message.trim().length > 0 ? o.message.trim() : void 0
        };
      }
      function Dje(e) {
        if (e instanceof Error && "ImageGenerationContentSafetyError" === e.name) return !0;
        if ("object" != typeof e || null === e) return !1;
        const t = e,
          r = Oje(t.response?.data);
        return r.code === Rje || r.reason === Rje || void 0 !== t.cause && Dje(t.cause);
      }
      const Nje = "The image provider blocked this request under its content policy. This often happens when the description names trademarked characters, brands, or real people. Try describing the subject in your own words instead.";
      function Fje(e) {
        if (Dje(e)) return Nje;
        const t = Lje(e);
        return void 0 === t ? Bje(e) : 429 === t ? `The image provider is rate limiting requests right now (status ${t}). Try again in a moment.` : t >= 400 && t < 500 ? "Unable to generate an image from this description. Try rewording it." : `The image provider is temporarily unavailable (status ${t}). Try again in a moment.`;
      }
      function Lje(e) {
        if ("object" != typeof e || null === e) return;
        const t = e;
        return "number" == typeof t.response?.status ? t.response.status : void 0 !== t.cause ? Lje(t.cause) : void 0;
      }
      function Uje(e) {
        if ("object" != typeof e || null === e) return;
        const t = e,
          r = "number" == typeof t.response?.status ? t.response.status : void 0,
          n = "string" == typeof t.response?.statusText ? t.response.statusText : void 0,
          o = t.response?.data,
          s = function (e) {
            const {
              message: t,
              code: r
            } = Oje(e);
            if (void 0 === t && void 0 === r) return;
            return `${void 0 !== t ? t : "Image generation request rejected by provider"}${void 0 !== r ? ` (code=${r})` : ""}`;
          }(o);
        if (void 0 !== r || void 0 !== s) {
          const e = [];
          return void 0 !== r && e.push(n && n.trim().length > 0 ? `status=${r} ${n}` : `status=${r}`), void 0 !== s && e.push(`provider_error=${s}`), e.join(", ");
        }
        return void 0 !== t.cause ? Uje(t.cause) : void 0;
      }
      function Bje(e) {
        return e instanceof Error ? e.message : String(e);
      }
      function $je(e) {
        const t = Bje(e),
          r = Uje(e);
        return r ? t.includes(r) ? t : `${t}. ${r}` : t;
      }
      function qje(e) {
        return 400 === e ? cY.INVALID_ARGS : cY.PROVIDER_ERROR;
      }
      function jje() {
        return new FY(cY.CONTENT_REFUSED, {
          clientVisibleErrorMessage: Nje,
          modelVisibleErrorMessage: Nje,
          error: Nje
        });
      }
      async function Jje(e, t, r, n, o) {
        if (0 === r.length) return [];
        return (await Promise.all(r.map(async r => {
          try {
            return ((t, r) => {
              const n = Eje(t, o, "image_path");
              if ("success" !== r.result.case) return fje.warn(e, "[generate-image] ref image read failed", {
                imagePath: n
              }), null;
              const s = r.result.value.output;
              return "data" === s.case && s.value && 0 !== s.value.length ? (fje.info(e, "[generate-image] ref image read success", {
                imagePath: n,
                dataLength: s.value.length
              }), {
                data: Buffer.from(s.value).toString("base64"),
                mimeType: Pje(t)
              }) : (fje.warn(e, "[generate-image] ref image read empty", {
                imagePath: n
              }), null);
            })(r, await t.execute(e, new mG.a2({
              path: r,
              toolCallId: n
            })));
          } catch (t) {
            const n = Eje(r, o, "image_path");
            return fje.error(e, "[generate-image] ref image read failed", {
              imagePath: n,
              error: t instanceof Error ? t.message : String(t)
            }), null;
          }
        }))).filter(e => null !== e);
      }
      function zje(e) {
        return e.includes(",") ? e.split(",")[1] : e;
      }
      function Hje(e) {
        return xn.basename((0, P8.oL)(e));
      }
      function Wje(e) {
        const {
          projectFolder: t,
          filename: r,
          artifactsFolder: n
        } = e;
        return n ? xn.join(n, "assets", r) : xn.join(t, "assets", r);
      }
      function Gje(e, t) {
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
                error: new BY(r(t))
              };
            }
          case "rejected":
            {
              const t = `rejected (reason=${e.value.reason})`;
              return {
                detail: t,
                error: e.value.reason.includes("Failed to find tool call context") ? new Error(r(t)) : new UY(r(t))
              };
            }
          case "noSpace":
            {
              const e = "No space left on device";
              return {
                detail: e,
                error: new FY(cY.BAD_USER_DEVICE_STATE, {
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
      async function Yje(e, {
        imageBytes: t,
        mimeType: r
      }) {
        return Buffer.from((await aQ(e, t, {
          mimeType: r ?? "image/png",
          source: "generate_image"
        })).data).toString("base64");
      }
      async function Vje(e, t, r) {
        const {
            projectFolder: n,
            filePath: o,
            imageData: s,
            mimeType: i,
            artifactsFolder: a
          } = r,
          l = a ? "artifacts" : "project",
          c = function (e, t) {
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
            const n = xn.extname(e);
            return `${n.length > 0 ? e.slice(0, -n.length) : e}${r}`;
          }(Hje(o), i),
          u = Wje({
            projectFolder: n,
            filename: c,
            artifactsFolder: a
          }),
          d = Buffer.from(zje(s), "base64"),
          p = Eje(u, r.privacyMode ?? bd.UNSPECIFIED, "output_path"),
          h = await t.execute(e, new tG.hY({
            path: u,
            fileBytes: new Uint8Array(d),
            returnFileContentAfterWrite: !1
          })),
          m = h.result.case ?? "undefined",
          f = function (e) {
            return "permissionDenied" !== e.result.case ? {
              operation: "n/a",
              isReadonly: "n/a"
            } : {
              operation: e.result.value.operation || "unknown",
              isReadonly: e.result.value.isReadonly ? "true" : "false"
            };
          }(h);
        if (gje.increment(e, 1, {
          result: m,
          location: l,
          operation: f.operation,
          is_readonly: f.isReadonly
        }), "success" !== h.result.case) {
          if ("permissionDenied" === h.result.case && h.result.value.isReadonly) return new F.k4({
            result: {
              case: "error",
              value: new F.Ly({
                error: SY
              })
            }
          });
          const t = h.result.case ?? "undefined",
            r = Gje(h.result, "image");
          throw fje.error(e, "[generate-image] write failed", {
            outputPath: p,
            resultCase: t,
            error: r.detail
          }), r.error;
        }
        fje.info(e, "[generate-image] write success", {
          outputPath: p,
          size: d.length
        });
        const g = a ? "" : await Yje(e, {
          imageBytes: d,
          mimeType: i
        });
        return new F.k4({
          result: {
            case: "success",
            value: new F.gS({
              filePath: u,
              imageData: g
            })
          }
        });
      }