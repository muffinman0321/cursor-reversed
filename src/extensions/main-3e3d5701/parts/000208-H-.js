function H$(e, t, r) {
        return new L.aK_({
          conversationState: void 0 !== e.conversationState ? Q$(e.conversationState, t, r) : void 0,
          createdTimestampMs: e.createdTimestampMs,
          lastUsedTimestampMs: e.lastUsedTimestampMs,
          subagentType: void 0 !== e.subagentType ? RR(e.subagentType, t, r) : void 0,
          modelId: e.modelId,
          environment: e.environment,
          cloudSubagent: void 0 !== e.cloudSubagent ? V$(e.cloudSubagent, t, r) : void 0,
          firstClassBcId: e.firstClassBcId,
          cloudRequestedEnvironmentBuildId: e.cloudRequestedEnvironmentBuildId,
          machine: void 0 !== e.machine ? _F(e.machine, t, r) : void 0
        });
      }
      function K$(e, t) {
        return {
          _privacyMode: t,
          bcId: e.bcId,
          transcriptPath: void 0 !== e.transcriptPath ? bt(e.transcriptPath, Ye.PATH, "transcript_path", t) : void 0
        };
      }
      function V$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.AMN({
          bcId: e.bcId,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Y$(e, t) {
        return {
          _privacyMode: t,
          rootPromptMessagesJson: e.rootPromptMessagesJson,
          turns: e.turns,
          todos: e.todos,
          pendingToolCalls: e.pendingToolCalls.map(e => bt(e, Ye.CODE, "pending_tool_calls", t)),
          tokenDetails: void 0 !== e.tokenDetails ? B$(e.tokenDetails, t) : void 0,
          summary: e.summary,
          plan: e.plan,
          previousWorkspaceUris: e.previousWorkspaceUris.map(e => bt(e, Ye.PATH, "previous_workspace_uris", t)),
          mode: e.mode,
          summaryArchive: e.summaryArchive,
          fileStates: new Map(Object.entries(e.fileStates).map(([e, r]) => [bt(e, Ye.PATH, "file_states", t), r])),
          fileStatesV2: new Map(Object.entries(e.fileStatesV2).map(([e, r]) => [bt(e, Ye.PATH, "file_states_v2", t), N$(r, t)])),
          summaryArchives: e.summaryArchives,
          turnTimings: e.turnTimings.map(e => function (e, t) {
            return {
              _privacyMode: t,
              durationMs: e.durationMs,
              timestampMs: e.timestampMs
            };
          }(e, t)),
          subagentStates: new Map(Object.entries(e.subagentStates).map(([e, r]) => [e, W$(r, t)])),
          selfSummaryCount: e.selfSummaryCount,
          readPaths: e.readPaths.map(e => bt(e, Ye.PATH, "read_paths", t)),
          activeBranchName: e.activeBranchName,
          plans: new Map(Object.entries(e.plans).map(([e, r]) => [e, b$(r, t)])),
          trackedGitRepoBranches: e.trackedGitRepoBranches.map(e => function (e, t) {
            return {
              _privacyMode: t,
              repoPath: bt(e.repoPath, Ye.PATH, "repo_path", t),
              branchName: e.branchName
            };
          }(e, t)),
          agentType: e.agentType,
          communicateUpdateHistory: e.communicateUpdateHistory.map(e => $$(e, t)),
          subagentThreads: new Map(Object.entries(e.subagentThreads)),
          communicateUpdateFinalSummary: void 0 !== e.communicateUpdateFinalSummary ? bt(e.communicateUpdateFinalSummary, Ye.CODE, "communicate_update_final_summary", t) : void 0,
          communicateUpdateCompletedSubtitle: void 0 !== e.communicateUpdateCompletedSubtitle ? bt(e.communicateUpdateCompletedSubtitle, Ye.CODE, "communicate_update_completed_subtitle", t) : void 0,
          communicateUpdateStatesByParentToolCallId: new Map(Object.entries(e.communicateUpdateStatesByParentToolCallId).map(([e, r]) => [e, G$(r, t)])),
          subagentRunsByParentToolCallId: new Map(Object.entries(e.subagentRunsByParentToolCallId).map(([e, r]) => [e, TU(r, t)])),
          conversationStartedTimestampMs: e.conversationStartedTimestampMs,
          conversationStartedTimeZone: e.conversationStartedTimeZone,
          subagentStateRefs: new Map(Object.entries(e.subagentStateRefs)),
          goalState: void 0 !== e.goalState ? k$(e.goalState, t) : void 0,
          isRootProjectConversation: e.isRootProjectConversation,
          completedAskQuestionToolCallIds: e.completedAskQuestionToolCallIds,
          durableSkillBlocks: e.durableSkillBlocks.map(e => bt(e, Ye.CODE, "durable_skill_blocks", t)),
          durableCustomModeId: void 0 !== e.durableCustomModeId ? bt(e.durableCustomModeId, Ye.PATH, "durable_custom_mode_id", t) : void 0,
          messageCountAtLastCompaction: e.messageCountAtLastCompaction,
          recentUserMessageIds: e.recentUserMessageIds,
          recentUserMessageIdsOlderTurnCount: e.recentUserMessageIdsOlderTurnCount,
          turnTelemetry: void 0 !== e.turnTelemetry ? U$(e.turnTelemetry, t) : void 0,
          mentionedAgentIds: e.mentionedAgentIds
        };
      }
      function Q$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Y9z({
          rootPromptMessagesJson: e.rootPromptMessagesJson.map(e => e),
          turns: e.turns.map(e => e),
          todos: e.todos.map(e => e),
          pendingToolCalls: e.pendingToolCalls.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          tokenDetails: void 0 !== e.tokenDetails ? D$(e.tokenDetails, t, r) : void 0,
          summary: void 0 !== e.summary ? e.summary : void 0,
          plan: void 0 !== e.plan ? e.plan : void 0,
          previousWorkspaceUris: e.previousWorkspaceUris.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          mode: e.mode,
          summaryArchive: void 0 !== e.summaryArchive ? e.summaryArchive : void 0,
          fileStates: Object.fromEntries(Array.from(e.fileStates.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), r])),
          fileStatesV2: Object.fromEntries(Array.from(e.fileStatesV2.entries()).map(([e, o]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), F$(o, t, r)])),
          summaryArchives: e.summaryArchives.map(e => e),
          turnTimings: e.turnTimings.map(e => function (e) {
            return new L.H3V({
              durationMs: e.durationMs,
              timestampMs: e.timestampMs
            });
          }(e)),
          subagentStates: Object.fromEntries(Array.from(e.subagentStates.entries()).map(([e, n]) => [e, H$(n, t, r)])),
          selfSummaryCount: e.selfSummaryCount,
          readPaths: e.readPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          activeBranchName: e.activeBranchName,
          plans: Object.fromEntries(Array.from(e.plans.entries()).map(([e, n]) => [e, S$(n, t, r)])),
          trackedGitRepoBranches: e.trackedGitRepoBranches.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new L.FRJ({
              repoPath: e.repoPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              branchName: e.branchName
            });
          }(e, t, r)),
          agentType: e.agentType,
          communicateUpdateHistory: e.communicateUpdateHistory.map(e => j$(e, t, r)),
          subagentThreads: Object.fromEntries(e.subagentThreads.entries()),
          communicateUpdateFinalSummary: e.communicateUpdateFinalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          communicateUpdateCompletedSubtitle: e.communicateUpdateCompletedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          communicateUpdateStatesByParentToolCallId: Object.fromEntries(Array.from(e.communicateUpdateStatesByParentToolCallId.entries()).map(([e, n]) => [e, z$(n, t, r)])),
          subagentRunsByParentToolCallId: Object.fromEntries(Array.from(e.subagentRunsByParentToolCallId.entries()).map(([e, n]) => [e, CU(n, t, r)])),
          conversationStartedTimestampMs: e.conversationStartedTimestampMs,
          conversationStartedTimeZone: e.conversationStartedTimeZone,
          subagentStateRefs: Object.fromEntries(Array.from(e.subagentStateRefs.entries()).map(([e, t]) => [e, t])),
          goalState: void 0 !== e.goalState ? x$(e.goalState, t, r) : void 0,
          isRootProjectConversation: e.isRootProjectConversation,
          completedAskQuestionToolCallIds: e.completedAskQuestionToolCallIds,
          durableSkillBlocks: e.durableSkillBlocks.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          durableCustomModeId: e.durableCustomModeId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageCountAtLastCompaction: e.messageCountAtLastCompaction,
          recentUserMessageIds: e.recentUserMessageIds,
          recentUserMessageIdsOlderTurnCount: e.recentUserMessageIdsOlderTurnCount,
          turnTelemetry: void 0 !== e.turnTelemetry ? L$(e.turnTelemetry) : void 0,
          mentionedAgentIds: e.mentionedAgentIds
        });
      }
      function X$(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          isServerNotice: e.isServerNotice
        };
      }
      function Z$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.PtE({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isServerNotice: e.isServerNotice
        });
      }
      function ej(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName
        };
      }
      function tj(e, t, r) {
        return new L.IQS({
          displayName: e.displayName
        });
      }
      function rj(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? ZF(e.toolCall, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function nj(e, t, r) {
        return new L.xuG({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? tU(e.toolCall, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function sj(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? ZF(e.toolCall, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function oj(e, t, r) {
        return new L.LLS({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? tU(e.toolCall, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function ij(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCallDelta: void 0 !== e.toolCallDelta ? mU(e.toolCallDelta, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function aj(e, t, r) {
        return new L.I0n({
          callId: e.callId,
          toolCallDelta: void 0 !== e.toolCallDelta ? fU(e.toolCallDelta, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function cj(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? ZF(e.toolCall, t) : void 0,
          argsTextDelta: bt(e.argsTextDelta, Ye.CODE, "args_text_delta", t),
          modelCallId: e.modelCallId
        };
      }
      function lj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.fxF({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? tU(e.toolCall, t, r) : void 0,
          argsTextDelta: e.argsTextDelta.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          modelCallId: e.modelCallId
        });
      }
      function uj(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          thinkingStyle: e.thinkingStyle
        };
      }
      function dj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.cHB({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          thinkingStyle: e.thinkingStyle
        });
      }
      function pj(e, t) {
        return {
          _privacyMode: t,
          thinkingDurationMs: e.thinkingDurationMs
        };
      }
      function mj(e, t) {
        return {
          _privacyMode: t,
          tokens: e.tokens
        };
      }
      function hj(e, t, r) {
        return new L.Fyz({
          tokens: e.tokens
        });
      }
      function fj(e, t) {
        return {
          _privacyMode: t,
          summary: bt(e.summary, Ye.CODE, "summary", t)
        };
      }
      function gj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.ECk({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function yj(e, t) {
        return {
          _privacyMode: t
        };
      }
      function wj(e, t) {
        return {
          _privacyMode: t
        };
      }
      function vj(e, t) {
        return {
          _privacyMode: t,
          hookMessage: void 0 !== e.hookMessage ? bt(e.hookMessage, Ye.CODE, "hook_message", t) : void 0,
          failed: e.failed
        };
      }
      function _j(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.ZM9({
          hookMessage: e.hookMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          failed: e.failed
        });
      }
      function bj(e, t) {
        return {
          _privacyMode: t,
          event: Sj(e.event, t)
        };
      }
      function Sj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: XB(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: tD(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: sD(e.value, t)
            };
          case "start":
            return {
              case: "start",
              value: aD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kj(e, t, r) {
        return new L.Nn_({
          event: xj(e.event, t, r)
        });
      }
      function xj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: ZB(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: rD(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: oD(e.value, t, r)
            };
          case "start":
            return {
              case: "start",
              value: cD(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ej(e, t) {
        return {
          _privacyMode: t,
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens,
          reasoningTokens: e.reasoningTokens,
          endedAtMs: e.endedAtMs
        };
      }
      function Ij(e, t, r) {
        return new L.lJj({
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens,
          reasoningTokens: e.reasoningTokens,
          endedAtMs: e.endedAtMs
        });
      }
      function Tj(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? o$(e.userMessage, t) : void 0
        };
      }
      function Cj(e, t, r) {
        return new L.v$T({
          userMessage: void 0 !== e.userMessage ? i$(e.userMessage, t, r) : void 0
        });
      }
      function Pj(e, t) {
        return {
          _privacyMode: t,
          stepId: e.stepId
        };
      }
      function Aj(e, t, r) {
        return new L.dwJ({
          stepId: e.stepId
        });
      }
      function Rj(e, t) {
        return {
          _privacyMode: t,
          callCount: e.callCount
        };
      }
      function Mj(e, t, r) {
        return new L.BU$({
          callCount: e.callCount
        });
      }
      function Jj(e, t) {
        return {
          _privacyMode: t,
          stepId: e.stepId,
          stepDurationMs: e.stepDurationMs
        };
      }
      function Oj(e, t, r) {
        return new L.Lrv({
          stepId: e.stepId,
          stepDurationMs: e.stepDurationMs
        });
      }
      function Bj(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          branchName: e.branchName
        };
      }
      function Dj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.PSN({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          branchName: e.branchName
        });
      }
      function qj(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          label: e.label
        };
      }
      function Nj(e, t, r) {
        return new L.xBB({
          id: e.id,
          label: e.label
        });
      }
      function Fj(e, t) {
        return {
          _privacyMode: t,
          requestId: e.requestId,
          canonicalModelName: e.canonicalModelName,
          categories: e.categories.map(e => qj(e, t)),
          categoryGroups: e.categoryGroups.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              prompt: e.prompt,
              categories: e.categories.map(e => qj(e, t))
            };
          }(e, t)),
          showFormImmediately: e.showFormImmediately,
          title: e.title,
          negativeTitle: e.negativeTitle,
          commentPlaceholder: e.commentPlaceholder
        };
      }
      function Uj(e, t, r) {
        return new L.apn({
          requestId: e.requestId,
          canonicalModelName: e.canonicalModelName,
          categories: e.categories.map(e => Nj(e)),
          categoryGroups: e.categoryGroups.map(e => function (e) {
            return new L.upy({
              id: e.id,
              prompt: e.prompt,
              categories: e.categories.map(e => Nj(e))
            });
          }(e)),
          showFormImmediately: e.showFormImmediately,
          title: e.title,
          negativeTitle: e.negativeTitle,
          commentPlaceholder: e.commentPlaceholder
        });
      }
      function Lj(e, t) {
        return {
          _privacyMode: t,
          displayOrder: e.displayOrder,
          parentInvocationId: e.parentInvocationId,
          alternateInvocationId: e.alternateInvocationId,
          parentResponse: bt(e.parentResponse, Ye.CODE, "parent_response", t),
          comparisonConfigId: e.comparisonConfigId,
          alternateModelId: e.alternateModelId
        };
      }
      function $j(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.mue({
          displayOrder: e.displayOrder,
          parentInvocationId: e.parentInvocationId,
          alternateInvocationId: e.alternateInvocationId,
          parentResponse: e.parentResponse.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          comparisonConfigId: e.comparisonConfigId,
          alternateModelId: e.alternateModelId
        });
      }
      function jj(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t)
        };
      }
      function Gj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.c0E({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function zj(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Wj(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason
        };
      }
      function Hj(e, t) {
        return {
          _privacyMode: t,
          comparisonId: e.comparisonId,
          event: Kj(e.event, t)
        };
      }
      function Kj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "started":
            return {
              case: "started",
              value: Lj(e.value, t)
            };
          case "textDelta":
            return {
              case: "textDelta",
              value: jj(e.value, t)
            };
          case "completed":
            return {
              case: "completed",
              value: zj(e.value, t)
            };
          case "skipped":
            return {
              case: "skipped",
              value: Wj(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Vj(e, t, r) {
        return new L.Cnm({
          comparisonId: e.comparisonId,
          event: Yj(e.event, t, r)
        });
      }
      function Yj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "started":
            return {
              case: "started",
              value: $j(e.value, t, r)
            };
          case "textDelta":
            return {
              case: "textDelta",
              value: Gj(e.value, t, r)
            };
          case "completed":
            return {
              case: "completed",
              value: (e.value, new L.q8c({}))
            };
          case "skipped":
            return {
              case: "skipped",
              value: (n = e.value, new L.TNM({
                reason: n.reason
              }))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function Qj(e, t) {
        return {
          _privacyMode: t,
          messageStartedAtMs: e.messageStartedAtMs,
          message: Xj(e.message, t)
        };
      }
      function Xj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "textDelta":
            return {
              case: "textDelta",
              value: X$(e.value, t)
            };
          case "partialToolCall":
            return {
              case: "partialToolCall",
              value: cj(e.value, t)
            };
          case "toolCallDelta":
            return {
              case: "toolCallDelta",
              value: ij(e.value, t)
            };
          case "toolCallStarted":
            return {
              case: "toolCallStarted",
              value: rj(e.value, t)
            };
          case "toolCallCompleted":
            return {
              case: "toolCallCompleted",
              value: sj(e.value, t)
            };
          case "thinkingDelta":
            return {
              case: "thinkingDelta",
              value: uj(e.value, t)
            };
          case "thinkingCompleted":
            return {
              case: "thinkingCompleted",
              value: pj(e.value, t)
            };
          case "userMessageAppended":
            return {
              case: "userMessageAppended",
              value: Tj(e.value, t)
            };
          case "tokenDelta":
            return {
              case: "tokenDelta",
              value: mj(e.value, t)
            };
          case "summary":
            return {
              case: "summary",
              value: fj(e.value, t)
            };
          case "summaryStarted":
            return {
              case: "summaryStarted",
              value: yj(e.value, t)
            };
          case "summaryCompleted":
            return {
              case: "summaryCompleted",
              value: vj(e.value, t)
            };
          case "shellOutputDelta":
            return {
              case: "shellOutputDelta",
              value: bj(e.value, t)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: wj(e.value, t)
            };
          case "turnEnded":
            return {
              case: "turnEnded",
              value: Ej(e.value, t)
            };
          case "stepStarted":
            return {
              case: "stepStarted",
              value: Pj(e.value, t)
            };
          case "stepCompleted":
            return {
              case: "stepCompleted",
              value: Jj(e.value, t)
            };
          case "toolRequestsListed":
            return {
              case: "toolRequestsListed",
              value: Rj(e.value, t)
            };
          case "postRequestPrompt":
            return {
              case: "postRequestPrompt",
              value: nG(e.value, t)
            };
          case "activeBranchChange":
            return {
              case: "activeBranchChange",
              value: Bj(e.value, t)
            };
          case "feedbackRequest":
            return {
              case: "feedbackRequest",
              value: Fj(e.value, t)
            };
          case "responseComparison":
            return {
              case: "responseComparison",
              value: Hj(e.value, t)
            };
          case "contextInjectionState":
            return {
              case: "contextInjectionState",
              value: tG(e.value, t)
            };
          case "routedModel":
            return {
              case: "routedModel",
              value: ej(e.value, t)
            };
          case "grokBotNudge":
            return {
              case: "grokBotNudge",
              value: oG(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Zj(e, t, r) {
        return new L.Uq({
          messageStartedAtMs: e.messageStartedAtMs,
          message: eG(e.message, t, r)
        });
      }
      function eG(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "textDelta":
            return {
              case: "textDelta",
              value: Z$(e.value, t, r)
            };
          case "partialToolCall":
            return {
              case: "partialToolCall",
              value: lj(e.value, t, r)
            };
          case "toolCallDelta":
            return {
              case: "toolCallDelta",
              value: aj(e.value, t, r)
            };
          case "toolCallStarted":
            return {
              case: "toolCallStarted",
              value: nj(e.value, t, r)
            };
          case "toolCallCompleted":
            return {
              case: "toolCallCompleted",
              value: oj(e.value, t, r)
            };
          case "thinkingDelta":
            return {
              case: "thinkingDelta",
              value: dj(e.value, t, r)
            };
          case "thinkingCompleted":
            return {
              case: "thinkingCompleted",
              value: (n = e.value, new L.tr3({
                thinkingDurationMs: n.thinkingDurationMs
              }))
            };
          case "userMessageAppended":
            return {
              case: "userMessageAppended",
              value: Cj(e.value, t, r)
            };
          case "tokenDelta":
            return {
              case: "tokenDelta",
              value: hj(e.value)
            };
          case "summary":
            return {
              case: "summary",
              value: gj(e.value, t, r)
            };
          case "summaryStarted":
            return {
              case: "summaryStarted",
              value: (e.value, new L.lWT({}))
            };
          case "summaryCompleted":
            return {
              case: "summaryCompleted",
              value: _j(e.value, t, r)
            };
          case "shellOutputDelta":
            return {
              case: "shellOutputDelta",
              value: kj(e.value, t, r)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: (e.value, new L.ih1({}))
            };
          case "turnEnded":
            return {
              case: "turnEnded",
              value: Ij(e.value)
            };
          case "stepStarted":
            return {
              case: "stepStarted",
              value: Aj(e.value)
            };
          case "stepCompleted":
            return {
              case: "stepCompleted",
              value: Oj(e.value)
            };
          case "toolRequestsListed":
            return {
              case: "toolRequestsListed",
              value: Mj(e.value)
            };
          case "postRequestPrompt":
            return {
              case: "postRequestPrompt",
              value: sG(e.value, t, r)
            };
          case "activeBranchChange":
            return {
              case: "activeBranchChange",
              value: Dj(e.value, t, r)
            };
          case "feedbackRequest":
            return {
              case: "feedbackRequest",
              value: Uj(e.value)
            };
          case "responseComparison":
            return {
              case: "responseComparison",
              value: Vj(e.value, t, r)
            };
          case "contextInjectionState":
            return {
              case: "contextInjectionState",
              value: rG(e.value, t, r)
            };
          case "routedModel":
            return {
              case: "routedModel",
              value: tj(e.value)
            };
          case "grokBotNudge":
            return {
              case: "grokBotNudge",
              value: iG(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function tG(e, t) {
        return {
          _privacyMode: t,
          injectionId: e.injectionId,
          state: void 0 !== e.state ? gL(e.state, t) : void 0
        };
      }
      function rG(e, t, r) {
        return new L.b63({
          injectionId: e.injectionId,
          state: void 0 !== e.state ? wL(e.state, t, r) : void 0
        });
      }
      function nG(e, t) {
        return {
          _privacyMode: t,
          title: e.title,
          message: e.message,
          buttonLabel: e.buttonLabel,
          buttonUrl: e.buttonUrl
        };
      }
      function sG(e, t, r) {
        return new L.HMi({
          title: e.title,
          message: e.message,
          buttonLabel: e.buttonLabel,
          buttonUrl: e.buttonUrl
        });
      }
      function oG(e, t) {
        return {
          _privacyMode: t,
          job: e.job,
          description: e.description,
          showNumber: e.showNumber
        };
      }
      function iG(e, t, r) {
        return new L.ZVT({
          job: e.job,
          description: e.description,
          showNumber: e.showNumber
        });
      }
      function aG(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestQuery":
            return {
              case: "webSearchRequestQuery",
              value: RN(e.value, t)
            };
          case "askQuestionInteractionQuery":
            return {
              case: "askQuestionInteractionQuery",
              value: mG(e.value, t)
            };
          case "switchModeRequestQuery":
            return {
              case: "switchModeRequestQuery",
              value: xq(e.value, t)
            };
          case "createPlanRequestQuery":
            return {
              case: "createPlanRequestQuery",
              value: p_(e.value, t)
            };
          case "setupVmEnvironmentArgs":
            return {
              case: "setupVmEnvironmentArgs",
              value: EB(e.value, t)
            };
          case "webFetchRequestQuery":
            return {
              case: "webFetchRequestQuery",
              value: aN(e.value, t)
            };
          case "prManagementRequestQuery":
            return {
              case: "prManagementRequestQuery",
              value: VC(e.value, t)
            };
          case "mcpAuthRequestQuery":
            return {
              case: "mcpAuthRequestQuery",
              value: uE(e.value, t)
            };
          case "generateImageRequestQuery":
            return {
              case: "generateImageRequestQuery",
              value: aS(e.value, t)
            };
          case "replaceEnvArgs":
            return {
              case: "replaceEnvArgs",
              value: qA(e.value, t)
            };
          case "connectScmRequestQuery":
            return {
              case: "connectScmRequestQuery",
              value: Bg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }