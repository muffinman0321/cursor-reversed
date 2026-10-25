const ETe = (e, t, r = "latest") => {
        const n = Object.freeze([...(t?.requestContext?.adminCommandDenylist ?? [])]),
          s = e.get(DG.wve),
          o = t?.fileOperationLockManager,
          i = t?.sandboxPromptEnabled ?? t?.sandboxEnabled ?? !1,
          a = t?.agentType === TV.BACKGROUND ? 6e5 : 3e4,
          c = t?.defaultBlockUntilMs ?? a,
          l = t?.useMinimalHarness ?? !1,
          u = t?.createReviewGate?.(t) ?? iTe,
          d = pW(u.addParameters(t?.parametersSchema ?? $Ie({
            version: r,
            sandboxEnabled: t?.sandboxEnabled ?? !1,
            isReadonly: t?.isReadonly,
            enableBlockUntilMs: t?.enableBlockUntilMs,
            requireBlockUntilMs: t?.requireBlockUntilMs,
            defaultBlockUntilMs: c,
            perCallLimitMs: t?.perCallLimitMs,
            useMinimalHarness: l,
            enableJobProgressNotifications: t?.enableJobProgressNotifications
          })), t?.machineIds, t?.machineIdParameterSchema),
          p = iW(e => function (e, t, r) {
            return "cursor-0226" !== t || !0 !== r ? e : ys.vk(e => {
              if (null === e || "object" != typeof e) return e;
              const t = e;
              if (void 0 === t.block_until_ms && "number" == typeof t.timeout) {
                const {
                  timeout: e,
                  ...r
                } = t;
                return pp(xTe.applied({
                  ...r,
                  block_until_ms: e
                })).value;
              }
              return e;
            }, e);
          }(pW(u.addParameters($Ie({
            version: r,
            sandboxEnabled: t?.sandboxEnabled ?? !1,
            isReadonly: t?.isReadonly,
            enableBlockUntilMs: t?.enableBlockUntilMs,
            strictArgParsing: !0 === e.strictArgParsing,
            requireBlockUntilMs: t?.requireBlockUntilMs,
            defaultBlockUntilMs: c,
            perCallLimitMs: t?.perCallLimitMs,
            useMinimalHarness: l,
            enableJobProgressNotifications: t?.enableJobProgressNotifications
          })), t?.machineIds, t?.machineIdParameterSchema), r, t?.enableBlockUntilMs), async (o, i, l, d) => {
            const p = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const m = aTe(p, (0, Ju.VI)(o.withName("shellExecute")), !1),
                h = Date.now(),
                f = mW(t?.machineIds, l),
                g = t?.shellType;
              let y = l.command;
              if (t?.enableCoAuthoredByTrailer) {
                const e = function (e) {
                    return HIe(e) ? sTe : eTe;
                  }(g),
                  t = e(y);
                fTe.increment(m.ctx, 1, {
                  modified: t !== y ? "true" : "false"
                }), y = t;
              }
              if (t?.enablePRGeneratedByFooter) {
                const e = function (e) {
                    return HIe(e) ? oTe : nTe;
                  }(g),
                  t = e(y);
                gTe.increment(m.ctx, 1, {
                  modified: t !== y ? "true" : "false"
                }), y = t;
              }
              const w = "working_directory" in l ? l.working_directory : void 0,
                v = t?.configTimeoutMs,
                _ = function ({
                  rawArgs: e,
                  configTimeoutMs: t,
                  enableBlockUntilMs: r,
                  defaultBlockUntilMs: n,
                  defaultTimeoutMsForBlockUntil: s,
                  promptVersion: o
                }) {
                  const i = "is_background" in e && !0 === e.is_background;
                  let a, c, l, u;
                  if (r) {
                    const r = kTe("block_until_ms" in e ? e.block_until_ms : void 0),
                      s = r ?? n;
                    a = void 0 === t ? s : Math.min(s, t), c = 864e5, l = BB._d.BACKGROUND, u = i || 0 === a || 0 === r;
                  } else {
                    const r = kTe("timeout" in e ? e.timeout : void 0);
                    a = t ?? r, void 0 === a && (a = fW(o) || "dsv3-1018" === o ? 3e5 : s), c = void 0, l = BB._d.BACKGROUND, u = i;
                  }
                  return {
                    shouldStartInBackground: u,
                    backgroundAfterMs: a ?? s,
                    hardTimeoutMs: c,
                    timeoutBehavior: l
                  };
                }({
                  rawArgs: l,
                  configTimeoutMs: v,
                  enableBlockUntilMs: t?.enableBlockUntilMs ?? !1,
                  defaultBlockUntilMs: c,
                  defaultTimeoutMsForBlockUntil: a,
                  promptVersion: r
                }),
                b = _.shouldStartInBackground,
                S = t?.preflightCommandGuard?.({
                  command: y,
                  isBackground: b
                });
              if (!1 === S?.allow) throw new Sge(y, w, S.reason);
              const k = !!t?.commandClassifierService;
              lTe.info(m.ctx, "Shell tool executing", {
                commandLength: y.length,
                hasClassifierService: k,
                isBackground: b
              });
              const x = t?.commandClassifierService ? t.commandClassifierService.classifyCommand(m.ctx, {
                  command: y,
                  shell: g
                }).catch(e => (lTe.warn(m.ctx, "Command classifier failed", {
                  error: e
                }), null)) : Promise.resolve(null),
                E = ("description" in l ? l.description : void 0) ?? ("explanation" in l ? l.explanation : void 0),
                I = !0 === t?.enableJobProgressNotifications ? STe(l, m.ctx, d.toolCallId, t?.outputNotificationLimit) : void 0,
                T = (0, fxe.UD)(y),
                C = bd(m.ctx),
                P = yd(m.ctx),
                A = m.ctx.get(fd);
              if (void 0 !== C) {
                const e = function (e) {
                  return `${(0, Yc.sh)(e)}.txt`;
                }(C);
                y.includes(e) && lTe.info(m.ctx, "Model accessed agent transcript path", {
                  tool: "shell",
                  toolCallId: d.toolCallId,
                  wasOwnTranscript: !0
                });
              }
              let R;
              if (t?.sandboxEnabled) {
                const e = "required_permissions" in l ? l.required_permissions ?? [] : [],
                  r = new Set(e),
                  n = r.has("all"),
                  s = r.has("full_network") || r.has("network"),
                  o = d.workspacePaths ?? [],
                  i = t?.enableSandboxSharedBuildCache;
                R = t?.isReadonly ? new Dk.Mw({
                  type: Dk.vc.WORKSPACE_READONLY,
                  networkAccess: !!s,
                  enableSharedBuildCache: i
                }) : n ? new Dk.Mw({
                  type: Dk.vc.INSECURE_NONE,
                  enableSharedBuildCache: i
                }) : new Dk.Mw({
                  type: Dk.vc.WORKSPACE_READWRITE,
                  networkAccess: !!s,
                  additionalReadwritePaths: o,
                  enableSharedBuildCache: i
                });
              }
              const M = await x,
                J = M ? function (e) {
                  if ("classification-succeeded" === e.kind) {
                    const t = (() => {
                      switch (e.suggestedSandboxMode) {
                        case "SANDBOX":
                          return BB.sw.SANDBOX;
                        case "NO_SANDBOX":
                          return BB.sw.NO_SANDBOX;
                        default:
                          return BB.sw.UNDETERMINED;
                      }
                    })();
                    return new BB.E4({
                      commands: e.commands.map(e => new BB.nD({
                        name: e.name,
                        arguments: e.arguments,
                        suggestedAllowlistEntry: e.suggestedAllowlistEntry,
                        subcommandTokens: e.subcommandTokens
                      })),
                      suggestedSandboxMode: t,
                      classificationFailed: !1
                    });
                  }
                  return new BB.E4({
                    commands: [],
                    suggestedSandboxMode: BB.sw.UNDETERMINED,
                    classificationFailed: !0
                  });
                }(M) : void 0;
              let O = !1,
                B = !1;
              const D = e => {
                  const t = i.getAbortSignal(e);
                  if (t.aborted) throw new kge({
                    command: y,
                    workingDirectory: w,
                    elapsedMs: Date.now() - h,
                    cause: t.reason
                  });
                },
                q = async t => {
                  const r = await u.review(t, {
                    resourceAccessor: e,
                    interactionHandler: i,
                    meta: d,
                    conversationId: C,
                    rawArgs: l,
                    command: y,
                    workingDirectory: w,
                    shellType: g,
                    description: E,
                    executionPlan: _,
                    isBackground: b,
                    requestedSandboxPolicy: R,
                    analysis: T,
                    protoClassifierResult: J,
                    machineId: f,
                    shellExecuteStartMs: h
                  });
                  return O = r.classifierAllowed, B = r.providerApproved, r.approval;
                };
              if (!0 === b) {
                const r = e.get(DG.OkD);
                let s,
                  o = R,
                  a = !1;
                const c = async (e, r) => {
                  s = await q(e);
                  const n = O || B || void 0 !== s;
                  o = n && !0 !== t?.isReadonly ? Ege(R, t?.enableSandboxSharedBuildCache) : R, a = void 0 === s && (O || B), void 0 !== r && (r.backgroundArgs.sandboxPolicy = o, r.backgroundArgs.smartModeApproval = s, r.backgroundArgs.skipApproval = a, r.shellArgs.requestedSandboxPolicy = o, r.shellArgs.smartModeApproval = s, r.shellArgs.skipApproval = a), lTe.info(e, "Smart Mode shell background handoff", {
                    toolCallId: d.toolCallId,
                    conversationId: C,
                    smartModeClassifierAllowed: O,
                    smartModeApprovalProviderApproved: B,
                    hasSmartModeApproval: void 0 !== s,
                    wentThroughEnforcingClassifier: n,
                    skipApproval: a,
                    effectiveRequestedSandboxPolicyType: xge(o?.type),
                    isReadonly: !0 === t?.isReadonly
                  });
                };
                return async function (e, t, r, n) {
                  const s = new LN.$P({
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
                    o = new BB.a({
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
                    i = new TD.$M({
                      args: o,
                      result: void 0,
                      description: n.description
                    });
                  let a;
                  await r.emitPartialToolCall(e, n.toolCallId, GIe(new TD.$M({
                    args: o,
                    result: void 0
                  })));
                  const c = performance.now();
                  return await r.executeToolCall(e, GIe(i), n.toolCallId, async e => {
                    let r = !1;
                    try {
                      await n.preflight?.(e, {
                        backgroundArgs: s,
                        shellArgs: o
                      }), await n.beforeExecute?.(e);
                      const i = bge(e, n.toolCallId),
                        l = await t.execute(e, s, {
                          execId: i,
                          hookContextCollector: n.hookContextCollector,
                          ...(void 0 !== n.machineId ? {
                            machineId: n.machineId
                          } : {})
                        });
                      switch (l.result.case) {
                        case "success":
                          {
                            await n.onApproved?.(e), r = !0;
                            const {
                              shellId: t,
                              command: s,
                              pid: o
                            } = l.result.value;
                            return a = t, tne(e, {
                              shellId: t,
                              pid: o,
                              conversationId: n.conversationId,
                              toolCallId: n.toolCallId,
                              hasOutputNotification: (n.outputNotification?.pattern.trim().length ?? 0) > 0,
                              source: "spawn"
                            }), new BB.W4({
                              result: {
                                case: "success",
                                value: new BB.QR({
                                  command: s,
                                  workingDirectory: n.workingDirectory,
                                  shellId: a,
                                  pid: o,
                                  executionTime: Math.round(performance.now() - c),
                                  backgroundReason: BB.Jg.USER_REQUEST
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
                            } = l.result.value;
                            throw new Error(e);
                          }
                        case "rejected":
                          {
                            const {
                              reason: e
                            } = l.result.value;
                            throw new Sge(n.command, n.workingDirectory, e);
                          }
                        case "permissionDenied":
                          {
                            const {
                              error: e,
                              isReadonly: t
                            } = l.result.value;
                            throw new yTe(n.command, n.workingDirectory, e, t);
                          }
                        case "sandboxUnsupported":
                          {
                            const {
                              sandboxPolicyType: e,
                              reason: t,
                              isReadonly: r
                            } = l.result.value;
                            throw new wTe(n.command, n.workingDirectory, e, t, r);
                          }
                        case void 0:
                          throw new Error("Unknown error starting background command");
                        default:
                          {
                            const e = l.result;
                            throw new Error(`Unhandled background result case: ${e}`);
                          }
                      }
                    } finally {
                      if (!r) try {
                        await n.onRejected?.(e);
                      } catch (t) {
                        jIe.warn(e, "Failed to clean up rejected background shell approval", {
                          error: t
                        });
                      }
                    }
                  }, e => GIe(new TD.$M({
                    ...i,
                    result: e
                  })), n.hookContextCollector);
                }(m.ctx, r, i, {
                  command: y,
                  workingDirectory: w,
                  toolCallId: d.toolCallId,
                  analysis: T,
                  requestedSandboxPolicy: o,
                  terminalsFolder: cW({
                    terminalsFolder: t?.terminalsFolder,
                    machineId: f
                  }),
                  description: E,
                  ...(void 0 !== f ? {
                    machineId: f
                  } : {}),
                  classifierResult: J,
                  smartModeApproval: s,
                  skipApproval: a,
                  outputNotification: I,
                  conversationId: C,
                  requestId: P,
                  secretScopeId: A,
                  adminCommandDenylist: n,
                  preflight: async (e, t) => c(e, t),
                  beforeExecute: async e => {
                    D(e);
                  },
                  hookContextCollector: d.hookContextCollector
                });
              }
              const N = T.structured,
                F = new BB.a({
                  command: y,
                  workingDirectory: w,
                  timeout: _.backgroundAfterMs,
                  toolCallId: d.toolCallId,
                  simpleCommands: T.legacy.simpleCommands,
                  hasInputRedirect: T.legacy.hasInputRedirect,
                  hasOutputRedirect: T.legacy.hasOutputRedirect,
                  parsingResult: N,
                  requestedSandboxPolicy: R,
                  fileOutputThresholdBytes: t?.fileOutputThresholdBytes,
                  timeoutBehavior: _.timeoutBehavior,
                  hardTimeout: _.hardTimeoutMs,
                  description: E,
                  outputNotification: I,
                  classifierResult: J,
                  conversationId: C,
                  requestId: P,
                  secretScopeId: A,
                  closeStdin: !0 === t?.enableCloseStdin,
                  adminCommandDenylist: [...n]
                }),
                U = new TD.$M({
                  args: F,
                  result: void 0,
                  description: E
                }),
                L = yxe(i, d, 0, {
                  suppressOutputDeltas: !0 === t?.disableTerminalOutputUiStreaming
                }),
                $ = async e => {
                  const r = await q(e);
                  void 0 !== r ? F.smartModeApproval = r : (O || B) && (F.skipApproval = !0);
                  const n = O || B || void 0 !== r;
                  n && !0 !== t?.isReadonly && (F.requestedSandboxPolicy = Ege(R, t?.enableSandboxSharedBuildCache)), lTe.info(e, "Smart Mode shell foreground handoff", {
                    toolCallId: d.toolCallId,
                    conversationId: C,
                    smartModeClassifierAllowed: O,
                    smartModeApprovalProviderApproved: B,
                    hasSmartModeApproval: void 0 !== r,
                    wentThroughEnforcingClassifier: n,
                    skipApproval: F.skipApproval,
                    requestedSandboxPolicyType: xge(F.requestedSandboxPolicy?.type),
                    isReadonly: !0 === t?.isReadonly
                  });
                };
              let j = "";
              const G = e => {
                if (e instanceof kge || !(e instanceof rW) && !(e instanceof Error && "AbortError" === e.name)) throw e;
                throw new kge({
                  command: y,
                  workingDirectory: w,
                  elapsedMs: Date.now() - h,
                  cause: i.getAbortSignal(m.ctx).reason ?? e,
                  partialOutput: j
                });
              };
              let z;
              try {
                z = await i.executeToolCall(m.ctx, gxe(U), d.toolCallId, async r => {
                  await $(r);
                  const n = bge(r, d.toolCallId);
                  let o,
                    i,
                    a,
                    c,
                    l,
                    u,
                    p = "",
                    h = "",
                    g = null,
                    y = !1,
                    w = !1,
                    v = 0,
                    _ = "";
                  const S = d.contextInjectionSignal;
                  let k;
                  if (void 0 !== S && !b) {
                    const t = 500;
                    let s,
                      o,
                      i = !1,
                      a = !1,
                      c = !1;
                    const l = () => {
                      i || a || c || (a = !0, (async () => {
                        try {
                          const t = e.get(DG.PEk);
                          (await t.execute(r, new BB.Hu({
                            toolCallId: d.toolCallId
                          }), void 0 !== f ? {
                            execId: n,
                            machineId: f
                          } : void 0)).status === BB.iA.ACCEPTED && (c = !0);
                        } catch (e) {
                          lTe.debug(r, "Steer-driven shell background handoff failed", {
                            toolCallId: d.toolCallId,
                            error: e
                          });
                        } finally {
                          a = !1, i || c || void 0 !== s || !S.hasPendingUserInjections() || (s = setTimeout(() => {
                            s = void 0, l();
                          }, t));
                        }
                      })());
                    };
                    k = () => {
                      i = !0, void 0 !== s && (clearTimeout(s), s = void 0), o?.(), o = void 0;
                    }, o = S.onUserInjectionAdmitted(() => {
                      l();
                    }), S.hasPendingUserInjections() && l();
                  }
                  const x = async function* () {
                    try {
                      D(r);
                      for await (const e of s.execute(r, F, {
                        execId: n,
                        hookContextCollector: d.hookContextCollector,
                        ...(void 0 !== f ? {
                          machineId: f
                        } : {}),
                        deliverAgentStoreConflictNotices: void 0 !== d.hookContextCollector
                      })) yield e;
                    } catch (e) {
                      if (r.canceled) return void (w = !0);
                      const t = function (e) {
                        if (e instanceof Error && mTe.test(e.message)) return e.message;
                      }(e);
                      if (void 0 !== t) throw pTe.increment(r, 1, {}), lTe.warn(r, "Shell could not start in its working directory", {
                        toolCallId: d.toolCallId,
                        explicitWorkingDirectory: F.workingDirectory.length > 0
                      }), Object.assign(new Error(function (e) {
                        const t = void 0 !== e.workingDirectory && e.workingDirectory.length > 0 ? `the working directory ${e.workingDirectory} does not exist` : "the shell's working directory no longer exists, for example because an earlier command deleted it";
                        return `${e.spawnError}. The command did not run. This usually means ${t}. Re-run the command with working_directory set to an existing directory.`;
                      }({
                        spawnError: t,
                        workingDirectory: F.workingDirectory
                      }), {
                        cause: e
                      }), {
                        code: e.code
                      });
                      throw e;
                    } finally {
                      k?.();
                    }
                  };
                  for await (const e of x()) if ("stdout" === e.event.case) {
                    const t = e.event.value.data;
                    j = ITe({
                      output: j,
                      chunk: t,
                      streamChanged: "stderr" === o
                    }), o = "stdout", p += t, await L.handleShellEvent(m.ctx, {
                      type: "stdout",
                      data: t
                    });
                  } else if ("stderr" === e.event.case) {
                    const t = e.event.value.data;
                    j = ITe({
                      output: j,
                      chunk: t,
                      streamChanged: "stdout" === o
                    }), o = "stderr", h += t, await L.handleShellEvent(m.ctx, {
                      type: "stderr",
                      data: t
                    });
                  } else if ("exit" === e.event.case) y = !0, g = 0 | e.event.value.code, v = Date.now() - L.startTime, a = e.event.value.localExecutionTimeMs, c = e.event.value.outputLocation, w = e.event.value.aborted, i = e.event.value.abortReason, l = e.event.value.oomKill, _ = e.event.value.cwd, await L.handleShellEvent(m.ctx, {
                    type: "exit",
                    code: g
                  });else {
                    if ("rejected" === e.event.case) throw new Sge(e.event.value.command, e.event.value.workingDirectory, e.event.value.reason);
                    if ("permissionDenied" === e.event.case) throw Ep(r).trackShellSandboxResult(r, {
                      outcome: "permission_denied",
                      requestedPolicyType: xge(R?.type),
                      toolCallId: d.toolCallId,
                      command: e.event.value.command,
                      isReadonly: e.event.value.isReadonly
                    }), new yTe(e.event.value.command, e.event.value.workingDirectory, e.event.value.error, e.event.value.isReadonly);
                    if ("sandboxUnsupported" === e.event.case) throw new wTe(e.event.value.command, e.event.value.workingDirectory, e.event.value.sandboxPolicyType, e.event.value.reason, e.event.value.isReadonly);
                    if ("start" === e.event.case) u = e.event.value.sandboxPolicy;else if ("hookContext" === e.event.case) (0, NG.Bv)(d.hookContextCollector, e.event.value.hookAdditionalContexts);else if ("backgrounded" === e.event.case) {
                      const {
                        shellId: n,
                        command: s,
                        workingDirectory: o,
                        pid: i,
                        msToWait: a,
                        reason: c
                      } = e.event.value;
                      return tne(r, {
                        shellId: n,
                        pid: i,
                        conversationId: C,
                        toolCallId: d.toolCallId,
                        hasOutputNotification: (I?.pattern.trim().length ?? 0) > 0,
                        source: "adopt"
                      }), {
                        result: {
                          case: "success",
                          value: new BB.QR({
                            command: s,
                            workingDirectory: o,
                            shellId: n,
                            pid: i,
                            stdout: p,
                            stderr: h,
                            interleavedOutput: j,
                            executionTime: Date.now() - L.startTime,
                            msToWait: a,
                            backgroundReason: c
                          })
                        },
                        actualSandboxPolicy: u,
                        isBackground: !0,
                        terminalsFolder: cW({
                          terminalsFolder: t?.terminalsFolder,
                          machineId: f
                        })
                      };
                    }
                  }
                  if (!y && !w) {
                    if (!r.canceled) throw dTe.increment(r, 1, {}), lTe.error(r, "Shell exec stream closed without an exit event; surfacing exec-backend-unavailable instead of a fabricated exit-0 success", {
                      toolCallId: d.toolCallId,
                      hadPartialOutput: j.length > 0
                    }), new vTe(F.command, F.workingDirectory, j);
                    w = !0;
                  }
                  j.includes("command not found: dump_zsh_state") && uTe.increment(r, 1, {});
                  const E = void 0 === c,
                    T = {
                      command: F.command,
                      workingDirectory: F.workingDirectory && (_ || F.workingDirectory),
                      exitCode: g ?? 0,
                      signal: w ? "SIGTERM" : "",
                      stdout: E ? p : "",
                      stderr: E ? h : "",
                      executionTime: v,
                      localExecutionTimeMs: a,
                      outputLocation: c,
                      interleavedOutput: E ? j : bTe(j)
                    };
                  return 0 === g && !w ? {
                    result: {
                      case: "success",
                      value: new BB.QR(T)
                    },
                    actualSandboxPolicy: u
                  } : {
                    result: {
                      case: "failure",
                      value: new BB.xC({
                        ...T,
                        abortReason: i,
                        aborted: w,
                        oomKill: l
                      })
                    },
                    actualSandboxPolicy: u
                  };
                }, ({
                  result: e
                }) => gxe(new TD.$M({
                  ...U,
                  result: new BB.W4({
                    result: e,
                    isBackground: b
                  })
                })), d.hookContextCollector);
              } catch (e) {
                return G(e);
              }
              j = "", wpe(d.toolCallId);
              const W = "failure" === z.result.case ? z.result.value.oomKill : void 0;
              if (void 0 !== W) {
                const e = BB.R_[W.kind]?.toLowerCase() ?? "unknown";
                hTe.increment(m.ctx, 1, {
                  kind: e
                }), lTe.warn(m.ctx, "Shell command OOM kill", {
                  kind: e,
                  memoryLimitBytes: W.memoryLimitBytes.toString()
                });
              }
              const H = "success" === z.result.case && void 0 !== z.result.value.shellId && 0 !== z.result.value.shellId;
              if (t?.sandboxEnabled && !b && !H) {
                const e = z.result.case;
                let t = null,
                  r = "",
                  n = "",
                  s = 0;
                if ("success" === e) {
                  const e = z.result.value;
                  t = e.exitCode, r = e.stderr, n = e.command, s = e.executionTime;
                } else if ("failure" === e) {
                  const e = z.result.value;
                  t = e.exitCode, r = e.stderr, n = e.command, s = e.executionTime;
                }
                const o = xge(R?.type),
                  i = xge(z.actualSandboxPolicy?.type ?? R?.type),
                  a = o !== i,
                  c = 0 !== t && null !== t ? MK(t, r, n) : void 0;
                Ep(m.ctx).trackShellSandboxResult(m.ctx, {
                  outcome: "completed",
                  requestedPolicyType: o,
                  toolCallId: d.toolCallId,
                  command: n,
                  effectivePolicyType: i,
                  allowlistEscalated: a,
                  networkAccess: R?.networkAccess ?? !1,
                  gitWritesBlocked: !1,
                  exitCode: t,
                  failureKind: c,
                  durationMs: s
                });
              }
              return new BB.W4({
                result: z.result,
                sandboxPolicy: z.actualSandboxPolicy ?? R,
                isBackground: b,
                terminalsFolder: cW({
                  terminalsFolder: t?.terminalsFolder,
                  machineId: f
                })
              });
            } catch (e) {
              p.error = e, p.hasError = !0;
            } finally {
              cTe(p);
            }
          }, gxe(new TD.$M()), {
            emitInitialPartialToolCall: !1,
            classifyParseFailure: e => e.length > 0 && e.every(e => "notify_on_output" === e.path[0]) ? Ez.INVALID_OUTPUT_NOTIFICATION : void 0
          }),
          m = function (e) {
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
          h = t?.enableTerminalFiles ?? !1,
          f = t?.isReadonly ?? !1,
          g = t?.enableGithubTools ?? !0,
          y = t?.enableBlockUntilMs ?? !1,
          w = t?.requireBlockUntilMs ?? !1;
        return Vz("SHELL", {
          name: m,
          executionAliases: ["bash", "Bash"],
          descriptionGenerator: e => function ({
            version: e,
            enableTerminalFiles: t,
            sandboxEnabled: r,
            isReadonly: n,
            enableGithubTools: s,
            useMinimalHarness: o,
            compactShellDescription: i,
            compactShellFileGuidance: a,
            enableBlockUntilMs: c,
            requireBlockUntilMs: l,
            defaultBlockUntilMs: u,
            enableTmuxGuidance: d,
            tmuxSharedSessionName: p,
            tmuxSelfHostedMachine: m,
            enableJobCompletionNotifications: h,
            enableJobProgressNotifications: f,
            includeCommandSubstitutionWarning: g,
            allTools: y,
            sandboxNetworkInfo: w,
            enablePrCreationForgeGuidance: v
          }) {
            return "cursor-0226" === e ? OIe(r, e, o ? {
              isReadonly: n,
              enableBlockUntilMs: c,
              enableTmuxGuidance: d,
              sandboxNetworkInfo: w,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: m,
              useMinimalHarness: !0,
              requireBlockUntilMs: l,
              defaultBlockUntilMs: u,
              enableJobProgressNotifications: f
            } : {
              isReadonly: n,
              enableBlockUntilMs: c,
              enableTmuxGuidance: d,
              sandboxNetworkInfo: w,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: m,
              requireBlockUntilMs: l,
              defaultBlockUntilMs: u,
              enableJobProgressNotifications: f
            }) : "dsv3-1018" === e || "dsv3-1205" === e ? OIe(r, e, {
              isReadonly: n,
              enableBlockUntilMs: c,
              enableTmuxGuidance: d,
              sandboxNetworkInfo: w,
              awaitToolName: y.AWAIT?.name,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: m,
              useMinimalHarness: o,
              requireBlockUntilMs: l,
              defaultBlockUntilMs: u,
              enableJobCompletionNotifications: h,
              enableJobProgressNotifications: f
            }) : _H(lH(bIe, {
              enableTerminalFiles: t,
              sandboxEnabled: r,
              isReadonly: n,
              enableGithubTools: s,
              useMinimalHarness: o,
              compactShellDescription: i,
              compactShellFileGuidance: a,
              enableBlockUntilMs: c ?? !1,
              defaultBlockUntilMs: u,
              enableTmuxGuidance: d,
              tmuxSharedSessionName: p,
              tmuxSelfHostedMachine: m,
              enableJobCompletionNotifications: h,
              enableJobProgressNotifications: f,
              includeCommandSubstitutionWarning: g,
              allTools: y,
              sandboxNetworkInfo: w,
              enablePrCreationForgeGuidance: v
            }));
          }({
            version: r,
            enableTerminalFiles: h,
            sandboxEnabled: i,
            isReadonly: f,
            enableGithubTools: g,
            useMinimalHarness: l,
            compactShellDescription: t?.compactShellDescription,
            compactShellFileGuidance: t?.compactShellFileGuidance,
            enableBlockUntilMs: y,
            requireBlockUntilMs: w,
            defaultBlockUntilMs: c,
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
          execute: void 0 !== o ? async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = new Twe(r);
              aTe(s, await o.waitForExclusiveLock(e), !1);
              return await p(e, t, i, n);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              cTe(s);
            }
          } : p,
          render: async (e, t, n) => sc(GK(t, {
            discourageAwait: void 0 !== n.allTools.AWAIT,
            promptVersion: r,
            sandboxPromptEnabled: i,
            useMinimalHarness: l
          })),
          serializeError: e => {
            if (e instanceof Sge) return gxe(new TD.$M({
              result: new BB.W4({
                result: {
                  case: "rejected",
                  value: new BB.pZ({
                    command: e.command,
                    workingDirectory: e.workingDirectory,
                    reason: e.reason
                  })
                }
              })
            }));
            if (e instanceof yTe) return gxe(new TD.$M({
              result: new BB.W4({
                result: {
                  case: "permissionDenied",
                  value: new BB.jn({
                    command: e.command,
                    workingDirectory: e.workingDirectory,
                    error: e.error,
                    isReadonly: e.isReadonly
                  })
                }
              })
            }));
            if (e instanceof kge) {
              const t = e.cause,
                r = new BB.a({
                  command: e.command,
                  workingDirectory: e.workingDirectory
                });
              return dz(t) ? gxe(new TD.$M({
                args: r,
                result: new BB.W4({
                  result: {
                    case: "failure",
                    value: new BB.xC({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      interleavedOutput: e.partialOutput,
                      executionTime: e.elapsedMs,
                      aborted: !0,
                      abortReason: BB.Lv.TIMEOUT
                    })
                  }
                })
              })) : lz(t) ? gxe(new TD.$M({
                args: r,
                result: new BB.W4({
                  result: {
                    case: "timeout",
                    value: new BB.eG({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      timeoutMs: t.fuseGuardMs
                    })
                  }
                })
              })) : gxe(new TD.$M({
                args: r,
                result: new BB.W4({
                  result: {
                    case: "spawnError",
                    value: new BB.mJ({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      error: "Aborted"
                    })
                  }
                })
              }));
            }
            const t = e instanceof Error ? e.message : String(e);
            return gxe(new TD.$M({
              result: new BB.W4({
                result: {
                  case: "spawnError",
                  value: new BB.mJ({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };