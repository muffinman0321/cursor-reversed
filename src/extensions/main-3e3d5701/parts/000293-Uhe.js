class Uhe extends Kle {
        constructor() {
          super(...arguments), this.actionClass = "UserMessageActionHandler";
        }
        async initializeConversation(e, t) {
          const {
            action: r,
            rootPromptExecutor: n,
            stateHandler: s,
            mcpTools: o,
            maxPrependedUserMessages: i,
            forcePrependedUserMessages: a,
            onStateUpdate: c,
            initialCheckpointMode: l,
            recordInitialCheckpointOutcome: u
          } = t;
          if (!r.userMessage) throw new Error("User message is required");
          const d = r.userMessage,
            p = oX(d);
          p && (s.isRootProjectConversation = !0);
          const m = s.resolveTurnMode(d),
            {
              omitCloudWorkerProcedure: h,
              useProjectCoordinatorPrompting: f
            } = iX({
              omitCloudWorkerProcedureGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorPrompt,
              localParityPromptGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorLocalParityPrompt,
              agentType: this.config.agentType,
              mode: m,
              useLocalAgentPrompting: !0 === this.config.useLocalAgentPrompting,
              isNamedAgentSession: void 0 !== I3(this.config) || v3(this.config),
              isRootProject: p
            }),
            g = !0 === r.sendToInteractionListener,
            y = n.getMessages().some(e => "system" !== e.role),
            w = performance.now(),
            {
              requestContext: v,
              provenance: _
            } = await I8({
              parentCtx: e,
              maybeRequestContext: r.requestContext ? xM(r.requestContext, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: K9(this.config)
            });
          _he.histogram(e, performance.now() - w), s.getOrInitializeConversationStartedDate(v.env?.timeZone, v.env?.devMockPromptTime?.toDate());
          const b = this.mergeRequestContextTools(o, v.tools),
            S = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: s,
              agentSessionId: this.config.agentSessionId,
              mcpTools: b,
              repositoryInfos: v.repositoryInfo,
              blobStore: s.getBlobStore(),
              mode: m,
              loggingContext: e,
              requestContext: v,
              fileOperationLockManager: new Yre(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            k = r6(S),
            x = k.allTools.SEND_MESSAGE?.name,
            E = k.allTools.GET_PR_CODE_TOUR?.name,
            I = {
              ...S2(S),
              ...(void 0 !== x ? {
                sendMessageToolName: x
              } : {}),
              ...(void 0 !== E ? {
                prCodeTourToolName: E
              } : {})
            },
            T = void 0 !== d.projectDetails && void 0 === d.projectDetails.sideChat && 0 === s.turns.length,
            C = performance.now();
          let P = 0;
          const A = s.turns.length,
            R = new Map();
          if (this.config.enablePrependedUserActions || a) {
            const t = r.prependUserMessages ?? [],
              n = Math.max(0, t.length - i),
              o = t.slice(-i);
            P = o.length, n > 0 && fhe.warn(e, "dropped excess prepended user messages", {
              droppedCount: n,
              totalCount: t.length,
              keptCount: o.length
            }), o.length > 0 && fhe.info(e, "prepending user messages", {
              prependUserMessagesCount: o.length
            });
            const a = new Set(o.map(e => e.messageId).filter(e => e.length > 0)),
              c = a.size > 0 ? await s.findUserTurnMessageIds(e, {
                messageIds: a,
                stopAtMessageId: this.config.prependedUserMessageDedupeFloorMessageId
              }) : void 0,
              l = 0 === o.length ? void 0 : v3(this.config) ? T3() : this.config.isCloudMetaAgentParent ? C3(_z(k.allTools, "TASK"), I3(this.config)) : void 0;
            for (const t of o) {
              const r = i$(t, Xe.UNSAFE_ALWAYS_ALLOWED),
                n = r.messageId,
                o = n.length > 0 && !0 === c?.has(n);
              if (o) {
                fhe.info(e, "skipping duplicate prepended user message", {
                  prependedMessageId: n,
                  duplicateByMessageId: o
                });
                continue;
              }
              const i = Kre(t);
              r.startedAtMs = i, r.completedAtMs = i, g && (await this.interactionListener.sendUpdate(e, dne.userMessageAppended(t))), await s.createAgentTurn(e, r, v, this.config, this.resourceAccessor, {
                additionalUserTurnSystemReminder: l,
                prepended: !0,
                ...I
              }), ghe(R, t), n.length > 0 && c?.add(n);
            }
          }
          bhe.histogram(e, performance.now() - C, {
            count: String(P)
          });
          const M = performance.now(),
            J = D9(v, this.config.nonFileRules, this.config.featureFlags),
            O = n.getMessages().filter(e => "system" !== e.role || Ya(e)),
            B = O9({
              modelInfo: this.config.modelInfo,
              enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection,
              backgroundAgentSource: this.config.backgroundAgentSource,
              agentType: this.config.agentType,
              enableCloudTesting: this.config.enableCloudTesting,
              featureFlags: this.config.featureFlags,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent
            }),
            D = [],
            q = {
              requestContext: v,
              cursorRules: J,
              env: v.env,
              browserTools: BH(o),
              cloudRule: v.cloudRule,
              mode: m,
              omitCloudWorkerProcedure: h,
              useProjectCoordinatorPrompting: f
            },
            N = this.config.systemPromptGenerator(q, S),
            F = Pde({
              props: q,
              content: N,
              modelInfo: this.config.modelInfo,
              agentType: this.config.agentType,
              featureFlags: this.config.featureFlags,
              toolSetHandle: S,
              mcpTools: b
            });
          Rde(e, {
            previousMessages: n.getMessages(),
            current: F,
            modelInfo: this.config.modelInfo
          }), D.unshift({
            role: "system",
            content: N,
            providerOptions: {
              cursor: {
                systemPromptFingerprint: F
              }
            }
          });
          const U = s.isDsv3() || !0 === this.config.modelInfo?.isComposerMatterhorn,
            $ = v3(this.config) ? T3() : this.config.isCloudMetaAgentParent ? C3(_z(k.allTools, "TASK"), I3(this.config)) : void 0,
            j = k.allTools,
            G = j.AWAIT?.name,
            z = j.SHELL?.name,
            W = j.GREP?.name,
            H = {
              awaitToolName: G,
              shellToolName: z,
              grepToolName: W
            },
            K = L7(this.config.modelInfo, this.config.featureFlags, H),
            V = x2(v.mcpMetaToolOptions, b, S),
            Y = m === L.xyI.ASK && (this.config.enableFilterEditToolsInAskMode ?? !0) || !0 === this.config.modelInfo?.isComposerMatterhorn && !0 === this.config.modelInfo.isRawTrainingSlug,
            Q = Z8(v),
            X = F9(O),
            Z = this.config.getUserInfoMemoryContextResolved?.(),
            ee = this.config.getUserInfoMemoryWithheld?.(),
            te = this.config.getUserInfoMemoryContext?.(),
            re = !0 === ee ? void 0 : !1 === Z ? Che(X) ?? te : te,
            ne = function (e) {
              const t = e[0];
              if ("user" === t?.role) return t7(t.providerOptions?.cursor?.requestContextCompleteness);
            }(O),
            se = function (e) {
              const t = e.filter(e => e.source === pP.gv.TEAM).map(e => {
                const t = e.type?.type,
                  r = "fileGlobbed" === t?.case ? t.value.globs.join("") : "";
                return `${e.fullPath}\0${e.isRequired}\0${e.content}\0${r}`;
              }).sort();
              return 0 === t.length ? void 0 : Tde(t.join(""));
            }(J),
            oe = this.config.userInfoDisplayOptions?.skillCatalogToolName,
            ie = void 0 === oe ? function (e) {
              const t = e.map(e => e.fullPath).filter(e => void 0 !== e && e.length > 0 && eV.test(e)).sort();
              return 0 === t.length ? void 0 : Tde(t.join(""));
            }(v.agentSkills ?? []) : void 0,
            ae = {
              availableSubagentModelsDescription: k.availableSubagentModelsDescription,
              availableSubagentTypesDescription: k.availableSubagentTypesDescription,
              mcpMetaToolOptions: V,
              skipDynamicToolSnapshotCheck: Y,
              availableSecretsDescription: this.config.getUserInfoSecrets?.()
            },
            ce = !0 === this.config.featureFlags?.deferUserInfoCatalogRerender,
            le = Dde({
              priorMessages: O,
              agentTypeChanged: s.hasAgentTypeChangedFromPersistedState(),
              ...ae,
              deferCatalogRerender: ce,
              ...(!0 === this.config.featureFlags?.rerenderUserInfoOnTeamRulesChange && Q.rules && {
                teamRules: {
                  currentFingerprint: se,
                  previousFingerprint: Ihe(O)
                }
              }),
              agentSkills: {
                currentFingerprint: ie,
                previousFingerprint: The(O)
              },
              customUserRules: {
                expectedRules: K,
                modelInfo: this.config.modelInfo,
                featureFlags: this.config.featureFlags,
                toolNames: H
              }
            }),
            ue = void 0 !== le,
            de = !0 === this.config.featureFlags?.rerenderUserInfoOnRequestContextRecovery && r7({
              previousCompleteness: ne,
              currentCompleteness: Q
            }),
            pe = s.summaryArchives.length,
            me = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && s7({
              previousEpoch: Ehe(O),
              currentEpoch: pe,
              hasUserInfo: void 0 !== X
            }),
            he = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && o7({
              suppliesMemoryContext: void 0 !== this.config.getUserInfoMemoryContext,
              hasExistingMessages: y,
              firstMessageIsUserInfo: void 0 !== X || void 0 !== Ehe(O),
              currentEpoch: pe
            }),
            fe = y && void 0 !== X && !1 === function (e) {
              const t = e[0]?.providerOptions?.cursor?.userInfoMemoryContextResolved;
              return "boolean" == typeof t ? t : void 0;
            }(O) && !0 === Z,
            ge = y && void 0 !== X && (!0 === ee ? void 0 !== Che(X) : !1 === ee && function (e) {
              return !0 === e[0]?.providerOptions?.cursor?.userInfoMemoryWithheld;
            }(O)),
            ye = y && void 0 !== X && U9(O) !== h,
            we = y && void 0 !== X && L9(O) !== f,
            ve = this.config.getUserInfoPromptVariant?.(),
            _e = y && void 0 !== X && $9(O) !== ve,
            be = y && void 0 !== X && j9(O) !== oe,
            Se = y && void 0 !== X && void 0 !== B && N9(O) !== B,
            ke = J.find(e => "cursor://internal/local-pr-creation-forge" === e.fullPath),
            xe = y && void 0 !== X && (void 0 === (Ee = {
              userInfoContent: X,
              forgeRuleContent: ke?.content
            }).forgeRuleContent || 0 === Ee.forgeRuleContent.length ? [mpe, hpe].some(e => Ee.userInfoContent.includes(`<user_rule>${e}`)) : !Ee.userInfoContent.includes(`<user_rule>${Ee.forgeRuleContent}</user_rule>`));
          var Ee;
          const Ie = void 0 !== X && $7(X).includes(j7);
          const Te = function (e) {
              return e.hasExistingNonSystemMessages && e.previousTurnMode === L.xyI.MULTITASK && e.resolvedTurnMode === L.xyI.MULTITASK && void 0 !== e.firstUserInfoContent && !e.userInfoAlreadyHasMultitaskEnterReminder && e.priorMessages.some(e => !0 === e.providerOptions?.cursor?.isSummary);
            }({
              hasExistingNonSystemMessages: y,
              previousTurnMode: s.mode,
              resolvedTurnMode: m,
              priorMessages: O,
              firstUserInfoContent: X,
              userInfoAlreadyHasMultitaskEnterReminder: Ie
            }),
            Ce = !0 === r.conversationHistory?.replaceUserInfo && r.conversationHistory.messages.length > 0,
            Pe = (!y || ue || de || me || he || fe || ge || xe || ye || we || _e || be || Te || Se) && !this.config.userInfoDisplayOptions?.disable && !Ce,
            Ae = $de(e, {
              deferUserInfoCatalogRerender: this.config.featureFlags?.deferUserInfoCatalogRerender,
              priorMessages: O,
              firstUserInfoContent: X,
              shouldRenderUserInfo: Pe,
              inputs: ae,
              modelInfo: this.config.modelInfo
            }),
            Re = 0 === s.turns.length,
            Me = Pe && m === L.xyI.MULTITASK && (!y && Re || Ie || Te);
          let Je = !1;
          if (Pe) {
            if (Je = y && !he, y) {
              const t = [];
              void 0 !== le && t.push(le), de && t.push("request_context_recovery"), me && t.push("summarization_epoch_advanced"), he && t.push("missing_after_summarization"), fe && t.push("memory_context_recovery"), ge && t.push("memory_withheld_change"), xe && t.push("local_pr_creation_forge_change"), ye && t.push("omit_cloud_worker_procedure_change"), we && t.push("project_coordinator_prompting_change"), _e && t.push("prompt_variant_change"), be && t.push("skill_catalog_placement_change"), Te && t.push("multitask_reminder_migration"), Se && t.push("cloud_testing_placement_recovery"), fhe.info(e, "agent.user_info.rerendered", {
                reasons: t
              }), Ede(e, t, this.config.modelInfo);
            }
            const t = void 0 !== this.config.modelInfo ? bK(this.config.modelInfo) : "Task",
              r = {
                ignoreGptPersistenceInstructions: P3(this.config.modelInfo),
                modelInfo: this.config.modelInfo
              };
            let n;
            if (void 0 !== this.config.getNamedAgentSelfDocument) try {
              n = soe(await this.config.getNamedAgentSelfDocument());
            } catch (t) {
              fhe.warn(e, "agent.named_agent_self_document.load_failed", {
                error: t
              }), n = function (e) {
                if (void 0 !== e) return roe.exec(e)?.[0];
              }(X);
            }
            let s = dee({
              cursorRules: J,
              agentSkills: v.agentSkills,
              env: v.env,
              gitRepos: v.gitRepos,
              gitRepoInfoComplete: v.gitRepoInfoComplete,
              cloudRule: v.cloudRule,
              mode: m,
              isRootProject: p,
              omitCloudWorkerProcedure: h,
              useProjectCoordinatorPrompting: f,
              dsv3: U,
              displayOptions: this.config.userInfoDisplayOptions,
              mcpInfoComplete: v.mcpInfoComplete,
              mcpInstructions: v.mcpInstructions,
              mcpFileSystemOptions: v.mcpFileSystemOptions,
              mcpMetaToolOptions: V,
              userIntentSummary: v.userIntentSummary,
              featureFlags: this.config.featureFlags,
              enableFilterEditToolsInAskMode: this.config.enableFilterEditToolsInAskMode,
              skipMcpInstructions: (v.mcpFileSystemOptions?.enabled ?? !1) || (V?.enabled ?? !1),
              hooksAdditionalContext: v.hooksAdditionalContext,
              automationInstructions: this.config.automationInstructions,
              ...(!1 !== this.config.enableTerminalFiles && {
                terminalsFolder: v.env?.terminalsFolder
              }),
              ...V9(this.config, v.env),
              designatedBranches: this.config.designatedBranches,
              startedAsNewProject: this.config.startedAsNewProject,
              newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
              branchPrefix: this.config.branchPrefix,
              branchSuffix: this.config.branchSuffix,
              preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
              toolInfo: k,
              browserTools: BH(o),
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
            Me && (s = `${s}\n\n${function (e, t = {}) {
              return `<system_reminder>\n${A9(e, t)}\n</system_reminder>`;
            }(t, r)}`), D.push({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  requestContextCompleteness: Q,
                  userInfoSummarizationEpoch: pe,
                  ...(void 0 !== se && {
                    userInfoTeamRulesFingerprint: se
                  }),
                  ...(void 0 !== ie && {
                    userInfoAgentSkillsFingerprint: ie
                  }),
                  ...(void 0 !== Z && {
                    userInfoMemoryContextResolved: Z
                  }),
                  ...(void 0 !== ee && {
                    userInfoMemoryWithheld: ee
                  }),
                  omitCloudWorkerProcedure: h,
                  useProjectCoordinatorPrompting: f,
                  ...(void 0 !== ve && {
                    userInfoPromptVariant: ve
                  }),
                  ...(void 0 !== oe && {
                    userInfoSkillCatalogToolName: oe
                  }),
                  ...(void 0 !== B && {
                    composer2CloudTestingSectionsPlacement: B
                  })
                }
              }
            });
          }
          const Oe = Je ? O.slice(1) : O,
            Be = Jhe(r.conversationHistory, s.getPrivacyMode()),
            De = void 0 === r.trailingConversationHistory ? [] : Jhe(r.trailingConversationHistory, s.getPrivacyMode(), function (e) {
              const t = new Set();
              for (const r of e) if ("assistant" === r.role && Array.isArray(r.content)) for (const e of r.content) "tool-call" === e.type && t.add(e.toolCallId);
              return t;
            }([...Be, ...Oe])),
            qe = function (e, t, r, n) {
              const s = e.getRawPendingMessages();
              if (0 === s.length) return [];
              const o = [],
                i = Object.fromEntries(t.map(e => [e.name, e])),
                a = new Map(r?.resolutions.map(e => [e.toolCallId, e]) ?? []),
                c = s.flatMap(e => {
                  try {
                    return [JSON.parse(e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED))];
                  } catch {
                    return [];
                  }
                }),
                l = lpe(c),
                u = new Set(l.values());
              for (const e of c) {
                if (u.has(e)) continue;
                if (o.push(e), "assistant" !== e.role || !Array.isArray(e.content)) continue;
                const t = Ohe(e);
                let r = [],
                  s = [];
                const c = () => {
                  0 !== r.length && (o.push({
                    role: "tool",
                    content: r,
                    providerOptions: {
                      cursor: {
                        highLevelToolCallResult: {
                          output: r.map(e => e.result),
                          isError: s.length > 0,
                          rawErrorMessages: s
                        }
                      }
                    }
                  }), r = [], s = []);
                };
                for (const u of e.content) {
                  if ("tool-call" !== u.type) continue;
                  const e = l.get(u.toolCallId);
                  if (void 0 !== e) {
                    c(), o.at(-1) !== e && o.push(e);
                    continue;
                  }
                  const d = Fhe(u.toolName, i),
                    p = Nhe({
                      resolution: a.get(u.toolCallId),
                      terminalsFolder: n
                    }),
                    m = p?.result ?? qhe({
                      toolCallId: u.toolCallId,
                      toolName: u.toolName,
                      toolIdentifier: d,
                      elapsedMs: t
                    });
                  !1 !== p?.isError && s.push(m), r.push({
                    type: "tool-result",
                    toolCallId: u.toolCallId,
                    toolName: u.toolName,
                    result: m,
                    experimental_content: [{
                      type: "text",
                      text: m
                    }]
                  });
                }
                c();
              }
              return Dt(o, e.getPrivacyMode());
            }(s, Sz(S.getToolExecutionSet()), r.interruptedPendingToolCallResolutions, v.env?.terminalsFolder);
          n.clearMessages(), n.appendMessages(Dt(D, s.getPrivacyMode())), n.appendMessages([...Be, ...Oe, ...qe, ...De]), She.histogram(e, performance.now() - M), Kre(d), g && (await this.interactionListener.sendUpdate(e, dne.userMessageAppended(d)));
          const Ne = performance.now(),
            Fe = await s.createAgentTurn(e, i$(d, Xe.UNSAFE_ALWAYS_ALLOWED), v, this.config, this.resourceAccessor, {
              additionalUserTurnSystemReminder: _ee($ ?? "", Ae ?? "") || void 0,
              ...(T && {
                isProjectKickoff: !0
              }),
              ...I,
              recordRoutedModelDisplayName: !0
            });
          ghe(R, d), s.settleRecordedAskQuestions(e, R, A);
          const Ue = this.config.preTurnAssistantNotice?.trim() ?? "";
          "" !== Ue && (await Fe.recordText(e, `${Ue}\n\n`)), s.setMode(m), khe.histogram(e, performance.now() - Ne, {
            overlap_pre_turn_state_snapshot: !0 === this.config.featureFlags?.overlapPreTurnStateSnapshot ? "true" : "false"
          }), e.get(Kd)?.("createTurnMs", performance.now() - Ne);
          const Le = performance.now();
          let $e;
          if (this.config.immediatelyUpdateStateOnNewTurn) {
            const t = async () => {
              const t = await s.computeNewStructure(e);
              c && (await c(e, t));
            };
            if (this.config.fireAndForgetCheckpoints) t().catch(t => {
              fhe.error(e, "Failed to persist checkpoint for new turn", {
                error: t
              });
            });else if ("overlap_model_step" === l) {
              const e = performance.now(),
                r = {},
                n = t().finally(() => {
                  r.checkpointMs = performance.now() - e;
                });
              let s;
              const o = () => {
                if (void 0 === s) {
                  const e = performance.now();
                  s = n.finally(() => {
                    r.joinWaitMs = performance.now() - e;
                  });
                }
                return s;
              };
              n.catch(() => {}), $e = {
                join: o,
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
                "blocking" === l && yhe(e, u, {
                  applied: !1,
                  checkpointMs: performance.now() - r,
                  joinWaitMs: 0,
                  failed: n
                });
              }
            }
          }
          return xhe.histogram(e, performance.now() - Le), {
            turn: Fe,
            mergedMcpTools: b,
            requestContext: v,
            requestContextProvenance: _,
            deferredInitialCheckpoint: $e
          };
        }
        async handle(e, t, r, n, s, o, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = mhe(a, (0, Ju.VI)(e.withName("UserMessageActionHandler.handle")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await lne(c, n, o));
            const l = performance.now(),
              {
                turn: u,
                mergedMcpTools: d,
                requestContext: p
              } = await this.initializeConversation(c, {
                action: t,
                rootPromptExecutor: r,
                stateHandler: n,
                mcpTools: s,
                maxPrependedUserMessages: i.maxPrependedUserMessages ?? 5,
                forcePrependedUserMessages: i.forcePrependedUserMessages ?? !1,
                onStateUpdate: o
              });
            return vhe(c, performance.now() - l), await this.runTurnLoop(c, r, n, u, this.config.toolsGenerator, d, p.repositoryInfo, p, o), await n.computeNewStructure(c);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            hhe(a);
          }
        }
        async initAndMeasure(e, t, r, n, s, o, i, a, c) {
          const l = performance.now(),
            u = await this.initializeConversation(e, {
              action: t,
              rootPromptExecutor: r,
              stateHandler: n,
              mcpTools: s,
              maxPrependedUserMessages: o.maxPrependedUserMessages ?? 5,
              forcePrependedUserMessages: o.forcePrependedUserMessages ?? !1,
              onStateUpdate: i,
              initialCheckpointMode: a,
              recordInitialCheckpointOutcome: c
            });
          return vhe(e, performance.now() - l), u;
        }
        async handleSingleStep(e, t, r, n, s, o, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = mhe(a, (0, Ju.VI)(e.withName("UserMessageActionHandler.handleSingleStep")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await lne(c, n, o));
            const {
                turn: l,
                mergedMcpTools: u,
                requestContext: d
              } = await this.initAndMeasure(c, t, r, n, s, i, o),
              {
                hasToolCall: p
              } = await this.runSingleStep(c, r, n, l, this.config.toolsGenerator, u, d.repositoryInfo, d, o);
            return {
              state: await n.computeNewStructure(c),
              hasToolCall: p
            };
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            hhe(a);
          }
        }
        async handleModelStep(e, t, r, n, s, o, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = mhe(a, (0, Ju.VI)(e.withName("UserMessageActionHandler.handleModelStep")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await lne(c, n, o));
            const {
                turn: l,
                mergedMcpTools: u,
                requestContext: d,
                requestContextProvenance: p,
                deferredInitialCheckpoint: m
              } = await this.initAndMeasure(c, t, r, n, s, i, o, this.config.initialCheckpointMode, this.config.recordInitialCheckpointOutcome),
              h = void 0 === m ? o : async (e, t) => {
                await m.join(), await o(e, t);
              },
              {
                toolCallDescriptors: f,
                splitStepData: g
              } = await (async () => {
                try {
                  return await this.runModelStep(c, r, n, l, this.config.toolsGenerator, u, d.repositoryInfo, d, h);
                } finally {
                  if (void 0 !== m) {
                    let e = !0;
                    try {
                      await m.join(), e = !1;
                    } finally {
                      const t = performance.now();
                      yhe(c, m.recordOutcome, {
                        applied: !0,
                        checkpointMs: m.timing.checkpointMs ?? t - m.startedAtMs,
                        joinWaitMs: m.timing.joinWaitMs ?? 0,
                        failed: e
                      });
                    }
                  }
                }
              })();
            return {
              state: await n.computeNewStructure(c),
              toolCallDescriptors: f,
              splitStepData: {
                ...g,
                requestContextProvenance: p
              }
            };
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            hhe(a);
          }
        }
      }
      ys.Yj().trim().min(4).max(50).regex(/^is [^\r\n<>]+$/);
      const Lhe = "classify_auto_review_action";
      (0, pe.h)("@anysphere/agent:progress-update-reminder-middleware"), new Set(["reasoning", "redacted-reasoning", "reasoning-signature"]);
      "function" == typeof SuppressedError && SuppressedError;
      ys.Ik({
        final_summary: ys.Yj().trim().min(1).describe("Brief final summary of the work you have performed. When helpful, include illustrative examples of completed work.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      function $he(e) {
        return "string" == typeof e && "" === e.trim() ? void 0 : e;
      }
      const jhe = ys.vk($he, ys.Yj().trim().min(1).optional()),
        Ghe = ys.vk($he, ys.Yj().trim().min(1)),
        zhe = jhe.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.");
      ys.Ik({
        current_step: zhe
      }), ys.Ik({
        current_step: Ghe.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.")
      }), jhe.describe("User-facing executive summary succinctly reporting on your work / responding to the user's message; write this as a concise message speaking back to the user, not as a status tag. Typically 1-3 sentences, or a brief lead-in plus bullet points when there are multiple distinct takeaways, decisions, test results, etc. When using bullets, make them pleasant and easy to scan: 2-5 bullets when possible, one useful idea per bullet, ordered by importance to the user, concise but not cryptic, and no nested bullets unless the user requested detail. Use prose instead of bullets when there is only one main takeaway. Include the most relevant takeaways for the user, as implied by the user's original request. No unnecessary details. When answering questions by the user, include the full answer that the user is seeking. Examples of what to include: full answer(s) to user's question(s), high-level root cause while debugging, status update of completed (or in-progress) work, test results for specifically requested testing, blocking questions the user must answer before you can continue, links to newly created PRs, etc. Examples of what NOT to include (unless implicitly or explicitly requested by the user): tool calls / results, code / log / shell command excerpts, long file paths, line numbers, low-level implementation details, etc. Set this field just ONCE per turn, as the last thing you do before your final response, at the same time that you set the completed_subtitle field."), jhe.describe("4-6 word, past-tense, final summary of the work you have completed. Will be used as your agent subtitle in the UI. Keep the text concise, high-level, and user-friendly. Set this field ONCE per turn, as the last thing you do before your final response, at the same time that you set the final_summary field.");
      const Whe = ys.ai().int().min(0);
      ys.Ik({
        action: ys.k5(["screenshot", "click", "move", "drag", "type", "key", "scroll", "wait"]).describe("Action to perform."),
        x: Whe.optional().describe("Target/start x coordinate; pair with y. Required for move/drag."),
        y: Whe.optional().describe("Target/start y coordinate; pair with x. Required for move/drag."),
        x2: Whe.optional().describe("Drag destination x coordinate; required for drag."),
        y2: Whe.optional().describe("Drag destination y coordinate; required for drag."),
        text: ys.Yj().max(4e3).optional().describe("Text; newlines press Return and tabs press Tab; required for type."),
        key: ys.Yj().max(100).optional().describe("Key or shortcut; required for key, e.g. Return or ctrl+a."),
        button: ys.k5(["left", "right", "middle"]).optional().describe("Click/drag mouse button; defaults to left."),
        modifiers: ys.YO(ys.k5(["ctrl", "alt", "shift", "meta"])).max(4).optional().describe("Keys held during click, drag, or scroll."),
        count: ys.ai().int().min(1).max(3).optional().describe("Click count for click; defaults to 1."),
        direction: ys.k5(["up", "down", "left", "right"]).optional().describe("Direction for scroll; defaults to down."),
        amount: ys.ai().int().min(1).max(100).optional().describe("Amount for scroll; defaults to 3."),
        durationMs: ys.ai().int().min(0).max(3e4).optional().describe("Duration for wait in milliseconds; defaults to 1000.")
      });
      Sf.w3.LEFT, Sf.w3.RIGHT, Sf.w3.MIDDLE, Sf.Dh.UP, Sf.Dh.DOWN, Sf.Dh.LEFT, Sf.Dh.RIGHT;