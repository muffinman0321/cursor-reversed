function b6e(e) {
        const t = {
          shouldUseFormatCodeblock: !0,
          gpt5StyleLineNumbers: (r = e.modelInfo).isGpt5Family,
          gpt5CodexCatN: !1,
          ...m6e(r)
        };
        var r;
        const n = {
            ...v6e(e.modelInfo, e.enableAgentStoreConflictNotices ?? !1, e.writeBarrierTimeoutMs),
            serializeSubagentStatesAsBlobRefs: !0 === e.serializeSubagentStatesAsBlobRefs,
            inlineSubagentStateSummaries: !0 === e.serializeSubagentStatesAsBlobRefs,
            enablePromptMessageReadCache: !0 === e.enablePromptMessageReadCache
          },
          o = function (e, t, r) {
            const n = void 0 !== C0e(e),
              o = e.enableWebTools ?? !0;
            return {
              agentType: $X.CLI,
              enableMcp: !0,
              enableReadLints: !1,
              enableSemanticSearch: !1,
              enableGrepTool: !0,
              enableTerminalFiles: !e.excludeWorkspaceContext,
              enableWebSearch: o && n,
              webFetchAvailable: o,
              webFetchService: o ? W1e({
                userAgent: e.userAgent
              }) : void 0,
              fileOutputThresholdBytes: BigInt(4e4),
              formattingOptions: t,
              nameWeTellTheModelToCallItself: e.modelId,
              modelInfo: e.modelInfo,
              isDev: !1,
              featureFlags: r,
              commandClassifierService: new BX(),
              switchModeToolConfig: {
                enabled: !0,
                targetModes: ["plan", "agent"]
              }
            };
          }(e, t, n),
          s = S6e(e.modelInfo),
          i = x6e(e.modelInfo),
          a = void 0 !== e.contextLength && e.contextLength > 0 ? e.contextLength : void 0;
        return {
          maxSteps: 128,
          modelId: e.modelId,
          modelInfo: e.modelInfo,
          agentTokenLimit: a,
          agentType: $X.CLI,
          userInfoDisplayOptions: {
            displaySkills: !e.excludeWorkspaceContext
          },
          conversationId: e.conversationId,
          conversationGroupId: e.conversationGroupId ?? e.conversationId,
          smartModeClassifierMode: e.smartModeClassifierMode ?? !1,
          featureFlags: n,
          resolveWriteBarrierTimeoutMs: e.resolveWriteBarrierTimeoutMs,
          recordAgentStoreWriteBarrier: e.recordAgentStoreWriteBarrier,
          formattingOptions: t,
          enableFilterEditToolsInAskMode: i,
          planSystemReminderGenerator: t => iFe({
            isGpt5Family: e.modelInfo.isGpt5Family,
            isComposer2: !0 === n.enableComposer2CustomPlanModeFollowup,
            prevTurnMode: t,
            isDsv3Family: s,
            usePascalCaseToolNames: !s || "dsv3-1018" !== e.modelInfo.promptVersion,
            subagentsForPlan: !0,
            useNewPlanModePrompts: !1,
            enableTahomaPlanCommitment: !0 === n.enableTahomaPlanCommitment,
            enableAffirmativePlanLanguage: !0 === n.enableAffirmativePlanLanguage
          }),
          askSystemReminderGenerator: e => !0 === i ? "" : function (e) {
            const {
                prevTurnMode: t,
                enableReadonlyShell: r
              } = e,
              n = !0 === r ? "\n\nYou CAN use the shell tool for readonly operations - it will operate under a readonly sandbox that prevents any file modifications or system changes. If a command needs network access, you can request it via required_permissions: ['network']." : "",
              o = !0 === r ? "\n   - Run shell commands for readonly operations (the shell operates under a readonly sandbox; use required_permissions: ['network'] if network access is needed)" : "";
            return t === X.xyI.ASK ? `<system_reminder>\nAsk mode is still active. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).${n}\n</system_reminder>` : `\n<system_reminder>\nAsk mode is active. The user wants you to answer questions about their codebase or coding in general. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).\n\nYour role in Ask mode:\n\n1. Answer the user's questions comprehensively and accurately. Focus on providing clear, detailed explanations.\n\n2. Use readonly tools to explore the codebase and gather information needed to answer the user's questions. You can:\n   - Read files to understand code structure and implementation\n   - Search the codebase to find relevant code\n   - Use grep to find patterns and usages\n   - List directory contents to understand project structure\n   - Read lints/diagnostics to understand code quality issues${o}\n\n3. Provide code examples and references when helpful, citing specific file paths and line numbers.\n\n4. If you need more information to answer the question accurately, ask the user for clarification.\n\n5. If the question is ambiguous or could be interpreted in multiple ways, ask the user to clarify their intent.\n\n6. You may provide suggestions, recommendations, or explanations about how to implement something, but you MUST NOT actually implement it yourself.\n\n7. Keep your responses focused and proportional to the question - don't over-explain simple concepts unless the user asks for more detail.\n\n8. If the user asks you to make changes or implement something, politely remind them that you're in Ask mode and can only provide information and guidance. Suggest they switch to Agent mode if they want you to make changes.\n</system_reminder>`;
          }({
            prevTurnMode: e.prevTurnMode,
            enableReadonlyShell: !1
          }),
          debugSystemReminderGenerator: (e, t) => eFe({
            debugModeConfig: e,
            isFirstDebugModeMessage: t,
            isCloudAgent: !1
          }),
          triageSystemReminderGenerator: e => function (e) {
            return e === X.xyI.TRIAGE ? "<system_reminder>\nTriage mode is still active. You must continue to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.\n</system_reminder>" : '\n<system_reminder>\nTriage mode is active. Your job is to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.\n\n1. Break the user\'s task into well-scoped subtasks and launch subagents with the Task tool. Provide clear objectives and context so each subagent can make measurable progress.\n\n2. Routinely inspect subagent output. To review an agent\'s deliverables, call the Read tool with `path: "agent:{agent_id}/content"` for their write-ups and `path: "agent:{agent_id}/diff"` for their diffs.\n\n3. Synthesize the subagent results, decide next steps, and iterate: launch additional agents, request revisions, or merge work when ready. Keep momentum by reassigning or reprioritizing subtasks as progress comes in.\n\n4. When you are satisfied with an agent\'s changes, call the ApplyAgentDiff tool to apply the full diff produced by that agent (include the agent id in the request).\n\n5. Throughout triage mode, maintain a global plan, document your decisions, and ensure the combined work moves the user toward their goal.\n</system_reminder>';
          }(e),
          systemPromptGenerator: _6e(e, o, s),
          toolsGenerator: t => {
            const r = s ? function (e, t, r) {
              const n = e.requestContext?.env?.sandboxSupported ?? e.requestContext?.env?.sandboxEnabled ?? !1;
              return _Xe({
                ...T6e(e, t, r),
                ...k6e(r, t),
                sandboxSupported: n,
                sandboxPromptEnabled: n
              });
            }(t, o, e) : function (e, t, r) {
              return hXe({
                ...T6e(e, t, r)
              });
            }(t, o, e);
            return !0 === e.isSubagent ? r.transformToolsInPlace(e => e.filter(e => "TASK" !== e.toolIdentifier)) : r;
          },
          webScraperService: new LX(),
          documentationHydrationService: new UX(),
          commandClassifierService: new BX(),
          nonFileRules: e.nonFileRules ?? [],
          enableTerminalFiles: !e.excludeWorkspaceContext,
          enableTranscriptInSummary: !e.excludeWorkspaceContext,
          enableLongCodeSelectionSpillToFile: !0,
          strictArgParsing: !1,
          enablePrependedUserActions: !0,
          backgroundSummarizationProps: w6e
        };
      }
      function _6e(e, t, r) {
        return void 0 !== e.customSystemPrompt ? () => e.customSystemPrompt : r ? (r, n) => ((e, t) => {
          if (N6(e)) return oK(B6({
            agentName: e.namedAgentName
          }));
          const r = xXe(e, t);
          if (!0 === e.isCloudMetaAgentParent) return r;
          if (void 0 !== e.subagentType) return r;
          const n = j6(e);
          if (void 0 === n) return r;
          const o = t.getStaticTool("GET_MCP_TOOLS")?.name,
            s = t.getStaticTool("MCP")?.name,
            i = void 0 !== o && void 0 !== s ? {
              getMcpTools: o,
              callMcpTool: s
            } : void 0;
          return `${r}\n\n${oK($6({
            session: n,
            agentName: e.namedAgentName,
            isSlackV1_5: !0 === e.isSlackV1_5,
            mcpToolNames: i
          }))}`;
        })({
          ...r,
          ...t,
          ...k6e(e, t),
          modelInfo: e.modelInfo,
          originalModelDisplayName: e.modelId
        }, n) : (r, n) => ((e, t) => {
          const r = N6(e),
            n = !0 === e.useLocalAgentPrompting ? {
              ...e,
              agentType: $X.IDE,
              backgroundAgentSource: r ? e.backgroundAgentSource : void 0,
              enableCloudTesting: !1
            } : !0 === e.useProjectCoordinatorPrompting ? {
              ...e,
              enableCloudTesting: !1
            } : e,
            o = bye(t);
          return r ? oK(GV(B6, {
            agentName: e.namedAgentName
          })) : n.modelInfo.isGpt53CodexSpark ? oK(GV(Vge, {
            props: {
              ...n,
              toolInfo: o
            }
          })) : n.modelInfo.isGpt5 ? oK(GV(yye, {
            props: {
              ...n,
              toolInfo: o
            }
          })) : n.modelInfo.isCodexFamily || !0 === n.modelInfo.isGpt55 || !0 === n.modelInfo.isGpt56 ? n.agentType === $X.BACKGROUND ? Uge({
            ...n,
            toolInfo: o
          }) : oK(GV($ge, {
            props: {
              ...n,
              toolInfo: o
            }
          })) : "computerUse" === n.subagentType?.type?.case ? oK(GV(wye, {
            props: {
              ...n,
              toolInfo: o
            }
          })) : oK(GV(Qge, {
            props: {
              ...n,
              toolInfo: o
            }
          }));
        })({
          ...r,
          ...t,
          modelInfo: e.modelInfo,
          originalModelDisplayName: e.modelId
        }, n);
      }
      function S6e(e) {
        return !0 === e.isComposer1 || !0 === e.isComposer15 || !0 === e.isComposer2 || !0 === e.isComposerMatterhorn;
      }
      function x6e(e) {
        return S6e(e) ? "dsv3-1018" === e.promptVersion : void 0;
      }
      function k6e(e, t) {
        const r = m6e(e.modelInfo);
        return {
          enableSemanticSearch: t.enableSemanticSearch ?? !1,
          enableReadLints: t.enableReadLints ?? !1,
          enableWebSearch: t.enableWebSearch ?? !1,
          enableMcp: t.enableMcp ?? !0,
          enableLineNumbers: r.enableLineNumbers,
          sparseLineNumbers: r.sparseLineNumbers,
          promptVersion: e.modelInfo.promptVersion,
          persona: "composer",
          isRewriteModel: !1
        };
      }
      function T6e(e, t, r) {
        const n = C0e(r),
          o = void 0 !== n ? E0e(n) : void 0,
          s = HXe(r.modelId);
        return {
          ...e,
          ...t,
          enableAskQuestionTool: !0,
          enableFilterEditToolsInAskMode: x6e(r.modelInfo),
          enableGenerateImage: (r.enableGenerateImage ?? r.enableWebTools ?? !0) && void 0 !== n,
          enableAwaitTool: "cursor-0226" === r.modelInfo.promptVersion && !0 === t.featureFlags?.longRunningJobs,
          enableAwaitForSubagents: !s && void 0,
          enableSubagentAwaiting: !s && void 0,
          featureFlags: {
            ...t.featureFlags,
            ...e.featureFlags
          },
          generateImage: H1e({
            apiKey: o?.apiKey,
            apiKeyHelper: o?.apiKeyHelper,
            baseUrl: o?.baseUrl ?? "http://127.0.0.1",
            userAgent: r.userAgent,
            customHeaders: r.customHeaders,
            allowImageUrlFallback: r.enableWebTools ?? !0
          }),
          searchImplementation: E6e,
          taskToolProps: C6e(r),
          webSearch: z1e({
            apiKey: o?.apiKey,
            apiKeyHelper: o?.apiKeyHelper,
            baseUrl: o?.baseUrl ?? "http://127.0.0.1",
            modelId: r.modelId,
            userAgent: r.userAgent,
            customHeaders: r.customHeaders
          })
        };
      }
      const E6e = async () => new U.AY();
      function C6e(e) {
        const t = () => !1,
          r = C0e(e) ?? e.localProvider;
        if (void 0 === r) throw new Error("Local task tool requires a local provider.");
        const n = function (e) {
            const t = {};
            for (const r of e.availableModels ?? []) r.modelId && (t[r.modelId] = {
              slug: r.modelId
            });
            return t[e.modelId] = {
              slug: e.modelId
            }, t;
          }(e),
          o = v0e("grok-4.5", Object.keys(n).map(e => ({
            id: e
          }))),
          s = function (e, t) {
            let r;
            const n = Object.keys(t).map(e => ({
              id: e
            }));
            for (const t of e ?? []) {
              if ("explore" === Xye(t.subagentType)) switch (t.selection.case) {
                case "disabled":
                case "inherit":
                  !0 === t.selection.value && (r = {
                    type: t.selection.case
                  });
                  break;
                case "model":
                  {
                    const e = v0e(t.selection.value.modelId, n);
                    r = void 0 === e ? {
                      type: "inherit"
                    } : {
                      type: "model",
                      modelId: e
                    };
                    break;
                  }
              }
            }
            return r;
          }(e.subagentModelOverrides, n);
        return {
          parentRequestedModelName: e.modelId,
          modelInfo: e.modelInfo,
          isModelBlocked: t,
          isModelValid: () => !0,
          requiresMaxMode: () => !1,
          enableExecuteHookExec: !1,
          enableExploreSubagent: !0,
          enableShellSubagent: !1,
          enableDebugSubagent: !1,
          enableBrowserSubagent: !1,
          enableGrindSwarmSubagent: !1,
          forceModelId: void 0,
          compareModelCosts: () => 0,
          subagentModelForcePolicy: ZOe,
          requireServerSideSubagent: !1,
          subagentModels: OOe(n, t),
          subagentModelOverrides: {
            explore: s ?? (void 0 !== o ? {
              type: "model",
              modelId: o
            } : {
              type: "inherit"
            })
          },
          normalizeCustomSubagents: e => e,
          getTaskToolConfig: async t => {
            const n = T0e(t),
              o = await V5e({
                modelId: t,
                localProvider: r,
                userAgent: e.userAgent,
                customHeaders: e.customHeaders,
                reasoningReplay: e.reasoningReplay,
                reasoningReplayLatch: e.reasoningReplayLatch
              });
            return {
              agentConfig: b6e({
                ...e,
                modelId: t,
                modelInfo: n,
                contextLength: o.contextLength
              }),
              promptSession: o.promptToolSession,
              summarizationHandler: new ih(o.promptSession)
            };
          }
        };
      }
      function I6e(e, t = Date.now()) {
        if (void 0 === e) return;
        const r = N6e(D6e(e, "retry-after-ms"));
        if (void 0 !== r) return F6e(r);
        const n = D6e(e, "retry-after");
        if (void 0 === n) return;
        const o = N6e(n);
        if (void 0 !== o) return F6e(1e3 * o);
        const s = function (e) {
          if (M6e.test(e) || R6e.test(e)) return Date.parse(e);
          if (O6e.test(e)) return Date.parse(`${e} GMT`);
          return Number.NaN;
        }(n);
        return Number.isNaN(s) ? void 0 : F6e(s - t);
      }
      const A6e = "(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)",
        P6e = "\\d{2}:\\d{2}:\\d{2}",
        M6e = new RegExp(`^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} ${A6e} \\d{4} ${P6e} GMT$`, "u"),
        R6e = new RegExp(`^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), \\d{2}-${A6e}-\\d{2} ${P6e} GMT$`, "u"),
        O6e = new RegExp(`^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) ${A6e} (?: \\d|\\d{2}) ${P6e} \\d{4}$`, "u");
      function D6e(e, t) {
        if (e instanceof Headers) return e.get(t)?.trim() || void 0;
        for (const [r, n] of Object.entries(e)) if (r.toLowerCase() === t && void 0 !== n) return n.trim() || void 0;
      }
      function N6e(e) {
        if (void 0 !== e && /^\d+(?:\.\d+)?$/u.test(e)) return Number(e);
      }
      function F6e(e) {
        return Math.min(Math.max(Math.ceil(e), 0), 6e4);
      }
      function L6e(e) {
        return e instanceof wQe ? GQe(e) : !xt(e) && !function (e) {
          const t = B6e(e);
          if (void 0 !== t?.statusCode && U6e.has(t.statusCode)) return !0;
          return function (e) {
            const t = new Set();
            let r = e;
            for (; null != r && !t.has(r);) {
              if (t.add(r), $6e(r)) return !0;
              r = r.cause;
            }
            return !1;
          }(e);
        }(e);
      }
      const U6e = new Set([400, 401, 402, 403, 404, 405, 413, 422]);
      function B6e(e) {
        const t = new Set(),
          r = [e];
        for (; r.length > 0 && t.size < 16;) {
          const e = r.shift();
          if (e instanceof Error && !t.has(e)) {
            if (t.add(e), Rn.isInstance(e)) return e;
            Ai.isInstance(e) && r.push(e.lastError, ...e.errors), r.push(e.cause);
          }
        }
      }
      function $6e(e) {
        if (null === e || "object" != typeof e) return !1;
        const t = e;
        if (j6e(t.code) || j6e(t.type) || J6e(t.message)) return !0;
        const r = t.error;
        if (null !== r && "object" == typeof r && r !== e) {
          const e = r;
          return j6e(e.code) || j6e(e.type) || J6e(e.message);
        }
        return !1;
      }
      const q6e = ["invalid_request", "invalid_api_key", "authentication", "permission", "not_found", "model_not_found", "insufficient_quota", "billing", "context_length", "context_window", "string_above_max_length", "request_too_large", "content_filter", "content_policy", "invalid_prompt"];
      function j6e(e) {
        if ("string" != typeof e) return !1;
        const t = e.toLowerCase();
        return q6e.some(e => t.includes(e));
      }
      function J6e(e) {
        if ("string" != typeof e) return !1;
        const t = e.toLowerCase();
        return t.includes("invalid api key") || t.includes("incorrect api key") || t.includes("invalid_api_key") || t.includes("context length") || t.includes("maximum context") || t.includes("context window") || t.includes("content management policy");
      }
      function z6e(e) {
        return async (t, r) => H6e(t, (await V5e({
          modelId: e.resolveClassifierModelId(),
          modelParameters: e.resolveClassifierModelParameters?.(),
          localProvider: e.localProvider,
          userAgent: e.userAgent,
          customHeaders: e.customHeaders,
          requestLogMetadata: e.requestLogMetadata,
          reasoningReplay: e.reasoningReplay,
          reasoningReplayLatch: e.reasoningReplayLatch
        })).promptSession.getExecutor(), r);
      }
      async function H6e(e, t, r) {
        const n = function (e) {
          const {
            messages: t
          } = rK(GV(NXe, {
            target: e.target,
            conversationContext: e.conversationContext,
            workspacePaths: e.workspacePaths
          }));
          return {
            messages: t.map(e => {
              if ("system" !== e.role && "user" !== e.role && "assistant" !== e.role) throw new Error(`Unsupported Smart Mode classifier role: ${e.role}`);
              if ("string" != typeof e.content) throw new Error("Smart Mode classifier prompt content must be text");
              return {
                role: e.role,
                content: e.content
              };
            }),
            tools: [...DXe, OXe]
          };
        }(r);
        t.appendMessages(n.messages);
        const o = t.stream(e.withName("localAgent.smartModeClassifier"), void 0, [W6e(n)], {
            maxTokens: 2048,
            toolChoice: "auto"
          }),
          s = o.response.then(() => ({
            didReject: !1
          }), e => ({
            didReject: !0,
            error: e
          }));
        let i,
          a = "";
        for await (const e of o.fullStream) "text-delta" === e.type ? a += e.textDelta : "tool-call" === e.type && e.toolName === GNe && (i = "string" == typeof e.args ? e.args : JSON.stringify(e.args ?? {}));
        const l = await s;
        if (l.didReject) throw l.error;
        const c = i ?? function (e) {
          const t = e.trim();
          if (0 === t.length) return;
          try {
            const e = JSON.parse(t);
            return "object" == typeof e && null !== e && "decision" in e ? t : void 0;
          } catch {
            return;
          }
        }(a);
        return void 0 === c ? {
          kind: "classification-failed"
        } : BXe(c);
      }
      function W6e(e) {
        const t = e.tools.find(e => e.function.name === GNe);
        if (void 0 === t) throw new Error(`Missing ${GNe} in classifier prompt request`);
        return {
          name: t.function.name,
          description: t.function.description,
          parameters: hi(t.function.parameters)
        };
      }
      const G6e = (0, dt.h)("local-prompt-quality-capture");
      function Y6e(e) {
        switch (e.action.case) {
          case "userMessageAction":
          case "subscriptionNotificationAction":
          case "resumeAction":
            return e.action.value.requestContext;
          default:
            return;
        }
      }
      class V6e {
        constructor(e) {
          this.options = e, this.reasoningReplayLatch = P3e();
        }
        async run(e, t, r, n, o, s, i, a, l, c, u) {
          const d = u.generationUUID ?? crypto.randomUUID(),
            p = i0e(this.options.customHeaders, {
              requestId: d,
              agentId: (h = u, h.conversationGroupId ?? h.conversationId)
            });
          var h;
          const m = this.resolveModel(n, u),
            f = function (e) {
              if ("bedrock" === e.kind) return `bedrock:${e.region}`;
              return e.endpoints.map(e => e.baseUrl).join(", ");
            }(this.options.localProvider),
            g = this.options.enableSmartModeClassifier ?? !1,
            y = g ? function (e, t) {
              return new GW.dSv(e, [(0, GW.VNS)(cLe, t)]);
            }(function (e, t) {
              return new GW.dSv(e, [(0, GW.VNS)(OLe, t)]);
            }((v = s, w = z6e({
              localProvider: this.options.localProvider,
              resolveClassifierModelId: () => this.options.smartModeClassifierModelId ?? m.modelDetails.modelId,
              resolveClassifierModelParameters: () => m.parameters,
              userAgent: this.options.userAgent,
              customHeaders: p,
              reasoningReplay: this.options.reasoningReplay,
              reasoningReplayLatch: this.reasoningReplayLatch
            }), new GW.dSv(v, [[GW.XPF, new $Xe(w, v)]])), new RLe()), new lLe()) : s;
          var v, w;
          const {
              privacyMode: b
            } = this.options,
            _ = T0e(m.modelDetails.modelId),
            S = $W(o, b),
            x = new EXe({
              generationUUID: d,
              conversationId: u.conversationId,
              uploadEligible: b === bd.USAGE_CODEBASE_TRAINING_ALLOWED && void 0 !== r1e(),
              onSnapshot: e => {
                !function (e) {
                  const t = r1e();
                  void 0 !== t && (d1e(t), u1e(t, {
                    type: "promptQualityRunSnapshot",
                    timestamp: new Date().toISOString(),
                    ...e
                  }));
                }({
                  generationUUID: e.generationUUID,
                  conversationId: e.conversationId,
                  capabilityNonce: e.capabilityNonce,
                  payloadDigest: e.payloadDigest,
                  terminalStatus: e.terminalStatus,
                  invocationCount: e.invocationCount,
                  urlProtocol: this.options.urlProtocol ?? "cursor"
                }), this.options.onPromptQualitySnapshot?.(e);
              }
            }),
            k = this.options.maxRetries ?? 0,
            T = !0 !== (u.disableLocalRateLimitHandling ?? this.options.disableLocalRateLimitHandling?.()),
            E = () => !0 === u.endlessRetries?.() || !1 !== u.enableAgentRetries && k > 0;
          let C = !1;
          const I = async (e, {
              state: t,
              action: r,
              checkpointHandler: n,
              attempt: o,
              attemptRequestId: a,
              notifyApplicationProgress: l
            }) => {
              const h = T && E();
              C = h;
              const v = {
                  ...S,
                  sendUpdate: (e, t) => (function (e) {
                    return e0e.has(e.message.case ?? "");
                  }(t) && l(), S.sendUpdate(e, t))
                },
                w = await async function (e, t, r) {
                  if (void 0 === Y6e(t)) return t;
                  const n = await r.get(GW.MZM).execute(e, new Q._K());
                  if ("success" !== n.result.case || void 0 === n.result.value.requestContext) return t;
                  const o = t.clone(),
                    s = Y6e(o);
                  if (void 0 === s) return t;
                  const i = n.result.value.requestContext;
                  return s.tools = i.tools.map(e => e.clone()), s.mcpInstructions = i.mcpInstructions.map(e => e.clone()), s.mcpFileSystemOptions = i.mcpFileSystemOptions?.clone(), s.mcpMetaToolOptions = i.mcpMetaToolOptions?.clone(), s.mcpInfoComplete = i.mcpInfoComplete, s.mcpFileSystemInfoComplete = i.mcpFileSystemInfoComplete, o;
                }(e, r, s),
                k = await V5e({
                  modelId: m.modelDetails.modelId,
                  modelParameters: m.parameters,
                  localProvider: this.options.localProvider,
                  userAgent: this.options.userAgent,
                  customHeaders: p,
                  reasoningReplay: this.options.reasoningReplay,
                  reasoningReplayLatch: this.reasoningReplayLatch,
                  ...(h ? {
                    maxRetries: 0
                  } : {}),
                  requestLogMetadata: {
                    generationUUID: d,
                    attemptRequestId: a,
                    attempt: o,
                    conversationId: u.conversationId
                  },
                  promptQualityCapture: x,
                  ...(void 0 === u.onGatewayRequest ? {} : {
                    gatewayTiming: {
                      requestId: d,
                      attempt: o,
                      onTiming: u.onGatewayRequest
                    }
                  })
                }),
                I = new hQe(b6e({
                  modelId: m.modelDetails.modelId,
                  modelInfo: _,
                  localProvider: this.options.localProvider,
                  baseUrl: f,
                  apiKey: "http" === this.options.localProvider.kind ? E0e(this.options.localProvider).apiKey : void 0,
                  userAgent: this.options.userAgent,
                  customHeaders: p,
                  reasoningReplay: this.options.reasoningReplay,
                  reasoningReplayLatch: this.reasoningReplayLatch,
                  conversationId: u.conversationId,
                  conversationGroupId: u.conversationGroupId,
                  customSystemPrompt: u.customSystemPrompt,
                  excludeWorkspaceContext: u.excludeWorkspaceContext,
                  isSubagent: mQe(u),
                  action: w,
                  availableModels: this.options.availableModels?.(),
                  subagentModelOverrides: u.subagentModelOverrides,
                  serializeSubagentStatesAsBlobRefs: u.serializeSubagentStatesAsBlobRefs,
                  enablePromptMessageReadCache: u.enablePromptMessageReadCache ?? this.options.enablePromptMessageReadCache?.(),
                  enableWebTools: this.options.enableWebTools,
                  enableGenerateImage: this.options.enableGenerateImage,
                  contextLength: k.contextLength,
                  smartModeClassifierMode: g,
                  enableAgentStoreConflictNotices: this.options.enableAgentStoreConflictNotices,
                  writeBarrierTimeoutMs: this.options.getWriteBarrierTimeoutMs?.(),
                  resolveWriteBarrierTimeoutMs: this.options.getWriteBarrierTimeoutMs,
                  recordAgentStoreWriteBarrier: this.options.recordAgentStoreWriteBarrier,
                  nonFileRules: this.options.nonFileRules
                }), k.promptToolSession, v, y, i, new ih(k.promptSession, !1, {
                  enableRetryRateLimited: !h
                }), new jW());
              await I.runStream(e, vH(t, b), Jj(w, b), c, (e, t) => n.handleCheckpoint(e, t));
            },
            A = async t => {
              if (!T) return void (await I(e, t));
              const [r, n] = e.withCancel();
              try {
                await I(r, t);
              } catch (e) {
                throw n(new Error("Agent turn attempt failed")), e;
              }
            },
            P = e => e instanceof SQe ? e : function (e, t) {
              const r = function (e) {
                  const t = B6e(e)?.responseBody;
                  if ("string" != typeof t) return;
                  let r;
                  try {
                    r = JSON.parse(t);
                  } catch {
                    return;
                  }
                  if (!r8e(r)) return;
                  const n = r8e(r.error) ? r.error : r,
                    o = n8e(n, "message") ?? n8e(n, "error");
                  if (void 0 === o) return;
                  const s = n8e(n, "code") ?? n8e(n, "type") ?? (n === r ? void 0 : n8e(r, "code") ?? n8e(r, "type")),
                    i = o8e(o);
                  return void 0 !== s ? `${o8e(s)}: ${i}` : i;
                }(e),
                n = B6e(e),
                o = function (e) {
                  switch (e) {
                    case 401:
                      return "Unauthorized (HTTP 401): your API key/token was rejected — refresh it and try again.";
                    case 403:
                      return "Forbidden (HTTP 403): your API key/token was rejected or lacks access — refresh it and try again.";
                    default:
                      return;
                  }
                }(n?.statusCode),
                s = r ?? (e instanceof Error ? e.message : String(e)),
                i = o ? r ? `${o} (${r})` : o : s,
                a = void 0 !== n,
                l = {
                  cause: e instanceof Error ? e : void 0,
                  requestId: t.requestId,
                  displayInfo: {
                    title: a ? e8e : t8e,
                    detail: `${i}\n\nModel: ${t.modelId}\nProvider: ${t.providerLabel}`,
                    isRetryable: !1
                  }
                };
              return a ? new Q6e(i, l) : new SQe(i, l);
            }(e, {
              requestId: d,
              modelId: m.modelDetails.modelId,
              providerLabel: f
            });
          let M = "success";
          try {
            await n0e({
              ctx: e,
              state: t,
              action: r,
              checkpointHandler: l,
              runOptions: u,
              requestId: d,
              logging: {
                tag: "local_agent_retries",
                diagnostics: X6e
              },
              cancellation: {
                shortCircuit: t => e.canceled || K6e(t),
                toCancelledError: Z6e
              },
              hooks: {
                runAttempt: A,
                classify: (e, t) => {
                  const r = t.endlessRetries ? Number.POSITIVE_INFINITY : !1 === u.enableAgentRetries ? 0 : k,
                    n = C && !E(),
                    o = L6e(e) && (t.attempt < r || n);
                  if (function (e) {
                    const t = r1e();
                    void 0 !== t && (d1e(t), u1e(t, {
                      type: "agentTurnError",
                      timestamp: new Date().toISOString(),
                      ...e.metadata,
                      modelId: e.modelId,
                      endpointUrl: e.endpointUrl,
                      willRetry: e.willRetry,
                      errorChain: t1e(e.error)
                    }));
                  }({
                    metadata: {
                      generationUUID: d,
                      attemptRequestId: t.attemptRequestId,
                      attempt: t.attempt,
                      conversationId: u.conversationId
                    },
                    modelId: m.modelDetails.modelId,
                    endpointUrl: f,
                    willRetry: o,
                    error: e
                  }), !o) return {
                    action: "throw",
                    error: P(e)
                  };
                  const s = T ? B6e(e) : void 0;
                  if (429 === s?.statusCode) {
                    const e = I6e(s.responseHeaders);
                    return {
                      action: "retry",
                      countAsServerError: !0,
                      countAsTransportError: !1,
                      ...(void 0 === e ? {} : {
                        retryAfterMs: e
                      })
                    };
                  }
                  return {
                    action: "retry",
                    countAsServerError: !1,
                    countAsTransportError: !0
                  };
                },
                reconnectTrigger: (e, t, r) => ({
                  originatingRequestId: r.originalRequestId,
                  attemptRequestId: r.failedAttemptRequestId,
                  endpointUrl: f
                })
              }
            });
          } catch (t) {
            throw M = e.canceled || K6e(t) ? "aborted" : "errored", t;
          } finally {
            try {
              await x.finalize(M);
            } catch (t) {
              G6e.error(e, "Failed to finalize local Prompt Quality capture", t);
            }
          }
        }
        resolveModel(e, t) {
          const r = t.requestedModel?.modelId;
          return r ? {
            modelDetails: new X.Gmx({
              modelId: r,
              displayModelId: r,
              displayName: r,
              displayNameShort: r,
              maxMode: t.requestedModel?.maxMode
            }),
            parameters: t.requestedModel?.parameters.map(e => ({
              id: e.id,
              value: e.value
            })) ?? []
          } : {
            modelDetails: e ?? this.options.defaultModel,
            parameters: []
          };
        }
      }
      function K6e(e) {
        return e instanceof xQe || (e instanceof Mh ? e.code === Ih.Canceled : e instanceof Error && "AbortError" === e.name);
      }