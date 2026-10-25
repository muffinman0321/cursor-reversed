class uOe {
        constructor(e, t, r, n, o) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = o;
        }
        async handle(e, t, r, n, o, s) {
          const i = t.shellCommand;
          if (!i) throw new Error("Shell command is required");
          const a = i.command,
            l = await n.createShellTurn(e, i);
          let c = br("", Vt.CODE, "stdout", t._privacyMode),
            u = br("", Vt.CODE, "stderr", t._privacyMode),
            d = br("", Vt.CODE, "combinedOutput", t._privacyMode),
            p = 0;
          const h = this.resourceAccessor.get(GW.wve),
            m = !!t.execId,
            f = function (e, t) {
              return {
                command: br("", Vt.CODE, "command", e),
                workingDirectory: br("", Vt.PATH, "working_directory", e),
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
              parsingResult: aU(t._privacyMode, {}),
              skipApproval: !0,
              conversationId: m ? void 0 : em(e)
            }),
            g = h.execute(e, fU(f, Zt.UNSAFE_ALWAYS_ALLOWED), {
              execId: t.execId
            });
          try {
            for await (const r of g) {
              const n = (y = r, {
                _privacyMode: v = t._privacyMode,
                event: LU(y.event, v)
              });
              switch (n.event.case) {
                case "start":
                  m || (await this.interactionListener.sendUpdate(e, Eke.shellOutputDelta(n._privacyMode, {
                    case: "start",
                    value: OU(n._privacyMode, {
                      sandboxPolicy: n.event.value.sandboxPolicy,
                      command: a
                    })
                  })));
                  break;
                case "stdout":
                  {
                    const t = n.event.value.data.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
                    c = c.safeTransform(e => e + t), d = d.safeTransform(e => e + t), m || (await this.interactionListener.sendUpdate(e, Eke.shellOutputDelta(n._privacyMode, {
                      case: "stdout",
                      value: kU(n._privacyMode, {
                        data: n.event.value.data
                      })
                    })));
                    break;
                  }
                case "stderr":
                  {
                    const t = n.event.value.data.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
                    u = u.safeTransform(e => e + t), d = d.safeTransform(e => e + t), m || (await this.interactionListener.sendUpdate(e, Eke.shellOutputDelta(n._privacyMode, {
                      case: "stderr",
                      value: CU(n._privacyMode, {
                        data: n.event.value.data
                      })
                    })));
                    break;
                  }
                case "exit":
                  p = 0 | n.event.value.code, m || (await this.interactionListener.sendUpdate(e, Eke.shellOutputDelta(n._privacyMode, {
                    case: "exit",
                    value: PU(n._privacyMode, {
                      code: n.event.value.code,
                      aborted: n.event.value.aborted
                    })
                  })));
              }
            }
          } catch (t) {
            cOe.error(e, "Shell command action handler error", t);
          }
          var y, v;
          l.recordShellOutput(function (e, t) {
            return {
              stdout: br("", Vt.CODE, "stdout", e),
              stderr: br("", Vt.CODE, "stderr", e),
              exitCode: 0,
              ...t,
              _privacyMode: e
            };
          }(t._privacyMode, {
            stdout: c,
            stderr: u,
            exitCode: p
          }));
          const w = crypto.randomUUID();
          let b = `Run the following command: ${a.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)}`;
          n.isDsv3() && (b = `<user_query>\n${b}\n</user_query>`);
          const _ = {
              role: "user",
              content: [{
                type: "text",
                text: b
              }]
            },
            S = n.isDsv3() ? "run_terminal_cmd" : "Shell",
            x = {
              role: "assistant",
              content: [{
                type: "tool-call",
                toolCallId: w,
                toolName: S,
                args: {
                  command: a.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
                }
              }]
            },
            k = {
              role: "tool",
              id: w,
              content: [{
                type: "tool-result",
                toolCallId: w,
                toolName: S,
                result: n.isDsv3() ? IZ({
                  combinedOutput: d.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
                  exitCode: p,
                  command: a.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
                }, a.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)) : xZ({
                  combinedOutput: d.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
                  exitCode: p
                })
              }]
            };
          if (0 === r.getMessages().length) {
            const t = await jwe(e, void 0, this.resourceAccessor, uwe(this.config)),
              s = Xve(t, this.config.nonFileRules, this.config.featureFlags),
              i = n.mode ?? X.xyI.AGENT,
              a = this.config.toolsGenerator({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: o,
                repositoryInfos: t.repositoryInfo,
                blobStore: n.getBlobStore(),
                mode: i,
                loggingContext: e,
                requestContext: t,
                fileOperationLockManager: new dke(),
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            if (r.appendMessages(Nr([{
              role: "system",
              content: this.config.systemPromptGenerator({
                requestContext: t,
                cursorRules: s,
                env: t.env,
                browserTools: wK(o),
                cloudRule: t.cloudRule ?? void 0,
                mode: i
              }, a)
            }], n.getPrivacyMode())), !this.config.userInfoDisplayOptions?.disable) {
              const l = await E2(e, n),
                c = Kve({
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
                p = jme(t.mcpMetaToolOptions, o, a);
              r.appendMessages(Nr([{
                role: "user",
                content: E_e({
                  cursorRules: s,
                  agentSkills: t.agentSkills,
                  env: t.env,
                  gitRepos: t.gitRepos,
                  gitRepoInfoComplete: t.gitRepoInfoComplete,
                  cloudRule: t.cloudRule ?? void 0,
                  mode: i,
                  isRootProject: l,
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
                  ...dwe(this.config, t.env),
                  designatedBranches: this.config.designatedBranches,
                  startedAsNewProject: this.config.startedAsNewProject,
                  newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
                  branchPrefix: this.config.branchPrefix,
                  branchSuffix: this.config.branchSuffix,
                  preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
                  toolInfo: bye(a),
                  browserTools: wK(o),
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
                ...((void 0 !== c || void 0 !== u || void 0 !== d) && {
                  providerOptions: {
                    cursor: {
                      ...(void 0 !== c && {
                        composer2CloudTestingSectionsPlacement: c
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
          return r.appendMessages(Nr([_, x, k], n.getPrivacyMode())), await n.computeNewStructure(e);
        }
      }
      class dOe {
        constructor(e) {
          this.userMessageActionHandler = e;
        }
        getUserMessageActionHandler() {
          return this.userMessageActionHandler;
        }
        async handle(e, t, r, n, o, s) {
          return await this.userMessageActionHandler.handle(e, hOe(t), r, n, o, s, pOe(t));
        }
        async handleSingleStep(e, t, r, n, o, s) {
          return await this.userMessageActionHandler.handleSingleStep(e, hOe(t), r, n, o, s, pOe(t));
        }
        async handleModelStep(e, t, r, n, o, s) {
          return await this.userMessageActionHandler.handleModelStep(e, hOe(t), r, n, o, s, pOe(t));
        }
      }
      function pOe(e) {
        return {
          forcePrependedUserMessages: !0,
          maxPrependedUserMessages: e.notifications.length
        };
      }
      function hOe(e) {
        for (const t of e.notifications) cke(t);
        const t = e.notifications.at(-1);
        if (void 0 === t) throw new Error("Subscription notification action requires at least one notification");
        return MJ(e._privacyMode, {
          userMessage: t,
          prependUserMessages: e.notifications.slice(0, -1),
          requestContext: e.requestContext,
          sendToInteractionListener: e.sendToInteractionListener
        });
      }
      const mOe = (0, dt.h)("@anysphere/agent:summarize");
      class fOe {
        constructor(e, t, r, n, o) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.orchestrator = n, this.conversationActionReceiver = o;
        }
        async handle(e, t, r, n, o, s) {
          if (!(r.getMessages().length > 0)) return await n.computeNewStructure(e);
          const i = r.getMessages().some(e => "system" === e.role);
          if (!i) {
            const t = await jwe(e, void 0, this.resourceAccessor, uwe(this.config)),
              o = this.config.toolsGenerator({
                resourceAccessor: this.resourceAccessor,
                stateHandler: n,
                agentSessionId: this.config.agentSessionId,
                mcpTools: [],
                repositoryInfos: t.repositoryInfo,
                blobStore: n.getBlobStore(),
                mode: n.mode ?? X.xyI.AGENT,
                loggingContext: e,
                requestContext: t,
                fileOperationLockManager: new dke(),
                smartModeClassifierMode: this.config.smartModeClassifierMode,
                smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
                autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
              });
            r.appendMessages(Nr([{
              role: "system",
              content: this.config.systemPromptGenerator({
                cursorRules: [],
                mode: n.mode ?? X.xyI.AGENT
              }, o)
            }], n.getPrivacyMode()));
          }
          const a = await jwe(e, void 0, this.resourceAccessor, uwe(this.config)),
            l = void 0 !== this.config.automationInstructions ? awe(r.getMessages()) : void 0;
          if ("threshold" === this.config.summarizeActionMode) return await this.launchThresholdShapedSummary(e, n, r, o, a, l);
          const c = await this.orchestrator.handleSummarization(e, n, r, this.interactionListener, this.config, a, {
            fullSummarization: !0,
            backgroundSummarizationMode: Ut.WaitForCompletion,
            triggerReason: "force_option",
            resourceAccessor: this.resourceAccessor,
            automationTriggerContext: l
          });
          if (!c) throw new Error("No summary generated, even though background summarization mode is WaitForCompletion");
          n.setSummary(function (e, t) {
            return {
              summary: br("", Vt.CODE, "summary", e),
              ...t,
              _privacyMode: e
            };
          }(n.getPrivacyMode(), {
            summary: c
          })), await this.interactionListener.sendUpdate(e, Eke.summary(c)), this.config.summarizeActionClearTurns && (await n.clearTurns());
          const u = r.getMessages(),
            d = function (e) {
              let t = 0;
              for (const r of e) "user" === r.role && !0 === r.providerOptions?.cursor?.isSummary && (t += Df(r).length);
              return t;
            }(u),
            p = function (e) {
              const {
                conversation: t
              } = oIe(Fr(e, Zt.UNSAFE_ALWAYS_ALLOWED));
              return t.reduce((e, t) => e + t.length, 0);
            }(u),
            h = n.tokenDetails.breakdown,
            m = void 0 !== h ? Xz(h, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0,
            f = nIe({
              previousUsedTokens: n.tokenDetails.usedTokens,
              previousSnapshot: m,
              newSummarizedConversationCharCount: d,
              newConversationCharCount: p,
              messagesEstimate: Nf(u)
            }),
            g = void 0 !== m ? Zz(function (e) {
              if (!dIe(e.previousSnapshot)) return e.previousSnapshot;
              const t = uIe(e.previousSnapshot),
                r = cIe(t, lIe(t), e.newSummarizedConversationCharCount),
                n = pIe(r),
                o = gIe(e.totalUsedTokens);
              return n > o ? e.previousSnapshot : hIe({
                resolved: r,
                conversationCharCount: e.newConversationCharCount,
                conversationEstimatedTokens: o - n,
                totalUsedTokens: e.totalUsedTokens,
                maxTokens: e.maxTokens
              });
            }({
              previousSnapshot: m,
              newSummarizedConversationCharCount: d,
              newConversationCharCount: p,
              totalUsedTokens: f,
              maxTokens: n.tokenDetails.maxTokens
            }), n.getPrivacyMode()) : h;
          if (n.setTokenDetails(sH(n.getPrivacyMode(), {
            usedTokens: f,
            maxTokens: n.tokenDetails.maxTokens,
            breakdown: g,
            promptContextUsageTree: n.tokenDetails.promptContextUsageTree
          })), s) if (this.config.fireAndForgetCheckpoints) n.computeNewStructure(e).then(async t => {
            await s(e, t);
          }).catch(t => {
            mOe.error(e, "Failed to persist summarization checkpoint", {
              error: t
            });
          });else {
            const t = await n.computeNewStructure(e);
            await s(e, t);
          }
          return await n.computeNewStructure(e);
        }
        async launchThresholdShapedSummary(e, t, r, n, o, s) {
          const {
              tools: i,
              extraT: a,
              descriptionProps: l
            } = await kAe({
              ctx: e,
              config: this.config,
              toolsGenerator: this.config.toolsGenerator,
              resourceAccessor: this.resourceAccessor,
              stateHandler: t,
              mode: t.mode ?? X.xyI.AGENT,
              mcpTools: n,
              repositoryInfos: o.repositoryInfo,
              requestContext: o,
              fileOperationLockManager: new dke(),
              contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
            }),
            c = {
              triggerReason: "idle_timer",
              currentInvocationId: t.lastStepInvocationId,
              resourceAccessor: this.resourceAccessor,
              automationTriggerContext: s,
              tools: i,
              extraT: a,
              descriptionProps: l
            };
          await this.orchestrator.handleSummarization(e.withDetached(), t, r, this.interactionListener, this.config, o, {
            ...c,
            backgroundSummarizationMode: Ut.Background
          });
          const u = t.backgroundSummarizationPromiseInfo,
            d = t.backgroundSummarizationCancellationToken;
          if (null === u || null === d) return await t.computeNewStructure(e);
          const p = await function (e, t) {
            return t.aborted ? Promise.resolve(void 0) : new Promise(r => {
              const n = () => r(void 0);
              t.addEventListener("abort", n, {
                once: !0
              }), e.then(r, () => r(void 0)).finally(() => {
                t.removeEventListener("abort", n);
              });
            });
          }(u.promise, e.signal);
          return void 0 !== p && !0 !== p.hadError && t.backgroundSummarizationPromiseInfo === u ? (await this.orchestrator.handleSummarization(e, t, r, this.interactionListener, this.config, o, {
            ...c,
            backgroundSummarizationMode: Ut.WaitForCompletionIfStarted
          }), await t.computeNewStructure(e)) : (u.promise.catch(t => {
            mOe.error(e, "Idle background summarization failed", {
              error: t,
              model: u.modelId
            });
          }).finally(() => {
            d.cancelled = !0, d.onCancelled?.();
          }), await t.computeNewStructure(e));
        }
      }
      function gOe(e) {
        const t = new Map();
        for (const r of e) if ("tool" === r.role) for (const e of r.content) "tool-result" === e.type && t.set(e.toolCallId, r);
        return t;
      }
      var yOe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        vOe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class wOe extends tMe {
        constructor() {
          super(...arguments), this.actionClass = "ResumeActionHandler", this.emptyResponseRetryAction = "ok_resume_action";
        }
        async executePendingToolCalls(e, t, r, n, o, s) {
          const i = r.getRawPendingMessages();
          if (0 === i.length) return !1;
          if (0 === r.turns.length) return !1;
          const a = r.turns[r.turns.length - 1],
            l = await a.get(e);
          if (!(l instanceof lke)) throw new Error("Expected last turn to be an agent turn");
          const c = new fV(BW(this.interactionListener, r.getPrivacyMode()), l, s, void 0, this.config.thinkingStyle, Sf(this.config)),
            u = (await l.userMessage.get(e)).mode,
            d = new dke(),
            p = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: r,
              agentSessionId: this.config.agentSessionId,
              mcpTools: n,
              repositoryInfos: o.repositoryInfo,
              blobStore: r.getBlobStore(),
              mode: u,
              loggingContext: e,
              requestContext: o,
              fileOperationLockManager: d,
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            h = function (e) {
              const t = e.findLastIndex(e => "assistant" === e.role);
              if (-1 === t) return;
              const r = e[t];
              return {
                messages: e.slice(0, t + 1),
                lastMessage: r,
                completedToolResults: gOe(e.slice(t + 1))
              };
            }(i.map(e => JSON.parse(e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED))));
          if (void 0 === h) throw new Error("No assistant message to resume from");
          const {
              messages: m,
              lastMessage: f,
              completedToolResults: g
            } = h,
            y = function (e) {
              const t = e.providerOptions?.cursor?.pendingToolExecutionContracts,
                r = new Map();
              if (null == t || "object" != typeof t) return r;
              for (const [e, n] of Object.entries(t)) {
                const t = QTe(n);
                void 0 !== t && t.toolCallId === e && r.set(e, t);
              }
              return r;
            }(f),
            {
              allowedToolNames: v,
              admittedEffectiveToolNames: w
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
            b = p.getStaticTools(),
            _ = void 0 === v ? b : b.filter(e => v.has(e.name) || w.has(e.name)),
            S = p.getToolExecutionSet(_),
            x = iY(S),
            k = aY(S),
            T = OTe(x),
            E = {
              allTools: hY(x),
              blobStore: r.getBlobStore()
            },
            C = async e => {
              const t = [];
              if (Array.isArray(f.content)) for (const n of f.content) {
                if ("tool-call" !== n.type) continue;
                const s = g.get(n.toolCallId);
                if (void 0 !== s) {
                  t.push(Promise.resolve(s));
                  continue;
                }
                const i = y.get(n.toolCallId),
                  a = tEe({
                    toolCallId: n.toolCallId,
                    toolName: n.toolName,
                    args: n.args,
                    contract: i,
                    toolExecutionSet: S
                  }),
                  l = a.effectiveNativeToolCall?.toolName ?? a.toolName,
                  u = T[l];
                if (void 0 !== i && void 0 !== u) {
                  const e = rEe({
                    contract: i,
                    tool: u,
                    descriptor: a,
                    directDynamicToolNames: k
                  });
                  if (!e.ok) {
                    t.push(Promise.resolve(nEe(a, e.reason)));
                    continue;
                  }
                }
                const d = !0 === this.config.featureFlags?.enableAgentStoreConflictNotices;
                t.push(JTe("TASK" === u?.toolIdentifier ? e.with(GW.TIN, {
                  toolCallId: n.toolCallId
                }) : e, a, T, c, {
                  repositoryInfos: o.repositoryInfo,
                  stateHandler: r,
                  workspacePaths: o.env?.workspacePaths,
                  enableHookAdditionalContext: !0 === this.config.featureFlags?.enableHookAdditionalContext,
                  enableAgentStoreConflictNoticeCollector: d,
                  enableAgentStoreConflictNotices: d,
                  writeBarrierTimeoutMs: this.resolveWriteBarrierTimeoutMs(),
                  onWriteBarrier: this.config.recordAgentStoreWriteBarrier,
                  contextInjectionSignal: this.conversationActionReceiver.getContextInjectionToolSignal?.()
                }, async () => {}, E, void 0, void 0, k));
              }
              return Promise.all(t);
            },
            I = await (t.runWithToolCallEventRecorder?.(e, C) ?? C(e));
          return m.push(...I), ACe(e) && ICe(m), l.appendPromptMessages(Nr(m, r.getPrivacyMode())), !0;
        }
        async handle(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = yOe(i, (0, ph.VI)(e.withName("ResumeActionHandler.handle")), !1),
              l = a.ctx,
              c = Bh(l);
            a.span.setAttribute("invocationId", c);
            const u = await jwe(l, t.requestContext ? KD(t.requestContext, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, uwe(this.config)),
              d = this.mergeRequestContextTools(o, u.tools);
            if ((await this.executePendingToolCalls(l, r, n, d, u, c)) && (await s(l, await n.computeNewStructure(l)), l.signal.throwIfAborted()), 0 === n.turns.length) return await n.computeNewStructure(l);
            const p = n.turns[n.turns.length - 1],
              h = await p.get(l);
            if (!(h instanceof lke)) throw new Error("Expected last turn to be an agent turn");
            const m = h;
            return await this.runTurnLoop(l, r, n, m, this.config.toolsGenerator, d, u.repositoryInfo, u, s), await n.computeNewStructure(l);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            vOe(i);
          }
        }
        async setupResumeStep(e, t, r, n, o, s) {
          const i = Bh(e),
            {
              requestContext: a,
              provenance: l
            } = await qwe({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? KD(t.requestContext, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: uwe(this.config)
            }),
            c = this.mergeRequestContextTools(o, a.tools);
          if ((await this.executePendingToolCalls(e, r, n, c, a, i)) && (await s(e, await n.computeNewStructure(e)), e.signal.throwIfAborted()), 0 === n.turns.length) return {
            noTurns: !0
          };
          const u = n.turns[n.turns.length - 1],
            d = await u.get(e);
          if (!(d instanceof lke)) throw new Error("Expected last turn to be an agent turn");
          return {
            turn: d,
            mergedMcpTools: c,
            requestContext: a,
            requestContextProvenance: l
          };
        }
        async handleSingleStep(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = yOe(i, (0, ph.VI)(e.withName("ResumeActionHandler.handleSingleStep")), !1),
              l = a.ctx;
            a.span.setAttribute("invocationId", Bh(l));
            const c = await this.setupResumeStep(l, t, r, n, o, s);
            if ("noTurns" in c) return {
              state: await n.computeNewStructure(l),
              hasToolCall: !1
            };
            const {
                turn: u,
                mergedMcpTools: d,
                requestContext: p
              } = c,
              {
                hasToolCall: h
              } = await this.runSingleStep(l, r, n, u, this.config.toolsGenerator, d, p.repositoryInfo, p, s);
            return {
              state: await n.computeNewStructure(l),
              hasToolCall: h
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            vOe(i);
          }
        }
        async handleModelStep(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = yOe(i, (0, ph.VI)(e.withName("ResumeActionHandler.handleModelStep")), !1),
              l = a.ctx;
            a.span.setAttribute("invocationId", Bh(l));
            const c = await this.setupResumeStep(l, t, r, n, o, s);
            if ("noTurns" in c) return {
              state: await n.computeNewStructure(l),
              toolCallDescriptors: [],
              splitStepData: {
                modelResponseMessages: []
              }
            };
            const {
                turn: u,
                mergedMcpTools: d,
                requestContext: p,
                requestContextProvenance: h
              } = c,
              {
                toolCallDescriptors: m,
                splitStepData: f
              } = await this.runModelStep(l, r, n, u, this.config.toolsGenerator, d, p.repositoryInfo, p, s);
            return {
              state: await n.computeNewStructure(l),
              toolCallDescriptors: m,
              splitStepData: {
                ...f,
                requestContextProvenance: h
              }
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            vOe(i);
          }
        }
      }
      const bOe = "Preferred pull request host:",
        _Oe = "Pull request forge (Creation Provider):";
      ["Cursor can open new pull requests on either:", "- GitHub, with the `gh` CLI (`gh pr create`)", "- Cursor Origin (Cursor's own pull-request host — not the git remote named `origin`), with the `origin` CLI (`origin pr create`)", "Prefer `gh` or `origin` over `gt`. If you use `gt`, you MUST pass `--github` or `--origin` for the intended host."].join("\n");
      const SOe = new Map();
      function xOe(e) {
        if (SOe.has(e) || SOe.size < 100) return;
        const t = SOe.keys().next().value;
        void 0 !== t && SOe.delete(t);
      }
      function kOe(e, t) {
        if (0 === t.length) return;
        const r = SOe.get(e);
        if (void 0 === r) return xOe(e), void SOe.set(e, t.slice(-2e4));
        SOe.set(e, `${r}${t}`.slice(-2e4));
      }
      function TOe(e) {
        SOe.delete(e);
      }
      var EOe = r(12544);
      const COe = /^composer-\d+(?:\.\d+)?(?:-fast)?$/,
        IOe = "cursor-";
      function AOe(e) {
        return "composer-1.5" === e ? F5 : e;
      }
      function POe(e) {
        return COe.test(AOe(e));
      }