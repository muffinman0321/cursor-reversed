function fH(e, t, r) {
        return new X.aK_({
          conversationState: void 0 !== e.conversationState ? wH(e.conversationState, t, r) : void 0,
          createdTimestampMs: e.createdTimestampMs,
          lastUsedTimestampMs: e.lastUsedTimestampMs,
          subagentType: void 0 !== e.subagentType ? oD(e.subagentType, t, r) : void 0,
          modelId: e.modelId,
          environment: e.environment,
          cloudSubagent: void 0 !== e.cloudSubagent ? yH(e.cloudSubagent, t, r) : void 0,
          firstClassBcId: e.firstClassBcId,
          cloudRequestedEnvironmentBuildId: e.cloudRequestedEnvironmentBuildId,
          machine: void 0 !== e.machine ? jq(e.machine, t, r) : void 0
        });
      }
      function gH(e, t) {
        return {
          _privacyMode: t,
          bcId: e.bcId,
          transcriptPath: void 0 !== e.transcriptPath ? br(e.transcriptPath, Vt.PATH, "transcript_path", t) : void 0
        };
      }
      function yH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.AMN({
          bcId: e.bcId,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function vH(e, t) {
        return {
          _privacyMode: t,
          rootPromptMessagesJson: e.rootPromptMessagesJson,
          turns: e.turns,
          todos: e.todos,
          pendingToolCalls: e.pendingToolCalls.map(e => br(e, Vt.CODE, "pending_tool_calls", t)),
          tokenDetails: void 0 !== e.tokenDetails ? nH(e.tokenDetails, t) : void 0,
          summary: e.summary,
          plan: e.plan,
          previousWorkspaceUris: e.previousWorkspaceUris.map(e => br(e, Vt.PATH, "previous_workspace_uris", t)),
          mode: e.mode,
          summaryArchive: e.summaryArchive,
          fileStates: new Map(Object.entries(e.fileStates).map(([e, r]) => [br(e, Vt.PATH, "file_states", t), r])),
          fileStatesV2: new Map(Object.entries(e.fileStatesV2).map(([e, r]) => [br(e, Vt.PATH, "file_states_v2", t), iH(r, t)])),
          summaryArchives: e.summaryArchives,
          turnTimings: e.turnTimings.map(e => function (e, t) {
            return {
              _privacyMode: t,
              durationMs: e.durationMs,
              timestampMs: e.timestampMs
            };
          }(e, t)),
          subagentStates: new Map(Object.entries(e.subagentStates).map(([e, r]) => [e, mH(r, t)])),
          selfSummaryCount: e.selfSummaryCount,
          readPaths: e.readPaths.map(e => br(e, Vt.PATH, "read_paths", t)),
          activeBranchName: e.activeBranchName,
          plans: new Map(Object.entries(e.plans).map(([e, r]) => [e, Jz(r, t)])),
          trackedGitRepoBranches: e.trackedGitRepoBranches.map(e => function (e, t) {
            return {
              _privacyMode: t,
              repoPath: br(e.repoPath, Vt.PATH, "repo_path", t),
              branchName: e.branchName
            };
          }(e, t)),
          agentType: e.agentType,
          communicateUpdateHistory: e.communicateUpdateHistory.map(e => uH(e, t)),
          subagentThreads: new Map(Object.entries(e.subagentThreads)),
          communicateUpdateFinalSummary: void 0 !== e.communicateUpdateFinalSummary ? br(e.communicateUpdateFinalSummary, Vt.CODE, "communicate_update_final_summary", t) : void 0,
          communicateUpdateCompletedSubtitle: void 0 !== e.communicateUpdateCompletedSubtitle ? br(e.communicateUpdateCompletedSubtitle, Vt.CODE, "communicate_update_completed_subtitle", t) : void 0,
          communicateUpdateStatesByParentToolCallId: new Map(Object.entries(e.communicateUpdateStatesByParentToolCallId).map(([e, r]) => [e, pH(r, t)])),
          subagentRunsByParentToolCallId: new Map(Object.entries(e.subagentRunsByParentToolCallId).map(([e, r]) => [e, Vj(r, t)])),
          conversationStartedTimestampMs: e.conversationStartedTimestampMs,
          conversationStartedTimeZone: e.conversationStartedTimeZone,
          subagentStateRefs: new Map(Object.entries(e.subagentStateRefs)),
          goalState: void 0 !== e.goalState ? Hz(e.goalState, t) : void 0,
          isRootProjectConversation: e.isRootProjectConversation,
          completedAskQuestionToolCallIds: e.completedAskQuestionToolCallIds,
          durableSkillBlocks: e.durableSkillBlocks.map(e => br(e, Vt.CODE, "durable_skill_blocks", t)),
          durableCustomModeId: void 0 !== e.durableCustomModeId ? br(e.durableCustomModeId, Vt.PATH, "durable_custom_mode_id", t) : void 0,
          messageCountAtLastCompaction: e.messageCountAtLastCompaction,
          recentUserMessageIds: e.recentUserMessageIds,
          recentUserMessageIdsOlderTurnCount: e.recentUserMessageIdsOlderTurnCount,
          turnTelemetry: void 0 !== e.turnTelemetry ? lH(e.turnTelemetry, t) : void 0,
          mentionedAgentIds: e.mentionedAgentIds
        };
      }
      function wH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Y9z({
          rootPromptMessagesJson: e.rootPromptMessagesJson.map(e => e),
          turns: e.turns.map(e => e),
          todos: e.todos.map(e => e),
          pendingToolCalls: e.pendingToolCalls.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          tokenDetails: void 0 !== e.tokenDetails ? oH(e.tokenDetails, t, r) : void 0,
          summary: void 0 !== e.summary ? e.summary : void 0,
          plan: void 0 !== e.plan ? e.plan : void 0,
          previousWorkspaceUris: e.previousWorkspaceUris.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          mode: e.mode,
          summaryArchive: void 0 !== e.summaryArchive ? e.summaryArchive : void 0,
          fileStates: Object.fromEntries(Array.from(e.fileStates.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }), r])),
          fileStatesV2: Object.fromEntries(Array.from(e.fileStatesV2.entries()).map(([e, s]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }), aH(s, t, r)])),
          summaryArchives: e.summaryArchives.map(e => e),
          turnTimings: e.turnTimings.map(e => function (e) {
            return new X.H3V({
              durationMs: e.durationMs,
              timestampMs: e.timestampMs
            });
          }(e)),
          subagentStates: Object.fromEntries(Array.from(e.subagentStates.entries()).map(([e, n]) => [e, fH(n, t, r)])),
          selfSummaryCount: e.selfSummaryCount,
          readPaths: e.readPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          activeBranchName: e.activeBranchName,
          plans: Object.fromEntries(Array.from(e.plans.entries()).map(([e, n]) => [e, zz(n, t, r)])),
          trackedGitRepoBranches: e.trackedGitRepoBranches.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new X.FRJ({
              repoPath: e.repoPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              branchName: e.branchName
            });
          }(e, t, r)),
          agentType: e.agentType,
          communicateUpdateHistory: e.communicateUpdateHistory.map(e => dH(e, t, r)),
          subagentThreads: Object.fromEntries(e.subagentThreads.entries()),
          communicateUpdateFinalSummary: e.communicateUpdateFinalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          communicateUpdateCompletedSubtitle: e.communicateUpdateCompletedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          communicateUpdateStatesByParentToolCallId: Object.fromEntries(Array.from(e.communicateUpdateStatesByParentToolCallId.entries()).map(([e, n]) => [e, hH(n, t, r)])),
          subagentRunsByParentToolCallId: Object.fromEntries(Array.from(e.subagentRunsByParentToolCallId.entries()).map(([e, n]) => [e, Kj(n, t, r)])),
          conversationStartedTimestampMs: e.conversationStartedTimestampMs,
          conversationStartedTimeZone: e.conversationStartedTimeZone,
          subagentStateRefs: Object.fromEntries(Array.from(e.subagentStateRefs.entries()).map(([e, t]) => [e, t])),
          goalState: void 0 !== e.goalState ? Wz(e.goalState, t, r) : void 0,
          isRootProjectConversation: e.isRootProjectConversation,
          completedAskQuestionToolCallIds: e.completedAskQuestionToolCallIds,
          durableSkillBlocks: e.durableSkillBlocks.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          durableCustomModeId: e.durableCustomModeId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          messageCountAtLastCompaction: e.messageCountAtLastCompaction,
          recentUserMessageIds: e.recentUserMessageIds,
          recentUserMessageIdsOlderTurnCount: e.recentUserMessageIdsOlderTurnCount,
          turnTelemetry: void 0 !== e.turnTelemetry ? cH(e.turnTelemetry) : void 0,
          mentionedAgentIds: e.mentionedAgentIds
        });
      }
      function bH(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          isServerNotice: e.isServerNotice
        };
      }
      function _H(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.PtE({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isServerNotice: e.isServerNotice
        });
      }
      function SH(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName
        };
      }
      function xH(e, t, r) {
        return new X.IQS({
          displayName: e.displayName
        });
      }
      function kH(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? _j(e.toolCall, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function TH(e, t, r) {
        return new X.xuG({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? xj(e.toolCall, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function EH(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? _j(e.toolCall, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function CH(e, t, r) {
        return new X.LLS({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? xj(e.toolCall, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function IH(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCallDelta: void 0 !== e.toolCallDelta ? Nj(e.toolCallDelta, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function AH(e, t, r) {
        return new X.I0n({
          callId: e.callId,
          toolCallDelta: void 0 !== e.toolCallDelta ? Lj(e.toolCallDelta, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function PH(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? _j(e.toolCall, t) : void 0,
          argsTextDelta: br(e.argsTextDelta, Vt.CODE, "args_text_delta", t),
          modelCallId: e.modelCallId
        };
      }
      function MH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.fxF({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? xj(e.toolCall, t, r) : void 0,
          argsTextDelta: e.argsTextDelta.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          modelCallId: e.modelCallId
        });
      }
      function RH(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          thinkingStyle: e.thinkingStyle
        };
      }
      function OH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.cHB({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          thinkingStyle: e.thinkingStyle
        });
      }
      function DH(e, t) {
        return {
          _privacyMode: t,
          thinkingDurationMs: e.thinkingDurationMs
        };
      }
      function NH(e, t) {
        return {
          _privacyMode: t,
          tokens: e.tokens
        };
      }
      function FH(e, t, r) {
        return new X.Fyz({
          tokens: e.tokens
        });
      }
      function LH(e, t) {
        return {
          _privacyMode: t,
          summary: br(e.summary, Vt.CODE, "summary", t)
        };
      }
      function UH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.ECk({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function BH(e, t) {
        return {
          _privacyMode: t
        };
      }
      function $H(e, t) {
        return {
          _privacyMode: t
        };
      }
      function qH(e, t) {
        return {
          _privacyMode: t,
          hookMessage: void 0 !== e.hookMessage ? br(e.hookMessage, Vt.CODE, "hook_message", t) : void 0,
          failed: e.failed
        };
      }
      function jH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.ZM9({
          hookMessage: e.hookMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          failed: e.failed
        });
      }
      function JH(e, t) {
        return {
          _privacyMode: t,
          event: zH(e.event, t)
        };
      }
      function zH(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: SU(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: TU(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: IU(e.value, t)
            };
          case "start":
            return {
              case: "start",
              value: MU(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HH(e, t, r) {
        return new X.Nn_({
          event: WH(e.event, t, r)
        });
      }
      function WH(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: xU(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: EU(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: AU(e.value, t, r)
            };
          case "start":
            return {
              case: "start",
              value: RU(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GH(e, t) {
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
      function YH(e, t, r) {
        return new X.lJj({
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens,
          reasoningTokens: e.reasoningTokens,
          endedAtMs: e.endedAtMs
        });
      }
      function VH(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? Cz(e.userMessage, t) : void 0
        };
      }
      function KH(e, t, r) {
        return new X.v$T({
          userMessage: void 0 !== e.userMessage ? Iz(e.userMessage, t, r) : void 0
        });
      }
      function ZH(e, t) {
        return {
          _privacyMode: t,
          stepId: e.stepId
        };
      }
      function XH(e, t, r) {
        return new X.dwJ({
          stepId: e.stepId
        });
      }
      function QH(e, t) {
        return {
          _privacyMode: t,
          callCount: e.callCount
        };
      }
      function eW(e, t, r) {
        return new X.BU$({
          callCount: e.callCount
        });
      }
      function tW(e, t) {
        return {
          _privacyMode: t,
          stepId: e.stepId,
          stepDurationMs: e.stepDurationMs
        };
      }
      function rW(e, t, r) {
        return new X.Lrv({
          stepId: e.stepId,
          stepDurationMs: e.stepDurationMs
        });
      }
      function nW(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          branchName: e.branchName
        };
      }
      function oW(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.PSN({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          branchName: e.branchName
        });
      }
      function sW(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          label: e.label
        };
      }
      function iW(e, t, r) {
        return new X.xBB({
          id: e.id,
          label: e.label
        });
      }
      function aW(e, t) {
        return {
          _privacyMode: t,
          requestId: e.requestId,
          canonicalModelName: e.canonicalModelName,
          categories: e.categories.map(e => sW(e, t)),
          categoryGroups: e.categoryGroups.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              prompt: e.prompt,
              categories: e.categories.map(e => sW(e, t))
            };
          }(e, t)),
          showFormImmediately: e.showFormImmediately,
          title: e.title,
          negativeTitle: e.negativeTitle,
          commentPlaceholder: e.commentPlaceholder
        };
      }
      function lW(e, t, r) {
        return new X.apn({
          requestId: e.requestId,
          canonicalModelName: e.canonicalModelName,
          categories: e.categories.map(e => iW(e)),
          categoryGroups: e.categoryGroups.map(e => function (e) {
            return new X.upy({
              id: e.id,
              prompt: e.prompt,
              categories: e.categories.map(e => iW(e))
            });
          }(e)),
          showFormImmediately: e.showFormImmediately,
          title: e.title,
          negativeTitle: e.negativeTitle,
          commentPlaceholder: e.commentPlaceholder
        });
      }
      function cW(e, t) {
        return {
          _privacyMode: t,
          displayOrder: e.displayOrder,
          parentInvocationId: e.parentInvocationId,
          alternateInvocationId: e.alternateInvocationId,
          parentResponse: br(e.parentResponse, Vt.CODE, "parent_response", t),
          comparisonConfigId: e.comparisonConfigId,
          alternateModelId: e.alternateModelId
        };
      }
      function uW(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.mue({
          displayOrder: e.displayOrder,
          parentInvocationId: e.parentInvocationId,
          alternateInvocationId: e.alternateInvocationId,
          parentResponse: e.parentResponse.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          comparisonConfigId: e.comparisonConfigId,
          alternateModelId: e.alternateModelId
        });
      }
      function dW(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t)
        };
      }
      function pW(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.c0E({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function hW(e, t) {
        return {
          _privacyMode: t
        };
      }
      function mW(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason
        };
      }
      function fW(e, t) {
        return {
          _privacyMode: t,
          comparisonId: e.comparisonId,
          event: gW(e.event, t)
        };
      }
      function gW(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "started":
            return {
              case: "started",
              value: cW(e.value, t)
            };
          case "textDelta":
            return {
              case: "textDelta",
              value: dW(e.value, t)
            };
          case "completed":
            return {
              case: "completed",
              value: hW(e.value, t)
            };
          case "skipped":
            return {
              case: "skipped",
              value: mW(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yW(e, t, r) {
        return new X.Cnm({
          comparisonId: e.comparisonId,
          event: vW(e.event, t, r)
        });
      }
      function vW(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "started":
            return {
              case: "started",
              value: uW(e.value, t, r)
            };
          case "textDelta":
            return {
              case: "textDelta",
              value: pW(e.value, t, r)
            };
          case "completed":
            return {
              case: "completed",
              value: (e.value, new X.q8c({}))
            };
          case "skipped":
            return {
              case: "skipped",
              value: (n = e.value, new X.TNM({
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
      function wW(e, t) {
        return {
          _privacyMode: t,
          messageStartedAtMs: e.messageStartedAtMs,
          message: bW(e.message, t)
        };
      }
      function bW(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "textDelta":
            return {
              case: "textDelta",
              value: bH(e.value, t)
            };
          case "partialToolCall":
            return {
              case: "partialToolCall",
              value: PH(e.value, t)
            };
          case "toolCallDelta":
            return {
              case: "toolCallDelta",
              value: IH(e.value, t)
            };
          case "toolCallStarted":
            return {
              case: "toolCallStarted",
              value: kH(e.value, t)
            };
          case "toolCallCompleted":
            return {
              case: "toolCallCompleted",
              value: EH(e.value, t)
            };
          case "thinkingDelta":
            return {
              case: "thinkingDelta",
              value: RH(e.value, t)
            };
          case "thinkingCompleted":
            return {
              case: "thinkingCompleted",
              value: DH(e.value, t)
            };
          case "userMessageAppended":
            return {
              case: "userMessageAppended",
              value: VH(e.value, t)
            };
          case "tokenDelta":
            return {
              case: "tokenDelta",
              value: NH(e.value, t)
            };
          case "summary":
            return {
              case: "summary",
              value: LH(e.value, t)
            };
          case "summaryStarted":
            return {
              case: "summaryStarted",
              value: BH(e.value, t)
            };
          case "summaryCompleted":
            return {
              case: "summaryCompleted",
              value: qH(e.value, t)
            };
          case "shellOutputDelta":
            return {
              case: "shellOutputDelta",
              value: JH(e.value, t)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: $H(e.value, t)
            };
          case "turnEnded":
            return {
              case: "turnEnded",
              value: GH(e.value, t)
            };
          case "stepStarted":
            return {
              case: "stepStarted",
              value: ZH(e.value, t)
            };
          case "stepCompleted":
            return {
              case: "stepCompleted",
              value: tW(e.value, t)
            };
          case "toolRequestsListed":
            return {
              case: "toolRequestsListed",
              value: QH(e.value, t)
            };
          case "postRequestPrompt":
            return {
              case: "postRequestPrompt",
              value: TW(e.value, t)
            };
          case "activeBranchChange":
            return {
              case: "activeBranchChange",
              value: nW(e.value, t)
            };
          case "feedbackRequest":
            return {
              case: "feedbackRequest",
              value: aW(e.value, t)
            };
          case "responseComparison":
            return {
              case: "responseComparison",
              value: fW(e.value, t)
            };
          case "contextInjectionState":
            return {
              case: "contextInjectionState",
              value: xW(e.value, t)
            };
          case "routedModel":
            return {
              case: "routedModel",
              value: SH(e.value, t)
            };
          case "grokBotNudge":
            return {
              case: "grokBotNudge",
              value: CW(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _W(e, t, r) {
        return new X.Uq({
          messageStartedAtMs: e.messageStartedAtMs,
          message: SW(e.message, t, r)
        });
      }
      function SW(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "textDelta":
            return {
              case: "textDelta",
              value: _H(e.value, t, r)
            };
          case "partialToolCall":
            return {
              case: "partialToolCall",
              value: MH(e.value, t, r)
            };
          case "toolCallDelta":
            return {
              case: "toolCallDelta",
              value: AH(e.value, t, r)
            };
          case "toolCallStarted":
            return {
              case: "toolCallStarted",
              value: TH(e.value, t, r)
            };
          case "toolCallCompleted":
            return {
              case: "toolCallCompleted",
              value: CH(e.value, t, r)
            };
          case "thinkingDelta":
            return {
              case: "thinkingDelta",
              value: OH(e.value, t, r)
            };
          case "thinkingCompleted":
            return {
              case: "thinkingCompleted",
              value: (n = e.value, new X.tr3({
                thinkingDurationMs: n.thinkingDurationMs
              }))
            };
          case "userMessageAppended":
            return {
              case: "userMessageAppended",
              value: KH(e.value, t, r)
            };
          case "tokenDelta":
            return {
              case: "tokenDelta",
              value: FH(e.value)
            };
          case "summary":
            return {
              case: "summary",
              value: UH(e.value, t, r)
            };
          case "summaryStarted":
            return {
              case: "summaryStarted",
              value: (e.value, new X.lWT({}))
            };
          case "summaryCompleted":
            return {
              case: "summaryCompleted",
              value: jH(e.value, t, r)
            };
          case "shellOutputDelta":
            return {
              case: "shellOutputDelta",
              value: HH(e.value, t, r)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: (e.value, new X.ih1({}))
            };
          case "turnEnded":
            return {
              case: "turnEnded",
              value: YH(e.value)
            };
          case "stepStarted":
            return {
              case: "stepStarted",
              value: XH(e.value)
            };
          case "stepCompleted":
            return {
              case: "stepCompleted",
              value: rW(e.value)
            };
          case "toolRequestsListed":
            return {
              case: "toolRequestsListed",
              value: eW(e.value)
            };
          case "postRequestPrompt":
            return {
              case: "postRequestPrompt",
              value: EW(e.value, t, r)
            };
          case "activeBranchChange":
            return {
              case: "activeBranchChange",
              value: oW(e.value, t, r)
            };
          case "feedbackRequest":
            return {
              case: "feedbackRequest",
              value: lW(e.value)
            };
          case "responseComparison":
            return {
              case: "responseComparison",
              value: yW(e.value, t, r)
            };
          case "contextInjectionState":
            return {
              case: "contextInjectionState",
              value: kW(e.value, t, r)
            };
          case "routedModel":
            return {
              case: "routedModel",
              value: xH(e.value)
            };
          case "grokBotNudge":
            return {
              case: "grokBotNudge",
              value: IW(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function xW(e, t) {
        return {
          _privacyMode: t,
          injectionId: e.injectionId,
          state: void 0 !== e.state ? UJ(e.state, t) : void 0
        };
      }
      function kW(e, t, r) {
        return new X.b63({
          injectionId: e.injectionId,
          state: void 0 !== e.state ? $J(e.state, t, r) : void 0
        });
      }
      function TW(e, t) {
        return {
          _privacyMode: t,
          title: e.title,
          message: e.message,
          buttonLabel: e.buttonLabel,
          buttonUrl: e.buttonUrl
        };
      }
      function EW(e, t, r) {
        return new X.HMi({
          title: e.title,
          message: e.message,
          buttonLabel: e.buttonLabel,
          buttonUrl: e.buttonUrl
        });
      }
      function CW(e, t) {
        return {
          _privacyMode: t,
          job: e.job,
          description: e.description,
          showNumber: e.showNumber
        };
      }
      function IW(e, t, r) {
        return new X.ZVT({
          job: e.job,
          description: e.description,
          showNumber: e.showNumber
        });
      }
      function AW(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestQuery":
            return {
              case: "webSearchRequestQuery",
              value: eq(e.value, t)
            };
          case "askQuestionInteractionQuery":
            return {
              case: "askQuestionInteractionQuery",
              value: NW(e.value, t)
            };
          case "switchModeRequestQuery":
            return {
              case: "switchModeRequestQuery",
              value: GB(e.value, t)
            };
          case "createPlanRequestQuery":
            return {
              case: "createPlanRequestQuery",
              value: HS(e.value, t)
            };
          case "setupVmEnvironmentArgs":
            return {
              case: "setupVmEnvironmentArgs",
              value: VL(e.value, t)
            };
          case "webFetchRequestQuery":
            return {
              case: "webFetchRequestQuery",
              value: P$(e.value, t)
            };
          case "prManagementRequestQuery":
            return {
              case: "prManagementRequestQuery",
              value: TM(e.value, t)
            };
          case "mcpAuthRequestQuery":
            return {
              case: "mcpAuthRequestQuery",
              value: $C(e.value, t)
            };
          case "generateImageRequestQuery":
            return {
              case: "generateImageRequestQuery",
              value: $k(e.value, t)
            };
          case "replaceEnvArgs":
            return {
              case: "replaceEnvArgs",
              value: pO(e.value, t)
            };
          case "connectScmRequestQuery":
            return {
              case: "connectScmRequestQuery",
              value: mw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }