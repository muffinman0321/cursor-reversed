const SBe = (e, t, r) => {
        r = r ?? "latest";
        const n = !0 === t.enableSubagentAwaiting,
          o = !0 === t.useTrainingShellOnlyPrompt,
          s = !1 !== t.enableAwaitForSubagents,
          i = n && s && !o,
          a = i || o ? "Await" : HUe,
          l = !0 === t.fixClaudeSubagentAwait && a === HUe,
          c = !0 === t.enableBoundedSubagentAwait,
          u = !0 === t.enableJobCompletionNotifications,
          d = t.promptCacheTTLMs,
          p = !0 === t.enableAwaitTerminalPathCompat,
          h = t.defaultBlockUntilMs ?? 3e4,
          m = !0 === t.requireBlockUntilMs,
          f = GUe(t.perCallLimitMs),
          g = YUe({
            enableSubagentAwaiting: i,
            useTrainingShellOnlyPrompt: o
          }),
          y = function (e) {
            const {
                enableSubagentAwaiting: t,
                defaultBlockUntilMs: r,
                requireBlockUntilMs: n,
                useTrainingShellOnlyPrompt: o,
                includeWaitingForSubagentSignal: s
              } = e,
              i = GUe(e.perCallLimitMs),
              a = Math.round(i / 6e4),
              l = YUe({
                enableSubagentAwaiting: t,
                useTrainingShellOnlyPrompt: o
              }),
              c = o ? "Set to 0 for non-blocking status check." : `Set to 0 only together with ${l}, for a non-blocking status check of that ${t ? "shell or subagent" : "shell"}.`,
              u = n ? `Max sleep time to block before returning (in milliseconds). Required. ${c} Must not exceed ${i} (${a} minutes).` : `Max sleep time to block before returning (in milliseconds). Defaults to ${r}ms. ${c} Must not exceed ${i} (${a} minutes).`,
              d = (e, t) => {
                if (!0 === e.waiting_for_subagent) return;
                const n = "shell_id" === l ? e.shell_id : e.task_id;
                "" === rBe("string" == typeof n ? n : "") && 0 === eBe(e.block_until_ms, r) && t.addIssue({
                  code: Tee.eq.custom,
                  path: [l],
                  message: VUe(l)
                });
              },
              p = qUe(ys.ai().max(i, `block_until_ms must be at most ${i} (${a} minutes)`)),
              h = n ? p.describe(u) : p.optional().describe(u),
              m = ys.vk(e => "number" == typeof e ? String(e) : e, ys.Yj().optional()).describe(o ? "Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0." : t ? "Optional shell or subagent id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0." : "Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0."),
              f = ys.Yj().optional().describe(t ? "Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries. Not supported for awaiting subagents: you MUST leave this argument unset." : "Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries.");
            if (!t && !o) {
              const t = KY(ys.Ik({
                shell_id: m,
                block_until_ms: h,
                pattern: f,
                ...(s ? {
                  waiting_for_subagent: ys.zM().optional().describe("Set this to true if you are waiting for subagent(s) to complete. Remember you should NOT be doing this and instead end your turn or do parallel work.")
                } : {})
              }), e.machineIds, e.machineIdParameterSchema);
              return ys.vk(e => {
                if (null === e || "object" != typeof e || Array.isArray(e)) return e;
                const {
                  shellId: t,
                  taskId: r,
                  ...n
                } = e;
                if (void 0 !== n.shell_id) return n;
                const o = {
                    task_id: n.task_id,
                    shellId: t,
                    taskId: r
                  },
                  s = Object.keys(o).find(e => void 0 !== o[e]);
                return void 0 !== s ? Hm(KUe.applied({
                  ...n,
                  shell_id: o[s]
                }, {
                  log: {
                    alias: s
                  }
                })).value : n;
              }, t.superRefine(d).transform(({
                shell_id: e,
                ...t
              }) => ({
                task_id: e,
                ...t
              })));
            }
            return KY(ys.Ik({
              task_id: m,
              block_until_ms: h,
              pattern: f
            }), e.machineIds, e.machineIdParameterSchema).superRefine(d);
          }({
            enableSubagentAwaiting: i,
            defaultBlockUntilMs: h,
            requireBlockUntilMs: m,
            useTrainingShellOnlyPrompt: o,
            includeWaitingForSubagentSignal: l,
            perCallLimitMs: f,
            machineIds: t.machineIds,
            machineIdParameterSchema: t.machineIdParameterSchema
          }),
          v = ys.vk(e => function (e, t) {
            if (null === e || "object" != typeof e || Array.isArray(e)) return e;
            if (!t.enableAwaitTerminalPathCompat) return e;
            const r = {
              ...e
            };
            if ("string" == typeof r.task_id && r.task_id.trim().length > 0 || "number" == typeof r.task_id && Number.isFinite(r.task_id) || "string" == typeof r.shell_id && r.shell_id.trim().length > 0 || "number" == typeof r.shell_id && Number.isFinite(r.shell_id) || void 0 === r.path) return r;
            const n = "string" == typeof r.path ? (0, _K.fg)(r.path) : null;
            if (null === n) {
              const e = Hm(ZUe.refused("not_a_terminal_path", "path must be a path to a terminal file"));
              throw new Error(e.message);
            }
            return r.task_id = String(n.id), r.shell_id = r.task_id, Hm(ZUe.applied(r)), r;
          }(e, {
            enableAwaitTerminalPathCompat: p
          }), y);
        return OY("AWAIT", {
          name: a,
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Use to sleep and check shell progress. Never sleep using shell."
          },
          descriptionGenerator: e => {
            const t = e.allTools.SHELL?.name,
              n = e.allTools.TASK?.name,
              s = function (e) {
                const {
                  version: t,
                  enableSubagentAwaiting: r,
                  hasShell: n,
                  taskToolName: s,
                  enableJobCompletionNotifications: i,
                  promptCacheTTLMs: l
                } = e;
                if (o) return "Poll a background shell.";
                switch (t) {
                  case "cursor-0226":
                  case "dsv3-1205":
                  case "dsv3-1018":
                  case "gpt5-codex":
                  case "codex-cloud":
                  case "latest":
                  case "haiku":
                    return i ? _Be({
                      enableSubagentAwaiting: r,
                      hasShell: n,
                      toolName: a,
                      taskToolName: s,
                      promptCacheTTLMs: l,
                      perCallLimitMs: f
                    }) : function (e) {
                      const {
                        enableSubagentAwaiting: t,
                        hasShell: r
                      } = e;
                      return `Poll a background ${t ? "shell or subagent" : "shell"} job. For work that does not have a ${t ? "task id" : "shell id"}, you can omit the ${t ? "task_id" : "shell_id"} arg to sleep for the full \`block_until_ms\` duration (prefer this over sleeping in the shell, because it renders nicely to the user).\n\nMonitor backgrounded jobs as follows:\n- Never poll a task whose tool result says it was "manually backgrounded by the user".\n- When you spawn a command directly into the background (\`block_until_ms: 0\`), check status immediately by reading the output file to confirm the command didn't fail to start.\n- Poll repeatedly to monitor by using this tool between checks (set \`block_until_ms\` to control how long to wait). If the file gets large, read from the end of the file to capture the latest content.\n- Pick your polling intervals using best guess/judgment based on any knowledge you have about the command and its expected runtime, and any output from monitoring the job. When no new output, exponential backoff is a good strategy (e.g. 2000ms, 4000ms, 8000ms, 16000ms...), using educated guess for min and max wait.${r ? "\n- Shell only guidance:\n  - Waiting until a regex matches the output can be useful for e.g. known startup/status/error logs.\n  - HARD STOPPING CONSTRAINT: Don't stop polling until (a) job terminates, (b) the command reaches a healthy steady state (only for non-terminating command, e.g. dev server/watcher), or (c) command is hung - follow guidance below.\n  - Output file header has `pid` and `running_for_ms` (updated every 5000ms).\n  - When finished, footer with `exit_code` and `elapsed_ms` appears (regex only matches the body, not header/footer).\n  - If taking longer than expected and the command seems like it is hung (use judgment based on type of command), kill the process if safe to do so using the pid that appears in the header. If possible, try to fix the hang and proceed." : ""}`;
                    }({
                      enableSubagentAwaiting: r,
                      hasShell: n
                    });
                  default:
                    throw new Error(`Unhandled version: ${t}`);
                }
              }({
                version: r,
                enableSubagentAwaiting: i && void 0 !== n,
                hasShell: void 0 !== t,
                taskToolName: n,
                enableJobCompletionNotifications: u,
                promptCacheTTLMs: d
              });
            return s;
          },
          parameters: y,
          execute: zY(v, async (r, n, o, s) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const u = jUe(a, (0, ph.VI)(r.withName("awaitExecute")), !1).ctx,
                d = ZY(t.machineIds, o),
                p = o.task_id ?? o.shell_id ?? "",
                m = rBe(p);
              if ("" === m && "" !== p.trim()) {
                const e = new Jm();
                e.report(XUe.applied(m)), e.flush(u);
              }
              const f = Math.min(eBe(o.block_until_ms, h), t.maxBlockUntilMs ?? Number.POSITIVE_INFINITY),
                y = new Fg.wj({
                  taskId: m,
                  blockUntilMs: f,
                  regex: o.pattern
                }),
                v = new Fg.$0({
                  args: y,
                  result: void 0
                });
              return n.executeToolCall(u, QUe(v), s.toolCallId, async r => {
                if (l && !0 === o.waiting_for_subagent) throw WUe();
                const n = Date.now(),
                  a = n + f,
                  p = s.contextInjectionSignal;
                if (!m) {
                  if (0 === f) throw new LY(`Invalid arguments:\n${g}: ${VUe(g)}`);
                  const e = Date.now();
                  zUe.debug(u, "nal.await_stall.sleep_start", {
                    blockUntilMs: f,
                    callId: s.toolCallId
                  });
                  const t = await mBe(r, f, p),
                    n = Date.now() - e;
                  zUe.debug(u, "nal.await_stall.sleep_completed", {
                    blockUntilMs: f,
                    actualSleepMs: n,
                    sleepOutcome: t,
                    callId: s.toolCallId
                  });
                  const o = "steer_release" === t ? n : f;
                  return new Fg.mK({
                    result: {
                      case: "success",
                      value: new Fg.uo({
                        awaitResult: {
                          case: "complete",
                          value: new Fg.nU({
                            taskId: "",
                            runtimeMs: BigInt(o),
                            outputFilePath: "",
                            outputLength: BigInt(0),
                            regexRequested: !1,
                            regexMatch: void 0,
                            wakeReason: "steer_release" === t ? hBe : void 0
                          })
                        }
                      })
                    }
                  });
                }
                const h = void 0 !== o.pattern && o.pattern.trim().length > 0,
                  y = function (e) {
                    if (!e) return;
                    if (0 === e.trim().length) return;
                    let t;
                    try {
                      t = b2.compile(e, b2.MULTILINE);
                    } catch (e) {
                      if (!(e instanceof A1)) throw e;
                      throw new LY(`pattern is not valid RE2 syntax: ${e.getDescription()}. RE2 has no lookahead, lookbehind or backreferences.`);
                    }
                    return {
                      find: e => t.matcher(e).find(),
                      firstMatch(e) {
                        const r = t.matcher(e);
                        return r.find() ? r.group() ?? "" : "";
                      }
                    };
                  }(o.pattern);
                if (!tBe(m)) {
                  if (!i) throw WUe();
                  if (h) throw new LY("Regex awaiting is not available for subagents. Run Await without regex, or await a shell task id instead.");
                  const o = em(r);
                  if (0 === (o ?? "").trim().length) throw new Error("Awaiting subagent tasks requires a non-empty conversationId in the agent context");
                  let a;
                  const l = async () => (void 0 !== a || (a = t.agentTranscriptsFolder ? await async function (e, t, r, n, o, s) {
                      if (!n) return;
                      const i = [fBe(n, `${r}.jsonl`), fBe(n, `${r}/${r}.jsonl`), ...(s ? [fBe(n, `${s}/subagents/${r}.jsonl`)] : [])];
                      for (const r of i) {
                        const n = await bBe(e, t, r, o).catch(() => {});
                        if (n?.exists) return r;
                      }
                      const a = t.get(GW.bL4),
                        l = await a.execute(e, new j.xe({
                          path: n,
                          toolCallId: o,
                          timeoutMs: 2e3
                        })).catch(() => {});
                      if (l) switch (l.result.case) {
                        case "success":
                          {
                            const e = l.result.value.directoryTreeRoot;
                            if (!e) return;
                            return gBe(e, `${r}.jsonl`);
                          }
                        case "timeout":
                          {
                            const e = l.result.value.directoryTreeRoot;
                            if (!e) return;
                            return gBe(e, `${r}.jsonl`);
                          }
                        default:
                          return;
                      }
                    }(r, e, m, t.agentTranscriptsFolder, s.toolCallId, o) : void 0), a),
                    u = async t => t ? bBe(r, e, t, s.toolCallId).catch(() => ({
                      exists: !1,
                      content: "",
                      outputLength: 0
                    })) : {
                      exists: !1,
                      content: "",
                      outputLength: 0
                    },
                    d = e => new Fg.mK({
                      result: {
                        case: "success",
                        value: new Fg.uo({
                          awaitResult: e
                        })
                      }
                    }),
                    [g, y] = r.withCancel(),
                    v = (async () => {
                      if (c) {
                        const t = e.get(GW.rz0);
                        return await t.execute(g, new EOe.TN({
                          agentId: m,
                          timeoutMs: f
                        }));
                      }
                      const n = (() => {
                        try {
                          return e.get(GW.ZnQ);
                        } catch {
                          throw new Error("Awaiting subagent ids is not available in this environment (subagent executor resource is not registered).");
                        }
                      })();
                      zUe.debug(r, "nal.await_stall.legacy_subagent_fallback", {
                        taskId: m,
                        blockUntilMs: f,
                        callId: s.toolCallId,
                        reason: "bounded_await_disabled_for_client"
                      });
                      const i = 0 === f ? 1 : f,
                        a = r.withTimeout(i),
                        u = await n.execute(a, new GW.Pwd({
                          toolCallId: s.toolCallId,
                          resumeAgentId: m,
                          parentConversationId: o,
                          prompt: "",
                          readonly: !0,
                          runInBackground: !1,
                          subagentType: t.defaultSubagentType ?? "generalPurpose",
                          modelId: t.defaultModelId ?? "default-model"
                        }));
                      switch (u.result.case) {
                        case "success":
                          {
                            const e = u.result.value;
                            return new EOe.zJ({
                              result: {
                                case: "complete",
                                value: new EOe.bE({
                                  agentId: e.agentId || m,
                                  finalMessage: e.finalMessage,
                                  transcriptPath: await l(),
                                  toolCallCount: e.toolCallCount
                                })
                              }
                            });
                          }
                        case "error":
                          {
                            const e = u.result.value,
                              t = e.error || "";
                            return yBe(t) ? new EOe.zJ({
                              result: {
                                case: "stillRunning",
                                value: new EOe.L5({
                                  agentId: e.agentId || m,
                                  transcriptPath: await l()
                                })
                              }
                            }) : vBe(t) ? new EOe.zJ({
                              result: {
                                case: "notFound",
                                value: new EOe.Hq({
                                  agentId: e.agentId || m
                                })
                              }
                            }) : new EOe.zJ({
                              result: {
                                case: "error",
                                value: new EOe.Y({
                                  agentId: e.agentId || m,
                                  error: t
                                })
                              }
                            });
                          }
                        case void 0:
                          return new EOe.zJ({
                            result: {
                              case: "error",
                              value: new EOe.Y({
                                agentId: m,
                                error: "Unknown legacy subagent await result"
                              })
                            }
                          });
                        default:
                          {
                            const e = u.result;
                            throw new Error(`Unhandled legacy subagent result case: ${e}`);
                          }
                      }
                    })();
                  let w,
                    b = !1;
                  {
                    let e;
                    const t = new Promise(t => {
                      void 0 !== p && (p.hasPendingUserInjections() ? t("steer_release") : e = p.onUserInjectionAdmitted(() => {
                        t("steer_release");
                      }));
                    });
                    try {
                      const e = await Promise.race([v.then(e => ({
                        kind: "result",
                        result: e
                      }), e => ({
                        kind: "error",
                        error: e
                      })), t.then(() => ({
                        kind: "steer_release"
                      }))]);
                      if ("error" === e.kind) throw e.error;
                      "steer_release" === e.kind ? (b = !0, y(), v.catch(() => {}), w = new EOe.zJ({
                        result: {
                          case: "stillRunning",
                          value: new EOe.L5({
                            agentId: m,
                            transcriptPath: await l()
                          })
                        }
                      })) : w = e.result;
                    } finally {
                      e?.();
                    }
                  }
                  switch (pBe(r), w.result.case) {
                    case "complete":
                      {
                        const e = w.result.value.transcriptPath ?? (await l()),
                          t = await u(e),
                          r = Math.max(0, Date.now() - n);
                        return d({
                          case: "complete",
                          value: new Fg.nU({
                            taskId: m,
                            runtimeMs: BigInt(r),
                            outputFilePath: e ?? "",
                            outputLength: BigInt(t.outputLength),
                            regexRequested: !1,
                            regexMatch: void 0
                          })
                        });
                      }
                    case "stillRunning":
                      {
                        const e = w.result.value.transcriptPath ?? (await l()),
                          t = await u(e),
                          r = Math.max(0, Date.now() - n);
                        return d({
                          case: "stillRunning",
                          value: new Fg.Hr({
                            taskId: m,
                            runtimeMs: BigInt(r),
                            outputFilePath: e ?? "",
                            outputLength: BigInt(t.outputLength),
                            regexRequested: !1,
                            regexMatch: void 0,
                            wakeReason: b ? hBe : void 0
                          })
                        });
                      }
                    case "notFound":
                      {
                        const e = await l(),
                          t = await u(e);
                        if (t.exists) {
                          const r = Math.max(0, Date.now() - n);
                          return d({
                            case: "complete",
                            value: new Fg.nU({
                              taskId: m,
                              runtimeMs: BigInt(r),
                              outputFilePath: e ?? "",
                              outputLength: BigInt(t.outputLength),
                              regexRequested: !1,
                              regexMatch: void 0
                            })
                          });
                        }
                        throw new Error("Subagent not found");
                      }
                    case "error":
                      {
                        const e = w.result.value.error || "";
                        (yBe(e) || vBe(e)) && pBe(r);
                        const t = e.replace(/^\[([a-z_]+)\](?:\s|$)/, "");
                        throw new Error(t.length > 0 ? `Subagent ${m} failed: ${t}` : `Subagent ${m} failed`);
                      }
                    case void 0:
                      throw new Error("Unknown subagent await result");
                    default:
                      {
                        const e = w.result;
                        throw new Error(`Unhandled subagent await result case: ${e}`);
                      }
                  }
                }
                const v = WY({
                    terminalsFolder: t.terminalsFolder,
                    machineId: d
                  }),
                  w = v ? fBe(v, `${m}.txt`) : "";
                if (!w) throw new Error("Cannot await shell task: terminals folder is unavailable");
                let b,
                  _ = !1;
                for (;;) {
                  pBe(r);
                  const t = await bBe(r, e, w, s.toolCallId, d).catch(e => {
                    throw new Error(e instanceof Error ? e.message : "Failed to read shell output");
                  });
                  if (!t.exists) throw new Error(`No shell found for id ${m}`);
                  const o = t.exists ? oBe(t.content) : {
                      isComplete: !1,
                      runtimeMs: void 0,
                      exitCode: void 0
                    },
                    i = t.exists ? sBe(t.content) : void 0,
                    l = Date.now();
                  void 0 !== i && i !== b?.runningForMs && (b = {
                    runningForMs: i,
                    readAtMs: l
                  });
                  const c = o.runtimeMs ?? (o.isComplete || void 0 === b ? i : aBe(l, iBe(t.content), b)) ?? Math.max(0, l - n),
                    u = cBe(y, dBe(t.content)),
                    g = t.exists && u.matched,
                    v = h && u.matched ? uBe(u.firstMatch) : void 0;
                  if (o.isComplete) {
                    const e = lBe(t.content);
                    if ("succeeded" === e || "failed" === e || "aborted" === e) {
                      const t = "aborted" === e;
                      yke(r, m, {
                        exitCode: t ? null : o.exitCode ?? null,
                        aborted: t
                      });
                    }
                    return new Fg.mK({
                      result: {
                        case: "success",
                        value: new Fg.uo({
                          awaitResult: {
                            case: "complete",
                            value: new Fg.nU({
                              taskId: m,
                              runtimeMs: BigInt(Math.max(0, c)),
                              outputFilePath: w,
                              outputLength: BigInt(t.outputLength),
                              regexRequested: h,
                              regexMatch: v,
                              exitCode: o.exitCode
                            })
                          }
                        })
                      }
                    });
                  }
                  if (g) return new Fg.mK({
                    result: {
                      case: "success",
                      value: new Fg.uo({
                        awaitResult: {
                          case: "stillRunning",
                          value: new Fg.Hr({
                            taskId: m,
                            runtimeMs: BigInt(Math.max(0, c)),
                            outputFilePath: w,
                            outputLength: BigInt(t.outputLength),
                            regexRequested: h,
                            regexMatch: v
                          })
                        }
                      })
                    }
                  });
                  const S = 0 === f || Date.now() >= a,
                    x = _ || !0 === p?.hasPendingUserInjections();
                  if (S || x) return new Fg.mK({
                    result: {
                      case: "success",
                      value: new Fg.uo({
                        awaitResult: {
                          case: "stillRunning",
                          value: new Fg.Hr({
                            taskId: m,
                            runtimeMs: BigInt(Math.max(0, c)),
                            outputFilePath: w,
                            outputLength: BigInt(t.outputLength),
                            regexRequested: h,
                            regexMatch: v,
                            wakeReason: x ? hBe : void 0
                          })
                        }
                      })
                    }
                  });
                  "steer_release" === (await mBe(r, 250, p)) && (_ = !0);
                }
              }, e => QUe(new Fg.$0({
                ...v,
                result: e
              })));
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              JUe(a);
            }
          }, QUe(new Fg.$0())),
          render: async (e, t, r) => {
            const n = e => e.regexRequested ? void 0 !== e.regexMatch && e.regexMatch.length > 0 ? `Pattern matched: ${e.regexMatch ?? ""}`.trimEnd() : "Pattern did NOT match." : "",
              o = function (e) {
                if (!e || void 0 === e.case) return {
                  case: void 0
                };
                if ("success" === e.case) {
                  const t = e.value.awaitResult;
                  return t && void 0 !== t.case ? "complete" === t.case ? {
                    case: "complete",
                    value: t.value
                  } : "stillRunning" === t.case ? {
                    case: "stillRunning",
                    value: t.value
                  } : {
                    case: void 0
                  } : {
                    case: void 0
                  };
                }
                if ("error" === e.case) return {
                  case: "error",
                  value: e.value
                };
                const t = e;
                return "complete" === t.case ? {
                  case: "complete",
                  value: t.value
                } : "stillRunning" === t.case ? {
                  case: "stillRunning",
                  value: t.value
                } : "error" === t.case ? {
                  case: "error",
                  value: t.value
                } : {
                  case: void 0
                };
              }(t.result);
            switch (o.case) {
              case "complete":
                {
                  const e = o.value;
                  if (0 === e.taskId.trim().length) {
                    const t = (e => {
                      const t = nBe(e ?? BigInt(0));
                      return t <= 0 ? "Slept briefly." : `Slept for ${Math.max(1, Math.ceil(t / 1e3))}s.`;
                    })(e.runtimeMs);
                    return $c(e.wakeReason === hBe ? `${t} Sleep released early: a new user message is arriving.` : t);
                  }
                  const t = n(e),
                    r = tBe(e.taskId) ? e.exitCode : void 0;
                  let s;
                  if (tBe(e.taskId)) {
                    s = `Task completed in ${(e.runtimeMs ?? BigInt(0)).toString()}ms with exit code: ${void 0 !== r ? String(r) : "unknown"}.`;
                  } else s = "Task complete.";
                  return t.length > 0 && (s = `${s} ${t}`), $c(`${s}\noutput_file_path: ${e.outputFilePath}\noutput_length: ${e.outputLength.toString()}`);
                }
              case "stillRunning":
                {
                  const e = o.value,
                    t = n(e);
                  let r = tBe(e.taskId) ? `Task still running after ${(e.runtimeMs ?? BigInt(0)).toString()}ms...` : "Task still running.";
                  e.wakeReason === hBe && (r = `${r} Wait released early: a new user message is arriving.`);
                  return $c(`${t.length > 0 ? `${r} ${t}` : r}\noutput_file_path: ${e.outputFilePath}\noutput_length: ${e.outputLength.toString()}`);
                }
              case "error":
                return $c(`Error awaiting task: ${o.value.error}`);
              case void 0:
                return $c("Unknown error");
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return QUe(new Fg.$0({
              result: new Fg.mK({
                result: {
                  case: "error",
                  value: new Fg.vH({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var xBe = function (e, t, r) {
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
        kBe = function (e) {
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
      const TBe = (0, dt.h)("agent/tools/ai-attribution");
      function EBe(e) {
        return xn.posix.isAbsolute(e) || xn.win32.isAbsolute(e);
      }
      function CBe(e) {
        return new X.Dm_({
          tool: {
            case: "aiAttributionToolCall",
            value: e
          }
        });
      }