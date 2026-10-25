function kj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCall":
            return {
              case: "shellToolCall",
              value: XU(e.value, t, r)
            };
          case "deleteToolCall":
            return {
              case: "deleteToolCall",
              value: vx(e.value, t, r)
            };
          case "globToolCall":
            return {
              case: "globToolCall",
              value: GT(e.value, t, r)
            };
          case "grepToolCall":
            return {
              case: "grepToolCall",
              value: zE(e.value, t, r)
            };
          case "readToolCall":
            return {
              case: "readToolCall",
              value: nR(e.value, t, r)
            };
          case "updateTodosToolCall":
            return {
              case: "updateTodosToolCall",
              value: uS(e.value, t, r)
            };
          case "readTodosToolCall":
            return {
              case: "readTodosToolCall",
              value: SS(e.value, t, r)
            };
          case "editToolCall":
            return {
              case: "editToolCall",
              value: Xx(e.value, t, r)
            };
          case "lsToolCall":
            return {
              case: "lsToolCall",
              value: gC(e.value, t, r)
            };
          case "readLintsToolCall":
            return {
              case: "readLintsToolCall",
              value: AM(e.value, t, r)
            };
          case "mcpToolCall":
            return {
              case: "mcpToolCall",
              value: QI(e.value, t, r)
            };
          case "semSearchToolCall":
            return {
              case: "semSearchToolCall",
              value: YF(e.value, t, r)
            };
          case "createPlanToolCall":
            return {
              case: "createPlanToolCall",
              value: DS(e.value, t, r)
            };
          case "webSearchToolCall":
            return {
              case: "webSearchToolCall",
              value: Q$(e.value, t, r)
            };
          case "taskToolCall":
            return {
              case: "taskToolCall",
              value: aj(e.value, t, r)
            };
          case "listMcpResourcesToolCall":
            return {
              case: "listMcpResourcesToolCall",
              value: jI(e.value, t, r)
            };
          case "readMcpResourceToolCall":
            return {
              case: "readMcpResourceToolCall",
              value: zI(e.value, t, r)
            };
          case "applyAgentDiffToolCall":
            return {
              case: "applyAgentDiffToolCall",
              value: ig(e.value, t, r)
            };
          case "askQuestionToolCall":
            return {
              case: "askQuestionToolCall",
              value: _g(e.value, t, r)
            };
          case "fetchToolCall":
            return {
              case: "fetchToolCall",
              value: Ck(e.value, t, r)
            };
          case "switchModeToolCall":
            return {
              case: "switchModeToolCall",
              value: WB(e.value, t, r)
            };
          case "generateImageToolCall":
            return {
              case: "generateImageToolCall",
              value: Bk(e.value, t, r)
            };
          case "recordScreenToolCall":
            return {
              case: "recordScreenToolCall",
              value: VR(e.value, t, r)
            };
          case "computerUseToolCall":
            return {
              case: "computerUseToolCall",
              value: qv(e.value, t, r)
            };
          case "writeShellStdinToolCall":
            return {
              case: "writeShellStdinToolCall",
              value: Sq(e.value, t, r)
            };
          case "reflectToolCall":
            return {
              case: "reflectToolCall",
              value: lO(e.value, t, r)
            };
          case "setupVmEnvironmentToolCall":
            return {
              case: "setupVmEnvironmentToolCall",
              value: oU(e.value, t, r)
            };
          case "truncatedToolCall":
            return {
              case: "truncatedToolCall",
              value: Dj(e.value, t, r)
            };
          case "startGrindExecutionToolCall":
            return {
              case: "startGrindExecutionToolCall",
              value: wB(e.value, t, r)
            };
          case "startGrindPlanningToolCall":
            return {
              case: "startGrindPlanningToolCall",
              value: RB(e.value, t, r)
            };
          case "webFetchToolCall":
            return {
              case: "webFetchToolCall",
              value: A$(e.value, t, r)
            };
          case "reportBugfixResultsToolCall":
            return {
              case: "reportBugfixResultsToolCall",
              value: ZO(e.value, t, r)
            };
          case "aiAttributionToolCall":
            return {
              case: "aiAttributionToolCall",
              value: og(e.value, t, r)
            };
          case "prManagementToolCall":
            return {
              case: "prManagementToolCall",
              value: kM(e.value, t, r)
            };
          case "mcpAuthToolCall":
            return {
              case: "mcpAuthToolCall",
              value: BC(e.value, t, r)
            };
          case "awaitToolCall":
            return {
              case: "awaitToolCall",
              value: ey(e.value, t, r)
            };
          case "blameByFilePathToolCall":
            return {
              case: "blameByFilePathToolCall",
              value: hy(e.value, t, r)
            };
          case "getMcpToolsToolCall":
            return {
              case: "getMcpToolsToolCall",
              value: _T(e.value, t, r)
            };
          case "reportBugToolCall":
            return {
              case: "reportBugToolCall",
              value: LO(e.value, t, r)
            };
          case "setActiveBranchToolCall":
            return {
              case: "setActiveBranchToolCall",
              value: bj(e.value, t, r)
            };
          case "communicateUpdateToolCall":
            return {
              case: "communicateUpdateToolCall",
              value: tv(e.value, t, r)
            };
          case "sendFinalSummaryToolCall":
            return {
              case: "sendFinalSummaryToolCall",
              value: yL(e.value, t, r)
            };
          case "replaceEnvToolCall":
            return {
              case: "replaceEnvToolCall",
              value: xO(e.value, t, r)
            };
          case "editPrLabelsToolCall":
            return {
              case: "editPrLabelsToolCall",
              value: Mx(e.value, t, r)
            };
          case "recordCiInvestigationFindingsToolCall":
            return {
              case: "recordCiInvestigationFindingsToolCall",
              value: RR(e.value, t, r)
            };
          case "sendMessageToolCall":
            return {
              case: "sendMessageToolCall",
              value: NL(e.value, t, r)
            };
          case "fetchCloudAgentDataToolCall":
            return {
              case: "fetchCloudAgentDataToolCall",
              value: hk(e.value, t, r)
            };
          case "sendToUserToolCall":
            return {
              case: "sendToUserToolCall",
              value: GL(e.value, t, r)
            };
          case "piReadToolCall":
            return {
              case: "piReadToolCall",
              value: vP(e.value, t, r)
            };
          case "piBashToolCall":
            return {
              case: "piBashToolCall",
              value: sA(e.value, t, r)
            };
          case "piEditToolCall":
            return {
              case: "piEditToolCall",
              value: vA(e.value, t, r)
            };
          case "piWriteToolCall":
            return {
              case: "piWriteToolCall",
              value: MP(e.value, t, r)
            };
          case "piGrepToolCall":
            return {
              case: "piGrepToolCall",
              value: WA(e.value, t, r)
            };
          case "piFindToolCall":
            return {
              case: "piFindToolCall",
              value: OA(e.value, t, r)
            };
          case "piLsToolCall":
            return {
              case: "piLsToolCall",
              value: sP(e.value, t, r)
            };
          case "connectScmToolCall":
            return {
              case: "connectScmToolCall",
              value: hw(e.value, t, r)
            };
          case "searchConversationsToolCall":
            return {
              case: "searchConversationsToolCall",
              value: yN(e.value, t, r)
            };
          case "createGoalToolCall":
            return {
              case: "createGoalToolCall",
              value: sE(e.value, t, r)
            };
          case "updateGoalToolCall":
            return {
              case: "updateGoalToolCall",
              value: mE(e.value, t, r)
            };
          case "getAgentStatusToolCall":
            return {
              case: "getAgentStatusToolCall",
              value: Uw(e.value, t, r)
            };
          case "sendToAgentToolCall":
            return {
              case: "sendToAgentToolCall",
              value: Xw(e.value, t, r)
            };
          case "readAgentTranscriptToolCall":
            return {
              case: "readAgentTranscriptToolCall",
              value: ub(e.value, t, r)
            };
          case "createAgentToolCall":
            return {
              case: "createAgentToolCall",
              value: Sb(e.value, t, r)
            };
          case "stopAgentToolCall":
            return {
              case: "stopAgentToolCall",
              value: Db(e.value, t, r)
            };
          case "writeCanvasToolCall":
            return {
              case: "writeCanvasToolCall",
              value: Py(e.value, t, r)
            };
          case "readCanvasToolCall":
            return {
              case: "readCanvasToolCall",
              value: jy(e.value, t, r)
            };
          case "generateVideoToolCall":
            return {
              case: "generateVideoToolCall",
              value: lT(e.value, t, r)
            };
          case "xSearchToolCall":
            return {
              case: "xSearchToolCall",
              value: Lq(e.value, t, r)
            };
          case "getOriginPrCodeTourToolCall":
            return {
              case: "getOriginPrCodeTourToolCall",
              value: DT(e.value, t, r)
            };
          case "updateOriginPrCodeTourToolCall":
            return {
              case: "updateOriginPrCodeTourToolCall",
              value: f$(e.value, t, r)
            };
          case "listTrackedTasksToolCall":
            return {
              case: "listTrackedTasksToolCall",
              value: l_(e.value, t, r)
            };
          case "createTrackedTasksToolCall":
            return {
              case: "createTrackedTasksToolCall",
              value: b_(e.value, t, r)
            };
          case "updateTrackedTasksToolCall":
            return {
              case: "updateTrackedTasksToolCall",
              value: F_(e.value, t, r)
            };
          case "deleteTrackedTasksToolCall":
            return {
              case: "deleteTrackedTasksToolCall",
              value: Y_(e.value, t, r)
            };
          case "updateTrackedTaskStatusesToolCall":
            return {
              case: "updateTrackedTaskStatusesToolCall",
              value: iS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Tj(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Ej(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Cj(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Ij(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.PyH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Aj(e, t) {
        return {
          _privacyMode: t,
          result: Pj(e.result, t)
        };
      }
      function Pj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ej(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Cj(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mj(e, t, r) {
        return new X.EKX({
          result: Rj(e.result, t, r)
        });
      }
      function Rj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new X.y35({}))
            };
          case "error":
            return {
              case: "error",
              value: Ij(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Oj(e, t) {
        return {
          _privacyMode: t,
          originalStepBlobId: e.originalStepBlobId,
          args: void 0 !== e.args ? Tj(e.args, t) : void 0,
          result: void 0 !== e.result ? Aj(e.result, t) : void 0,
          originalStepSizeBytes: e.originalStepSizeBytes,
          preview: void 0 !== e.preview ? _j(e.preview, t) : void 0
        };
      }
      function Dj(e, t, r) {
        return new X.xF4({
          originalStepBlobId: e.originalStepBlobId,
          args: void 0 !== e.args ? (e.args, new X.aFC({})) : void 0,
          result: void 0 !== e.result ? Mj(e.result, t, r) : void 0,
          originalStepSizeBytes: e.originalStepSizeBytes,
          preview: void 0 !== e.preview ? xj(e.preview, t, r) : void 0
        });
      }
      function Nj(e, t) {
        return {
          _privacyMode: t,
          delta: Fj(e.delta, t)
        };
      }
      function Fj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCallDelta":
            return {
              case: "shellToolCallDelta",
              value: nB(e.value, t)
            };
          case "taskToolCallDelta":
            return {
              case: "taskToolCallDelta",
              value: lj(e.value, t)
            };
          case "editToolCallDelta":
            return {
              case: "editToolCallDelta",
              value: Qx(e.value, t)
            };
          case "replaceEnvToolCallDelta":
            return {
              case: "replaceEnvToolCallDelta",
              value: kO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lj(e, t, r) {
        return new X.V1v({
          delta: Uj(e.delta, t, r)
        });
      }
      function Uj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCallDelta":
            return {
              case: "shellToolCallDelta",
              value: sB(e.value, t, r)
            };
          case "taskToolCallDelta":
            return {
              case: "taskToolCallDelta",
              value: cj(e.value, t, r)
            };
          case "editToolCallDelta":
            return {
              case: "editToolCallDelta",
              value: ek(e.value, t, r)
            };
          case "replaceEnvToolCallDelta":
            return {
              case: "replaceEnvToolCallDelta",
              value: (n = e.value, new cO.km({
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
      function Bj(e, t) {
        return {
          _privacyMode: t,
          message: $j(e.message, t)
        };
      }
      function $j(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "assistantMessage":
            return {
              case: "assistantMessage",
              value: Oz(e.value, t)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: _j(e.value, t)
            };
          case "thinkingMessage":
            return {
              case: "thinkingMessage",
              value: Nz(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qj(e, t, r) {
        return new X.kJk({
          message: jj(e.message, t, r)
        });
      }
      function jj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "assistantMessage":
            return {
              case: "assistantMessage",
              value: Dz(e.value, t, r)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: xj(e.value, t, r)
            };
          case "thinkingMessage":
            return {
              case: "thinkingMessage",
              value: Fz(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Jj(e, t) {
        return {
          _privacyMode: t,
          triggeringAuthId: e.triggeringAuthId,
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? Hj(e.triggeringUserInfo, t) : void 0,
          requestContextParts: void 0 !== e.requestContextParts ? ZD(e.requestContextParts, t) : void 0,
          action: zj(e.action, t)
        };
      }
      function zj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "userMessageAction":
            return {
              case: "userMessageAction",
              value: PJ(e.value, t)
            };
          case "resumeAction":
            return {
              case: "resumeAction",
              value: cz(e.value, t)
            };
          case "cancelAction":
            return {
              case: "cancelAction",
              value: lz(e.value, t)
            };
          case "summarizeAction":
            return {
              case: "summarizeAction",
              value: dz(e.value, t)
            };
          case "shellCommandAction":
            return {
              case: "shellCommandAction",
              value: pz(e.value, t)
            };
          case "startPlanAction":
            return {
              case: "startPlanAction",
              value: hz(e.value, t)
            };
          case "executePlanAction":
            return {
              case: "executePlanAction",
              value: mz(e.value, t)
            };
          case "asyncAskQuestionCompletionAction":
            return {
              case: "asyncAskQuestionCompletionAction",
              value: uz(e.value, t)
            };
          case "cancelSubagentAction":
            return {
              case: "cancelSubagentAction",
              value: Zj(e.value, t)
            };
          case "backgroundTaskCompletionAction":
            return {
              case: "backgroundTaskCompletionAction",
              value: Gj(e.value, t)
            };
          case "backgroundShellAction":
            return {
              case: "backgroundShellAction",
              value: Xj(e.value, t)
            };
          case "backgroundSubagentAction":
            return {
              case: "backgroundSubagentAction",
              value: Qj(e.value, t)
            };
          case "subscriptionNotificationAction":
            return {
              case: "subscriptionNotificationAction",
              value: RJ(e.value, t)
            };
          case "goalContinuationAction":
            return {
              case: "goalContinuationAction",
              value: OJ(e.value, t)
            };
          case "injectContextAction":
            return {
              case: "injectContextAction",
              value: DJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Hj(e, t) {
        return {
          _privacyMode: t,
          authId: e.authId,
          userId: e.userId
        };
      }
      function Wj(e, t, r) {
        return new X.iHX({
          authId: e.authId,
          userId: e.userId
        });
      }
      function Gj(e, t) {
        return {
          _privacyMode: t,
          completions: e.completions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              taskId: e.taskId,
              kind: e.kind,
              status: e.status,
              title: br(e.title, Vt.CODE, "title", t),
              detail: void 0 !== e.detail ? br(e.detail, Vt.CODE, "detail", t) : void 0,
              outputPath: void 0 !== e.outputPath ? br(e.outputPath, Vt.PATH, "output_path", t) : void 0,
              threadId: e.threadId,
              reason: e.reason,
              subagentId: e.subagentId,
              toolCallId: e.toolCallId,
              notificationContext: e.notificationContext,
              completedAtMs: e.completedAtMs,
              recordOnly: e.recordOnly
            };
          }(e, t)),
          systemReminder: void 0 !== e.systemReminder ? br(e.systemReminder, Vt.CODE, "system_reminder", t) : void 0,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0
        };
      }
      function Yj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Kwc({
          completions: e.completions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new X.KFq({
              taskId: e.taskId,
              kind: e.kind,
              status: e.status,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              detail: e.detail?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              outputPath: e.outputPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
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
            enforcing: o
          }),
          requestContext: void 0 !== e.requestContext ? KD(e.requestContext, t, r) : void 0
        });
      }
      function Vj(e, t) {
        return {
          _privacyMode: t,
          parentToolCallId: e.parentToolCallId,
          subagentId: e.subagentId,
          environment: e.environment,
          status: e.status,
          title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
          detail: void 0 !== e.detail ? br(e.detail, Vt.CODE, "detail", t) : void 0,
          transcriptPath: void 0 !== e.transcriptPath ? br(e.transcriptPath, Vt.PATH, "transcript_path", t) : void 0,
          outputPath: void 0 !== e.outputPath ? br(e.outputPath, Vt.PATH, "output_path", t) : void 0,
          completedTimestampMs: e.completedTimestampMs,
          completionReason: e.completionReason
        };
      }
      function Kj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.ayE({
          parentToolCallId: e.parentToolCallId,
          subagentId: e.subagentId,
          environment: e.environment,
          status: e.status,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputPath: e.outputPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          completedTimestampMs: e.completedTimestampMs,
          completionReason: e.completionReason
        });
      }
      function Zj(e, t) {
        return {
          _privacyMode: t,
          subagentId: e.subagentId
        };
      }
      function Xj(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function Qj(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function eJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: gU(e.value, t)
            };
          case "taskResult":
            return {
              case: "taskResult",
              value: rj(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tJ(e, t, r) {
        return new X.i_E({
          toolCallId: e.toolCallId,
          resolution: rJ(e.resolution, t, r)
        });
      }
      function rJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: vU(e.value, t, r)
            };
          case "taskResult":
            return {
              case: "taskResult",
              value: oj(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nJ(e, t) {
        return {
          _privacyMode: t,
          resolutions: e.resolutions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              toolCallId: e.toolCallId,
              resolution: eJ(e.resolution, t)
            };
          }(e, t))
        };
      }
      function oJ(e, t) {
        return {
          _privacyMode: t,
          messages: e.messages.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: iJ(e.message, t)
            };
          }(e, t)),
          replaceUserInfo: e.replaceUserInfo
        };
      }
      function sJ(e, t, r) {
        return new X.iBA({
          messages: e.messages.map(e => function (e, t, r) {
            return new X.lkY({
              message: aJ(e.message, t, r)
            });
          }(e, t, r)),
          replaceUserInfo: e.replaceUserInfo
        });
      }
      function iJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "user":
            return {
              case: "user",
              value: lJ(e.value, t)
            };
          case "assistant":
            return {
              case: "assistant",
              value: gJ(e.value, t)
            };
          case "tool":
            return {
              case: "tool",
              value: EJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function aJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "user":
            return {
              case: "user",
              value: cJ(e.value, t, r)
            };
          case "assistant":
            return {
              case: "assistant",
              value: yJ(e.value, t, r)
            };
          case "tool":
            return {
              case: "tool",
              value: CJ(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lJ(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: uJ(e.content, t)
            };
          }(e, t))
        };
      }
      function cJ(e, t, r) {
        return new X.cX_({
          content: e.content.map(e => function (e, t, r) {
            return new X.mXO({
              content: dJ(e.content, t, r)
            });
          }(e, t, r))
        });
      }
      function uJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: pJ(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: mJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: hJ(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: fJ(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pJ(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t)
        };
      }
      function hJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.cIe({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function mJ(e, t) {
        return {
          _privacyMode: t,
          data: br(e.data, Vt.CODE, "data", t),
          mimeType: e.mimeType
        };
      }
      function fJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.KKi({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          mimeType: e.mimeType
        });
      }
      function gJ(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: vJ(e.content, t)
            };
          }(e, t))
        };
      }
      function yJ(e, t, r) {
        return new X.Nsi({
          content: e.content.map(e => function (e, t, r) {
            return new X.B1y({
              content: wJ(e.content, t, r)
            });
          }(e, t, r))
        });
      }
      function vJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: pJ(e.value, t)
            };
          case "reasoning":
            return {
              case: "reasoning",
              value: bJ(e.value, t)
            };
          case "redactedReasoning":
            return {
              case: "redactedReasoning",
              value: SJ(e.value, t)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: kJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: hJ(e.value, t, r)
            };
          case "reasoning":
            return {
              case: "reasoning",
              value: _J(e.value, t, r)
            };
          case "redactedReasoning":
            return {
              case: "redactedReasoning",
              value: xJ(e.value, t, r)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: TJ(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bJ(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          signature: void 0 !== e.signature ? br(e.signature, Vt.CODE, "signature", t) : void 0
        };
      }
      function _J(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.FPh({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          signature: e.signature?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function SJ(e, t) {
        return {
          _privacyMode: t,
          data: br(e.data, Vt.CODE, "data", t)
        };
      }
      function xJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.JDM({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function kJ(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          argsJson: br(e.argsJson, Vt.CODE, "args_json", t)
        };
      }
      function TJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.czD({
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          argsJson: e.argsJson.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }