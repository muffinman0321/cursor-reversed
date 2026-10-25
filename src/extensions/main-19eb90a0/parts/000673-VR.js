function VR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ZR(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: XR(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function YR(e, t) {
        return {
          _privacyMode: t,
          events: e.events.map(e => function (e, t) {
            return {
              _privacyMode: t,
              v: e.v,
              eventId: e.eventId,
              journalEpoch: e.journalEpoch,
              seq: e.seq,
              tsMs: e.tsMs,
              kind: e.kind,
              storeId: e.storeId,
              originalRelPath: void 0 !== e.originalRelPath ? (0, n.cZ)(e.originalRelPath, n.po.PATH, "original_rel_path", t) : void 0,
              conflictRelPath: void 0 !== e.conflictRelPath ? (0, n.cZ)(e.conflictRelPath, n.po.PATH, "conflict_rel_path", t) : void 0,
              originalAbsPath: void 0 !== e.originalAbsPath ? (0, n.cZ)(e.originalAbsPath, n.po.PATH, "original_abs_path", t) : void 0,
              conflictAbsPath: void 0 !== e.conflictAbsPath ? (0, n.cZ)(e.conflictAbsPath, n.po.PATH, "conflict_abs_path", t) : void 0,
              preservedBytes: e.preservedBytes,
              scopeKind: e.scopeKind,
              limitBytes: e.limitBytes,
              usageBytes: e.usageBytes
            };
          }(e, t)),
          nextCursor: void 0 !== e.nextCursor ? LR(e.nextCursor, t) : void 0,
          gap: e.gap
        };
      }
      function ZR(e, t, r) {
        return new $R.iS({
          events: e.events.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new $R.RZ({
              v: e.v,
              eventId: e.eventId,
              journalEpoch: e.journalEpoch,
              seq: e.seq,
              tsMs: e.tsMs,
              kind: e.kind,
              storeId: e.storeId,
              originalRelPath: e.originalRelPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              conflictRelPath: e.conflictRelPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              originalAbsPath: e.originalAbsPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              conflictAbsPath: e.conflictAbsPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              preservedBytes: e.preservedBytes,
              scopeKind: e.scopeKind,
              limitBytes: e.limitBytes,
              usageBytes: e.usageBytes
            });
          }(e, t, r)),
          nextCursor: void 0 !== e.nextCursor ? jR(e.nextCursor) : void 0,
          gap: e.gap
        });
      }
      function QR(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function XR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $R.h6({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var eB = r(70355);
      function tB(e, t) {
        return {
          _privacyMode: t,
          trigger: e.trigger,
          contextUsagePercent: e.contextUsagePercent,
          contextTokens: e.contextTokens,
          contextWindowSize: e.contextWindowSize,
          messageCount: e.messageCount,
          messagesToCompact: e.messagesToCompact,
          isFirstCompaction: e.isFirstCompaction,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t))
        };
      }
      function rB(e, t, r) {
        return new eB.Ks({
          trigger: e.trigger,
          contextUsagePercent: e.contextUsagePercent,
          contextTokens: e.contextTokens,
          contextWindowSize: e.contextWindowSize,
          messageCount: e.messageCount,
          messagesToCompact: e.messagesToCompact,
          isFirstCompaction: e.isFirstCompaction,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r))
        });
      }
      function nB(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? (0, n.cZ)(e.userMessage, n.po.CODE, "user_message", t) : void 0
        };
      }
      function sB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.$_({
          userMessage: e.userMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function oB(e, t) {
        return {
          _privacyMode: t,
          subagentId: e.subagentId,
          subagentType: e.subagentType,
          task: (0, n.cZ)(e.task, n.po.CODE, "task", t),
          parentConversationId: e.parentConversationId,
          toolCallId: e.toolCallId,
          subagentModel: e.subagentModel,
          isParallelWorker: e.isParallelWorker,
          gitBranch: e.gitBranch,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t))
        };
      }
      function iB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.b3({
          subagentId: e.subagentId,
          subagentType: e.subagentType,
          task: e.task.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          parentConversationId: e.parentConversationId,
          toolCallId: e.toolCallId,
          subagentModel: e.subagentModel,
          isParallelWorker: e.isParallelWorker,
          gitBranch: e.gitBranch,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r))
        });
      }
      function aB(e, t) {
        return {
          _privacyMode: t,
          permission: e.permission,
          userMessage: void 0 !== e.userMessage ? (0, n.cZ)(e.userMessage, n.po.CODE, "user_message", t) : void 0,
          additionalContext: void 0 !== e.additionalContext ? (0, n.cZ)(e.additionalContext, n.po.CODE, "additional_context", t) : void 0
        };
      }
      function cB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.W0({
          permission: e.permission,
          userMessage: e.userMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          additionalContext: e.additionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lB(e, t) {
        return {
          _privacyMode: t,
          subagentId: e.subagentId,
          subagentType: e.subagentType,
          status: e.status,
          durationMs: e.durationMs,
          summary: void 0 !== e.summary ? (0, n.cZ)(e.summary, n.po.CODE, "summary", t) : void 0,
          parentConversationId: e.parentConversationId,
          messageCount: e.messageCount,
          toolCallCount: e.toolCallCount,
          errorMessage: void 0 !== e.errorMessage ? (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t) : void 0,
          modifiedFiles: e.modifiedFiles.map(e => (0, n.cZ)(e, n.po.PATH, "modified_files", t)),
          gitBranch: e.gitBranch,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          loopCount: e.loopCount,
          task: void 0 !== e.task ? (0, n.cZ)(e.task, n.po.CODE, "task", t) : void 0,
          description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t)),
          childConversationId: e.childConversationId
        };
      }
      function uB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.ty({
          subagentId: e.subagentId,
          subagentType: e.subagentType,
          status: e.status,
          durationMs: e.durationMs,
          summary: e.summary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          parentConversationId: e.parentConversationId,
          messageCount: e.messageCount,
          toolCallCount: e.toolCallCount,
          errorMessage: e.errorMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          modifiedFiles: e.modifiedFiles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          gitBranch: e.gitBranch,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          loopCount: e.loopCount,
          task: e.task?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r)),
          childConversationId: e.childConversationId
        });
      }
      function dB(e, t) {
        return {
          _privacyMode: t,
          followupMessage: void 0 !== e.followupMessage ? (0, n.cZ)(e.followupMessage, n.po.CODE, "followup_message", t) : void 0,
          additionalContext: void 0 !== e.additionalContext ? (0, n.cZ)(e.additionalContext, n.po.CODE, "additional_context", t) : void 0
        };
      }
      function pB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.AH({
          followupMessage: e.followupMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          additionalContext: e.additionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function mB(e, t) {
        return {
          _privacyMode: t,
          prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
          attachments: e.attachments.map(e => function (e, t) {
            return {
              _privacyMode: t,
              type: e.type,
              filePath: (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t)
            };
          }(e, t)),
          composerMode: e.composerMode,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t))
        };
      }
      function hB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.D2({
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          attachments: e.attachments.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new eB.Ru({
              type: e.type,
              filePath: e.filePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          composerMode: e.composerMode,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r))
        });
      }
      function fB(e, t) {
        return {
          _privacyMode: t,
          continue: e.continue,
          userMessage: void 0 !== e.userMessage ? (0, n.cZ)(e.userMessage, n.po.CODE, "user_message", t) : void 0,
          additionalContext: void 0 !== e.additionalContext ? (0, n.cZ)(e.additionalContext, n.po.CODE, "additional_context", t) : void 0
        };
      }
      function gB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.u1({
          continue: e.continue,
          userMessage: e.userMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          additionalContext: e.additionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function yB(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t)),
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens
        };
      }
      function wB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.mL({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r)),
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens
        });
      }
      function vB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function _B(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          durationMs: e.durationMs,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t))
        };
      }
      function bB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.AL({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          durationMs: e.durationMs,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r))
        });
      }
      function SB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function kB(e, t) {
        return {
          _privacyMode: t,
          status: e.status,
          loopCount: e.loopCount,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t)),
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens
        };
      }
      function IB(e, t, r) {
        return new eB.Od({
          status: e.status,
          loopCount: e.loopCount,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r)),
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens
        });
      }
      function xB(e, t) {
        return {
          _privacyMode: t,
          followupMessage: void 0 !== e.followupMessage ? (0, n.cZ)(e.followupMessage, n.po.CODE, "followup_message", t) : void 0
        };
      }
      function EB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.rT({
          followupMessage: e.followupMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function CB(e, t) {
        return {
          _privacyMode: t,
          toolName: e.toolName,
          toolInput: e.toolInput?.toJson(),
          toolUseId: e.toolUseId,
          cwd: void 0 !== e.cwd ? (0, n.cZ)(e.cwd, n.po.PATH, "cwd", t) : void 0,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t)),
          parentToolCallId: e.parentToolCallId
        };
      }
      function TB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.CI({
          toolName: e.toolName,
          toolInput: void 0 !== e.toolInput ? Qu.Struct.fromJson(e.toolInput) : void 0,
          toolUseId: e.toolUseId,
          cwd: e.cwd?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r)),
          parentToolCallId: e.parentToolCallId
        });
      }
      function PB(e, t) {
        return {
          _privacyMode: t,
          permission: e.permission,
          userMessage: void 0 !== e.userMessage ? (0, n.cZ)(e.userMessage, n.po.CODE, "user_message", t) : void 0,
          agentMessage: void 0 !== e.agentMessage ? (0, n.cZ)(e.agentMessage, n.po.CODE, "agent_message", t) : void 0,
          updatedInput: void 0 !== e.updatedInput ? (0, n.cZ)(e.updatedInput, n.po.CODE, "updated_input", t) : void 0,
          additionalContext: void 0 !== e.additionalContext ? (0, n.cZ)(e.additionalContext, n.po.CODE, "additional_context", t) : void 0
        };
      }
      function AB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.Wn({
          permission: e.permission,
          userMessage: e.userMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          agentMessage: e.agentMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          updatedInput: e.updatedInput?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          additionalContext: e.additionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function JB(e, t) {
        return {
          _privacyMode: t,
          toolName: e.toolName,
          toolInput: e.toolInput?.toJson(),
          toolOutput: (0, n.cZ)(e.toolOutput, n.po.CODE, "tool_output", t),
          durationMs: e.durationMs,
          toolUseId: e.toolUseId,
          cwd: void 0 !== e.cwd ? (0, n.cZ)(e.cwd, n.po.PATH, "cwd", t) : void 0,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t)),
          parentToolCallId: e.parentToolCallId
        };
      }
      function RB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.rY({
          toolName: e.toolName,
          toolInput: void 0 !== e.toolInput ? Qu.Struct.fromJson(e.toolInput) : void 0,
          toolOutput: e.toolOutput.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          durationMs: e.durationMs,
          toolUseId: e.toolUseId,
          cwd: e.cwd?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r)),
          parentToolCallId: e.parentToolCallId
        });
      }
      function BB(e, t) {
        return {
          _privacyMode: t,
          additionalContext: void 0 !== e.additionalContext ? (0, n.cZ)(e.additionalContext, n.po.CODE, "additional_context", t) : void 0
        };
      }
      function MB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.uB({
          additionalContext: e.additionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function qB(e, t) {
        return {
          _privacyMode: t,
          toolName: e.toolName,
          toolInput: e.toolInput?.toJson(),
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t),
          failureType: e.failureType,
          durationMs: e.durationMs,
          toolUseId: e.toolUseId,
          isInterrupt: e.isInterrupt,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => o_(e, t)),
          parentToolCallId: e.parentToolCallId
        };
      }
      function OB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.hy({
          toolName: e.toolName,
          toolInput: void 0 !== e.toolInput ? Qu.Struct.fromJson(e.toolInput) : void 0,
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          failureType: e.failureType,
          durationMs: e.durationMs,
          toolUseId: e.toolUseId,
          isInterrupt: e.isInterrupt,
          conversationId: e.conversationId,
          generationId: e.generationId,
          model: e.model,
          modelId: e.modelId,
          modelParams: e.modelParams.map(e => i_(e, t, r)),
          parentToolCallId: e.parentToolCallId
        });
      }
      function DB(e, t) {
        return {
          _privacyMode: t,
          additionalContext: void 0 !== e.additionalContext ? (0, n.cZ)(e.additionalContext, n.po.CODE, "additional_context", t) : void 0
        };
      }
      function NB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new eB.U1({
          additionalContext: e.additionalContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var UB = r(83407);
      function FB(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          timeout: e.timeout
        };
      }
      function $B(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UB.CU({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          timeout: e.timeout
        });
      }
      function LB(e, t) {
        return {
          _privacyMode: t,
          result: jB(e.result, t)
        };
      }
      function jB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: HB(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: KB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GB(e, t, r) {
        return new UB.AH({
          result: zB(e.result, t, r)
        });
      }
      function zB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: WB(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: VB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HB(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? (0, n.cZ)(e.fullOutputPath, n.po.PATH, "full_output_path", t) : void 0
        };
      }
      function WB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UB.cV({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function KB(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          fullOutputPath: void 0 !== e.fullOutputPath ? (0, n.cZ)(e.fullOutputPath, n.po.PATH, "full_output_path", t) : void 0
        };
      }
      function VB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new UB.bD({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          fullOutputPath: e.fullOutputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var YB = r(98837);
      function ZB(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          edits: e.edits.map(e => Cm(e, t))
        };
      }
      function QB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YB.yZ({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          edits: e.edits.map(e => Tm(e, t, r))
        });
      }
      function XB(e, t) {
        return {
          _privacyMode: t,
          result: eM(e.result, t)
        };
      }
      function eM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: oM(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: aM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tM(e, t, r) {
        return new YB.u7({
          result: rM(e.result, t, r)
        });
      }
      function rM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: iM(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: cM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nM(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t),
          diff: (0, n.cZ)(e.diff, n.po.CODE, "diff", t),
          patch: (0, n.cZ)(e.patch, n.po.CODE, "patch", t),
          firstChangedLine: e.firstChangedLine
        };
      }
      function sM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YB.uL({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          diff: e.diff.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          patch: e.patch.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          firstChangedLine: e.firstChangedLine
        });
      }
      function oM(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function iM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YB.Nd({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function aM(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function cM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YB.pE({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var lM = r(83426);
      function uM(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.PATH, "pattern", t),
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          limit: e.limit
        };
      }
      function dM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lM.Vo({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          limit: e.limit
        });
      }
      function pM(e, t) {
        return {
          _privacyMode: t,
          result: mM(e.result, t)
        };
      }
      function mM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: gM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: wM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hM(e, t, r) {
        return new lM.bT({
          result: fM(e.result, t, r)
        });
      }
      function fM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: vM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gM(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.PATH, "output", t),
          truncation: void 0 !== e.truncation ? pm(e.truncation, t) : void 0,
          resultLimitReached: e.resultLimitReached
        };
      }
      function yM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lM.x9({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          truncation: void 0 !== e.truncation ? mm(e.truncation) : void 0,
          resultLimitReached: e.resultLimitReached
        });
      }
      function wM(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function vM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lM.Uy({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var _M = r(71125);
      function bM(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.CODE, "pattern", t),
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? (0, n.cZ)(e.glob, n.po.PATH, "glob", t) : void 0,
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        };
      }
      function SM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _M.gK({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          glob: e.glob?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          ignoreCase: e.ignoreCase,
          literal: e.literal,
          context: e.context,
          limit: e.limit
        });
      }
      function kM(e, t) {
        return {
          _privacyMode: t,
          result: IM(e.result, t)
        };
      }