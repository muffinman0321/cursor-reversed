function IC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.dWK({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          subagentType: void 0 !== e.subagentType ? Uw(e.subagentType, t, r) : void 0,
          model: e.model,
          resume: e.resume,
          agentId: e.agentId,
          attachments: e.attachments.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          mode: e.mode,
          respondingToMessageIds: e.respondingToMessageIds,
          environment: e.environment,
          machine: void 0 !== e.machine ? CC(e.machine, t, r) : void 0
        });
      }
      function xC(e, t) {
        return {
          _privacyMode: t,
          machine: EC(e.machine, t)
        };
      }
      function EC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "sameMachine":
            return {
              case: "sameMachine",
              value: PC(e.value, t)
            };
          case "newCloudVm":
            return {
              case: "newCloudVm",
              value: JC(e.value, t)
            };
          case "selfHostedWorker":
            return {
              case: "selfHostedWorker",
              value: BC(e.value, t)
            };
          case "selfHostedPool":
            return {
              case: "selfHostedPool",
              value: qC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CC(e, t, r) {
        return new SC.$Zl({
          machine: TC(e.machine, t, r)
        });
      }
      function TC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "sameMachine":
            return {
              case: "sameMachine",
              value: AC(e.value, t, r)
            };
          case "newCloudVm":
            return {
              case: "newCloudVm",
              value: RC(e.value, t, r)
            };
          case "selfHostedWorker":
            return {
              case: "selfHostedWorker",
              value: MC(e.value, t, r)
            };
          case "selfHostedPool":
            return {
              case: "selfHostedPool",
              value: OC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PC(e, t) {
        return {
          _privacyMode: t
        };
      }
      function AC(e, t, r) {
        return new SC.xQ8({});
      }
      function JC(e, t) {
        return {
          _privacyMode: t,
          environmentBuildId: e.environmentBuildId,
          baseBranch: e.baseBranch
        };
      }
      function RC(e, t, r) {
        return new SC.UU9({
          environmentBuildId: e.environmentBuildId,
          baseBranch: e.baseBranch
        });
      }
      function BC(e, t) {
        return {
          _privacyMode: t,
          workerId: e.workerId
        };
      }
      function MC(e, t, r) {
        return new SC.dl_({
          workerId: e.workerId
        });
      }
      function qC(e, t) {
        return {
          _privacyMode: t,
          pool: e.pool,
          labels: e.labels.map(e => function (e, t) {
            return {
              _privacyMode: t,
              key: e.key,
              value: e.value
            };
          }(e, t))
        };
      }
      function OC(e, t, r) {
        return new SC.DC({
          pool: e.pool,
          labels: e.labels.map(e => function (e) {
            return new SC.IZk({
              key: e.key,
              value: e.value
            });
          }(e))
        });
      }
      function DC(e, t) {
        return {
          _privacyMode: t,
          conversationSteps: e.conversationSteps.map(e => xT(e, t)),
          agentId: e.agentId,
          isBackground: e.isBackground,
          durationMs: e.durationMs,
          resultSuffix: void 0 !== e.resultSuffix ? (0, n.cZ)(e.resultSuffix, n.po.CODE, "result_suffix", t) : void 0,
          backgroundReason: e.backgroundReason,
          transcriptPath: void 0 !== e.transcriptPath ? (0, n.cZ)(e.transcriptPath, n.po.PATH, "transcript_path", t) : void 0
        };
      }
      function NC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Xg3({
          conversationSteps: e.conversationSteps.map(e => CT(e, t, r)),
          agentId: e.agentId,
          isBackground: e.isBackground,
          durationMs: e.durationMs,
          resultSuffix: e.resultSuffix?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          backgroundReason: e.backgroundReason,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function UC(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function FC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.IkE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function $C(e, t) {
        return {
          _privacyMode: t,
          result: LC(e.result, t)
        };
      }
      function LC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: DC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: UC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jC(e, t, r) {
        return new SC.$$B({
          result: GC(e.result, t, r)
        });
      }
      function GC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NC(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: FC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? kC(e.args, t) : void 0,
          result: void 0 !== e.result ? $C(e.result, t) : void 0,
          cloudAgentBcId: e.cloudAgentBcId
        };
      }
      function HC(e, t, r) {
        return new SC.U4S({
          args: void 0 !== e.args ? IC(e.args, t, r) : void 0,
          result: void 0 !== e.result ? jC(e.result, t, r) : void 0,
          cloudAgentBcId: e.cloudAgentBcId
        });
      }
      function WC(e, t) {
        return {
          _privacyMode: t,
          interactionUpdate: void 0 !== e.interactionUpdate ? cR(e.interactionUpdate, t) : void 0
        };
      }
      function KC(e, t, r) {
        return new SC.aon({
          interactionUpdate: void 0 !== e.interactionUpdate ? uR(e.interactionUpdate, t, r) : void 0
        });
      }
      function VC(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          branchName: e.branchName
        };
      }
      function YC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.eus({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          branchName: e.branchName
        });
      }
      function ZC(e, t) {
        return {
          _privacyMode: t
        };
      }
      function QC(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function XC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.ZKF({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function eT(e, t) {
        return {
          _privacyMode: t,
          result: tT(e.result, t)
        };
      }
      function tT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ZC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: QC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rT(e, t, r) {
        return new SC.kxJ({
          result: nT(e.result, t, r)
        });
      }
      function nT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new SC.wBg({}))
            };
          case "error":
            return {
              case: "error",
              value: XC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? VC(e.args, t) : void 0,
          result: void 0 !== e.result ? eT(e.result, t) : void 0
        };
      }
      function oT(e, t, r) {
        return new SC.bct({
          args: void 0 !== e.args ? YC(e.args, t, r) : void 0,
          result: void 0 !== e.result ? rT(e.result, t, r) : void 0
        });
      }
      function iT(e, t) {
        return {
          _privacyMode: t,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Eu(e, t)),
          toolCallId: e.toolCallId,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          tool: aT(e.tool, t)
        };
      }
      function aT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCall":
            return {
              case: "shellToolCall",
              value: bI(e.value, t)
            };
          case "deleteToolCall":
            return {
              case: "deleteToolCall",
              value: Vi(e.value, t)
            };
          case "globToolCall":
            return {
              case: "globToolCall",
              value: xl(e.value, t)
            };
          case "grepToolCall":
            return {
              case: "grepToolCall",
              value: ku(e.value, t)
            };
          case "readToolCall":
            return {
              case: "readToolCall",
              value: Mg(e.value, t)
            };
          case "updateTodosToolCall":
            return {
              case: "updateTodosToolCall",
              value: Fo(e.value, t)
            };
          case "readTodosToolCall":
            return {
              case: "readTodosToolCall",
              value: Qo(e.value, t)
            };
          case "editToolCall":
            return {
              case: "editToolCall",
              value: Pa(e.value, t)
            };
          case "lsToolCall":
            return {
              case: "lsToolCall",
              value: Yu(e.value, t)
            };
          case "readLintsToolCall":
            return {
              case: "readLintsToolCall",
              value: ig(e.value, t)
            };
          case "mcpToolCall":
            return {
              case: "mcpToolCall",
              value: cm(e.value, t)
            };
          case "semSearchToolCall":
            return {
              case: "semSearchToolCall",
              value: oS(e.value, t)
            };
          case "createPlanToolCall":
            return {
              case: "createPlanToolCall",
              value: di(e.value, t)
            };
          case "webSearchToolCall":
            return {
              case: "webSearchToolCall",
              value: xE(e.value, t)
            };
          case "taskToolCall":
            return {
              case: "taskToolCall",
              value: zC(e.value, t)
            };
          case "listMcpResourcesToolCall":
            return {
              case: "listMcpResourcesToolCall",
              value: Zp(e.value, t)
            };
          case "readMcpResourceToolCall":
            return {
              case: "readMcpResourceToolCall",
              value: Xp(e.value, t)
            };
          case "applyAgentDiffToolCall":
            return {
              case: "applyAgentDiffToolCall",
              value: C(e.value, t)
            };
          case "askQuestionToolCall":
            return {
              case: "askQuestionToolCall",
              value: L(e.value, t)
            };
          case "fetchToolCall":
            return {
              case: "fetchToolCall",
              value: sc(e.value, t)
            };
          case "switchModeToolCall":
            return {
              case: "switchModeToolCall",
              value: gx(e.value, t)
            };
          case "generateImageToolCall":
            return {
              case: "generateImageToolCall",
              value: yc(e.value, t)
            };
          case "recordScreenToolCall":
            return {
              case: "recordScreenToolCall",
              value: Cy(e.value, t)
            };
          case "computerUseToolCall":
            return {
              case: "computerUseToolCall",
              value: mr(e.value, t)
            };
          case "writeShellStdinToolCall":
            return {
              case: "writeShellStdinToolCall",
              value: oC(e.value, t)
            };
          case "reflectToolCall":
            return {
              case: "reflectToolCall",
              value: Fy(e.value, t)
            };
          case "setupVmEnvironmentToolCall":
            return {
              case: "setupVmEnvironmentToolCall",
              value: fk(e.value, t)
            };
          case "truncatedToolCall":
            return {
              case: "truncatedToolCall",
              value: vT(e.value, t)
            };
          case "startGrindExecutionToolCall":
            return {
              case: "startGrindExecutionToolCall",
              value: LI(e.value, t)
            };
          case "startGrindPlanningToolCall":
            return {
              case: "startGrindPlanningToolCall",
              value: tx(e.value, t)
            };
          case "webFetchToolCall":
            return {
              case: "webFetchToolCall",
              value: eE(e.value, t)
            };
          case "reportBugfixResultsToolCall":
            return {
              case: "reportBugfixResultsToolCall",
              value: Aw(e.value, t)
            };
          case "aiAttributionToolCall":
            return {
              case: "aiAttributionToolCall",
              value: I(e.value, t)
            };
          case "prManagementToolCall":
            return {
              case: "prManagementToolCall",
              value: Of(e.value, t)
            };
          case "mcpAuthToolCall":
            return {
              case: "mcpAuthToolCall",
              value: kd(e.value, t)
            };
          case "awaitToolCall":
            return {
              case: "awaitToolCall",
              value: xe(e.value, t)
            };
          case "blameByFilePathToolCall":
            return {
              case: "blameByFilePathToolCall",
              value: Ne(e.value, t)
            };
          case "getMcpToolsToolCall":
            return {
              case: "getMcpToolsToolCall",
              value: Xc(e.value, t)
            };
          case "reportBugToolCall":
            return {
              case: "reportBugToolCall",
              value: fw(e.value, t)
            };
          case "setActiveBranchToolCall":
            return {
              case: "setActiveBranchToolCall",
              value: sT(e.value, t)
            };
          case "communicateUpdateToolCall":
            return {
              case: "communicateUpdateToolCall",
              value: Et(e.value, t)
            };
          case "sendFinalSummaryToolCall":
            return {
              case: "sendFinalSummaryToolCall",
              value: TS(e.value, t)
            };
          case "replaceEnvToolCall":
            return {
              case: "replaceEnvToolCall",
              value: tw(e.value, t)
            };
          case "editPrLabelsToolCall":
            return {
              case: "editPrLabelsToolCall",
              value: ca(e.value, t)
            };
          case "recordCiInvestigationFindingsToolCall":
            return {
              case: "recordCiInvestigationFindingsToolCall",
              value: ly(e.value, t)
            };
          case "sendMessageToolCall":
            return {
              case: "sendMessageToolCall",
              value: HS(e.value, t)
            };
          case "fetchCloudAgentDataToolCall":
            return {
              case: "fetchCloudAgentDataToolCall",
              value: Ga(e.value, t)
            };
          case "sendToUserToolCall":
            return {
              case: "sendToUserToolCall",
              value: sk(e.value, t)
            };
          case "piReadToolCall":
            return {
              case: "piReadToolCall",
              value: Ph(e.value, t)
            };
          case "piBashToolCall":
            return {
              case: "piBashToolCall",
              value: hm(e.value, t)
            };
          case "piEditToolCall":
            return {
              case: "piEditToolCall",
              value: Pm(e.value, t)
            };
          case "piWriteToolCall":
            return {
              case: "piWriteToolCall",
              value: Lh(e.value, t)
            };
          case "piGrepToolCall":
            return {
              case: "piGrepToolCall",
              value: nh(e.value, t)
            };
          case "piFindToolCall":
            return {
              case: "piFindToolCall",
              value: Gm(e.value, t)
            };
          case "piLsToolCall":
            return {
              case: "piLsToolCall",
              value: gh(e.value, t)
            };
          case "connectScmToolCall":
            return {
              case: "connectScmToolCall",
              value: Fr(e.value, t)
            };
          case "searchConversationsToolCall":
            return {
              case: "searchConversationsToolCall",
              value: v_(e.value, t)
            };
          case "createGoalToolCall":
            return {
              case: "createGoalToolCall",
              value: Dl(e.value, t)
            };
          case "updateGoalToolCall":
            return {
              case: "updateGoalToolCall",
              value: Hl(e.value, t)
            };
          case "getAgentStatusToolCall":
            return {
              case: "getAgentStatusToolCall",
              value: pn(e.value, t)
            };
          case "sendToAgentToolCall":
            return {
              case: "sendToAgentToolCall",
              value: En(e.value, t)
            };
          case "readAgentTranscriptToolCall":
            return {
              case: "readAgentTranscriptToolCall",
              value: Nn(e.value, t)
            };
          case "createAgentToolCall":
            return {
              case: "createAgentToolCall",
              value: Yn(e.value, t)
            };
          case "stopAgentToolCall":
            return {
              case: "stopAgentToolCall",
              value: cs(e.value, t)
            };
          case "writeCanvasToolCall":
            return {
              case: "writeCanvasToolCall",
              value: tt(e.value, t)
            };
          case "readCanvasToolCall":
            return {
              case: "readCanvasToolCall",
              value: mt(e.value, t)
            };
          case "generateVideoToolCall":
            return {
              case: "generateVideoToolCall",
              value: Fc(e.value, t)
            };
          case "xSearchToolCall":
            return {
              case: "xSearchToolCall",
              value: _C(e.value, t)
            };
          case "getOriginPrCodeTourToolCall":
            return {
              case: "getOriginPrCodeTourToolCall",
              value: pl(e.value, t)
            };
          case "updateOriginPrCodeTourToolCall":
            return {
              case: "updateOriginPrCodeTourToolCall",
              value: Ux(e.value, t)
            };
          case "listTrackedTasksToolCall":
            return {
              case: "listTrackedTasksToolCall",
              value: Os(e.value, t)
            };
          case "createTrackedTasksToolCall":
            return {
              case: "createTrackedTasksToolCall",
              value: Ks(e.value, t)
            };
          case "updateTrackedTasksToolCall":
            return {
              case: "updateTrackedTasksToolCall",
              value: uo(e.value, t)
            };
          case "deleteTrackedTasksToolCall":
            return {
              case: "deleteTrackedTasksToolCall",
              value: ko(e.value, t)
            };
          case "updateTrackedTaskStatusesToolCall":
            return {
              case: "updateTrackedTaskStatusesToolCall",
              value: qo(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cT(e, t, r) {
        return new SC.Dm_({
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Cu(e, t, r)),
          toolCallId: e.toolCallId,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          tool: lT(e.tool, t, r)
        });
      }
      function lT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCall":
            return {
              case: "shellToolCall",
              value: SI(e.value, t, r)
            };
          case "deleteToolCall":
            return {
              case: "deleteToolCall",
              value: Yi(e.value, t, r)
            };
          case "globToolCall":
            return {
              case: "globToolCall",
              value: El(e.value, t, r)
            };
          case "grepToolCall":
            return {
              case: "grepToolCall",
              value: Iu(e.value, t, r)
            };
          case "readToolCall":
            return {
              case: "readToolCall",
              value: qg(e.value, t, r)
            };
          case "updateTodosToolCall":
            return {
              case: "updateTodosToolCall",
              value: $o(e.value, t, r)
            };
          case "readTodosToolCall":
            return {
              case: "readTodosToolCall",
              value: Xo(e.value, t, r)
            };
          case "editToolCall":
            return {
              case: "editToolCall",
              value: Aa(e.value, t, r)
            };
          case "lsToolCall":
            return {
              case: "lsToolCall",
              value: Zu(e.value, t, r)
            };
          case "readLintsToolCall":
            return {
              case: "readLintsToolCall",
              value: ag(e.value, t, r)
            };
          case "mcpToolCall":
            return {
              case: "mcpToolCall",
              value: lm(e.value, t, r)
            };
          case "semSearchToolCall":
            return {
              case: "semSearchToolCall",
              value: iS(e.value, t, r)
            };
          case "createPlanToolCall":
            return {
              case: "createPlanToolCall",
              value: pi(e.value, t, r)
            };
          case "webSearchToolCall":
            return {
              case: "webSearchToolCall",
              value: EE(e.value, t, r)
            };
          case "taskToolCall":
            return {
              case: "taskToolCall",
              value: HC(e.value, t, r)
            };
          case "listMcpResourcesToolCall":
            return {
              case: "listMcpResourcesToolCall",
              value: Qp(e.value, t, r)
            };
          case "readMcpResourceToolCall":
            return {
              case: "readMcpResourceToolCall",
              value: em(e.value, t, r)
            };
          case "applyAgentDiffToolCall":
            return {
              case: "applyAgentDiffToolCall",
              value: T(e.value, t, r)
            };
          case "askQuestionToolCall":
            return {
              case: "askQuestionToolCall",
              value: j(e.value, t, r)
            };
          case "fetchToolCall":
            return {
              case: "fetchToolCall",
              value: oc(e.value, t, r)
            };
          case "switchModeToolCall":
            return {
              case: "switchModeToolCall",
              value: yx(e.value, t, r)
            };
          case "generateImageToolCall":
            return {
              case: "generateImageToolCall",
              value: wc(e.value, t, r)
            };
          case "recordScreenToolCall":
            return {
              case: "recordScreenToolCall",
              value: Ty(e.value, t, r)
            };
          case "computerUseToolCall":
            return {
              case: "computerUseToolCall",
              value: hr(e.value, t, r)
            };
          case "writeShellStdinToolCall":
            return {
              case: "writeShellStdinToolCall",
              value: iC(e.value, t, r)
            };
          case "reflectToolCall":
            return {
              case: "reflectToolCall",
              value: $y(e.value, t, r)
            };
          case "setupVmEnvironmentToolCall":
            return {
              case: "setupVmEnvironmentToolCall",
              value: gk(e.value, t, r)
            };
          case "truncatedToolCall":
            return {
              case: "truncatedToolCall",
              value: _T(e.value, t, r)
            };
          case "startGrindExecutionToolCall":
            return {
              case: "startGrindExecutionToolCall",
              value: jI(e.value, t, r)
            };
          case "startGrindPlanningToolCall":
            return {
              case: "startGrindPlanningToolCall",
              value: rx(e.value, t, r)
            };
          case "webFetchToolCall":
            return {
              case: "webFetchToolCall",
              value: tE(e.value, t, r)
            };
          case "reportBugfixResultsToolCall":
            return {
              case: "reportBugfixResultsToolCall",
              value: Jw(e.value, t, r)
            };
          case "aiAttributionToolCall":
            return {
              case: "aiAttributionToolCall",
              value: x(e.value, t, r)
            };
          case "prManagementToolCall":
            return {
              case: "prManagementToolCall",
              value: Df(e.value, t, r)
            };
          case "mcpAuthToolCall":
            return {
              case: "mcpAuthToolCall",
              value: Id(e.value, t, r)
            };
          case "awaitToolCall":
            return {
              case: "awaitToolCall",
              value: Ee(e.value, t, r)
            };
          case "blameByFilePathToolCall":
            return {
              case: "blameByFilePathToolCall",
              value: Ue(e.value, t, r)
            };
          case "getMcpToolsToolCall":
            return {
              case: "getMcpToolsToolCall",
              value: el(e.value, t, r)
            };
          case "reportBugToolCall":
            return {
              case: "reportBugToolCall",
              value: gw(e.value, t, r)
            };
          case "setActiveBranchToolCall":
            return {
              case: "setActiveBranchToolCall",
              value: oT(e.value, t, r)
            };
          case "communicateUpdateToolCall":
            return {
              case: "communicateUpdateToolCall",
              value: Ct(e.value, t, r)
            };
          case "sendFinalSummaryToolCall":
            return {
              case: "sendFinalSummaryToolCall",
              value: PS(e.value, t, r)
            };
          case "replaceEnvToolCall":
            return {
              case: "replaceEnvToolCall",
              value: rw(e.value, t, r)
            };
          case "editPrLabelsToolCall":
            return {
              case: "editPrLabelsToolCall",
              value: la(e.value, t, r)
            };
          case "recordCiInvestigationFindingsToolCall":
            return {
              case: "recordCiInvestigationFindingsToolCall",
              value: uy(e.value, t, r)
            };
          case "sendMessageToolCall":
            return {
              case: "sendMessageToolCall",
              value: WS(e.value, t, r)
            };
          case "fetchCloudAgentDataToolCall":
            return {
              case: "fetchCloudAgentDataToolCall",
              value: za(e.value, t, r)
            };
          case "sendToUserToolCall":
            return {
              case: "sendToUserToolCall",
              value: ok(e.value, t, r)
            };
          case "piReadToolCall":
            return {
              case: "piReadToolCall",
              value: Ah(e.value, t, r)
            };
          case "piBashToolCall":
            return {
              case: "piBashToolCall",
              value: fm(e.value, t, r)
            };
          case "piEditToolCall":
            return {
              case: "piEditToolCall",
              value: Am(e.value, t, r)
            };
          case "piWriteToolCall":
            return {
              case: "piWriteToolCall",
              value: jh(e.value, t, r)
            };
          case "piGrepToolCall":
            return {
              case: "piGrepToolCall",
              value: sh(e.value, t, r)
            };
          case "piFindToolCall":
            return {
              case: "piFindToolCall",
              value: zm(e.value, t, r)
            };
          case "piLsToolCall":
            return {
              case: "piLsToolCall",
              value: yh(e.value, t, r)
            };
          case "connectScmToolCall":
            return {
              case: "connectScmToolCall",
              value: $r(e.value, t, r)
            };
          case "searchConversationsToolCall":
            return {
              case: "searchConversationsToolCall",
              value: __(e.value, t, r)
            };
          case "createGoalToolCall":
            return {
              case: "createGoalToolCall",
              value: Nl(e.value, t, r)
            };
          case "updateGoalToolCall":
            return {
              case: "updateGoalToolCall",
              value: Wl(e.value, t, r)
            };
          case "getAgentStatusToolCall":
            return {
              case: "getAgentStatusToolCall",
              value: mn(e.value, t, r)
            };
          case "sendToAgentToolCall":
            return {
              case: "sendToAgentToolCall",
              value: Cn(e.value, t, r)
            };
          case "readAgentTranscriptToolCall":
            return {
              case: "readAgentTranscriptToolCall",
              value: Un(e.value, t, r)
            };
          case "createAgentToolCall":
            return {
              case: "createAgentToolCall",
              value: Zn(e.value, t, r)
            };
          case "stopAgentToolCall":
            return {
              case: "stopAgentToolCall",
              value: ls(e.value, t, r)
            };
          case "writeCanvasToolCall":
            return {
              case: "writeCanvasToolCall",
              value: rt(e.value, t, r)
            };
          case "readCanvasToolCall":
            return {
              case: "readCanvasToolCall",
              value: ht(e.value, t, r)
            };
          case "generateVideoToolCall":
            return {
              case: "generateVideoToolCall",
              value: $c(e.value, t, r)
            };
          case "xSearchToolCall":
            return {
              case: "xSearchToolCall",
              value: bC(e.value, t, r)
            };
          case "getOriginPrCodeTourToolCall":
            return {
              case: "getOriginPrCodeTourToolCall",
              value: ml(e.value, t, r)
            };
          case "updateOriginPrCodeTourToolCall":
            return {
              case: "updateOriginPrCodeTourToolCall",
              value: Fx(e.value, t, r)
            };
          case "listTrackedTasksToolCall":
            return {
              case: "listTrackedTasksToolCall",
              value: Ds(e.value, t, r)
            };
          case "createTrackedTasksToolCall":
            return {
              case: "createTrackedTasksToolCall",
              value: Vs(e.value, t, r)
            };
          case "updateTrackedTasksToolCall":
            return {
              case: "updateTrackedTasksToolCall",
              value: po(e.value, t, r)
            };
          case "deleteTrackedTasksToolCall":
            return {
              case: "deleteTrackedTasksToolCall",
              value: Io(e.value, t, r)
            };
          case "updateTrackedTaskStatusesToolCall":
            return {
              case: "updateTrackedTaskStatusesToolCall",
              value: Oo(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uT(e, t) {
        return {
          hookAdditionalContexts: [],
          toolCallId: void 0,
          startedAtMs: void 0,
          completedAtMs: void 0,
          tool: {
            case: void 0,
            value: void 0
          },
          ...t,
          _privacyMode: e
        };
      }
      function dT(e, t) {
        return {
          _privacyMode: t
        };
      }
      function pT(e, t) {
        return {
          _privacyMode: t
        };
      }
      function mT(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function hT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.PyH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function fT(e, t) {
        return {
          _privacyMode: t,
          result: gT(e.result, t)
        };
      }