const uF = nt.Ik({
        file_paths: nt.YO(nt.Yj()).min(1).optional().describe("File paths to get AI attribution for. Use repository-relative git paths (for example: backend/server/src/app.ts), not absolute workspace paths."),
        start_line: nt.ai().int().positive().optional().describe("Optional start line (1-indexed). If not provided, gets AI attribution for entire file. Applies to all files."),
        end_line: nt.ai().int().positive().optional().describe("Optional end line (1-indexed). If not provided, gets AI attribution to end of file. Applies to all files."),
        commit_hashes: nt.YO(nt.Yj()).min(1).optional().describe("Commit hashes to get AI attribution for. Returns AI conversation summaries for each commit."),
        output_mode: nt.k5(["summary", "detailed"]).optional().describe('Controls output shape and verbosity. Use "summary" for conversation-level rollups and "detailed" for per-commit/per-range output.'),
        max_commits: nt.ai().int().positive().max(200).optional().describe("Optional cap on commits returned after filtering/de-duplication. Must be between 1 and 200."),
        include_line_ranges: nt.zM().optional().describe("When false, omit detailed line ranges from attribution output.")
      }).refine(e => {
        const t = (e.file_paths?.length ?? 0) > 0,
          r = (e.commit_hashes?.length ?? 0) > 0;
        return t || r;
      }, {
        message: "Either file_paths or commit_hashes must be provided"
      });
      const dF = (e, t, r) => {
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
        return Ar("CODE_LINEAGE", {
          name: i,
          descriptionGenerator: e => 'Trace how code was built with AI for files and commits.\n\nTreat this as git blame for AI-built changes: it reveals which conversations produced the code, why it was implemented a certain way, what alternatives were considered, and the intent behind decisions.\n\nWhen to use this tool:\n- The user asks about a file, module, or area of code and wants to understand it deeply -- use this alongside reading the file to add context about how and why it was built.\n- Questions about history, evolution, or recent changes to code (e.g. "tell me about this file", "what\'s changed here recently", "how has this evolved"). For concept-level questions without a specific file (e.g. "how has plan mode evolved?"), first find the relevant files, then use this tool on them.\n- Questions about authorship or decision-making (e.g. "who wrote this", "why is it done this way", "what tradeoffs were made").\n- Before planning changes to existing code, to understand the intent behind the current implementation and avoid undoing deliberate design decisions.\n- When used during planning, surface deliberate design decisions, past reversions, and intentional tradeoffs as constraints. Explain how the proposed changes relate to those prior decisions.\n\nOutput includes conversation context depth:\n- Conversation title / tldr / overview / summary bullets\n- Models used across the conversation and commit-linked sections\n\nQuery shape policy:\n- File-first (`file_paths`) when the user anchor is code location. Always pass repository-relative git paths (for example `backend/server/src/app.ts`), not absolute workspace paths like `/Users/.../projects/repo/backend/server/src/app.ts`.\n- Commit-first (`commit_hashes`) when the user anchor is a change event or narrative.\n- Use both when both anchors are known (high precision, less noise).\n- Use `file_paths` to compare a bounded set of files; use `commit_hashes` for stack/series narrative.\n- For `file_paths`, pass repository-relative git paths (for example, paths shown in `git diff`), not absolute local filesystem paths.\n\nOutput strategy:\n- Start with `output_mode: "summary"` + modest `max_commits`.\n- Pivot to `output_mode: "detailed"` with line ranges once a target section is identified.\n- If file query is empty but activity is expected, pivot to commit query.\n- If commit query is noisy, add file filters.\n\nTranscript fallback:\n- If transcript pointers/context are available and you need deeper decision narrative, inspect transcript snippets after this tool (read in chunks, do not read entire transcript files at once).\n\nReturns commit history with conversation-linked lineage details suitable for code archaeology and implementation-intent analysis.\n',
          parameters: uF,
          execute: $r(uF, async (t, r, i, a) => {
            const c = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = oF(c, (0, d.VI)(t.withName("aiAttributionExecute")), !1),
                u = i.file_paths,
                p = u?.map(e => function (e, t, r) {
                  const n = e.trim();
                  if (0 === n.length) return n;
                  const s = !0 === r?.toLowerCase().includes("windows") ? Ss.win32 : Ss.posix;
                  let o = n;
                  if (void 0 !== t && cF(n) && cF(t)) {
                    const e = s.relative(t, n);
                    !e.startsWith("..") && !cF(e) && e.length > 0 && (o = e);
                  }
                  const i = o.replace(/\\/g, "/");
                  return cF(i) ? i : i.replace(/^\.\//, "").replace(/^\/+/, "");
                }(e, n, s)) ?? [],
                m = i.commit_hashes,
                h = i.output_mode ?? "summary",
                f = i.max_commits ?? 15,
                g = i.include_line_ranges ?? "detailed" === h,
                y = new sF.Fw({
                  filePaths: p,
                  startLine: i.start_line,
                  endLine: i.end_line,
                  commitHashes: m ?? [],
                  outputMode: h,
                  maxCommits: f,
                  includeLineRanges: g
                }),
                w = new sF.ex({
                  args: y,
                  result: void 0
                }),
                v = await r.executeToolCall(l.ctx, lF(w), a.toolCallId, async t => {
                  try {
                    aF.info(t, "[ai-attribution] fetching attribution", {
                      filePaths: u,
                      normalizedFilePaths: p,
                      startLine: i.start_line,
                      endLine: i.end_line,
                      commitHashes: m,
                      outputMode: h,
                      maxCommits: f,
                      includeLineRanges: g
                    });
                    const r = await e(t, {
                        filePaths: p,
                        startLine: i.start_line,
                        endLine: i.end_line,
                        commitHashes: m,
                        outputMode: h,
                        maxCommits: f,
                        includeLineRanges: g
                      }),
                      c = Buffer.byteLength(r, "utf8");
                    let l;
                    return aF.info(t, "[ai-attribution] attribution fetched successfully", {
                      filePathsCount: u?.length,
                      commitHashesCount: m?.length,
                      attributionLength: r.length,
                      contentBytes: c
                    }), n && o && c > 2e4 && (l = await (0, Kc.bI)(t, o.get(gt.Lnu), {
                      content: r,
                      projectDir: n,
                      osPlatform: s,
                      toolCallId: a.toolCallId
                    })), new sF.Zc({
                      result: {
                        case: "success",
                        value: new sF.v({
                          attributionText: r,
                          outputLocation: l
                        })
                      }
                    });
                  } catch (e) {
                    const r = e instanceof Error ? e.message : String(e);
                    return aF.error(t, "[ai-attribution] failed to fetch attribution", {
                      filePathsCount: u?.length,
                      commitHashesCount: m?.length,
                      error: r
                    }), new sF.Zc({
                      result: {
                        case: "error",
                        value: new sF.qL({
                          error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                        })
                      }
                    });
                  }
                }, e => lF(new sF.ex({
                  ...w,
                  result: e
                })));
              return v;
            } catch (e) {
              c.error = e, c.hasError = !0;
            } finally {
              iF(c);
            }
          }, lF(new sF.ex())),
          render: async (e, t, r) => {
            if ("success" === t.result.case) {
              const e = t.result.value;
              if (e.outputLocation) return (0, l.hU)((0, Kc.cW)(e.outputLocation, {
                leadText: "AI attribution output"
              }));
            }
            return (0, l.hU)(function (e) {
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
          serializeError: e => lF(new sF.ex({
            result: new sF.Zc({
              result: {
                case: "error",
                value: new sF.qL({
                  error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                })
              }
            })
          }))
        });
      };
      var pF = r(48170),
        mF = r(81001);
      class hF {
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
      const fF = require("piscina");
      function gF(e, t) {
        const r = Ss.dirname((0, os.fileURLToPath)(e));
        if (rP.existsSync(Ss.join(r, `${t}.ts`))) return {
          dir: r,
          extension: "ts"
        };
        if (rP.existsSync(Ss.join(r, `${t}.js`))) return {
          dir: r,
          extension: "js"
        };
        const n = process.argv[1];
        if (n) {
          const e = Ss.dirname(n);
          if (rP.existsSync(Ss.join(e, `${t}.js`))) return {
            dir: e,
            extension: "js"
          };
        }
        return {
          dir: r,
          extension: "js"
        };
      }
      var yF = r(75261);
      function wF(e, t) {
        return "/dev/null" === e ? e : `${t}/${e}`;
      }
      const vF = [".md", ".markdown", ".mdown", ".mkd", ".mkdn", ".mdx"],
        _F = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
      function bF(e) {
        return function (e) {
          const t = e.trim().toLowerCase();
          return vF.some(e => t.endsWith(e));
        }(e) || function (e) {
          return _F.test(e.trim().replace(/\\/g, "/"));
        }(e);
      }
      const SF = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
      const kF = new RegExp(`^${IF = "/cursor/stores", IF.replace(/^\/+/, "").replace(/\/+$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/(?:user|automation)/canvases/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`);
      var IF;
      const xF = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i;
      var EF = r(76576),
        CF = r(91448),
        TF = r(26885);
      const PF = Symbol("canvasPostEditDiagnosticsTimeout"),
        AF = /[\s\u0000-\u001F\u007F]+/g;
      async function JF(e, t, r, n, s) {
        let o;
        const i = new Promise(e => {
          o = setTimeout(() => e(PF), n);
        });
        try {
          const n = await Promise.race([t.execute(e, new CF.yN({
            path: r,
            toolCallId: s
          })), i]);
          if (n === PF) return "Canvas validation timed out; if this save targeted a canvas, re-save the file to confirm its status and path.";
          let o;
          if ("success" === n.result.case) {
            const {
                path: e,
                diagnostics: t
              } = n.result.value,
              r = t.filter(e => e.severity === TF.h_.ERROR || e.severity === TF.h_.WARNING);
            o = 0 === r.length ? "Canvas TypeScript check: no errors." : function (e, t) {
              const r = [`Canvas TypeScript check: ${t.length} issue${t.length > 1 ? "s" : ""} in ${e}:`];
              for (const e of t) {
                const t = e.severity === TF.h_.WARNING ? "WARNING" : "ERROR",
                  n = e.range?.start?.line ?? 0,
                  s = e.range?.start?.column ?? 0,
                  o = e.source ? ` (${e.source})` : "";
                r.push(`  [${t}] L${n}:${s} - ${e.message}${o}`);
              }
              return r.join("\n");
            }(e, r);
          }
          const a = function (e, t) {
            const r = RF(e.saveState, 100);
            if (void 0 === r) return;
            const n = RF(e.title, 200),
              s = RF(e.saveDetail, 500);
            switch (r) {
              case "pending":
                {
                  const r = ["Canvas save accepted: validation passed; the canvas publishes asynchronously."];
                  void 0 !== n && r.push(`Canvas title: ${n}`);
                  const o = (0, EF.wz)(e.canvasId ?? "");
                  return o.ok && r.push(`Canvas path: ${function (e, t) {
                    const r = Ss.posix.resolve(e);
                    for (const e of ti.ur) if (r === (0, EF.vP)(e, t)) return r;
                    return (0, EF.Up)(t);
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
      function RF(e, t) {
        const r = e?.replace(AF, " ").trim();
        if (void 0 !== r && 0 !== r.length) return r.length > t ? `${r.slice(0, t)}…` : r;
      }
      const BF = (0, u.h)("@anysphere/agent"),
        MF = (0, p.Pu)("agent.store.eager_barrier", {
          description: "Eager same-result agent-store conflict barrier outcomes."
        });
      function qF(e, t) {
        try {
          MF.increment(e, 1, {
            outcome: t
          });
        } catch (t) {
          BF.warn(e, "Eager store conflict barrier telemetry failed", {
            error: t
          });
        }
      }
      async function OF(e, t, r, n, s, o) {
        const i = await async function (e, t, r, n, s) {
          if (!function (e) {
            const t = function (e) {
              const t = [];
              for (const r of e.replace(/\\/g, "/").split("/")) "" !== r && "." !== r && (".." !== r ? t.push(r) : t.pop());
              return t.join("/");
            }(e);
            return SF.test(t) || kF.test(t) || xF.test(t);
          }(r)) return n;
          let o;
          try {
            o = t.get(gt.sOX);
          } catch {
            return n;
          }
          if (void 0 === o) return n;
          const i = await JF(e, o, r, A(e), s);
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
            d = r.get(gt.YhQ);
          } catch {
            d = void 0;
          }
          if (void 0 === d) return s;
          const p = {
            expired: !1
          };
          let h;
          const f = e => void 0 === h && (h = e, !0),
            g = () => !0 === t.signal?.aborted || p.expired,
            y = (0, O.Hv)(t),
            w = void 0 !== y ? {
              conversationId: y
            } : void 0,
            v = async () => {
              try {
                await (0, gt.d_R)(d, t, [n], w);
              } catch (e) {
                BF.warn(t, "Eager store conflict deferred-path note failed", {
                  error: e
                });
              }
            };
          if (g()) return await v(), s;
          const _ = async e => {
              if (0 !== e.length) try {
                await (0, gt.eG3)(d, t, e, w);
              } catch (e) {
                BF.warn(t, "Eager store conflict release failed", {
                  error: e
                });
              }
            },
            b = async e => {
              if (g() || !f("eager")) return await _(e), await v(), "aborted";
              try {
                return await (0, gt.uwM)(d, t, e, w), "acked";
              } catch (r) {
                return BF.warn(t, "Eager store conflict ack failed", {
                  error: r
                }), await _(e), "ack-failed";
              }
            },
            S = async e => {
              const r = () => {
                qF(t, e);
              };
              if (g()) return await v(), r(), s;
              let n;
              try {
                n = await (0, gt.qwl)(d, t, {
                  ...(void 0 !== y ? {
                    conversationId: y
                  } : {})
                });
              } catch (e) {
                return BF.warn(t, "Eager store conflict journal-drain fallback failed", {
                  error: e
                }), r(), s;
              }
              if ("completed" !== n.kind && "timed-out" !== n.kind) return r(), s;
              const o = n.reminder,
                i = n.events.map(e => e.eventId);
              if (void 0 === o || 0 === o.length) return await _(i), r(), s;
              if (0 === i.length) return r(), s;
              if (g()) return await _(i), await v(), r(), s;
              const a = `${s}\n\n${o}`;
              return "aborted" === (await b(i)) ? (r(), s) : (qF(t, "journal_fallback"), a);
            };
          if (!(o > 0)) return u("skipped"), await S("degraded");
          const k = async () => {
            try {
              const e = await (0, gt.e7l)(d, t, {
                writtenPaths: [n],
                eager: !0,
                timeoutMs: o,
                ...(void 0 !== y ? {
                  conversationId: y
                } : {})
              });
              switch (e.kind) {
                case "not-applicable":
                  return u("absent"), await S("degraded");
                case "mount-passive":
                  return u("passive"), await S("degraded");
                case "timed-out":
                  {
                    const r = e.reminder;
                    if (void 0 === r || 0 === r.length || 0 === e.events.length) return u("timeout"), await S("timed_out");
                    const n = e.events.map(e => e.eventId);
                    if (g()) return await _(n), await v(), u("timeout"), s;
                    const o = `${s}\n\n${r}`;
                    return "aborted" === (await b(n)) ? (u("timeout"), s) : (qF(t, "attributed_timed_out"), u("timeout"), o);
                  }
                case "failed":
                  return u("error"), await S("error");
                case "completed":
                  break;
                default:
                  return s;
              }
              const r = e.reminder,
                i = e.events.map(e => e.eventId);
              if (g()) return await _(i), await v(), u(p.expired ? "timeout" : "synced"), s;
              if (void 0 === r || 0 === r.length) return u("synced"), await S("clean");
              const a = `${s}\n\n${r}`;
              if ("aborted" === (await b(i))) return u(p.expired ? "timeout" : "synced"), s;
              qF(t, "attributed");
              try {
                BF.info(t, "Local-sync eager conflict barrier attributed", {
                  eventCount: i.length
                });
              } catch {}
              return u("synced"), a;
            } catch (e) {
              return BF.warn(t, "Eager store conflict barrier failed", {
                error: e
              }), u("error"), await S("error");
            }
          };
          return await Promise.race([k().finally(() => {
            void 0 === h && (h = "eager");
          }), (0, m.cb)(a).then(async () => f("timeout") ? (p.expired = !0, await v(), u("timeout"), s) : await new Promise(() => {}))]);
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
      var DF = function (e, t, r) {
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
        NF = function (e) {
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
      const UF = (0, u.h)("@anysphere/agent"),
        FF = "Cannot edit non markdown files in plan mode";
      function $F(e) {
        return `Plan mode can only edit markdown files and canvas files. This edit was blocked because the target is not allowed in plan-mode. If the user wants implementation changes outside markdown or canvas files, use the ${e.SWITCH_MODE?.name ?? "SwitchMode"} tool with target_mode_id=agent first.`;
      }
      function LF(e, t) {
        if (t.mode === ts.xyI.PLAN && !bF(e)) throw new qr(FF);
      }
      class jF extends Br {
        constructor(e, t) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: "The string to replace was not found in the file.",
            modelVisibleErrorMessage: t
          }), this.name = "StringNotFoundError";
        }
      }
      jF.telemetryName = "StringNotFoundError";
      class GF extends Br {
        constructor(e) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: "The model provided an ambiguous search string to replace",
            modelVisibleErrorMessage: e
          }), this.name = "AmbiguousStringError";
        }
      }
      GF.telemetryName = "AmbiguousStringError";
      class zF extends Br {
        constructor(e) {
          const t = `${e} is empty`;
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: "Incorrect tool arguments",
            modelVisibleErrorMessage: t
          }), this.name = "EmptyStringError";
        }
      }
      zF.telemetryName = "EmptyStringError";
      class HF extends Br {
        constructor() {
          const e = "old_string and new_string are exactly the same";
          super(ir.INVALID_ARGS, {
            error: e,
            clientVisibleErrorMessage: "Incorrect tool arguments",
            modelVisibleErrorMessage: e
          }), this.name = "IdenticalStringsError";
        }
      }
      HF.telemetryName = "IdenticalStringsError";
      const WF = (0, p.Pu)("agent.tools.edit_common.perform_edit.total", {
          description: "Total performEdit operations",
          labelNames: []
        }),
        KF = (0, p.Pu)("agent.tools.edit_common.perform_edit.success", {
          description: "Successful performEdit operations",
          labelNames: []
        }),
        VF = (0, p.Pu)("agent.tools.edit_common.perform_edit.error", {
          description: "Failed performEdit operations",
          labelNames: ["error_type"]
        }),
        YF = (0, p.v5)("agent.tools.edit_common.perform_edit.latency_ms", {
          description: "Latency of performEdit operations in milliseconds",
          labelNames: []
        }),
        ZF = (0, p.Pu)("agent.tools.edit_common.perform_write.total", {
          description: "Total performWrite operations",
          labelNames: []
        }),
        QF = (0, p.Pu)("agent.tools.edit_common.perform_write.error", {
          description: "Failed performWrite operations",
          labelNames: ["error_type"]
        }),
        XF = (0, p.Pu)("agent.tools.edit_common.full_file_content_omitted", {
          description: "Full file texts omitted for exceeding the size cap",
          labelNames: []
        }),
        {
          dir: e$,
          extension: t$
        } = gF(require("url").pathToFileURL(__filename).href, "diff-worker"),
        r$ = Object.fromEntries(Object.entries(process.env).filter(([e, t]) => "NSOLID_STATSD" !== e && void 0 !== t));
      let n$;
      function s$() {
        return "sea" in process.versions;
      }
      function o$() {
        if (s$()) throw new Error("Piscina worker pool is not available in the self-contained worker SEA");
        return void 0 === n$ && (n$ = new fF.Piscina({
          minThreads: Math.max(1, Math.floor(z.availableParallelism() / 2)),
          maxThreads: Math.max(1, Math.floor(z.availableParallelism() / 2)),
          execArgv: "ts" === t$ ? ["--experimental-strip-types"] : void 0,
          env: r$
        })), n$;
      }
      async function i$() {
        const e = n$;
        n$ = void 0, await e?.destroy();
      }
      const a$ = 262144;
      function c$(e) {
        return new ts.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      function l$(e) {
        return "string" == typeof e ? [e] : e;
      }
      function u$(e, t) {
        return "*" === t ? void 0 !== e : e === t;
      }
      function d$(e, t) {
        if (0 === t.length) return !1;
        const r = t[t.length - 1];
        if (!u$(e.key, r)) return !1;
        const n = t.slice(0, -1);
        if (e.stack.length !== n.length + 1) return !1;
        for (let t = 0; t < n.length; t++) {
          const r = n[t],
            s = e.stack[t + 1];
          if (!s || !u$(s.key, r)) return !1;
        }
        return !0;
      }
      const p$ = (e, t) => {
          if (e instanceof I$) return c$(new Ve.T6({
            ...t,
            result: new Ve.Kc({
              result: {
                case: "rejected",
                value: new Ve.pl({
                  path: e.path,
                  reason: e.reason
                })
              }
            })
          }));
          if (e instanceof S$) return c$(new Ve.T6({
            ...t,
            result: new Ve.Kc({
              result: {
                case: "readPermissionDenied",
                value: new Ve.nF({
                  path: e.path
                })
              }
            })
          }));
          if (e instanceof k$) return c$(new Ve.T6({
            ...t,
            result: new Ve.Kc({
              result: {
                case: "writePermissionDenied",
                value: new Ve.uK({
                  path: e.path,
                  error: e.message,
                  isReadonly: e.isReadonly
                })
              }
            })
          }));
          if (e instanceof _$) return c$(new Ve.T6({
            ...t,
            result: new Ve.Kc({
              result: {
                case: "fileNotFound",
                value: new Ve.kF({
                  path: e.path
                })
              }
            })
          }));
          if (e instanceof Jr) return c$(new Ve.T6({
            ...t,
            result: new Ve.Kc({
              result: {
                case: "error",
                value: new Ve.F({
                  error: e.clientVisibleErrorMessage,
                  modelVisibleError: e.modelVisibleErrorMessage
                })
              }
            })
          }));
          const r = e instanceof Error ? e.message : String(e);
          return c$(new Ve.T6({
            ...t,
            result: new Ve.Kc({
              result: {
                case: "error",
                value: new Ve.F({
                  error: r,
                  modelVisibleError: r
                })
              }
            })
          }));
        },
        m$ = (e, t, r, n) => async (s, o, i, a) => {
          const c = new hF(i),
            l = async e => {
              throw new Mr(e ?? "Invalid arguments");
            };
          o.emitPartialToolCall(s, a.toolCallId, r);
          const u = l$(n.path),
            p = n.streamField ? l$(n.streamField) : void 0,
            m = new $E({
              emitPartialTokens: !0,
              emitPartialValues: !0
            });
          let h;
          m.onError = e => {
            h = e;
          };
          let f,
            g,
            y,
            w = "",
            v = 0,
            _ = !1,
            b = !1;
          const {
              fileOperationLockManager: S
            } = n,
            k = () => {
              if (void 0 === f) return;
              const e = new Ve.T6({
                args: new Ve.g$({
                  path: f
                })
              });
              o.emitPartialToolCall(s, a.toolCallId, c$(e));
            };
          m.onValue = e => {
            var t;
            if ("string" != typeof e.value || e.partial || !d$(e, u)) {
              if (void 0 !== p && "string" == typeof e.value && d$(e, p)) {
                const r = e.value,
                  n = r.length >= v ? r.slice(v) : "";
                v = r.length, 0 !== (t = n).length && o.emitToolCallDelta(s, a.toolCallId, new ts.V1v({
                  delta: {
                    case: "editToolCallDelta",
                    value: new Ve.fw({
                      streamContentDelta: t
                    })
                  }
                }));
              }
            } else e.value !== g && (f = e.value, g = e.value, _ = !0);
          };
          try {
            const r = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              for await (const e of c) {
                if (w += e, m.write(e), h) throw h;
                _ && void 0 !== f && (_ = !1, void 0 === y && (y = await S.waitForLock(s, f)), k());
              }
              const n = e.safeParse(JSON.parse(w));
              if (!n.success) {
                const e = `Invalid arguments:\n${n.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`).join("\n")}`;
                return await l(e);
              }
              if (void 0 === y) throw new Mr("Failed to acquire file lock - path may not have been parsed");
              b = !0;
              const i = DF(r, (0, d.VI)(s.withName("coreExecute")), !1);
              return await t(i.ctx, o, n.data, a);
            } catch (e) {
              r.error = e, r.hasError = !0;
            } finally {
              NF(r);
            }
          } catch (e) {
            if (s.signal.aborted) throw UF[(0, Ke.Sc)(s.reason) ? "info" : "warn"](s, "withStreamingEditParsedArgs aborted", {
              error: e,
              intentionalAbort: (0, Ke.Sc)(s.reason)
            }), new Dr();
            if (UF.error(s, "Error in withStreamingEditParsedArgs", e), e instanceof Mr || e instanceof Jr) throw e;
            if (b) {
              const t = e instanceof Error ? e.message : String(e);
              throw new Jr({
                clientVisibleErrorMessage: t,
                modelVisibleErrorMessage: t,
                error: t
              });
            }
            const t = e instanceof Error ? e.message : void 0;
            return await l(t);
          } finally {
            void 0 !== y && y[Symbol.dispose]();
          }
        };