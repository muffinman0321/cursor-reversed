function rU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCall":
            return {
              case: "shellToolCall",
              value: PD(e.value, t, r)
            };
          case "deleteToolCall":
            return {
              case: "deleteToolCall",
              value: F_(e.value, t, r)
            };
          case "globToolCall":
            return {
              case: "globToolCall",
              value: hk(e.value, t, r)
            };
          case "grepToolCall":
            return {
              case: "grepToolCall",
              value: px(e.value, t, r)
            };
          case "readToolCall":
            return {
              case: "readToolCall",
              value: TP(e.value, t, r)
            };
          case "updateTodosToolCall":
            return {
              case: "updateTodosToolCall",
              value: Rv(e.value, t, r)
            };
          case "readTodosToolCall":
            return {
              case: "readTodosToolCall",
              value: jv(e.value, t, r)
            };
          case "editToolCall":
            return {
              case: "editToolCall",
              value: vb(e.value, t, r)
            };
          case "lsToolCall":
            return {
              case: "lsToolCall",
              value: Fx(e.value, t, r)
            };
          case "readLintsToolCall":
            return {
              case: "readLintsToolCall",
              value: ZC(e.value, t, r)
            };
          case "mcpToolCall":
            return {
              case: "mcpToolCall",
              value: kI(e.value, t, r)
            };
          case "semSearchToolCall":
            return {
              case: "semSearchToolCall",
              value: xO(e.value, t, r)
            };
          case "createPlanToolCall":
            return {
              case: "createPlanToolCall",
              value: t_(e.value, t, r)
            };
          case "webSearchToolCall":
            return {
              case: "webSearchToolCall",
              value: AN(e.value, t, r)
            };
          case "taskToolCall":
            return {
              case: "taskToolCall",
              value: FF(e.value, t, r)
            };
          case "listMcpResourcesToolCall":
            return {
              case: "listMcpResourcesToolCall",
              value: pI(e.value, t, r)
            };
          case "readMcpResourceToolCall":
            return {
              case: "readMcpResourceToolCall",
              value: hI(e.value, t, r)
            };
          case "applyAgentDiffToolCall":
            return {
              case: "applyAgentDiffToolCall",
              value: Em(e.value, t, r)
            };
          case "askQuestionToolCall":
            return {
              case: "askQuestionToolCall",
              value: Um(e.value, t, r)
            };
          case "fetchToolCall":
            return {
              case: "fetchToolCall",
              value: Kb(e.value, t, r)
            };
          case "switchModeToolCall":
            return {
              case: "switchModeToolCall",
              value: kq(e.value, t, r)
            };
          case "generateImageToolCall":
            return {
              case: "generateImageToolCall",
              value: iS(e.value, t, r)
            };
          case "recordScreenToolCall":
            return {
              case: "recordScreenToolCall",
              value: _A(e.value, t, r)
            };
          case "computerUseToolCall":
            return {
              case: "computerUseToolCall",
              value: cg(e.value, t, r)
            };
          case "writeShellStdinToolCall":
            return {
              case: "writeShellStdinToolCall",
              value: eF(e.value, t, r)
            };
          case "reflectToolCall":
            return {
              case: "reflectToolCall",
              value: JA(e.value, t, r)
            };
          case "setupVmEnvironmentToolCall":
            return {
              case: "setupVmEnvironmentToolCall",
              value: OB(e.value, t, r)
            };
          case "truncatedToolCall":
            return {
              case: "truncatedToolCall",
              value: pU(e.value, t, r)
            };
          case "startGrindExecutionToolCall":
            return {
              case: "startGrindExecutionToolCall",
              value: YD(e.value, t, r)
            };
          case "startGrindPlanningToolCall":
            return {
              case: "startGrindPlanningToolCall",
              value: lq(e.value, t, r)
            };
          case "webFetchToolCall":
            return {
              case: "webFetchToolCall",
              value: iN(e.value, t, r)
            };
          case "reportBugfixResultsToolCall":
            return {
              case: "reportBugfixResultsToolCall",
              value: kR(e.value, t, r)
            };
          case "aiAttributionToolCall":
            return {
              case: "aiAttributionToolCall",
              value: Sm(e.value, t, r)
            };
          case "prManagementToolCall":
            return {
              case: "prManagementToolCall",
              value: KC(e.value, t, r)
            };
          case "mcpAuthToolCall":
            return {
              case: "mcpAuthToolCall",
              value: lE(e.value, t, r)
            };
          case "awaitToolCall":
            return {
              case: "awaitToolCall",
              value: vh(e.value, t, r)
            };
          case "blameByFilePathToolCall":
            return {
              case: "blameByFilePathToolCall",
              value: Mh(e.value, t, r)
            };
          case "getMcpToolsToolCall":
            return {
              case: "getMcpToolsToolCall",
              value: $S(e.value, t, r)
            };
          case "reportBugToolCall":
            return {
              case: "reportBugToolCall",
              value: cR(e.value, t, r)
            };
          case "setActiveBranchToolCall":
            return {
              case: "setActiveBranchToolCall",
              value: XF(e.value, t, r)
            };
          case "communicateUpdateToolCall":
            return {
              case: "communicateUpdateToolCall",
              value: bf(e.value, t, r)
            };
          case "sendFinalSummaryToolCall":
            return {
              case: "sendFinalSummaryToolCall",
              value: HO(e.value, t, r)
            };
          case "replaceEnvToolCall":
            return {
              case: "replaceEnvToolCall",
              value: KA(e.value, t, r)
            };
          case "editPrLabelsToolCall":
            return {
              case: "editPrLabelsToolCall",
              value: X_(e.value, t, r)
            };
          case "recordCiInvestigationFindingsToolCall":
            return {
              case: "recordCiInvestigationFindingsToolCall",
              value: rA(e.value, t, r)
            };
          case "sendMessageToolCall":
            return {
              case: "sendMessageToolCall",
              value: dB(e.value, t, r)
            };
          case "fetchCloudAgentDataToolCall":
            return {
              case: "fetchCloudAgentDataToolCall",
              value: Ob(e.value, t, r)
            };
          case "sendToUserToolCall":
            return {
              case: "sendToUserToolCall",
              value: kB(e.value, t, r)
            };
          case "piReadToolCall":
            return {
              case: "piReadToolCall",
              value: $T(e.value, t, r)
            };
          case "piBashToolCall":
            return {
              case: "piBashToolCall",
              value: PI(e.value, t, r)
            };
          case "piEditToolCall":
            return {
              case: "piEditToolCall",
              value: $I(e.value, t, r)
            };
          case "piWriteToolCall":
            return {
              case: "piWriteToolCall",
              value: tC(e.value, t, r)
            };
          case "piGrepToolCall":
            return {
              case: "piGrepToolCall",
              value: gT(e.value, t, r)
            };
          case "piFindToolCall":
            return {
              case: "piFindToolCall",
              value: nT(e.value, t, r)
            };
          case "piLsToolCall":
            return {
              case: "piLsToolCall",
              value: PT(e.value, t, r)
            };
          case "connectScmToolCall":
            return {
              case: "connectScmToolCall",
              value: Og(e.value, t, r)
            };
          case "searchConversationsToolCall":
            return {
              case: "searchConversationsToolCall",
              value: zM(e.value, t, r)
            };
          case "createGoalToolCall":
            return {
              case: "createGoalToolCall",
              value: Ik(e.value, t, r)
            };
          case "updateGoalToolCall":
            return {
              case: "updateGoalToolCall",
              value: Bk(e.value, t, r)
            };
          case "getAgentStatusToolCall":
            return {
              case: "getAgentStatusToolCall",
              value: oy(e.value, t, r)
            };
          case "sendToAgentToolCall":
            return {
              case: "sendToAgentToolCall",
              value: vy(e.value, t, r)
            };
          case "readAgentTranscriptToolCall":
            return {
              case: "readAgentTranscriptToolCall",
              value: Ry(e.value, t, r)
            };
          case "createAgentToolCall":
            return {
              case: "createAgentToolCall",
              value: jy(e.value, t, r)
            };
          case "stopAgentToolCall":
            return {
              case: "stopAgentToolCall",
              value: tw(e.value, t, r)
            };
          case "writeCanvasToolCall":
            return {
              case: "writeCanvasToolCall",
              value: Vh(e.value, t, r)
            };
          case "readCanvasToolCall":
            return {
              case: "readCanvasToolCall",
              value: cf(e.value, t, r)
            };
          case "generateVideoToolCall":
            return {
              case: "generateVideoToolCall",
              value: PS(e.value, t, r)
            };
          case "xSearchToolCall":
            return {
              case: "xSearchToolCall",
              value: fF(e.value, t, r)
            };
          case "getOriginPrCodeTourToolCall":
            return {
              case: "getOriginPrCodeTourToolCall",
              value: tk(e.value, t, r)
            };
          case "updateOriginPrCodeTourToolCall":
            return {
              case: "updateOriginPrCodeTourToolCall",
              value: Wq(e.value, t, r)
            };
          case "listTrackedTasksToolCall":
            return {
              case: "listTrackedTasksToolCall",
              value: Pw(e.value, t, r)
            };
          case "createTrackedTasksToolCall":
            return {
              case: "createTrackedTasksToolCall",
              value: Lw(e.value, t, r)
            };
          case "updateTrackedTasksToolCall":
            return {
              case: "updateTrackedTasksToolCall",
              value: nv(e.value, t, r)
            };
          case "deleteTrackedTasksToolCall":
            return {
              case: "deleteTrackedTasksToolCall",
              value: fv(e.value, t, r)
            };
          case "updateTrackedTaskStatusesToolCall":
            return {
              case: "updateTrackedTaskStatusesToolCall",
              value: Tv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nU(e, t) {
        return {
          _privacyMode: t
        };
      }
      function sU(e, t) {
        return {
          _privacyMode: t
        };
      }
      function oU(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function iU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.PyH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function aU(e, t) {
        return {
          _privacyMode: t,
          result: cU(e.result, t)
        };
      }
      function cU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sU(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: oU(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lU(e, t, r) {
        return new L.EKX({
          result: uU(e.result, t, r)
        });
      }
      function uU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new L.y35({}))
            };
          case "error":
            return {
              case: "error",
              value: iU(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dU(e, t) {
        return {
          _privacyMode: t,
          originalStepBlobId: e.originalStepBlobId,
          args: void 0 !== e.args ? nU(e.args, t) : void 0,
          result: void 0 !== e.result ? aU(e.result, t) : void 0,
          originalStepSizeBytes: e.originalStepSizeBytes,
          preview: void 0 !== e.preview ? ZF(e.preview, t) : void 0
        };
      }
      function pU(e, t, r) {
        return new L.xF4({
          originalStepBlobId: e.originalStepBlobId,
          args: void 0 !== e.args ? (e.args, new L.aFC({})) : void 0,
          result: void 0 !== e.result ? lU(e.result, t, r) : void 0,
          originalStepSizeBytes: e.originalStepSizeBytes,
          preview: void 0 !== e.preview ? tU(e.preview, t, r) : void 0
        });
      }
      function mU(e, t) {
        return {
          _privacyMode: t,
          delta: hU(e.delta, t)
        };
      }
      function hU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCallDelta":
            return {
              case: "shellToolCallDelta",
              value: OD(e.value, t)
            };
          case "taskToolCallDelta":
            return {
              case: "taskToolCallDelta",
              value: UF(e.value, t)
            };
          case "editToolCallDelta":
            return {
              case: "editToolCallDelta",
              value: _b(e.value, t)
            };
          case "replaceEnvToolCallDelta":
            return {
              case: "replaceEnvToolCallDelta",
              value: VA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fU(e, t, r) {
        return new L.V1v({
          delta: gU(e.delta, t, r)
        });
      }
      function gU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCallDelta":
            return {
              case: "shellToolCallDelta",
              value: DD(e.value, t, r)
            };
          case "taskToolCallDelta":
            return {
              case: "taskToolCallDelta",
              value: LF(e.value, t, r)
            };
          case "editToolCallDelta":
            return {
              case: "editToolCallDelta",
              value: bb(e.value, t, r)
            };
          case "replaceEnvToolCallDelta":
            return {
              case: "replaceEnvToolCallDelta",
              value: (n = e.value, new OA.km({
                associatedPodKey: n.associatedPodKey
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
      function yU(e, t) {
        return {
          _privacyMode: t,
          message: wU(e.message, t)
        };
      }
      function wU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "assistantMessage":
            return {
              case: "assistantMessage",
              value: d$(e.value, t)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: ZF(e.value, t)
            };
          case "thinkingMessage":
            return {
              case: "thinkingMessage",
              value: m$(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vU(e, t, r) {
        return new L.kJk({
          message: _U(e.message, t, r)
        });
      }
      function _U(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "assistantMessage":
            return {
              case: "assistantMessage",
              value: p$(e.value, t, r)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: tU(e.value, t, r)
            };
          case "thinkingMessage":
            return {
              case: "thinkingMessage",
              value: h$(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bU(e, t) {
        return {
          _privacyMode: t,
          triggeringAuthId: e.triggeringAuthId,
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? kU(e.triggeringUserInfo, t) : void 0,
          requestContextParts: void 0 !== e.requestContextParts ? EM(e.requestContextParts, t) : void 0,
          action: SU(e.action, t)
        };
      }
      function SU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "userMessageAction":
            return {
              case: "userMessageAction",
              value: cL(e.value, t)
            };
          case "resumeAction":
            return {
              case: "resumeAction",
              value: LL(e.value, t)
            };
          case "cancelAction":
            return {
              case: "cancelAction",
              value: UL(e.value, t)
            };
          case "summarizeAction":
            return {
              case: "summarizeAction",
              value: jL(e.value, t)
            };
          case "shellCommandAction":
            return {
              case: "shellCommandAction",
              value: GL(e.value, t)
            };
          case "startPlanAction":
            return {
              case: "startPlanAction",
              value: zL(e.value, t)
            };
          case "executePlanAction":
            return {
              case: "executePlanAction",
              value: WL(e.value, t)
            };
          case "asyncAskQuestionCompletionAction":
            return {
              case: "asyncAskQuestionCompletionAction",
              value: $L(e.value, t)
            };
          case "cancelSubagentAction":
            return {
              case: "cancelSubagentAction",
              value: PU(e.value, t)
            };
          case "backgroundTaskCompletionAction":
            return {
              case: "backgroundTaskCompletionAction",
              value: EU(e.value, t)
            };
          case "backgroundShellAction":
            return {
              case: "backgroundShellAction",
              value: AU(e.value, t)
            };
          case "backgroundSubagentAction":
            return {
              case: "backgroundSubagentAction",
              value: RU(e.value, t)
            };
          case "subscriptionNotificationAction":
            return {
              case: "subscriptionNotificationAction",
              value: uL(e.value, t)
            };
          case "goalContinuationAction":
            return {
              case: "goalContinuationAction",
              value: dL(e.value, t)
            };
          case "injectContextAction":
            return {
              case: "injectContextAction",
              value: pL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kU(e, t) {
        return {
          _privacyMode: t,
          authId: e.authId,
          userId: e.userId
        };
      }
      function xU(e, t, r) {
        return new L.iHX({
          authId: e.authId,
          userId: e.userId
        });
      }
      function EU(e, t) {
        return {
          _privacyMode: t,
          completions: e.completions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              taskId: e.taskId,
              kind: e.kind,
              status: e.status,
              title: bt(e.title, Ye.CODE, "title", t),
              detail: void 0 !== e.detail ? bt(e.detail, Ye.CODE, "detail", t) : void 0,
              outputPath: void 0 !== e.outputPath ? bt(e.outputPath, Ye.PATH, "output_path", t) : void 0,
              threadId: e.threadId,
              reason: e.reason,
              subagentId: e.subagentId,
              toolCallId: e.toolCallId,
              notificationContext: e.notificationContext,
              completedAtMs: e.completedAtMs,
              recordOnly: e.recordOnly
            };
          }(e, t)),
          systemReminder: void 0 !== e.systemReminder ? bt(e.systemReminder, Ye.CODE, "system_reminder", t) : void 0,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0
        };
      }
      function IU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Kwc({
          completions: e.completions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new L.KFq({
              taskId: e.taskId,
              kind: e.kind,
              status: e.status,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              detail: e.detail?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              outputPath: e.outputPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              threadId: e.threadId,
              reason: e.reason,
              subagentId: e.subagentId,
              toolCallId: e.toolCallId,
              notificationContext: e.notificationContext,
              completedAtMs: e.completedAtMs,
              recordOnly: e.recordOnly
            });
          }(e, t, r)),
          systemReminder: e.systemReminder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          requestContext: void 0 !== e.requestContext ? xM(e.requestContext, t, r) : void 0
        });
      }
      function TU(e, t) {
        return {
          _privacyMode: t,
          parentToolCallId: e.parentToolCallId,
          subagentId: e.subagentId,
          environment: e.environment,
          status: e.status,
          title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
          detail: void 0 !== e.detail ? bt(e.detail, Ye.CODE, "detail", t) : void 0,
          transcriptPath: void 0 !== e.transcriptPath ? bt(e.transcriptPath, Ye.PATH, "transcript_path", t) : void 0,
          outputPath: void 0 !== e.outputPath ? bt(e.outputPath, Ye.PATH, "output_path", t) : void 0,
          completedTimestampMs: e.completedTimestampMs,
          completionReason: e.completionReason
        };
      }
      function CU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.ayE({
          parentToolCallId: e.parentToolCallId,
          subagentId: e.subagentId,
          environment: e.environment,
          status: e.status,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputPath: e.outputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          completedTimestampMs: e.completedTimestampMs,
          completionReason: e.completionReason
        });
      }
      function PU(e, t) {
        return {
          _privacyMode: t,
          subagentId: e.subagentId
        };
      }
      function AU(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function RU(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function MU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: WB(e.value, t)
            };
          case "taskResult":
            return {
              case: "taskResult",
              value: OF(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function JU(e, t, r) {
        return new L.i_E({
          toolCallId: e.toolCallId,
          resolution: OU(e.resolution, t, r)
        });
      }
      function OU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: KB(e.value, t, r)
            };
          case "taskResult":
            return {
              case: "taskResult",
              value: DF(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BU(e, t) {
        return {
          _privacyMode: t,
          resolutions: e.resolutions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              toolCallId: e.toolCallId,
              resolution: MU(e.resolution, t)
            };
          }(e, t))
        };
      }
      function DU(e, t) {
        return {
          _privacyMode: t,
          messages: e.messages.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: NU(e.message, t)
            };
          }(e, t)),
          replaceUserInfo: e.replaceUserInfo
        };
      }
      function qU(e, t, r) {
        return new L.iBA({
          messages: e.messages.map(e => function (e, t, r) {
            return new L.lkY({
              message: FU(e.message, t, r)
            });
          }(e, t, r)),
          replaceUserInfo: e.replaceUserInfo
        });
      }
      function NU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "user":
            return {
              case: "user",
              value: UU(e.value, t)
            };
          case "assistant":
            return {
              case: "assistant",
              value: KU(e.value, t)
            };
          case "tool":
            return {
              case: "tool",
              value: sL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "user":
            return {
              case: "user",
              value: LU(e.value, t, r)
            };
          case "assistant":
            return {
              case: "assistant",
              value: VU(e.value, t, r)
            };
          case "tool":
            return {
              case: "tool",
              value: oL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UU(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: $U(e.content, t)
            };
          }(e, t))
        };
      }
      function LU(e, t, r) {
        return new L.cX_({
          content: e.content.map(e => function (e, t, r) {
            return new L.mXO({
              content: jU(e.content, t, r)
            });
          }(e, t, r))
        });
      }
      function $U(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: GU(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: WU(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: zU(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: HU(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GU(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t)
        };
      }
      function zU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.cIe({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function WU(e, t) {
        return {
          _privacyMode: t,
          data: bt(e.data, Ye.CODE, "data", t),
          mimeType: e.mimeType
        };
      }
      function HU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.KKi({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mimeType: e.mimeType
        });
      }
      function KU(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: YU(e.content, t)
            };
          }(e, t))
        };
      }
      function VU(e, t, r) {
        return new L.Nsi({
          content: e.content.map(e => function (e, t, r) {
            return new L.B1y({
              content: QU(e.content, t, r)
            });
          }(e, t, r))
        });
      }
      function YU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: GU(e.value, t)
            };
          case "reasoning":
            return {
              case: "reasoning",
              value: XU(e.value, t)
            };
          case "redactedReasoning":
            return {
              case: "redactedReasoning",
              value: eL(e.value, t)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: rL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: zU(e.value, t, r)
            };
          case "reasoning":
            return {
              case: "reasoning",
              value: ZU(e.value, t, r)
            };
          case "redactedReasoning":
            return {
              case: "redactedReasoning",
              value: tL(e.value, t, r)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: nL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function XU(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          signature: void 0 !== e.signature ? bt(e.signature, Ye.CODE, "signature", t) : void 0
        };
      }
      function ZU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.FPh({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          signature: e.signature?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function eL(e, t) {
        return {
          _privacyMode: t,
          data: bt(e.data, Ye.CODE, "data", t)
        };
      }
      function tL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.JDM({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rL(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          argsJson: bt(e.argsJson, Ye.CODE, "args_json", t)
        };
      }
      function nL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.czD({
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          argsJson: e.argsJson.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }