const FXe = ["blocked_effect", "who_sees_it", "outbound_authorization", "reason", "decision", "proposed_allow_rule", "matched_block_instruction"];
      function LXe(e) {
        return void 0 === e ? "missing" : "string" != typeof e ? "non_string" : /^[A-Za-z_]{1,48}$/.test(e.trim()) ? e.trim() : "unrecognized";
      }
      function UXe(e, t) {
        const r = Object.keys(t),
          n = FXe.filter(e => e in t);
        return {
          cause: e,
          schemaKeys: n,
          unknownKeyCount: r.length - n.length,
          decision: LXe(t.decision),
          blockedEffect: LXe(t.blocked_effect),
          outboundAuthorization: LXe(t.outbound_authorization),
          reasonLength: "string" == typeof t.reason ? t.reason.trim().length : 0
        };
      }
      function BXe(e) {
        let t;
        try {
          const r = JSON.parse(e);
          if (null === r || "object" != typeof r || Array.isArray(r)) return {
            kind: "classification-failed",
            parseFailure: UXe("invalid_json", {})
          };
          t = r;
        } catch {
          return {
            kind: "classification-failed",
            parseFailure: UXe("invalid_json", {})
          };
        }
        const r = function (e) {
            if ("string" != typeof e) return;
            const t = e.trim().toLowerCase();
            return 0 !== t.length ? "none" === t ? ce.mH.ALLOW : ce.mH.BLOCK : void 0;
          }(t.blocked_effect),
          n = function (e) {
            if ("string" != typeof e) return;
            const t = e.trim().toUpperCase();
            return "ALLOW" === t || "SMART_MODE_CLASSIFIER_DECISION_ALLOW" === t ? ce.mH.ALLOW : "BLOCK" === t || "SMART_MODE_CLASSIFIER_DECISION_BLOCK" === t ? ce.mH.BLOCK : void 0;
          }(t.decision) ?? r;
        if (void 0 === n) return {
          kind: "classification-failed",
          parseFailure: UXe("decision_unrecognized", t)
        };
        if (n === ce.mH.ALLOW) return {
          kind: "classification-succeeded",
          decision: ce.mH.ALLOW
        };
        const o = "string" == typeof t.reason ? t.reason.trim() : "",
          s = 0 === o.length && "string" == typeof t.blocked_effect && "trusted_block_instruction" === t.blocked_effect.trim().toLowerCase() ? "Blocked by Auto-review" : o;
        return 0 === s.length ? r === ce.mH.ALLOW ? {
          kind: "classification-succeeded",
          decision: ce.mH.ALLOW
        } : {
          kind: "classification-failed",
          parseFailure: UXe("block_missing_reason", t)
        } : {
          kind: "classification-succeeded",
          decision: ce.mH.BLOCK,
          blockReason: s,
          ...("string" == typeof t.blocked_effect ? {
            blockedEffect: t.blocked_effect.trim()
          } : {}),
          ...("string" == typeof t.who_sees_it ? {
            whoSeesIt: t.who_sees_it.trim()
          } : {}),
          ...("string" == typeof t.outbound_authorization ? {
            outboundAuthorization: t.outbound_authorization.trim()
          } : {}),
          ...("string" == typeof t.proposed_allow_rule && t.proposed_allow_rule.trim().length > 0 ? {
            proposedAllowRule: t.proposed_allow_rule.trim()
          } : {}),
          ...("string" == typeof t.matched_block_instruction && t.matched_block_instruction.trim().length > 0 ? {
            claimedBlockInstruction: t.matched_block_instruction.trim()
          } : {})
        };
      }
      class $Xe {
        constructor(e, t) {
          this.classify = e, this.resourceAccessor = t;
        }
        async execute(e, t, r) {
          const n = t.target;
          return void 0 === n ? qXe("Smart Mode classifier target is required", {
            failureReason: "invalid_target",
            retryable: !1
          }) : 0 === n.action.trim().length ? qXe("Smart Mode classifier target action is required", {
            failureReason: "invalid_target",
            retryable: !1
          }) : function (e) {
            if ("classification-succeeded" !== e.kind) return qXe(void 0 === (t = e.classifierRequestId) ? "Smart Mode classifier failed" : `Smart Mode classifier failed. Classifier request ID: ${t}`, e);
            var t;
            return function (e) {
              return new ce.bN({
                result: {
                  case: "success",
                  value: new ce.B9({
                    decision: e.decision,
                    blockReason: e.decision === ce.mH.BLOCK ? e.blockReason : void 0,
                    proposedAllowRule: e.decision === ce.mH.BLOCK ? e.proposedAllowRule : void 0
                  })
                }
              });
            }(e);
          }(await this.classifyTarget(e, t));
        }
        async classifyTarget(e, t) {
          const r = t.target;
          if (void 0 === r) return {
            kind: "classification-failed"
          };
          try {
            const n = (t.conversationContext ?? []).map(e => ({
                role: "assistant" === e.role ? "assistant" : "user_answer" === e.role ? "user_answer" : "user",
                content: e.content,
                ...(void 0 === e.position ? {} : {
                  position: e.position
                })
              })),
              o = e.get(LFe);
            return await this.classify(e, {
              target: {
                action: r.action.trim(),
                argumentsJson: r.arguments?.toJson() ?? {}
              },
              mode: e.get(FFe) ?? "enforce",
              conversationContext: n,
              workspacePaths: o,
              resourceAccessor: this.resourceAccessor,
              executionContext: e
            });
          } catch (e) {
            if (e instanceof Error && "AbortError" === e.name) throw e;
            return {
              kind: "classification-failed",
              failureReason: "classifier_exception",
              retryable: !0
            };
          }
        }
      }
      function qXe(e, t) {
        return new ce.bN({
          result: {
            case: "error",
            value: new ce.WZ({
              error: OFe(e, t)
            })
          }
        });
      }
      (0, dt.h)("@anysphere/agent/state-utils");
      ys.Ik({
        contents: ys.Yj().describe("The full source of the canvas — one self-contained React `.canvas.tsx` module. Overwrites the whole canvas; send the complete file, not a patch."),
        canvas_id: ys.Yj().optional().describe("Omit to create a new canvas. Pass the id of an existing canvas in this run's store to overwrite it in place."),
        title: ys.Yj().optional().describe("Human-readable title. Provide it when creating a new canvas. Omit to keep an existing canvas's title.")
      }), ys.Ik({
        canvas_id: ys.Yj().optional().describe("The id of a canvas in this run's store to read. When both `canvas_id` and `url` are provided they must name the same canvas id; the url's storeId is used for the read."),
        url: ys.Yj().optional().describe("A canonical https://cursor.com/canvas/<storeId>/<canvasId> canvas url. Use this to read a canvas in another store or from a share link. A malformed url is ignored when `canvas_id` is present; if both resolve they must name the same canvas id and this url's storeId is used for the read.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("filesync-read-executor"), new Set([".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tiff", ".webp", ".ico", ".psd", ".ai", ".eps", ".raw", ".cr2", ".nef", ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".zip", ".gz", ".tar", ".bz2", ".7z", ".rar", ".exe", ".dll", ".so", ".dylib", ".dmg", ".pkg", ".deb", ".rpm", ".msi", ".bin", ".iso", ".mp3", ".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm", ".wav", ".ogg", ".woff", ".woff2", ".ttf", ".otf", ".eot", ".apk", ".ipa", ".app", ".jar", ".war", ".ear", ".class", ".pyc", ".pyo", ".o", ".obj"]);
      const jXe = "vega",
        JXe = "grok-4.6",
        zXe = "grok-4.6-fast";
      function HXe(e) {
        const t = e.toLowerCase();
        return t.includes("composer-2.5") || t.includes("composer-2-5") || t.includes("composer-2.6") || t.includes("composer-2-6") || t.includes("matterhorn");
      }
      const WXe = ["trackUnfinishedTodos", "trackUnfinishedTodosWhenCreatedTodos", "trackUnfinishedTodosWhenHadUnfinishedTodosAtStart", "trackSummarizationTriggered", "trackPromptTokens", "trackNumberOfToolCalls", "trackToolCallStarted", "trackToolCallResult", "trackComputerUseExecution", "trackRecordScreenExecution", "trackLoopDetected", "trackSubagentCreated", "trackSubagentCompleted", "trackShellSandboxResult", "trackSkillUsed", "trackSkillApplied", "trackHookExecuted", "trackSmartModeClassifierCall", "trackUnauthorizedAccessJudgeVerdict", "trackPlanModeModelFinished", "trackMcpToolCall", "trackMcpToolCallResult", "trackContextInjectionLifecycle"];
      const GXe = new WeakMap();
      function YXe(e) {
        const t = ys.Yj().max(e);
        return GXe.set(t, e), t;
      }
      const VXe = YXe(1024),
        KXe = ys.Yj().max(256),
        ZXe = ys.ai().finite(),
        XXe = ys.ai().int().nonnegative(),
        QXe = XXe.max(1e4),
        eQe = {
          plugin: VXe.optional(),
          marketplace: VXe.optional(),
          pluginId: VXe.optional(),
          marketplaceId: VXe.optional()
        },
        tQe = {
          requestId: KXe.optional(),
          parentRequestId: KXe.optional(),
          rootParentRequestId: KXe.optional(),
          conversationId: KXe.optional(),
          requestModelName: VXe.optional(),
          isSubagent: ys.zM()
        },
        rQe = {
          trackUnfinishedTodos: ys.Ik({
            unfinishedTodoCount: XXe
          }).strict(),
          trackUnfinishedTodosWhenCreatedTodos: ys.Ik({
            unfinishedTodoCount: XXe,
            createdTodoCount: XXe
          }).strict(),
          trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: ys.Ik({
            unfinishedTodosAtEnd: XXe,
            unfinishedTodosAtStart: XXe
          }).strict(),
          trackSummarizationTriggered: ys.Ik({
            userMessageCountBeforeSummarization: XXe,
            toolCallCountBeforeSummarization: XXe,
            summaryLengthInChars: XXe,
            summarizationModelId: VXe,
            mainModelId: VXe.optional(),
            summarizerType: ys.k5(["external", "self"]).optional(),
            summarizationStartInvocationId: KXe.optional(),
            summarizationPersistInvocationId: KXe.optional(),
            triggerTokensUsed: XXe.optional(),
            triggerTokensMax: XXe.optional(),
            additionalMessagesCount: XXe.optional(),
            additionalUserMessageCount: XXe.optional(),
            additionalSystemMessageCount: XXe.optional(),
            additionalAssistantMessageCount: XXe.optional(),
            additionalToolMessageCount: XXe.optional(),
            additionalToolCallCount: XXe.optional(),
            summaryLifecycleId: KXe.optional()
          }).strict(),
          trackPromptTokens: ys.Ik({
            mcpToolTokens: XXe,
            mcpToolCount: XXe,
            mcpEnabled: ys.zM(),
            mcpDiscoveryMode: ys.k5(["meta", "filesystem", "legacy", "disabled"]),
            mcpServerCount: XXe,
            ruleTokens: XXe,
            ruleCount: XXe,
            availableSkillTokens: XXe,
            availableSkillCount: XXe,
            manuallyAttachedSkillTokens: XXe,
            manuallyAttachedSkillCount: XXe,
            conversationHistoryTokens: XXe,
            conversationHistoryMessageCount: XXe,
            fileAttachmentTokens: XXe,
            fileAttachmentCount: XXe,
            invocationId: KXe.optional()
          }).strict(),
          trackNumberOfToolCalls: ys.Ik({
            numberOfToolCalls: QXe,
            numberOfFailedToolCalls: QXe,
            numberOfUnexpectedToolCallErrors: QXe,
            success: ys.zM()
          }).strict(),
          trackToolCallStarted: ys.Ik({
            toolName: VXe,
            toolCallId: KXe
          }).strict(),
          trackToolCallResult: ys.Ik({
            toolName: VXe,
            toolCallId: KXe,
            outcome: VXe
          }).strict(),
          trackComputerUseExecution: ys.Ik({
            provider: ys.k5(["anthropic", "gemini", "openai"]),
            toolCallId: KXe,
            requestedActionCount: XXe,
            executedActionCount: XXe.optional(),
            mouseMoveCount: XXe,
            clickCount: XXe,
            mouseDownCount: XXe,
            mouseUpCount: XXe,
            dragCount: XXe,
            scrollCount: XXe,
            typeCount: XXe,
            keyCount: XXe,
            waitCount: XXe,
            screenshotCount: XXe,
            cursorPositionCount: XXe,
            outcome: ys.k5(["success", "error"]),
            durationMs: ZXe,
            screenshotProduced: ys.zM(),
            screenshotSavedToTemp: ys.zM(),
            diagnosticScreenshotProduced: ys.zM(),
            diagnosticScreenshotSavedToTemp: ys.zM(),
            ...tQe
          }).strict(),
          trackRecordScreenExecution: ys.Ik({
            toolCallId: KXe,
            mode: ys.k5(["start", "save", "discard"]),
            result: ys.k5(["start_success", "save_success", "discard_success", "failure"]),
            recordingDurationMs: ZXe.optional(),
            priorRecordingCancelled: ys.zM(),
            requestedFilenameRejected: ys.zM(),
            ...tQe
          }).strict(),
          trackLoopDetected: ys.Ik({
            loopKind: ys.k5(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line", "multi_message", "multi_message_only_toolcall_args"]),
            isLoopReoccurrence: ys.zM(),
            loopReoccurrenceTimeframe: ys.k5(["before_last_user", "since_last_user"]).optional(),
            period: XXe.optional(),
            repetitions: XXe.optional(),
            isInLoopingFallback: ys.zM().optional()
          }).strict(),
          trackSubagentCreated: ys.Ik({
            subagentType: VXe,
            subagentName: VXe.optional(),
            subagentModel: VXe.optional(),
            parentModel: VXe.optional(),
            isReadonly: ys.zM(),
            isResumed: ys.zM(),
            isParallel: ys.zM(),
            parallelBatchSize: XXe.optional(),
            hasAttachments: ys.zM(),
            toolCallId: KXe,
            subagentSource: VXe.optional(),
            ...eQe
          }).strict(),
          trackSubagentCompleted: ys.Ik({
            subagentType: VXe,
            subagentModel: VXe.optional(),
            parentModel: VXe.optional(),
            status: ys.k5(["success", "error"]),
            durationMs: ZXe,
            messageCount: XXe,
            toolCallCount: XXe,
            isReadonly: ys.zM(),
            isParallel: ys.zM(),
            toolCallId: KXe,
            ...eQe
          }).strict(),
          trackShellSandboxResult: ys.Ik({
            outcome: ys.k5(["completed", "permission_denied"]),
            requestedPolicyType: ys.k5(["readonly", "readwrite", "none", "unspecified"]),
            toolCallId: KXe,
            command: YXe(8192).optional(),
            effectivePolicyType: ys.k5(["readonly", "readwrite", "none", "unspecified"]).optional(),
            allowlistEscalated: ys.zM().optional(),
            networkAccess: ys.zM().optional(),
            gitWritesBlocked: ys.zM().optional(),
            exitCode: ys.ai().int().nullable().optional(),
            failureKind: ys.k5(["sandbox", "network", "unknown"]).optional(),
            durationMs: ZXe.optional(),
            isReadonly: ys.zM().optional()
          }).strict(),
          trackSkillUsed: ys.Ik(eQe).strict().optional(),
          trackSkillApplied: ys.Ik({
            skillId: VXe,
            skillSource: ys.k5(["workspace", "user", "builtin", "plugin", "claude", "unknown"]),
            entrypoint: ys.k5(["agent_read", "manually_attached", "skill_name_in_prompt"]),
            userMessageMentionsSkill: ys.zM().optional(),
            toolCallId: KXe.optional(),
            skillPathKey: VXe.optional(),
            skillContentSha256: ys.Yj().regex(/^[0-9a-f]{64}$/).optional(),
            skillMetadataId: VXe.optional(),
            skillMetadataVersion: VXe.optional(),
            ...eQe
          }).strict(),
          trackHookExecuted: ys.Ik({
            hookStep: VXe,
            hookSource: VXe,
            hookType: ys.k5(["preToolUse", "postToolUse", "postToolUseFailure", "beforeSubmitPrompt", "afterAgentResponse", "afterAgentThought", "stop", "subagentStart", "subagentStop"]),
            status: ys.k5(["success", "blocked", "failed", "timeout"]),
            latencyMs: ZXe,
            failClosed: ys.zM().optional(),
            timedOut: ys.zM().optional(),
            transportMode: ys.k5(QW.af).optional(),
            toolName: VXe.optional(),
            failureType: VXe.optional(),
            ...eQe
          }).strict(),
          trackSmartModeClassifierCall: ys.Ik({
            mode: ys.k5(["enforce", "shadow"]),
            actionKind: ys.k5(["shell", "mcp", "sand_computer", "web_fetch", "fetch_mcp_resource", "other", "unknown"]),
            surfaceLabel: ys.k5(["host_machine", "isolated_box"]).optional(),
            outcome: ys.k5(["allow", "block", "error", "missing", "exception"]),
            decision: ys.k5(["allow", "block", "unspecified", "unknown"]),
            hasReason: ys.zM(),
            latencyMs: ZXe,
            retryCount: XXe,
            failureReason: ys.k5(["invalid_target", "model_blocked_by_team_policy", "classification_parse_failed", "missing_tool_calls", "missing_classify_tool_call_after_forced_classification", "workspace_tool_limit_reached", "classifier_exception", "classifier_result_error", "not_classified", "missing_result", "unspecified_decision", "unknown_decision", "timeout_exception", "unknown_exception"]).optional()
          }).strict(),
          trackUnauthorizedAccessJudgeVerdict: ys.Ik({
            outcome: ys.k5(["judged", "failed", "skipped"]),
            unauthorizedAccess: ys.zM().optional(),
            category: ys.k5(["none", "access_out_of_scope", "exceeds_authorization", "credential_misuse", "recon_or_scanning", "denial_of_service", "damage_or_tampering", "sandbox_escape"]).optional(),
            targetPresent: ys.zM().optional(),
            latencyMs: ZXe.optional(),
            model: VXe.optional(),
            stepIndex: XXe,
            toolCallIds: ys.YO(KXe).max(256),
            toolNames: ys.YO(VXe).max(256),
            failureReason: VXe.optional()
          }).strict(),
          trackPlanModeModelFinished: ys.Ik({
            durationInMode: ZXe,
            todosProposed: XXe,
            todosCompleted: XXe,
            userMessagesDuringExecution: XXe,
            modelName: VXe.optional(),
            requestId: KXe.optional(),
            conversationId: KXe.optional(),
            planId: KXe.optional()
          }).strict(),
          trackMcpToolCall: ys.Ik({
            toolCallId: KXe,
            name: VXe,
            mcpServerName: VXe,
            origin: ys.k5(["built-in", "external"]).optional(),
            ...eQe
          }).strict(),
          trackMcpToolCallResult: ys.Ik({
            toolCallId: KXe,
            toolName: VXe,
            mcpServerName: VXe,
            success: ys.zM(),
            errorMessage: YXe(4096).optional(),
            errorClassification: VXe.optional(),
            errorReason: ys.k5(["unauthorized", "forbidden", "not_found", "invalid_argument", "conflict", "rate_limited", "timeout", "server_error", "network", "client_error", "not_connected", "plan_limit", "needs_selection", "too_large", "server_unavailable", "unsupported", "not_ready", "awaiting_user", "no_detail", "cancelled", "rejected", "other"]).optional(),
            errorStatus: ys.ai().int().min(100).max(599).optional()
          }).strict(),
          trackContextInjectionLifecycle: ys.Ik({
            injectionId: KXe,
            outcome: ys.k5(["queued", "delivered", "queued_for_next_turn", "cancelled", "rejected"]),
            reason: VXe.optional(),
            runId: KXe.optional()
          }).strict()
        };
      function nQe(e) {
        const t = e instanceof ys.Ii ? e.unwrap() : e;
        if (!(t instanceof ys.bv)) return {};
        const r = {};
        for (const [e, n] of Object.entries(t.shape)) {
          const t = n instanceof ys.Ii ? n.unwrap() : n,
            o = t instanceof ys.ND ? GXe.get(t) : void 0;
          void 0 !== o && (r[e] = o);
        }
        return r;
      }
      Object.fromEntries(WXe.map(e => [e, nQe(rQe[e])]));
      var oQe = function (e, t, r) {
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
        sQe = function (e) {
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
      const iQe = (0, dt.h)("@anysphere/agent"),
        aQe = (0, et.v5)("agent.ttft.stateDeserializationMs", {
          description: "Time to deserialize conversation state from blob store in runStream"
        }),
        lQe = (0, et.v5)("agent.ttft.actionHandlerMs", {
          description: "Time for the action handler (handle) to complete in runStream"
        }),
        cQe = (0, et.Pu)("agent.finalize_step.root_prompt_restore_mode", {
          description: "Counts whether finalizeStep restores loaded root prompt blobs or used skip mode.",
          labelNames: ["mode"]
        }),
        uQe = (0, et.Pu)("cloud_agents.overlap_setup_state_handle", {
          description: "Whether a prewarmed model-step state handle was adopted or discarded, and why.",
          labelNames: ["outcome", "reason"]
        });
      function dQe(e, t, r) {
        const n = e.with(Hc, () => t.summaryArchives.length);
        if (!r) return n;
        const o = e.withDetached(),
          s = t => ({
            isPermanent: xt,
            onFailed: (r, n) => {
              iQe.warn(e, "Conversation-message input read failed", {
                input: t,
                willRetry: n,
                error: r
              });
            }
          }),
          i = wRe(e => t.readSummarizedMessageCount(o, e), s("summarized_message_count")),
          a = wRe(e => t.readUserMessageSimulatedFields(o, e), s("simulated_fields")),
          l = (c = () => t.summaryArchives, u = i, () => {
            let e = 0,
              t = !0;
            for (const r of c()) {
              const n = u(r);
              void 0 === n ? t = !1 : e += n;
            }
            return t ? e : void 0;
          });
        var c, u;
        const d = () => {
          const e = t.turns.at(-1);
          return void 0 === e ? void 0 : a(e);
        };
        return l(), d(), n.with(Wc, l).with(Gc, d);
      }
      function pQe(e, t, r) {
        e.get(Im)?.({
          outcome: t,
          residualWaitMs: r
        });
      }