const IBe = ys.Ik({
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
      const ABe = (e, t, r) => {
        const n = r?.projectFolder,
          o = r?.osPlatform,
          s = r?.resourceAccessor,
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
        return OY("CODE_LINEAGE", {
          name: i,
          descriptionGenerator: e => 'Trace how code was built with AI for files and commits.\n\nTreat this as git blame for AI-built changes: it reveals which conversations produced the code, why it was implemented a certain way, what alternatives were considered, and the intent behind decisions.\n\nWhen to use this tool:\n- The user asks about a file, module, or area of code and wants to understand it deeply -- use this alongside reading the file to add context about how and why it was built.\n- Questions about history, evolution, or recent changes to code (e.g. "tell me about this file", "what\'s changed here recently", "how has this evolved"). For concept-level questions without a specific file (e.g. "how has plan mode evolved?"), first find the relevant files, then use this tool on them.\n- Questions about authorship or decision-making (e.g. "who wrote this", "why is it done this way", "what tradeoffs were made").\n- Before planning changes to existing code, to understand the intent behind the current implementation and avoid undoing deliberate design decisions.\n- When used during planning, surface deliberate design decisions, past reversions, and intentional tradeoffs as constraints. Explain how the proposed changes relate to those prior decisions.\n\nOutput includes conversation context depth:\n- Conversation title / tldr / overview / summary bullets\n- Models used across the conversation and commit-linked sections\n\nQuery shape policy:\n- File-first (`file_paths`) when the user anchor is code location. Always pass repository-relative git paths (for example `backend/server/src/app.ts`), not absolute workspace paths like `/Users/.../projects/repo/backend/server/src/app.ts`.\n- Commit-first (`commit_hashes`) when the user anchor is a change event or narrative.\n- Use both when both anchors are known (high precision, less noise).\n- Use `file_paths` to compare a bounded set of files; use `commit_hashes` for stack/series narrative.\n- For `file_paths`, pass repository-relative git paths (for example, paths shown in `git diff`), not absolute local filesystem paths.\n\nOutput strategy:\n- Start with `output_mode: "summary"` + modest `max_commits`.\n- Pivot to `output_mode: "detailed"` with line ranges once a target section is identified.\n- If file query is empty but activity is expected, pivot to commit query.\n- If commit query is noisy, add file filters.\n\nTranscript fallback:\n- If transcript pointers/context are available and you need deeper decision narrative, inspect transcript snippets after this tool (read in chunks, do not read entire transcript files at once).\n\nReturns commit history with conversation-linked lineage details suitable for code archaeology and implementation-intent analysis.\n',
          parameters: IBe,
          execute: zY(IBe, async (t, r, i, a) => {
            const l = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const c = xBe(l, (0, ph.VI)(t.withName("aiAttributionExecute")), !1),
                u = i.file_paths,
                d = u?.map(e => function (e, t, r) {
                  const n = e.trim();
                  if (0 === n.length) return n;
                  const o = !0 === r?.toLowerCase().includes("windows") ? xn.win32 : xn.posix;
                  let s = n;
                  if (void 0 !== t && EBe(n) && EBe(t)) {
                    const e = o.relative(t, n);
                    !e.startsWith("..") && !EBe(e) && e.length > 0 && (s = e);
                  }
                  const i = s.replace(/\\/g, "/");
                  return EBe(i) ? i : i.replace(/^\.\//, "").replace(/^\/+/, "");
                }(e, n, o)) ?? [],
                p = i.commit_hashes,
                h = i.output_mode ?? "summary",
                m = i.max_commits ?? 15,
                f = i.include_line_ranges ?? "detailed" === h,
                g = new L.Fw({
                  filePaths: d,
                  startLine: i.start_line,
                  endLine: i.end_line,
                  commitHashes: p ?? [],
                  outputMode: h,
                  maxCommits: m,
                  includeLineRanges: f
                }),
                y = new L.ex({
                  args: g,
                  result: void 0
                }),
                v = await r.executeToolCall(c.ctx, CBe(y), a.toolCallId, async t => {
                  try {
                    TBe.info(t, "[ai-attribution] fetching attribution", {
                      filePaths: u,
                      normalizedFilePaths: d,
                      startLine: i.start_line,
                      endLine: i.end_line,
                      commitHashes: p,
                      outputMode: h,
                      maxCommits: m,
                      includeLineRanges: f
                    });
                    const r = await e(t, {
                        filePaths: d,
                        startLine: i.start_line,
                        endLine: i.end_line,
                        commitHashes: p,
                        outputMode: h,
                        maxCommits: m,
                        includeLineRanges: f
                      }),
                      l = Buffer.byteLength(r, "utf8");
                    let c;
                    return TBe.info(t, "[ai-attribution] attribution fetched successfully", {
                      filePathsCount: u?.length,
                      commitHashesCount: p?.length,
                      attributionLength: r.length,
                      contentBytes: l
                    }), n && s && l > 2e4 && (c = await sG(t, s.get(GW.Lnu), {
                      content: r,
                      projectDir: n,
                      osPlatform: o,
                      toolCallId: a.toolCallId
                    })), new L.Zc({
                      result: {
                        case: "success",
                        value: new L.v({
                          attributionText: r,
                          outputLocation: c
                        })
                      }
                    });
                  } catch (e) {
                    const r = e instanceof Error ? e.message : String(e);
                    return TBe.error(t, "[ai-attribution] failed to fetch attribution", {
                      filePathsCount: u?.length,
                      commitHashesCount: p?.length,
                      error: r
                    }), new L.Zc({
                      result: {
                        case: "error",
                        value: new L.qL({
                          error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                        })
                      }
                    });
                  }
                }, e => CBe(new L.ex({
                  ...y,
                  result: e
                })));
              return v;
            } catch (e) {
              l.error = e, l.hasError = !0;
            } finally {
              kBe(l);
            }
          }, CBe(new L.ex())),
          render: async (e, t, r) => {
            if ("success" === t.result.case) {
              const e = t.result.value;
              if (e.outputLocation) return $c(iG(e.outputLocation, {
                leadText: "AI attribution output"
              }));
            }
            return $c(function (e) {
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
          serializeError: e => CBe(new L.ex({
            result: new L.Zc({
              result: {
                case: "error",
                value: new L.qL({
                  error: "Failed to fetch AI attribution data. This may be a temporary issue - please try again later."
                })
              }
            })
          }))
        });
      };
      class PBe {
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
      const MBe = require("piscina");
      function RBe(e, t) {
        const r = xn.dirname((0, sK.fileURLToPath)(e));
        if (_n.existsSync(xn.join(r, `${t}.ts`))) return {
          dir: r,
          extension: "ts"
        };
        if (_n.existsSync(xn.join(r, `${t}.js`))) return {
          dir: r,
          extension: "js"
        };
        const n = process.argv[1];
        if (n) {
          const e = xn.dirname(n);
          if (_n.existsSync(xn.join(e, `${t}.js`))) return {
            dir: e,
            extension: "js"
          };
        }
        return {
          dir: r,
          extension: "js"
        };
      }
      function OBe(e, t) {
        return "/dev/null" === e ? e : `${t}/${e}`;
      }
      const DBe = [".md", ".markdown", ".mdown", ".mkd", ".mkdn", ".mdx"],
        NBe = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
      function FBe(e) {
        return function (e) {
          const t = e.trim().toLowerCase();
          return DBe.some(e => t.endsWith(e));
        }(e) || function (e) {
          return NBe.test(e.trim().replace(/\\/g, "/"));
        }(e);
      }
      const LBe = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
      const UBe = new RegExp(`^${BBe = "/cursor/stores", BBe.replace(/^\/+/, "").replace(/\/+$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/(?:user|automation)/canvases/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`);
      var BBe;
      const $Be = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i;
      function qBe(e, t) {
        return `${e}/${t}/source.canvas.tsx`;
      }
      function jBe(e) {
        const t = e.trim().toLowerCase();
        return uX.test(t) ? {
          ok: !0,
          value: t
        } : {
          ok: !1
        };
      }
      const JBe = Symbol("canvasPostEditDiagnosticsTimeout"),
        zBe = /[\s\u0000-\u001F\u007F]+/g;
      async function HBe(e, t, r, n, o) {
        let s;
        const i = new Promise(e => {
          s = setTimeout(() => e(JBe), n);
        });
        try {
          const n = await Promise.race([t.execute(e, new Xhe.yN({
            path: r,
            toolCallId: o
          })), i]);
          if (n === JBe) return "Canvas validation timed out; if this save targeted a canvas, re-save the file to confirm its status and path.";
          let s;
          if ("success" === n.result.case) {
            const {
                path: e,
                diagnostics: t
              } = n.result.value,
              r = t.filter(e => e.severity === te.h_.ERROR || e.severity === te.h_.WARNING);
            s = 0 === r.length ? "Canvas TypeScript check: no errors." : function (e, t) {
              const r = [`Canvas TypeScript check: ${t.length} issue${t.length > 1 ? "s" : ""} in ${e}:`];
              for (const e of t) {
                const t = e.severity === te.h_.WARNING ? "WARNING" : "ERROR",
                  n = e.range?.start?.line ?? 0,
                  o = e.range?.start?.column ?? 0,
                  s = e.source ? ` (${e.source})` : "";
                r.push(`  [${t}] L${n}:${o} - ${e.message}${s}`);
              }
              return r.join("\n");
            }(e, r);
          }
          const a = function (e, t) {
            const r = WBe(e.saveState, 100);
            if (void 0 === r) return;
            const n = WBe(e.title, 200),
              o = WBe(e.saveDetail, 500);
            switch (r) {
              case "pending":
                {
                  const r = ["Canvas save accepted: validation passed; the canvas publishes asynchronously."];
                  void 0 !== n && r.push(`Canvas title: ${n}`);
                  const s = jBe(e.canvasId ?? "");
                  return s.ok && r.push(`Canvas path: ${function (e, t) {
                    const r = xn.posix.resolve(e);
                    for (const e of kX) if (r === qBe(e, t)) return r;
                    return function (e) {
                      return qBe(xX, e);
                    }(t);
                  }(t, s.value)}`), void 0 !== o && r.push(`Canvas note: ${o}`), r.join("\n");
                }
              case "invalid_path":
                return void 0 === o ? "Canvas not saved: this is not a valid canvas save path; nothing was published." : `Canvas not saved: ${o}`;
              case "unavailable":
                return void 0 === o ? "Canvas not saved: the user agent store is unavailable; nothing was published." : `Canvas not saved: ${o}`;
              case "too_large":
                return void 0 === o ? "Canvas not saved: the canvas source exceeds the size limit; nothing was published." : `Canvas not saved: ${o}`;
              case "typecheck_failed":
                return void 0 === o ? "Canvas not saved: the type check failed; nothing was published." : `Canvas not saved: ${o}`;
              case "compile_failed":
                return void 0 === o ? "Canvas not saved: the canvas failed to compile; nothing was published." : `Canvas not saved: ${o}`;
              default:
                return `Canvas save state: ${r}.${void 0 === o ? "" : ` ${o}`}`;
            }
          }(n, r);
          return void 0 === s ? a : void 0 === a ? s : `${s}\n\n${a}`;
        } catch {
          return;
        } finally {
          void 0 !== s && clearTimeout(s);
        }
      }
      function WBe(e, t) {
        const r = e?.replace(zBe, " ").trim();
        if (void 0 !== r && 0 !== r.length) return r.length > t ? `${r.slice(0, t)}…` : r;
      }
      const GBe = (0, dt.h)("@anysphere/agent"),
        YBe = (0, et.Pu)("agent.store.eager_barrier", {
          description: "Eager same-result agent-store conflict barrier outcomes."
        });
      function VBe(e, t) {
        try {
          YBe.increment(e, 1, {
            outcome: t
          });
        } catch (t) {
          GBe.warn(e, "Eager store conflict barrier telemetry failed", {
            error: t
          });
        }
      }
      async function KBe(e, t, r, n, o, s) {
        const i = await async function (e, t, r, n, o) {
          if (!function (e) {
            const t = function (e) {
              const t = [];
              for (const r of e.replace(/\\/g, "/").split("/")) "" !== r && "." !== r && (".." !== r ? t.push(r) : t.pop());
              return t.join("/");
            }(e);
            return LBe.test(t) || UBe.test(t) || $Be.test(t);
          }(r)) return n;
          let s;
          try {
            s = t.get(GW.sOX);
          } catch {
            return n;
          }
          if (void 0 === s) return n;
          const i = await HBe(e, s, r, Ch(e), o);
          if (void 0 === i) return n;
          return `${n}\n\n${i}`;
        }(e, t, r, n, o);
        return !0 !== s?.enableAgentStoreConflictNotices ? i : await async function (e) {
          const {
              ctx: t,
              resourceAccessor: r,
              path: n,
              resultForModel: o
            } = e,
            s = e.writeBarrierTimeoutMs ?? 2e3,
            i = Math.max(0, e.forceGraceTimeoutMs ?? s),
            a = s > 0 ? s + i : 0,
            l = performance.now();
          let c = !1;
          const u = t => {
            if (!c) {
              c = !0;
              try {
                e.onWriteBarrier?.({
                  durationMs: performance.now() - l,
                  outcome: t
                });
              } catch {}
            }
          };
          let d;
          try {
            d = r.get(GW.YhQ);
          } catch {
            d = void 0;
          }
          if (void 0 === d) return o;
          const p = {
            expired: !1
          };
          let h;
          const m = e => void 0 === h && (h = e, !0),
            f = () => !0 === t.signal?.aborted || p.expired,
            g = em(t),
            y = void 0 !== g ? {
              conversationId: g
            } : void 0,
            v = async () => {
              try {
                await (0, GW.d_R)(d, t, [n], y);
              } catch (e) {
                GBe.warn(t, "Eager store conflict deferred-path note failed", {
                  error: e
                });
              }
            };
          if (f()) return await v(), o;
          const w = async e => {
              if (0 !== e.length) try {
                await (0, GW.eG3)(d, t, e, y);
              } catch (e) {
                GBe.warn(t, "Eager store conflict release failed", {
                  error: e
                });
              }
            },
            b = async e => {
              if (f() || !m("eager")) return await w(e), await v(), "aborted";
              try {
                return await (0, GW.uwM)(d, t, e, y), "acked";
              } catch (r) {
                return GBe.warn(t, "Eager store conflict ack failed", {
                  error: r
                }), await w(e), "ack-failed";
              }
            },
            _ = async e => {
              const r = () => {
                VBe(t, e);
              };
              if (f()) return await v(), r(), o;
              let n;
              try {
                n = await (0, GW.qwl)(d, t, {
                  ...(void 0 !== g ? {
                    conversationId: g
                  } : {})
                });
              } catch (e) {
                return GBe.warn(t, "Eager store conflict journal-drain fallback failed", {
                  error: e
                }), r(), o;
              }
              if ("completed" !== n.kind && "timed-out" !== n.kind) return r(), o;
              const s = n.reminder,
                i = n.events.map(e => e.eventId);
              if (void 0 === s || 0 === s.length) return await w(i), r(), o;
              if (0 === i.length) return r(), o;
              if (f()) return await w(i), await v(), r(), o;
              const a = `${o}\n\n${s}`;
              return "aborted" === (await b(i)) ? (r(), o) : (VBe(t, "journal_fallback"), a);
            };
          if (!(s > 0)) return u("skipped"), await _("degraded");
          const S = async () => {
            try {
              const e = await (0, GW.e7l)(d, t, {
                writtenPaths: [n],
                eager: !0,
                timeoutMs: s,
                ...(void 0 !== g ? {
                  conversationId: g
                } : {})
              });
              switch (e.kind) {
                case "not-applicable":
                  return u("absent"), await _("degraded");
                case "mount-passive":
                  return u("passive"), await _("degraded");
                case "timed-out":
                  {
                    const r = e.reminder;
                    if (void 0 === r || 0 === r.length || 0 === e.events.length) return u("timeout"), await _("timed_out");
                    const n = e.events.map(e => e.eventId);
                    if (f()) return await w(n), await v(), u("timeout"), o;
                    const s = `${o}\n\n${r}`;
                    return "aborted" === (await b(n)) ? (u("timeout"), o) : (VBe(t, "attributed_timed_out"), u("timeout"), s);
                  }
                case "failed":
                  return u("error"), await _("error");
                case "completed":
                  break;
                default:
                  return o;
              }
              const r = e.reminder,
                i = e.events.map(e => e.eventId);
              if (f()) return await w(i), await v(), u(p.expired ? "timeout" : "synced"), o;
              if (void 0 === r || 0 === r.length) return u("synced"), await _("clean");
              const a = `${o}\n\n${r}`;
              if ("aborted" === (await b(i))) return u(p.expired ? "timeout" : "synced"), o;
              VBe(t, "attributed");
              try {
                GBe.info(t, "Local-sync eager conflict barrier attributed", {
                  eventCount: i.length
                });
              } catch {}
              return u("synced"), a;
            } catch (e) {
              return GBe.warn(t, "Eager store conflict barrier failed", {
                error: e
              }), u("error"), await _("error");
            }
          };
          return await Promise.race([S().finally(() => {
            void 0 === h && (h = "eager");
          }), (0, au.cb)(a).then(async () => m("timeout") ? (p.expired = !0, await v(), u("timeout"), o) : await new Promise(() => {}))]);
        }({
          ctx: e,
          resourceAccessor: t,
          path: r,
          resultForModel: i,
          writeBarrierTimeoutMs: s.writeBarrierTimeoutMs,
          forceGraceTimeoutMs: s.forceGraceTimeoutMs,
          onWriteBarrier: s.onWriteBarrier
        });
      }
      var ZBe = function (e, t, r) {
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
        XBe = function (e) {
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
      const QBe = (0, dt.h)("@anysphere/agent"),
        e$e = "Cannot edit non markdown files in plan mode";
      function t$e(e) {
        return `Plan mode can only edit markdown files and canvas files. This edit was blocked because the target is not allowed in plan-mode. If the user wants implementation changes outside markdown or canvas files, use the ${e.SWITCH_MODE?.name ?? "SwitchMode"} tool with target_mode_id=agent first.`;
      }
      function r$e(e, t) {
        if (t.mode === X.xyI.PLAN && !FBe(e)) throw new UY(e$e);
      }
      class n$e extends FY {
        constructor(e, t) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: "The string to replace was not found in the file.",
            modelVisibleErrorMessage: t
          }), this.name = "StringNotFoundError";
        }
      }
      n$e.telemetryName = "StringNotFoundError";
      class o$e extends FY {
        constructor(e) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: e,
            clientVisibleErrorMessage: "The model provided an ambiguous search string to replace",
            modelVisibleErrorMessage: e
          }), this.name = "AmbiguousStringError";
        }
      }
      o$e.telemetryName = "AmbiguousStringError";
      class s$e extends FY {
        constructor(e) {
          const t = `${e} is empty`;
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: t,
            clientVisibleErrorMessage: "Incorrect tool arguments",
            modelVisibleErrorMessage: t
          }), this.name = "EmptyStringError";
        }
      }
      s$e.telemetryName = "EmptyStringError";
      class i$e extends FY {
        constructor() {
          const e = "old_string and new_string are exactly the same";
          super(cY.INVALID_ARGS, {
            error: e,
            clientVisibleErrorMessage: "Incorrect tool arguments",
            modelVisibleErrorMessage: e
          }), this.name = "IdenticalStringsError";
        }
      }
      i$e.telemetryName = "IdenticalStringsError";
      const a$e = (0, et.Pu)("agent.tools.edit_common.perform_edit.total", {
          description: "Total performEdit operations",
          labelNames: []
        }),
        l$e = (0, et.Pu)("agent.tools.edit_common.perform_edit.success", {
          description: "Successful performEdit operations",
          labelNames: []
        }),
        c$e = (0, et.Pu)("agent.tools.edit_common.perform_edit.error", {
          description: "Failed performEdit operations",
          labelNames: ["error_type"]
        }),
        u$e = (0, et.v5)("agent.tools.edit_common.perform_edit.latency_ms", {
          description: "Latency of performEdit operations in milliseconds",
          labelNames: []
        }),
        d$e = (0, et.Pu)("agent.tools.edit_common.perform_write.total", {
          description: "Total performWrite operations",
          labelNames: []
        }),
        p$e = (0, et.Pu)("agent.tools.edit_common.perform_write.error", {
          description: "Failed performWrite operations",
          labelNames: ["error_type"]
        }),
        h$e = (0, et.Pu)("agent.tools.edit_common.full_file_content_omitted", {
          description: "Full file texts omitted for exceeding the size cap",
          labelNames: []
        }),
        {
          dir: m$e,
          extension: f$e
        } = RBe(require("url").pathToFileURL(__filename).href, "diff-worker"),
        g$e = Object.fromEntries(Object.entries(process.env).filter(([e, t]) => "NSOLID_STATSD" !== e && void 0 !== t));
      let y$e;
      function v$e() {
        return "sea" in process.versions;
      }
      function w$e() {
        if (v$e()) throw new Error("Piscina worker pool is not available in the self-contained worker SEA");
        return void 0 === y$e && (y$e = new MBe.Piscina({
          minThreads: Math.max(1, Math.floor(Sn.availableParallelism() / 2)),
          maxThreads: Math.max(1, Math.floor(Sn.availableParallelism() / 2)),
          execArgv: "ts" === f$e ? ["--experimental-strip-types"] : void 0,
          env: g$e
        })), y$e;
      }
      const b$e = 262144;
      function _$e(e) {
        return new X.Dm_({
          tool: {
            case: "editToolCall",
            value: e
          }
        });
      }
      function S$e(e) {
        return "string" == typeof e ? [e] : e;
      }
      function x$e(e, t) {
        return "*" === t ? void 0 !== e : e === t;
      }
      function k$e(e, t) {
        if (0 === t.length) return !1;
        const r = t[t.length - 1];
        if (!x$e(e.key, r)) return !1;
        const n = t.slice(0, -1);
        if (e.stack.length !== n.length + 1) return !1;
        for (let t = 0; t < n.length; t++) {
          const r = n[t],
            o = e.stack[t + 1];
          if (!o || !x$e(o.key, r)) return !1;
        }
        return !0;
      }