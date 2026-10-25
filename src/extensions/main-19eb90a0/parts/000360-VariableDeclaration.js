const DV = (e, t, r = "latest") => {
        const n = Object.freeze([...(t?.requestContext?.adminCommandDenylist ?? [])]),
          s = e.get(gt.wve),
          o = t?.fileOperationLockManager,
          i = t?.sandboxPromptEnabled ?? t?.sandboxEnabled ?? !1,
          a = t?.agentType === yi.BACKGROUND ? 6e5 : 3e4,
          c = t?.defaultBlockUntilMs ?? a,
          u = t?.useMinimalHarness ?? !1,
          p = t?.createReviewGate?.(t) ?? wV,
          m = Wr(p.addParameters(t?.parametersSchema ?? QK({
            version: r,
            sandboxEnabled: t?.sandboxEnabled ?? !1,
            isReadonly: t?.isReadonly,
            enableBlockUntilMs: t?.enableBlockUntilMs,
            requireBlockUntilMs: t?.requireBlockUntilMs,
            defaultBlockUntilMs: c,
            perCallLimitMs: t?.perCallLimitMs,
            useMinimalHarness: u,
            enableJobProgressNotifications: t?.enableJobProgressNotifications
          })), t?.machineIds, t?.machineIdParameterSchema),
          h = $r(e => function (e, t, r) {
            return "cursor-0226" !== t || !0 !== r ? e : nt.vk(e => {
              if (null === e || "object" != typeof e) return e;
              const t = e;
              if (void 0 === t.block_until_ms && "number" == typeof t.timeout) {
                const {
                  timeout: e,
                  ...r
                } = t;
                return G(OV.applied({
                  ...r,
                  block_until_ms: e
                })).value;
              }
              return e;
            }, e);
          }(Wr(p.addParameters(QK({
            version: r,
            sandboxEnabled: t?.sandboxEnabled ?? !1,
            isReadonly: t?.isReadonly,
            enableBlockUntilMs: t?.enableBlockUntilMs,
            strictArgParsing: !0 === e.strictArgParsing,
            requireBlockUntilMs: t?.requireBlockUntilMs,
            defaultBlockUntilMs: c,
            perCallLimitMs: t?.perCallLimitMs,
            useMinimalHarness: u,
            enableJobProgressNotifications: t?.enableJobProgressNotifications
          })), t?.machineIds, t?.machineIdParameterSchema), r, t?.enableBlockUntilMs), async (o, i, l, u) => {
            const m = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const h = vV(m, (0, d.VI)(o.withName("shellExecute")), !1),
                f = Date.now(),
                g = Kr(t?.machineIds, l),
                y = t?.shellType;
              let w = l.command;
              if (t?.enableCoAuthoredByTrailer) {
                const e = function (e) {
                    return oV(e) ? gV : pV;
                  }(y),
                  t = e(w);
                CV.increment(h.ctx, 1, {
                  modified: t !== w ? "true" : "false"
                }), w = t;
              }
              if (t?.enablePRGeneratedByFooter) {
                const e = function (e) {
                    return oV(e) ? yV : fV;
                  }(y),
                  t = e(w);
                TV.increment(h.ctx, 1, {
                  modified: t !== w ? "true" : "false"
                }), w = t;
              }
              const v = "working_directory" in l ? l.working_directory : void 0,
                _ = t?.configTimeoutMs,
                b = function ({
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
                    const r = qV("block_until_ms" in e ? e.block_until_ms : void 0),
                      s = r ?? n;
                    a = void 0 === t ? s : Math.min(s, t), c = 864e5, l = vo._d.BACKGROUND, u = i || 0 === a || 0 === r;
                  } else {
                    const r = qV("timeout" in e ? e.timeout : void 0);
                    a = t ?? r, void 0 === a && (a = Yr(o) || "dsv3-1018" === o ? 3e5 : s), c = void 0, l = vo._d.BACKGROUND, u = i;
                  }
                  return {
                    shouldStartInBackground: u,
                    backgroundAfterMs: a ?? s,
                    hardTimeoutMs: c,
                    timeoutBehavior: l
                  };
                }({
                  rawArgs: l,
                  configTimeoutMs: _,
                  enableBlockUntilMs: t?.enableBlockUntilMs ?? !1,
                  defaultBlockUntilMs: c,
                  defaultTimeoutMsForBlockUntil: a,
                  promptVersion: r
                }),
                S = b.shouldStartInBackground,
                k = t?.preflightCommandGuard?.({
                  command: w,
                  isBackground: S
                });
              if (!1 === k?.allow) throw new QD(w, v, k.reason);
              const I = !!t?.commandClassifierService;
              bV.info(h.ctx, "Shell tool executing", {
                commandLength: w.length,
                hasClassifierService: I,
                isBackground: S
              });
              const x = t?.commandClassifierService ? t.commandClassifierService.classifyCommand(h.ctx, {
                  command: w,
                  shell: y
                }).catch(e => (bV.warn(h.ctx, "Command classifier failed", {
                  error: e
                }), null)) : Promise.resolve(null),
                E = ("description" in l ? l.description : void 0) ?? ("explanation" in l ? l.explanation : void 0),
                C = !0 === t?.enableJobProgressNotifications ? MV(l, h.ctx, u.toolCallId, t?.outputNotificationLimit) : void 0,
                T = (0, gH.UD)(w),
                P = (0, O.Hv)(h.ctx),
                A = (0, O.RE)(h.ctx),
                J = (0, O.cr)(h.ctx);
              if (void 0 !== P) {
                const e = function (e) {
                  return `${(0, XK.sh)(e)}.txt`;
                }(P);
                w.includes(e) && bV.info(h.ctx, "Model accessed agent transcript path", {
                  tool: "shell",
                  toolCallId: u.toolCallId,
                  wasOwnTranscript: !0
                });
              }
              let R;
              if (t?.sandboxEnabled) {
                const e = "required_permissions" in l ? l.required_permissions ?? [] : [],
                  r = new Set(e),
                  n = r.has("all"),
                  s = r.has("full_network") || r.has("network"),
                  o = u.workspacePaths ?? [],
                  i = t?.enableSandboxSharedBuildCache;
                R = t?.isReadonly ? new wo.Mw({
                  type: wo.vc.WORKSPACE_READONLY,
                  networkAccess: !!s,
                  enableSharedBuildCache: i
                }) : n ? new wo.Mw({
                  type: wo.vc.INSECURE_NONE,
                  enableSharedBuildCache: i
                }) : new wo.Mw({
                  type: wo.vc.WORKSPACE_READWRITE,
                  networkAccess: !!s,
                  additionalReadwritePaths: o,
                  enableSharedBuildCache: i
                });
              }
              const B = await x,
                M = B ? function (e) {
                  if ("classification-succeeded" === e.kind) {
                    const t = (() => {
                      switch (e.suggestedSandboxMode) {
                        case "SANDBOX":
                          return vo.sw.SANDBOX;
                        case "NO_SANDBOX":
                          return vo.sw.NO_SANDBOX;
                        default:
                          return vo.sw.UNDETERMINED;
                      }
                    })();
                    return new vo.E4({
                      commands: e.commands.map(e => new vo.nD({
                        name: e.name,
                        arguments: e.arguments,
                        suggestedAllowlistEntry: e.suggestedAllowlistEntry,
                        subcommandTokens: e.subcommandTokens
                      })),
                      suggestedSandboxMode: t,
                      classificationFailed: !1
                    });
                  }
                  return new vo.E4({
                    commands: [],
                    suggestedSandboxMode: vo.sw.UNDETERMINED,
                    classificationFailed: !0
                  });
                }(B) : void 0;
              let q = !1,
                D = !1;
              const N = e => {
                  const t = i.getAbortSignal(e);
                  if (t.aborted) throw new XD({
                    command: w,
                    workingDirectory: v,
                    elapsedMs: Date.now() - f,
                    cause: t.reason
                  });
                },
                U = async t => {
                  const r = await p.review(t, {
                    resourceAccessor: e,
                    interactionHandler: i,
                    meta: u,
                    conversationId: P,
                    rawArgs: l,
                    command: w,
                    workingDirectory: v,
                    shellType: y,
                    description: E,
                    executionPlan: b,
                    isBackground: S,
                    requestedSandboxPolicy: R,
                    analysis: T,
                    protoClassifierResult: M,
                    machineId: g,
                    shellExecuteStartMs: f
                  });
                  return q = r.classifierAllowed, D = r.providerApproved, r.approval;
                };
              if (!0 === S) {
                const r = e.get(gt.OkD);
                let s,
                  o = R,
                  a = !1;
                const c = async (e, r) => {
                  s = await U(e);
                  const n = q || D || void 0 !== s;
                  o = n && !0 !== t?.isReadonly ? tN(R, t?.enableSandboxSharedBuildCache) : R, a = void 0 === s && (q || D), void 0 !== r && (r.backgroundArgs.sandboxPolicy = o, r.backgroundArgs.smartModeApproval = s, r.backgroundArgs.skipApproval = a, r.shellArgs.requestedSandboxPolicy = o, r.shellArgs.smartModeApproval = s, r.shellArgs.skipApproval = a), bV.info(e, "Smart Mode shell background handoff", {
                    toolCallId: u.toolCallId,
                    conversationId: P,
                    smartModeClassifierAllowed: q,
                    smartModeApprovalProviderApproved: D,
                    hasSmartModeApproval: void 0 !== s,
                    wentThroughEnforcingClassifier: n,
                    skipApproval: a,
                    effectiveRequestedSandboxPolicyType: eN(o?.type),
                    isReadonly: !0 === t?.isReadonly
                  });
                };
                return async function (e, t, r, n) {
                  const s = new eV.$P({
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
                    o = new vo.a({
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
                    i = new fH.$M({
                      args: o,
                      result: void 0,
                      description: n.description
                    });
                  let a;
                  await r.emitPartialToolCall(e, n.toolCallId, rV(new fH.$M({
                    args: o,
                    result: void 0
                  })));
                  const c = performance.now();
                  return await r.executeToolCall(e, rV(i), n.toolCallId, async e => {
                    let r = !1;
                    try {
                      await n.preflight?.(e, {
                        backgroundArgs: s,
                        shellArgs: o
                      }), await n.beforeExecute?.(e);
                      const i = ZD(e, n.toolCallId),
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
                            return a = t, tI(e, {
                              shellId: t,
                              pid: o,
                              conversationId: n.conversationId,
                              toolCallId: n.toolCallId,
                              hasOutputNotification: (n.outputNotification?.pattern.trim().length ?? 0) > 0,
                              source: "spawn"
                            }), new vo.W4({
                              result: {
                                case: "success",
                                value: new vo.QR({
                                  command: s,
                                  workingDirectory: n.workingDirectory,
                                  shellId: a,
                                  pid: o,
                                  executionTime: Math.round(performance.now() - c),
                                  backgroundReason: vo.Jg.USER_REQUEST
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
                            throw new QD(n.command, n.workingDirectory, e);
                          }
                        case "permissionDenied":
                          {
                            const {
                              error: e,
                              isReadonly: t
                            } = l.result.value;
                            throw new PV(n.command, n.workingDirectory, e, t);
                          }
                        case "sandboxUnsupported":
                          {
                            const {
                              sandboxPolicyType: e,
                              reason: t,
                              isReadonly: r
                            } = l.result.value;
                            throw new AV(n.command, n.workingDirectory, e, t, r);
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
                        tV.warn(e, "Failed to clean up rejected background shell approval", {
                          error: t
                        });
                      }
                    }
                  }, e => rV(new fH.$M({
                    ...i,
                    result: e
                  })), n.hookContextCollector);
                }(h.ctx, r, i, {
                  command: w,
                  workingDirectory: v,
                  toolCallId: u.toolCallId,
                  analysis: T,
                  requestedSandboxPolicy: o,
                  terminalsFolder: jr({
                    terminalsFolder: t?.terminalsFolder,
                    machineId: g
                  }),
                  description: E,
                  ...(void 0 !== g ? {
                    machineId: g
                  } : {}),
                  classifierResult: M,
                  smartModeApproval: s,
                  skipApproval: a,
                  outputNotification: C,
                  conversationId: P,
                  requestId: A,
                  secretScopeId: J,
                  adminCommandDenylist: n,
                  preflight: async (e, t) => c(e, t),
                  beforeExecute: async e => {
                    N(e);
                  },
                  hookContextCollector: u.hookContextCollector
                });
              }
              const F = T.structured,
                $ = new vo.a({
                  command: w,
                  workingDirectory: v,
                  timeout: b.backgroundAfterMs,
                  toolCallId: u.toolCallId,
                  simpleCommands: T.legacy.simpleCommands,
                  hasInputRedirect: T.legacy.hasInputRedirect,
                  hasOutputRedirect: T.legacy.hasOutputRedirect,
                  parsingResult: F,
                  requestedSandboxPolicy: R,
                  fileOutputThresholdBytes: t?.fileOutputThresholdBytes,
                  timeoutBehavior: b.timeoutBehavior,
                  hardTimeout: b.hardTimeoutMs,
                  description: E,
                  outputNotification: C,
                  classifierResult: M,
                  conversationId: P,
                  requestId: A,
                  secretScopeId: J,
                  closeStdin: !0 === t?.enableCloseStdin,
                  adminCommandDenylist: [...n]
                }),
                L = new fH.$M({
                  args: $,
                  result: void 0,
                  description: E
                }),
                j = wH(i, u, 0, {
                  suppressOutputDeltas: !0 === t?.disableTerminalOutputUiStreaming
                }),
                G = async e => {
                  const r = await U(e);
                  void 0 !== r ? $.smartModeApproval = r : (q || D) && ($.skipApproval = !0);
                  const n = q || D || void 0 !== r;
                  n && !0 !== t?.isReadonly && ($.requestedSandboxPolicy = tN(R, t?.enableSandboxSharedBuildCache)), bV.info(e, "Smart Mode shell foreground handoff", {
                    toolCallId: u.toolCallId,
                    conversationId: P,
                    smartModeClassifierAllowed: q,
                    smartModeApprovalProviderApproved: D,
                    hasSmartModeApproval: void 0 !== r,
                    wentThroughEnforcingClassifier: n,
                    skipApproval: $.skipApproval,
                    requestedSandboxPolicyType: eN($.requestedSandboxPolicy?.type),
                    isReadonly: !0 === t?.isReadonly
                  });
                };
              let z = "";
              const H = e => {
                if (e instanceof XD || !(e instanceof Dr) && !(e instanceof Error && "AbortError" === e.name)) throw e;
                throw new XD({
                  command: w,
                  workingDirectory: v,
                  elapsedMs: Date.now() - f,
                  cause: i.getAbortSignal(h.ctx).reason ?? e,
                  partialOutput: z
                });
              };
              let W;
              try {
                W = await i.executeToolCall(h.ctx, yH(L), u.toolCallId, async r => {
                  await G(r);
                  const n = ZD(r, u.toolCallId);
                  let o,
                    i,
                    a,
                    c,
                    l,
                    d,
                    p = "",
                    m = "",
                    f = null,
                    y = !1,
                    w = !1,
                    v = 0,
                    _ = "";
                  const b = u.contextInjectionSignal;
                  let k;
                  if (void 0 !== b && !S) {
                    const t = 500;
                    let s,
                      o,
                      i = !1,
                      a = !1,
                      c = !1;
                    const l = () => {
                      i || a || c || (a = !0, (async () => {
                        try {
                          const t = e.get(gt.PEk);
                          (await t.execute(r, new vo.Hu({
                            toolCallId: u.toolCallId
                          }), void 0 !== g ? {
                            execId: n,
                            machineId: g
                          } : void 0)).status === vo.iA.ACCEPTED && (c = !0);
                        } catch (e) {
                          bV.debug(r, "Steer-driven shell background handoff failed", {
                            toolCallId: u.toolCallId,
                            error: e
                          });
                        } finally {
                          a = !1, i || c || void 0 !== s || !b.hasPendingUserInjections() || (s = setTimeout(() => {
                            s = void 0, l();
                          }, t));
                        }
                      })());
                    };
                    k = () => {
                      i = !0, void 0 !== s && (clearTimeout(s), s = void 0), o?.(), o = void 0;
                    }, o = b.onUserInjectionAdmitted(() => {
                      l();
                    }), b.hasPendingUserInjections() && l();
                  }
                  const I = async function* () {
                    try {
                      N(r);
                      for await (const e of s.execute(r, $, {
                        execId: n,
                        hookContextCollector: u.hookContextCollector,
                        ...(void 0 !== g ? {
                          machineId: g
                        } : {}),
                        deliverAgentStoreConflictNotices: void 0 !== u.hookContextCollector
                      })) yield e;
                    } catch (e) {
                      if (r.canceled) return void (w = !0);
                      const t = function (e) {
                        if (e instanceof Error && xV.test(e.message)) return e.message;
                      }(e);
                      if (void 0 !== t) throw IV.increment(r, 1, {}), bV.warn(r, "Shell could not start in its working directory", {
                        toolCallId: u.toolCallId,
                        explicitWorkingDirectory: $.workingDirectory.length > 0
                      }), Object.assign(new Error(function (e) {
                        const t = void 0 !== e.workingDirectory && e.workingDirectory.length > 0 ? `the working directory ${e.workingDirectory} does not exist` : "the shell's working directory no longer exists, for example because an earlier command deleted it";
                        return `${e.spawnError}. The command did not run. This usually means ${t}. Re-run the command with working_directory set to an existing directory.`;
                      }({
                        spawnError: t,
                        workingDirectory: $.workingDirectory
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
                  for await (const e of I()) if ("stdout" === e.event.case) {
                    const t = e.event.value.data;
                    z = NV({
                      output: z,
                      chunk: t,
                      streamChanged: "stderr" === o
                    }), o = "stdout", p += t, await j.handleShellEvent(h.ctx, {
                      type: "stdout",
                      data: t
                    });
                  } else if ("stderr" === e.event.case) {
                    const t = e.event.value.data;
                    z = NV({
                      output: z,
                      chunk: t,
                      streamChanged: "stdout" === o
                    }), o = "stderr", m += t, await j.handleShellEvent(h.ctx, {
                      type: "stderr",
                      data: t
                    });
                  } else if ("exit" === e.event.case) y = !0, f = 0 | e.event.value.code, v = Date.now() - j.startTime, a = e.event.value.localExecutionTimeMs, c = e.event.value.outputLocation, w = e.event.value.aborted, i = e.event.value.abortReason, l = e.event.value.oomKill, _ = e.event.value.cwd, await j.handleShellEvent(h.ctx, {
                    type: "exit",
                    code: f
                  });else {
                    if ("rejected" === e.event.case) throw new QD(e.event.value.command, e.event.value.workingDirectory, e.event.value.reason);
                    if ("permissionDenied" === e.event.case) throw se(r).trackShellSandboxResult(r, {
                      outcome: "permission_denied",
                      requestedPolicyType: eN(R?.type),
                      toolCallId: u.toolCallId,
                      command: e.event.value.command,
                      isReadonly: e.event.value.isReadonly
                    }), new PV(e.event.value.command, e.event.value.workingDirectory, e.event.value.error, e.event.value.isReadonly);
                    if ("sandboxUnsupported" === e.event.case) throw new AV(e.event.value.command, e.event.value.workingDirectory, e.event.value.sandboxPolicyType, e.event.value.reason, e.event.value.isReadonly);
                    if ("start" === e.event.case) d = e.event.value.sandboxPolicy;else if ("hookContext" === e.event.case) (0, wt.Bv)(u.hookContextCollector, e.event.value.hookAdditionalContexts);else if ("backgrounded" === e.event.case) {
                      const {
                        shellId: n,
                        command: s,
                        workingDirectory: o,
                        pid: i,
                        msToWait: a,
                        reason: c
                      } = e.event.value;
                      return tI(r, {
                        shellId: n,
                        pid: i,
                        conversationId: P,
                        toolCallId: u.toolCallId,
                        hasOutputNotification: (C?.pattern.trim().length ?? 0) > 0,
                        source: "adopt"
                      }), {
                        result: {
                          case: "success",
                          value: new vo.QR({
                            command: s,
                            workingDirectory: o,
                            shellId: n,
                            pid: i,
                            stdout: p,
                            stderr: m,
                            interleavedOutput: z,
                            executionTime: Date.now() - j.startTime,
                            msToWait: a,
                            backgroundReason: c
                          })
                        },
                        actualSandboxPolicy: d,
                        isBackground: !0,
                        terminalsFolder: jr({
                          terminalsFolder: t?.terminalsFolder,
                          machineId: g
                        })
                      };
                    }
                  }
                  if (!y && !w) {
                    if (!r.canceled) throw kV.increment(r, 1, {}), bV.error(r, "Shell exec stream closed without an exit event; surfacing exec-backend-unavailable instead of a fabricated exit-0 success", {
                      toolCallId: u.toolCallId,
                      hadPartialOutput: z.length > 0
                    }), new JV($.command, $.workingDirectory, z);
                    w = !0;
                  }
                  z.includes("command not found: dump_zsh_state") && SV.increment(r, 1, {});
                  const x = void 0 === c,
                    E = {
                      command: $.command,
                      workingDirectory: $.workingDirectory && (_ || $.workingDirectory),
                      exitCode: f ?? 0,
                      signal: w ? "SIGTERM" : "",
                      stdout: x ? p : "",
                      stderr: x ? m : "",
                      executionTime: v,
                      localExecutionTimeMs: a,
                      outputLocation: c,
                      interleavedOutput: x ? z : BV(z)
                    };
                  return 0 === f && !w ? {
                    result: {
                      case: "success",
                      value: new vo.QR(E)
                    },
                    actualSandboxPolicy: d
                  } : {
                    result: {
                      case: "failure",
                      value: new vo.xC({
                        ...E,
                        abortReason: i,
                        aborted: w,
                        oomKill: l
                      })
                    },
                    actualSandboxPolicy: d
                  };
                }, ({
                  result: e
                }) => yH(new fH.$M({
                  ...L,
                  result: new vo.W4({
                    result: e,
                    isBackground: S
                  })
                })), u.hookContextCollector);
              } catch (e) {
                return H(e);
              }
              z = "", bB(u.toolCallId);
              const K = "failure" === W.result.case ? W.result.value.oomKill : void 0;
              if (void 0 !== K) {
                const e = vo.R_[K.kind]?.toLowerCase() ?? "unknown";
                EV.increment(h.ctx, 1, {
                  kind: e
                }), bV.warn(h.ctx, "Shell command OOM kill", {
                  kind: e,
                  memoryLimitBytes: K.memoryLimitBytes.toString()
                });
              }
              const V = "success" === W.result.case && void 0 !== W.result.value.shellId && 0 !== W.result.value.shellId;
              if (t?.sandboxEnabled && !S && !V) {
                const e = W.result.case;
                let t = null,
                  r = "",
                  n = "",
                  s = 0;
                if ("success" === e) {
                  const e = W.result.value;
                  t = e.exitCode, r = e.stderr, n = e.command, s = e.executionTime;
                } else if ("failure" === e) {
                  const e = W.result.value;
                  t = e.exitCode, r = e.stderr, n = e.command, s = e.executionTime;
                }
                const o = eN(R?.type),
                  i = eN(W.actualSandboxPolicy?.type ?? R?.type),
                  a = o !== i,
                  c = 0 !== t && null !== t ? bo(t, r, n) : void 0;
                se(h.ctx).trackShellSandboxResult(h.ctx, {
                  outcome: "completed",
                  requestedPolicyType: o,
                  toolCallId: u.toolCallId,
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
              return new vo.W4({
                result: W.result,
                sandboxPolicy: W.actualSandboxPolicy ?? R,
                isBackground: S,
                terminalsFolder: jr({
                  terminalsFolder: t?.terminalsFolder,
                  machineId: g
                })
              });
            } catch (e) {
              m.error = e, m.hasError = !0;
            } finally {
              _V(m);
            }
          }, yH(new fH.$M()), {
            emitInitialPartialToolCall: !1,
            classifyParseFailure: e => e.length > 0 && e.every(e => "notify_on_output" === e.path[0]) ? ir.INVALID_OUTPUT_NOTIFICATION : void 0
          }),
          f = function (e) {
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
          g = t?.enableTerminalFiles ?? !1,
          y = t?.isReadonly ?? !1,
          w = t?.enableGithubTools ?? !0,
          v = t?.enableBlockUntilMs ?? !1,
          _ = t?.requireBlockUntilMs ?? !1;
        return Ar("SHELL", {
          name: f,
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
            return "cursor-0226" === e ? GK(r, e, o ? {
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
            }) : "dsv3-1018" === e || "dsv3-1205" === e ? GK(r, e, {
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
            }) : es(Hn(JK, {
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
            enableTerminalFiles: g,
            sandboxEnabled: i,
            isReadonly: y,
            enableGithubTools: w,
            useMinimalHarness: u,
            compactShellDescription: t?.compactShellDescription,
            compactShellFileGuidance: t?.compactShellFileGuidance,
            enableBlockUntilMs: v,
            requireBlockUntilMs: _,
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
          parameters: m,
          execute: void 0 !== o ? async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const i = new hF(r);
              vV(s, await o.waitForExclusiveLock(e), !1);
              return await h(e, t, i, n);
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              _V(s);
            }
          } : h,
          render: async (e, t, n) => (0, l.hU)(Bo(t, {
            discourageAwait: void 0 !== n.allTools.AWAIT,
            promptVersion: r,
            sandboxPromptEnabled: i,
            useMinimalHarness: u
          })),
          serializeError: e => {
            if (e instanceof QD) return yH(new fH.$M({
              result: new vo.W4({
                result: {
                  case: "rejected",
                  value: new vo.pZ({
                    command: e.command,
                    workingDirectory: e.workingDirectory,
                    reason: e.reason
                  })
                }
              })
            }));
            if (e instanceof PV) return yH(new fH.$M({
              result: new vo.W4({
                result: {
                  case: "permissionDenied",
                  value: new vo.jn({
                    command: e.command,
                    workingDirectory: e.workingDirectory,
                    error: e.error,
                    isReadonly: e.isReadonly
                  })
                }
              })
            }));
            if (e instanceof XD) {
              const t = e.cause,
                r = new vo.a({
                  command: e.command,
                  workingDirectory: e.workingDirectory
                });
              return Ht(t) ? yH(new fH.$M({
                args: r,
                result: new vo.W4({
                  result: {
                    case: "failure",
                    value: new vo.xC({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      interleavedOutput: e.partialOutput,
                      executionTime: e.elapsedMs,
                      aborted: !0,
                      abortReason: vo.Lv.TIMEOUT
                    })
                  }
                })
              })) : Gt(t) ? yH(new fH.$M({
                args: r,
                result: new vo.W4({
                  result: {
                    case: "timeout",
                    value: new vo.eG({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      timeoutMs: t.fuseGuardMs
                    })
                  }
                })
              })) : yH(new fH.$M({
                args: r,
                result: new vo.W4({
                  result: {
                    case: "spawnError",
                    value: new vo.mJ({
                      command: e.command,
                      workingDirectory: e.workingDirectory,
                      error: "Aborted"
                    })
                  }
                })
              }));
            }
            const t = e instanceof Error ? e.message : String(e);
            return yH(new fH.$M({
              result: new vo.W4({
                result: {
                  case: "spawnError",
                  value: new vo.mJ({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };