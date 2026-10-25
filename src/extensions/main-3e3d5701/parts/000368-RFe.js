function RFe(e) {
        const t = {
          shouldUseFormatCodeblock: !0,
          gpt5StyleLineNumbers: (r = e.modelInfo).isGpt5Family,
          gpt5CodexCatN: !1,
          ...EFe(r)
        };
        var r;
        const n = {
            ...PFe(e.modelInfo, e.enableAgentStoreConflictNotices ?? !1, e.writeBarrierTimeoutMs),
            serializeSubagentStatesAsBlobRefs: !0 === e.serializeSubagentStatesAsBlobRefs,
            inlineSubagentStateSummaries: !0 === e.serializeSubagentStatesAsBlobRefs,
            enablePromptMessageReadCache: !0 === e.enablePromptMessageReadCache
          },
          s = function (e, t, r) {
            const n = void 0 !== DJe(e),
              s = e.enableWebTools ?? !0;
            return {
              agentType: TV.CLI,
              enableMcp: !0,
              enableReadLints: !1,
              enableSemanticSearch: !1,
              enableGrepTool: !0,
              enableTerminalFiles: !e.excludeWorkspaceContext,
              enableWebSearch: s && n,
              webFetchAvailable: s,
              webFetchService: s ? rBe({
                userAgent: e.userAgent
              }) : void 0,
              fileOutputThresholdBytes: BigInt(4e4),
              formattingOptions: t,
              nameWeTellTheModelToCallItself: e.modelId,
              modelInfo: e.modelInfo,
              isDev: !1,
              featureFlags: r,
              commandClassifierService: new IV(),
              switchModeToolConfig: {
                enabled: !0,
                targetModes: ["plan", "agent"]
              }
            };
          }(e, t, n),
          o = JFe(e.modelInfo),
          i = OFe(e.modelInfo),
          a = void 0 !== e.contextLength && e.contextLength > 0 ? e.contextLength : void 0;
        return {
          maxSteps: 128,
          modelId: e.modelId,
          modelInfo: e.modelInfo,
          agentTokenLimit: a,
          agentType: TV.CLI,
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
          planSystemReminderGenerator: t => efe({
            isGpt5Family: e.modelInfo.isGpt5Family,
            isComposer2: !0 === n.enableComposer2CustomPlanModeFollowup,
            prevTurnMode: t,
            isDsv3Family: o,
            usePascalCaseToolNames: !o || "dsv3-1018" !== e.modelInfo.promptVersion,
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
              s = !0 === r ? "\n   - Run shell commands for readonly operations (the shell operates under a readonly sandbox; use required_permissions: ['network'] if network access is needed)" : "";
            return t === L.xyI.ASK ? `<system_reminder>\nAsk mode is still active. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).${n}\n</system_reminder>` : `\n<system_reminder>\nAsk mode is active. The user wants you to answer questions about their codebase or coding in general. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).\n\nYour role in Ask mode:\n\n1. Answer the user's questions comprehensively and accurately. Focus on providing clear, detailed explanations.\n\n2. Use readonly tools to explore the codebase and gather information needed to answer the user's questions. You can:\n   - Read files to understand code structure and implementation\n   - Search the codebase to find relevant code\n   - Use grep to find patterns and usages\n   - List directory contents to understand project structure\n   - Read lints/diagnostics to understand code quality issues${s}\n\n3. Provide code examples and references when helpful, citing specific file paths and line numbers.\n\n4. If you need more information to answer the question accurately, ask the user for clarification.\n\n5. If the question is ambiguous or could be interpreted in multiple ways, ask the user to clarify their intent.\n\n6. You may provide suggestions, recommendations, or explanations about how to implement something, but you MUST NOT actually implement it yourself.\n\n7. Keep your responses focused and proportional to the question - don't over-explain simple concepts unless the user asks for more detail.\n\n8. If the user asks you to make changes or implement something, politely remind them that you're in Ask mode and can only provide information and guidance. Suggest they switch to Agent mode if they want you to make changes.\n</system_reminder>`;
          }({
            prevTurnMode: e.prevTurnMode,
            enableReadonlyShell: !1
          }),
          debugSystemReminderGenerator: (e, t) => Khe({
            debugModeConfig: e,
            isFirstDebugModeMessage: t,
            isCloudAgent: !1
          }),
          triageSystemReminderGenerator: e => function (e) {
            return e === L.xyI.TRIAGE ? "<system_reminder>\nTriage mode is still active. You must continue to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.\n</system_reminder>" : '\n<system_reminder>\nTriage mode is active. Your job is to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.\n\n1. Break the user\'s task into well-scoped subtasks and launch subagents with the Task tool. Provide clear objectives and context so each subagent can make measurable progress.\n\n2. Routinely inspect subagent output. To review an agent\'s deliverables, call the Read tool with `path: "agent:{agent_id}/content"` for their write-ups and `path: "agent:{agent_id}/diff"` for their diffs.\n\n3. Synthesize the subagent results, decide next steps, and iterate: launch additional agents, request revisions, or merge work when ready. Keep momentum by reassigning or reprioritizing subtasks as progress comes in.\n\n4. When you are satisfied with an agent\'s changes, call the ApplyAgentDiff tool to apply the full diff produced by that agent (include the agent id in the request).\n\n5. Throughout triage mode, maintain a global plan, document your decisions, and ensure the combined work moves the user toward their goal.\n</system_reminder>';
          }(e),
          systemPromptGenerator: MFe(e, s, o),
          toolsGenerator: t => {
            const r = o ? function (e, t, r) {
              const n = e.requestContext?.env?.sandboxSupported ?? e.requestContext?.env?.sandboxEnabled ?? !1;
              return ARe({
                ...DFe(e, t, r),
                ...BFe(r, t),
                sandboxSupported: n,
                sandboxPromptEnabled: n
              });
            }(t, s, e) : function (e, t, r) {
              return SRe({
                ...DFe(e, t, r)
              });
            }(t, s, e);
            return !0 === e.isSubagent ? r.transformToolsInPlace(e => e.filter(e => "TASK" !== e.toolIdentifier)) : r;
          },
          webScraperService: new xV(),
          documentationHydrationService: new EV(),
          commandClassifierService: new IV(),
          nonFileRules: e.nonFileRules ?? [],
          enableTerminalFiles: !e.excludeWorkspaceContext,
          enableTranscriptInSummary: !e.excludeWorkspaceContext,
          enableLongCodeSelectionSpillToFile: !0,
          strictArgParsing: !1,
          enablePrependedUserActions: !0,
          backgroundSummarizationProps: AFe
        };
      }
      function MFe(e, t, r) {
        return void 0 !== e.customSystemPrompt ? () => e.customSystemPrompt : r ? (r, n) => ((e, t) => {
          if (v3(e)) return _H(k3({
            agentName: e.namedAgentName
          }));
          const r = MRe(e, t);
          if (!0 === e.isCloudMetaAgentParent) return r;
          if (void 0 !== e.subagentType) return r;
          const n = I3(e);
          if (void 0 === n) return r;
          const s = t.getStaticTool("GET_MCP_TOOLS")?.name,
            o = t.getStaticTool("MCP")?.name,
            i = void 0 !== s && void 0 !== o ? {
              getMcpTools: s,
              callMcpTool: o
            } : void 0;
          return `${r}\n\n${_H(x3({
            session: n,
            agentName: e.namedAgentName,
            isSlackV1_5: !0 === e.isSlackV1_5,
            mcpToolNames: i
          }))}`;
        })({
          ...r,
          ...t,
          ...BFe(e, t),
          modelInfo: e.modelInfo,
          originalModelDisplayName: e.modelId
        }, n) : (r, n) => ((e, t) => {
          const r = v3(e),
            n = !0 === e.useLocalAgentPrompting ? {
              ...e,
              agentType: TV.IDE,
              backgroundAgentSource: r ? e.backgroundAgentSource : void 0,
              enableCloudTesting: !1
            } : !0 === e.useProjectCoordinatorPrompting ? {
              ...e,
              enableCloudTesting: !1
            } : e,
            s = r6(t);
          return r ? _H(lH(k3, {
            agentName: e.namedAgentName
          })) : n.modelInfo.isGpt53CodexSpark ? _H(lH(R5, {
            props: {
              ...n,
              toolInfo: s
            }
          })) : n.modelInfo.isGpt5 ? _H(lH(Z5, {
            props: {
              ...n,
              toolInfo: s
            }
          })) : n.modelInfo.isCodexFamily || !0 === n.modelInfo.isGpt55 || !0 === n.modelInfo.isGpt56 ? n.agentType === TV.BACKGROUND ? _5({
            ...n,
            toolInfo: s
          }) : _H(lH(S5, {
            props: {
              ...n,
              toolInfo: s
            }
          })) : "computerUse" === n.subagentType?.type?.case ? _H(lH(t6, {
            props: {
              ...n,
              toolInfo: s
            }
          })) : _H(lH(B5, {
            props: {
              ...n,
              toolInfo: s
            }
          }));
        })({
          ...r,
          ...t,
          modelInfo: e.modelInfo,
          originalModelDisplayName: e.modelId
        }, n);
      }
      function JFe(e) {
        return !0 === e.isComposer1 || !0 === e.isComposer15 || !0 === e.isComposer2 || !0 === e.isComposerMatterhorn;
      }
      function OFe(e) {
        return JFe(e) ? "dsv3-1018" === e.promptVersion : void 0;
      }
      function BFe(e, t) {
        const r = EFe(e.modelInfo);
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
      function DFe(e, t, r) {
        const n = DJe(r),
          s = void 0 !== n ? BJe(n) : void 0,
          o = eMe(r.modelId);
        return {
          ...e,
          ...t,
          enableAskQuestionTool: !0,
          enableFilterEditToolsInAskMode: OFe(r.modelInfo),
          enableGenerateImage: (r.enableGenerateImage ?? r.enableWebTools ?? !0) && void 0 !== n,
          enableAwaitTool: "cursor-0226" === r.modelInfo.promptVersion && !0 === t.featureFlags?.longRunningJobs,
          enableAwaitForSubagents: !o && void 0,
          enableSubagentAwaiting: !o && void 0,
          featureFlags: {
            ...t.featureFlags,
            ...e.featureFlags
          },
          generateImage: tBe({
            apiKey: s?.apiKey,
            apiKeyHelper: s?.apiKeyHelper,
            baseUrl: s?.baseUrl ?? "http://127.0.0.1",
            userAgent: r.userAgent,
            customHeaders: r.customHeaders,
            allowImageUrlFallback: r.enableWebTools ?? !0
          }),
          searchImplementation: qFe,
          taskToolProps: NFe(r),
          webSearch: eBe({
            apiKey: s?.apiKey,
            apiKeyHelper: s?.apiKeyHelper,
            baseUrl: s?.baseUrl ?? "http://127.0.0.1",
            modelId: r.modelId,
            userAgent: r.userAgent,
            customHeaders: r.customHeaders
          })
        };
      }
      const qFe = async () => new uO.AY();
      function NFe(e) {
        const t = () => !1,
          r = DJe(e) ?? e.localProvider;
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
          s = TJe("grok-4.5", Object.keys(n).map(e => ({
            id: e
          }))),
          o = function (e, t) {
            let r;
            const n = Object.keys(t).map(e => ({
              id: e
            }));
            for (const t of e ?? []) {
              if ("explore" === O6(t.subagentType)) switch (t.selection.case) {
                case "disabled":
                case "inherit":
                  !0 === t.selection.value && (r = {
                    type: t.selection.case
                  });
                  break;
                case "model":
                  {
                    const e = TJe(t.selection.value.modelId, n);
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
          subagentModelForcePolicy: zpe,
          requireServerSideSubagent: !1,
          subagentModels: Tpe(n, t),
          subagentModelOverrides: {
            explore: o ?? (void 0 !== s ? {
              type: "model",
              modelId: s
            } : {
              type: "inherit"
            })
          },
          normalizeCustomSubagents: e => e,
          getTaskToolConfig: async t => {
            const n = OJe(t),
              s = await iFe({
                modelId: t,
                localProvider: r,
                userAgent: e.userAgent,
                customHeaders: e.customHeaders,
                reasoningReplay: e.reasoningReplay,
                reasoningReplayLatch: e.reasoningReplayLatch
              });
            return {
              agentConfig: RFe({
                ...e,
                modelId: t,
                modelInfo: n,
                contextLength: s.contextLength
              }),
              promptSession: s.promptToolSession,
              summarizationHandler: new Tu(s.promptSession)
            };
          }
        };
      }
      function FFe(e, t = Date.now()) {
        if (void 0 === e) return;
        const r = WFe(zFe(e, "retry-after-ms"));
        if (void 0 !== r) return HFe(r);
        const n = zFe(e, "retry-after");
        if (void 0 === n) return;
        const s = WFe(n);
        if (void 0 !== s) return HFe(1e3 * s);
        const o = function (e) {
          if ($Fe.test(e) || jFe.test(e)) return Date.parse(e);
          if (GFe.test(e)) return Date.parse(`${e} GMT`);
          return Number.NaN;
        }(n);
        return Number.isNaN(o) ? void 0 : HFe(o - t);
      }
      const UFe = "(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)",
        LFe = "\\d{2}:\\d{2}:\\d{2}",
        $Fe = new RegExp(`^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} ${UFe} \\d{4} ${LFe} GMT$`, "u"),
        jFe = new RegExp(`^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), \\d{2}-${UFe}-\\d{2} ${LFe} GMT$`, "u"),
        GFe = new RegExp(`^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) ${UFe} (?: \\d|\\d{2}) ${LFe} \\d{4}$`, "u");
      function zFe(e, t) {
        if (e instanceof Headers) return e.get(t)?.trim() || void 0;
        for (const [r, n] of Object.entries(e)) if (r.toLowerCase() === t && void 0 !== n) return n.trim() || void 0;
      }
      function WFe(e) {
        if (void 0 !== e && /^\d+(?:\.\d+)?$/u.test(e)) return Number(e);
      }
      function HFe(e) {
        return Math.min(Math.max(Math.ceil(e), 0), 6e4);
      }
      function KFe(e) {
        return e instanceof CMe ? rJe(e) : !xe(e) && !function (e) {
          const t = YFe(e);
          if (void 0 !== t?.statusCode && VFe.has(t.statusCode)) return !0;
          return function (e) {
            const t = new Set();
            let r = e;
            for (; null != r && !t.has(r);) {
              if (t.add(r), QFe(r)) return !0;
              r = r.cause;
            }
            return !1;
          }(e);
        }(e);
      }
      const VFe = new Set([400, 401, 402, 403, 404, 405, 413, 422]);
      function YFe(e) {
        const t = new Set(),
          r = [e];
        for (; r.length > 0 && t.size < 16;) {
          const e = r.shift();
          if (e instanceof Error && !t.has(e)) {
            if (t.add(e), Mr.isInstance(e)) return e;
            Ws.isInstance(e) && r.push(e.lastError, ...e.errors), r.push(e.cause);
          }
        }
      }
      function QFe(e) {
        if (null === e || "object" != typeof e) return !1;
        const t = e;
        if (ZFe(t.code) || ZFe(t.type) || eUe(t.message)) return !0;
        const r = t.error;
        if (null !== r && "object" == typeof r && r !== e) {
          const e = r;
          return ZFe(e.code) || ZFe(e.type) || eUe(e.message);
        }
        return !1;
      }
      const XFe = ["invalid_request", "invalid_api_key", "authentication", "permission", "not_found", "model_not_found", "insufficient_quota", "billing", "context_length", "context_window", "string_above_max_length", "request_too_large", "content_filter", "content_policy", "invalid_prompt"];
      function ZFe(e) {
        if ("string" != typeof e) return !1;
        const t = e.toLowerCase();
        return XFe.some(e => t.includes(e));
      }
      function eUe(e) {
        if ("string" != typeof e) return !1;
        const t = e.toLowerCase();
        return t.includes("invalid api key") || t.includes("incorrect api key") || t.includes("invalid_api_key") || t.includes("context length") || t.includes("maximum context") || t.includes("context window") || t.includes("content management policy");
      }
      function tUe(e) {
        return async (t, r) => rUe(t, (await iFe({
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
      async function rUe(e, t, r) {
        const n = function (e) {
          const {
            messages: t
          } = wH(lH(GRe, {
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
            tools: [...jRe, $Re]
          };
        }(r);
        t.appendMessages(n.messages);
        const s = t.stream(e.withName("localAgent.smartModeClassifier"), void 0, [nUe(n)], {
            maxTokens: 2048,
            toolChoice: "auto"
          }),
          o = s.response.then(() => ({
            didReject: !1
          }), e => ({
            didReject: !0,
            error: e
          }));
        let i,
          a = "";
        for await (const e of s.fullStream) "text-delta" === e.type ? a += e.textDelta : "tool-call" === e.type && e.toolName === Lhe && (i = "string" == typeof e.args ? e.args : JSON.stringify(e.args ?? {}));
        const c = await o;
        if (c.didReject) throw c.error;
        const l = i ?? function (e) {
          const t = e.trim();
          if (0 === t.length) return;
          try {
            const e = JSON.parse(t);
            return "object" == typeof e && null !== e && "decision" in e ? t : void 0;
          } catch {
            return;
          }
        }(a);
        return void 0 === l ? {
          kind: "classification-failed"
        } : KRe(l);
      }
      function nUe(e) {
        const t = e.tools.find(e => e.function.name === Lhe);
        if (void 0 === t) throw new Error(`Missing ${Lhe} in classifier prompt request`);
        return {
          name: t.function.name,
          description: t.function.description,
          parameters: As(t.function.parameters)
        };
      }
      const sUe = (0, pe.h)("local-prompt-quality-capture");
      function oUe(e) {
        switch (e.action.case) {
          case "userMessageAction":
          case "subscriptionNotificationAction":
          case "resumeAction":
            return e.action.value.requestContext;
          default:
            return;
        }
      }
      class iUe {
        constructor(e) {
          this.options = e, this.reasoningReplayLatch = LDe();
        }
        async run(e, t, r, n, s, o, i, a, c, l, u) {
          const d = u.generationUUID ?? crypto.randomUUID(),
            p = fJe(this.options.customHeaders, {
              requestId: d,
              agentId: (m = u, m.conversationGroupId ?? m.conversationId)
            });
          var m;
          const h = this.resolveModel(n, u),
            f = function (e) {
              if ("bedrock" === e.kind) return `bedrock:${e.region}`;
              return e.endpoints.map(e => e.baseUrl).join(", ");
            }(this.options.localProvider),
            g = this.options.enableSmartModeClassifier ?? !1,
            y = g ? function (e, t) {
              return new DG.dSv(e, [(0, DG.VNS)(sge, t)]);
            }(function (e, t) {
              return new DG.dSv(e, [(0, DG.VNS)(Cge, t)]);
            }((w = o, v = tUe({
              localProvider: this.options.localProvider,
              resolveClassifierModelId: () => this.options.smartModeClassifierModelId ?? h.modelDetails.modelId,
              resolveClassifierModelParameters: () => h.parameters,
              userAgent: this.options.userAgent,
              customHeaders: p,
              reasoningReplay: this.options.reasoningReplay,
              reasoningReplayLatch: this.reasoningReplayLatch
            }), new DG.dSv(w, [[DG.XPF, new VRe(v, w)]])), new Tge()), new nge()) : o;
          var w, v;
          const {
              privacyMode: _
            } = this.options,
            b = OJe(h.modelDetails.modelId),
            S = wG(s, _),
            k = new BRe({
              generationUUID: d,
              conversationId: u.conversationId,
              uploadEligible: _ === Vc.Y.USAGE_CODEBASE_TRAINING_ALLOWED && void 0 !== pOe(),
              onSnapshot: e => {
                !function (e) {
                  const t = pOe();
                  void 0 !== t && (bOe(t), _Oe(t, {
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
            x = this.options.maxRetries ?? 0,
            E = !0 !== (u.disableLocalRateLimitHandling ?? this.options.disableLocalRateLimitHandling?.()),
            I = () => !0 === u.endlessRetries?.() || !1 !== u.enableAgentRetries && x > 0;
          let T = !1;
          const C = async (e, {
              state: t,
              action: r,
              checkpointHandler: n,
              attempt: s,
              attemptRequestId: a,
              notifyApplicationProgress: c
            }) => {
              const m = E && I();
              T = m;
              const w = {
                  ...S,
                  sendUpdate: (e, t) => (function (e) {
                    return lJe.has(e.message.case ?? "");
                  }(t) && c(), S.sendUpdate(e, t))
                },
                v = await async function (e, t, r) {
                  if (void 0 === oUe(t)) return t;
                  const n = await r.get(DG.MZM).execute(e, new cM._K());
                  if ("success" !== n.result.case || void 0 === n.result.value.requestContext) return t;
                  const s = t.clone(),
                    o = oUe(s);
                  if (void 0 === o) return t;
                  const i = n.result.value.requestContext;
                  return o.tools = i.tools.map(e => e.clone()), o.mcpInstructions = i.mcpInstructions.map(e => e.clone()), o.mcpFileSystemOptions = i.mcpFileSystemOptions?.clone(), o.mcpMetaToolOptions = i.mcpMetaToolOptions?.clone(), o.mcpInfoComplete = i.mcpInfoComplete, o.mcpFileSystemInfoComplete = i.mcpFileSystemInfoComplete, s;
                }(e, r, o),
                x = await iFe({
                  modelId: h.modelDetails.modelId,
                  modelParameters: h.parameters,
                  localProvider: this.options.localProvider,
                  userAgent: this.options.userAgent,
                  customHeaders: p,
                  reasoningReplay: this.options.reasoningReplay,
                  reasoningReplayLatch: this.reasoningReplayLatch,
                  ...(m ? {
                    maxRetries: 0
                  } : {}),
                  requestLogMetadata: {
                    generationUUID: d,
                    attemptRequestId: a,
                    attempt: s,
                    conversationId: u.conversationId
                  },
                  promptQualityCapture: k,
                  ...(void 0 === u.onGatewayRequest ? {} : {
                    gatewayTiming: {
                      requestId: d,
                      attempt: s,
                      onTiming: u.onGatewayRequest
                    }
                  })
                }),
                C = new SMe(RFe({
                  modelId: h.modelDetails.modelId,
                  modelInfo: b,
                  localProvider: this.options.localProvider,
                  baseUrl: f,
                  apiKey: "http" === this.options.localProvider.kind ? BJe(this.options.localProvider).apiKey : void 0,
                  userAgent: this.options.userAgent,
                  customHeaders: p,
                  reasoningReplay: this.options.reasoningReplay,
                  reasoningReplayLatch: this.reasoningReplayLatch,
                  conversationId: u.conversationId,
                  conversationGroupId: u.conversationGroupId,
                  customSystemPrompt: u.customSystemPrompt,
                  excludeWorkspaceContext: u.excludeWorkspaceContext,
                  isSubagent: kMe(u),
                  action: v,
                  availableModels: this.options.availableModels?.(),
                  subagentModelOverrides: u.subagentModelOverrides,
                  serializeSubagentStatesAsBlobRefs: u.serializeSubagentStatesAsBlobRefs,
                  enablePromptMessageReadCache: u.enablePromptMessageReadCache ?? this.options.enablePromptMessageReadCache?.(),
                  enableWebTools: this.options.enableWebTools,
                  enableGenerateImage: this.options.enableGenerateImage,
                  contextLength: x.contextLength,
                  smartModeClassifierMode: g,
                  enableAgentStoreConflictNotices: this.options.enableAgentStoreConflictNotices,
                  writeBarrierTimeoutMs: this.options.getWriteBarrierTimeoutMs?.(),
                  resolveWriteBarrierTimeoutMs: this.options.getWriteBarrierTimeoutMs,
                  recordAgentStoreWriteBarrier: this.options.recordAgentStoreWriteBarrier,
                  nonFileRules: this.options.nonFileRules
                }), x.promptToolSession, w, y, i, new Tu(x.promptSession, !1, {
                  enableRetryRateLimited: !m
                }), new _G());
              await C.runStream(e, Y$(t, _), bU(v, _), l, (e, t) => n.handleCheckpoint(e, t));
            },
            P = async t => {
              if (!E) return void (await C(e, t));
              const [r, n] = e.withCancel();
              try {
                await C(r, t);
              } catch (e) {
                throw n(new Error("Agent turn attempt failed")), e;
              }
            },
            A = e => e instanceof RMe ? e : function (e, t) {
              const r = function (e) {
                  const t = YFe(e)?.responseBody;
                  if ("string" != typeof t) return;
                  let r;
                  try {
                    r = JSON.parse(t);
                  } catch {
                    return;
                  }
                  if (!mUe(r)) return;
                  const n = mUe(r.error) ? r.error : r,
                    s = hUe(n, "message") ?? hUe(n, "error");
                  if (void 0 === s) return;
                  const o = hUe(n, "code") ?? hUe(n, "type") ?? (n === r ? void 0 : hUe(r, "code") ?? hUe(r, "type")),
                    i = fUe(s);
                  return void 0 !== o ? `${fUe(o)}: ${i}` : i;
                }(e),
                n = YFe(e),
                s = function (e) {
                  switch (e) {
                    case 401:
                      return "Unauthorized (HTTP 401): your API key/token was rejected — refresh it and try again.";
                    case 403:
                      return "Forbidden (HTTP 403): your API key/token was rejected or lacks access — refresh it and try again.";
                    default:
                      return;
                  }
                }(n?.statusCode),
                o = r ?? (e instanceof Error ? e.message : String(e)),
                i = s ? r ? `${s} (${r})` : s : o,
                a = void 0 !== n,
                c = {
                  cause: e instanceof Error ? e : void 0,
                  requestId: t.requestId,
                  displayInfo: {
                    title: a ? dUe : pUe,
                    detail: `${i}\n\nModel: ${t.modelId}\nProvider: ${t.providerLabel}`,
                    isRetryable: !1
                  }
                };
              return a ? new uUe(i, c) : new RMe(i, c);
            }(e, {
              requestId: d,
              modelId: h.modelDetails.modelId,
              providerLabel: f
            });
          let R = "success";
          try {
            await pJe({
              ctx: e,
              state: t,
              action: r,
              checkpointHandler: c,
              runOptions: u,
              requestId: d,
              logging: {
                tag: "local_agent_retries",
                diagnostics: lUe
              },
              cancellation: {
                shortCircuit: t => e.canceled || aUe(t),
                toCancelledError: cUe
              },
              hooks: {
                runAttempt: P,
                classify: (e, t) => {
                  const r = t.endlessRetries ? Number.POSITIVE_INFINITY : !1 === u.enableAgentRetries ? 0 : x,
                    n = T && !I(),
                    s = KFe(e) && (t.attempt < r || n);
                  if (function (e) {
                    const t = pOe();
                    void 0 !== t && (bOe(t), _Oe(t, {
                      type: "agentTurnError",
                      timestamp: new Date().toISOString(),
                      ...e.metadata,
                      modelId: e.modelId,
                      endpointUrl: e.endpointUrl,
                      willRetry: e.willRetry,
                      errorChain: dOe(e.error)
                    }));
                  }({
                    metadata: {
                      generationUUID: d,
                      attemptRequestId: t.attemptRequestId,
                      attempt: t.attempt,
                      conversationId: u.conversationId
                    },
                    modelId: h.modelDetails.modelId,
                    endpointUrl: f,
                    willRetry: s,
                    error: e
                  }), !s) return {
                    action: "throw",
                    error: A(e)
                  };
                  const o = E ? YFe(e) : void 0;
                  if (429 === o?.statusCode) {
                    const e = FFe(o.responseHeaders);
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
            throw R = e.canceled || aUe(t) ? "aborted" : "errored", t;
          } finally {
            try {
              await k.finalize(R);
            } catch (t) {
              sUe.error(e, "Failed to finalize local Prompt Quality capture", t);
            }
          }
        }
        resolveModel(e, t) {
          const r = t.requestedModel?.modelId;
          return r ? {
            modelDetails: new L.Gmx({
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
      function aUe(e) {
        return e instanceof MMe || (e instanceof Qu.T ? e.code === Xu.C.Canceled : e instanceof Error && "AbortError" === e.name);
      }