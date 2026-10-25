class Uq extends YA {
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
            initialCheckpointMode: u,
            recordInitialCheckpointOutcome: d
          } = t;
          if (!r.userMessage) throw new Error("User message is required");
          const p = r.userMessage,
            m = rl(p);
          m && (s.isRootProjectConversation = !0);
          const h = s.resolveTurnMode(p),
            {
              omitCloudWorkerProcedure: f,
              useProjectCoordinatorPrompting: y
            } = nl({
              omitCloudWorkerProcedureGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorPrompt,
              localParityPromptGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorLocalParityPrompt,
              agentType: this.config.agentType,
              mode: h,
              useLocalAgentPrompting: !0 === this.config.useLocalAgentPrompting,
              isNamedAgentSession: void 0 !== wm(this.config) || dm(this.config),
              isRootProject: m
            }),
            w = !0 === r.sendToInteractionListener,
            v = n.getMessages().some(e => "system" !== e.role),
            _ = performance.now(),
            {
              requestContext: b,
              provenance: S
            } = await xv({
              parentCtx: e,
              maybeRequestContext: r.requestContext ? (0, Ze.ROD)(r.requestContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: Ww(this.config)
            });
          vq.histogram(e, performance.now() - _), s.getOrInitializeConversationStartedDate(b.env?.timeZone, b.env?.devMockPromptTime?.toDate());
          const k = this.mergeRequestContextTools(o, b.tools),
            I = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: s,
              agentSessionId: this.config.agentSessionId,
              mcpTools: k,
              repositoryInfos: b.repositoryInfo,
              blobStore: s.getBlobStore(),
              mode: h,
              loggingContext: e,
              requestContext: b,
              fileOperationLockManager: new Yk(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            x = Yg(I),
            E = x.allTools.SEND_MESSAGE?.name,
            C = x.allTools.GET_PR_CODE_TOUR?.name,
            T = {
              ...fh(I),
              ...(void 0 !== E ? {
                sendMessageToolName: E
              } : {}),
              ...(void 0 !== C ? {
                prCodeTourToolName: C
              } : {})
            },
            P = void 0 !== p.projectDetails && void 0 === p.projectDetails.sideChat && 0 === s.turns.length,
            A = performance.now();
          let J = 0;
          const R = s.turns.length,
            B = new Map();
          if (this.config.enablePrependedUserActions || a) {
            const t = r.prependUserMessages ?? [],
              n = Math.max(0, t.length - i),
              o = t.slice(-i);
            J = o.length, n > 0 && hq.warn(e, "dropped excess prepended user messages", {
              droppedCount: n,
              totalCount: t.length,
              keptCount: o.length
            }), o.length > 0 && hq.info(e, "prepending user messages", {
              prependUserMessagesCount: o.length
            });
            const a = new Set(o.map(e => e.messageId).filter(e => e.length > 0)),
              c = a.size > 0 ? await s.findUserTurnMessageIds(e, {
                messageIds: a,
                stopAtMessageId: this.config.prependedUserMessageDedupeFloorMessageId
              }) : void 0,
              l = 0 === o.length ? void 0 : dm(this.config) ? vm() : this.config.isCloudMetaAgentParent ? _m(tr(x.allTools, "TASK"), wm(this.config)) : void 0;
            for (const t of o) {
              const r = (0, Ze.Pj2)(t, g.P$.UNSAFE_ALWAYS_ALLOWED),
                n = r.messageId,
                o = n.length > 0 && !0 === c?.has(n);
              if (o) {
                hq.info(e, "skipping duplicate prepended user message", {
                  prependedMessageId: n,
                  duplicateByMessageId: o
                });
                continue;
              }
              const i = Kk(t);
              r.startedAtMs = i, r.completedAtMs = i, w && (await this.interactionListener.sendUpdate(e, iI.P.userMessageAppended(t))), await s.createAgentTurn(e, r, b, this.config, this.resourceAccessor, {
                additionalUserTurnSystemReminder: l,
                prepended: !0,
                ...T
              }), fq(B, t), n.length > 0 && c?.add(n);
            }
          }
          _q.histogram(e, performance.now() - A, {
            count: String(J)
          });
          const M = performance.now(),
            q = qw(b, this.config.nonFileRules, this.config.featureFlags),
            D = n.getMessages().filter(e => "system" !== e.role || (0, l.Af)(e)),
            N = Bw({
              modelInfo: this.config.modelInfo,
              enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection,
              backgroundAgentSource: this.config.backgroundAgentSource,
              agentType: this.config.agentType,
              enableCloudTesting: this.config.enableCloudTesting,
              featureFlags: this.config.featureFlags,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent
            }),
            U = [],
            F = {
              requestContext: b,
              cursorRules: q,
              env: b.env,
              browserTools: _s(o),
              cloudRule: b.cloudRule,
              mode: h,
              omitCloudWorkerProcedure: f,
              useProjectCoordinatorPrompting: y
            },
            $ = this.config.systemPromptGenerator(F, I),
            L = RR({
              props: F,
              content: $,
              modelInfo: this.config.modelInfo,
              agentType: this.config.agentType,
              featureFlags: this.config.featureFlags,
              toolSetHandle: I,
              mcpTools: k
            });
          MR(e, {
            previousMessages: n.getMessages(),
            current: L,
            modelInfo: this.config.modelInfo
          }), U.unshift({
            role: "system",
            content: $,
            providerOptions: {
              cursor: {
                systemPromptFingerprint: L
              }
            }
          });
          const j = s.isDsv3() || !0 === this.config.modelInfo?.isComposerMatterhorn,
            G = dm(this.config) ? vm() : this.config.isCloudMetaAgentParent ? _m(tr(x.allTools, "TASK"), wm(this.config)) : void 0,
            z = x.allTools,
            H = z.AWAIT?.name,
            W = z.SHELL?.name,
            K = z.GREP?.name,
            V = {
              awaitToolName: H,
              shellToolName: W,
              grepToolName: K
            },
            Y = F_(this.config.modelInfo, this.config.featureFlags, V),
            Z = yh(b.mcpMetaToolOptions, k, I),
            Q = h === ts.xyI.ASK && (this.config.enableFilterEditToolsInAskMode ?? !0) || !0 === this.config.modelInfo?.isComposerMatterhorn && !0 === this.config.modelInfo.isRawTrainingSlug,
            X = Qv(b),
            ee = Nw(D),
            te = this.config.getUserInfoMemoryContextResolved?.(),
            re = this.config.getUserInfoMemoryWithheld?.(),
            ne = this.config.getUserInfoMemoryContext?.(),
            se = !0 === re ? void 0 : !1 === te ? Cq(ee) ?? ne : ne,
            oe = function (e) {
              const t = e[0];
              if ("user" === t?.role) return e_(t.providerOptions?.cursor?.requestContextCompleteness);
            }(D),
            ie = function (e) {
              const t = e.filter(e => e.source === Aw.gv.TEAM).map(e => {
                const t = e.type?.type,
                  r = "fileGlobbed" === t?.case ? t.value.globs.join("") : "";
                return `${e.fullPath}\0${e.isRequired}\0${e.content}\0${r}`;
              }).sort();
              return 0 === t.length ? void 0 : AR(t.join(""));
            }(q),
            ae = this.config.userInfoDisplayOptions?.skillCatalogToolName,
            ce = void 0 === ae ? function (e) {
              const t = e.map(e => e.fullPath).filter(e => void 0 !== e && e.length > 0 && jo.test(e)).sort();
              return 0 === t.length ? void 0 : AR(t.join(""));
            }(b.agentSkills ?? []) : void 0,
            le = {
              availableSubagentModelsDescription: x.availableSubagentModelsDescription,
              availableSubagentTypesDescription: x.availableSubagentTypesDescription,
              mcpMetaToolOptions: Z,
              skipDynamicToolSnapshotCheck: Q,
              availableSecretsDescription: this.config.getUserInfoSecrets?.()
            },
            ue = !0 === this.config.featureFlags?.deferUserInfoCatalogRerender,
            de = UR({
              priorMessages: D,
              agentTypeChanged: s.hasAgentTypeChangedFromPersistedState(),
              ...le,
              deferCatalogRerender: ue,
              ...(!0 === this.config.featureFlags?.rerenderUserInfoOnTeamRulesChange && X.rules && {
                teamRules: {
                  currentFingerprint: ie,
                  previousFingerprint: xq(D)
                }
              }),
              agentSkills: {
                currentFingerprint: ce,
                previousFingerprint: Eq(D)
              },
              customUserRules: {
                expectedRules: Y,
                modelInfo: this.config.modelInfo,
                featureFlags: this.config.featureFlags,
                toolNames: V
              }
            }),
            pe = void 0 !== de,
            me = !0 === this.config.featureFlags?.rerenderUserInfoOnRequestContextRecovery && t_({
              previousCompleteness: oe,
              currentCompleteness: X
            }),
            he = s.summaryArchives.length,
            fe = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && n_({
              previousEpoch: Iq(D),
              currentEpoch: he,
              hasUserInfo: void 0 !== ee
            }),
            ge = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && s_({
              suppliesMemoryContext: void 0 !== this.config.getUserInfoMemoryContext,
              hasExistingMessages: v,
              firstMessageIsUserInfo: void 0 !== ee || void 0 !== Iq(D),
              currentEpoch: he
            }),
            ye = v && void 0 !== ee && !1 === function (e) {
              const t = e[0]?.providerOptions?.cursor?.userInfoMemoryContextResolved;
              return "boolean" == typeof t ? t : void 0;
            }(D) && !0 === te,
            we = v && void 0 !== ee && (!0 === re ? void 0 !== Cq(ee) : !1 === re && function (e) {
              return !0 === e[0]?.providerOptions?.cursor?.userInfoMemoryWithheld;
            }(D)),
            ve = v && void 0 !== ee && Uw(D) !== f,
            _e = v && void 0 !== ee && Fw(D) !== y,
            be = this.config.getUserInfoPromptVariant?.(),
            Se = v && void 0 !== ee && $w(D) !== be,
            ke = v && void 0 !== ee && Lw(D) !== ae,
            Ie = v && void 0 !== ee && void 0 !== N && Dw(D) !== N,
            xe = q.find(e => "cursor://internal/local-pr-creation-forge" === e.fullPath),
            Ee = v && void 0 !== ee && (void 0 === (Ce = {
              userInfoContent: ee,
              forgeRuleContent: xe?.content
            }).forgeRuleContent || 0 === Ce.forgeRuleContent.length ? [gB, yB].some(e => Ce.userInfoContent.includes(`<user_rule>${e}`)) : !Ce.userInfoContent.includes(`<user_rule>${Ce.forgeRuleContent}</user_rule>`));
          var Ce;
          const Te = void 0 !== ee && $_(ee).includes(L_);
          const Pe = function (e) {
              return e.hasExistingNonSystemMessages && e.previousTurnMode === ts.xyI.MULTITASK && e.resolvedTurnMode === ts.xyI.MULTITASK && void 0 !== e.firstUserInfoContent && !e.userInfoAlreadyHasMultitaskEnterReminder && e.priorMessages.some(e => !0 === e.providerOptions?.cursor?.isSummary);
            }({
              hasExistingNonSystemMessages: v,
              previousTurnMode: s.mode,
              resolvedTurnMode: h,
              priorMessages: D,
              firstUserInfoContent: ee,
              userInfoAlreadyHasMultitaskEnterReminder: Te
            }),
            Ae = !0 === r.conversationHistory?.replaceUserInfo && r.conversationHistory.messages.length > 0,
            Je = (!v || pe || me || fe || ge || ye || we || Ee || ve || _e || Se || ke || Pe || Ie) && !this.config.userInfoDisplayOptions?.disable && !Ae,
            Re = zR(e, {
              deferUserInfoCatalogRerender: this.config.featureFlags?.deferUserInfoCatalogRerender,
              priorMessages: D,
              firstUserInfoContent: ee,
              shouldRenderUserInfo: Je,
              inputs: le,
              modelInfo: this.config.modelInfo
            }),
            Be = 0 === s.turns.length,
            Me = Je && h === ts.xyI.MULTITASK && (!v && Be || Te || Pe);
          let qe = !1;
          if (Je) {
            if (qe = v && !ge, v) {
              const t = [];
              void 0 !== de && t.push(de), me && t.push("request_context_recovery"), fe && t.push("summarization_epoch_advanced"), ge && t.push("missing_after_summarization"), ye && t.push("memory_context_recovery"), we && t.push("memory_withheld_change"), Ee && t.push("local_pr_creation_forge_change"), ve && t.push("omit_cloud_worker_procedure_change"), _e && t.push("project_coordinator_prompting_change"), Se && t.push("prompt_variant_change"), ke && t.push("skill_catalog_placement_change"), Pe && t.push("multitask_reminder_migration"), Ie && t.push("cloud_testing_placement_recovery"), hq.info(e, "agent.user_info.rerendered", {
                reasons: t
              }), TR(e, t, this.config.modelInfo);
            }
            const t = void 0 !== this.config.modelInfo ? ao(this.config.modelInfo) : "Task",
              r = {
                ignoreGptPersistenceInstructions: bm(this.config.modelInfo),
                modelInfo: this.config.modelInfo
              };
            let n;
            if (void 0 !== this.config.getNamedAgentSelfDocument) try {
              n = rE(await this.config.getNamedAgentSelfDocument());
            } catch (t) {
              hq.warn(e, "agent.named_agent_self_document.load_failed", {
                error: t
              }), n = function (e) {
                if (void 0 !== e) return eE.exec(e)?.[0];
              }(ee);
            }
            let s = ub({
              cursorRules: q,
              agentSkills: b.agentSkills,
              env: b.env,
              gitRepos: b.gitRepos,
              gitRepoInfoComplete: b.gitRepoInfoComplete,
              cloudRule: b.cloudRule,
              mode: h,
              isRootProject: m,
              omitCloudWorkerProcedure: f,
              useProjectCoordinatorPrompting: y,
              dsv3: j,
              displayOptions: this.config.userInfoDisplayOptions,
              mcpInfoComplete: b.mcpInfoComplete,
              mcpInstructions: b.mcpInstructions,
              mcpFileSystemOptions: b.mcpFileSystemOptions,
              mcpMetaToolOptions: Z,
              userIntentSummary: b.userIntentSummary,
              featureFlags: this.config.featureFlags,
              enableFilterEditToolsInAskMode: this.config.enableFilterEditToolsInAskMode,
              skipMcpInstructions: (b.mcpFileSystemOptions?.enabled ?? !1) || (Z?.enabled ?? !1),
              hooksAdditionalContext: b.hooksAdditionalContext,
              automationInstructions: this.config.automationInstructions,
              ...(!1 !== this.config.enableTerminalFiles && {
                terminalsFolder: b.env?.terminalsFolder
              }),
              ...Kw(this.config, b.env),
              designatedBranches: this.config.designatedBranches,
              startedAsNewProject: this.config.startedAsNewProject,
              newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
              branchPrefix: this.config.branchPrefix,
              branchSuffix: this.config.branchSuffix,
              preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
              toolInfo: x,
              browserTools: _s(o),
              agentType: this.config.agentType,
              backgroundAgentSource: this.config.backgroundAgentSource,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent,
              isSlackV1_5: this.config.isSlackV1_5,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              memoryContextBlock: se,
              teammatesContextBlock: this.config.getUserInfoTeammatesContext?.(),
              availableSecretsDescription: le.availableSecretsDescription,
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
              return `<system_reminder>\n${Cw(e, t)}\n</system_reminder>`;
            }(t, r)}`), U.push({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  requestContextCompleteness: X,
                  userInfoSummarizationEpoch: he,
                  ...(void 0 !== ie && {
                    userInfoTeamRulesFingerprint: ie
                  }),
                  ...(void 0 !== ce && {
                    userInfoAgentSkillsFingerprint: ce
                  }),
                  ...(void 0 !== te && {
                    userInfoMemoryContextResolved: te
                  }),
                  ...(void 0 !== re && {
                    userInfoMemoryWithheld: re
                  }),
                  omitCloudWorkerProcedure: f,
                  useProjectCoordinatorPrompting: y,
                  ...(void 0 !== be && {
                    userInfoPromptVariant: be
                  }),
                  ...(void 0 !== ae && {
                    userInfoSkillCatalogToolName: ae
                  }),
                  ...(void 0 !== N && {
                    composer2CloudTestingSectionsPlacement: N
                  })
                }
              }
            });
          }
          const Oe = qe ? D.slice(1) : D,
            De = Rq(r.conversationHistory, s.getPrivacyMode()),
            Ne = void 0 === r.trailingConversationHistory ? [] : Rq(r.trailingConversationHistory, s.getPrivacyMode(), function (e) {
              const t = new Set();
              for (const r of e) if ("assistant" === r.role && Array.isArray(r.content)) for (const e of r.content) "tool-call" === e.type && t.add(e.toolCallId);
              return t;
            }([...De, ...Oe])),
            Ue = function (e, t, r, n) {
              const s = e.getRawPendingMessages();
              if (0 === s.length) return [];
              const o = [],
                i = Object.fromEntries(t.map(e => [e.name, e])),
                a = new Map(r?.resolutions.map(e => [e.toolCallId, e]) ?? []),
                c = s.flatMap(e => {
                  try {
                    return [JSON.parse(e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED))];
                  } catch {
                    return [];
                  }
                }),
                l = pB(c),
                u = new Set(l.values());
              for (const e of c) {
                if (u.has(e)) continue;
                if (o.push(e), "assistant" !== e.role || !Array.isArray(e.content)) continue;
                const t = Bq(e);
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
                  const d = Nq(u.toolName, i),
                    p = Dq({
                      resolution: a.get(u.toolCallId),
                      terminalsFolder: n
                    }),
                    m = p?.result ?? Oq({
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
              return (0, g.hr)(o, e.getPrivacyMode());
            }(s, nr(I.getToolExecutionSet()), r.interruptedPendingToolCallResolutions, b.env?.terminalsFolder);
          n.clearMessages(), n.appendMessages((0, g.hr)(U, s.getPrivacyMode())), n.appendMessages([...De, ...Oe, ...Ue, ...Ne]), bq.histogram(e, performance.now() - M), Kk(p), w && (await this.interactionListener.sendUpdate(e, iI.P.userMessageAppended(p)));
          const Fe = performance.now(),
            $e = await s.createAgentTurn(e, (0, Ze.Pj2)(p, g.P$.UNSAFE_ALWAYS_ALLOWED), b, this.config, this.resourceAccessor, {
              additionalUserTurnSystemReminder: _b(G ?? "", Re ?? "") || void 0,
              ...(P && {
                isProjectKickoff: !0
              }),
              ...T,
              recordRoutedModelDisplayName: !0
            });
          fq(B, p), s.settleRecordedAskQuestions(e, B, R);
          const Le = this.config.preTurnAssistantNotice?.trim() ?? "";
          "" !== Le && (await $e.recordText(e, `${Le}\n\n`)), s.setMode(h), Sq.histogram(e, performance.now() - Fe, {
            overlap_pre_turn_state_snapshot: !0 === this.config.featureFlags?.overlapPreTurnStateSnapshot ? "true" : "false"
          }), e.get(O.zo)?.("createTurnMs", performance.now() - Fe);
          const je = performance.now();
          let Ge;
          if (this.config.immediatelyUpdateStateOnNewTurn) {
            const t = async () => {
              const t = await s.computeNewStructure(e);
              c && (await c(e, t));
            };
            if (this.config.fireAndForgetCheckpoints) t().catch(t => {
              hq.error(e, "Failed to persist checkpoint for new turn", {
                error: t
              });
            });else if ("overlap_model_step" === u) {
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
              n.catch(() => {}), Ge = {
                join: o,
                startedAtMs: e,
                timing: r,
                recordOutcome: d
              };
            } else {
              const r = performance.now();
              let n = !0;
              try {
                await t(), n = !1;
              } finally {
                "blocking" === u && gq(e, d, {
                  applied: !1,
                  checkpointMs: performance.now() - r,
                  joinWaitMs: 0,
                  failed: n
                });
              }
            }
          }
          return kq.histogram(e, performance.now() - je), {
            turn: $e,
            mergedMcpTools: k,
            requestContext: b,
            requestContextProvenance: S,
            deferredInitialCheckpoint: Ge
          };
        }
        async handle(e, t, r, n, s, o, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = pq(a, (0, d.VI)(e.withName("UserMessageActionHandler.handle")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await oI(c, n, o));
            const l = performance.now(),
              {
                turn: u,
                mergedMcpTools: p,
                requestContext: m
              } = await this.initializeConversation(c, {
                action: t,
                rootPromptExecutor: r,
                stateHandler: n,
                mcpTools: s,
                maxPrependedUserMessages: i.maxPrependedUserMessages ?? 5,
                forcePrependedUserMessages: i.forcePrependedUserMessages ?? !1,
                onStateUpdate: o
              });
            return wq(c, performance.now() - l), await this.runTurnLoop(c, r, n, u, this.config.toolsGenerator, p, m.repositoryInfo, m, o), await n.computeNewStructure(c);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            mq(a);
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
          return wq(e, performance.now() - l), u;
        }
        async handleSingleStep(e, t, r, n, s, o, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = pq(a, (0, d.VI)(e.withName("UserMessageActionHandler.handleSingleStep")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await oI(c, n, o));
            const {
                turn: l,
                mergedMcpTools: u,
                requestContext: p
              } = await this.initAndMeasure(c, t, r, n, s, i, o),
              {
                hasToolCall: m
              } = await this.runSingleStep(c, r, n, l, this.config.toolsGenerator, u, p.repositoryInfo, p, o);
            return {
              state: await n.computeNewStructure(c),
              hasToolCall: m
            };
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            mq(a);
          }
        }
        async handleModelStep(e, t, r, n, s, o, i = {}) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = pq(a, (0, d.VI)(e.withName("UserMessageActionHandler.handleModelStep")), !1).ctx;
            "suppress" !== i.pausedGoalReactivation && (await oI(c, n, o));
            const {
                turn: l,
                mergedMcpTools: u,
                requestContext: p,
                requestContextProvenance: m,
                deferredInitialCheckpoint: h
              } = await this.initAndMeasure(c, t, r, n, s, i, o, this.config.initialCheckpointMode, this.config.recordInitialCheckpointOutcome),
              f = void 0 === h ? o : async (e, t) => {
                await h.join(), await o(e, t);
              },
              {
                toolCallDescriptors: g,
                splitStepData: y
              } = await (async () => {
                try {
                  return await this.runModelStep(c, r, n, l, this.config.toolsGenerator, u, p.repositoryInfo, p, f);
                } finally {
                  if (void 0 !== h) {
                    let e = !0;
                    try {
                      await h.join(), e = !1;
                    } finally {
                      const t = performance.now();
                      gq(c, h.recordOutcome, {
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
              state: await n.computeNewStructure(c),
              toolCallDescriptors: g,
              splitStepData: {
                ...y,
                requestContextProvenance: m
              }
            };
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            mq(a);
          }
        }
      }
      nt.Yj().trim().min(4).max(50).regex(/^is [^\r\n<>]+$/);
      const Fq = (0, u.h)("@anysphere/agent:progress-update-reminder-middleware"),
        $q = "<system_reminder>\n  IMPORTANT: Provide a status update of what you are doing.\n</system_reminder>",
        Lq = new Set(["reasoning", "redacted-reasoning", "reasoning-signature"]);
      function jq(e) {
        const t = function (e) {
          if ("user" === e.role) {
            if ("string" == typeof e.content) return e.content;
            if (Array.isArray(e.content)) return e.content.filter(e => "text" === e.type && "text" in e && "string" == typeof e.text).map(e => e.text).join("");
          }
        }(e);
        return t?.includes($q) ?? !1;
      }
      function Gq(e) {
        return "assistant" === e.role && ("string" == typeof e.content ? e.content.trim().length > 0 : !!Array.isArray(e.content) && e.content.some(e => "text" === e.type && (e.text?.trim().length ?? 0) > 0));
      }
      function zq(e) {
        return "assistant" === e.role && Array.isArray(e.content) ? e.content.filter(e => "tool-call" === e.type).length : 0;
      }
      function Hq(e) {
        return "tool" === e.role && Array.isArray(e.content) ? e.content.filter(e => "tool-result" === e.type).length : 0;
      }
      function Wq(e) {
        return "assistant" === e.role && ("string" == typeof e.content ? 0 === e.content.trim().length : !Array.isArray(e.content) || 0 === e.content.length || e.content.every(e => Lq.has(e.type)));
      }
      class Kq extends l.uo {
        constructor(e, t) {
          super(e), this.threshold = t;
        }
        stream(e, t, r, n) {
          const s = this.innerExecutor.getMessages(),
            o = s.at(-1);
          if (void 0 !== o && jq(o)) return this.innerExecutor.stream(e, t, r, n);
          const i = function (e) {
            let t = 0;
            for (let r = e.length - 1; r >= 0; r--) {
              const n = e[r];
              if ("user" === n.role) {
                if (jq(n)) break;
                break;
              }
              if ("system" === n.role) break;
              if ("tool" !== n.role) {
                if ("assistant" === n.role) {
                  if (Gq(n)) break;
                  const e = zq(n);
                  if (e > 0) {
                    t += e;
                    continue;
                  }
                  if (Wq(n)) continue;
                  break;
                }
              } else t += Hq(n);
            }
            return t;
          }(s);
          return i > this.threshold && (Fq.info(e, "[progress-update-reminder] injecting progress update reminder", {
            consecutiveToolCallsAndResults: i,
            threshold: this.threshold,
            messageCount: s.length
          }), this.innerExecutor.appendMessages({
            role: "user",
            content: $q,
            providerOptions: {
              cursor: {
                progressUpdateReminder: !0
              }
            }
          })), this.innerExecutor.stream(e, t, r, n);
        }
      }