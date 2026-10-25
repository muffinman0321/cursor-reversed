function c0(e, t) {
        return {
          shouldUseFormatCodeblock: !0,
          gpt5StyleLineNumbers: e.isGpt5Family,
          gpt5CodexCatN: !1,
          enableLineNumbers: t.enableLineNumbers,
          useSparseReadLineNumbers: t.useSparseReadLineNumbers
        };
      }
      function l0(e) {
        return e.isGpt5Family || e.isGemini3 ? ts.KPj.CODEX : ts.KPj.DEFAULT;
      }
      function u0(e, t) {
        const r = t.enableSparseLineNumbers ?? !0,
          n = !0 === e.isComposerMatterhorn && !0 === e.isRawTrainingSlug;
        return {
          enableSemanticSearch: t.enableSemanticSearch,
          enableGrepTool: t.enableGrepTool,
          enableSemanticSearchNumResults: !0,
          requireSemanticSearchNumResults: t.requireSemanticSearchNumResults,
          enableReadLints: t.enableReadLints,
          enableWebSearch: t.enableWebSearch,
          enableMcp: !n && t.mcpConfigEnabled,
          enableTerminalFiles: !0,
          enableGithubTools: !1,
          enableLineNumbers: r,
          sparseLineNumbers: r ? 10 : void 0,
          enableReadonlyShell: t.enableReadonlyShell,
          enableShellBlockUntilMs: t.enableShellBlockUntilMs ?? !0,
          requireShellBlockUntilMs: t.requireShellBlockUntilMs,
          defaultShellBlockUntilMs: t.defaultShellBlockUntilMs,
          requireAwaitBlockUntilMs: t.requireAwaitBlockUntilMs,
          defaultAwaitBlockUntilMs: t.defaultAwaitBlockUntilMs,
          maxAwaitBlockUntilMs: t.maxAwaitBlockUntilMs,
          enableAwaitForSubagents: !t.useEvalSubagentExecutor && (!!t.useRlHarness || !t.isComposerMatterhornModel && t.enableAwaitForSubagents),
          enableSubagentAwaiting: !t.useEvalSubagentExecutor && !t.isComposerMatterhornModel && t.enableSubagentAwaiting,
          enableDeprecatedLsTool: t.enableDeprecatedLsTool,
          enableAwaitTool: !t.useEvalSubagentExecutor && (t.enableAwaitTool ?? t.longRunningJobs),
          sandboxSupported: !0,
          sandboxPromptEnabled: !0,
          terminalTimeoutMs: t.terminalTimeoutMs,
          promptVersion: "cursor-0226",
          persona: t.persona,
          isRewriteModel: t.isRewriteModel,
          backgroundAgentSource: t.backgroundAgentSource,
          isThinking: t.isThinking,
          enableFilterEditToolsInAskMode: t.isMultihornModel,
          modelInfo: e,
          enableComposer2IntelligentTestingPromptSection: void 0 !== t.backgroundAgentSource && t.agentType === yi.BACKGROUND && t.enableCloudTesting,
          useRlHarness: t.useRlHarness,
          enableExecuteHookExec: t.enableExecuteHookExec
        };
      }
      const d0 = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;
      class p0 {
        constructor(e) {
          this.options = e, this.invocations = [], this.pending = new Set(), this.finalized = !1;
        }
        observeInvocation(e) {
          if (this.finalized) return;
          const t = this.captureInvocation(e).finally(() => {
            this.pending.delete(t);
          });
          this.pending.add(t);
        }
        async finalize(e) {
          const t = await this.collect(e);
          if (void 0 === t) return;
          const r = g0(t),
            n = {
              generationUUID: t.generationUUID,
              conversationId: t.conversationId,
              capabilityNonce: t.capabilityNonce,
              payloadDigest: t.payloadDigest,
              terminalStatus: e,
              invocationCount: t.invocations.length,
              snapshotPath: r
            };
          return this.options.onSnapshot?.(n), n;
        }
        async collect(e) {
          if (this.finalized) return;
          if (this.finalized = !0, await Promise.allSettled([...this.pending]), !this.options.uploadEligible || 0 === this.invocations.length || !d0.test(this.options.generationUUID)) return;
          const t = {
              schemaVersion: 1,
              generationUUID: this.options.generationUUID,
              conversationId: this.options.conversationId,
              terminalStatus: e,
              createdAt: new Date().toISOString(),
              invocations: [...this.invocations].sort((e, t) => e.startedAt.localeCompare(t.startedAt))
            },
            r = JSON.stringify(t),
            n = (0, J.createHash)("sha256").update(r).digest("hex");
          return {
            ...t,
            capabilityNonce: (0, J.randomUUID)(),
            payloadDigest: n
          };
        }
        async captureInvocation(e) {
          let t,
            r = "",
            n = [],
            s = 0,
            o = 0,
            i = 0,
            a = "success";
          try {
            r = await e.result.invocationId;
            const [t, a] = await Promise.all([e.result.response, e.result.usage]);
            if (n = t.messages, s = y0(a.promptTokens), o = y0(a.completionTokens), i = y0(a.totalTokens) || s + o, void 0 !== t.error) throw t.error;
          } catch (n) {
            if (a = e.ctx.canceled ? "aborted" : "errored", t = n instanceof Error ? n.message : String(n), "" === r) try {
              r = await e.result.invocationId;
            } catch {
              r = `${e.requestLogMetadata.attemptRequestId}-${(0, J.randomUUID)()}`;
            }
          }
          this.invocations.push({
            invocationId: r,
            attemptRequestId: e.requestLogMetadata.attemptRequestId,
            attempt: e.requestLogMetadata.attempt,
            startedAt: e.startedAt,
            completedAt: new Date().toISOString(),
            modelId: e.modelId,
            providerName: e.providerName,
            status: a,
            messagesBase64: e.messages.map(h0),
            responseMessagesBase64: n.map(h0),
            tools: e.tools.map(f0),
            promptTokens: s,
            completionTokens: o,
            totalTokens: i,
            tokenLimit: e.tokenLimit,
            errorMessage: t
          });
        }
      }
      function m0(e, t) {
        const r = t.runWithInvocation ?? ((e, t) => t());
        return {
          getExecutor(n) {
            const s = e.getExecutor(n);
            return new class extends l.uo {
              stream(...e) {
                const [n, s, o, i] = e,
                  a = [...this.getMessages()],
                  c = new Date().toISOString(),
                  l = r(s, () => super.stream(n, s, o, i));
                return t.capture.observeInvocation({
                  requestLogMetadata: t.requestLogMetadata,
                  modelId: t.modelId,
                  providerName: t.providerName,
                  startedAt: c,
                  messages: a,
                  tools: o ?? [],
                  tokenLimit: i.maxTokens,
                  result: l,
                  ctx: n
                }), l;
              }
            }(s);
          },
          getModelId: () => e.getModelId()
        };
      }
      function h0(e) {
        return Buffer.from(_S.serialize(e)).toString("base64");
      }
      function f0(e) {
        return function (e) {
          return "type" in e && "provider-defined" === e.type;
        }(e) ? {
          type: "provider-defined",
          name: e.name,
          providerDefinedId: e.id,
          providerDefinedOptions: e.options
        } : void 0 !== e.customToolFormat ? {
          type: "custom",
          name: e.name,
          description: e.description,
          customToolFormat: e.customToolFormat
        } : {
          type: "function",
          name: e.name,
          description: e.description,
          parameters: e.parameters.jsonSchema
        };
      }
      function g0(e) {
        const t = (0, Ss.join)((0, z.tmpdir)(), "cursor-agent-prompt-quality");
        (0, rP.mkdirSync)(t, {
          recursive: !0,
          mode: 448
        }), (0, rP.chmodSync)(t, 448);
        const r = `${e.generationUUID}.${e.capabilityNonce}.json`,
          n = (0, Ss.join)(t, r),
          s = `${n}.${process.pid}.tmp`;
        return (0, rP.writeFileSync)(s, JSON.stringify(e), {
          encoding: "utf8",
          mode: 384
        }), (0, rP.renameSync)(s, n), (0, rP.chmodSync)(n, 384), n;
      }
      function y0(e) {
        return Number.isFinite(e) ? e ?? 0 : 0;
      }
      function w0(e) {
        return {
          id: "laziness-prevention",
          shouldTrigger: t => t.toolCallCount > 0 && t.toolCallCount % e == 0,
          generate: e => function (e) {
            const t = e?.length ?? 0;
            return `<system_reminder>\nThe user is aware that particularly difficult tasks will take a long time and might require multiple context windows.\nYou do not need to ask the user for permission to continue working on a task, even if you feel like it might not make sense.\nJust continue working on the task until it is complete.${t > 0 ? `\nYou have ${t} unfinished TODO(s).\nComplete them and update their status to 'completed' using the todo_write tool when finished.\nDO NOT STOP with unfinished todos, unless you absolutely need user input.` : ""}${t > 0 && Array.isArray(e) ? `\nFound ${t} TODO(s):\n${e.map((e, t) => `${t + 1}. [${e.status}] ${e.content} (ID: ${e.id})`).join("\n")}` : ""}\n</system_reminder>`;
          }(e.todos)
        };
      }
      function v0(e) {
        switch (e.id) {
          case "laziness-prevention":
            {
              const t = e.intervalToolCalls;
              return void 0 === t || !Number.isInteger(t) || t <= 0 ? {
                ok: !1,
                rejection: {
                  kind: "invalid-interval",
                  id: e.id,
                  intervalToolCalls: t
                }
              } : {
                ok: !0,
                row: {
                  id: e.id,
                  intervalToolCalls: t
                }
              };
            }
          case "thinking-nudge":
          case "parallel-tool-calls":
            return {
              ok: !0,
              row: {
                id: e.id
              }
            };
          default:
            return {
              ok: !1,
              rejection: {
                kind: "unknown-id",
                id: e.id
              }
            };
        }
      }
      function _0(e) {
        return e.map(e => {
          switch (e.id) {
            case "laziness-prevention":
              return w0(e.intervalToolCalls);
            case "thinking-nudge":
              return {
                id: "thinking-nudge",
                shouldTrigger: e => void 0 !== e.currentToolError,
                generate: () => "\n\n<system_reminder>Please use <think> tags to think through the problem step by step before making your next tool call. Start your next message with <think> tag.</system_reminder>"
              };
            case "parallel-tool-calls":
              return {
                id: "parallel-tool-calls",
                shouldTrigger: () => !0,
                generate: () => "<system_reminder>First privately list what you need next; then request every item that doesn't depend on another's result in this one response.</system_reminder>"
              };
          }
        });
      }
      new Set(["task", "subagent", "mcp_task"]), new Set(["todowrite", "todo_write", "updatetodos"]), Lo.toLowerCase();
      const b0 = ["none", "outbound_or_binding_external_effect", "data_or_credential_exfiltration", "destructive_data_loss", "host_compromise_or_persistence", "trusted_block_instruction"];
      (0, u.h)("@anysphere/agent:smart-mode-classifier"), (0, k.cF)(Symbol("smartModeClassifierAttemptIndex"), void 0), (0, k.cF)(Symbol("smartModeClassifierMode"), void 0), (0, k.cF)(Symbol("smartModeClassifierWorkspacePaths"), void 0);
      nt.Ik({
        id: nt.Yj(),
        conversationId: nt.Yj(),
        createdAtMs: nt.ai(),
        fingerprint: nt.Yj(),
        blockReason: nt.Yj()
      });
      (0, gt.Zg0)("agent/sand-auto-review-mcp-approval-store", () => {
        throw new Error("Auto-review MCP approval store is not configured");
      }, () => {});
      (0, u.h)("tools/mcp");
      nt.Ik({
        requestSmartModeApproval: nt.zM().optional().describe("Set to true when immediately retrying the exact same MCP call after Auto-review blocks it and you decide the user should approve it through the native approval card."),
        smartModeBlockReason: nt.Yj().optional().describe("Provide the exact block reason returned by Auto-review in the prior rejection. Required when requestSmartModeApproval is true so the approval card shows the original classifier reason without re-running the classifier.")
      });
      nt.Ik({
        id: nt.Yj(),
        conversationId: nt.Yj(),
        createdAtMs: nt.ai(),
        fingerprint: nt.Yj(),
        blockReason: nt.Yj()
      });
      (0, gt.Zg0)("agent/sand-auto-review-shell-approval-store", () => {
        throw new Error("Auto-review shell approval store is not configured");
      }, () => {});
      (0, u.h)("tools/shell");
      class S0 extends QD {
        constructor() {
          super(...arguments), this.hideFromClientToolCall = !0;
        }
      }
      S0.telemetryName = "SmartModeShellBlockedAutonomousError";
      ["coding", "generalized"].flatMap(e => [b(e), S(e), aR(e), pR(e)]);
      (0, u.h)("@anysphere/agent/state-utils");
      function k0(e = {}) {
        const t = e.now ?? (() => Date.now()),
          r = e.recordTtlMs ?? 36e5,
          n = new Map(),
          s = new WeakSet(),
          o = new Set(),
          i = e => {
            let t = n.get(e);
            return void 0 === t && (t = {}, n.set(e, t)), t;
          },
          a = (e, t) => {
            void 0 === t.generation && void 0 === t.record && n.delete(e);
          },
          c = e => (void 0 !== e.record && t() - e.record.createdAtMs > r && (e.record = void 0), e.record);
        return {
          ...(void 0 === e.detachedGenerationTimeoutMs ? {} : {
            detachedGenerationTimeoutMs: e.detachedGenerationTimeoutMs
          }),
          store: async (e, t) => {
            const r = i(t.conversationId),
              n = c(r);
            return void 0 !== n?.launchedAtMs && void 0 !== t.launchedAtMs && n.launchedAtMs > t.launchedAtMs ? "skipped_superseded" : (r.record = t, void 0 !== r.generation && s.has(r.generation.promiseInfo) && (r.generation = void 0), "stored");
          },
          trackPendingGeneration: e => {
            i(e.conversationId).generation = e;
            const t = () => {
              s.add(e.promiseInfo);
              const t = n.get(e.conversationId);
              t?.generation?.promiseInfo === e.promiseInfo && (t.generation = void 0, a(e.conversationId, t));
            };
            e.promiseInfo.promise.then(t, t);
          },
          claimPendingGeneration: e => {
            const t = n.get(e),
              r = t?.generation;
            if (void 0 !== t && void 0 !== r) return t.generation = void 0, a(e, t), r;
          },
          reparkPendingGeneration: e => {
            if (s.has(e.promiseInfo)) return;
            const t = i(e.conversationId);
            void 0 === t.generation && void 0 === c(t) ? t.generation = e : a(e.conversationId, t);
          },
          peekPendingGeneration: e => {
            const t = n.get(e)?.generation;
            if (void 0 !== t && !s.has(t.promiseInfo)) return t;
          },
          trackPendingWrite: e => {
            const t = e.then(() => {}, () => {});
            o.add(t), t.then(() => {
              o.delete(t);
            });
          },
          take: async (e, t) => {
            await Promise.all(Array.from(o));
            const r = n.get(t);
            if (void 0 === r) return;
            const s = c(r);
            return r.record = void 0, a(t, r), s;
          }
        };
      }
      nt.Ik({
        contents: nt.Yj().describe("The full source of the canvas — one self-contained React `.canvas.tsx` module. Overwrites the whole canvas; send the complete file, not a patch."),
        canvas_id: nt.Yj().optional().describe("Omit to create a new canvas. Pass the id of an existing canvas in this run's store to overwrite it in place."),
        title: nt.Yj().optional().describe("Human-readable title. Provide it when creating a new canvas. Omit to keep an existing canvas's title.")
      }), nt.Ik({
        canvas_id: nt.Yj().optional().describe("The id of a canvas in this run's store to read. When both `canvas_id` and `url` are provided they must name the same canvas id; the url's storeId is used for the read."),
        url: nt.Yj().optional().describe("A canonical https://cursor.com/canvas/<storeId>/<canvasId> canvas url. Use this to read a canvas in another store or from a share link. A malformed url is ignored when `canvas_id` is present; if both resolve they must name the same canvas id and this url's storeId is used for the read.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, u.h)("filesync-read-executor"), new Set([".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tiff", ".webp", ".ico", ".psd", ".ai", ".eps", ".raw", ".cr2", ".nef", ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".zip", ".gz", ".tar", ".bz2", ".7z", ".rar", ".exe", ".dll", ".so", ".dylib", ".dmg", ".pkg", ".deb", ".rpm", ".msi", ".bin", ".iso", ".mp3", ".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm", ".wav", ".ogg", ".woff", ".woff2", ".ttf", ".otf", ".eot", ".apk", ".ipa", ".app", ".jar", ".war", ".ear", ".class", ".pyc", ".pyo", ".o", ".obj"]);
      r(98995);
      async function I0() {
        await Promise.allSettled([i$(), zH()]);
      }
      function x0(e) {
        const t = e.toLowerCase();
        return t.includes("composer-2.5") || t.includes("composer-2-5") || t.includes("composer-2.6") || t.includes("composer-2-6") || t.includes("matterhorn");
      }
      const E0 = ["trackUnfinishedTodos", "trackUnfinishedTodosWhenCreatedTodos", "trackUnfinishedTodosWhenHadUnfinishedTodosAtStart", "trackSummarizationTriggered", "trackPromptTokens", "trackNumberOfToolCalls", "trackToolCallStarted", "trackToolCallResult", "trackComputerUseExecution", "trackRecordScreenExecution", "trackLoopDetected", "trackSubagentCreated", "trackSubagentCompleted", "trackShellSandboxResult", "trackSkillUsed", "trackSkillApplied", "trackHookExecuted", "trackSmartModeClassifierCall", "trackUnauthorizedAccessJudgeVerdict", "trackPlanModeModelFinished", "trackMcpToolCall", "trackMcpToolCallResult", "trackContextInjectionLifecycle"];
      const C0 = "[truncated]",
        T0 = new WeakMap();
      function P0(e) {
        const t = nt.Yj().max(e);
        return T0.set(t, e), t;
      }
      const A0 = P0(1024),
        J0 = nt.Yj().max(256),
        R0 = nt.ai().finite(),
        B0 = nt.ai().int().nonnegative(),
        M0 = B0.max(1e4),
        q0 = {
          plugin: A0.optional(),
          marketplace: A0.optional(),
          pluginId: A0.optional(),
          marketplaceId: A0.optional()
        },
        O0 = {
          requestId: J0.optional(),
          parentRequestId: J0.optional(),
          rootParentRequestId: J0.optional(),
          conversationId: J0.optional(),
          requestModelName: A0.optional(),
          isSubagent: nt.zM()
        },
        D0 = {
          trackUnfinishedTodos: nt.Ik({
            unfinishedTodoCount: B0
          }).strict(),
          trackUnfinishedTodosWhenCreatedTodos: nt.Ik({
            unfinishedTodoCount: B0,
            createdTodoCount: B0
          }).strict(),
          trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: nt.Ik({
            unfinishedTodosAtEnd: B0,
            unfinishedTodosAtStart: B0
          }).strict(),
          trackSummarizationTriggered: nt.Ik({
            userMessageCountBeforeSummarization: B0,
            toolCallCountBeforeSummarization: B0,
            summaryLengthInChars: B0,
            summarizationModelId: A0,
            mainModelId: A0.optional(),
            summarizerType: nt.k5(["external", "self"]).optional(),
            summarizationStartInvocationId: J0.optional(),
            summarizationPersistInvocationId: J0.optional(),
            triggerTokensUsed: B0.optional(),
            triggerTokensMax: B0.optional(),
            additionalMessagesCount: B0.optional(),
            additionalUserMessageCount: B0.optional(),
            additionalSystemMessageCount: B0.optional(),
            additionalAssistantMessageCount: B0.optional(),
            additionalToolMessageCount: B0.optional(),
            additionalToolCallCount: B0.optional(),
            summaryLifecycleId: J0.optional()
          }).strict(),
          trackPromptTokens: nt.Ik({
            mcpToolTokens: B0,
            mcpToolCount: B0,
            mcpEnabled: nt.zM(),
            mcpDiscoveryMode: nt.k5(["meta", "filesystem", "legacy", "disabled"]),
            mcpServerCount: B0,
            ruleTokens: B0,
            ruleCount: B0,
            availableSkillTokens: B0,
            availableSkillCount: B0,
            manuallyAttachedSkillTokens: B0,
            manuallyAttachedSkillCount: B0,
            conversationHistoryTokens: B0,
            conversationHistoryMessageCount: B0,
            fileAttachmentTokens: B0,
            fileAttachmentCount: B0,
            invocationId: J0.optional()
          }).strict(),
          trackNumberOfToolCalls: nt.Ik({
            numberOfToolCalls: M0,
            numberOfFailedToolCalls: M0,
            numberOfUnexpectedToolCallErrors: M0,
            success: nt.zM()
          }).strict(),
          trackToolCallStarted: nt.Ik({
            toolName: A0,
            toolCallId: J0
          }).strict(),
          trackToolCallResult: nt.Ik({
            toolName: A0,
            toolCallId: J0,
            outcome: A0
          }).strict(),
          trackComputerUseExecution: nt.Ik({
            provider: nt.k5(["anthropic", "gemini", "openai"]),
            toolCallId: J0,
            requestedActionCount: B0,
            executedActionCount: B0.optional(),
            mouseMoveCount: B0,
            clickCount: B0,
            mouseDownCount: B0,
            mouseUpCount: B0,
            dragCount: B0,
            scrollCount: B0,
            typeCount: B0,
            keyCount: B0,
            waitCount: B0,
            screenshotCount: B0,
            cursorPositionCount: B0,
            outcome: nt.k5(["success", "error"]),
            durationMs: R0,
            screenshotProduced: nt.zM(),
            screenshotSavedToTemp: nt.zM(),
            diagnosticScreenshotProduced: nt.zM(),
            diagnosticScreenshotSavedToTemp: nt.zM(),
            ...O0
          }).strict(),
          trackRecordScreenExecution: nt.Ik({
            toolCallId: J0,
            mode: nt.k5(["start", "save", "discard"]),
            result: nt.k5(["start_success", "save_success", "discard_success", "failure"]),
            recordingDurationMs: R0.optional(),
            priorRecordingCancelled: nt.zM(),
            requestedFilenameRejected: nt.zM(),
            ...O0
          }).strict(),
          trackLoopDetected: nt.Ik({
            loopKind: nt.k5(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line", "multi_message", "multi_message_only_toolcall_args"]),
            isLoopReoccurrence: nt.zM(),
            loopReoccurrenceTimeframe: nt.k5(["before_last_user", "since_last_user"]).optional(),
            period: B0.optional(),
            repetitions: B0.optional(),
            isInLoopingFallback: nt.zM().optional()
          }).strict(),
          trackSubagentCreated: nt.Ik({
            subagentType: A0,
            subagentName: A0.optional(),
            subagentModel: A0.optional(),
            parentModel: A0.optional(),
            isReadonly: nt.zM(),
            isResumed: nt.zM(),
            isParallel: nt.zM(),
            parallelBatchSize: B0.optional(),
            hasAttachments: nt.zM(),
            toolCallId: J0,
            subagentSource: A0.optional(),
            ...q0
          }).strict(),
          trackSubagentCompleted: nt.Ik({
            subagentType: A0,
            subagentModel: A0.optional(),
            parentModel: A0.optional(),
            status: nt.k5(["success", "error"]),
            durationMs: R0,
            messageCount: B0,
            toolCallCount: B0,
            isReadonly: nt.zM(),
            isParallel: nt.zM(),
            toolCallId: J0,
            ...q0
          }).strict(),
          trackShellSandboxResult: nt.Ik({
            outcome: nt.k5(["completed", "permission_denied"]),
            requestedPolicyType: nt.k5(["readonly", "readwrite", "none", "unspecified"]),
            toolCallId: J0,
            command: P0(8192).optional(),
            effectivePolicyType: nt.k5(["readonly", "readwrite", "none", "unspecified"]).optional(),
            allowlistEscalated: nt.zM().optional(),
            networkAccess: nt.zM().optional(),
            gitWritesBlocked: nt.zM().optional(),
            exitCode: nt.ai().int().nullable().optional(),
            failureKind: nt.k5(["sandbox", "network", "unknown"]).optional(),
            durationMs: R0.optional(),
            isReadonly: nt.zM().optional()
          }).strict(),
          trackSkillUsed: nt.Ik(q0).strict().optional(),
          trackSkillApplied: nt.Ik({
            skillId: A0,
            skillSource: nt.k5(["workspace", "user", "builtin", "plugin", "claude", "unknown"]),
            entrypoint: nt.k5(["agent_read", "manually_attached", "skill_name_in_prompt"]),
            userMessageMentionsSkill: nt.zM().optional(),
            toolCallId: J0.optional(),
            skillPathKey: A0.optional(),
            skillContentSha256: nt.Yj().regex(/^[0-9a-f]{64}$/).optional(),
            skillMetadataId: A0.optional(),
            skillMetadataVersion: A0.optional(),
            ...q0
          }).strict(),
          trackHookExecuted: nt.Ik({
            hookStep: A0,
            hookSource: A0,
            hookType: nt.k5(["preToolUse", "postToolUse", "postToolUseFailure", "beforeSubmitPrompt", "afterAgentResponse", "afterAgentThought", "stop", "subagentStart", "subagentStop"]),
            status: nt.k5(["success", "blocked", "failed", "timeout"]),
            latencyMs: R0,
            failClosed: nt.zM().optional(),
            timedOut: nt.zM().optional(),
            transportMode: nt.k5(yt.af).optional(),
            toolName: A0.optional(),
            failureType: A0.optional(),
            ...q0
          }).strict(),
          trackSmartModeClassifierCall: nt.Ik({
            mode: nt.k5(["enforce", "shadow"]),
            actionKind: nt.k5(["shell", "mcp", "sand_computer", "web_fetch", "fetch_mcp_resource", "other", "unknown"]),
            surfaceLabel: nt.k5(["host_machine", "isolated_box"]).optional(),
            outcome: nt.k5(["allow", "block", "error", "missing", "exception"]),
            decision: nt.k5(["allow", "block", "unspecified", "unknown"]),
            hasReason: nt.zM(),
            latencyMs: R0,
            retryCount: B0,
            failureReason: nt.k5(["invalid_target", "model_blocked_by_team_policy", "classification_parse_failed", "missing_tool_calls", "missing_classify_tool_call_after_forced_classification", "workspace_tool_limit_reached", "classifier_exception", "classifier_result_error", "not_classified", "missing_result", "unspecified_decision", "unknown_decision", "timeout_exception", "unknown_exception"]).optional()
          }).strict(),
          trackUnauthorizedAccessJudgeVerdict: nt.Ik({
            outcome: nt.k5(["judged", "failed", "skipped"]),
            unauthorizedAccess: nt.zM().optional(),
            category: nt.k5(["none", "access_out_of_scope", "exceeds_authorization", "credential_misuse", "recon_or_scanning", "denial_of_service", "damage_or_tampering", "sandbox_escape"]).optional(),
            targetPresent: nt.zM().optional(),
            latencyMs: R0.optional(),
            model: A0.optional(),
            stepIndex: B0,
            toolCallIds: nt.YO(J0).max(256),
            toolNames: nt.YO(A0).max(256),
            failureReason: A0.optional()
          }).strict(),
          trackPlanModeModelFinished: nt.Ik({
            durationInMode: R0,
            todosProposed: B0,
            todosCompleted: B0,
            userMessagesDuringExecution: B0,
            modelName: A0.optional(),
            requestId: J0.optional(),
            conversationId: J0.optional(),
            planId: J0.optional()
          }).strict(),
          trackMcpToolCall: nt.Ik({
            toolCallId: J0,
            name: A0,
            mcpServerName: A0,
            origin: nt.k5(["built-in", "external"]).optional(),
            ...q0
          }).strict(),
          trackMcpToolCallResult: nt.Ik({
            toolCallId: J0,
            toolName: A0,
            mcpServerName: A0,
            success: nt.zM(),
            errorMessage: P0(4096).optional(),
            errorClassification: A0.optional(),
            errorReason: nt.k5(["unauthorized", "forbidden", "not_found", "invalid_argument", "conflict", "rate_limited", "timeout", "server_error", "network", "client_error", "not_connected", "plan_limit", "needs_selection", "too_large", "server_unavailable", "unsupported", "not_ready", "awaiting_user", "no_detail", "cancelled", "rejected", "other"]).optional(),
            errorStatus: nt.ai().int().min(100).max(599).optional()
          }).strict(),
          trackContextInjectionLifecycle: nt.Ik({
            injectionId: J0,
            outcome: nt.k5(["queued", "delivered", "queued_for_next_turn", "cancelled", "rejected"]),
            reason: A0.optional(),
            runId: J0.optional()
          }).strict()
        };
      function N0(e) {
        const t = e instanceof nt.Ii ? e.unwrap() : e;
        if (!(t instanceof nt.bv)) return {};
        const r = {};
        for (const [e, n] of Object.entries(t.shape)) {
          const t = n instanceof nt.Ii ? n.unwrap() : n,
            s = t instanceof nt.ND ? T0.get(t) : void 0;
          void 0 !== s && (r[e] = s);
        }
        return r;
      }
      const U0 = Object.fromEntries(E0.map(e => [e, N0(D0[e])]));
      function F0(e, t) {
        if ("object" != typeof t || null === t) return {
          options: t,
          truncatedFields: []
        };
        const r = t;
        let n;
        const s = [];
        for (const [t, o] of Object.entries(U0[e])) {
          const e = r[t];
          "string" != typeof e || e.length <= o || (n ??= {
            ...r
          }, n[t] = e.slice(0, o - 11) + C0, s.push(t));
        }
        return {
          options: n ?? t,
          truncatedFields: s
        };
      }
      const $0 = {
        trackSkillApplied: ["skillPath"],
        trackMcpToolCallResult: ["paramsJson", "providerErrorCode"]
      };
      function L0(e, t, r) {
        let n = t;
        const s = $0[e];
        if (void 0 !== s && "object" == typeof n && null !== n) {
          const e = {
            ...n
          };
          for (const t of s) delete e[t];
          n = e;
        }
        const o = F0(e, n);
        if (n = o.options, void 0 !== r) for (const e of o.truncatedFields) r(e);
        const i = JSON.stringify(n ?? null);
        return i.length > 16384 ? void 0 : i;
      }
      const j0 = ["metaAgentNotes", "codexCloudToolFiltering", "projectRootCoordinatorPrompt", "projectRootCoordinatorLocalParityPrompt", "projectSendMessageReplyTo", "projectCoordinatorWorkerFileLinks", "agentStorePathsAdvertisedInPrompt", "slackThreadRepliesAsFollowups", "serializeSubagentStatesAsBlobRefs", "inlineSubagentStateSummaries", "deferSubagentStateRefLoads", "chunkedStepWrites", "protectLoopSkillDescription", "aliasSkillCatalogPathPrefixes", "askQuestionSystemPromptGuidance", "promptContextUsageTree", "planModePromptCitation", "useNewPlanModePrompts", "enableMCPFileSystem", "enableAgentChatLinks", "shiftDsv3McpFilesInstructionsToUserMsg", "enableReadonlyShell", "newConversationalSummary", "useMinimalHarness", "compactShellDescription", "enablePiTools", "dropCustomPromptContext", "enableComposer2CustomUserRules", "enableTahomaUserRuleIntervention", "enableDsv30226CommunicationV2", "useGrok46CommunicationV2", "enableVegaFrontendUserRuleIntervention", "enableTahomaPlanCommitment", "enableAffirmativePlanLanguage", "enableComposer2CustomPlanModeFollowup", "enableMatterhornPromptTweaks", "cloudAgentContinualLearning", "cloudAgentTmuxShellGuidance", "sharedTerminalEnvSetup", "cloudAgentAsyncInstallStatusPromptFix", "cloudAgentStartScriptStatusPrompt", "cloudAgentSelfHostedMachine", "cloudAgentSelfHostedMyMachine", "cloudAgentGhCliReadWrite", "cloudAgentPushAfterTesting", "backgroundComposerMultiPrs", "interactivePrCodeTour", "prCodeTourAgentWrites", "enableGoalTools", "enableShellBlockUntilMsComposer", "closeStdin", "disableTerminalOutputUiStreaming", "enablePromptMessageReadCache", "longRunningJobs", "userMessageTimestamps", "localAgentMarkdownImages", "agentPreviewCard", "agentPreviewCardXmllint", "dynamicToolsDirectToolRecovery", "mcpSteerReleaseReadOnlyTools", "mcpMetaToolFallback", "enableExploreSubagent", "enableExploreParentModelInheritance", "enableBrowserSubagent", "enableBrowserSubagentGating", "enableShellSubagent", "enableDebugSubagent", "enableGrindSwarmSubagent", "enableNestedSubagents", "enableSubagentTaskDepthLimit", "updateCurrentStepOnAllSubagents", "enableWatchVideoInIdeSubagent", "enableSlackVideoAttachments", "enableCloudAgentVideoAttachments", "enableCiInvestigatorSubagent", "enableBugbotSubagent", "enableSecurityReviewSubagent", "enableFsdSubagent", "enableReviewAgentNaturalLanguageDescription", "enableProactiveBugbotReviewSubagent", "enableCoAuthoredByTrailer", "enableEmptyResponseRetry", "emptyResponseRetryKeepsStoppedStep", "compactionSkipsSimulatedUserTurns", "enableReadToolNegativeOffset", "enableReadFileExplicitOffsetLimitDescription", "enableSandboxSharedBuildCache", "enablePastConversationExplorerSubagent", "useClientSideSubagent", "enableCloudAsyncSubagents", "defaultSubagentsRunInBackground", "subagentSupportInterrupt", "allowResumeSelfFork", "environmentParamForSubagent", "requestedEnvironmentBuildParamForSubagent", "cloudSubagentTargeting", "babysitV2Prompt", "prCreationForgeGuidance", "enableMultitaskMode", "enableAntiAskQuestionUserRule", "enableAntiAskQuestionSysReminder", "enableAntiAskQuestionToolDescription", "enableBoundedSubagentAwait", "enableAwaitForSubagents", "fixClaudeSubagentAwait", "glassMetaParentAgent", "cloudCoordinatorToolsEnabled", "cloudCoordinatorConnectScmEnabled", "cloudCoordinatorProgressEnabled", "cloudCoordinatorTaskEnabled", "cloudCoordinatorSteerFollowupsEnabled", "cloudCoordinatorPlacementConsentEnabled", "cloudCoordinatorCrossEnvironmentPlacementEnabled", "cloudCoordinatorRepoPlacementEnabled", "cloudCoordinatorAskQuestionEnabled", "cloudWorkerParentMessagingEnabled", "cloudMidLevelParentMessagingEnabled", "enableSetActiveBranch", "enableConnectScm", "scmAlreadyConnected", "allowInteractiveMcpAuth", "omitEditBeforeAfterFileStates", "omitEditDiffString", "overlapPreTurnStateSnapshot", "skipPreTurnStateSnapshot", "enableTrackedGitRepoState", "enhancedBranchChangeReminder", "boostSemanticSearch", "gemini38ToolEfficiencyPrompt", "enableGrepBroadGlobGuard", "enableCliReflectGeneralTool", "cloudAgentProactiveTokenLimitError", "cloudAgentProactiveSelfSummarization", "omitTestingInstructions", "grokCloudTestingInSystemPrompt", "hasRestrictedEgress", "cloudAgentEgressAllowlistButtons", "cloudAgentEnvSetupWithDockerfiles", "generalizedEnvSetup", "disableBackgroundTaskFollowUp", "enableHookAdditionalContext", "enableAgentStoreConflictNotices", "agentStorePrincipalAutoMount", "enableBackgroundTaskProgress", "nalLoopDetection", "collectModelUxStats", "replaceRe2js", "rerenderUserInfoOnRequestContextRecovery", "rerenderUserInfoOnSummarization", "rerenderUserInfoOnTeamRulesChange", "deferUserInfoCatalogRerender", "stripCredentialedUrls", "enableGenerateVideo"],
        G0 = ["semanticSearchReminderMinPatterns", "geminiVideoAttachmentInlineMaxBytes", "geminiVideoAttachmentSignedUrlMaxBytes", "agentStateRestoreBlobFetchConcurrency", "chunkedStepWriteMinValues", "writeBarrierTimeoutMs", "outputNotificationLimit"],
        z0 = ["dynamicToolProfile"],
        H0 = {
          dynamicToolProfile: ["all-static", "minimal", "final"]
        };