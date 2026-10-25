const zRe = ["blocked_effect", "who_sees_it", "outbound_authorization", "reason", "decision", "proposed_allow_rule", "matched_block_instruction"];
      function WRe(e) {
        return void 0 === e ? "missing" : "string" != typeof e ? "non_string" : /^[A-Za-z_]{1,48}$/.test(e.trim()) ? e.trim() : "unrecognized";
      }
      function HRe(e, t) {
        const r = Object.keys(t),
          n = zRe.filter(e => e in t);
        return {
          cause: e,
          schemaKeys: n,
          unknownKeyCount: r.length - n.length,
          decision: WRe(t.decision),
          blockedEffect: WRe(t.blocked_effect),
          outboundAuthorization: WRe(t.outbound_authorization),
          reasonLength: "string" == typeof t.reason ? t.reason.trim().length : 0
        };
      }
      function KRe(e) {
        let t;
        try {
          const r = JSON.parse(e);
          if (null === r || "object" != typeof r || Array.isArray(r)) return {
            kind: "classification-failed",
            parseFailure: HRe("invalid_json", {})
          };
          t = r;
        } catch {
          return {
            kind: "classification-failed",
            parseFailure: HRe("invalid_json", {})
          };
        }
        const r = function (e) {
            if ("string" != typeof e) return;
            const t = e.trim().toLowerCase();
            return 0 !== t.length ? "none" === t ? sfe.mH.ALLOW : sfe.mH.BLOCK : void 0;
          }(t.blocked_effect),
          n = function (e) {
            if ("string" != typeof e) return;
            const t = e.trim().toUpperCase();
            return "ALLOW" === t || "SMART_MODE_CLASSIFIER_DECISION_ALLOW" === t ? sfe.mH.ALLOW : "BLOCK" === t || "SMART_MODE_CLASSIFIER_DECISION_BLOCK" === t ? sfe.mH.BLOCK : void 0;
          }(t.decision) ?? r;
        if (void 0 === n) return {
          kind: "classification-failed",
          parseFailure: HRe("decision_unrecognized", t)
        };
        if (n === sfe.mH.ALLOW) return {
          kind: "classification-succeeded",
          decision: sfe.mH.ALLOW
        };
        const s = "string" == typeof t.reason ? t.reason.trim() : "",
          o = 0 === s.length && "string" == typeof t.blocked_effect && "trusted_block_instruction" === t.blocked_effect.trim().toLowerCase() ? "Blocked by Auto-review" : s;
        return 0 === o.length ? r === sfe.mH.ALLOW ? {
          kind: "classification-succeeded",
          decision: sfe.mH.ALLOW
        } : {
          kind: "classification-failed",
          parseFailure: HRe("block_missing_reason", t)
        } : {
          kind: "classification-succeeded",
          decision: sfe.mH.BLOCK,
          blockReason: o,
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
      class VRe {
        constructor(e, t) {
          this.classify = e, this.resourceAccessor = t;
        }
        async execute(e, t, r) {
          const n = t.target;
          return void 0 === n ? YRe("Smart Mode classifier target is required", {
            failureReason: "invalid_target",
            retryable: !1
          }) : 0 === n.action.trim().length ? YRe("Smart Mode classifier target action is required", {
            failureReason: "invalid_target",
            retryable: !1
          }) : function (e) {
            if ("classification-succeeded" !== e.kind) return YRe(void 0 === (t = e.classifierRequestId) ? "Smart Mode classifier failed" : `Smart Mode classifier failed. Classifier request ID: ${t}`, e);
            var t;
            return function (e) {
              return new sfe.bN({
                result: {
                  case: "success",
                  value: new sfe.B9({
                    decision: e.decision,
                    blockReason: e.decision === sfe.mH.BLOCK ? e.blockReason : void 0,
                    proposedAllowRule: e.decision === sfe.mH.BLOCK ? e.proposedAllowRule : void 0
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
              s = e.get(Mfe);
            return await this.classify(e, {
              target: {
                action: r.action.trim(),
                argumentsJson: r.arguments?.toJson() ?? {}
              },
              mode: e.get(Rfe) ?? "enforce",
              conversationContext: n,
              workspacePaths: s,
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
      function YRe(e, t) {
        return new sfe.bN({
          result: {
            case: "error",
            value: new sfe.WZ({
              error: Cfe(e, t)
            })
          }
        });
      }
      (0, pe.h)("@anysphere/agent/state-utils");
      ys.Ik({
        contents: ys.Yj().describe("The full source of the canvas — one self-contained React `.canvas.tsx` module. Overwrites the whole canvas; send the complete file, not a patch."),
        canvas_id: ys.Yj().optional().describe("Omit to create a new canvas. Pass the id of an existing canvas in this run's store to overwrite it in place."),
        title: ys.Yj().optional().describe("Human-readable title. Provide it when creating a new canvas. Omit to keep an existing canvas's title.")
      }), ys.Ik({
        canvas_id: ys.Yj().optional().describe("The id of a canvas in this run's store to read. When both `canvas_id` and `url` are provided they must name the same canvas id; the url's storeId is used for the read."),
        url: ys.Yj().optional().describe("A canonical https://cursor.com/canvas/<storeId>/<canvasId> canvas url. Use this to read a canvas in another store or from a share link. A malformed url is ignored when `canvas_id` is present; if both resolve they must name the same canvas id and this url's storeId is used for the read.")
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("filesync-read-executor"), new Set([".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tiff", ".webp", ".ico", ".psd", ".ai", ".eps", ".raw", ".cr2", ".nef", ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".zip", ".gz", ".tar", ".bz2", ".7z", ".rar", ".exe", ".dll", ".so", ".dylib", ".dmg", ".pkg", ".deb", ".rpm", ".msi", ".bin", ".iso", ".mp3", ".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm", ".wav", ".ogg", ".woff", ".woff2", ".ttf", ".otf", ".eot", ".apk", ".ipa", ".app", ".jar", ".war", ".ear", ".class", ".pyc", ".pyo", ".o", ".obj"]);
      r(98995);
      const QRe = "vega",
        XRe = "grok-4.6",
        ZRe = "grok-4.6-fast";
      function eMe(e) {
        const t = e.toLowerCase();
        return t.includes("composer-2.5") || t.includes("composer-2-5") || t.includes("composer-2.6") || t.includes("composer-2-6") || t.includes("matterhorn");
      }
      const tMe = ["trackUnfinishedTodos", "trackUnfinishedTodosWhenCreatedTodos", "trackUnfinishedTodosWhenHadUnfinishedTodosAtStart", "trackSummarizationTriggered", "trackPromptTokens", "trackNumberOfToolCalls", "trackToolCallStarted", "trackToolCallResult", "trackComputerUseExecution", "trackRecordScreenExecution", "trackLoopDetected", "trackSubagentCreated", "trackSubagentCompleted", "trackShellSandboxResult", "trackSkillUsed", "trackSkillApplied", "trackHookExecuted", "trackSmartModeClassifierCall", "trackUnauthorizedAccessJudgeVerdict", "trackPlanModeModelFinished", "trackMcpToolCall", "trackMcpToolCallResult", "trackContextInjectionLifecycle"];
      const rMe = new WeakMap();
      function nMe(e) {
        const t = ys.Yj().max(e);
        return rMe.set(t, e), t;
      }
      const sMe = nMe(1024),
        oMe = ys.Yj().max(256),
        iMe = ys.ai().finite(),
        aMe = ys.ai().int().nonnegative(),
        cMe = aMe.max(1e4),
        lMe = {
          plugin: sMe.optional(),
          marketplace: sMe.optional(),
          pluginId: sMe.optional(),
          marketplaceId: sMe.optional()
        },
        uMe = {
          requestId: oMe.optional(),
          parentRequestId: oMe.optional(),
          rootParentRequestId: oMe.optional(),
          conversationId: oMe.optional(),
          requestModelName: sMe.optional(),
          isSubagent: ys.zM()
        },
        dMe = {
          trackUnfinishedTodos: ys.Ik({
            unfinishedTodoCount: aMe
          }).strict(),
          trackUnfinishedTodosWhenCreatedTodos: ys.Ik({
            unfinishedTodoCount: aMe,
            createdTodoCount: aMe
          }).strict(),
          trackUnfinishedTodosWhenHadUnfinishedTodosAtStart: ys.Ik({
            unfinishedTodosAtEnd: aMe,
            unfinishedTodosAtStart: aMe
          }).strict(),
          trackSummarizationTriggered: ys.Ik({
            userMessageCountBeforeSummarization: aMe,
            toolCallCountBeforeSummarization: aMe,
            summaryLengthInChars: aMe,
            summarizationModelId: sMe,
            mainModelId: sMe.optional(),
            summarizerType: ys.k5(["external", "self"]).optional(),
            summarizationStartInvocationId: oMe.optional(),
            summarizationPersistInvocationId: oMe.optional(),
            triggerTokensUsed: aMe.optional(),
            triggerTokensMax: aMe.optional(),
            additionalMessagesCount: aMe.optional(),
            additionalUserMessageCount: aMe.optional(),
            additionalSystemMessageCount: aMe.optional(),
            additionalAssistantMessageCount: aMe.optional(),
            additionalToolMessageCount: aMe.optional(),
            additionalToolCallCount: aMe.optional(),
            summaryLifecycleId: oMe.optional()
          }).strict(),
          trackPromptTokens: ys.Ik({
            mcpToolTokens: aMe,
            mcpToolCount: aMe,
            mcpEnabled: ys.zM(),
            mcpDiscoveryMode: ys.k5(["meta", "filesystem", "legacy", "disabled"]),
            mcpServerCount: aMe,
            ruleTokens: aMe,
            ruleCount: aMe,
            availableSkillTokens: aMe,
            availableSkillCount: aMe,
            manuallyAttachedSkillTokens: aMe,
            manuallyAttachedSkillCount: aMe,
            conversationHistoryTokens: aMe,
            conversationHistoryMessageCount: aMe,
            fileAttachmentTokens: aMe,
            fileAttachmentCount: aMe,
            invocationId: oMe.optional()
          }).strict(),
          trackNumberOfToolCalls: ys.Ik({
            numberOfToolCalls: cMe,
            numberOfFailedToolCalls: cMe,
            numberOfUnexpectedToolCallErrors: cMe,
            success: ys.zM()
          }).strict(),
          trackToolCallStarted: ys.Ik({
            toolName: sMe,
            toolCallId: oMe
          }).strict(),
          trackToolCallResult: ys.Ik({
            toolName: sMe,
            toolCallId: oMe,
            outcome: sMe
          }).strict(),
          trackComputerUseExecution: ys.Ik({
            provider: ys.k5(["anthropic", "gemini", "openai"]),
            toolCallId: oMe,
            requestedActionCount: aMe,
            executedActionCount: aMe.optional(),
            mouseMoveCount: aMe,
            clickCount: aMe,
            mouseDownCount: aMe,
            mouseUpCount: aMe,
            dragCount: aMe,
            scrollCount: aMe,
            typeCount: aMe,
            keyCount: aMe,
            waitCount: aMe,
            screenshotCount: aMe,
            cursorPositionCount: aMe,
            outcome: ys.k5(["success", "error"]),
            durationMs: iMe,
            screenshotProduced: ys.zM(),
            screenshotSavedToTemp: ys.zM(),
            diagnosticScreenshotProduced: ys.zM(),
            diagnosticScreenshotSavedToTemp: ys.zM(),
            ...uMe
          }).strict(),
          trackRecordScreenExecution: ys.Ik({
            toolCallId: oMe,
            mode: ys.k5(["start", "save", "discard"]),
            result: ys.k5(["start_success", "save_success", "discard_success", "failure"]),
            recordingDurationMs: iMe.optional(),
            priorRecordingCancelled: ys.zM(),
            requestedFilenameRejected: ys.zM(),
            ...uMe
          }).strict(),
          trackLoopDetected: ys.Ik({
            loopKind: ys.k5(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line", "multi_message", "multi_message_only_toolcall_args"]),
            isLoopReoccurrence: ys.zM(),
            loopReoccurrenceTimeframe: ys.k5(["before_last_user", "since_last_user"]).optional(),
            period: aMe.optional(),
            repetitions: aMe.optional(),
            isInLoopingFallback: ys.zM().optional()
          }).strict(),
          trackSubagentCreated: ys.Ik({
            subagentType: sMe,
            subagentName: sMe.optional(),
            subagentModel: sMe.optional(),
            parentModel: sMe.optional(),
            isReadonly: ys.zM(),
            isResumed: ys.zM(),
            isParallel: ys.zM(),
            parallelBatchSize: aMe.optional(),
            hasAttachments: ys.zM(),
            toolCallId: oMe,
            subagentSource: sMe.optional(),
            ...lMe
          }).strict(),
          trackSubagentCompleted: ys.Ik({
            subagentType: sMe,
            subagentModel: sMe.optional(),
            parentModel: sMe.optional(),
            status: ys.k5(["success", "error"]),
            durationMs: iMe,
            messageCount: aMe,
            toolCallCount: aMe,
            isReadonly: ys.zM(),
            isParallel: ys.zM(),
            toolCallId: oMe,
            ...lMe
          }).strict(),
          trackShellSandboxResult: ys.Ik({
            outcome: ys.k5(["completed", "permission_denied"]),
            requestedPolicyType: ys.k5(["readonly", "readwrite", "none", "unspecified"]),
            toolCallId: oMe,
            command: nMe(8192).optional(),
            effectivePolicyType: ys.k5(["readonly", "readwrite", "none", "unspecified"]).optional(),
            allowlistEscalated: ys.zM().optional(),
            networkAccess: ys.zM().optional(),
            gitWritesBlocked: ys.zM().optional(),
            exitCode: ys.ai().int().nullable().optional(),
            failureKind: ys.k5(["sandbox", "network", "unknown"]).optional(),
            durationMs: iMe.optional(),
            isReadonly: ys.zM().optional()
          }).strict(),
          trackSkillUsed: ys.Ik(lMe).strict().optional(),
          trackSkillApplied: ys.Ik({
            skillId: sMe,
            skillSource: ys.k5(["workspace", "user", "builtin", "plugin", "claude", "unknown"]),
            entrypoint: ys.k5(["agent_read", "manually_attached", "skill_name_in_prompt"]),
            userMessageMentionsSkill: ys.zM().optional(),
            toolCallId: oMe.optional(),
            skillPathKey: sMe.optional(),
            skillContentSha256: ys.Yj().regex(/^[0-9a-f]{64}$/).optional(),
            skillMetadataId: sMe.optional(),
            skillMetadataVersion: sMe.optional(),
            ...lMe
          }).strict(),
          trackHookExecuted: ys.Ik({
            hookStep: sMe,
            hookSource: sMe,
            hookType: ys.k5(["preToolUse", "postToolUse", "postToolUseFailure", "beforeSubmitPrompt", "afterAgentResponse", "afterAgentThought", "stop", "subagentStart", "subagentStop"]),
            status: ys.k5(["success", "blocked", "failed", "timeout"]),
            latencyMs: iMe,
            failClosed: ys.zM().optional(),
            timedOut: ys.zM().optional(),
            transportMode: ys.k5(qG.af).optional(),
            toolName: sMe.optional(),
            failureType: sMe.optional(),
            ...lMe
          }).strict(),
          trackSmartModeClassifierCall: ys.Ik({
            mode: ys.k5(["enforce", "shadow"]),
            actionKind: ys.k5(["shell", "mcp", "sand_computer", "web_fetch", "fetch_mcp_resource", "other", "unknown"]),
            surfaceLabel: ys.k5(["host_machine", "isolated_box"]).optional(),
            outcome: ys.k5(["allow", "block", "error", "missing", "exception"]),
            decision: ys.k5(["allow", "block", "unspecified", "unknown"]),
            hasReason: ys.zM(),
            latencyMs: iMe,
            retryCount: aMe,
            failureReason: ys.k5(["invalid_target", "model_blocked_by_team_policy", "classification_parse_failed", "missing_tool_calls", "missing_classify_tool_call_after_forced_classification", "workspace_tool_limit_reached", "classifier_exception", "classifier_result_error", "not_classified", "missing_result", "unspecified_decision", "unknown_decision", "timeout_exception", "unknown_exception"]).optional()
          }).strict(),
          trackUnauthorizedAccessJudgeVerdict: ys.Ik({
            outcome: ys.k5(["judged", "failed", "skipped"]),
            unauthorizedAccess: ys.zM().optional(),
            category: ys.k5(["none", "access_out_of_scope", "exceeds_authorization", "credential_misuse", "recon_or_scanning", "denial_of_service", "damage_or_tampering", "sandbox_escape"]).optional(),
            targetPresent: ys.zM().optional(),
            latencyMs: iMe.optional(),
            model: sMe.optional(),
            stepIndex: aMe,
            toolCallIds: ys.YO(oMe).max(256),
            toolNames: ys.YO(sMe).max(256),
            failureReason: sMe.optional()
          }).strict(),
          trackPlanModeModelFinished: ys.Ik({
            durationInMode: iMe,
            todosProposed: aMe,
            todosCompleted: aMe,
            userMessagesDuringExecution: aMe,
            modelName: sMe.optional(),
            requestId: oMe.optional(),
            conversationId: oMe.optional(),
            planId: oMe.optional()
          }).strict(),
          trackMcpToolCall: ys.Ik({
            toolCallId: oMe,
            name: sMe,
            mcpServerName: sMe,
            origin: ys.k5(["built-in", "external"]).optional(),
            ...lMe
          }).strict(),
          trackMcpToolCallResult: ys.Ik({
            toolCallId: oMe,
            toolName: sMe,
            mcpServerName: sMe,
            success: ys.zM(),
            errorMessage: nMe(4096).optional(),
            errorClassification: sMe.optional(),
            errorReason: ys.k5(["unauthorized", "forbidden", "not_found", "invalid_argument", "conflict", "rate_limited", "timeout", "server_error", "network", "client_error", "not_connected", "plan_limit", "needs_selection", "too_large", "server_unavailable", "unsupported", "not_ready", "awaiting_user", "no_detail", "cancelled", "rejected", "other"]).optional(),
            errorStatus: ys.ai().int().min(100).max(599).optional()
          }).strict(),
          trackContextInjectionLifecycle: ys.Ik({
            injectionId: oMe,
            outcome: ys.k5(["queued", "delivered", "queued_for_next_turn", "cancelled", "rejected"]),
            reason: sMe.optional(),
            runId: oMe.optional()
          }).strict()
        };
      function pMe(e) {
        const t = e instanceof ys.Ii ? e.unwrap() : e;
        if (!(t instanceof ys.bv)) return {};
        const r = {};
        for (const [e, n] of Object.entries(t.shape)) {
          const t = n instanceof ys.Ii ? n.unwrap() : n,
            s = t instanceof ys.ND ? rMe.get(t) : void 0;
          void 0 !== s && (r[e] = s);
        }
        return r;
      }
      Object.fromEntries(tMe.map(e => [e, pMe(dMe[e])]));
      var mMe = function (e, t, r) {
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
        hMe = function (e) {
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
      const fMe = (0, pe.h)("@anysphere/agent"),
        gMe = (0, te.v5)("agent.ttft.stateDeserializationMs", {
          description: "Time to deserialize conversation state from blob store in runStream"
        }),
        yMe = (0, te.v5)("agent.ttft.actionHandlerMs", {
          description: "Time for the action handler (handle) to complete in runStream"
        }),
        wMe = (0, te.Pu)("agent.finalize_step.root_prompt_restore_mode", {
          description: "Counts whether finalizeStep restores loaded root prompt blobs or used skip mode.",
          labelNames: ["mode"]
        }),
        vMe = (0, te.Pu)("cloud_agents.overlap_setup_state_handle", {
          description: "Whether a prewarmed model-step state handle was adopted or discarded, and why.",
          labelNames: ["outcome", "reason"]
        });
      function _Me(e, t, r) {
        const n = e.with(lc, () => t.summaryArchives.length);
        if (!r) return n;
        const s = e.withDetached(),
          o = t => ({
            isPermanent: xe,
            onFailed: (r, n) => {
              fMe.warn(e, "Conversation-message input read failed", {
                input: t,
                willRetry: n,
                error: r
              });
            }
          }),
          i = pde(e => t.readSummarizedMessageCount(s, e), o("summarized_message_count")),
          a = pde(e => t.readUserMessageSimulatedFields(s, e), o("simulated_fields")),
          c = (l = () => t.summaryArchives, u = i, () => {
            let e = 0,
              t = !0;
            for (const r of l()) {
              const n = u(r);
              void 0 === n ? t = !1 : e += n;
            }
            return t ? e : void 0;
          });
        var l, u;
        const d = () => {
          const e = t.turns.at(-1);
          return void 0 === e ? void 0 : a(e);
        };
        return c(), d(), n.with(uc, c).with(dc, d);
      }
      function bMe(e, t, r) {
        e.get(Vd)?.({
          outcome: t,
          residualWaitMs: r
        });
      }