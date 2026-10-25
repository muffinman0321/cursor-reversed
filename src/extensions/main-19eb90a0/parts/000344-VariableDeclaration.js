const nF = (e, t, r) => {
        r = r ?? "latest";
        const n = !0 === t.enableSubagentAwaiting,
          s = !0 === t.useTrainingShellOnlyPrompt,
          o = !1 !== t.enableAwaitForSubagents,
          i = n && o && !s,
          a = i || s ? "Await" : EU,
          c = !0 === t.fixClaudeSubagentAwait && a === EU,
          u = !0 === t.enableBoundedSubagentAwait,
          p = !0 === t.enableJobCompletionNotifications,
          m = t.promptCacheTTLMs,
          h = !0 === t.enableAwaitTerminalPathCompat,
          f = t.defaultBlockUntilMs ?? 3e4,
          g = !0 === t.requireBlockUntilMs,
          y = TU(t.perCallLimitMs),
          w = PU({
            enableSubagentAwaiting: i,
            useTrainingShellOnlyPrompt: s
          }),
          v = function (e) {
            const {
                enableSubagentAwaiting: t,
                defaultBlockUntilMs: r,
                requireBlockUntilMs: n,
                useTrainingShellOnlyPrompt: s,
                includeWaitingForSubagentSignal: o
              } = e,
              i = TU(e.perCallLimitMs),
              a = Math.round(i / 6e4),
              c = PU({
                enableSubagentAwaiting: t,
                useTrainingShellOnlyPrompt: s
              }),
              l = s ? "Set to 0 for non-blocking status check." : `Set to 0 only together with ${c}, for a non-blocking status check of that ${t ? "shell or subagent" : "shell"}.`,
              u = n ? `Max sleep time to block before returning (in milliseconds). Required. ${l} Must not exceed ${i} (${a} minutes).` : `Max sleep time to block before returning (in milliseconds). Defaults to ${r}ms. ${l} Must not exceed ${i} (${a} minutes).`,
              d = (e, t) => {
                if (!0 === e.waiting_for_subagent) return;
                const n = "shell_id" === c ? e.shell_id : e.task_id;
                "" === DU("string" == typeof n ? n : "") && 0 === qU(e.block_until_ms, r) && t.addIssue({
                  code: kB.eq.custom,
                  path: [c],
                  message: AU(c)
                });
              },
              p = SU(nt.ai().max(i, `block_until_ms must be at most ${i} (${a} minutes)`)),
              m = n ? p.describe(u) : p.optional().describe(u),
              h = nt.vk(e => "number" == typeof e ? String(e) : e, nt.Yj().optional()).describe(s ? "Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0." : t ? "Optional shell or subagent id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0." : "Optional shell id to poll. If omitted, this tool sleeps for the full block_until_ms duration and then returns. Required when block_until_ms is 0."),
              f = nt.Yj().optional().describe(t ? "Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries. Not supported for awaiting subagents: you MUST leave this argument unset." : "Block until the regex matches stdout/stderr stream (or task completes). Matches anywhere in the shell output, not just new output. Will not match terminal file headers or footers, e.g. exit_code. Accepts RE2 regex syntax (no lookahead, lookbehind or backreferences), compiled in multiline mode so ^ and $ match at line boundaries.");
            if (!t && !s) {
              const t = Wr(nt.Ik({
                shell_id: h,
                block_until_ms: m,
                pattern: f,
                ...(o ? {
                  waiting_for_subagent: nt.zM().optional().describe("Set this to true if you are waiting for subagent(s) to complete. Remember you should NOT be doing this and instead end your turn or do parallel work.")
                } : {})
              }), e.machineIds, e.machineIdParameterSchema);
              return nt.vk(e => {
                if (null === e || "object" != typeof e || Array.isArray(e)) return e;
                const {
                  shellId: t,
                  taskId: r,
                  ...n
                } = e;
                if (void 0 !== n.shell_id) return n;
                const s = {
                    task_id: n.task_id,
                    shellId: t,
                    taskId: r
                  },
                  o = Object.keys(s).find(e => void 0 !== s[e]);
                return void 0 !== o ? G(JU.applied({
                  ...n,
                  shell_id: s[o]
                }, {
                  log: {
                    alias: o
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
            return Wr(nt.Ik({
              task_id: h,
              block_until_ms: m,
              pattern: f
            }), e.machineIds, e.machineIdParameterSchema).superRefine(d);
          }({
            enableSubagentAwaiting: i,
            defaultBlockUntilMs: f,
            requireBlockUntilMs: g,
            useTrainingShellOnlyPrompt: s,
            includeWaitingForSubagentSignal: c,
            perCallLimitMs: y,
            machineIds: t.machineIds,
            machineIdParameterSchema: t.machineIdParameterSchema
          }),
          _ = nt.vk(e => function (e, t) {
            if (null === e || "object" != typeof e || Array.isArray(e)) return e;
            if (!t.enableAwaitTerminalPathCompat) return e;
            const r = {
              ...e
            };
            if ("string" == typeof r.task_id && r.task_id.trim().length > 0 || "number" == typeof r.task_id && Number.isFinite(r.task_id) || "string" == typeof r.shell_id && r.shell_id.trim().length > 0 || "number" == typeof r.shell_id && Number.isFinite(r.shell_id) || void 0 === r.path) return r;
            const n = "string" == typeof r.path ? (0, Is.fg)(r.path) : null;
            if (null === n) {
              const e = G(RU.refused("not_a_terminal_path", "path must be a path to a terminal file"));
              throw new Error(e.message);
            }
            return r.task_id = String(n.id), r.shell_id = r.task_id, G(RU.applied(r)), r;
          }(e, {
            enableAwaitTerminalPathCompat: h
          }), v);
        return Ar("AWAIT", {
          name: a,
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Use to sleep and check shell progress. Never sleep using shell."
          },
          descriptionGenerator: e => {
            const t = e.allTools.SHELL?.name,
              n = e.allTools.TASK?.name,
              o = function (e) {
                const {
                  version: t,
                  enableSubagentAwaiting: r,
                  hasShell: n,
                  taskToolName: o,
                  enableJobCompletionNotifications: i,
                  promptCacheTTLMs: c
                } = e;
                if (s) return "Poll a background shell.";
                switch (t) {
                  case "cursor-0226":
                  case "dsv3-1205":
                  case "dsv3-1018":
                  case "gpt5-codex":
                  case "codex-cloud":
                  case "latest":
                  case "haiku":
                    return i ? rF({
                      enableSubagentAwaiting: r,
                      hasShell: n,
                      toolName: a,
                      taskToolName: o,
                      promptCacheTTLMs: c,
                      perCallLimitMs: y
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
                enableJobCompletionNotifications: p,
                promptCacheTTLMs: m
              });
            return o;
          },
          parameters: v,
          execute: $r(_, async (r, n, s, o) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = kU(a, (0, d.VI)(r.withName("awaitExecute")), !1).ctx,
                p = Kr(t.machineIds, s),
                m = s.task_id ?? s.shell_id ?? "",
                h = DU(m);
              if ("" === h && "" !== m.trim()) {
                const e = new L();
                e.report(BU.applied(h)), e.flush(l);
              }
              const g = Math.min(qU(s.block_until_ms, f), t.maxBlockUntilMs ?? Number.POSITIVE_INFINITY),
                y = new vU.wj({
                  taskId: h,
                  blockUntilMs: g,
                  regex: s.pattern
                }),
                v = new vU.$0({
                  args: y,
                  result: void 0
                });
              return n.executeToolCall(l, MU(v), o.toolCallId, async r => {
                if (c && !0 === s.waiting_for_subagent) throw CU();
                const n = Date.now(),
                  a = n + g,
                  d = o.contextInjectionSignal;
                if (!h) {
                  if (0 === g) throw new Mr(`Invalid arguments:\n${w}: ${AU(w)}`);
                  const e = Date.now();
                  xU.debug(l, "nal.await_stall.sleep_start", {
                    blockUntilMs: g,
                    callId: o.toolCallId
                  });
                  const t = await VU(r, g, d),
                    n = Date.now() - e;
                  xU.debug(l, "nal.await_stall.sleep_completed", {
                    blockUntilMs: g,
                    actualSleepMs: n,
                    sleepOutcome: t,
                    callId: o.toolCallId
                  });
                  const s = "steer_release" === t ? n : g;
                  return new vU.mK({
                    result: {
                      case: "success",
                      value: new vU.uo({
                        awaitResult: {
                          case: "complete",
                          value: new vU.nU({
                            taskId: "",
                            runtimeMs: BigInt(s),
                            outputFilePath: "",
                            outputLength: BigInt(0),
                            regexRequested: !1,
                            regexMatch: void 0,
                            wakeReason: "steer_release" === t ? KU : void 0
                          })
                        }
                      })
                    }
                  });
                }
                const m = void 0 !== s.pattern && s.pattern.trim().length > 0,
                  f = function (e) {
                    if (!e) return;
                    if (0 === e.trim().length) return;
                    let t;
                    try {
                      t = el.L3.compile(e, el.L3.MULTILINE);
                    } catch (e) {
                      if (!(e instanceof el.pB)) throw e;
                      throw new Mr(`pattern is not valid RE2 syntax: ${e.getDescription()}. RE2 has no lookahead, lookbehind or backreferences.`);
                    }
                    return {
                      find: e => t.matcher(e).find(),
                      firstMatch(e) {
                        const r = t.matcher(e);
                        return r.find() ? r.group() ?? "" : "";
                      }
                    };
                  }(s.pattern);
                if (!OU(h)) {
                  if (!i) throw CU();
                  if (m) throw new Mr("Regex awaiting is not available for subagents. Run Await without regex, or await a shell task id instead.");
                  const s = (0, O.Hv)(r);
                  if (0 === (s ?? "").trim().length) throw new Error("Awaiting subagent tasks requires a non-empty conversationId in the agent context");
                  let a;
                  const c = async () => (void 0 !== a || (a = t.agentTranscriptsFolder ? await async function (e, t, r, n, s, o) {
                      if (!n) return;
                      const i = [YU(n, `${r}.jsonl`), YU(n, `${r}/${r}.jsonl`), ...(o ? [YU(n, `${o}/subagents/${r}.jsonl`)] : [])];
                      for (const r of i) {
                        const n = await tF(e, t, r, s).catch(() => {});
                        if (n?.exists) return r;
                      }
                      const a = t.get(gt.bL4),
                        c = await a.execute(e, new sE.xe({
                          path: n,
                          toolCallId: s,
                          timeoutMs: 2e3
                        })).catch(() => {});
                      if (c) switch (c.result.case) {
                        case "success":
                          {
                            const e = c.result.value.directoryTreeRoot;
                            if (!e) return;
                            return ZU(e, `${r}.jsonl`);
                          }
                        case "timeout":
                          {
                            const e = c.result.value.directoryTreeRoot;
                            if (!e) return;
                            return ZU(e, `${r}.jsonl`);
                          }
                        default:
                          return;
                      }
                    }(r, e, h, t.agentTranscriptsFolder, o.toolCallId, s) : void 0), a),
                    l = async t => t ? tF(r, e, t, o.toolCallId).catch(() => ({
                      exists: !1,
                      content: "",
                      outputLength: 0
                    })) : {
                      exists: !1,
                      content: "",
                      outputLength: 0
                    },
                    p = e => new vU.mK({
                      result: {
                        case: "success",
                        value: new vU.uo({
                          awaitResult: e
                        })
                      }
                    }),
                    [f, y] = r.withCancel(),
                    w = (async () => {
                      if (u) {
                        const t = e.get(gt.rz0);
                        return await t.execute(f, new SB.TN({
                          agentId: h,
                          timeoutMs: g
                        }));
                      }
                      const n = (() => {
                        try {
                          return e.get(gt.ZnQ);
                        } catch {
                          throw new Error("Awaiting subagent ids is not available in this environment (subagent executor resource is not registered).");
                        }
                      })();
                      xU.debug(r, "nal.await_stall.legacy_subagent_fallback", {
                        taskId: h,
                        blockUntilMs: g,
                        callId: o.toolCallId,
                        reason: "bounded_await_disabled_for_client"
                      });
                      const i = 0 === g ? 1 : g,
                        a = r.withTimeout(i),
                        l = await n.execute(a, new gt.Pwd({
                          toolCallId: o.toolCallId,
                          resumeAgentId: h,
                          parentConversationId: s,
                          prompt: "",
                          readonly: !0,
                          runInBackground: !1,
                          subagentType: t.defaultSubagentType ?? "generalPurpose",
                          modelId: t.defaultModelId ?? "default-model"
                        }));
                      switch (l.result.case) {
                        case "success":
                          {
                            const e = l.result.value;
                            return new SB.zJ({
                              result: {
                                case: "complete",
                                value: new SB.bE({
                                  agentId: e.agentId || h,
                                  finalMessage: e.finalMessage,
                                  transcriptPath: await c(),
                                  toolCallCount: e.toolCallCount
                                })
                              }
                            });
                          }
                        case "error":
                          {
                            const e = l.result.value,
                              t = e.error || "";
                            return QU(t) ? new SB.zJ({
                              result: {
                                case: "stillRunning",
                                value: new SB.L5({
                                  agentId: e.agentId || h,
                                  transcriptPath: await c()
                                })
                              }
                            }) : XU(t) ? new SB.zJ({
                              result: {
                                case: "notFound",
                                value: new SB.Hq({
                                  agentId: e.agentId || h
                                })
                              }
                            }) : new SB.zJ({
                              result: {
                                case: "error",
                                value: new SB.Y({
                                  agentId: e.agentId || h,
                                  error: t
                                })
                              }
                            });
                          }
                        case void 0:
                          return new SB.zJ({
                            result: {
                              case: "error",
                              value: new SB.Y({
                                agentId: h,
                                error: "Unknown legacy subagent await result"
                              })
                            }
                          });
                        default:
                          {
                            const e = l.result;
                            throw new Error(`Unhandled legacy subagent result case: ${e}`);
                          }
                      }
                    })();
                  let v,
                    _ = !1;
                  {
                    let e;
                    const t = new Promise(t => {
                      void 0 !== d && (d.hasPendingUserInjections() ? t("steer_release") : e = d.onUserInjectionAdmitted(() => {
                        t("steer_release");
                      }));
                    });
                    try {
                      const e = await Promise.race([w.then(e => ({
                        kind: "result",
                        result: e
                      }), e => ({
                        kind: "error",
                        error: e
                      })), t.then(() => ({
                        kind: "steer_release"
                      }))]);
                      if ("error" === e.kind) throw e.error;
                      "steer_release" === e.kind ? (_ = !0, y(), w.catch(() => {}), v = new SB.zJ({
                        result: {
                          case: "stillRunning",
                          value: new SB.L5({
                            agentId: h,
                            transcriptPath: await c()
                          })
                        }
                      })) : v = e.result;
                    } finally {
                      e?.();
                    }
                  }
                  switch (WU(r), v.result.case) {
                    case "complete":
                      {
                        const e = v.result.value.transcriptPath ?? (await c()),
                          t = await l(e),
                          r = Math.max(0, Date.now() - n);
                        return p({
                          case: "complete",
                          value: new vU.nU({
                            taskId: h,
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
                        const e = v.result.value.transcriptPath ?? (await c()),
                          t = await l(e),
                          r = Math.max(0, Date.now() - n);
                        return p({
                          case: "stillRunning",
                          value: new vU.Hr({
                            taskId: h,
                            runtimeMs: BigInt(r),
                            outputFilePath: e ?? "",
                            outputLength: BigInt(t.outputLength),
                            regexRequested: !1,
                            regexMatch: void 0,
                            wakeReason: _ ? KU : void 0
                          })
                        });
                      }
                    case "notFound":
                      {
                        const e = await c(),
                          t = await l(e);
                        if (t.exists) {
                          const r = Math.max(0, Date.now() - n);
                          return p({
                            case: "complete",
                            value: new vU.nU({
                              taskId: h,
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
                        const e = v.result.value.error || "";
                        (QU(e) || XU(e)) && WU(r);
                        const t = e.replace(/^\[([a-z_]+)\](?:\s|$)/, "");
                        throw new Error(t.length > 0 ? `Subagent ${h} failed: ${t}` : `Subagent ${h} failed`);
                      }
                    case void 0:
                      throw new Error("Unknown subagent await result");
                    default:
                      {
                        const e = v.result;
                        throw new Error(`Unhandled subagent await result case: ${e}`);
                      }
                  }
                }
                const y = jr({
                    terminalsFolder: t.terminalsFolder,
                    machineId: p
                  }),
                  v = y ? YU(y, `${h}.txt`) : "";
                if (!v) throw new Error("Cannot await shell task: terminals folder is unavailable");
                let _,
                  b = !1;
                for (;;) {
                  WU(r);
                  const t = await tF(r, e, v, o.toolCallId, p).catch(e => {
                    throw new Error(e instanceof Error ? e.message : "Failed to read shell output");
                  });
                  if (!t.exists) throw new Error(`No shell found for id ${h}`);
                  const s = t.exists ? UU(t.content) : {
                      isComplete: !1,
                      runtimeMs: void 0,
                      exitCode: void 0
                    },
                    i = t.exists ? FU(t.content) : void 0,
                    c = Date.now();
                  void 0 !== i && i !== _?.runningForMs && (_ = {
                    runningForMs: i,
                    readAtMs: c
                  });
                  const l = s.runtimeMs ?? (s.isComplete || void 0 === _ ? i : LU(c, $U(t.content), _)) ?? Math.max(0, c - n),
                    u = GU(f, HU(t.content)),
                    y = t.exists && u.matched,
                    w = m && u.matched ? zU(u.firstMatch) : void 0;
                  if (s.isComplete) {
                    const e = jU(t.content);
                    if ("succeeded" === e || "failed" === e || "aborted" === e) {
                      const t = "aborted" === e;
                      rI(r, h, {
                        exitCode: t ? null : s.exitCode ?? null,
                        aborted: t
                      });
                    }
                    return new vU.mK({
                      result: {
                        case: "success",
                        value: new vU.uo({
                          awaitResult: {
                            case: "complete",
                            value: new vU.nU({
                              taskId: h,
                              runtimeMs: BigInt(Math.max(0, l)),
                              outputFilePath: v,
                              outputLength: BigInt(t.outputLength),
                              regexRequested: m,
                              regexMatch: w,
                              exitCode: s.exitCode
                            })
                          }
                        })
                      }
                    });
                  }
                  if (y) return new vU.mK({
                    result: {
                      case: "success",
                      value: new vU.uo({
                        awaitResult: {
                          case: "stillRunning",
                          value: new vU.Hr({
                            taskId: h,
                            runtimeMs: BigInt(Math.max(0, l)),
                            outputFilePath: v,
                            outputLength: BigInt(t.outputLength),
                            regexRequested: m,
                            regexMatch: w
                          })
                        }
                      })
                    }
                  });
                  const S = 0 === g || Date.now() >= a,
                    k = b || !0 === d?.hasPendingUserInjections();
                  if (S || k) return new vU.mK({
                    result: {
                      case: "success",
                      value: new vU.uo({
                        awaitResult: {
                          case: "stillRunning",
                          value: new vU.Hr({
                            taskId: h,
                            runtimeMs: BigInt(Math.max(0, l)),
                            outputFilePath: v,
                            outputLength: BigInt(t.outputLength),
                            regexRequested: m,
                            regexMatch: w,
                            wakeReason: k ? KU : void 0
                          })
                        }
                      })
                    }
                  });
                  "steer_release" === (await VU(r, 250, d)) && (b = !0);
                }
              }, e => MU(new vU.$0({
                ...v,
                result: e
              })));
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              IU(a);
            }
          }, MU(new vU.$0())),
          render: async (e, t, r) => {
            const n = e => e.regexRequested ? void 0 !== e.regexMatch && e.regexMatch.length > 0 ? `Pattern matched: ${e.regexMatch ?? ""}`.trimEnd() : "Pattern did NOT match." : "",
              s = function (e) {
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
            switch (s.case) {
              case "complete":
                {
                  const e = s.value;
                  if (0 === e.taskId.trim().length) {
                    const t = (e => {
                      const t = NU(e ?? BigInt(0));
                      return t <= 0 ? "Slept briefly." : `Slept for ${Math.max(1, Math.ceil(t / 1e3))}s.`;
                    })(e.runtimeMs);
                    return (0, l.hU)(e.wakeReason === KU ? `${t} Sleep released early: a new user message is arriving.` : t);
                  }
                  const t = n(e),
                    r = OU(e.taskId) ? e.exitCode : void 0;
                  let o;
                  if (OU(e.taskId)) {
                    o = `Task completed in ${(e.runtimeMs ?? BigInt(0)).toString()}ms with exit code: ${void 0 !== r ? String(r) : "unknown"}.`;
                  } else o = "Task complete.";
                  return t.length > 0 && (o = `${o} ${t}`), (0, l.hU)(`${o}\noutput_file_path: ${e.outputFilePath}\noutput_length: ${e.outputLength.toString()}`);
                }
              case "stillRunning":
                {
                  const e = s.value,
                    t = n(e);
                  let r = OU(e.taskId) ? `Task still running after ${(e.runtimeMs ?? BigInt(0)).toString()}ms...` : "Task still running.";
                  e.wakeReason === KU && (r = `${r} Wait released early: a new user message is arriving.`);
                  const o = t.length > 0 ? `${r} ${t}` : r;
                  return (0, l.hU)(`${o}\noutput_file_path: ${e.outputFilePath}\noutput_length: ${e.outputLength.toString()}`);
                }
              case "error":
                return (0, l.hU)(`Error awaiting task: ${s.value.error}`);
              case void 0:
                return (0, l.hU)("Unknown error");
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return MU(new vU.$0({
              result: new vU.mK({
                result: {
                  case: "error",
                  value: new vU.vH({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var sF = r(75178),
        oF = function (e, t, r) {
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
        iF = function (e) {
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
      const aF = (0, u.h)("agent/tools/ai-attribution");
      function cF(e) {
        return Ss.posix.isAbsolute(e) || Ss.win32.isAbsolute(e);
      }
      function lF(e) {
        return new ts.Dm_({
          tool: {
            case: "aiAttributionToolCall",
            value: e
          }
        });
      }