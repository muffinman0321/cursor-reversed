class npe {
        constructor(e, t, r, n, s) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = s;
        }
        async handle(e, t, r, n, s, o) {
          const i = t.shellCommand;
          if (!i) throw new Error("Shell command is required");
          const a = i.command,
            c = await n.createShellTurn(e, i);
          let l = bt("", Ye.CODE, "stdout", t._privacyMode),
            u = bt("", Ye.CODE, "stderr", t._privacyMode),
            d = bt("", Ye.CODE, "combinedOutput", t._privacyMode),
            p = 0;
          const m = this.resourceAccessor.get(DG.wve),
            h = !!t.execId,
            f = function (e, t) {
              return {
                command: bt("", Ye.CODE, "command", e),
                workingDirectory: bt("", Ye.PATH, "working_directory", e),
                timeout: 0,
                toolCallId: "",
                simpleCommands: [],
                hasInputRedirect: !1,
                hasOutputRedirect: !1,
                parsingResult: void 0,
                requestedSandboxPolicy: void 0,
                fileOutputThresholdBytes: void 0,
                isBackground: !1,
                skipApproval: !1,
                timeoutBehavior: 0,
                hardTimeout: void 0,
                description: void 0,
                classifierResult: void 0,
                closeStdin: !1,
                outputNotification: void 0,
                smartModeApproval: void 0,
                hookApprovalRequirement: void 0,
                conversationId: void 0,
                adminCommandDenylist: [],
                requestId: void 0,
                secretScopeId: void 0,
                ...t,
                _privacyMode: e
              };
            }(t._privacyMode, {
              command: a,
              parsingResult: (g = t._privacyMode, y = {}, {
                parsingFailed: !1,
                executableCommands: [],
                hasRedirects: !1,
                hasCommandSubstitution: !1,
                allRedirectsAreDevNull: void 0,
                redirects: [],
                ...y,
                _privacyMode: g
              }),
              skipApproval: !0,
              conversationId: h ? void 0 : bd(e)
            });
          var g, y;
          const w = m.execute(e, zB(f, Xe.UNSAFE_ALWAYS_ALLOWED), {
            execId: t.execId
          });
          try {
            for await (const r of w) {
              const n = mD(r, t._privacyMode);
              switch (n.event.case) {
                case "start":
                  h || (await this.interactionListener.sendUpdate(e, dne.shellOutputDelta(n._privacyMode, {
                    case: "start",
                    value: lD(n._privacyMode, {
                      sandboxPolicy: n.event.value.sandboxPolicy,
                      command: a
                    })
                  })));
                  break;
                case "stdout":
                  {
                    const t = n.event.value.data.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED);
                    l = l.safeTransform(e => e + t), d = d.safeTransform(e => e + t), h || (await this.interactionListener.sendUpdate(e, dne.shellOutputDelta(n._privacyMode, {
                      case: "stdout",
                      value: eD(n._privacyMode, {
                        data: n.event.value.data
                      })
                    })));
                    break;
                  }
                case "stderr":
                  {
                    const t = n.event.value.data.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED);
                    u = u.safeTransform(e => e + t), d = d.safeTransform(e => e + t), h || (await this.interactionListener.sendUpdate(e, dne.shellOutputDelta(n._privacyMode, {
                      case: "stderr",
                      value: nD(n._privacyMode, {
                        data: n.event.value.data
                      })
                    })));
                    break;
                  }
                case "exit":
                  p = 0 | n.event.value.code, h || (await this.interactionListener.sendUpdate(e, dne.shellOutputDelta(n._privacyMode, {
                    case: "exit",
                    value: iD(n._privacyMode, {
                      code: n.event.value.code,
                      aborted: n.event.value.aborted
                    })
                  })));
              }
            }
          } catch (t) {
            rpe.error(e, "Shell command action handler error", t);
          }
          c.recordShellOutput(function (e, t) {
            return {
              stdout: bt("", Ye.CODE, "stdout", e),
              stderr: bt("", Ye.CODE, "stderr", e),
              exitCode: 0,
              ...t,
              _privacyMode: e
            };
          }(t._privacyMode, {
            stdout: l,
            stderr: u,
            exitCode: p
          }));
          const v = crypto.randomUUID();
          let _ = `Run the following command: ${a.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)}`;
          n.isDsv3() && (_ = `<user_query>\n${_}\n</user_query>`);
          const b = {
              role: "user",
              content: [{
                type: "text",
                text: _
              }]
            },
            S = n.isDsv3() ? "run_terminal_cmd" : "Shell",
            k = {
              role: "assistant",
              content: [{
                type: "tool-call",
                toolCallId: v,
                toolName: S,
                args: {
                  command: a.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
                }
              }]
            },
            x = {
              role: "tool",
              id: v,
              content: [{
                type: "tool-result",
                toolCallId: v,
                toolName: S,
                result: n.isDsv3() ? zK({
                  combinedOutput: d.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED),
                  exitCode: p,
                  command: a.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
                }, a.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)) : UK({
                  combinedOutput: d.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED),
                  exitCode: p
                })
              }]
            };
          if (0 === r.getMessages().length) {
            const t = await T8(e, void 0, this.resourceAccessor, K9(this.config)),
              o = D9(t, this.config.nonFileRules, this.config.featureFlags),
              i = n.mode ?? L.xyI.AGENT,
              a = this.config.toolsGenerator({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: s,
                repositoryInfos: t.repositoryInfo,
                blobStore: n.getBlobStore(),
                mode: i,
                loggingContext: e,
                requestContext: t,
                fileOperationLockManager: new Yre(),
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            if (r.appendMessages(Dt([{
              role: "system",
              content: this.config.systemPromptGenerator({
                requestContext: t,
                cursorRules: o,
                env: t.env,
                browserTools: BH(s),
                cloudRule: t.cloudRule ?? void 0,
                mode: i
              }, a)
            }], n.getPrivacyMode())), !this.config.userInfoDisplayOptions?.disable) {
              const c = await lX(e, n),
                l = O9({
                  modelInfo: this.config.modelInfo,
                  enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection,
                  backgroundAgentSource: this.config.backgroundAgentSource,
                  agentType: this.config.agentType,
                  enableCloudTesting: this.config.enableCloudTesting,
                  featureFlags: this.config.featureFlags,
                  namedAgentSessionKind: this.config.namedAgentSessionKind,
                  isCloudMetaAgentParent: this.config.isCloudMetaAgentParent
                }),
                u = this.config.getUserInfoPromptVariant?.(),
                d = this.config.userInfoDisplayOptions?.skillCatalogToolName,
                p = x2(t.mcpMetaToolOptions, s, a);
              r.appendMessages(Dt([{
                role: "user",
                content: dee({
                  cursorRules: o,
                  agentSkills: t.agentSkills,
                  env: t.env,
                  gitRepos: t.gitRepos,
                  gitRepoInfoComplete: t.gitRepoInfoComplete,
                  cloudRule: t.cloudRule ?? void 0,
                  mode: i,
                  isRootProject: c,
                  dsv3: n.isDsv3(),
                  displayOptions: this.config.userInfoDisplayOptions,
                  mcpInfoComplete: t.mcpInfoComplete,
                  mcpInstructions: t.mcpInstructions,
                  mcpFileSystemOptions: t.mcpFileSystemOptions,
                  mcpMetaToolOptions: p,
                  userIntentSummary: t.userIntentSummary,
                  featureFlags: this.config.featureFlags,
                  enableFilterEditToolsInAskMode: this.config.enableFilterEditToolsInAskMode,
                  skipMcpInstructions: (t.mcpFileSystemOptions?.enabled ?? !1) || (p?.enabled ?? !1),
                  hooksAdditionalContext: t.hooksAdditionalContext,
                  automationInstructions: this.config.automationInstructions,
                  ...(!1 !== this.config.enableTerminalFiles && {
                    terminalsFolder: t.env?.terminalsFolder
                  }),
                  ...V9(this.config, t.env),
                  designatedBranches: this.config.designatedBranches,
                  startedAsNewProject: this.config.startedAsNewProject,
                  newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
                  branchPrefix: this.config.branchPrefix,
                  branchSuffix: this.config.branchSuffix,
                  preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
                  toolInfo: r6(a),
                  browserTools: BH(s),
                  agentType: this.config.agentType,
                  backgroundAgentSource: this.config.backgroundAgentSource,
                  isSlackV1_5: this.config.isSlackV1_5,
                  namedAgentSessionKind: this.config.namedAgentSessionKind,
                  enableCloudTesting: this.config.enableCloudTesting,
                  useLocalAgentPrompting: this.config.useLocalAgentPrompting,
                  isRepoless: this.config.isRepoless,
                  repolessPromptVariant: this.config.repolessPromptVariant,
                  modelInfo: this.config.modelInfo,
                  agentTokenLimit: this.config.agentTokenLimit,
                  enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection
                }),
                ...((void 0 !== l || void 0 !== u || void 0 !== d) && {
                  providerOptions: {
                    cursor: {
                      ...(void 0 !== l && {
                        composer2CloudTestingSectionsPlacement: l
                      }),
                      ...(void 0 !== u && {
                        userInfoPromptVariant: u
                      }),
                      ...(void 0 !== d && {
                        userInfoSkillCatalogToolName: d
                      })
                    }
                  }
                })
              }], n.getPrivacyMode()));
            }
          }
          return r.appendMessages(Dt([b, k, x], n.getPrivacyMode())), await n.computeNewStructure(e);
        }
      }
      class spe {
        constructor(e) {
          this.userMessageActionHandler = e;
        }
        getUserMessageActionHandler() {
          return this.userMessageActionHandler;
        }
        async handle(e, t, r, n, s, o) {
          return await this.userMessageActionHandler.handle(e, ipe(t), r, n, s, o, ope(t));
        }
        async handleSingleStep(e, t, r, n, s, o) {
          return await this.userMessageActionHandler.handleSingleStep(e, ipe(t), r, n, s, o, ope(t));
        }
        async handleModelStep(e, t, r, n, s, o) {
          return await this.userMessageActionHandler.handleModelStep(e, ipe(t), r, n, s, o, ope(t));
        }
      }
      function ope(e) {
        return {
          forcePrependedUserMessages: !0,
          maxPrependedUserMessages: e.notifications.length
        };
      }
      function ipe(e) {
        for (const t of e.notifications) Kre(t);
        const t = e.notifications.at(-1);
        if (void 0 === t) throw new Error("Subscription notification action requires at least one notification");
        return lL(e._privacyMode, {
          userMessage: t,
          prependUserMessages: e.notifications.slice(0, -1),
          requestContext: e.requestContext,
          sendToInteractionListener: e.sendToInteractionListener
        });
      }
      const ape = (0, pe.h)("@anysphere/agent:summarize");
      class cpe {
        constructor(e, t, r, n, s) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.orchestrator = n, this.conversationActionReceiver = s;
        }
        async handle(e, t, r, n, s, o) {
          if (!(r.getMessages().length > 0)) return await n.computeNewStructure(e);
          if (!r.getMessages().some(e => "system" === e.role)) {
            const t = await T8(e, void 0, this.resourceAccessor, K9(this.config)),
              s = this.config.toolsGenerator({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: [],
                repositoryInfos: t.repositoryInfo,
                blobStore: n.getBlobStore(),
                mode: n.mode ?? L.xyI.AGENT,
                loggingContext: e,
                requestContext: t,
                fileOperationLockManager: new Yre(),
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            r.appendMessages(Dt([{
              role: "system",
              content: this.config.systemPromptGenerator({
                cursorRules: [],
                mode: n.mode ?? L.xyI.AGENT
              }, s)
            }], n.getPrivacyMode()));
          }
          const i = await T8(e, void 0, this.resourceAccessor, K9(this.config)),
            a = void 0 !== this.config.automationInstructions ? z9(r.getMessages()) : void 0;
          if ("threshold" === this.config.summarizeActionMode) return await this.launchThresholdShapedSummary(e, n, r, s, i, a);
          const c = await this.orchestrator.handleSummarization(e, n, r, this.interactionListener, this.config, i, {
            fullSummarization: !0,
            backgroundSummarizationMode: Fe.WaitForCompletion,
            triggerReason: "force_option",
            resourceAccessor: this.resourceAccessor,
            automationTriggerContext: a
          });
          if (!c) throw new Error("No summary generated, even though background summarization mode is WaitForCompletion");
          var l, u;
          n.setSummary((l = n.getPrivacyMode(), u = {
            summary: c
          }, {
            summary: bt("", Ye.CODE, "summary", l),
            ...u,
            _privacyMode: l
          })), await this.interactionListener.sendUpdate(e, dne.summary(c)), this.config.summarizeActionClearTurns && (await n.clearTurns());
          const d = r.getMessages(),
            p = function (e) {
              let t = 0;
              for (const r of e) "user" === r.role && !0 === r.providerOptions?.cursor?.isSummary && (t += Qp(r).length);
              return t;
            }(d),
            m = function (e) {
              const {
                conversation: t
              } = Kie(qt(e, Xe.UNSAFE_ALWAYS_ALLOWED));
              return t.reduce((e, t) => e + t.length, 0);
            }(d),
            h = n.tokenDetails.breakdown,
            f = void 0 !== h ? A$(h, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0,
            g = Hie({
              previousUsedTokens: n.tokenDetails.usedTokens,
              previousSnapshot: f,
              newSummarizedConversationCharCount: p,
              newConversationCharCount: m,
              messagesEstimate: Xp(d)
            }),
            y = void 0 !== f ? P$(function (e) {
              if (!tae(e.previousSnapshot)) return e.previousSnapshot;
              const t = eae(e.previousSnapshot),
                r = Zie(t, Xie(t), e.newSummarizedConversationCharCount),
                n = rae(r),
                s = iae(e.totalUsedTokens);
              return n > s ? e.previousSnapshot : nae({
                resolved: r,
                conversationCharCount: e.newConversationCharCount,
                conversationEstimatedTokens: s - n,
                totalUsedTokens: e.totalUsedTokens,
                maxTokens: e.maxTokens
              });
            }({
              previousSnapshot: f,
              newSummarizedConversationCharCount: p,
              newConversationCharCount: m,
              totalUsedTokens: g,
              maxTokens: n.tokenDetails.maxTokens
            }), n.getPrivacyMode()) : h;
          if (n.setTokenDetails(q$(n.getPrivacyMode(), {
            usedTokens: g,
            maxTokens: n.tokenDetails.maxTokens,
            breakdown: y,
            promptContextUsageTree: n.tokenDetails.promptContextUsageTree
          })), o) if (this.config.fireAndForgetCheckpoints) n.computeNewStructure(e).then(async t => {
            await o(e, t);
          }).catch(t => {
            ape.error(e, "Failed to persist summarization checkpoint", {
              error: t
            });
          });else {
            const t = await n.computeNewStructure(e);
            await o(e, t);
          }
          return await n.computeNewStructure(e);
        }
        async launchThresholdShapedSummary(e, t, r, n, s, o) {
          const {
              tools: i,
              extraT: a,
              descriptionProps: c
            } = await yce({
              ctx: e,
              config: this.config,
              toolsGenerator: this.config.toolsGenerator,
              resourceAccessor: this.resourceAccessor,
              stateHandler: t,
              mode: t.mode ?? L.xyI.AGENT,
              mcpTools: n,
              repositoryInfos: s.repositoryInfo,
              requestContext: s,
              fileOperationLockManager: new Yre(),
              contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
            }),
            l = {
              triggerReason: "idle_timer",
              currentInvocationId: t.lastStepInvocationId,
              resourceAccessor: this.resourceAccessor,
              automationTriggerContext: o,
              tools: i,
              extraT: a,
              descriptionProps: c
            };
          await this.orchestrator.handleSummarization(e.withDetached(), t, r, this.interactionListener, this.config, s, {
            ...l,
            backgroundSummarizationMode: Fe.Background
          });
          const u = t.backgroundSummarizationPromiseInfo,
            d = t.backgroundSummarizationCancellationToken;
          if (null === u || null === d) return await t.computeNewStructure(e);
          const p = await (m = u.promise, h = e.signal, h.aborted ? Promise.resolve(void 0) : new Promise(e => {
            const t = () => e(void 0);
            h.addEventListener("abort", t, {
              once: !0
            }), m.then(e, () => e(void 0)).finally(() => {
              h.removeEventListener("abort", t);
            });
          }));
          var m, h;
          return void 0 !== p && !0 !== p.hadError && t.backgroundSummarizationPromiseInfo === u ? (await this.orchestrator.handleSummarization(e, t, r, this.interactionListener, this.config, s, {
            ...l,
            backgroundSummarizationMode: Fe.WaitForCompletionIfStarted
          }), await t.computeNewStructure(e)) : (u.promise.catch(t => {
            ape.error(e, "Idle background summarization failed", {
              error: t,
              model: u.modelId
            });
          }).finally(() => {
            d.cancelled = !0, d.onCancelled?.();
          }), await t.computeNewStructure(e));
        }
      }
      function lpe(e) {
        const t = new Map();
        for (const r of e) if ("tool" === r.role) for (const e of r.content) "tool-result" === e.type && t.set(e.toolCallId, r);
        return t;
      }
      var upe = function (e, t, r) {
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
        dpe = function (e) {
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
      class ppe extends Kle {
        constructor() {
          super(...arguments), this.actionClass = "ResumeActionHandler", this.emptyResponseRetryAction = "ok_resume_action";
        }
        async executePendingToolCalls(e, t, r, n, s, o) {
          const i = r.getRawPendingMessages();
          if (0 === i.length) return !1;
          if (0 === r.turns.length) return !1;
          const a = r.turns[r.turns.length - 1],
            c = await a.get(e);
          if (!(c instanceof Hre)) throw new Error("Expected last turn to be an agent turn");
          const l = new RW(yG(this.interactionListener, r.getPrivacyMode()), c, o, void 0, this.config.thinkingStyle, Fp(this.config)),
            u = (await c.userMessage.get(e)).mode,
            d = new Yre(),
            p = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: r,
              agentSessionId: this.config.agentSessionId,
              mcpTools: n,
              repositoryInfos: s.repositoryInfo,
              blobStore: r.getBlobStore(),
              mode: u,
              loggingContext: e,
              requestContext: s,
              fileOperationLockManager: d,
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            m = function (e) {
              const t = e.findLastIndex(e => "assistant" === e.role);
              if (-1 === t) return;
              const r = e[t];
              return {
                messages: e.slice(0, t + 1),
                lastMessage: r,
                completedToolResults: lpe(e.slice(t + 1))
              };
            }(i.map(e => JSON.parse(e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED))));
          if (void 0 === m) throw new Error("No assistant message to resume from");
          const {
              messages: h,
              lastMessage: f,
              completedToolResults: g
            } = m,
            y = function (e) {
              const t = e.providerOptions?.cursor?.pendingToolExecutionContracts,
                r = new Map();
              if (null == t || "object" != typeof t) return r;
              for (const [e, n] of Object.entries(t)) {
                const t = Use(n);
                void 0 !== t && t.toolCallId === e && r.set(e, t);
              }
              return r;
            }(f),
            {
              allowedToolNames: w,
              admittedEffectiveToolNames: v
            } = function (e) {
              const t = new Set();
              let r;
              for (const n of e.contracts) {
                r ??= new Set(n.allowedToolNames);
                for (const e of n.allowedToolNames) r.add(e);
                t.add(n.outerToolName), void 0 !== n.effectiveToolName && r.has(n.outerToolName) && t.add(n.effectiveToolName);
              }
              return {
                allowedToolNames: r,
                admittedEffectiveToolNames: t
              };
            }({
              contracts: y.values()
            }),
            _ = p.getStaticTools(),
            b = void 0 === w ? _ : _.filter(e => w.has(e.name) || v.has(e.name)),
            S = p.getToolExecutionSet(b),
            k = Sz(S),
            x = kz(S),
            E = _se(k),
            I = {
              allTools: Pz(k),
              blobStore: r.getBlobStore()
            },
            T = async e => {
              const t = [];
              if (Array.isArray(f.content)) for (const n of f.content) {
                if ("tool-call" !== n.type) continue;
                const o = g.get(n.toolCallId);
                if (void 0 !== o) {
                  t.push(Promise.resolve(o));
                  continue;
                }
                const i = y.get(n.toolCallId),
                  a = $se({
                    toolCallId: n.toolCallId,
                    toolName: n.toolName,
                    args: n.args,
                    contract: i,
                    toolExecutionSet: S
                  }),
                  c = a.effectiveNativeToolCall?.toolName ?? a.toolName,
                  u = E[c];
                if (void 0 !== i && void 0 !== u) {
                  const e = jse({
                    contract: i,
                    tool: u,
                    descriptor: a,
                    directDynamicToolNames: x
                  });
                  if (!e.ok) {
                    t.push(Promise.resolve(Gse(a, e.reason)));
                    continue;
                  }
                }
                const d = !0 === this.config.featureFlags?.enableAgentStoreConflictNotices;
                t.push(Ase("TASK" === u?.toolIdentifier ? e.with(DG.TIN, {
                  toolCallId: n.toolCallId
                }) : e, a, E, l, {
                  repositoryInfos: s.repositoryInfo,
                  stateHandler: r,
                  workspacePaths: s.env?.workspacePaths,
                  enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                  enableAgentStoreConflictNoticeCollector: d,
                  enableAgentStoreConflictNotices: d,
                  writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                  onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                  contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
                }, async () => {}, I, void 0, void 0, x));
              }
              return Promise.all(t);
            },
            C = await (t.runWithToolCallEventRecorder?.(e, T) ?? T(e));
          return h.push(...C), vie(e) && wie(h), c.appendPromptMessages(Dt(h, r.getPrivacyMode())), !0;
        }
        async handle(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = upe(i, (0, Ju.VI)(e.withName("ResumeActionHandler.handle")), !1),
              c = a.ctx,
              l = id(c);
            a.span.setAttribute("invocationId", l);
            const u = await T8(c, t.requestContext ? xM(t.requestContext, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, K9(this.config)),
              d = this.mergeRequestContextTools(s, u.tools);
            if ((await this.executePendingToolCalls(c, r, n, d, u, l)) && (await o(c, await n.computeNewStructure(c)), c.signal.throwIfAborted()), 0 === n.turns.length) return await n.computeNewStructure(c);
            const p = n.turns[n.turns.length - 1],
              m = await p.get(c);
            if (!(m instanceof Hre)) throw new Error("Expected last turn to be an agent turn");
            const h = m;
            return await this.runTurnLoop(c, r, n, h, this.config.toolsGenerator, d, u.repositoryInfo, u, o), await n.computeNewStructure(c);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            dpe(i);
          }
        }
        async setupResumeStep(e, t, r, n, s, o) {
          const i = id(e),
            {
              requestContext: a,
              provenance: c
            } = await I8({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? xM(t.requestContext, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: K9(this.config)
            }),
            l = this.mergeRequestContextTools(s, a.tools);
          if ((await this.executePendingToolCalls(e, r, n, l, a, i)) && (await o(e, await n.computeNewStructure(e)), e.signal.throwIfAborted()), 0 === n.turns.length) return {
            noTurns: !0
          };
          const u = n.turns[n.turns.length - 1],
            d = await u.get(e);
          if (!(d instanceof Hre)) throw new Error("Expected last turn to be an agent turn");
          return {
            turn: d,
            mergedMcpTools: l,
            requestContext: a,
            requestContextProvenance: c
          };
        }
        async handleSingleStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = upe(i, (0, Ju.VI)(e.withName("ResumeActionHandler.handleSingleStep")), !1),
              c = a.ctx;
            a.span.setAttribute("invocationId", id(c));
            const l = await this.setupResumeStep(c, t, r, n, s, o);
            if ("noTurns" in l) return {
              state: await n.computeNewStructure(c),
              hasToolCall: !1
            };
            const {
                turn: u,
                mergedMcpTools: d,
                requestContext: p
              } = l,
              {
                hasToolCall: m
              } = await this.runSingleStep(c, r, n, u, this.config.toolsGenerator, d, p.repositoryInfo, p, o);
            return {
              state: await n.computeNewStructure(c),
              hasToolCall: m
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            dpe(i);
          }
        }
        async handleModelStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = upe(i, (0, Ju.VI)(e.withName("ResumeActionHandler.handleModelStep")), !1),
              c = a.ctx;
            a.span.setAttribute("invocationId", id(c));
            const l = await this.setupResumeStep(c, t, r, n, s, o);
            if ("noTurns" in l) return {
              state: await n.computeNewStructure(c),
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
            const {
                turn: u,
                mergedMcpTools: d,
                requestContext: p,
                requestContextProvenance: m
              } = l,
              {
                toolCallDescriptors: h,
                splitStepData: f
              } = await this.runModelStep(c, r, n, u, this.config.toolsGenerator, d, p.repositoryInfo, p, o);
            return {
              state: await n.computeNewStructure(c),
              toolCallDescriptors: h,
              splitStepData: {
                ...f,
                requestContextProvenance: m
              }
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            dpe(i);
          }
        }
      }
      const mpe = "Preferred pull request host:",
        hpe = "Pull request forge (Creation Provider):";
      ["Cursor can open new pull requests on either:", "- GitHub, with the `gh` CLI (`gh pr create`)", "- Cursor Origin (Cursor's own pull-request host — not the git remote named `origin`), with the `origin` CLI (`origin pr create`)", "Prefer `gh` or `origin` over `gt`. If you use `gt`, you MUST pass `--github` or `--origin` for the intended host."].join("\n");
      const fpe = new Map();
      function gpe(e) {
        if (fpe.has(e) || fpe.size < 100) return;
        const t = fpe.keys().next().value;
        void 0 !== t && fpe.delete(t);
      }
      function ype(e, t) {
        if (0 === t.length) return;
        const r = fpe.get(e);
        if (void 0 === r) return gpe(e), void fpe.set(e, t.slice(-2e4));
        fpe.set(e, `${r}${t}`.slice(-2e4));
      }
      function wpe(e) {
        fpe.delete(e);
      }
      var vpe = r(12544),
        _pe = r(82590);
      const bpe = /^composer-\d+(?:\.\d+)?(?:-fast)?$/,
        Spe = "cursor-";
      function kpe(e) {
        return "composer-1.5" === e ? _1 : e;
      }
      function xpe(e) {
        return bpe.test(kpe(e));
      }