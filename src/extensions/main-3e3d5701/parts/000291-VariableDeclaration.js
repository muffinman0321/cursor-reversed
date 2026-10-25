const phe = (e, t, r, n, s, o) => {
        const {
          readonlyShellEnabled: i,
          allowCustomModelId: a,
          includeModelParameter: c = !0,
          modelParameterDescription: l,
          includeExploreSubagent: u,
          enableExecuteHookExec: d,
          subagentModels: p,
          subagentModelsInUserInfo: m = !1,
          subagentInheritGuidance: h = m,
          compactSubagentModelCatalog: f = !1,
          catalogUpdatesOnUserTurns: g = !1,
          catalogsInDynamicDescription: y = !1,
          isModelBlocked: w,
          isModelValid: v,
          parentMaxMode: _,
          forceModelId: b,
          subagentModelForcePolicy: S,
          compareModelCosts: k,
          requiresMaxMode: x,
          requireServerSideSubagent: E,
          configuredSteps: I,
          useClientSideSubagent: T,
          enableCloudAsyncSubagents: C,
          defaultSubagentsRunInBackground: P,
          enableMultitaskMode: A,
          enableJobCompletionNotifications: R,
          forbidPollingOnlyInBackgroundHint: M = !1,
          enableAgentChatLinks: J = !0,
          cloudCoordinatorTaskVariant: O,
          enableExploreParentModelInheritance: B,
          subagentExperimentGroup: D,
          subagentCredentials: q,
          attachedMediaUrlProvider: N,
          geminiVideoAttachedMediaUrlProvider: F,
          inlineVideoMaxBytes: U,
          signedUrlVideoMaxBytes: $,
          trustedVideoAttachmentRoots: j,
          selfForkTurns: G
        } = o;
        void 0 !== G && Upe(G);
        const z = Vpe(p, S, b),
          W = Boolean(T) && !E,
          H = W || !0 === C,
          K = H && !0 === o.allowResumeSelfFork,
          V = H && !0 === o.enableSubagentInterrupt,
          Y = H && !0 === P,
          X = !0 === R && H,
          Z = Boolean(d),
          ee = {
            resumeOnlySubagentConfigs: o.resumeOnlySubagentConfigs,
            allowCustomModelId: a,
            includeModelParameter: c,
            modelParameterDescription: l,
            subagentModels: z,
            subagentModelsInUserInfo: m,
            subagentInheritGuidance: h,
            catalogUpdatesOnUserTurns: g,
            useClientSideSubagent: W,
            includeRunInBackgroundInTaskSchema: H,
            defaultSubagentsRunInBackground: Y,
            enableSubagentInterrupt: V,
            environmentParamForSubagent: !0 === o.environmentParamForSubagent,
            requestedEnvironmentBuildParamForSubagent: !0 === o.requestedEnvironmentBuildParamForSubagent,
            cloudSubagentTargeting: !0 === o.cloudSubagentTargeting,
            requireExplicitSubagentTypeForNewSession: !0 === o.requireExplicitSubagentTypeForNewSession,
            allowResumeSelfFork: K,
            enableMultitaskMode: A,
            taskToolNotificationHintsEnabled: X,
            enableAgentChatLinks: J
          },
          {
            schemaTowardsModel: te,
            schemaForParsing: re
          } = uhe(s, ee),
          ne = (o.resumeOnlySubagentConfigs ?? []).filter(e => void 0 === G6(s, B6(e.subagent_type))),
          se = ne.length > 0 && !0 === o.supportsRetiredSubagentReattachment && W ? uhe([s[0], ...s.slice(1), ...ne], {
            ...ee,
            resumeOnlySubagentConfigs: void 0
          }).schemaForParsing : re,
          oe = (e, t) => !0 === o.supportsRetiredSubagentReattachment && ne.length > 0 && W && void 0 !== e.get(DG.TIN) && t.toolCallId.length > 0 && e.get(DG.TIN)?.toolCallId === t.toolCallId,
          ie = o.toolName ?? bK(r),
          ae = e => m || !function (e) {
            return !1 !== e?.promptVisible;
          }(e) && !y,
          ce = new WeakMap(),
          le = (e, t) => {
            let n = ce.get(e);
            const i = n?.get(t);
            if (void 0 !== i) return i;
            const {
                allTools: a
              } = e,
              l = dhe({
                parentModelInfo: r,
                configs: s,
                defaultResumeMode: OV.DEFAULT,
                includeExploreSubagent: u,
                useClientSideSubagent: W,
                includeRunInBackgroundInTaskSchema: H,
                enableSubagentInterrupt: V,
                taskToolNotificationHintsEnabled: X,
                allowResumeSelfFork: K,
                enableAgentChatLinks: J,
                includeModelParameter: c,
                subagentModels: z,
                subagentModelsInUserInfo: m,
                subagentInheritGuidance: h,
                compactSubagentModelCatalog: f,
                catalogsInUserInfo: t,
                catalogUpdatesOnUserTurns: g,
                toolLabel: ie,
                readToolName: a.READ?.name,
                globToolName: a.GLOB?.name,
                subagentExperimentGroup: D,
                descriptionBase: o.descriptionBase
              });
            let d = l.fullDescription;
            if (X) {
              const e = a.AWAIT?.name;
              d += e ? `\n\nWhen an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${M ? `${e} or poll it` : `${e}, poll, or proactively check on its progress`}. Continue with other work or end your turn instead. Don't mention this to the user.` : `\n\nWhen an agent runs in the background, you will be automatically notified when it completes after you end your own turn - do NOT ${M ? "poll it" : "poll or proactively check on its progress"}. Continue with other work or end your turn instead. Don't mention this to the user.`;
            }
            "no-subagent-unless-asked" === D && (d = `IMPORTANT: Do NOT use this tool unless the user has explicitly asked you to use subagents, delegate to agents, or use the ${ie} tool. You should perform tasks directly using your own tools instead of delegating to subagents. Only use this tool when the user specifically requests it.\n\n` + d);
            const p = {
              ...l,
              fullDescription: d
            };
            return void 0 === n && (n = new Map(), ce.set(e, n)), n.set(t, p), p;
          },
          ue = () => ({
            restoreSubagentState: (e, t) => n.restoreSubagentState(e, t),
            resolveSubagentId: e => n.resolveSubagentId(e),
            getSubagentIdToResume: (e, t) => n.getSubagentIdToResume(e, t),
            getConversationState: async e => Q$(await n.computeNewStructure(e), Xe.UNSAFE_ALWAYS_ALLOWED),
            getRootPromptMessages: () => n.rootPromptBuilder.getMessages().map(e => Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED))
          }),
          de = async (t, r, n) => {
            if (!Z) return r;
            const s = await nz({
              ctx: t,
              toolName: ie,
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
                enableExecuteHookExec: Z,
                configuredSteps: I
              }
            });
            var o;
            return s.updatedInput ? ((e, t) => {
              const r = {
                  ...e,
                  ...t
                },
                n = re.safeParse(r);
              if (!n.success) {
                const e = n.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
                throw new Zz(`Invalid preToolUse updated_input:\n${e.join("\n")}`);
              }
              const s = n.data;
              return Kme(s, K), Vme(s), Yme(s), s;
            })(r, s.updatedInput) : r;
          },
          pe = async (e, t, r) => await de(e, (e => Y && void 0 === e.run_in_background ? {
            ...e,
            run_in_background: !0
          } : e)(t), r),
          me = async (s, o, a, c, l, u) => {
            const d = await async function (e, t) {
                for (let r = t.turns.length - 1; r >= 0; r--) {
                  const n = await t.turns[r].get(e);
                  if (void 0 === n.userMessage) continue;
                  const s = await n.userMessage.get(e);
                  if (!0 === s.isSimulatedMsg) continue;
                  const o = s.selectedContext;
                  if (!o) return;
                  const i = GJ(o, Xe.UNSAFE_ALWAYS_ALLOWED).cursorCommands;
                  if (0 === i.length) return;
                  return i;
                }
              }(s, n),
              p = await wme({
                resolved: c,
                ctx: s,
                rawArgs: o,
                meta: a,
                parentState: l,
                resourceAccessor: e,
                parentModelInfo: r,
                subagentCredentials: q,
                enableExecuteHookExec: Z,
                configuredSteps: I,
                readonlyShellEnabled: i,
                toolName: ie,
                parentCursorCommands: d ?? void 0,
                privacyMode: n.getPrivacyMode(),
                attachedMediaUrlProvider: N,
                geminiVideoAttachedMediaUrlProvider: F,
                inlineVideoMaxBytes: U,
                signedUrlVideoMaxBytes: $,
                selfForkTurns: G
              }),
              m = u?.taskToolConfig ?? (await (async (e, r, n) => {
                kme.info(e, "Getting Task tool config", {
                  toolCallId: r.toolCallId,
                  subagentType: r.subagentTypeName,
                  overriddenModelId: r.resolvedModelId
                });
                try {
                  return await t(r.resolvedModelId, r.subagentType, n);
                } catch (t) {
                  throw kme.error(e, "Failed to get Task tool config", t, {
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
                await Tme({
                  resourceAccessor: e,
                  toolCallId: r.toolCallId,
                  subagentId: r.subagentId,
                  subagentType: r.subagentTypeName,
                  overriddenModelId: r.resolvedModelId,
                  task: r.taskPrompt,
                  parentCtx: t,
                  enableExecuteHookExec: Z,
                  configuredSteps: I
                });
              } catch (e) {
                if (e instanceof Ime) throw e;
                kme.error(t, "Error executing subagentStart hook", e, {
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
              }), s && vme(t, r, s);
            })(s, p, m, u?.creationAnalytics), {
              prepared: p,
              taskToolConfig: m
            };
          },
          he = async (t, a, c, l) => {
            const u = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const d = bme(u, (0, Ju.VI)(t.withName("taskExecute")), !1),
                p = await pe(d.ctx, c, l.toolCallId);
              Kme(p, K);
              {
                const e = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const t = bme(e, (0, Ju.VI)(d.ctx.withName("taskExecute.ensureSubagentStatesLoaded")), !1);
                  await n.ensureSubagentStatesLoaded(t.ctx);
                } catch (t) {
                  e.error = t, e.hasError = !0;
                } finally {
                  Sme(e);
                }
              }
              const m = ue(),
                h = oe(d.ctx, l) && !p.resume && void 0 !== G6(ne, p.subagent_type ?? ""),
                g = h ? d.ctx.with(DG.TIN, {
                  toolCallId: l.toolCallId,
                  reattachOnly: !0
                }) : d.ctx,
                y = await yme({
                  ctx: g,
                  rawArgs: p,
                  meta: l,
                  subagentConfigs: s,
                  resumeOnlySubagentConfigs: o.resumeOnlySubagentConfigs,
                  reattachOnly: h,
                  parentState: m,
                  parentModelInfo: r,
                  options: {
                    forceModelId: b,
                    subagentModelForcePolicy: S,
                    parentRequestedModelName: o.parentRequestedModelName,
                    parentModelParameters: o.parentModelParameters,
                    parentMaxMode: _,
                    subagentModels: z,
                    isModelBlocked: w,
                    isModelValid: v,
                    requiresMaxMode: x,
                    compareModelCosts: k,
                    enableExploreParentModelInheritance: B,
                    compactSubagentModelCatalog: f
                  }
                }),
                {
                  subagentConfig: E,
                  effectiveReadonly: T,
                  useAskModeForSubagent: C,
                  typeName: P,
                  analyticsSubagentType: A,
                  resolvedModelId: R,
                  resolvedModelParameters: M,
                  subagentIdToResume: J,
                  subagentId: O,
                  isSelfForkRequested: D,
                  effectiveEnvironment: G,
                  effectiveTargetMachine: H
                } = y,
                Y = W && void 0 === J ? function (e) {
                  switch (e.type) {
                    case "same_machine":
                      return {
                        environment: CR.dU.LOCAL,
                        cloudBaseBranch: void 0
                      };
                    case "new_cloud_vm":
                      return {
                        environment: CR.dU.CLOUD,
                        cloudBaseBranch: e.base_branch
                      };
                    case "self_hosted_worker":
                    case "self_hosted_pool":
                      throw new Zz("Invalid arguments:\nSelf-hosted machine placement requires server-side first-class subagent execution and is not supported by a fresh client-executed Task.");
                    default:
                      {
                        const t = e;
                        throw new Zz(`Invalid arguments:\nUnsupported machine placement for a fresh client-executed Task: ${JSON.stringify(t)}.`);
                      }
                  }
                }(H) : void 0,
                X = new L.dWK({
                  description: p.description,
                  prompt: p.prompt,
                  subagentType: E.subagent_type,
                  model: R,
                  resume: p.resume,
                  agentId: O,
                  attachments: p.file_attachments,
                  environment: G,
                  machine: zme(H)
                }),
                ee = new L.U4S({
                  args: X,
                  result: void 0
                });
              await a.emitPartialToolCall(g, l.toolCallId, Jme(new L.U4S({
                args: X,
                result: void 0
              })));
              const te = await a.executeToolCall(g, Jme(ee), l.toolCallId, async t => {
                const s = Date.now(),
                  o = Ep(t);
                if (W) {
                  kme.info(t, "Using client-side subagent execution", {
                    toolCallId: l.toolCallId,
                    subagentType: P,
                    modelId: R
                  }), _me(t, {
                    analyticsSubagentType: A,
                    subagentTypeName: P,
                    resolvedModelId: R,
                    effectiveReadonly: T,
                    isResume: void 0 !== J,
                    rawArgs: new L.TK5({
                      description: p.description,
                      prompt: p.prompt,
                      model: p.model,
                      subagentType: p.subagent_type,
                      resume: p.resume,
                      runInBackground: p.run_in_background,
                      attachments: p.file_attachments ?? [],
                      environment: G,
                      cloudBaseBranch: p.cloud_base_branch,
                      cloudRequestedEnvironmentBuildId: p.cloud_requested_environment_build_id,
                      interrupt: p.interrupt
                    }),
                    toolCallId: l.toolCallId,
                    plugin: E.plugin,
                    marketplace: E.marketplace,
                    pluginId: E.pluginId,
                    marketplaceId: E.marketplaceId,
                    subagentSource: E.subagentSource,
                    parentModelName: r.modelName
                  }, {
                    isParallel: !1,
                    parallelBatchSize: void 0
                  });
                  const i = ({
                    agentId: e,
                    transcriptPath: r
                  }) => {
                    void 0 === e || 0 === e.length || h && void 0 !== n.restoreSubagentState(t, e) || n.persistSubagentState(t, e, E.subagent_type, h ? new L.aK_() : G === CR.dU.CLOUD ? function (e) {
                      return new L.aK_({
                        environment: CR.dU.CLOUD,
                        cloudSubagent: new L.AMN({
                          bcId: e.bcId,
                          transcriptPath: e.transcriptPath
                        }),
                        modelId: e.modelId,
                        machine: zme(e.machine)
                      });
                    }({
                      bcId: e,
                      modelId: R,
                      transcriptPath: r,
                      machine: H
                    }) : new L.aK_({
                      modelId: R
                    }));
                  };
                  try {
                    const a = e.get(DG.ZnQ),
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
                        const i = "coordinator-agent" === B6(e.subagent_type);
                        return new vpe.N9({
                          idleThreshold: t.idleThreshold,
                          maxLoops: t.maxLoops ?? 0,
                          nudgeMessage: n,
                          escapeMessageTemplate: o,
                          collectBackgroundChildren: i,
                          childrenCompletedMessageTemplate: i ? "The following background agents have completed:\n\n{summaries}\n\nReview their results. If more work is needed, spawn additional workers. Otherwise, wrap up." : ""
                        });
                      }(E),
                      u = C,
                      d = _d(t),
                      m = bd(t),
                      h = p.run_in_background ?? E.isBackground;
                    let f;
                    const g = n.getPrivacyMode();
                    if (p.file_attachments && p.file_attachments.length > 0) {
                      const r = await async function (e, t) {
                        const r = new Set();
                        for (const n of t.turns) {
                          const t = await n.get(e);
                          if (void 0 === t.userMessage) continue;
                          const s = await t.userMessage.get(e);
                          if (!0 === s.isSimulatedMsg) continue;
                          const o = s.selectedContext;
                          if (!o) continue;
                          const i = GJ(o, Xe.UNSAFE_ALWAYS_ALLOWED);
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
                        for (const e of t) void 0 === ume(e) ? i.push(e) : o.push(e);
                        const a = (i.length > 0 ? await fme(e, i, r, n, s) : void 0) ?? new WM.xv();
                        if (0 === o.length) return a;
                        const c = await mme({
                            ctx: e,
                            resourceAccessor: r
                          }),
                          l = s?.resolvedModelId?.trim();
                        if (void 0 !== l && l.length > 0 && !$H(l)) throw new Error("Video attachments are only supported for Gemini models");
                        const u = [...(a.selectedVideos ?? [])];
                        for (const e of o) {
                          const t = pme({
                            attachmentPath: e,
                            requestContext: c,
                            userAttachedVideoPaths: s?.userAttachedVideoPaths,
                            trustedVideoAttachmentRoots: s?.trustedVideoAttachmentRoots
                          });
                          if (void 0 === t) throw dme(e);
                          const r = ume(t);
                          if (void 0 === r) throw new Error(`Could not detect mime type for attachment: ${t}`);
                          u.push(new WM.zE({
                            uuid: qz(`video-${n}-${t}`),
                            path: t,
                            mimeType: r,
                            filename: kr.basename(t),
                            fps: 4
                          }));
                        }
                        return new WM.xv({
                          ...a,
                          selectedVideos: u
                        });
                      }(t, p.file_attachments, e, l.toolCallId, {
                        resolvedModelId: R,
                        privacyMode: g,
                        attachedMediaUrlProvider: D6(E.subagent_type) ? F ?? N : N,
                        conversationId: m,
                        inlineVideoMaxBytes: U,
                        signedUrlVideoMaxBytes: $,
                        userAttachedVideoPaths: r,
                        trustedVideoAttachmentRoots: j
                      });
                    }
                    const w = l.contextInjectionSignal;
                    let v, _;
                    if (void 0 !== w && !0 !== h) {
                      const r = 500;
                      let n,
                        s,
                        o = !1,
                        i = !1,
                        a = !1;
                      const c = () => {
                        o || i || a || (i = !0, (async () => {
                          try {
                            const r = e.get(DG.I2x);
                            (await r.execute(t, new vpe.S3({
                              toolCallId: l.toolCallId
                            }))).status === vpe.jh.ACCEPTED && (a = !0);
                          } catch (e) {
                            kme.debug(t, "Steer-driven subagent background handoff failed", {
                              toolCallId: l.toolCallId,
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
                      _ = await a.execute(t, new DG.Pwd({
                        toolCallId: l.toolCallId,
                        subagentType: P,
                        modelId: R,
                        modelParameters: M?.map(e => ({
                          id: e.id,
                          value: e.value
                        })),
                        credentials: q,
                        prompt: p.prompt,
                        readonly: u,
                        resumeAgentId: D ? void 0 : J,
                        forkAgentId: D ? m : void 0,
                        interrupt: !(!V || !0 !== p.interrupt) || void 0,
                        runInBackground: h,
                        continuationConfig: c,
                        rootParentConversationId: d,
                        parentConversationId: m,
                        selectedContext: f,
                        environment: Y?.environment ?? G,
                        cloudBaseBranch: void 0 === J ? Y?.cloudBaseBranch : p.cloud_base_branch
                      }));
                    } finally {
                      v?.();
                    }
                    if ("error" === _.result.case) {
                      const e = _.result.value,
                        r = Date.now() - s,
                        n = (E.resumeModeOverride ?? OV.DEFAULT) === OV.DEFAULT;
                      void 0 === J && n && i({
                        agentId: e.agentId
                      }), kme.warn(t, "Client-side subagent failed or was aborted", {
                        toolCallId: l.toolCallId,
                        subagentType: P,
                        agentId: e.agentId,
                        error: e.error,
                        durationMs: r
                      });
                      const o = $me(e.error ?? "Unknown subagent error", V, !0 === p.interrupt);
                      throw new Error(n && e.agentId && e.agentId !== J ? `${o}\n\nAgent ID: ${e.agentId} (can be used with the \`resume\` parameter to send a follow-up)` : o);
                    }
                    if ("success" !== _.result.case) throw new Error("Unknown subagent result");
                    const b = _.result.value;
                    if (b.backgroundReason === CR.qL.QUEUED_FOLLOW_UP) return new L.$$B({
                      result: {
                        case: "error",
                        value: new L.IkE({
                          error: $me(DG.y7k, V, !0 === p.interrupt)
                        })
                      }
                    });
                    const S = G === CR.dU.CLOUD ? b.agentId : b.agentId ?? O;
                    i({
                      agentId: S,
                      transcriptPath: b.transcriptPath
                    });
                    const k = b.backgroundReason !== CR.qL.UNSPECIFIED,
                      x = 1,
                      I = Date.now() - s;
                    kme.info(t, "Client-side subagent completed successfully", {
                      toolCallId: l.toolCallId,
                      subagentType: P,
                      agentId: S,
                      durationMs: I,
                      totalLoops: x
                    }), o.trackSubagentCompleted(t, {
                      subagentType: A,
                      subagentModel: R,
                      parentModel: r.modelName,
                      status: "success",
                      durationMs: I,
                      toolCallCount: b.toolCallCount,
                      messageCount: 0,
                      isReadonly: T,
                      isParallel: !1,
                      toolCallId: l.toolCallId,
                      plugin: E.plugin,
                      marketplace: E.marketplace,
                      pluginId: E.pluginId,
                      marketplaceId: E.marketplaceId
                    });
                    const B = [];
                    return !k && b.finalMessage && B.push(new L.kJk({
                      message: {
                        case: "assistantMessage",
                        value: new L.Gd6({
                          text: b.finalMessage
                        })
                      }
                    })), new L.$$B({
                      result: {
                        case: "success",
                        value: new L.Xg3({
                          conversationSteps: B,
                          durationMs: BigInt(I),
                          agentId: S,
                          isBackground: k,
                          backgroundReason: b.backgroundReason,
                          transcriptPath: b.transcriptPath,
                          resultSuffix: ime(void 0, y.shimNotices)
                        })
                      }
                    });
                  } catch (e) {
                    if (e instanceof Q) throw e;
                    const n = Date.now() - s,
                      i = function (e) {
                        return e instanceof wne.W2 || e instanceof Error && e.message.includes("WritableIterable is closed");
                      }(e),
                      a = i ? "The subagent's connection closed before it finished (the run was torn down mid-flight). This is usually transient — please try again." : e instanceof Error ? e.message : String(e);
                    return i ? kme.info(t, "Client-side subagent execution interrupted by stream teardown", {
                      toolCallId: l.toolCallId,
                      subagentType: P,
                      durationMs: n
                    }) : kme.error(t, "Client-side subagent execution threw error", e, {
                      toolCallId: l.toolCallId,
                      subagentType: P,
                      durationMs: n
                    }), o.trackSubagentCompleted(t, {
                      subagentType: A,
                      subagentModel: R,
                      parentModel: r.modelName,
                      status: "error",
                      durationMs: n,
                      toolCallCount: 0,
                      messageCount: 0,
                      isReadonly: T,
                      isParallel: !1,
                      toolCallId: l.toolCallId,
                      plugin: E.plugin,
                      marketplace: E.marketplace,
                      pluginId: E.pluginId,
                      marketplaceId: E.marketplaceId
                    }), new L.$$B({
                      result: {
                        case: "error",
                        value: new L.IkE({
                          error: a
                        })
                      }
                    });
                  }
                }
                const c = R;
                let u;
                const d = n.getBlobStore(),
                  f = wG(new Lme(a, l.toolCallId), n.getPrivacyMode()),
                  g = new _G(),
                  {
                    prepared: w,
                    taskToolConfig: v
                  } = await me(t, p, l, y, m),
                  _ = w.selectedContext,
                  b = w.initialAction,
                  S = w.conversationState,
                  k = function (e) {
                    const t = e.rawArgs;
                    return t ? {
                      description: t.description,
                      prompt: t.prompt,
                      model: t.model,
                      resume: t.resume,
                      interrupt: t.interrupt,
                      environment: ame(t.environment),
                      cloud_base_branch: t.cloudBaseBranch,
                      cloud_requested_environment_build_id: t.cloudRequestedEnvironmentBuildId,
                      machine: Wme(t.machine),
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
                  }(w),
                  {
                    agentConfig: x,
                    promptSession: B,
                    summarizationHandler: z
                  } = v;
                let K = e;
                T && (K = (0, DG.mA)(e, !i));
                const X = w.subagentRequestId,
                  ee = Mme({
                    baseAgentConfig: x,
                    subagentConfig: E,
                    overriddenModelId: c,
                    subagentInstanceId: X,
                    subagentId: O
                  }),
                  te = w.initialTurnsCount;
                kme.info(t, "Creating subagent and starting execution", {
                  toolCallId: l.toolCallId,
                  subagentType: P,
                  modelId: ee.modelId,
                  initialTurnsCount: te,
                  subagentId: O
                });
                const re = t.withDetached(),
                  [ne, se] = re.withCancel(),
                  oe = e.get(eme),
                  ae = w.parentRequestId,
                  ce = (w.rootParentRequestId, ((e, t, r) => {
                    const n = yd(e),
                      s = vd(e) ?? n;
                    return e.with(ad, t).with(od, () => sd(t)).with(cd, n).with(ld, s).with(dd, void 0).with(ud, r).with(zd, void 0);
                  })(ne, X, l.toolCallId)),
                  le = E.isGithubBugbotSubagent ? "github_bugbot" : c;
                let ue = ce.with(pd, le);
                ae && (ue = ue.with(cd, ae)), oe.register(O, {
                  cancel: se
                }, l.toolCallId);
                const de = E.executionTimeoutMs,
                  pe = void 0 !== de && Number.isFinite(de) && de > 0 ? setTimeout(() => {
                    oe.cancel(O, {
                      intentional: !0,
                      reason: `Subagent exceeded execution timeout of ${de}ms`
                    });
                  }, de) : void 0,
                  he = oe.size > 1,
                  fe = he ? oe.size : void 0;
                vme(t, w, {
                  isParallel: he,
                  parallelBatchSize: fe
                });
                const ge = new SMe(ee, B, f, K, d, z, g),
                  ye = {
                    loopCount: 0,
                    runStreamCompleted: !1,
                    subagentStopCalled: !1
                  };
                let we = b,
                  ve = S;
                const _e = {
                    subagentId: O,
                    subagentRequestId: X,
                    toolCallId: l.toolCallId,
                    typeName: P,
                    analyticsSubagentType: A,
                    overriddenModelId: c,
                    effectiveReadonly: T,
                    useAskModeForSubagent: C,
                    initialTurnsCount: te,
                    executionStartTime: s,
                    isParallel: he,
                    parentModelName: r.modelName,
                    resultSuffix: w.resultSuffix,
                    selectedContext: _,
                    plugin: E.plugin,
                    marketplace: E.marketplace,
                    pluginId: E.pluginId,
                    marketplaceId: E.marketplaceId,
                    rawArgsPrompt: p.prompt,
                    rawArgsDescription: p.description
                  },
                  be = {
                    resourceAccessor: e,
                    toolCallId: l.toolCallId,
                    subagentId: O,
                    subagentType: P,
                    overriddenModelId: c,
                    parentCtx: t,
                    enableExecuteHookExec: Z,
                    configuredSteps: I
                  },
                  Se = {
                    ctx: t,
                    blobStore: d,
                    resourceAccessor: e,
                    registry: oe,
                    hookContext: be,
                    enableTaskToolHooksExec: Z,
                    configuredSteps: I,
                    toolName: ie,
                    postToolUseHookInput: k
                  };
                try {
                  for (;;) {
                    ye.runStreamCompleted = !1, ye.subagentStopCalled = !1;
                    const e = 0 === ye.loopCount ? te : ve.turns.length;
                    try {
                      u = await ge.runStream(ue, Y$(ve, n.getPrivacyMode()), bU(we, n.getPrivacyMode()), [], async (e, t) => {}), ye.runStreamCompleted = !0, ve = u;
                    } catch (e) {
                      await nme(e, ve, ye, _e, Se, ne.canceled, oe.lastAbortOptions);
                    }
                    const t = await rme(ve, e, ye, _e, Se, (e, t, r, s) => {
                      n.persistSubagentState(e, t, E.subagent_type, s);
                    }, E.subagent_type);
                    if (!t.shouldContinue) return t.finalResult;
                    we = t.nextAction;
                  }
                } catch (e) {
                  return await sme(e, u, ye, _e, Se, ne.canceled, oe.lastAbortOptions);
                } finally {
                  void 0 !== pe && clearTimeout(pe);
                }
              }, e => Jme(new L.U4S({
                args: ee.args,
                result: e
              })));
              return te;
            } catch (e) {
              u.error = e, u.hasError = !0;
            } finally {
              Sme(u);
            }
          };
        return Vz("TASK", {
          name: ie,
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Spawn local and cloud subagents natively."
          },
          descriptionGenerator: (e, t) => le(e, ae(t)).fullDescription,
          descriptionTokenPartsGenerator: (e, t) => {
            const r = ae(t),
              n = le(e, r);
            return {
              subagentDescriptionText: r ? void 0 : n.subagentTypeDescriptionsText,
              availableSubagentModelsDescriptionText: c && r ? n.modelsDescription : void 0,
              availableSubagentTypesDescriptionText: r ? n.subagentTypeDescriptionsText : void 0
            };
          },
          parameters: te,
          prepareSubagent: async (e, t, i) => {
            const a = new up();
            let c;
            try {
              c = a.run(() => (e => {
                let t;
                try {
                  t = "string" == typeof e ? JSON.parse(e) : e;
                } catch (e) {
                  const t = e instanceof Error ? e.message : "Failed to parse arguments";
                  throw new Zz(`Invalid arguments:\nargument: ${t}`);
                }
                const r = re.safeParse(t);
                if (!r.success) {
                  const e = r.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`);
                  throw new Zz(`Invalid arguments:\n${e.join("\n")}`);
                }
                const n = r.data;
                return Kme(n, K), Vme(n), Yme(n), n;
              })(t));
            } finally {
              a.flush(e);
            }
            return await (async (e, t, i, a) => {
              const c = await pe(e, t, i.toolCallId);
              await n.ensureSubagentStatesLoaded(e);
              const l = ue(),
                u = await yme({
                  ctx: e,
                  rawArgs: c,
                  meta: i,
                  subagentConfigs: s,
                  resumeOnlySubagentConfigs: o.resumeOnlySubagentConfigs,
                  parentState: l,
                  parentModelInfo: r,
                  options: {
                    forceModelId: b,
                    subagentModelForcePolicy: S,
                    parentRequestedModelName: o.parentRequestedModelName,
                    parentModelParameters: o.parentModelParameters,
                    parentMaxMode: _,
                    subagentModels: z,
                    isModelBlocked: w,
                    isModelValid: v,
                    requiresMaxMode: x,
                    compareModelCosts: k,
                    enableExploreParentModelInheritance: B,
                    compactSubagentModelCatalog: f
                  }
                }),
                {
                  prepared: d
                } = await me(e, c, i, u, l, a);
              return d;
            })(e, c, i);
          },
          execute: (e, t, r, n) => iW(oe(e, n) ? se : re, he, Jme(new L.U4S()))(e, t, r, n),
          render: async (e, t, r) => {
            const n = Rme(t, {
              enableJobCompletionNotifications: X,
              enableAgentChatLinks: J,
              cloudCoordinatorTaskVariant: O
            });
            if ("success" === t.result.case && t.result.value.backgroundReason === CR.qL.UNSPECIFIED) {
              const e = Ipe(n, t.result.value.conversationSteps);
              if (void 0 !== e) return e;
            }
            return sc(n, "error" === t.result.case);
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return Jme(new L.U4S({
              result: new L.$$B({
                result: {
                  case: "error",
                  value: new L.IkE({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };