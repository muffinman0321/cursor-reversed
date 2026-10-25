const kYe = (e, t, r = "latest") => {
        const n = Object.freeze([...(t?.requestContext?.adminCommandDenylist ?? [])]),
          o = e.get(GW.wve),
          s = t?.fileOperationLockManager,
          i = t?.sandboxPromptEnabled ?? t?.sandboxEnabled ?? !1,
          a = t?.agentType === $X.BACKGROUND ? 6e5 : 3e4,
          l = t?.defaultBlockUntilMs ?? a,
          c = t?.useMinimalHarness ?? !1,
          u = t?.createReviewGate?.(t) ?? sYe,
          d = KY(u.addParameters(t?.parametersSchema ?? JGe({
            version: r,
            sandboxEnabled: t?.sandboxEnabled ?? !1,
            isReadonly: t?.isReadonly,
            enableBlockUntilMs: t?.enableBlockUntilMs,
            requireBlockUntilMs: t?.requireBlockUntilMs,
            defaultBlockUntilMs: l,
            perCallLimitMs: t?.perCallLimitMs,
            useMinimalHarness: c,
            enableJobProgressNotifications: t?.enableJobProgressNotifications
          })), t?.machineIds, t?.machineIdParameterSchema),
          p = zY(e => function (e, t, r) {
            return "cursor-0226" !== t || !0 !== r ? e : ys.vk(e => {
              if (null === e || "object" != typeof e) return e;
              const t = e;
              if (void 0 === t.block_until_ms && "number" == typeof t.timeout) {
                const {
                  timeout: e,
                  ...r
                } = t;
                return Hm(xYe.applied({
                  ...r,
                  block_until_ms: e
                })).value;
              }
              return e;
            }, e);
          }(KY(u.addParameters(JGe({
            version: r,
            sandboxEnabled: t?.sandboxEnabled ?? !1,
            isReadonly: t?.isReadonly,
            enableBlockUntilMs: t?.enableBlockUntilMs,
            strictArgParsing: !0 === e.strictArgParsing,
            requireBlockUntilMs: t?.requireBlockUntilMs,
            defaultBlockUntilMs: l,
            perCallLimitMs: t?.perCallLimitMs,
            useMinimalHarness: c,
            enableJobProgressNotifications: t?.enableJobProgressNotifications
          })), t?.machineIds, t?.machineIdParameterSchema), r, t?.enableBlockUntilMs), async (s, i, c, d) => {
            const p = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const h = iYe(p, (0, ph.VI)(s.withName("shellExecute")), !1),
                m = Date.now(),
                f = ZY(t?.machineIds, c),
                g = t?.shellType;
              let y = c.command;
              if (t?.enableCoAuthoredByTrailer) {
                const e = function (e) {
                    return WGe(e) ? nYe : QGe;
                  }(g),
                  t = e(y);
                mYe.increment(h.ctx, 1, {
                  modified: t !== y ? "true" : "false"
                }), y = t;
              }
              if (t?.enablePRGeneratedByFooter) {
                const e = function (e) {
                    return WGe(e) ? oYe : rYe;
                  }(g),
                  t = e(y);
                fYe.increment(h.ctx, 1, {
                  modified: t !== y ? "true" : "false"
                }), y = t;
              }
              const v = "working_directory" in c ? c.working_directory : void 0,
                w = t?.configTimeoutMs,
                b = function ({
                  rawArgs: e,
                  configTimeoutMs: t,
                  enableBlockUntilMs: r,
                  defaultBlockUntilMs: n,
                  defaultTimeoutMsForBlockUntil: o,
                  promptVersion: s
                }) {
                  const i = "is_background" in e && !0 === e.is_background;
                  let a, l, c, u;
                  if (r) {
                    const r = SYe("block_until_ms" in e ? e.block_until_ms : void 0),
                      o = r ?? n;
                    a = void 0 === t ? o : Math.min(o, t), l = 864e5, c = $._d.BACKGROUND, u = i || 0 === a || 0 === r;
                  } else {
                    const r = SYe("timeout" in e ? e.timeout : void 0);
                    a = t ?? r, void 0 === a && (a = QY(s) || "dsv3-1018" === s ? 3e5 : o), l = void 0, c = $._d.BACKGROUND, u = i;
                  }
                  return {
                    shouldStartInBackground: u,
                    backgroundAfterMs: a ?? o,
                    hardTimeoutMs: l,
                    timeoutBehavior: c
                  };
                }({
                  rawArgs: c,
                  configTimeoutMs: w,
                  enableBlockUntilMs: t?.enableBlockUntilMs ?? !1,
                  defaultBlockUntilMs: l,
                  defaultTimeoutMsForBlockUntil: a,
                  promptVersion: r
                }),
                _ = b.shouldStartInBackground,
                S = t?.preflightCommandGuard?.({
                  command: y,
                  isBackground: _
                });
              if (!1 === S?.allow) throw new CLe(y, v, S.reason);
              const x = !!t?.commandClassifierService;
              lYe.info(h.ctx, "Shell tool executing", {
                commandLength: y.length,
                hasClassifierService: x,
                isBackground: _
              });
              const k = t?.commandClassifierService ? t.commandClassifierService.classifyCommand(h.ctx, {
                  command: y,
                  shell: g
                }).catch(e => (lYe.warn(h.ctx, "Command classifier failed", {
                  error: e
                }), null)) : Promise.resolve(null),
                T = ("description" in c ? c.description : void 0) ?? ("explanation" in c ? c.explanation : void 0),
                E = !0 === t?.enableJobProgressNotifications ? _Ye(c, h.ctx, d.toolCallId, t?.outputNotificationLimit) : void 0,
                C = A8(y),
                I = em(h.ctx),
                A = Kh(h.ctx),
                P = h.ctx.get(Yh);
              if (void 0 !== I) {
                const e = function (e) {
                  return `${Td(e)}.txt`;
                }(I);
                y.includes(e) && lYe.info(h.ctx, "Model accessed agent transcript path", {
                  tool: "shell",
                  toolCallId: d.toolCallId,
                  wasOwnTranscript: !0
                });
              }
              let M;
              if (t?.sandboxEnabled) {
                const e = "required_permissions" in c ? c.required_permissions ?? [] : [],
                  r = new Set(e),
                  n = r.has("all"),
                  o = r.has("full_network") || r.has("network"),
                  s = d.workspacePaths ?? [],
                  i = t?.enableSandboxSharedBuildCache;
                M = t?.isReadonly ? new B.Mw({
                  type: B.vc.WORKSPACE_READONLY,
                  networkAccess: !!o,
                  enableSharedBuildCache: i
                }) : n ? new B.Mw({
                  type: B.vc.INSECURE_NONE,
                  enableSharedBuildCache: i
                }) : new B.Mw({
                  type: B.vc.WORKSPACE_READWRITE,
                  networkAccess: !!o,
                  additionalReadwritePaths: s,
                  enableSharedBuildCache: i
                });
              }
              const R = await k,
                D = R ? function (e) {
                  if ("classification-succeeded" === e.kind) {
                    const t = (() => {
                      switch (e.suggestedSandboxMode) {
                        case "SANDBOX":
                          return $.sw.SANDBOX;
                        case "NO_SANDBOX":
                          return $.sw.NO_SANDBOX;
                        default:
                          return $.sw.UNDETERMINED;
                      }
                    })();
                    return new $.E4({
                      commands: e.commands.map(e => new $.nD({
                        name: e.name,
                        arguments: e.arguments,
                        suggestedAllowlistEntry: e.suggestedAllowlistEntry,
                        subcommandTokens: e.subcommandTokens
                      })),
                      suggestedSandboxMode: t,
                      classificationFailed: !1
                    });
                  }
                  return new $.E4({
                    commands: [],
                    suggestedSandboxMode: $.sw.UNDETERMINED,
                    classificationFailed: !0
                  });
                }(R) : void 0;
              let N = !1,
                F = !1;
              const L = e => {
                  const t = i.getAbortSignal(e);
                  if (t.aborted) throw new ILe({
                    command: y,
                    workingDirectory: v,
                    elapsedMs: Date.now() - m,
                    cause: t.reason
                  });
                },
                U = async t => {
                  const r = await u.review(t, {
                    resourceAccessor: e,
                    interactionHandler: i,
                    meta: d,
                    conversationId: I,
                    rawArgs: c,
                    command: y,
                    workingDirectory: v,
                    shellType: g,
                    description: T,
                    executionPlan: b,
                    isBackground: _,
                    requestedSandboxPolicy: M,
                    analysis: C,
                    protoClassifierResult: D,
                    machineId: f,
                    shellExecuteStartMs: m
                  });
                  return N = r.classifierAllowed, F = r.providerApproved, r.approval;
                };
              if (!0 === _) {
                const r = e.get(GW.OkD);
                let o,
                  s = M,
                  a = !1;
                const l = async (e, r) => {
                  o = await U(e);
                  const n = N || F || void 0 !== o;
                  s = n && !0 !== t?.isReadonly ? PLe(M, t?.enableSandboxSharedBuildCache) : M, a = void 0 === o && (N || F), void 0 !== r && (r.backgroundArgs.sandboxPolicy = s, r.backgroundArgs.smartModeApproval = o, r.backgroundArgs.skipApproval = a, r.shellArgs.requestedSandboxPolicy = s, r.shellArgs.smartModeApproval = o, r.shellArgs.skipApproval = a), lYe.info(e, "Smart Mode shell background handoff", {
                    toolCallId: d.toolCallId,
                    conversationId: I,
                    smartModeClassifierAllowed: N,
                    smartModeApprovalProviderApproved: F,
                    hasSmartModeApproval: void 0 !== o,
                    wentThroughEnforcingClassifier: n,
                    skipApproval: a,
                    effectiveRequestedSandboxPolicyType: ALe(s?.type),
                    isReadonly: !0 === t?.isReadonly
                  });
                };
                return async function (e, t, r, n) {
                  const o = new O.$P({
                      command: n.command,
                      workingDirectory: n.workingDirectory,
                      toolCallId: n.toolCallId,
                      parsingResult: n.analysis.structured,
                      sandboxPolicy: n.requestedSandboxPolicy,
                      description: n.description,
                      classifierResult: n.classifierResult,
                      smartModeApproval: n.smartModeApproval,
                      skipApproval: n.skipApproval ?? !1,
                      outputNotification: n.outputNotification,
                      conversationId: n.conversationId,
                      requestId: n.requestId,
                      secretScopeId: n.secretScopeId,
                      adminCommandDenylist: [...n.adminCommandDenylist]
                    }),
                    s = new $.a({
                      command: n.command,
                      workingDirectory: n.workingDirectory,
                      timeout: void 0,
                      toolCallId: n.toolCallId,
                      simpleCommands: n.analysis.legacy.simpleCommands,
                      hasInputRedirect: n.analysis.legacy.hasInputRedirect,
                      hasOutputRedirect: n.analysis.legacy.hasOutputRedirect,
                      parsingResult: n.analysis.structured,
                      isBackground: !0,
                      description: n.description,
                      outputNotification: n.outputNotification,
                      smartModeApproval: n.smartModeApproval,
                      skipApproval: n.skipApproval ?? !1,
                      conversationId: n.conversationId,
                      requestId: n.requestId,
                      secretScopeId: n.secretScopeId
                    }),
                    i = new KU.$M({
                      args: s,
                      result: void 0,
                      description: n.description
                    });
                  let a;
                  await r.emitPartialToolCall(e, n.toolCallId, HGe(new KU.$M({
                    args: s,
                    result: void 0
                  })));
                  const l = performance.now();
                  return await r.executeToolCall(e, HGe(i), n.toolCallId, async e => {
                    let r = !1;
                    try {
                      await n.preflight?.(e, {
                        backgroundArgs: o,
                        shellArgs: s
                      }), await n.beforeExecute?.(e);
                      const i = ELe(e, n.toolCallId),
                        c = await t.execute(e, o, {
                          execId: i,
                          hookContextCollector: n.hookContextCollector,
                          ...(void 0 !== n.machineId ? {
                            machineId: n.machineId
                          } : {})
                        });
                      switch (c.result.case) {
                        case "success":
                          {
                            await n.onApproved?.(e), r = !0;
                            const {
                              shellId: t,
                              command: o,
                              pid: s
                            } = c.result.value;
                            return a = t, gke(e, {
                              shellId: t,
                              pid: s,
                              conversationId: n.conversationId,
                              toolCallId: n.toolCallId,
                              hasOutputNotification: (n.outputNotification?.pattern.trim().length ?? 0) > 0,
                              source: "spawn"
                            }), new $.W4({
                              result: {
                                case: "success",
                                value: new $.QR({
                                  command: o,
                                  workingDirectory: n.workingDirectory,
                                  shellId: a,
                                  pid: s,
                                  executionTime: Math.round(performance.now() - l),
                                  backgroundReason: $.Jg.USER_REQUEST
                                })
                              },
                              isBackground: !0,
                              terminalsFolder: n.terminalsFolder
                            });
                          }
                        case "error":
                          {
                            const {
                              error: e
                            } = c.result.value;
                            throw new Error(e);
                          }
                        case "rejected":
                          {
                            const {
                              reason: e
                            } = c.result.value;
                            throw new CLe(n.command, n.workingDirectory, e);
                          }
                        case "permissionDenied":
                          {
                            const {
                              error: e,
                              isReadonly: t
                            } = c.result.value;
                            throw new gYe(n.command, n.workingDirectory, e, t);
                          }
                        case "sandboxUnsupported":
                          {
                            const {
                              sandboxPolicyType: e,
                              reason: t,
                              isReadonly: r
                            } = c.result.value;
                            throw new yYe(n.command, n.workingDirectory, e, t, r);
                          }
                        case void 0:
                          throw new Error("Unknown error starting background command");
                        default:
                          {
                            const e = c.result;
                            throw new Error(`Unhandled background result case: ${e}`);
                          }
                      }
                    } finally {
                      if (!r) try {
                        await n.onRejected?.(e);
                      } catch (t) {
                        zGe.warn(e, "Failed to clean up rejected background shell approval", {
                          error: t
                        });
                      }
                    }
                  }, e => HGe(new KU.$M({
                    ...i,
                    result: e
                  })), n.hookContextCollector);
                }(h.ctx, r, i, {
                  command: y,
                  workingDirectory: v,
                  toolCallId: d.toolCallId,
                  analysis: C,
                  requestedSandboxPolicy: s,
                  terminalsFolder: WY({
                    terminalsFolder: t?.terminalsFolder,
                    machineId: f
                  }),
                  description: T,
                  ...(void 0 !== f ? {
                    machineId: f
                  } : {}),
                  classifierResult: D,
                  smartModeApproval: o,
                  skipApproval: a,
                  outputNotification: E,
                  conversationId: I,
                  requestId: A,
                  secretScopeId: P,
                  adminCommandDenylist: n,
                  preflight: async (e, t) => l(e, t),
                  beforeExecute: async e => {
                    L(e);
                  },
                  hookContextCollector: d.hookContextCollector
                });
              }
              const q = C.structured,
                j = new $.a({
                  command: y,
                  workingDirectory: v,
                  timeout: b.backgroundAfterMs,
                  toolCallId: d.toolCallId,
                  simpleCommands: C.legacy.simpleCommands,
                  hasInputRedirect: C.legacy.hasInputRedirect,
                  hasOutputRedirect: C.legacy.hasOutputRedirect,
                  parsingResult: q,
                  requestedSandboxPolicy: M,
                  fileOutputThresholdBytes: t?.fileOutputThresholdBytes,
                  timeoutBehavior: b.timeoutBehavior,
                  hardTimeout: b.hardTimeoutMs,
                  description: T,
                  outputNotification: E,
                  classifierResult: D,
                  conversationId: I,
                  requestId: A,
                  secretScopeId: P,
                  closeStdin: !0 === t?.enableCloseStdin,
                  adminCommandDenylist: [...n]
                }),
                J = new KU.$M({
                  args: j,
                  result: void 0,
                  description: T
                }),
                z = yHe(i, d, 0, {
                  suppressOutputDeltas: !0 === t?.disableTerminalOutputUiStreaming
                }),
                H = async e => {
                  const r = await U(e);
                  void 0 !== r ? j.smartModeApproval = r : (N || F) && (j.skipApproval = !0);
                  const n = N || F || void 0 !== r;
                  n && !0 !== t?.isReadonly && (j.requestedSandboxPolicy = PLe(M, t?.enableSandboxSharedBuildCache)), lYe.info(e, "Smart Mode shell foreground handoff", {
                    toolCallId: d.toolCallId,
                    conversationId: I,
                    smartModeClassifierAllowed: N,
                    smartModeApprovalProviderApproved: F,
                    hasSmartModeApproval: void 0 !== r,
                    wentThroughEnforcingClassifier: n,
                    skipApproval: j.skipApproval,
                    requestedSandboxPolicyType: ALe(j.requestedSandboxPolicy?.type),
                    isReadonly: !0 === t?.isReadonly
                  });
                };
              let W = "";
              const G = e => {
                if (e instanceof ILe || !(e instanceof $Y) && !(e instanceof Error && "AbortError" === e.name)) throw e;
                throw new ILe({
                  command: y,
                  workingDirectory: v,
                  elapsedMs: Date.now() - m,
                  cause: i.getAbortSignal(h.ctx).reason ?? e,
                  partialOutput: W
                });
              };
              let Y;
              try {
                Y = await i.executeToolCall(h.ctx, gHe(J), d.toolCallId, async r => {
                  await H(r);
                  const n = ELe(r, d.toolCallId);
                  let s,
                    i,
                    a,
                    l,
                    c,
                    u,
                    p = "",
                    m = "",
                    g = null,
                    y = !1,
                    v = !1,
                    w = 0,
                    b = "";
                  const S = d.contextInjectionSignal;
                  let x;
                  if (void 0 !== S && !_) {
                    const t = 500;
                    let o,
                      s,
                      i = !1,
                      a = !1,
                      l = !1;
                    const c = () => {
                      i || a || l || (a = !0, (async () => {
                        try {
                          const t = e.get(GW.PEk);
                          (await t.execute(r, new $.Hu({
                            toolCallId: d.toolCallId
                          }), void 0 !== f ? {
                            execId: n,
                            machineId: f
                          } : void 0)).status === $.iA.ACCEPTED && (l = !0);
                        } catch (e) {
                          lYe.debug(r, "Steer-driven shell background handoff failed", {
                            toolCallId: d.toolCallId,
                            error: e
                          });
                        } finally {
                          a = !1, i || l || void 0 !== o || !S.hasPendingUserInjections() || (o = setTimeout(() => {
                            o = void 0, c();
                          }, t));
                        }
                      })());
                    };
                    x = () => {
                      i = !0, void 0 !== o && (clearTimeout(o), o = void 0), s?.(), s = void 0;
                    }, s = S.onUserInjectionAdmitted(() => {
                      c();
                    }), S.hasPendingUserInjections() && c();
                  }
                  const k = async function* () {
                    try {
                      L(r);
                      for await (const e of o.execute(r, j, {
                        execId: n,
                        hookContextCollector: d.hookContextCollector,
                        ...(void 0 !== f ? {
                          machineId: f
                        } : {}),
                        deliverAgentStoreConflictNotices: void 0 !== d.hookContextCollector
                      })) yield e;
                    } catch (e) {
                      if (r.canceled) return void (v = !0);
                      const t = function (e) {
                        if (e instanceof Error && pYe.test(e.message)) return e.message;
                      }(e);
                      if (void 0 !== t) throw dYe.increment(r, 1, {}), lYe.warn(r, "Shell could not start in its working directory", {
                        toolCallId: d.toolCallId,
                        explicitWorkingDirectory: j.workingDirectory.length > 0
                      }), Object.assign(new Error(function (e) {
                        const t = void 0 !== e.workingDirectory && e.workingDirectory.length > 0 ? `the working directory ${e.workingDirectory} does not exist` : "the shell's working directory no longer exists, for example because an earlier command deleted it";
                        return `${e.spawnError}. The command did not run. This usually means ${t}. Re-run the command with working_directory set to an existing directory.`;
                      }({
                        spawnError: t,
                        workingDirectory: j.workingDirectory
                      }), {
                        cause: e
                      }), {
                        code: e.code
                      });
                      throw e;
                    } finally {
                      x?.();
                    }
                  };
                  for await (const e of k()) if ("stdout" === e.event.case) {
                    const t = e.event.value.data;
                    W = TYe({
                      output: W,
                      chunk: t,
                      streamChanged: "stderr" === s
                    }), s = "stdout", p += t, await z.handleShellEvent(h.ctx, {
                      type: "stdout",
                      data: t
                    });
                  } else if ("stderr" === e.event.case) {
                    const t = e.event.value.data;
                    W = TYe({
                      output: W,
                      chunk: t,
                      streamChanged: "stdout" === s
                    }), s = "stderr", m += t, await z.handleShellEvent(h.ctx, {
                      type: "stderr",
                      data: t
                    });
                  } else if ("exit" === e.event.case) y = !0, g = 0 | e.event.value.code, w = Date.now() - z.startTime, a = e.event.value.localExecutionTimeMs, l = e.event.value.outputLocation, v = e.event.value.aborted, i = e.event.value.abortReason, c = e.event.value.oomKill, b = e.event.value.cwd, await z.handleShellEvent(h.ctx, {
                    type: "exit",
                    code: g
                  });else {
                    if ("rejected" === e.event.case) throw new CLe(e.event.value.command, e.event.value.workingDirectory, e.event.value.reason);
                    if ("permissionDenied" === e.event.case) throw lf(r).trackShellSandboxResult(r, {
                      outcome: "permission_denied",
                      requestedPolicyType: ALe(M?.type),
                      toolCallId: d.toolCallId,
                      command: e.event.value.command,
                      isReadonly: e.event.value.isReadonly
                    }), new gYe(e.event.value.command, e.event.value.workingDirectory, e.event.value.error, e.event.value.isReadonly);
                    if ("sandboxUnsupported" === e.event.case) throw new yYe(e.event.value.command, e.event.value.workingDirectory, e.event.value.sandboxPolicyType, e.event.value.reason, e.event.value.isReadonly);
                    if ("start" === e.event.case) u = e.event.value.sandboxPolicy;else if ("hookContext" === e.event.case) lG(d.hookContextCollector, e.event.value.hookAdditionalContexts);else if ("backgrounded" === e.event.case) {
                      const {
                        shellId: n,
                        command: o,
                        workingDirectory: s,
                        pid: i,
                        msToWait: a,
                        reason: l
                      } = e.event.value;
                      return gke(r, {
                        shellId: n,
                        pid: i,
                        conversationId: I,
                        toolCallId: d.toolCallId,
                        hasOutputNotification: (E?.pattern.trim().length ?? 0) > 0,
                        source: "adopt"
                      }), {
                        result: {
                          case: "success",
                          value: new $.QR({
                            command: o,
                            workingDirectory: s,
                            shellId: n,
                            pid: i,
                            stdout: p,
                            stderr: m,
                            interleavedOutput: W,
                            executionTime: Date.now() - z.startTime,
                            msToWait: a,
                            backgroundReason: l
                          })
                        },
                        actualSandboxPolicy: u,
                        isBackground: !0,
                        terminalsFolder: WY({
                          terminalsFolder: t?.terminalsFolder,
                          machineId: f
                        })
                      };
                    }
                  }
                  if (!y && !v) {
                    if (!r.canceled) throw uYe.increment(r, 1, {}), lYe.error(r, "Shell exec stream closed without an exit event; surfacing exec-backend-unavailable instead of a fabricated exit-0 success", {
                      toolCallId: d.toolCallId,
                      hadPartialOutput: W.length > 0
                    }), new vYe(j.command, j.workingDirectory, W);
                    v = !0;
                  }
                  W.includes("command not found: dump_zsh_state") && cYe.increment(r, 1, {});
                  const T = void 0 === l,
                    C = {
                      command: j.command,
                      workingDirectory: j.workingDirectory && (b || j.workingDirectory),
                      exitCode: g ?? 0,
                      signal: v ? "SIGTERM" : "",
                      stdout: T ? p : "",
                      stderr: T ? m : "",
                      executionTime: w,
                      localExecutionTimeMs: a,
                      outputLocation: l,
                      interleavedOutput: T ? W : bYe(W)
                    };
                  return 0 === g && !v ? {
                    result: {
                      case: "success",
                      value: new $.QR(C)
                    },
                    actualSandboxPolicy: u
                  } : {
                    result: {
                      case: "failure",
                      value: new $.xC({
                        ...C,
                        abortReason: i,
                        aborted: v,
                        oomKill: c
                      })
                    },
                    actualSandboxPolicy: u
                  };
                }, ({
                  result: e
                }) => gHe(new KU.$M({
                  ...J,
                  result: new $.W4({
                    result: e,
                    isBackground: _
                  })
                })), d.hookContextCollector);
              } catch (e) {
                return G(e);
              }
              W = "", TOe(d.toolCallId);
              const V = "failure" === Y.result.case ? Y.result.value.oomKill : void 0;
              if (void 0 !== V) {
                const e = $.R_[V.kind]?.toLowerCase() ?? "unknown";
                hYe.increment(h.ctx, 1, {
                  kind: e
                }), lYe.warn(h.ctx, "Shell command OOM kill", {
                  kind: e,
                  memoryLimitBytes: V.memoryLimitBytes.toString()
                });
              }
              const K = "success" === Y.result.case && void 0 !== Y.result.value.shellId && 0 !== Y.result.value.shellId;
              if (t?.sandboxEnabled && !_ && !K) {
                const e = Y.result.case;
                let t = null,
                  r = "",
                  n = "",
                  o = 0;
                if ("success" === e) {
                  const e = Y.result.value;
                  t = e.exitCode, r = e.stderr, n = e.command, o = e.executionTime;
                } else if ("failure" === e) {
                  const e = Y.result.value;
                  t = e.exitCode, r = e.stderr, n = e.command, o = e.executionTime;
                }
                const s = ALe(M?.type),
                  i = ALe(Y.actualSandboxPolicy?.type ?? M?.type),
                  a = s !== i,
                  l = 0 !== t && null !== t ? fZ(t, r, n) : void 0;
                lf(h.ctx).trackShellSandboxResult(h.ctx, {
                  outcome: "completed",
                  requestedPolicyType: s,
                  toolCallId: d.toolCallId,
                  command: n,
                  effectivePolicyType: i,
                  allowlistEscalated: a,
                  networkAccess: M?.networkAccess ?? !1,
                  gitWritesBlocked: !1,
                  exitCode: t,
                  failureKind: l,
                  durationMs: o
                });
              }
              return new $.W4({
                result: Y.result,
                sandboxPolicy: Y.actualSandboxPolicy ?? M,
                isBackground: _,
                terminalsFolder: WY({
                  terminalsFolder: t?.terminalsFolder,
                  machineId: f
                })
              });
            } catch (e) {
              p.error = e, p.hasError = !0;
            } finally {
              aYe(p);
            }
          }, gHe(new KU.$M()), {
            emitInitialPartialToolCall: !1,
            classifyParseFailure: e => e.length > 0 && e.every(e => "notify_on_output" === e.path[0]) ? cY.INVALID_OUTPUT_NOTIFICATION : void 0
          }),
          h = function (e) {
            switch (e) {
              case "dsv3-1018":
                return "run_terminal_cmd";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "Shell";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r),
          m = t?.enableTerminalFiles ?? !1,
          f = t?.isReadonly ?? !1,
          g = t?.enableGithubTools ?? !0,
          y = t?.enableBlockUntilMs ?? !1,
          v = t?.requireBlockUntilMs ?? !1;
        return OY("SHELL", {
          name: h,
          executionAliases: ["bash", "Bash"],
          descriptionGenerator: e => function ({
            version: e,
            enableTerminalFiles: t,
            sandboxEnabled: r,
            isReadonly: n,
            enableGithubTools: o,
            useMinimalHarness: s,
            compactShellDescription: i,
            compactShellFileGuidance: a,
            enableBlockUntilMs: l,
            requireBlockUntilMs: c,
            defaultBlockUntilMs: u,
            enableTmuxGuidance: d,
            tmuxSharedSessionName: p,
            tmuxSelfHostedMachine: h,
            enableJobCompletionNotifications: m,
            enableJobProgressNotifications: f,
            includeCommandSubstitutionWarning: g,
            allTools: y,
            sandboxNetworkInfo: v,
            enablePrCreationForgeGuidance: w
          }) {
            return "cursor-0226" === e ? NGe(r, e, s ? {
              isReadonly: n,
              enableBlockUntilMs: l,
              enableTmuxGuidance: d,
              sandboxNetworkInfo: v,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: h,
              useMinimalHarness: !0,
              requireBlockUntilMs: c,
              defaultBlockUntilMs: u,
              enableJobProgressNotifications: f
            } : {
              isReadonly: n,
              enableBlockUntilMs: l,
              enableTmuxGuidance: d,
              sandboxNetworkInfo: v,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: h,
              requireBlockUntilMs: c,
              defaultBlockUntilMs: u,
              enableJobProgressNotifications: f
            }) : "dsv3-1018" === e || "dsv3-1205" === e ? NGe(r, e, {
              isReadonly: n,
              enableBlockUntilMs: l,
              enableTmuxGuidance: d,
              sandboxNetworkInfo: v,
              awaitToolName: y.AWAIT?.name,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: h,
              useMinimalHarness: s,
              requireBlockUntilMs: c,
              defaultBlockUntilMs: u,
              enableJobCompletionNotifications: m,
              enableJobProgressNotifications: f
            }) : oK(GV(SGe, {
              enableTerminalFiles: t,
              sandboxEnabled: r,
              isReadonly: n,
              enableGithubTools: o,
              useMinimalHarness: s,
              compactShellDescription: i,
              compactShellFileGuidance: a,
              enableBlockUntilMs: l ?? !1,
              defaultBlockUntilMs: u,
              enableTmuxGuidance: d,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: h,
              enableJobCompletionNotifications: m,
              enableJobProgressNotifications: f,
              includeCommandSubstitutionWarning: g,
              allTools: y,
              sandboxNetworkInfo: v,
              enablePrCreationForgeGuidance: w
            }));
          }({
            version: r,
            enableTerminalFiles: m,
            sandboxEnabled: i,
            isReadonly: f,
            enableGithubTools: g,
            useMinimalHarness: c,
            compactShellDescription: t?.compactShellDescription,
            compactShellFileGuidance: t?.compactShellFileGuidance,
            enableBlockUntilMs: y,
            requireBlockUntilMs: v,
            defaultBlockUntilMs: l,
            enableTmuxGuidance: t?.enableTmuxGuidance,
            tmuxSharedSessionName: t?.tmuxSharedSessionName,
            tmuxSelfHostedMachine: t?.tmuxSelfHostedMachine,
            enableJobCompletionNotifications: t?.enableJobCompletionNotifications,
            enableJobProgressNotifications: t?.enableJobProgressNotifications,
            includeCommandSubstitutionWarning: t?.includeCommandSubstitutionWarning,
            allTools: e.allTools,
            enablePrCreationForgeGuidance: t?.enablePrCreationForgeGuidance,
            sandboxNetworkInfo: t?.sandboxNetworkInfo
          }),
          parameters: d,
          execute: void 0 !== s ? async (e, t, r, n) => {
            const o = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = new PBe(r);
              iYe(o, await s.waitForExclusiveLock(e), !1);
              return await p(e, t, i, n);
            } catch (e) {
              o.error = e, o.hasError = !0;
            } finally {
              aYe(o);
            }
          } : p,
          render: async (e, t, n) => $c(CZ(t, {
            discourageAwait: void 0 !== n.allTools.AWAIT,
            promptVersion: r,
            sandboxPromptEnabled: i,
            useMinimalHarness: c
          })),
          serializeError: e => {
            if (e instanceof CLe) return gHe(new KU.$M({
              result: new $.W4({
                result: {
                  case: "rejected",
                  value: new $.pZ({
                    command: e.command,
                    workingDirectory: e.workingDirectory,
                    reason: e.reason
                  })
                }
              })
            }));
            if (e instanceof gYe) return gHe(new KU.$M({
              result: new $.W4({
                result: {
                  case: "permissionDenied",
                  value: new $.jn({
                    command: e.command,
                    workingDirectory: e.workingDirectory,
                    error: e.error,
                    isReadonly: e.isReadonly
                  })
                }
              })
            }));
            if (e instanceof ILe) {
              const t = e.cause,
                r = new $.a({
                  command: e.command,
                  workingDirectory: e.workingDirectory
                });
              return VG(t) ? gHe(new KU.$M({
                args: r,
                result: new $.W4({
                  result: {
                    case: "failure",
                    value: new $.xC({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      interleavedOutput: e.partialOutput,
                      executionTime: e.elapsedMs,
                      aborted: !0,
                      abortReason: $.Lv.TIMEOUT
                    })
                  }
                })
              })) : GG(t) ? gHe(new KU.$M({
                args: r,
                result: new $.W4({
                  result: {
                    case: "timeout",
                    value: new $.eG({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      timeoutMs: t.fuseGuardMs
                    })
                  }
                })
              })) : gHe(new KU.$M({
                args: r,
                result: new $.W4({
                  result: {
                    case: "spawnError",
                    value: new $.mJ({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      error: "Aborted"
                    })
                  }
                })
              }));
            }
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