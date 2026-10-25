const dq = (e, t, r, n, s, o) => {
        const {
          readonlyShellEnabled: a,
          allowCustomModelId: c,
          includeModelParameter: u = !0,
          modelParameterDescription: p,
          includeExploreSubagent: m,
          enableExecuteHookExec: h,
          subagentModels: f,
          subagentModelsInUserInfo: y = !1,
          subagentInheritGuidance: w = y,
          compactSubagentModelCatalog: v = !1,
          catalogUpdatesOnUserTurns: _ = !1,
          catalogsInDynamicDescription: b = !1,
          isModelBlocked: S,
          isModelValid: k,
          parentMaxMode: I,
          forceModelId: x,
          subagentModelForcePolicy: E,
          compareModelCosts: C,
          requiresMaxMode: T,
          requireServerSideSubagent: P,
          configuredSteps: A,
          useClientSideSubagent: J,
          enableCloudAsyncSubagents: R,
          defaultSubagentsRunInBackground: B,
          enableMultitaskMode: M,
          enableJobCompletionNotifications: q,
          forbidPollingOnlyInBackgroundHint: D = !1,
          enableAgentChatLinks: N = !0,
          cloudCoordinatorTaskVariant: U,
          enableExploreParentModelInheritance: F,
          subagentExperimentGroup: $,
          subagentCredentials: j,
          attachedMediaUrlProvider: G,
          geminiVideoAttachedMediaUrlProvider: z,
          inlineVideoMaxBytes: H,
          signedUrlVideoMaxBytes: W,
          trustedVideoAttachmentRoots: K,
          selfForkTurns: V
        } = o;
        void 0 !== V && LB(V);
        const Y = VB(f, E, x),
          Z = Boolean(J) && !P,
          Q = Z || !0 === R,
          X = Q && !0 === o.allowResumeSelfFork,
          ee = Q && !0 === o.enableSubagentInterrupt,
          te = Q && !0 === B,
          re = !0 === q && Q,
          ne = Boolean(h),
          oe = {
            resumeOnlySubagentConfigs: o.resumeOnlySubagentConfigs,
            allowCustomModelId: c,
            includeModelParameter: u,
            modelParameterDescription: p,
            subagentModels: Y,
            subagentModelsInUserInfo: y,
            subagentInheritGuidance: w,
            catalogUpdatesOnUserTurns: _,
            useClientSideSubagent: Z,
            includeRunInBackgroundInTaskSchema: Q,
            defaultSubagentsRunInBackground: te,
            enableSubagentInterrupt: ee,
            environmentParamForSubagent: !0 === o.environmentParamForSubagent,
            requestedEnvironmentBuildParamForSubagent: !0 === o.requestedEnvironmentBuildParamForSubagent,
            cloudSubagentTargeting: !0 === o.cloudSubagentTargeting,
            requireExplicitSubagentTypeForNewSession: !0 === o.requireExplicitSubagentTypeForNewSession,
            allowResumeSelfFork: X,
            enableMultitaskMode: M,
            taskToolNotificationHintsEnabled: re,
            enableAgentChatLinks: N
          },
          {
            schemaTowardsModel: ie,
            schemaForParsing: ae
          } = lq(s, oe),
          ce = (o.resumeOnlySubagentConfigs ?? []).filter(e => void 0 === Fy(s, Jy(e.subagent_type))),
          le = ce.length > 0 && !0 === o.supportsRetiredSubagentReattachment && Z ? lq([s[0], ...s.slice(1), ...ce], {
            ...oe,
            resumeOnlySubagentConfigs: void 0
          }).schemaForParsing : ae,
          ue = (e, t) => !0 === o.supportsRetiredSubagentReattachment && ce.length > 0 && Z && void 0 !== e.get(gt.TIN) && t.toolCallId.length > 0 && e.get(gt.TIN)?.toolCallId === t.toolCallId,
          de = o.toolName ?? ao(r),
          pe = e => y || !function (e) {
            return !1 !== e?.promptVisible;
          }(e) && !b,
          me = new WeakMap(),
          he = (e, t) => {
            let n = me.get(e);
            const i = n?.get(t);
            if (void 0 !== i) return i;
            const {
                allTools: a
              } = e,
              c = uq({
                parentModelInfo: r,
                configs: s,
                defaultResumeMode: Ii.DEFAULT,
                includeExploreSubagent: m,
                useClientSideSubagent: Z,
                includeRunInBackgroundInTaskSchema: Q,
                enableSubagentInterrupt: ee,
                taskToolNotificationHintsEnabled: re,
                allowResumeSelfFork: X,
                enableAgentChatLinks: N,
                includeModelParameter: u,
                subagentModels: Y,
                subagentModelsInUserInfo: y,
                subagentInheritGuidance: w,
                compactSubagentModelCatalog: v,
                catalogsInUserInfo: t,
                catalogUpdatesOnUserTurns: _,
                toolLabel: de,
                readToolName: a.READ?.name,
                globToolName: a.GLOB?.name,
                subagentExperimentGroup: $,
                descriptionBase: o.descriptionBase
              });
            let l = c.fullDescription;
            if (re) {
              const e = a.AWAIT?.name;
              l += e ? `\n\nWhen an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${D ? `${e} or poll it` : `${e}, poll, or proactively check on its progress`}. Continue with other work or end your turn instead. Don't mention this to the user.` : `\n\nWhen an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${D ? "poll it" : "poll or proactively check on its progress"}. Continue with other work or end your turn instead. Don't mention this to the user.`;
            }
            "no-subagent-unless-asked" === $ && (l = `IMPORTANT: Do NOT use this tool unless the user has explicitly asked you to use subagents, delegate to agents, or use the ${de} tool. You should perform tasks directly using your own tools instead of delegating to subagents. Only use this tool when the user specifically requests it.\n\n` + l);
            const d = {
              ...c,
              fullDescription: l
            };
            return void 0 === n && (n = new Map(), me.set(e, n)), n.set(t, d), d;
          },
          fe = () => ({
            restoreSubagentState: (e, t) => n.restoreSubagentState(e, t),
            resolveSubagentId: e => n.resolveSubagentId(e),
            getSubagentIdToResume: (e, t) => n.getSubagentIdToResume(e, t),
            getConversationState: async e => {
              const t = await n.computeNewStructure(e);
              return (0, Ze.eqd)(t, g.P$.UNSAFE_ALWAYS_ALLOWED);
            },
            getRootPromptMessages: () => n.rootPromptBuilder.getMessages().map(e => (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED))
          }),
          ge = async (t, r, n) => {
            if (!ne) return r;
            const s = await Nt({
              ctx: t,
              toolName: de,
              toolInput: (o = r, {
                description: o.description,
                prompt: o.prompt,
                model: o.model,
                environment: o.environment,
                cloud_base_branch: o.cloud_base_branch,
                cloud_requested_environment_build_id: o.cloud_requested_environment_build_id,
                machine: o.machine,
                resume: o.resume,
                interrupt: o.interrupt,
                subagent_type: o.subagent_type,
                run_in_background: o.run_in_background,
                file_attachments: o.file_attachments
              }),
              requestContext: {
                toolCallId: n
              },
              options: {
                resourceAccessor: e,
                enableExecuteHookExec: ne,
                configuredSteps: A
              }
            });
            var o;
            return s.updatedInput ? ((e, t) => {
              const r = {
                  ...e,
                  ...t
                },
                n = ae.safeParse(r);
              if (!n.success) {
                const e = n.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
                throw new Mr(`Invalid preToolUse updated_input:\n${e.join("\n")}`);
              }
              const s = n.data;
              return WM(s, X), KM(s), VM(s), s;
            })(r, s.updatedInput) : r;
          },
          ye = async (e, t, r) => await ge(e, (e => te && void 0 === e.run_in_background ? {
            ...e,
            run_in_background: !0
          } : e)(t), r),
          we = async (s, o, i, c, l, u) => {
            const d = await async function (e, t) {
                for (let r = t.turns.length - 1; r >= 0; r--) {
                  const n = await t.turns[r].get(e);
                  if (void 0 === n.userMessage) continue;
                  const s = await n.userMessage.get(e);
                  if (!0 === s.isSimulatedMsg) continue;
                  const o = s.selectedContext;
                  if (!o) return;
                  const i = (0, Ze.z8A)(o, g.P$.UNSAFE_ALWAYS_ALLOWED).cursorCommands;
                  if (0 === i.length) return;
                  return i;
                }
              }(s, n),
              p = await wM({
                resolved: c,
                ctx: s,
                rawArgs: o,
                meta: i,
                parentState: l,
                resourceAccessor: e,
                parentModelInfo: r,
                subagentCredentials: j,
                enableExecuteHookExec: ne,
                configuredSteps: A,
                readonlyShellEnabled: a,
                toolName: de,
                parentCursorCommands: d ?? void 0,
                privacyMode: n.getPrivacyMode(),
                attachedMediaUrlProvider: G,
                geminiVideoAttachedMediaUrlProvider: z,
                inlineVideoMaxBytes: H,
                signedUrlVideoMaxBytes: W,
                selfForkTurns: V
              }),
              m = u?.taskToolConfig ?? (await (async (e, r, n) => {
                kM.info(e, "Getting Task tool config", {
                  toolCallId: r.toolCallId,
                  subagentType: r.subagentTypeName,
                  overriddenModelId: r.resolvedModelId
                });
                try {
                  return await t(r.resolvedModelId, r.subagentType, n);
                } catch (t) {
                  throw kM.error(e, "Failed to get Task tool config", t, {
                    toolCallId: r.toolCallId,
                    subagentType: r.subagentTypeName,
                    overriddenModelId: r.resolvedModelId
                  }), t;
                }
              })(s, {
                toolCallId: p.toolCallId,
                subagentTypeName: p.subagentTypeName,
                subagentType: p.subagentType,
                resolvedModelId: p.resolvedModelId
              }, c.resolvedModelParameters));
            return await (async (t, r, n, s) => {
              if (!r.isResume) try {
                await CM({
                  resourceAccessor: e,
                  toolCallId: r.toolCallId,
                  subagentId: r.subagentId,
                  subagentType: r.subagentTypeName,
                  overriddenModelId: r.resolvedModelId,
                  task: r.taskPrompt,
                  parentCtx: t,
                  enableExecuteHookExec: ne,
                  configuredSteps: A
                });
              } catch (e) {
                if (e instanceof EM) throw e;
                kM.error(t, "Error executing subagentStart hook", e, {
                  toolCallId: r.toolCallId,
                  subagentType: r.subagentTypeName
                });
              }
              r.parentRequestId && n.logSubagentStart?.({
                parentRequestId: r.parentRequestId,
                rootParentRequestId: r.rootParentRequestId ?? r.parentRequestId,
                parentAgentToolCallId: r.toolCallId,
                subagentRequestId: r.subagentRequestId,
                action: r.initialAction,
                conversationState: r.conversationState,
                modelId: r.resolvedModelId
              }), s && vM(t, r, s);
            })(s, p, m, u?.creationAnalytics), {
              prepared: p,
              taskToolConfig: m
            };
          },
          ve = async (t, c, l, u) => {
            const p = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const m = bM(p, (0, d.VI)(t.withName("taskExecute")), !1),
                h = await ye(m.ctx, l, u.toolCallId);
              WM(h, X);
              {
                const e = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const t = bM(e, (0, d.VI)(m.ctx.withName("taskExecute.ensureSubagentStatesLoaded")), !1);
                  await n.ensureSubagentStatesLoaded(t.ctx);
                } catch (t) {
                  e.error = t, e.hasError = !0;
                } finally {
                  SM(e);
                }
              }
              const f = fe(),
                y = ue(m.ctx, u) && !h.resume && void 0 !== Fy(ce, h.subagent_type ?? ""),
                w = y ? m.ctx.with(gt.TIN, {
                  toolCallId: u.toolCallId,
                  reattachOnly: !0
                }) : m.ctx,
                _ = await yM({
                  ctx: w,
                  rawArgs: h,
                  meta: u,
                  subagentConfigs: s,
                  resumeOnlySubagentConfigs: o.resumeOnlySubagentConfigs,
                  reattachOnly: y,
                  parentState: f,
                  parentModelInfo: r,
                  options: {
                    forceModelId: x,
                    subagentModelForcePolicy: E,
                    parentRequestedModelName: o.parentRequestedModelName,
                    parentModelParameters: o.parentModelParameters,
                    parentMaxMode: I,
                    subagentModels: Y,
                    isModelBlocked: S,
                    isModelValid: k,
                    requiresMaxMode: T,
                    compareModelCosts: C,
                    enableExploreParentModelInheritance: F,
                    compactSubagentModelCatalog: v
                  }
                }),
                {
                  subagentConfig: b,
                  effectiveReadonly: P,
                  useAskModeForSubagent: J,
                  typeName: R,
                  analyticsSubagentType: B,
                  resolvedModelId: M,
                  resolvedModelParameters: q,
                  subagentIdToResume: D,
                  subagentId: N,
                  isSelfForkRequested: U,
                  effectiveEnvironment: $,
                  effectiveTargetMachine: L
                } = _,
                V = Z && void 0 === D ? function (e) {
                  switch (e.type) {
                    case "same_machine":
                      return {
                        environment: ns.dU.LOCAL,
                        cloudBaseBranch: void 0
                      };
                    case "new_cloud_vm":
                      return {
                        environment: ns.dU.CLOUD,
                        cloudBaseBranch: e.base_branch
                      };
                    case "self_hosted_worker":
                    case "self_hosted_pool":
                      throw new Mr("Invalid arguments:\nSelf-hosted machine placement requires server-side first-class subagent execution and is not supported by a fresh client-executed Task.");
                    default:
                      {
                        const t = e;
                        throw new Mr(`Invalid arguments:\nUnsupported machine placement for a fresh client-executed Task: ${JSON.stringify(t)}.`);
                      }
                  }
                }(L) : void 0,
                Q = new ts.dWK({
                  description: h.description,
                  prompt: h.prompt,
                  subagentType: b.subagent_type,
                  model: M,
                  resume: h.resume,
                  agentId: N,
                  attachments: h.file_attachments,
                  environment: $,
                  machine: GM(L)
                }),
                te = new ts.U4S({
                  args: Q,
                  result: void 0
                });
              await c.emitPartialToolCall(w, u.toolCallId, RM(new ts.U4S({
                args: Q,
                result: void 0
              })));
              const re = await c.executeToolCall(w, RM(te), u.toolCallId, async t => {
                const s = Date.now(),
                  o = se(t);
                if (Z) {
                  kM.info(t, "Using client-side subagent execution", {
                    toolCallId: u.toolCallId,
                    subagentType: R,
                    modelId: M
                  }), _M(t, {
                    analyticsSubagentType: B,
                    subagentTypeName: R,
                    resolvedModelId: M,
                    effectiveReadonly: P,
                    isResume: void 0 !== D,
                    rawArgs: new ts.TK5({
                      description: h.description,
                      prompt: h.prompt,
                      model: h.model,
                      subagentType: h.subagent_type,
                      resume: h.resume,
                      runInBackground: h.run_in_background,
                      attachments: h.file_attachments ?? [],
                      environment: $,
                      cloudBaseBranch: h.cloud_base_branch,
                      cloudRequestedEnvironmentBuildId: h.cloud_requested_environment_build_id,
                      interrupt: h.interrupt
                    }),
                    toolCallId: u.toolCallId,
                    plugin: b.plugin,
                    marketplace: b.marketplace,
                    pluginId: b.pluginId,
                    marketplaceId: b.marketplaceId,
                    subagentSource: b.subagentSource,
                    parentModelName: r.modelName
                  }, {
                    isParallel: !1,
                    parallelBatchSize: void 0
                  });
                  const a = ({
                    agentId: e,
                    transcriptPath: r
                  }) => {
                    void 0 === e || 0 === e.length || y && void 0 !== n.restoreSubagentState(t, e) || n.persistSubagentState(t, e, b.subagent_type, y ? new ts.aK_() : $ === ns.dU.CLOUD ? function (e) {
                      return new ts.aK_({
                        environment: ns.dU.CLOUD,
                        cloudSubagent: new ts.AMN({
                          bcId: e.bcId,
                          transcriptPath: e.transcriptPath
                        }),
                        modelId: e.modelId,
                        machine: GM(e.machine)
                      });
                    }({
                      bcId: e,
                      modelId: M,
                      transcriptPath: r,
                      machine: L
                    }) : new ts.aK_({
                      modelId: M
                    }));
                  };
                  try {
                    const i = e.get(gt.ZnQ),
                      c = function (e) {
                        const t = e.continuationPolicy;
                        if (!t) return;
                        const r = t.continuationMessage,
                          n = "function" == typeof r ? r({
                            isEscapeHatch: !1,
                            idleCount: 0,
                            escapeToken: ""
                          }) : r,
                          s = "___ESCAPE_TOKEN_PLACEHOLDER___";
                        let o;
                        o = "function" == typeof r ? r({
                          isEscapeHatch: !0,
                          idleCount: 99999,
                          escapeToken: s
                        }).replace(String(99999), "{idle_count}").replace(s, "{escape_token}") : "You've made {idle_count} responses without tool calls. If you're done, respond with exactly: {escape_token}\nIf not, continue working.";
                        const i = "coordinator-agent" === Jy(e.subagent_type);
                        return new SB.N9({
                          idleThreshold: t.idleThreshold,
                          maxLoops: t.maxLoops ?? 0,
                          nudgeMessage: n,
                          escapeMessageTemplate: o,
                          collectBackgroundChildren: i,
                          childrenCompletedMessageTemplate: i ? "The following background agents have completed:\n\n{summaries}\n\nReview their results. If more work is needed, spawn additional workers. Otherwise, wrap up." : ""
                        });
                      }(b),
                      l = J,
                      d = (0, O.gI)(t),
                      p = (0, O.Hv)(t),
                      m = h.run_in_background ?? b.isBackground;
                    let f;
                    const y = n.getPrivacyMode();
                    if (h.file_attachments && h.file_attachments.length > 0) {
                      const r = await async function (e, t) {
                        const r = new Set();
                        for (const n of t.turns) {
                          const t = await n.get(e);
                          if (void 0 === t.userMessage) continue;
                          const s = await t.userMessage.get(e);
                          if (!0 === s.isSimulatedMsg) continue;
                          const o = s.selectedContext;
                          if (!o) continue;
                          const i = (0, Ze.z8A)(o, g.P$.UNSAFE_ALWAYS_ALLOWED);
                          for (const e of i.selectedVideos) {
                            const t = e.path.trim();
                            t.length > 0 && r.add(t);
                          }
                        }
                        return [...r];
                      }(t, n);
                      f = await async function (e, t, r, n, s) {
                        if (0 === t.length) return;
                        const o = [],
                          i = [];
                        for (const e of t) void 0 === uM(e) ? i.push(e) : o.push(e);
                        const a = (i.length > 0 ? await fM(e, i, r, n, s) : void 0) ?? new rs.xv();
                        if (0 === o.length) return a;
                        const c = await mM({
                            ctx: e,
                            resourceAccessor: r
                          }),
                          l = s?.resolvedModelId?.trim();
                        if (void 0 !== l && l.length > 0 && !Ts(l)) throw new Error("Video attachments are only supported for Gemini models");
                        const u = [...(a.selectedVideos ?? [])];
                        for (const e of o) {
                          const t = pM({
                            attachmentPath: e,
                            requestContext: c,
                            userAttachedVideoPaths: s?.userAttachedVideoPaths,
                            trustedVideoAttachmentRoots: s?.trustedVideoAttachmentRoots
                          });
                          if (void 0 === t) throw dM(e);
                          const r = uM(t);
                          if (void 0 === r) throw new Error(`Could not detect mime type for attachment: ${t}`);
                          u.push(new rs.zE({
                            uuid: wr(`video-${n}-${t}`),
                            path: t,
                            mimeType: r,
                            filename: Ss.basename(t),
                            fps: 4
                          }));
                        }
                        return new rs.xv({
                          ...a,
                          selectedVideos: u
                        });
                      }(t, h.file_attachments, e, u.toolCallId, {
                        resolvedModelId: M,
                        privacyMode: y,
                        attachedMediaUrlProvider: Ry(b.subagent_type) ? z ?? G : G,
                        conversationId: p,
                        inlineVideoMaxBytes: H,
                        signedUrlVideoMaxBytes: W,
                        userAttachedVideoPaths: r,
                        trustedVideoAttachmentRoots: K
                      });
                    }
                    const w = u.contextInjectionSignal;
                    let v, S;
                    if (void 0 !== w && !0 !== m) {
                      const r = 500;
                      let n,
                        s,
                        o = !1,
                        i = !1,
                        a = !1;
                      const c = () => {
                        o || i || a || (i = !0, (async () => {
                          try {
                            const r = e.get(gt.I2x);
                            (await r.execute(t, new SB.S3({
                              toolCallId: u.toolCallId
                            }))).status === SB.jh.ACCEPTED && (a = !0);
                          } catch (e) {
                            kM.debug(t, "Steer-driven subagent background handoff failed", {
                              toolCallId: u.toolCallId,
                              error: e
                            });
                          } finally {
                            i = !1, o || a || void 0 !== n || !w.hasPendingUserInjections() || (n = setTimeout(() => {
                              n = void 0, c();
                            }, r));
                          }
                        })());
                      };
                      v = () => {
                        o = !0, void 0 !== n && (clearTimeout(n), n = void 0), s?.(), s = void 0;
                      }, s = w.onUserInjectionAdmitted(() => {
                        c();
                      }), w.hasPendingUserInjections() && c();
                    }
                    try {
                      S = await i.execute(t, new gt.Pwd({
                        toolCallId: u.toolCallId,
                        subagentType: R,
                        modelId: M,
                        modelParameters: q?.map(e => ({
                          id: e.id,
                          value: e.value
                        })),
                        credentials: j,
                        prompt: h.prompt,
                        readonly: l,
                        resumeAgentId: U ? void 0 : D,
                        forkAgentId: U ? p : void 0,
                        interrupt: !(!ee || !0 !== h.interrupt) || void 0,
                        runInBackground: m,
                        continuationConfig: c,
                        rootParentConversationId: d,
                        parentConversationId: p,
                        selectedContext: f,
                        environment: V?.environment ?? $,
                        cloudBaseBranch: void 0 === D ? V?.cloudBaseBranch : h.cloud_base_branch
                      }));
                    } finally {
                      v?.();
                    }
                    if ("error" === S.result.case) {
                      const e = S.result.value,
                        r = Date.now() - s,
                        n = (b.resumeModeOverride ?? Ii.DEFAULT) === Ii.DEFAULT;
                      void 0 === D && n && a({
                        agentId: e.agentId
                      }), kM.warn(t, "Client-side subagent failed or was aborted", {
                        toolCallId: u.toolCallId,
                        subagentType: R,
                        agentId: e.agentId,
                        error: e.error,
                        durationMs: r
                      });
                      const o = $M(e.error ?? "Unknown subagent error", ee, !0 === h.interrupt);
                      throw new Error(n && e.agentId && e.agentId !== D ? `${o}\n\nAgent ID: ${e.agentId} (can be used with the \`resume\` parameter to send a follow-up)` : o);
                    }
                    if ("success" !== S.result.case) throw new Error("Unknown subagent result");
                    const k = S.result.value;
                    if (k.backgroundReason === ns.qL.QUEUED_FOLLOW_UP) return new ts.$$B({
                      result: {
                        case: "error",
                        value: new ts.IkE({
                          error: $M(gt.y7k, ee, !0 === h.interrupt)
                        })
                      }
                    });
                    const I = $ === ns.dU.CLOUD ? k.agentId : k.agentId ?? N;
                    a({
                      agentId: I,
                      transcriptPath: k.transcriptPath
                    });
                    const x = k.backgroundReason !== ns.qL.UNSPECIFIED,
                      E = 1,
                      C = Date.now() - s;
                    kM.info(t, "Client-side subagent completed successfully", {
                      toolCallId: u.toolCallId,
                      subagentType: R,
                      agentId: I,
                      durationMs: C,
                      totalLoops: E
                    }), o.trackSubagentCompleted(t, {
                      subagentType: B,
                      subagentModel: M,
                      parentModel: r.modelName,
                      status: "success",
                      durationMs: C,
                      toolCallCount: k.toolCallCount,
                      messageCount: 0,
                      isReadonly: P,
                      isParallel: !1,
                      toolCallId: u.toolCallId,
                      plugin: b.plugin,
                      marketplace: b.marketplace,
                      pluginId: b.pluginId,
                      marketplaceId: b.marketplaceId
                    });
                    const T = [];
                    return !x && k.finalMessage && T.push(new ts.kJk({
                      message: {
                        case: "assistantMessage",
                        value: new ts.Gd6({
                          text: k.finalMessage
                        })
                      }
                    })), new ts.$$B({
                      result: {
                        case: "success",
                        value: new ts.Xg3({
                          conversationSteps: T,
                          durationMs: BigInt(C),
                          agentId: I,
                          isBackground: x,
                          backgroundReason: k.backgroundReason,
                          transcriptPath: k.transcriptPath,
                          resultSuffix: iM(void 0, _.shimNotices)
                        })
                      }
                    });
                  } catch (e) {
                    if (e instanceof i.l4) throw e;
                    const n = Date.now() - s,
                      a = function (e) {
                        return e instanceof mI.W2 || e instanceof Error && e.message.includes("WritableIterable is closed");
                      }(e),
                      c = a ? "The subagent's connection closed before it finished (the run was torn down mid-flight). This is usually transient — please try again." : e instanceof Error ? e.message : String(e);
                    return a ? kM.info(t, "Client-side subagent execution interrupted by stream teardown", {
                      toolCallId: u.toolCallId,
                      subagentType: R,
                      durationMs: n
                    }) : kM.error(t, "Client-side subagent execution threw error", e, {
                      toolCallId: u.toolCallId,
                      subagentType: R,
                      durationMs: n
                    }), o.trackSubagentCompleted(t, {
                      subagentType: B,
                      subagentModel: M,
                      parentModel: r.modelName,
                      status: "error",
                      durationMs: n,
                      toolCallCount: 0,
                      messageCount: 0,
                      isReadonly: P,
                      isParallel: !1,
                      toolCallId: u.toolCallId,
                      plugin: b.plugin,
                      marketplace: b.marketplace,
                      pluginId: b.pluginId,
                      marketplaceId: b.marketplaceId
                    }), new ts.$$B({
                      result: {
                        case: "error",
                        value: new ts.IkE({
                          error: c
                        })
                      }
                    });
                  }
                }
                const l = M;
                let d;
                const p = n.getBlobStore(),
                  m = (0, We.u)(new FM(c, u.toolCallId), n.getPrivacyMode()),
                  w = new Ke.nb(),
                  {
                    prepared: v,
                    taskToolConfig: S
                  } = await we(t, h, u, _, f),
                  k = v.selectedContext,
                  I = v.initialAction,
                  x = v.conversationState,
                  E = function (e) {
                    const t = e.rawArgs;
                    return t ? {
                      description: t.description,
                      prompt: t.prompt,
                      model: t.model,
                      resume: t.resume,
                      interrupt: t.interrupt,
                      environment: aM(t.environment),
                      cloud_base_branch: t.cloudBaseBranch,
                      cloud_requested_environment_build_id: t.cloudRequestedEnvironmentBuildId,
                      machine: zM(t.machine),
                      subagent_type: e.subagentTypeName,
                      run_in_background: t.runInBackground,
                      file_attachments: t.attachments.length > 0 ? t.attachments : void 0
                    } : {
                      description: void 0,
                      prompt: void 0,
                      model: void 0,
                      resume: void 0,
                      interrupt: void 0,
                      environment: void 0,
                      cloud_base_branch: void 0,
                      cloud_requested_environment_build_id: void 0,
                      machine: void 0,
                      subagent_type: e.subagentTypeName,
                      run_in_background: void 0,
                      file_attachments: void 0
                    };
                  }(v),
                  {
                    agentConfig: C,
                    promptSession: T,
                    summarizationHandler: F
                  } = S;
                let Y = e;
                P && (Y = (0, gt.mA)(e, !a));
                const Q = v.subagentRequestId,
                  X = function ({
                    baseAgentConfig: e,
                    subagentConfig: t,
                    overriddenModelId: r,
                    subagentInstanceId: n,
                    subagentId: s
                  }) {
                    const o = void 0 !== e.namedAgentId,
                      i = "computerUse" === t.subagent_type.type.case,
                      a = e.featureFlags ? {
                        ...e.featureFlags,
                        glassMetaParentAgent: !1
                      } : void 0;
                    return {
                      ...e,
                      ...(void 0 !== s && {
                        subagentId: s
                      }),
                      featureFlags: a,
                      isCloudMetaAgentParent: !1,
                      preTurnAssistantNotice: void 0,
                      routedModelDisplayName: void 0,
                      userInfoDisplayOptions: i ? {
                        ...e.userInfoDisplayOptions,
                        displaySkills: !1,
                        displayCursorRules: !1,
                        computerUseSubagentSurface: !0,
                        excludeAgentTranscripts: !0
                      } : e.userInfoDisplayOptions,
                      ...(o && {
                        namedAgentId: void 0,
                        namedAgentSessionKey: void 0,
                        namedAgentSessionKind: void 0,
                        namedAgentName: void 0
                      }),
                      getNamedAgentSelfDocument: void 0,
                      getActiveSubscriptionsSummaryBlock: void 0,
                      getUserInfoMemoryContext: void 0,
                      getUserInfoMemoryWithheld: void 0,
                      getUserInfoPromptVariant: void 0,
                      getUserInfoTeammatesContext: void 0,
                      getUserInfoSecrets: void 0,
                      toolsGenerator: s => {
                        const o = {
                            ...s,
                            isCloudMetaAgentParent: !1,
                            ...(void 0 !== n && {
                              subagentInstanceId: n
                            })
                          },
                          i = {
                            ...o,
                            featureFlags: a
                          };
                        return e.toolsGenerator({
                          ...o,
                          subagentConfig: t
                        }).transformToolsInPlace(e => Ly(t, e, i, r));
                      },
                      systemPromptGenerator: (r, s) => {
                        const o = {
                            ...r,
                            isCloudMetaAgentParent: !1,
                            subagentType: t.subagent_type
                          },
                          i = t.systemPromptOverride ? t.systemPromptOverride(o, s, {
                            subagentInstanceId: n,
                            baseSystemPromptGenerator: e.systemPromptGenerator
                          }) : e.systemPromptGenerator(o, s),
                          a = t.systemReminder;
                        if (void 0 === a || 0 === a.length) return i;
                        const c = a(s).trim();
                        return 0 === c.length ? i : `<system_reminder>\n${c}\n</system_reminder>\n\n${i}`;
                      },
                      messageHistoryModifier: t.messageHistoryModifier ?? void 0
                    };
                  }({
                    baseAgentConfig: C,
                    subagentConfig: b,
                    overriddenModelId: l,
                    subagentInstanceId: Q,
                    subagentId: N
                  }),
                  te = v.initialTurnsCount;
                kM.info(t, "Creating subagent and starting execution", {
                  toolCallId: u.toolCallId,
                  subagentType: R,
                  modelId: X.modelId,
                  initialTurnsCount: te,
                  subagentId: N
                });
                const re = t.withDetached(),
                  [oe, ie] = re.withCancel(),
                  ae = e.get(eM),
                  ce = v.parentRequestId,
                  le = (v.rootParentRequestId, (0, O.j7)(oe, Q, u.toolCallId)),
                  ue = b.isGithubBugbotSubagent ? "github_bugbot" : l;
                let pe = le.with(O.df, ue);
                ce && (pe = pe.with(O.UI, ce)), ae.register(N, {
                  cancel: ie
                }, u.toolCallId);
                const me = b.executionTimeoutMs,
                  he = void 0 !== me && Number.isFinite(me) && me > 0 ? setTimeout(() => {
                    ae.cancel(N, {
                      intentional: !0,
                      reason: `Subagent exceeded execution timeout of ${me}ms`
                    });
                  }, me) : void 0,
                  fe = ae.size > 1,
                  ge = fe ? ae.size : void 0;
                vM(t, v, {
                  isParallel: fe,
                  parallelBatchSize: ge
                });
                const ye = new a1(X, T, m, Y, p, F, w),
                  ve = {
                    loopCount: 0,
                    runStreamCompleted: !1,
                    subagentStopCalled: !1
                  };
                let _e = I,
                  be = x;
                const Se = {
                    subagentId: N,
                    subagentRequestId: Q,
                    toolCallId: u.toolCallId,
                    typeName: R,
                    analyticsSubagentType: B,
                    overriddenModelId: l,
                    effectiveReadonly: P,
                    useAskModeForSubagent: J,
                    initialTurnsCount: te,
                    executionStartTime: s,
                    isParallel: fe,
                    parentModelName: r.modelName,
                    resultSuffix: v.resultSuffix,
                    selectedContext: k,
                    plugin: b.plugin,
                    marketplace: b.marketplace,
                    pluginId: b.pluginId,
                    marketplaceId: b.marketplaceId,
                    rawArgsPrompt: h.prompt,
                    rawArgsDescription: h.description
                  },
                  ke = {
                    resourceAccessor: e,
                    toolCallId: u.toolCallId,
                    subagentId: N,
                    subagentType: R,
                    overriddenModelId: l,
                    parentCtx: t,
                    enableExecuteHookExec: ne,
                    configuredSteps: A
                  },
                  Ie = {
                    ctx: t,
                    blobStore: p,
                    resourceAccessor: e,
                    registry: ae,
                    hookContext: ke,
                    enableTaskToolHooksExec: ne,
                    configuredSteps: A,
                    toolName: de,
                    postToolUseHookInput: E
                  };
                try {
                  for (;;) {
                    ve.runStreamCompleted = !1, ve.subagentStopCalled = !1;
                    const e = 0 === ve.loopCount ? te : be.turns.length;
                    try {
                      d = await ye.runStream(pe, (0, Ze.bvF)(be, n.getPrivacyMode()), (0, Ze.p46)(_e, n.getPrivacyMode()), [], async (e, t) => {}), ve.runStreamCompleted = !0, be = d;
                    } catch (e) {
                      await nM(e, be, ve, Se, Ie, oe.canceled, ae.lastAbortOptions);
                    }
                    const t = await rM(be, e, ve, Se, Ie, (e, t, r, s) => {
                      n.persistSubagentState(e, t, b.subagent_type, s);
                    }, b.subagent_type);
                    if (!t.shouldContinue) return t.finalResult;
                    _e = t.nextAction;
                  }
                } catch (e) {
                  return await sM(e, d, ve, Se, Ie, oe.canceled, ae.lastAbortOptions);
                } finally {
                  void 0 !== he && clearTimeout(he);
                }
              }, e => RM(new ts.U4S({
                args: te.args,
                result: e
              })));
              return re;
            } catch (e) {
              p.error = e, p.hasError = !0;
            } finally {
              SM(p);
            }
          };
        return Ar("TASK", {
          name: de,
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Spawn local and cloud subagents natively."
          },
          descriptionGenerator: (e, t) => he(e, pe(t)).fullDescription,
          descriptionTokenPartsGenerator: (e, t) => {
            const r = pe(t),
              n = he(e, r);
            return {
              subagentDescriptionText: r ? void 0 : n.subagentTypeDescriptionsText,
              availableSubagentModelsDescriptionText: u && r ? n.modelsDescription : void 0,
              availableSubagentTypesDescriptionText: r ? n.subagentTypeDescriptionsText : void 0
            };
          },
          parameters: ie,
          prepareSubagent: async (e, t, i) => {
            const a = new L();
            let c;
            try {
              c = a.run(() => (e => {
                let t;
                try {
                  t = "string" == typeof e ? JSON.parse(e) : e;
                } catch (e) {
                  const t = e instanceof Error ? e.message : "Failed to parse arguments";
                  throw new Mr(`Invalid arguments:\nargument: ${t}`);
                }
                const r = ae.safeParse(t);
                if (!r.success) {
                  const e = r.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
                  throw new Mr(`Invalid arguments:\n${e.join("\n")}`);
                }
                const n = r.data;
                return WM(n, X), KM(n), VM(n), n;
              })(t));
            } finally {
              a.flush(e);
            }
            return await (async (e, t, i, a) => {
              const c = await ye(e, t, i.toolCallId);
              await n.ensureSubagentStatesLoaded(e);
              const l = fe(),
                u = await yM({
                  ctx: e,
                  rawArgs: c,
                  meta: i,
                  subagentConfigs: s,
                  resumeOnlySubagentConfigs: o.resumeOnlySubagentConfigs,
                  parentState: l,
                  parentModelInfo: r,
                  options: {
                    forceModelId: x,
                    subagentModelForcePolicy: E,
                    parentRequestedModelName: o.parentRequestedModelName,
                    parentModelParameters: o.parentModelParameters,
                    parentMaxMode: I,
                    subagentModels: Y,
                    isModelBlocked: S,
                    isModelValid: k,
                    requiresMaxMode: T,
                    compareModelCosts: C,
                    enableExploreParentModelInheritance: F,
                    compactSubagentModelCatalog: v
                  }
                }),
                {
                  prepared: d
                } = await we(e, c, i, u, l, a);
              return d;
            })(e, c, i);
          },
          execute: (e, t, r, n) => $r(ue(e, n) ? le : ae, ve, RM(new ts.U4S()))(e, t, r, n),
          render: async (e, t, r) => {
            const n = JM(t, {
              enableJobCompletionNotifications: re,
              enableAgentChatLinks: N,
              cloudCoordinatorTaskVariant: U
            });
            if ("success" === t.result.case && t.result.value.backgroundReason === ns.qL.UNSPECIFIED) {
              const e = PB(n, t.result.value.conversationSteps);
              if (void 0 !== e) return e;
            }
            return (0, l.hU)(n, "error" === t.result.case);
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return RM(new ts.U4S({
              result: new ts.$$B({
                result: {
                  case: "error",
                  value: new ts.IkE({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };