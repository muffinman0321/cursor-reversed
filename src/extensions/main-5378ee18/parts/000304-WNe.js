class WNe extends tMe {
        constructor() {
          super(...arguments), this.actionClass = "UserMessageActionHandler";
        }
        async initializeConversation(e, t) {
          const {
            action: r,
            rootPromptExecutor: n,
            stateHandler: o,
            mcpTools: s,
            maxPrependedUserMessages: i,
            forcePrependedUserMessages: a,
            onStateUpdate: l,
            initialCheckpointMode: c,
            recordInitialCheckpointOutcome: u
          } = t;
          if (!r.userMessage) throw new Error("User message is required");
          const d = r.userMessage,
            p = S2(d);
          p && (o.isRootProjectConversation = !0);
          const h = o.resolveTurnMode(d),
            {
              omitCloudWorkerProcedure: m,
              useProjectCoordinatorPrompting: f
            } = x2({
              omitCloudWorkerProcedureGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorPrompt,
              localParityPromptGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorLocalParityPrompt,
              agentType: this.config.agentType,
              mode: h,
              useLocalAgentPrompting: !0 === this.config.useLocalAgentPrompting,
              isNamedAgentSession: void 0 !== j6(this.config) || N6(this.config),
              isRootProject: p
            }),
            g = !0 === r.sendToInteractionListener,
            y = n.getMessages().some(e => "system" !== e.role),
            v = performance.now(),
            {
              requestContext: w,
              provenance: b
            } = await qwe({
              parentCtx: e,
              maybeRequestContext: r.requestContext ? KD(r.requestContext, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: uwe(this.config)
            });
          ENe.histogram(e, performance.now() - v), o.getOrInitializeConversationStartedDate(w.env?.timeZone, w.env?.devMockPromptTime?.toDate());
          const _ = this.mergeRequestContextTools(s, w.tools),
            S = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: o,
              agentSessionId: this.config.agentSessionId,
              mcpTools: _,
              repositoryInfos: w.repositoryInfo,
              blobStore: o.getBlobStore(),
              mode: h,
              loggingContext: e,
              requestContext: w,
              fileOperationLockManager: new dke(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            x = bye(S),
            k = x.allTools.SEND_MESSAGE?.name,
            T = x.allTools.GET_PR_CODE_TOUR?.name,
            E = {
              ...$me(S),
              ...(void 0 !== k ? {
                sendMessageToolName: k
              } : {}),
              ...(void 0 !== T ? {
                prCodeTourToolName: T
              } : {})
            },
            C = void 0 !== d.projectDetails && void 0 === d.projectDetails.sideChat && 0 === o.turns.length,
            I = performance.now();
          let A = 0;
          const P = o.turns.length,
            M = new Map();
          if (this.config.enablePrependedUserActions || a) {
            const t = r.prependUserMessages ?? [],
              n = Math.max(0, t.length - i),
              s = t.slice(-i);
            A = s.length, n > 0 && _Ne.warn(e, "dropped excess prepended user messages", {
              droppedCount: n,
              totalCount: t.length,
              keptCount: s.length
            }), s.length > 0 && _Ne.info(e, "prepending user messages", {
              prependUserMessagesCount: s.length
            });
            const a = new Set(s.map(e => e.messageId).filter(e => e.length > 0)),
              l = a.size > 0 ? await o.findUserTurnMessageIds(e, {
                messageIds: a,
                stopAtMessageId: this.config.prependedUserMessageDedupeFloorMessageId
              }) : void 0,
              c = 0 === s.length ? void 0 : N6(this.config) ? J6() : this.config.isCloudMetaAgentParent ? z6(oY(x.allTools, "TASK"), j6(this.config)) : void 0;
            for (const t of s) {
              const r = Iz(t, Zt.UNSAFE_ALWAYS_ALLOWED),
                n = r.messageId,
                s = n.length > 0 && !0 === l?.has(n);
              if (s) {
                _Ne.info(e, "skipping duplicate prepended user message", {
                  prependedMessageId: n,
                  duplicateByMessageId: s
                });
                continue;
              }
              const i = cke(t);
              r.startedAtMs = i, r.completedAtMs = i, g && (await this.interactionListener.sendUpdate(e, Eke.userMessageAppended(t))), await o.createAgentTurn(e, r, w, this.config, this.resourceAccessor, {
                additionalUserTurnSystemReminder: c,
                prepended: !0,
                ...E
              }), SNe(M, t), n.length > 0 && l?.add(n);
            }
          }
          CNe.histogram(e, performance.now() - I, {
            count: String(A)
          });
          const R = performance.now(),
            O = Xve(w, this.config.nonFileRules, this.config.featureFlags),
            D = n.getMessages().filter(e => "system" !== e.role || Rc(e)),
            N = Kve({
              modelInfo: this.config.modelInfo,
              enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection,
              backgroundAgentSource: this.config.backgroundAgentSource,
              agentType: this.config.agentType,
              enableCloudTesting: this.config.enableCloudTesting,
              featureFlags: this.config.featureFlags,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent
            }),
            F = [],
            L = {
              requestContext: w,
              cursorRules: O,
              env: w.env,
              browserTools: wK(s),
              cloudRule: w.cloudRule,
              mode: h,
              omitCloudWorkerProcedure: m,
              useProjectCoordinatorPrompting: f
            },
            U = this.config.systemPromptGenerator(L, S),
            B = FRe({
              props: L,
              content: U,
              modelInfo: this.config.modelInfo,
              agentType: this.config.agentType,
              featureFlags: this.config.featureFlags,
              toolSetHandle: S,
              mcpTools: _
            });
          URe(e, {
            previousMessages: n.getMessages(),
            current: B,
            modelInfo: this.config.modelInfo
          }), F.unshift({
            role: "system",
            content: U,
            providerOptions: {
              cursor: {
                systemPromptFingerprint: B
              }
            }
          });
          const $ = o.isDsv3() || !0 === this.config.modelInfo?.isComposerMatterhorn,
            q = N6(this.config) ? J6() : this.config.isCloudMetaAgentParent ? z6(oY(x.allTools, "TASK"), j6(this.config)) : void 0,
            j = x.allTools,
            J = j.AWAIT?.name,
            z = j.SHELL?.name,
            H = j.GREP?.name,
            W = {
              awaitToolName: J,
              shellToolName: z,
              grepToolName: H
            },
            G = r_e(this.config.modelInfo, this.config.featureFlags, W),
            Y = jme(w.mcpMetaToolOptions, _, S),
            V = h === X.xyI.ASK && (this.config.enableFilterEditToolsInAskMode ?? !0) || !0 === this.config.modelInfo?.isComposerMatterhorn && !0 === this.config.modelInfo.isRawTrainingSlug,
            K = mbe(w),
            Z = twe(D),
            Q = this.config.getUserInfoMemoryContextResolved?.(),
            ee = this.config.getUserInfoMemoryWithheld?.(),
            te = this.config.getUserInfoMemoryContext?.(),
            re = !0 === ee ? void 0 : !1 === Q ? DNe(Z) ?? te : te,
            ne = function (e) {
              const t = e[0];
              if ("user" === t?.role) return gbe(t.providerOptions?.cursor?.requestContextCompleteness);
            }(D),
            oe = function (e) {
              const t = e.filter(e => e.source === jM.gv.TEAM).map(e => {
                const t = e.type?.type,
                  r = "fileGlobbed" === t?.case ? t.value.globs.join("") : "";
                return `${e.fullPath}\0${e.isRequired}\0${e.content}\0${r}`;
              }).sort();
              return 0 === t.length ? void 0 : DRe(t.join(""));
            }(O),
            se = this.config.userInfoDisplayOptions?.skillCatalogToolName,
            ie = void 0 === se ? function (e) {
              const t = e.map(e => e.fullPath).filter(e => void 0 !== e && e.length > 0 && XZ.test(e)).sort();
              return 0 === t.length ? void 0 : DRe(t.join(""));
            }(w.agentSkills ?? []) : void 0,
            ae = {
              availableSubagentModelsDescription: x.availableSubagentModelsDescription,
              availableSubagentTypesDescription: x.availableSubagentTypesDescription,
              mcpMetaToolOptions: Y,
              skipDynamicToolSnapshotCheck: V,
              availableSecretsDescription: this.config.getUserInfoSecrets?.()
            },
            le = !0 === this.config.featureFlags?.deferUserInfoCatalogRerender,
            ce = JRe({
              priorMessages: D,
              agentTypeChanged: o.hasAgentTypeChangedFromPersistedState(),
              ...ae,
              deferCatalogRerender: le,
              ...(!0 === this.config.featureFlags?.rerenderUserInfoOnTeamRulesChange && K.rules && {
                teamRules: {
                  currentFingerprint: oe,
                  previousFingerprint: RNe(D)
                }
              }),
              agentSkills: {
                currentFingerprint: ie,
                previousFingerprint: ONe(D)
              },
              customUserRules: {
                expectedRules: G,
                modelInfo: this.config.modelInfo,
                featureFlags: this.config.featureFlags,
                toolNames: W
              }
            }),
            ue = void 0 !== ce,
            de = !0 === this.config.featureFlags?.rerenderUserInfoOnRequestContextRecovery && ybe({
              previousCompleteness: ne,
              currentCompleteness: K
            }),
            pe = o.summaryArchives.length,
            he = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && wbe({
              previousEpoch: MNe(D),
              currentEpoch: pe,
              hasUserInfo: void 0 !== Z
            }),
            me = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && bbe({
              suppliesMemoryContext: void 0 !== this.config.getUserInfoMemoryContext,
              hasExistingMessages: y,
              firstMessageIsUserInfo: void 0 !== Z || void 0 !== MNe(D),
              currentEpoch: pe
            }),
            fe = y && void 0 !== Z && !1 === function (e) {
              const t = e[0]?.providerOptions?.cursor?.userInfoMemoryContextResolved;
              return "boolean" == typeof t ? t : void 0;
            }(D) && !0 === Q,
            ge = y && void 0 !== Z && (!0 === ee ? void 0 !== DNe(Z) : !1 === ee && function (e) {
              return !0 === e[0]?.providerOptions?.cursor?.userInfoMemoryWithheld;
            }(D)),
            ye = y && void 0 !== Z && rwe(D) !== m,
            ve = y && void 0 !== Z && nwe(D) !== f,
            we = this.config.getUserInfoPromptVariant?.(),
            be = y && void 0 !== Z && owe(D) !== we,
            _e = y && void 0 !== Z && swe(D) !== se,
            Se = y && void 0 !== Z && void 0 !== N && ewe(D) !== N,
            xe = O.find(e => "cursor://internal/local-pr-creation-forge" === e.fullPath),
            ke = y && void 0 !== Z && (void 0 === (Te = {
              userInfoContent: Z,
              forgeRuleContent: xe?.content
            }).forgeRuleContent || 0 === Te.forgeRuleContent.length ? [bOe, _Oe].some(e => Te.userInfoContent.includes(`<user_rule>${e}`)) : !Te.userInfoContent.includes(`<user_rule>${Te.forgeRuleContent}</user_rule>`));
          var Te;
          const Ee = void 0 !== Z && n_e(Z).includes(o_e);
          const Ce = function (e) {
              return e.hasExistingNonSystemMessages && e.previousTurnMode === X.xyI.MULTITASK && e.resolvedTurnMode === X.xyI.MULTITASK && void 0 !== e.firstUserInfoContent && !e.userInfoAlreadyHasMultitaskEnterReminder && e.priorMessages.some(e => !0 === e.providerOptions?.cursor?.isSummary);
            }({
              hasExistingNonSystemMessages: y,
              previousTurnMode: o.mode,
              resolvedTurnMode: h,
              priorMessages: D,
              firstUserInfoContent: Z,
              userInfoAlreadyHasMultitaskEnterReminder: Ee
            }),
            Ie = !0 === r.conversationHistory?.replaceUserInfo && r.conversationHistory.messages.length > 0,
            Ae = (!y || ue || de || he || me || fe || ge || ke || ye || ve || be || _e || Ce || Se) && !this.config.userInfoDisplayOptions?.disable && !Ie,
            Pe = VRe(e, {
              deferUserInfoCatalogRerender: this.config.featureFlags?.deferUserInfoCatalogRerender,
              priorMessages: D,
              firstUserInfoContent: Z,
              shouldRenderUserInfo: Ae,
              inputs: ae,
              modelInfo: this.config.modelInfo
            }),
            Me = 0 === o.turns.length,
            Re = Ae && h === X.xyI.MULTITASK && (!y && Me || Ee || Ce);
          let Oe = !1;
          if (Ae) {
            if (Oe = y && !me, y) {
              const t = [];
              void 0 !== ce && t.push(ce), de && t.push("request_context_recovery"), he && t.push("summarization_epoch_advanced"), me && t.push("missing_after_summarization"), fe && t.push("memory_context_recovery"), ge && t.push("memory_withheld_change"), ke && t.push("local_pr_creation_forge_change"), ye && t.push("omit_cloud_worker_procedure_change"), ve && t.push("project_coordinator_prompting_change"), be && t.push("prompt_variant_change"), _e && t.push("skill_catalog_placement_change"), Ce && t.push("multitask_reminder_migration"), Se && t.push("cloud_testing_placement_recovery"), _Ne.info(e, "agent.user_info.rerendered", {
                reasons: t
              }), RRe(e, t, this.config.modelInfo);
            }
            const t = void 0 !== this.config.modelInfo ? oZ(this.config.modelInfo) : "Task",
              r = {
                ignoreGptPersistenceInstructions: H6(this.config.modelInfo),
                modelInfo: this.config.modelInfo
              };
            let n;
            if (void 0 !== this.config.getNamedAgentSelfDocument) try {
              n = yEe(await this.config.getNamedAgentSelfDocument());
            } catch (t) {
              _Ne.warn(e, "agent.named_agent_self_document.load_failed", {
                error: t
              }), n = function (e) {
                if (void 0 !== e) return fEe.exec(e)?.[0];
              }(Z);
            }
            let o = E_e({
              cursorRules: O,
              agentSkills: w.agentSkills,
              env: w.env,
              gitRepos: w.gitRepos,
              gitRepoInfoComplete: w.gitRepoInfoComplete,
              cloudRule: w.cloudRule,
              mode: h,
              isRootProject: p,
              omitCloudWorkerProcedure: m,
              useProjectCoordinatorPrompting: f,
              dsv3: $,
              displayOptions: this.config.userInfoDisplayOptions,
              mcpInfoComplete: w.mcpInfoComplete,
              mcpInstructions: w.mcpInstructions,
              mcpFileSystemOptions: w.mcpFileSystemOptions,
              mcpMetaToolOptions: Y,
              userIntentSummary: w.userIntentSummary,
              featureFlags: this.config.featureFlags,
              enableFilterEditToolsInAskMode: this.config.enableFilterEditToolsInAskMode,
              skipMcpInstructions: (w.mcpFileSystemOptions?.enabled ?? !1) || (Y?.enabled ?? !1),
              hooksAdditionalContext: w.hooksAdditionalContext,
              automationInstructions: this.config.automationInstructions,
              ...(!1 !== this.config.enableTerminalFiles && {
                terminalsFolder: w.env?.terminalsFolder
              }),
              ...dwe(this.config, w.env),
              designatedBranches: this.config.designatedBranches,
              startedAsNewProject: this.config.startedAsNewProject,
              newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
              branchPrefix: this.config.branchPrefix,
              branchSuffix: this.config.branchSuffix,
              preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
              toolInfo: x,
              browserTools: wK(s),
              agentType: this.config.agentType,
              backgroundAgentSource: this.config.backgroundAgentSource,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent,
              isSlackV1_5: this.config.isSlackV1_5,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              memoryContextBlock: re,
              teammatesContextBlock: this.config.getUserInfoTeammatesContext?.(),
              availableSecretsDescription: ae.availableSecretsDescription,
              namedAgentSelfDocumentBlock: n,
              enableCloudTesting: this.config.enableCloudTesting,
              useLocalAgentPrompting: this.config.useLocalAgentPrompting,
              isRepoless: this.config.isRepoless,
              repolessPromptVariant: this.config.repolessPromptVariant,
              modelInfo: this.config.modelInfo,
              agentTokenLimit: this.config.agentTokenLimit,
              enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection
            });
            Re && (o = `${o}\n\n${function (e, t = {}) {
              return `<system_reminder>\n${Gve(e, t)}\n</system_reminder>`;
            }(t, r)}`), F.push({
              role: "user",
              content: o,
              providerOptions: {
                cursor: {
                  requestContextCompleteness: K,
                  userInfoSummarizationEpoch: pe,
                  ...(void 0 !== oe && {
                    userInfoTeamRulesFingerprint: oe
                  }),
                  ...(void 0 !== ie && {
                    userInfoAgentSkillsFingerprint: ie
                  }),
                  ...(void 0 !== Q && {
                    userInfoMemoryContextResolved: Q
                  }),
                  ...(void 0 !== ee && {
                    userInfoMemoryWithheld: ee
                  }),
                  omitCloudWorkerProcedure: m,
                  useProjectCoordinatorPrompting: f,
                  ...(void 0 !== we && {
                    userInfoPromptVariant: we
                  }),
                  ...(void 0 !== se && {
                    userInfoSkillCatalogToolName: se
                  }),
                  ...(void 0 !== N && {
                    composer2CloudTestingSectionsPlacement: N
                  })
                }
              }
            });
          }
          const De = Oe ? D.slice(1) : D,
            Ne = BNe(r.conversationHistory, o.getPrivacyMode()),
            Fe = void 0 === r.trailingConversationHistory ? [] : BNe(r.trailingConversationHistory, o.getPrivacyMode(), function (e) {
              const t = new Set();
              for (const r of e) if ("assistant" === r.role && Array.isArray(r.content)) for (const e of r.content) "tool-call" === e.type && t.add(e.toolCallId);
              return t;
            }([...Ne, ...De])),
            Le = function (e, t, r, n) {
              const o = e.getRawPendingMessages();
              if (0 === o.length) return [];
              const s = [],
                i = Object.fromEntries(t.map(e => [e.name, e])),
                a = new Map(r?.resolutions.map(e => [e.toolCallId, e]) ?? []),
                l = o.flatMap(e => {
                  try {
                    return [JSON.parse(e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED))];
                  } catch {
                    return [];
                  }
                }),
                c = gOe(l),
                u = new Set(c.values());
              for (const e of l) {
                if (u.has(e)) continue;
                if (s.push(e), "assistant" !== e.role || !Array.isArray(e.content)) continue;
                const t = $Ne(e);
                let r = [],
                  o = [];
                const l = () => {
                  0 !== r.length && (s.push({
                    role: "tool",
                    content: r,
                    providerOptions: {
                      cursor: {
                        highLevelToolCallResult: {
                          output: r.map(e => e.result),
                          isError: o.length > 0,
                          rawErrorMessages: o
                        }
                      }
                    }
                  }), r = [], o = []);
                };
                for (const u of e.content) {
                  if ("tool-call" !== u.type) continue;
                  const e = c.get(u.toolCallId);
                  if (void 0 !== e) {
                    l(), s.at(-1) !== e && s.push(e);
                    continue;
                  }
                  const d = HNe(u.toolName, i),
                    p = zNe({
                      resolution: a.get(u.toolCallId),
                      terminalsFolder: n
                    }),
                    h = p?.result ?? JNe({
                      toolCallId: u.toolCallId,
                      toolName: u.toolName,
                      toolIdentifier: d,
                      elapsedMs: t
                    });
                  !1 !== p?.isError && o.push(h), r.push({
                    type: "tool-result",
                    toolCallId: u.toolCallId,
                    toolName: u.toolName,
                    result: h,
                    experimental_content: [{
                      type: "text",
                      text: h
                    }]
                  });
                }
                l();
              }
              return Nr(s, e.getPrivacyMode());
            }(o, iY(S.getToolExecutionSet()), r.interruptedPendingToolCallResolutions, w.env?.terminalsFolder);
          n.clearMessages(), n.appendMessages(Nr(F, o.getPrivacyMode())), n.appendMessages([...Ne, ...De, ...Le, ...Fe]), INe.histogram(e, performance.now() - R), cke(d), g && (await this.interactionListener.sendUpdate(e, Eke.userMessageAppended(d)));
          const Ue = performance.now(),
            Be = await o.createAgentTurn(e, Iz(d, Zt.UNSAFE_ALWAYS_ALLOWED), w, this.config, this.resourceAccessor, {
              additionalUserTurnSystemReminder: N_e(q ?? "", Pe ?? "") || void 0,
              ...(C && {
                isProjectKickoff: !0
              }),
              ...E,
              recordRoutedModelDisplayName: !0
            });
          SNe(M, d), o.settleRecordedAskQuestions(e, M, P);
          const $e = this.config.preTurnAssistantNotice?.trim() ?? "";
          "" !== $e && (await Be.recordText(e, `${$e}\n\n`)), o.setMode(h), ANe.histogram(e, performance.now() - Ue, {
            overlap_pre_turn_state_snapshot: !0 === this.config.featureFlags?.overlapPreTurnStateSnapshot ? "true" : "false"
          }), e.get(Cm)?.("createTurnMs", performance.now() - Ue);
          const qe = performance.now();
          let je;
          if (this.config.immediatelyUpdateStateOnNewTurn) {
            const t = async () => {
              const t = await o.computeNewStructure(e);
              l && (await l(e, t));
            };
            if (this.config.fireAndForgetCheckpoints) t().catch(t => {
              _Ne.error(e, "Failed to persist checkpoint for new turn", {
                error: t
              });
            });else if ("overlap_model_step" === c) {
              const e = performance.now(),
                r = {},
                n = t().finally(() => {
                  r.checkpointMs = performance.now() - e;
                });
              let o;
              const s = () => {
                if (void 0 === o) {
                  const e = performance.now();
                  o = n.finally(() => {
                    r.joinWaitMs = performance.now() - e;
                  });
                }
                return o;
              };
              n.catch(() => {}), je = {
                join: s,
                startedAtMs: e,
                timing: r,
                recordOutcome: u
              };
            } else {
              const r = performance.now();
              let n = !0;
              try {
                await t(), n = !1;
              } finally {
                "blocking" === c && xNe(e, u, {
                  applied: !1,
                  checkpointMs: performance.now() - r,
                  joinWaitMs: 0,
                  failed: n
                });
              }
            }
          }
          return PNe.histogram(e, performance.now() - qe), {
            turn: Be,
            mergedMcpTools: _,
            requestContext: w,
            requestContextProvenance: b,
            deferredInitialCheckpoint: je
          };
        }
        async handle(e, t, r, n, o, s, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = wNe(a, (0, ph.VI)(e.withName("UserMessageActionHandler.handle")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await kke(l, n, s));
            const c = performance.now(),
              {
                turn: u,
                mergedMcpTools: d,
                requestContext: p
              } = await this.initializeConversation(l, {
                action: t,
                rootPromptExecutor: r,
                stateHandler: n,
                mcpTools: o,
                maxPrependedUserMessages: i.maxPrependedUserMessages ?? 5,
                forcePrependedUserMessages: i.forcePrependedUserMessages ?? !1,
                onStateUpdate: s
              });
            return TNe(l, performance.now() - c), await this.runTurnLoop(l, r, n, u, this.config.toolsGenerator, d, p.repositoryInfo, p, s), await n.computeNewStructure(l);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            bNe(a);
          }
        }
        async initAndMeasure(e, t, r, n, o, s, i, a, l) {
          const c = performance.now(),
            u = await this.initializeConversation(e, {
              action: t,
              rootPromptExecutor: r,
              stateHandler: n,
              mcpTools: o,
              maxPrependedUserMessages: s.maxPrependedUserMessages ?? 5,
              forcePrependedUserMessages: s.forcePrependedUserMessages ?? !1,
              onStateUpdate: i,
              initialCheckpointMode: a,
              recordInitialCheckpointOutcome: l
            });
          return TNe(e, performance.now() - c), u;
        }
        async handleSingleStep(e, t, r, n, o, s, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = wNe(a, (0, ph.VI)(e.withName("UserMessageActionHandler.handleSingleStep")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await kke(l, n, s));
            const {
                turn: c,
                mergedMcpTools: u,
                requestContext: d
              } = await this.initAndMeasure(l, t, r, n, o, i, s),
              {
                hasToolCall: p
              } = await this.runSingleStep(l, r, n, c, this.config.toolsGenerator, u, d.repositoryInfo, d, s);
            return {
              state: await n.computeNewStructure(l),
              hasToolCall: p
            };
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            bNe(a);
          }
        }
        async handleModelStep(e, t, r, n, o, s, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const l = wNe(a, (0, ph.VI)(e.withName("UserMessageActionHandler.handleModelStep")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await kke(l, n, s));
            const {
                turn: c,
                mergedMcpTools: u,
                requestContext: d,
                requestContextProvenance: p,
                deferredInitialCheckpoint: h
              } = await this.initAndMeasure(l, t, r, n, o, i, s, this.config.initialCheckpointMode, this.config.recordInitialCheckpointOutcome),
              m = void 0 === h ? s : async (e, t) => {
                await h.join(), await s(e, t);
              },
              {
                toolCallDescriptors: f,
                splitStepData: g
              } = await (async () => {
                try {
                  return await this.runModelStep(l, r, n, c, this.config.toolsGenerator, u, d.repositoryInfo, d, m);
                } finally {
                  if (void 0 !== h) {
                    let e = !0;
                    try {
                      await h.join(), e = !1;
                    } finally {
                      const t = performance.now();
                      xNe(l, h.recordOutcome, {
                        applied: !0,
                        checkpointMs: h.timing.checkpointMs ?? t - h.startedAtMs,
                        joinWaitMs: h.timing.joinWaitMs ?? 0,
                        failed: e
                      });
                    }
                  }
                }
              })();
            return {
              state: await n.computeNewStructure(l),
              toolCallDescriptors: f,
              splitStepData: {
                ...g,
                requestContextProvenance: p
              }
            };
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            bNe(a);
          }
        }
      }
      ys.Yj().trim().min(4).max(50).regex(/^is [^\r\n<>]+$/);
      const GNe = "classify_auto_review_action";
      (0, dt.h)("@anysphere/agent:progress-update-reminder-middleware"), new Set(["reasoning", "redacted-reasoning", "reasoning-signature"]);
      "function" == typeof SuppressedError && SuppressedError;
      ys.Ik({
        final_summary: ys.Yj().trim().min(1).describe("Brief final summary of the work you have performed. When helpful, include illustrative examples of completed work.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      function YNe(e) {
        return "string" == typeof e && "" === e.trim() ? void 0 : e;
      }
      const VNe = ys.vk(YNe, ys.Yj().trim().min(1).optional()),
        KNe = ys.vk(YNe, ys.Yj().trim().min(1)),
        ZNe = VNe.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.");
      ys.Ik({
        current_step: ZNe
      }), ys.Ik({
        current_step: KNe.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.")
      }), VNe.describe("User-facing executive summary succinctly reporting on your work / responding to the user's message; write this as a concise message speaking back to the user, not as a status tag. Typically 1-3 sentences, or a brief lead-in plus bullet points when there are multiple distinct takeaways, decisions, test results, etc. When using bullets, make them pleasant and easy to scan: 2-5 bullets when possible, one useful idea per bullet, ordered by importance to the user, concise but not cryptic, and no nested bullets unless the user requested detail. Use prose instead of bullets when there is only one main takeaway. Include the most relevant takeaways for the user, as implied by the user's original request. No unnecessary details. When answering questions by the user, include the full answer that the user is seeking. Examples of what to include: full answer(s) to user's question(s), high-level root cause while debugging, status update of completed (or in-progress) work, test results for specifically requested testing, blocking questions the user must answer before you can continue, links to newly created PRs, etc. Examples of what NOT to include (unless implicitly or explicitly requested by the user): tool calls / results, code / log / shell command excerpts, long file paths, line numbers, low-level implementation details, etc. Set this field just ONCE per turn, as the last thing you do before your final response, at the same time that you set the completed_subtitle field."), VNe.describe("4-6 word, past-tense, final summary of the work you have completed. Will be used as your agent subtitle in the UI. Keep the text concise, high-level, and user-friendly. Set this field ONCE per turn, as the last thing you do before your final response, at the same time that you set the final_summary field.");
      const XNe = ys.ai().int().min(0);
      ys.Ik({
        action: ys.k5(["screenshot", "click", "move", "drag", "type", "key", "scroll", "wait"]).describe("Action to perform."),
        x: XNe.optional().describe("Target/start x coordinate; pair with y. Required for move/drag."),
        y: XNe.optional().describe("Target/start y coordinate; pair with x. Required for move/drag."),
        x2: XNe.optional().describe("Drag destination x coordinate; required for drag."),
        y2: XNe.optional().describe("Drag destination y coordinate; required for drag."),
        text: ys.Yj().max(4e3).optional().describe("Text; newlines press Return and tabs press Tab; required for type."),
        key: ys.Yj().max(100).optional().describe("Key or shortcut; required for key, e.g. Return or ctrl+a."),
        button: ys.k5(["left", "right", "middle"]).optional().describe("Click/drag mouse button; defaults to left."),
        modifiers: ys.YO(ys.k5(["ctrl", "alt", "shift", "meta"])).max(4).optional().describe("Keys held during click, drag, or scroll."),
        count: ys.ai().int().min(1).max(3).optional().describe("Click count for click; defaults to 1."),
        direction: ys.k5(["up", "down", "left", "right"]).optional().describe("Direction for scroll; defaults to down."),
        amount: ys.ai().int().min(1).max(100).optional().describe("Amount for scroll; defaults to 3."),
        durationMs: ys.ai().int().min(0).max(3e4).optional().describe("Duration for wait in milliseconds; defaults to 1000.")
      });
      J.w3.LEFT, J.w3.RIGHT, J.w3.MIDDLE, J.Dh.UP, J.Dh.DOWN, J.Dh.LEFT, J.Dh.RIGHT;