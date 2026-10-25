const vNe = (e, t, r, n, o, s) => {
        const {
          readonlyShellEnabled: i,
          allowCustomModelId: a,
          includeModelParameter: l = !0,
          modelParameterDescription: c,
          includeExploreSubagent: u,
          enableExecuteHookExec: d,
          subagentModels: p,
          subagentModelsInUserInfo: h = !1,
          subagentInheritGuidance: m = h,
          compactSubagentModelCatalog: f = !1,
          catalogUpdatesOnUserTurns: g = !1,
          catalogsInDynamicDescription: y = !1,
          isModelBlocked: v,
          isModelValid: w,
          parentMaxMode: b,
          forceModelId: _,
          subagentModelForcePolicy: S,
          compareModelCosts: x,
          requiresMaxMode: k,
          requireServerSideSubagent: T,
          configuredSteps: E,
          useClientSideSubagent: C,
          enableCloudAsyncSubagents: I,
          defaultSubagentsRunInBackground: A,
          enableMultitaskMode: P,
          enableJobCompletionNotifications: M,
          forbidPollingOnlyInBackgroundHint: R = !1,
          enableAgentChatLinks: O = !0,
          cloudCoordinatorTaskVariant: D,
          enableExploreParentModelInheritance: N,
          subagentExperimentGroup: F,
          subagentCredentials: L,
          attachedMediaUrlProvider: U,
          geminiVideoAttachedMediaUrlProvider: B,
          inlineVideoMaxBytes: $,
          signedUrlVideoMaxBytes: j,
          trustedVideoAttachmentRoots: J,
          selfForkTurns: z
        } = s;
        void 0 !== z && WOe(z);
        const H = tDe(p, S, _),
          W = Boolean(C) && !T,
          G = W || !0 === I,
          Y = G && !0 === s.allowResumeSelfFork,
          V = G && !0 === s.enableSubagentInterrupt,
          K = G && !0 === A,
          Z = !0 === M && G,
          Q = Boolean(d),
          te = {
            resumeOnlySubagentConfigs: s.resumeOnlySubagentConfigs,
            allowCustomModelId: a,
            includeModelParameter: l,
            modelParameterDescription: c,
            subagentModels: H,
            subagentModelsInUserInfo: h,
            subagentInheritGuidance: m,
            catalogUpdatesOnUserTurns: g,
            useClientSideSubagent: W,
            includeRunInBackgroundInTaskSchema: G,
            defaultSubagentsRunInBackground: K,
            enableSubagentInterrupt: V,
            environmentParamForSubagent: !0 === s.environmentParamForSubagent,
            requestedEnvironmentBuildParamForSubagent: !0 === s.requestedEnvironmentBuildParamForSubagent,
            cloudSubagentTargeting: !0 === s.cloudSubagentTargeting,
            requireExplicitSubagentTypeForNewSession: !0 === s.requireExplicitSubagentTypeForNewSession,
            allowResumeSelfFork: Y,
            enableMultitaskMode: P,
            taskToolNotificationHintsEnabled: Z,
            enableAgentChatLinks: O
          },
          {
            schemaTowardsModel: re,
            schemaForParsing: ne
          } = gNe(o, te),
          oe = (s.resumeOnlySubagentConfigs ?? []).filter(e => void 0 === lve(o, Qye(e.subagent_type))),
          se = oe.length > 0 && !0 === s.supportsRetiredSubagentReattachment && W ? gNe([o[0], ...o.slice(1), ...oe], {
            ...te,
            resumeOnlySubagentConfigs: void 0
          }).schemaForParsing : ne,
          ie = (e, t) => !0 === s.supportsRetiredSubagentReattachment && oe.length > 0 && W && void 0 !== e.get(GW.TIN) && t.toolCallId.length > 0 && e.get(GW.TIN)?.toolCallId === t.toolCallId,
          ae = s.toolName ?? oZ(r),
          le = e => h || !function (e) {
            return !1 !== e?.promptVisible;
          }(e) && !y,
          ce = new WeakMap(),
          ue = (e, t) => {
            let n = ce.get(e);
            const i = n?.get(t);
            if (void 0 !== i) return i;
            const {
                allTools: a
              } = e,
              c = yNe({
                parentModelInfo: r,
                configs: o,
                defaultResumeMode: GX.DEFAULT,
                includeExploreSubagent: u,
                useClientSideSubagent: W,
                includeRunInBackgroundInTaskSchema: G,
                enableSubagentInterrupt: V,
                taskToolNotificationHintsEnabled: Z,
                allowResumeSelfFork: Y,
                enableAgentChatLinks: O,
                includeModelParameter: l,
                subagentModels: H,
                subagentModelsInUserInfo: h,
                subagentInheritGuidance: m,
                compactSubagentModelCatalog: f,
                catalogsInUserInfo: t,
                catalogUpdatesOnUserTurns: g,
                toolLabel: ae,
                readToolName: a.READ?.name,
                globToolName: a.GLOB?.name,
                subagentExperimentGroup: F,
                descriptionBase: s.descriptionBase
              });
            let d = c.fullDescription;
            if (Z) {
              const e = a.AWAIT?.name;
              d += e ? `\n\nWhen an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${R ? `${e} or poll it` : `${e}, poll, or proactively check on its progress`}. Continue with other work or end your turn instead. Don't mention this to the user.` : `\n\nWhen an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${R ? "poll it" : "poll or proactively check on its progress"}. Continue with other work or end your turn instead. Don't mention this to the user.`;
            }
            "no-subagent-unless-asked" === F && (d = `IMPORTANT: Do NOT use this tool unless the user has explicitly asked you to use subagents, delegate to agents, or use the ${ae} tool. You should perform tasks directly using your own tools instead of delegating to subagents. Only use this tool when the user specifically requests it.\n\n` + d);
            const p = {
              ...c,
              fullDescription: d
            };
            return void 0 === n && (n = new Map(), ce.set(e, n)), n.set(t, p), p;
          },
          de = () => ({
            restoreSubagentState: (e, t) => n.restoreSubagentState(e, t),
            resolveSubagentId: e => n.resolveSubagentId(e),
            getSubagentIdToResume: (e, t) => n.getSubagentIdToResume(e, t),
            getConversationState: async e => wH(await n.computeNewStructure(e), Zt.UNSAFE_ALWAYS_ALLOWED),
            getRootPromptMessages: () => n.rootPromptBuilder.getMessages().map(e => Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED))
          }),
          pe = async (t, r, n) => {
            if (!Q) return r;
            const o = await qG({
              ctx: t,
              toolName: ae,
              toolInput: (s = r, {
                description: s.description,
                prompt: s.prompt,
                model: s.model,
                environment: s.environment,
                cloud_base_branch: s.cloud_base_branch,
                cloud_requested_environment_build_id: s.cloud_requested_environment_build_id,
                machine: s.machine,
                resume: s.resume,
                interrupt: s.interrupt,
                subagent_type: s.subagent_type,
                run_in_background: s.run_in_background,
                file_attachments: s.file_attachments
              }),
              requestContext: {
                toolCallId: n
              },
              options: {
                resourceAccessor: e,
                enableExecuteHookExec: Q,
                configuredSteps: E
              }
            });
            var s;
            return o.updatedInput ? ((e, t) => {
              const r = {
                  ...e,
                  ...t
                },
                n = ne.safeParse(r);
              if (!n.success) {
                const e = n.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
                throw new LY(`Invalid preToolUse updated_input:\n${e.join("\n")}`);
              }
              const o = n.data;
              return eNe(o, Y), tNe(o), rNe(o), o;
            })(r, o.updatedInput) : r;
          },
          he = async (e, t, r) => await pe(e, (e => K && void 0 === e.run_in_background ? {
            ...e,
            run_in_background: !0
          } : e)(t), r),
          me = async (o, s, a, l, c, u) => {
            const d = await async function (e, t) {
                for (let r = t.turns.length - 1; r >= 0; r--) {
                  const n = await t.turns[r].get(e);
                  if (void 0 === n.userMessage) continue;
                  const o = await n.userMessage.get(e);
                  if (!0 === o.isSimulatedMsg) continue;
                  const s = o.selectedContext;
                  if (!s) return;
                  const i = fF(s, Zt.UNSAFE_ALWAYS_ALLOWED).cursorCommands;
                  if (0 === i.length) return;
                  return i;
                }
              }(o, n),
              p = await kDe({
                resolved: l,
                ctx: o,
                rawArgs: s,
                meta: a,
                parentState: c,
                resourceAccessor: e,
                parentModelInfo: r,
                subagentCredentials: L,
                enableExecuteHookExec: Q,
                configuredSteps: E,
                readonlyShellEnabled: i,
                toolName: ae,
                parentCursorCommands: d ?? void 0,
                privacyMode: n.getPrivacyMode(),
                attachedMediaUrlProvider: U,
                geminiVideoAttachedMediaUrlProvider: B,
                inlineVideoMaxBytes: $,
                signedUrlVideoMaxBytes: j,
                selfForkTurns: z
              }),
              h = u?.taskToolConfig ?? (await (async (e, r, n) => {
                ADe.info(e, "Getting Task tool config", {
                  toolCallId: r.toolCallId,
                  subagentType: r.subagentTypeName,
                  overriddenModelId: r.resolvedModelId
                });
                try {
                  return await t(r.resolvedModelId, r.subagentType, n);
                } catch (t) {
                  throw ADe.error(e, "Failed to get Task tool config", t, {
                    toolCallId: r.toolCallId,
                    subagentType: r.subagentTypeName,
                    overriddenModelId: r.resolvedModelId
                  }), t;
                }
              })(o, {
                toolCallId: p.toolCallId,
                subagentTypeName: p.subagentTypeName,
                subagentType: p.subagentType,
                resolvedModelId: p.resolvedModelId
              }, l.resolvedModelParameters));
            return await (async (t, r, n, o) => {
              if (!r.isResume) try {
                await ODe({
                  resourceAccessor: e,
                  toolCallId: r.toolCallId,
                  subagentId: r.subagentId,
                  subagentType: r.subagentTypeName,
                  overriddenModelId: r.resolvedModelId,
                  task: r.taskPrompt,
                  parentCtx: t,
                  enableExecuteHookExec: Q,
                  configuredSteps: E
                });
              } catch (e) {
                if (e instanceof RDe) throw e;
                ADe.error(t, "Error executing subagentStart hook", e, {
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
              }), o && TDe(t, r, o);
            })(o, p, h, u?.creationAnalytics), {
              prepared: p,
              taskToolConfig: h
            };
          },
          fe = async (t, a, l, c) => {
            const u = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const d = CDe(u, (0, ph.VI)(t.withName("taskExecute")), !1),
                p = await he(d.ctx, l, c.toolCallId);
              eNe(p, Y);
              {
                const e = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const t = CDe(e, (0, ph.VI)(d.ctx.withName("taskExecute.ensureSubagentStatesLoaded")), !1);
                  await n.ensureSubagentStatesLoaded(t.ctx);
                } catch (t) {
                  e.error = t, e.hasError = !0;
                } finally {
                  IDe(e);
                }
              }
              const h = de(),
                m = ie(d.ctx, c) && !p.resume && void 0 !== lve(oe, p.subagent_type ?? ""),
                g = m ? d.ctx.with(GW.TIN, {
                  toolCallId: c.toolCallId,
                  reattachOnly: !0
                }) : d.ctx,
                y = await xDe({
                  ctx: g,
                  rawArgs: p,
                  meta: c,
                  subagentConfigs: o,
                  resumeOnlySubagentConfigs: s.resumeOnlySubagentConfigs,
                  reattachOnly: m,
                  parentState: h,
                  parentModelInfo: r,
                  options: {
                    forceModelId: _,
                    subagentModelForcePolicy: S,
                    parentRequestedModelName: s.parentRequestedModelName,
                    parentModelParameters: s.parentModelParameters,
                    parentMaxMode: b,
                    subagentModels: H,
                    isModelBlocked: v,
                    isModelValid: w,
                    requiresMaxMode: k,
                    compareModelCosts: x,
                    enableExploreParentModelInheritance: N,
                    compactSubagentModelCatalog: f
                  }
                }),
                {
                  subagentConfig: T,
                  effectiveReadonly: C,
                  useAskModeForSubagent: I,
                  typeName: A,
                  analyticsSubagentType: P,
                  resolvedModelId: M,
                  resolvedModelParameters: R,
                  subagentIdToResume: O,
                  subagentId: D,
                  isSelfForkRequested: F,
                  effectiveEnvironment: z,
                  effectiveTargetMachine: G
                } = y,
                K = W && void 0 === O ? function (e) {
                  switch (e.type) {
                    case "same_machine":
                      return {
                        environment: q.dU.LOCAL,
                        cloudBaseBranch: void 0
                      };
                    case "new_cloud_vm":
                      return {
                        environment: q.dU.CLOUD,
                        cloudBaseBranch: e.base_branch
                      };
                    case "self_hosted_worker":
                    case "self_hosted_pool":
                      throw new LY("Invalid arguments:\nSelf-hosted machine placement requires server-side first-class subagent execution and is not supported by a fresh client-executed Task.");
                    default:
                      {
                        const t = e;
                        throw new LY(`Invalid arguments:\nUnsupported machine placement for a fresh client-executed Task: ${JSON.stringify(t)}.`);
                      }
                  }
                }(G) : void 0,
                Z = new X.dWK({
                  description: p.description,
                  prompt: p.prompt,
                  subagentType: T.subagent_type,
                  model: M,
                  resume: p.resume,
                  agentId: D,
                  attachments: p.file_attachments,
                  environment: z,
                  machine: ZDe(G)
                }),
                te = new X.U4S({
                  args: Z,
                  result: void 0
                });
              await a.emitPartialToolCall(g, c.toolCallId, BDe(new X.U4S({
                args: Z,
                result: void 0
              })));
              const re = await a.executeToolCall(g, BDe(te), c.toolCallId, async t => {
                const o = Date.now(),
                  s = lf(t);
                if (W) {
                  ADe.info(t, "Using client-side subagent execution", {
                    toolCallId: c.toolCallId,
                    subagentType: A,
                    modelId: M
                  }), EDe(t, {
                    analyticsSubagentType: P,
                    subagentTypeName: A,
                    resolvedModelId: M,
                    effectiveReadonly: C,
                    isResume: void 0 !== O,
                    rawArgs: new X.TK5({
                      description: p.description,
                      prompt: p.prompt,
                      model: p.model,
                      subagentType: p.subagent_type,
                      resume: p.resume,
                      runInBackground: p.run_in_background,
                      attachments: p.file_attachments ?? [],
                      environment: z,
                      cloudBaseBranch: p.cloud_base_branch,
                      cloudRequestedEnvironmentBuildId: p.cloud_requested_environment_build_id,
                      interrupt: p.interrupt
                    }),
                    toolCallId: c.toolCallId,
                    plugin: T.plugin,
                    marketplace: T.marketplace,
                    pluginId: T.pluginId,
                    marketplaceId: T.marketplaceId,
                    subagentSource: T.subagentSource,
                    parentModelName: r.modelName
                  }, {
                    isParallel: !1,
                    parallelBatchSize: void 0
                  });
                  const i = ({
                    agentId: e,
                    transcriptPath: r
                  }) => {
                    void 0 === e || 0 === e.length || m && void 0 !== n.restoreSubagentState(t, e) || n.persistSubagentState(t, e, T.subagent_type, m ? new X.aK_() : z === q.dU.CLOUD ? function (e) {
                      return new X.aK_({
                        environment: q.dU.CLOUD,
                        cloudSubagent: new X.AMN({
                          bcId: e.bcId,
                          transcriptPath: e.transcriptPath
                        }),
                        modelId: e.modelId,
                        machine: ZDe(e.machine)
                      });
                    }({
                      bcId: e,
                      modelId: M,
                      transcriptPath: r,
                      machine: G
                    }) : new X.aK_({
                      modelId: M
                    }));
                  };
                  try {
                    const a = e.get(GW.ZnQ),
                      l = function (e) {
                        const t = e.continuationPolicy;
                        if (!t) return;
                        const r = t.continuationMessage,
                          n = "function" == typeof r ? r({
                            isEscapeHatch: !1,
                            idleCount: 0,
                            escapeToken: ""
                          }) : r,
                          o = "___ESCAPE_TOKEN_PLACEHOLDER___";
                        let s;
                        s = "function" == typeof r ? r({
                          isEscapeHatch: !0,
                          idleCount: 99999,
                          escapeToken: o
                        }).replace(String(99999), "{idle_count}").replace(o, "{escape_token}") : "You've made {idle_count} responses without tool calls. If you're done, respond with exactly: {escape_token}\nIf not, continue working.";
                        const i = "coordinator-agent" === Qye(e.subagent_type);
                        return new EOe.N9({
                          idleThreshold: t.idleThreshold,
                          maxLoops: t.maxLoops ?? 0,
                          nudgeMessage: n,
                          escapeMessageTemplate: s,
                          collectBackgroundChildren: i,
                          childrenCompletedMessageTemplate: i ? "The following background agents have completed:\n\n{summaries}\n\nReview their results. If more work is needed, spawn additional workers. Otherwise, wrap up." : ""
                        });
                      }(T),
                      u = I,
                      d = Qh(t),
                      h = em(t),
                      m = p.run_in_background ?? T.isBackground;
                    let f;
                    const g = n.getPrivacyMode();
                    if (p.file_attachments && p.file_attachments.length > 0) {
                      const r = await async function (e, t) {
                        const r = new Set();
                        for (const n of t.turns) {
                          const t = await n.get(e);
                          if (void 0 === t.userMessage) continue;
                          const o = await t.userMessage.get(e);
                          if (!0 === o.isSimulatedMsg) continue;
                          const s = o.selectedContext;
                          if (!s) continue;
                          const i = fF(s, Zt.UNSAFE_ALWAYS_ALLOWED);
                          for (const e of i.selectedVideos) {
                            const t = e.path.trim();
                            t.length > 0 && r.add(t);
                          }
                        }
                        return [...r];
                      }(t, n);
                      f = await async function (e, t, r, n, o) {
                        if (0 === t.length) return;
                        const s = [],
                          i = [];
                        for (const e of t) void 0 === gDe(e) ? i.push(e) : s.push(e);
                        const a = (i.length > 0 ? await _De(e, i, r, n, o) : void 0) ?? new ee.xv();
                        if (0 === s.length) return a;
                        const l = await wDe({
                            ctx: e,
                            resourceAccessor: r
                          }),
                          c = o?.resolvedModelId?.trim();
                        if (void 0 !== c && c.length > 0 && !TK(c)) throw new Error("Video attachments are only supported for Gemini models");
                        const u = [...(a.selectedVideos ?? [])];
                        for (const e of s) {
                          const t = vDe({
                            attachmentPath: e,
                            requestContext: l,
                            userAttachedVideoPaths: o?.userAttachedVideoPaths,
                            trustedVideoAttachmentRoots: o?.trustedVideoAttachmentRoots
                          });
                          if (void 0 === t) throw yDe(e);
                          const r = gDe(t);
                          if (void 0 === r) throw new Error(`Could not detect mime type for attachment: ${t}`);
                          u.push(new ee.zE({
                            uuid: _Y(`video-${n}-${t}`),
                            path: t,
                            mimeType: r,
                            filename: xn.basename(t),
                            fps: 4
                          }));
                        }
                        return new ee.xv({
                          ...a,
                          selectedVideos: u
                        });
                      }(t, p.file_attachments, e, c.toolCallId, {
                        resolvedModelId: M,
                        privacyMode: g,
                        attachedMediaUrlProvider: eve(T.subagent_type) ? B ?? U : U,
                        conversationId: h,
                        inlineVideoMaxBytes: $,
                        signedUrlVideoMaxBytes: j,
                        userAttachedVideoPaths: r,
                        trustedVideoAttachmentRoots: J
                      });
                    }
                    const v = c.contextInjectionSignal;
                    let w, b;
                    if (void 0 !== v && !0 !== m) {
                      const r = 500;
                      let n,
                        o,
                        s = !1,
                        i = !1,
                        a = !1;
                      const l = () => {
                        s || i || a || (i = !0, (async () => {
                          try {
                            const r = e.get(GW.I2x);
                            (await r.execute(t, new EOe.S3({
                              toolCallId: c.toolCallId
                            }))).status === EOe.jh.ACCEPTED && (a = !0);
                          } catch (e) {
                            ADe.debug(t, "Steer-driven subagent background handoff failed", {
                              toolCallId: c.toolCallId,
                              error: e
                            });
                          } finally {
                            i = !1, s || a || void 0 !== n || !v.hasPendingUserInjections() || (n = setTimeout(() => {
                              n = void 0, l();
                            }, r));
                          }
                        })());
                      };
                      w = () => {
                        s = !0, void 0 !== n && (clearTimeout(n), n = void 0), o?.(), o = void 0;
                      }, o = v.onUserInjectionAdmitted(() => {
                        l();
                      }), v.hasPendingUserInjections() && l();
                    }
                    try {
                      b = await a.execute(t, new GW.Pwd({
                        toolCallId: c.toolCallId,
                        subagentType: A,
                        modelId: M,
                        modelParameters: R?.map(e => ({
                          id: e.id,
                          value: e.value
                        })),
                        credentials: L,
                        prompt: p.prompt,
                        readonly: u,
                        resumeAgentId: F ? void 0 : O,
                        forkAgentId: F ? h : void 0,
                        interrupt: !(!V || !0 !== p.interrupt) || void 0,
                        runInBackground: m,
                        continuationConfig: l,
                        rootParentConversationId: d,
                        parentConversationId: h,
                        selectedContext: f,
                        environment: K?.environment ?? z,
                        cloudBaseBranch: void 0 === O ? K?.cloudBaseBranch : p.cloud_base_branch
                      }));
                    } finally {
                      w?.();
                    }
                    if ("error" === b.result.case) {
                      const e = b.result.value,
                        r = Date.now() - o,
                        n = (T.resumeModeOverride ?? GX.DEFAULT) === GX.DEFAULT;
                      void 0 === O && n && i({
                        agentId: e.agentId
                      }), ADe.warn(t, "Client-side subagent failed or was aborted", {
                        toolCallId: c.toolCallId,
                        subagentType: A,
                        agentId: e.agentId,
                        error: e.error,
                        durationMs: r
                      });
                      const s = YDe(e.error ?? "Unknown subagent error", V, !0 === p.interrupt);
                      throw new Error(n && e.agentId && e.agentId !== O ? `${s}\n\nAgent ID: ${e.agentId} (can be used with the \`resume\` parameter to send a follow-up)` : s);
                    }
                    if ("success" !== b.result.case) throw new Error("Unknown subagent result");
                    const _ = b.result.value;
                    if (_.backgroundReason === q.qL.QUEUED_FOLLOW_UP) return new X.$$B({
                      result: {
                        case: "error",
                        value: new X.IkE({
                          error: YDe(GW.y7k, V, !0 === p.interrupt)
                        })
                      }
                    });
                    const S = z === q.dU.CLOUD ? _.agentId : _.agentId ?? D;
                    i({
                      agentId: S,
                      transcriptPath: _.transcriptPath
                    });
                    const x = _.backgroundReason !== q.qL.UNSPECIFIED,
                      k = 1,
                      E = Date.now() - o;
                    ADe.info(t, "Client-side subagent completed successfully", {
                      toolCallId: c.toolCallId,
                      subagentType: A,
                      agentId: S,
                      durationMs: E,
                      totalLoops: k
                    }), s.trackSubagentCompleted(t, {
                      subagentType: P,
                      subagentModel: M,
                      parentModel: r.modelName,
                      status: "success",
                      durationMs: E,
                      toolCallCount: _.toolCallCount,
                      messageCount: 0,
                      isReadonly: C,
                      isParallel: !1,
                      toolCallId: c.toolCallId,
                      plugin: T.plugin,
                      marketplace: T.marketplace,
                      pluginId: T.pluginId,
                      marketplaceId: T.marketplaceId
                    });
                    const N = [];
                    return !x && _.finalMessage && N.push(new X.kJk({
                      message: {
                        case: "assistantMessage",
                        value: new X.Gd6({
                          text: _.finalMessage
                        })
                      }
                    })), new X.$$B({
                      result: {
                        case: "success",
                        value: new X.Xg3({
                          conversationSteps: N,
                          durationMs: BigInt(E),
                          agentId: S,
                          isBackground: x,
                          backgroundReason: _.backgroundReason,
                          transcriptPath: _.transcriptPath,
                          resultSuffix: pDe(void 0, y.shimNotices)
                        })
                      }
                    });
                  } catch (e) {
                    if (e instanceof Ke) throw e;
                    const n = Date.now() - o,
                      i = function (e) {
                        return e instanceof Zhe.W2 || e instanceof Error && e.message.includes("WritableIterable is closed");
                      }(e),
                      a = i ? "The subagent's connection closed before it finished (the run was torn down mid-flight). This is usually transient — please try again." : e instanceof Error ? e.message : String(e);
                    return i ? ADe.info(t, "Client-side subagent execution interrupted by stream teardown", {
                      toolCallId: c.toolCallId,
                      subagentType: A,
                      durationMs: n
                    }) : ADe.error(t, "Client-side subagent execution threw error", e, {
                      toolCallId: c.toolCallId,
                      subagentType: A,
                      durationMs: n
                    }), s.trackSubagentCompleted(t, {
                      subagentType: P,
                      subagentModel: M,
                      parentModel: r.modelName,
                      status: "error",
                      durationMs: n,
                      toolCallCount: 0,
                      messageCount: 0,
                      isReadonly: C,
                      isParallel: !1,
                      toolCallId: c.toolCallId,
                      plugin: T.plugin,
                      marketplace: T.marketplace,
                      pluginId: T.pluginId,
                      marketplaceId: T.marketplaceId
                    }), new X.$$B({
                      result: {
                        case: "error",
                        value: new X.IkE({
                          error: a
                        })
                      }
                    });
                  }
                }
                const l = M;
                let u;
                const d = n.getBlobStore(),
                  f = $W(new GDe(a, c.toolCallId), n.getPrivacyMode()),
                  g = new jW(),
                  {
                    prepared: v,
                    taskToolConfig: w
                  } = await me(t, p, c, y, h),
                  b = v.selectedContext,
                  _ = v.initialAction,
                  S = v.conversationState,
                  x = function (e) {
                    const t = e.rawArgs;
                    return t ? {
                      description: t.description,
                      prompt: t.prompt,
                      model: t.model,
                      resume: t.resume,
                      interrupt: t.interrupt,
                      environment: hDe(t.environment),
                      cloud_base_branch: t.cloudBaseBranch,
                      cloud_requested_environment_build_id: t.cloudRequestedEnvironmentBuildId,
                      machine: XDe(t.machine),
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
                    agentConfig: k,
                    promptSession: N,
                    summarizationHandler: H
                  } = w;
                let Y = e;
                C && (Y = (0, GW.mA)(e, !i));
                const Z = v.subagentRequestId,
                  te = UDe({
                    baseAgentConfig: k,
                    subagentConfig: T,
                    overriddenModelId: l,
                    subagentInstanceId: Z,
                    subagentId: D
                  }),
                  re = v.initialTurnsCount;
                ADe.info(t, "Creating subagent and starting execution", {
                  toolCallId: c.toolCallId,
                  subagentType: A,
                  modelId: te.modelId,
                  initialTurnsCount: re,
                  subagentId: D
                });
                const ne = t.withDetached(),
                  [oe, se] = ne.withCancel(),
                  ie = e.get(iDe),
                  le = v.parentRequestId,
                  ce = (v.rootParentRequestId, ((e, t, r) => {
                    const n = Kh(e),
                      o = Xh(e) ?? n;
                    return e.with($h, t).with(Uh, () => Lh(t)).with(qh, n).with(jh, o).with(zh, void 0).with(Jh, r).with(km, void 0);
                  })(oe, Z, c.toolCallId)),
                  ue = T.isGithubBugbotSubagent ? "github_bugbot" : l;
                let de = ce.with(Hh, ue);
                le && (de = de.with(qh, le)), ie.register(D, {
                  cancel: se
                }, c.toolCallId);
                const pe = T.executionTimeoutMs,
                  he = void 0 !== pe && Number.isFinite(pe) && pe > 0 ? setTimeout(() => {
                    ie.cancel(D, {
                      intentional: !0,
                      reason: `Subagent exceeded execution timeout of ${pe}ms`
                    });
                  }, pe) : void 0,
                  fe = ie.size > 1,
                  ge = fe ? ie.size : void 0;
                TDe(t, v, {
                  isParallel: fe,
                  parallelBatchSize: ge
                });
                const ye = new hQe(te, N, f, Y, d, H, g),
                  ve = {
                    loopCount: 0,
                    runStreamCompleted: !1,
                    subagentStopCalled: !1
                  };
                let we = _,
                  be = S;
                const _e = {
                    subagentId: D,
                    subagentRequestId: Z,
                    toolCallId: c.toolCallId,
                    typeName: A,
                    analyticsSubagentType: P,
                    overriddenModelId: l,
                    effectiveReadonly: C,
                    useAskModeForSubagent: I,
                    initialTurnsCount: re,
                    executionStartTime: o,
                    isParallel: fe,
                    parentModelName: r.modelName,
                    resultSuffix: v.resultSuffix,
                    selectedContext: b,
                    plugin: T.plugin,
                    marketplace: T.marketplace,
                    pluginId: T.pluginId,
                    marketplaceId: T.marketplaceId,
                    rawArgsPrompt: p.prompt,
                    rawArgsDescription: p.description
                  },
                  Se = {
                    resourceAccessor: e,
                    toolCallId: c.toolCallId,
                    subagentId: D,
                    subagentType: A,
                    overriddenModelId: l,
                    parentCtx: t,
                    enableExecuteHookExec: Q,
                    configuredSteps: E
                  },
                  xe = {
                    ctx: t,
                    blobStore: d,
                    resourceAccessor: e,
                    registry: ie,
                    hookContext: Se,
                    enableTaskToolHooksExec: Q,
                    configuredSteps: E,
                    toolName: ae,
                    postToolUseHookInput: x
                  };
                try {
                  for (;;) {
                    ve.runStreamCompleted = !1, ve.subagentStopCalled = !1;
                    const e = 0 === ve.loopCount ? re : be.turns.length;
                    try {
                      u = await ye.runStream(de, vH(be, n.getPrivacyMode()), Jj(we, n.getPrivacyMode()), [], async (e, t) => {}), ve.runStreamCompleted = !0, be = u;
                    } catch (e) {
                      await cDe(e, be, ve, _e, xe, oe.canceled, ie.lastAbortOptions);
                    }
                    const t = await lDe(be, e, ve, _e, xe, (e, t, r, o) => {
                      n.persistSubagentState(e, t, T.subagent_type, o);
                    }, T.subagent_type);
                    if (!t.shouldContinue) return t.finalResult;
                    we = t.nextAction;
                  }
                } catch (e) {
                  return await uDe(e, u, ve, _e, xe, oe.canceled, ie.lastAbortOptions);
                } finally {
                  void 0 !== he && clearTimeout(he);
                }
              }, e => BDe(new X.U4S({
                args: te.args,
                result: e
              })));
              return re;
            } catch (e) {
              u.error = e, u.hasError = !0;
            } finally {
              IDe(u);
            }
          };
        return OY("TASK", {
          name: ae,
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Spawn local and cloud subagents natively."
          },
          descriptionGenerator: (e, t) => ue(e, le(t)).fullDescription,
          descriptionTokenPartsGenerator: (e, t) => {
            const r = le(t),
              n = ue(e, r);
            return {
              subagentDescriptionText: r ? void 0 : n.subagentTypeDescriptionsText,
              availableSubagentModelsDescriptionText: l && r ? n.modelsDescription : void 0,
              availableSubagentTypesDescriptionText: r ? n.subagentTypeDescriptionsText : void 0
            };
          },
          parameters: re,
          prepareSubagent: async (e, t, i) => {
            const a = new Jm();
            let l;
            try {
              l = a.run(() => (e => {
                let t;
                try {
                  t = "string" == typeof e ? JSON.parse(e) : e;
                } catch (e) {
                  const t = e instanceof Error ? e.message : "Failed to parse arguments";
                  throw new LY(`Invalid arguments:\nargument: ${t}`);
                }
                const r = ne.safeParse(t);
                if (!r.success) {
                  const e = r.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
                  throw new LY(`Invalid arguments:\n${e.join("\n")}`);
                }
                const n = r.data;
                return eNe(n, Y), tNe(n), rNe(n), n;
              })(t));
            } finally {
              a.flush(e);
            }
            return await (async (e, t, i, a) => {
              const l = await he(e, t, i.toolCallId);
              await n.ensureSubagentStatesLoaded(e);
              const c = de(),
                u = await xDe({
                  ctx: e,
                  rawArgs: l,
                  meta: i,
                  subagentConfigs: o,
                  resumeOnlySubagentConfigs: s.resumeOnlySubagentConfigs,
                  parentState: c,
                  parentModelInfo: r,
                  options: {
                    forceModelId: _,
                    subagentModelForcePolicy: S,
                    parentRequestedModelName: s.parentRequestedModelName,
                    parentModelParameters: s.parentModelParameters,
                    parentMaxMode: b,
                    subagentModels: H,
                    isModelBlocked: v,
                    isModelValid: w,
                    requiresMaxMode: k,
                    compareModelCosts: x,
                    enableExploreParentModelInheritance: N,
                    compactSubagentModelCatalog: f
                  }
                }),
                {
                  prepared: d
                } = await me(e, l, i, u, c, a);
              return d;
            })(e, l, i);
          },
          execute: (e, t, r, n) => zY(ie(e, n) ? se : ne, fe, BDe(new X.U4S()))(e, t, r, n),
          render: async (e, t, r) => {
            const n = LDe(t, {
              enableJobCompletionNotifications: Z,
              enableAgentChatLinks: O,
              cloudCoordinatorTaskVariant: D
            });
            if ("success" === t.result.case && t.result.value.backgroundReason === q.qL.UNSPECIFIED) {
              const e = ROe(n, t.result.value.conversationSteps);
              if (void 0 !== e) return e;
            }
            return $c(n, "error" === t.result.case);
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return BDe(new X.U4S({
              result: new X.$$B({
                result: {
                  case: "error",
                  value: new X.IkE({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };