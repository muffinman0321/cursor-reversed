const xwe = ys.Ik({
        file_paths: ys.YO(ys.Yj()).min(1).optional().describe("File paths to get AI attribution for. Use repository-relative git paths (for example: backend/server/src/app.ts), not absolute workspace paths."),
        start_line: ys.ai().int().positive().optional().describe("Optional start line (1-indexed). If not provided, gets AI attribution for entire file. Applies to all files."),
        end_line: ys.ai().int().positive().optional().describe("Optional end line (1-indexed). If not provided, gets AI attribution to end of file. Applies to all files."),
        commit_hashes: ys.YO(ys.Yj()).min(1).optional().describe("Commit hashes to get AI attribution for. Returns AI conversation summaries for each commit."),
        output_mode: ys.k5(["summary", "detailed"]).optional().describe('Controls output shape and verbosity. Use "summary" for conversation-level rollups and "detailed" for per-commit/per-range output.'),
        max_commits: ys.ai().int().positive().max(200).optional().describe("Optional cap on commits returned after filtering/de-duplication. Must be between 1 and 200."),
        include_line_ranges: ys.zM().optional().describe("When false, omit detailed line ranges from attribution output.")
      }).refine(e => {
        const t = (e.file_paths?.length ?? 0) > 0,
          r = (e.commit_hashes?.length ?? 0) > 0;
        return t || r;
      }, {
        message: "Either file_paths or commit_hashes must be provided"
      });
      const Ewe = (e, t, r) => {
        const n = r?.projectFolder,
          s = r?.osPlatform,
          o = r?.resourceAccessor,
          i = function (e) {
            switch (e) {
              case "dsv3-1018":
                return "code_lineage";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "CodeLineage";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(t);
        return Vz("CODE_LINEAGE", {
          name: i,
          descriptionGenerator: e => 'Trace how code was built with AI for files and commits.\n\nTreat this as git blame for AI-built changes: it reveals which conversations produced the code, why it was implemented a certain way, what alternatives were considered, and the intent behind decisions.\n\nWhen to use this tool:\n- The user asks about a file, module, or area of code and wants to understand it deeply -- use this alongside reading the file to add context about how and why it was built.\n- Questions about history, evolution, or recent changes to code (e.g. "tell me about this file", "what\'s changed here recently", "how has this evolved"). For concept-level questions without a specific file (e.g. "how has plan mode evolved?"), first find the relevant files, then use this tool on them.\n- Questions about authorship or decision-making (e.g. "who wrote this", "why is it done this way", "what tradeoffs were made").\n- Before planning changes to existing code, to understand the intent behind the current implementation and avoid undoing deliberate design decisions.\n- When used during planning, surface deliberate design decisions, past reversions, and intentional tradeoffs as constraints. Explain how the proposed changes relate to those prior decisions.\n\nOutput includes conversation context depth:\n- Conversation title / tldr / overview / summary bullets\n- Models used across the conversation and commit-linked sections\n\nQuery shape policy:\n- File-first (`file_paths`) when the user anchor is code location. Always pass repository-relative git paths (for example `backend/server/src/app.ts`), not absolute workspace paths like `/Users/.../projects/repo/backend/server/src/app.ts`.\n- Commit-first (`commit_hashes`) when the user anchor is a change event or narrative.\n- Use both when both anchors are known (high precision, less noise).\n- Use `file_paths` to compare a bounded set of files; use `commit_hashes` for stack/series narrative.\n- For `file_paths`, pass repository-relative git paths (for example, paths shown in `git diff`), not absolute local filesystem paths.\n\nOutput strategy:\n- Start with `output_mode: "summary"` + modest `max_commits`.\n- Pivot to `output_mode: "detailed"` with line ranges once a target section is identified.\n- If file query is empty but activity is expected, pivot to commit query.\n- If commit query is noisy, add file filters.\n\nTranscript fallback:\n- If transcript pointers/context are available and you need deeper decision narrative, inspect transcript snippets after this tool (read in chunks, do not read entire transcript files at once).\n\nReturns commit history with conversation-linked lineage details suitable for code archaeology and implementation-intent analysis.\n',
          parameters: xwe,
          execute: iW(xwe, async (t, r, i, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = vwe(c, (0, Ju.VI)(t.withName("aiAttributionExecute")), !1),
                u = i.file_paths,
                d = u?.map(e => function (e, t, r) {
                  const n = e.trim();
                  if (0 === n.length) return n;
                  const s = !0 === r?.toLowerCase().includes("windows") ? kr.win32 : kr.posix;
                  let o = n;
                  if (void 0 !== t && Swe(n) && Swe(t)) {
                    const e = s.relative(t, n);
                    !e.startsWith("..") && !Swe(e) && e.length > 0 && (o = e);
                  }
                  const i = o.replace(/\\/g, "/");
                  return Swe(i) ? i : i.replace(/^\.\//, "").replace(/^\/+/, "");
                }(e, n, s)) ?? [],
                p = i.commit_hashes,
                m = i.output_mode ?? "summary",
                h = i.max_commits ?? 15,
                f = i.include_line_ranges ?? "detailed" === m,
                g = new um.Fw({
                  filePaths: d,
                  startLine: i.start_line,
                  endLine: i.end_line,
                  commitHashes: p ?? [],
                  outputMode: m,
                  maxCommits: h,
                  includeLineRanges: f
                }),
                y = new um.ex({
                  args: g,
                  result: void 0
                }),
                w = await r.executeToolCall(l.ctx, kwe(y), a.toolCallId, async t => {
                  try {
                    bwe.info(t, "[ai-attribution] fetching attribution", {
                      filePaths: u,
                      normalizedFilePaths: d,
                      startLine: i.start_line,
                      endLine: i.end_line,
                      commitHashes: p,
                      outputMode: m,
                      maxCommits: h,
                      includeLineRanges: f
                    });
                    const r = await e(t, {
                        filePaths: d,
                        startLine: i.start_line,
                        endLine: i.end_line,
                        commitHashes: p,
                        outputMode: m,
                        maxCommits: h,
                        includeLineRanges: f
                      }),
                      c = Buffer.byteLength(r, "utf8");
                    let l;
                    return bwe.info(t, "[ai-attribution] attribution fetched successfully", {
                      filePathsCount: u?.length,
                      commitHashesCount: p?.length,
                      attributionLength: r.length,
                      contentBytes: c
                    }), n && o && c > 2e4 && (l = await (0, XQ.bI)(t, o.get(DG.Lnu), {
                      content: r,
                      projectDir: n,
                      osPlatform: s,
                      toolCallId: a.toolCallId
                    })), new um.Zc({
                      result: {
                        case: "success",
                        value: new um.v({
                          attributionText: r,
                          outputLocation: l
                        })
                      }
                    });
                  } catch (e) {
                    const r = e instanceof Error ? e.message : String(e);
                    return bwe.error(t, "[ai-attribution] failed to fetch attribution", {
                      filePathsCount: u?.length,
                      commitHashesCount: p?.length,
                      error: r
                    }), new um.Zc({
                      result: {
                        case: "error",
                        value: new um.qL({
                          error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                        })
                      }
                    });
                  }
                }, e => kwe(new um.ex({
                  ...y,
                  result: e
                })));
              return w;
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              _we(c);
            }
          }, kwe(new um.ex())),
          render: async (e, t, r) => {
            if ("success" === t.result.case) {
              const e = t.result.value;
              if (e.outputLocation) return sc((0, XQ.cW)(e.outputLocation, {
                leadText: "AI attribution output"
              }));
            }
            return sc(function (e) {
              switch (e.result.case) {
                case "success":
                  return e.result.value.attributionText;
                case "error":
                  return `Failed to get AI attribution: ${e.result.value.error}`;
                case void 0:
                  return "An unknown error occurred.";
              }
            }(t));
          },
          serializeError: e => kwe(new um.ex({
            result: new um.Zc({
              result: {
                case: "error",
                value: new um.qL({
                  error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                })
              }
            })
          }))
        });
      };
      var Iwe = r(81001);
      class Twe {
        constructor(e) {
          this.buffer = [], this.closed = !1, this.waiters = [], this.consume(e);
        }
        async consume(e) {
          try {
            for await (const t of e) {
              this.buffer.push(t);
              const e = this.waiters;
              this.waiters = [];
              for (const t of e) t();
            }
          } catch (e) {
            this.error = e instanceof Error ? e : new Error(String(e));
          } finally {
            this.closed = !0;
            const e = this.waiters;
            this.waiters = [];
            for (const t of e) t();
          }
        }
        async *[Symbol.asyncIterator]() {
          let e = 0;
          for (;;) {
            for (; e < this.buffer.length;) yield this.buffer[e], e++;
            if (this.closed) {
              if (void 0 !== this.error) throw this.error;
              return;
            }
            await new Promise(e => {
              this.waiters.push(e);
            });
          }
        }
      }
      const Cwe = require("piscina");
      function Pwe(e, t) {
        const r = kr.dirname((0, bH.fileURLToPath)(e));
        if (br.existsSync(kr.join(r, `${t}.ts`))) return {
          dir: r,
          extension: "ts"
        };
        if (br.existsSync(kr.join(r, `${t}.js`))) return {
          dir: r,
          extension: "js"
        };
        const n = process.argv[1];
        if (n) {
          const e = kr.dirname(n);
          if (br.existsSync(kr.join(e, `${t}.js`))) return {
            dir: e,
            extension: "js"
          };
        }
        return {
          dir: r,
          extension: "js"
        };
      }
      var Awe = r(75261);
      function Rwe(e, t) {
        return "/dev/null" === e ? e : `${t}/${e}`;
      }
      const Mwe = [".md", ".markdown", ".mdown", ".mkd", ".mkdn", ".mdx"],
        Jwe = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
      function Owe(e) {
        return function (e) {
          const t = e.trim().toLowerCase();
          return Mwe.some(e => t.endsWith(e));
        }(e) || function (e) {
          return Jwe.test(e.trim().replace(/\\/g, "/"));
        }(e);
      }
      const Bwe = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
      const Dwe = new RegExp(`^${qwe = "/cursor/stores", qwe.replace(/^\/+/, "").replace(/\/+$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/(?:user|automation)/canvases/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`);
      var qwe;
      const Nwe = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i;
      var Fwe = r(76576),
        Uwe = r(91448),
        Lwe = r(26885);
      const $we = Symbol("canvasPostEditDiagnosticsTimeout"),
        jwe = /[\s\u0000-\u001F\u007F]+/g;
      async function Gwe(e, t, r, n, s) {
        let o;
        const i = new Promise(e => {
          o = setTimeout(() => e($we), n);
        });
        try {
          const n = await Promise.race([t.execute(e, new Uwe.yN({
            path: r,
            toolCallId: s
          })), i]);
          if (n === $we) return "Canvas validation timed out; if this save targeted a canvas, re-save the file to confirm its status and path.";
          let o;
          if ("success" === n.result.case) {
            const {
                path: e,
                diagnostics: t
              } = n.result.value,
              r = t.filter(e => e.severity === Lwe.h_.ERROR || e.severity === Lwe.h_.WARNING);
            o = 0 === r.length ? "Canvas TypeScript check: no errors." : function (e, t) {
              const r = [`Canvas TypeScript check: ${t.length} issue${t.length > 1 ? "s" : ""} in ${e}:`];
              for (const e of t) {
                const t = e.severity === Lwe.h_.WARNING ? "WARNING" : "ERROR",
                  n = e.range?.start?.line ?? 0,
                  s = e.range?.start?.column ?? 0,
                  o = e.source ? ` (${e.source})` : "";
                r.push(`  [${t}] L${n}:${s} - ${e.message}${o}`);
              }
              return r.join("\n");
            }(e, r);
          }
          const a = function (e, t) {
            const r = zwe(e.saveState, 100);
            if (void 0 === r) return;
            const n = zwe(e.title, 200),
              s = zwe(e.saveDetail, 500);
            switch (r) {
              case "pending":
                {
                  const r = ["Canvas save accepted: validation passed; the canvas publishes asynchronously."];
                  void 0 !== n && r.push(`Canvas title: ${n}`);
                  const o = (0, Fwe.wz)(e.canvasId ?? "");
                  return o.ok && r.push(`Canvas path: ${function (e, t) {
                    const r = kr.posix.resolve(e);
                    for (const e of pV.ur) if (r === (0, Fwe.vP)(e, t)) return r;
                    return (0, Fwe.Up)(t);
                  }(t, o.value)}`), void 0 !== s && r.push(`Canvas note: ${s}`), r.join("\n");
                }
              case "invalid_path":
                return void 0 === s ? "Canvas not saved: this is not a valid canvas save path; nothing was published." : `Canvas not saved: ${s}`;
              case "unavailable":
                return void 0 === s ? "Canvas not saved: the user agent store is unavailable; nothing was published." : `Canvas not saved: ${s}`;
              case "too_large":
                return void 0 === s ? "Canvas not saved: the canvas source exceeds the size limit; nothing was published." : `Canvas not saved: ${s}`;
              case "typecheck_failed":
                return void 0 === s ? "Canvas not saved: the type check failed; nothing was published." : `Canvas not saved: ${s}`;
              case "compile_failed":
                return void 0 === s ? "Canvas not saved: the canvas failed to compile; nothing was published." : `Canvas not saved: ${s}`;
              default:
                return `Canvas save state: ${r}.${void 0 === s ? "" : ` ${s}`}`;
            }
          }(n, r);
          return void 0 === o ? a : void 0 === a ? o : `${o}\n\n${a}`;
        } catch {
          return;
        } finally {
          void 0 !== o && clearTimeout(o);
        }
      }
      function zwe(e, t) {
        const r = e?.replace(jwe, " ").trim();
        if (void 0 !== r && 0 !== r.length) return r.length > t ? `${r.slice(0, t)}…` : r;
      }
      const Wwe = (0, pe.h)("@anysphere/agent"),
        Hwe = (0, te.Pu)("agent.store.eager_barrier", {
          description: "Eager same-result agent-store conflict barrier outcomes."
        });
      function Kwe(e, t) {
        try {
          Hwe.increment(e, 1, {
            outcome: t
          });
        } catch (t) {
          Wwe.warn(e, "Eager store conflict barrier telemetry failed", {
            error: t
          });
        }
      }
      async function Vwe(e, t, r, n, s, o) {
        const i = await async function (e, t, r, n, s) {
          if (!function (e) {
            const t = function (e) {
              const t = [];
              for (const r of e.replace(/\\/g, "/").split("/")) "" !== r && "." !== r && (".." !== r ? t.push(r) : t.pop());
              return t.join("/");
            }(e);
            return Bwe.test(t) || Dwe.test(t) || Nwe.test(t);
          }(r)) return n;
          let o;
          try {
            o = t.get(DG.sOX);
          } catch {
            return n;
          }
          if (void 0 === o) return n;
          const i = await Gwe(e, o, r, Ku(e), s);
          if (void 0 === i) return n;
          return `${n}\n\n${i}`;
        }(e, t, r, n, s);
        return !0 !== o?.enableAgentStoreConflictNotices ? i : await async function (e) {
          const {
              ctx: t,
              resourceAccessor: r,
              path: n,
              resultForModel: s
            } = e,
            o = e.writeBarrierTimeoutMs ?? 2e3,
            i = Math.max(0, e.forceGraceTimeoutMs ?? o),
            a = o > 0 ? o + i : 0,
            c = performance.now();
          let l = !1;
          const u = t => {
            if (!l) {
              l = !0;
              try {
                e.onWriteBarrier?.({
                  durationMs: performance.now() - c,
                  outcome: t
                });
              } catch {}
            }
          };
          let d;
          try {
            d = r.get(DG.YhQ);
          } catch {
            d = void 0;
          }
          if (void 0 === d) return s;
          const p = {
            expired: !1
          };
          let m;
          const h = e => void 0 === m && (m = e, !0),
            f = () => !0 === t.signal?.aborted || p.expired,
            g = bd(t),
            y = void 0 !== g ? {
              conversationId: g
            } : void 0,
            w = async () => {
              try {
                await (0, DG.d_R)(d, t, [n], y);
              } catch (e) {
                Wwe.warn(t, "Eager store conflict deferred-path note failed", {
                  error: e
                });
              }
            };
          if (f()) return await w(), s;
          const v = async e => {
              if (0 !== e.length) try {
                await (0, DG.eG3)(d, t, e, y);
              } catch (e) {
                Wwe.warn(t, "Eager store conflict release failed", {
                  error: e
                });
              }
            },
            _ = async e => {
              if (f() || !h("eager")) return await v(e), await w(), "aborted";
              try {
                return await (0, DG.uwM)(d, t, e, y), "acked";
              } catch (r) {
                return Wwe.warn(t, "Eager store conflict ack failed", {
                  error: r
                }), await v(e), "ack-failed";
              }
            },
            b = async e => {
              const r = () => {
                Kwe(t, e);
              };
              if (f()) return await w(), r(), s;
              let n;
              try {
                n = await (0, DG.qwl)(d, t, {
                  ...(void 0 !== g ? {
                    conversationId: g
                  } : {})
                });
              } catch (e) {
                return Wwe.warn(t, "Eager store conflict journal-drain fallback failed", {
                  error: e
                }), r(), s;
              }
              if ("completed" !== n.kind && "timed-out" !== n.kind) return r(), s;
              const o = n.reminder,
                i = n.events.map(e => e.eventId);
              if (void 0 === o || 0 === o.length) return await v(i), r(), s;
              if (0 === i.length) return r(), s;
              if (f()) return await v(i), await w(), r(), s;
              const a = `${s}\n\n${o}`;
              return "aborted" === (await _(i)) ? (r(), s) : (Kwe(t, "journal_fallback"), a);
            };
          if (!(o > 0)) return u("skipped"), await b("degraded");
          const S = async () => {
            try {
              const e = await (0, DG.e7l)(d, t, {
                writtenPaths: [n],
                eager: !0,
                timeoutMs: o,
                ...(void 0 !== g ? {
                  conversationId: g
                } : {})
              });
              switch (e.kind) {
                case "not-applicable":
                  return u("absent"), await b("degraded");
                case "mount-passive":
                  return u("passive"), await b("degraded");
                case "timed-out":
                  {
                    const r = e.reminder;
                    if (void 0 === r || 0 === r.length || 0 === e.events.length) return u("timeout"), await b("timed_out");
                    const n = e.events.map(e => e.eventId);
                    if (f()) return await v(n), await w(), u("timeout"), s;
                    const o = `${s}\n\n${r}`;
                    return "aborted" === (await _(n)) ? (u("timeout"), s) : (Kwe(t, "attributed_timed_out"), u("timeout"), o);
                  }
                case "failed":
                  return u("error"), await b("error");
                case "completed":
                  break;
                default:
                  return s;
              }
              const r = e.reminder,
                i = e.events.map(e => e.eventId);
              if (f()) return await v(i), await w(), u(p.expired ? "timeout" : "synced"), s;
              if (void 0 === r || 0 === r.length) return u("synced"), await b("clean");
              const a = `${s}\n\n${r}`;
              if ("aborted" === (await _(i))) return u(p.expired ? "timeout" : "synced"), s;
              Kwe(t, "attributed");
              try {
                Wwe.info(t, "Local-sync eager conflict barrier attributed", {
                  eventCount: i.length
                });
              } catch {}
              return u("synced"), a;
            } catch (e) {
              return Wwe.warn(t, "Eager store conflict barrier failed", {
                error: e
              }), u("error"), await b("error");
            }
          };
          return await Promise.race([S().finally(() => {
            void 0 === m && (m = "eager");
          }), (0, Ec.cb)(a).then(async () => h("timeout") ? (p.expired = !0, await w(), u("timeout"), s) : await new Promise(() => {}))]);
        }({
          ctx: e,
          resourceAccessor: t,
          path: r,
          resultForModel: i,
          writeBarrierTimeoutMs: o.writeBarrierTimeoutMs,
          forceGraceTimeoutMs: o.forceGraceTimeoutMs,
          onWriteBarrier: o.onWriteBarrier
        });
      }
      var Ywe = function (e, t, r) {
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
        Qwe = function (e) {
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
      const Xwe = (0, pe.h)("@anysphere/agent"),
        Zwe = "Cannot edit non markdown files in plan mode";
      function eve(e) {
        return `Plan mode can only edit markdown files and canvas files. This edit was blocked because the target is not allowed in plan-mode. If the user wants implementation changes outside markdown or canvas files, use the ${e.SWITCH_MODE?.name ?? "SwitchMode"} tool with target_mode_id=agent first.`;
      }
      function tve(e, t) {
        if (t.mode === L.xyI.PLAN && !Owe(e)) throw new eW(Zwe);
      }
      class rve extends Xz {
        constructor(e, t) {
          super(Ez.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: "The string to replace was not found in the file.",
            modelVisibleErrorMessage: t
          }), this.name = "StringNotFoundError";
        }
      }
      rve.telemetryName = "StringNotFoundError";
      class nve extends Xz {
        constructor(e) {
          super(Ez.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: "The model provided an ambiguous search string to replace",
            modelVisibleErrorMessage: e
          }), this.name = "AmbiguousStringError";
        }
      }
      nve.telemetryName = "AmbiguousStringError";
      class sve extends Xz {
        constructor(e) {
          const t = `${e} is empty`;
          super(Ez.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: "Incorrect tool arguments",
            modelVisibleErrorMessage: t
          }), this.name = "EmptyStringError";
        }
      }
      sve.telemetryName = "EmptyStringError";
      class ove extends Xz {
        constructor() {
          const e = "old_string and new_string are exactly the same";
          super(Ez.INVALID_ARGS, {
            error: e,
            clientVisibleErrorMessage: "Incorrect tool arguments",
            modelVisibleErrorMessage: e
          }), this.name = "IdenticalStringsError";
        }
      }
      ove.telemetryName = "IdenticalStringsError";
      const ive = (0, te.Pu)("agent.tools.edit_common.perform_edit.total", {
          description: "Total performEdit operations",
          labelNames: []
        }),
        ave = (0, te.Pu)("agent.tools.edit_common.perform_edit.success", {
          description: "Successful performEdit operations",
          labelNames: []
        }),
        cve = (0, te.Pu)("agent.tools.edit_common.perform_edit.error", {
          description: "Failed performEdit operations",
          labelNames: ["error_type"]
        }),
        lve = (0, te.v5)("agent.tools.edit_common.perform_edit.latency_ms", {
          description: "Latency of performEdit operations in milliseconds",
          labelNames: []
        }),
        uve = (0, te.Pu)("agent.tools.edit_common.perform_write.total", {
          description: "Total performWrite operations",
          labelNames: []
        }),
        dve = (0, te.Pu)("agent.tools.edit_common.perform_write.error", {
          description: "Failed performWrite operations",
          labelNames: ["error_type"]
        }),
        pve = (0, te.Pu)("agent.tools.edit_common.full_file_content_omitted", {
          description: "Full file texts omitted for exceeding the size cap",
          labelNames: []
        }),
        {
          dir: mve,
          extension: hve
        } = Pwe(require("url").pathToFileURL(__filename).href, "diff-worker"),
        fve = Object.fromEntries(Object.entries(process.env).filter(([e, t]) => "NSOLID_STATSD" !== e && void 0 !== t));
      let gve;
      function yve() {
        return "sea" in process.versions;
      }
      function wve() {
        if (yve()) throw new Error("Piscina worker pool is not available in the self-contained worker SEA");
        return void 0 === gve && (gve = new Cwe.Piscina({
          minThreads: Math.max(1, Math.floor(Sr.availableParallelism() / 2)),
          maxThreads: Math.max(1, Math.floor(Sr.availableParallelism() / 2)),
          execArgv: "ts" === hve ? ["--experimental-strip-types"] : void 0,
          env: fve
        })), gve;
      }
      const vve = 262144;
      function _ve(e) {
        return new L.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      function bve(e) {
        return "string" == typeof e ? [e] : e;
      }
      function Sve(e, t) {
        return "*" === t ? void 0 !== e : e === t;
      }
      function kve(e, t) {
        if (0 === t.length) return !1;
        const r = t[t.length - 1];
        if (!Sve(e.key, r)) return !1;
        const n = t.slice(0, -1);
        if (e.stack.length !== n.length + 1) return !1;
        for (let t = 0; t < n.length; t++) {
          const r = n[t],
            s = e.stack[t + 1];
          if (!s || !Sve(s.key, r)) return !1;
        }
        return !0;
      }
      const xve = (e, t) => {
          if (e instanceof Dve) return _ve(new Z_.T6({
            ...t,
            result: new Z_.Kc({
              result: {
                case: "rejected",
                value: new Z_.pl({
                  path: e.path,
                  reason: e.reason
                })
              }
            })
          }));
          if (e instanceof Ove) return _ve(new Z_.T6({
            ...t,
            result: new Z_.Kc({
              result: {
                case: "readPermissionDenied",
                value: new Z_.nF({
                  path: e.path
                })
              }
            })
          }));
          if (e instanceof Bve) return _ve(new Z_.T6({
            ...t,
            result: new Z_.Kc({
              result: {
                case: "writePermissionDenied",
                value: new Z_.uK({
                  path: e.path,
                  error: e.message,
                  isReadonly: e.isReadonly
                })
              }
            })
          }));
          if (e instanceof Mve) return _ve(new Z_.T6({
            ...t,
            result: new Z_.Kc({
              result: {
                case: "fileNotFound",
                value: new Z_.kF({
                  path: e.path
                })
              }
            })
          }));
          if (e instanceof Yz) return _ve(new Z_.T6({
            ...t,
            result: new Z_.Kc({
              result: {
                case: "error",
                value: new Z_.F({
                  error: e.clientVisibleErrorMessage,
                  modelVisibleError: e.modelVisibleErrorMessage
                })
              }
            })
          }));
          const r = e instanceof Error ? e.message : String(e);
          return _ve(new Z_.T6({
            ...t,
            result: new Z_.Kc({
              result: {
                case: "error",
                value: new Z_.F({
                  error: r,
                  modelVisibleError: r
                })
              }
            })
          }));
        },
        Eve = (e, t, r, n) => async (s, o, i, a) => {
          const c = new Twe(i),
            l = async e => {
              throw new Zz(e ?? "Invalid arguments");
            };
          o.emitPartialToolCall(s, a.toolCallId, r);
          const u = bve(n.path),
            d = n.streamField ? bve(n.streamField) : void 0,
            p = new $oe({
              emitPartialTokens: !0,
              emitPartialValues: !0
            });
          let m;
          p.onError = e => {
            m = e;
          };
          let h,
            f,
            g,
            y = "",
            w = 0,
            v = !1,
            _ = !1;
          const {
              fileOperationLockManager: b
            } = n,
            S = () => {
              if (void 0 === h) return;
              const e = new Z_.T6({
                args: new Z_.g$({
                  path: h
                })
              });
              o.emitPartialToolCall(s, a.toolCallId, _ve(e));
            };
          p.onValue = e => {
            var t;
            if ("string" != typeof e.value || e.partial || !kve(e, u)) {
              if (void 0 !== d && "string" == typeof e.value && kve(e, d)) {
                const r = e.value,
                  n = r.length >= w ? r.slice(w) : "";
                w = r.length, 0 !== (t = n).length && o.emitToolCallDelta(s, a.toolCallId, new L.V1v({
                  delta: {
                    case: "editToolCallDelta",
                    value: new Z_.fw({
                      streamContentDelta: t
                    })
                  }
                }));
              }
            } else e.value !== f && (h = e.value, f = e.value, v = !0);
          };
          try {
            const r = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              for await (const e of c) {
                if (y += e, p.write(e), m) throw m;
                v && void 0 !== h && (v = !1, void 0 === g && (g = await b.waitForLock(s, h)), S());
              }
              const n = e.safeParse(JSON.parse(y));
              if (!n.success) {
                const e = `Invalid arguments:\n${n.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`).join("\n")}`;
                return await l(e);
              }
              if (void 0 === g) throw new Zz("Failed to acquire file lock - path may not have been parsed");
              _ = !0;
              const i = Ywe(r, (0, Ju.VI)(s.withName("coreExecute")), !1);
              return await t(i.ctx, o, n.data, a);
            } catch (e) {
              r.error = e, r.hasError = !0;
            } finally {
              Qwe(r);
            }
          } catch (e) {
            if (s.signal.aborted) throw Xwe[vG(s.reason) ? "info" : "warn"](s, "withStreamingEditParsedArgs aborted", {
              error: e,
              intentionalAbort: vG(s.reason)
            }), new rW();
            if (Xwe.error(s, "Error in withStreamingEditParsedArgs", e), e instanceof Zz || e instanceof Yz) throw e;
            if (_) {
              const t = e instanceof Error ? e.message : String(e);
              throw new Yz({
                clientVisibleErrorMessage: t,
                modelVisibleErrorMessage: t,
                error: t
              });
            }
            const t = e instanceof Error ? e.message : void 0;
            return await l(t);
          } finally {
            void 0 !== g && g[Symbol.dispose]();
          }
        };