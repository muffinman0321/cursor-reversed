function QN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new LN.Gv({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var XN = r(69495);
      function ZN(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? $N(e.args, t) : void 0,
          result: void 0 !== e.result ? GN(e.result, t) : void 0
        };
      }
      function eF(e, t, r) {
        return new XN.k({
          args: void 0 !== e.args ? jN(e.args, t, r) : void 0,
          result: void 0 !== e.result ? WN(e.result, t, r) : void 0
        });
      }
      var tF = r(63583);
      function rF(e, t) {
        return {
          _privacyMode: t,
          query: bt(e.query, Ye.CODE, "query", t),
          fromDate: e.fromDate,
          toDate: e.toDate,
          allowedXHandles: e.allowedXHandles.map(e => bt(e, Ye.CODE, "allowed_x_handles", t)),
          excludedXHandles: e.excludedXHandles.map(e => bt(e, Ye.CODE, "excluded_x_handles", t))
        };
      }
      function nF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tF._d({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fromDate: e.fromDate,
          toDate: e.toDate,
          allowedXHandles: e.allowedXHandles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          excludedXHandles: e.excludedXHandles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function sF(e, t) {
        return {
          _privacyMode: t,
          result: oF(e.result, t)
        };
      }
      function oF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: cF(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: uF(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: pF(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iF(e, t, r) {
        return new tF.q3({
          result: aF(e.result, t, r)
        });
      }
      function aF(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lF(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: dF(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: mF(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cF(e, t) {
        return {
          _privacyMode: t,
          answer: bt(e.answer, Ye.CODE, "answer", t),
          citations: e.citations.map(e => function (e, t) {
            return {
              _privacyMode: t,
              url: e.url,
              title: bt(e.title, Ye.CODE, "title", t)
            };
          }(e, t))
        };
      }
      function lF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tF.gu({
          answer: e.answer.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          citations: e.citations.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new tF.W1({
              url: e.url,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function uF(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function dF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tF.zI({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function pF(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function mF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tF.JI({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function hF(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? rF(e.args, t) : void 0,
          result: void 0 !== e.result ? sF(e.result, t) : void 0
        };
      }
      function fF(e, t, r) {
        return new tF.Vi({
          args: void 0 !== e.args ? nF(e.args, t, r) : void 0,
          result: void 0 !== e.result ? iF(e.result, t, r) : void 0
        });
      }
      function gF(e, t) {
        return {
          _privacyMode: t,
          description: bt(e.description, Ye.CODE, "description", t),
          prompt: bt(e.prompt, Ye.CODE, "prompt", t),
          subagentType: void 0 !== e.subagentType ? PR(e.subagentType, t) : void 0,
          model: e.model,
          resume: e.resume,
          agentId: e.agentId,
          attachments: e.attachments.map(e => bt(e, Ye.PATH, "attachments", t)),
          mode: e.mode,
          respondingToMessageIds: e.respondingToMessageIds,
          environment: e.environment,
          machine: void 0 !== e.machine ? wF(e.machine, t) : void 0
        };
      }
      function yF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.dWK({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          subagentType: void 0 !== e.subagentType ? RR(e.subagentType, t, r) : void 0,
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
          machine: void 0 !== e.machine ? _F(e.machine, t, r) : void 0
        });
      }
      function wF(e, t) {
        return {
          _privacyMode: t,
          machine: vF(e.machine, t)
        };
      }
      function vF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "sameMachine":
            return {
              case: "sameMachine",
              value: SF(e.value, t)
            };
          case "newCloudVm":
            return {
              case: "newCloudVm",
              value: xF(e.value, t)
            };
          case "selfHostedWorker":
            return {
              case: "selfHostedWorker",
              value: IF(e.value, t)
            };
          case "selfHostedPool":
            return {
              case: "selfHostedPool",
              value: CF(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _F(e, t, r) {
        return new L.$Zl({
          machine: bF(e.machine, t, r)
        });
      }
      function bF(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "sameMachine":
            return {
              case: "sameMachine",
              value: kF(e.value, t, r)
            };
          case "newCloudVm":
            return {
              case: "newCloudVm",
              value: EF(e.value, t, r)
            };
          case "selfHostedWorker":
            return {
              case: "selfHostedWorker",
              value: TF(e.value, t, r)
            };
          case "selfHostedPool":
            return {
              case: "selfHostedPool",
              value: PF(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function SF(e, t) {
        return {
          _privacyMode: t
        };
      }
      function kF(e, t, r) {
        return new L.xQ8({});
      }
      function xF(e, t) {
        return {
          _privacyMode: t,
          environmentBuildId: e.environmentBuildId,
          baseBranch: e.baseBranch
        };
      }
      function EF(e, t, r) {
        return new L.UU9({
          environmentBuildId: e.environmentBuildId,
          baseBranch: e.baseBranch
        });
      }
      function IF(e, t) {
        return {
          _privacyMode: t,
          workerId: e.workerId
        };
      }
      function TF(e, t, r) {
        return new L.dl_({
          workerId: e.workerId
        });
      }
      function CF(e, t) {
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
      function PF(e, t, r) {
        return new L.DC({
          pool: e.pool,
          labels: e.labels.map(e => function (e) {
            return new L.IZk({
              key: e.key,
              value: e.value
            });
          }(e))
        });
      }
      function AF(e, t) {
        return {
          _privacyMode: t,
          conversationSteps: e.conversationSteps.map(e => yU(e, t)),
          agentId: e.agentId,
          isBackground: e.isBackground,
          durationMs: e.durationMs,
          resultSuffix: void 0 !== e.resultSuffix ? bt(e.resultSuffix, Ye.CODE, "result_suffix", t) : void 0,
          backgroundReason: e.backgroundReason,
          transcriptPath: void 0 !== e.transcriptPath ? bt(e.transcriptPath, Ye.PATH, "transcript_path", t) : void 0
        };
      }
      function RF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Xg3({
          conversationSteps: e.conversationSteps.map(e => vU(e, t, r)),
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
      function MF(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function JF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.IkE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function OF(e, t) {
        return {
          _privacyMode: t,
          result: BF(e.result, t)
        };
      }
      function BF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: AF(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: MF(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DF(e, t, r) {
        return new L.$$B({
          result: qF(e.result, t, r)
        });
      }
      function qF(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: RF(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: JF(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function NF(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gF(e.args, t) : void 0,
          result: void 0 !== e.result ? OF(e.result, t) : void 0,
          cloudAgentBcId: e.cloudAgentBcId
        };
      }
      function FF(e, t, r) {
        return new L.U4S({
          args: void 0 !== e.args ? yF(e.args, t, r) : void 0,
          result: void 0 !== e.result ? DF(e.result, t, r) : void 0,
          cloudAgentBcId: e.cloudAgentBcId
        });
      }
      function UF(e, t) {
        return {
          _privacyMode: t,
          interactionUpdate: void 0 !== e.interactionUpdate ? Qj(e.interactionUpdate, t) : void 0
        };
      }
      function LF(e, t, r) {
        return new L.aon({
          interactionUpdate: void 0 !== e.interactionUpdate ? Zj(e.interactionUpdate, t, r) : void 0
        });
      }
      function $F(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          branchName: e.branchName
        };
      }
      function jF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.eus({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          branchName: e.branchName
        });
      }
      function GF(e, t) {
        return {
          _privacyMode: t
        };
      }
      function zF(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function WF(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.ZKF({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function HF(e, t) {
        return {
          _privacyMode: t,
          result: KF(e.result, t)
        };
      }
      function KF(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: GF(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: zF(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VF(e, t, r) {
        return new L.kxJ({
          result: YF(e.result, t, r)
        });
      }
      function YF(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new L.wBg({}))
            };
          case "error":
            return {
              case: "error",
              value: WF(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QF(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? $F(e.args, t) : void 0,
          result: void 0 !== e.result ? HF(e.result, t) : void 0
        };
      }
      function XF(e, t, r) {
        return new L.bct({
          args: void 0 !== e.args ? jF(e.args, t, r) : void 0,
          result: void 0 !== e.result ? VF(e.result, t, r) : void 0
        });
      }
      function ZF(e, t) {
        return {
          _privacyMode: t,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => hx(e, t)),
          toolCallId: e.toolCallId,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          tool: eU(e.tool, t)
        };
      }
      function eU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCall":
            return {
              case: "shellToolCall",
              value: CD(e.value, t)
            };
          case "deleteToolCall":
            return {
              case: "deleteToolCall",
              value: N_(e.value, t)
            };
          case "globToolCall":
            return {
              case: "globToolCall",
              value: mk(e.value, t)
            };
          case "grepToolCall":
            return {
              case: "grepToolCall",
              value: dx(e.value, t)
            };
          case "readToolCall":
            return {
              case: "readToolCall",
              value: IP(e.value, t)
            };
          case "updateTodosToolCall":
            return {
              case: "updateTodosToolCall",
              value: Av(e.value, t)
            };
          case "readTodosToolCall":
            return {
              case: "readTodosToolCall",
              value: $v(e.value, t)
            };
          case "editToolCall":
            return {
              case: "editToolCall",
              value: wb(e.value, t)
            };
          case "lsToolCall":
            return {
              case: "lsToolCall",
              value: Nx(e.value, t)
            };
          case "readLintsToolCall":
            return {
              case: "readLintsToolCall",
              value: XC(e.value, t)
            };
          case "mcpToolCall":
            return {
              case: "mcpToolCall",
              value: SI(e.value, t)
            };
          case "semSearchToolCall":
            return {
              case: "semSearchToolCall",
              value: kO(e.value, t)
            };
          case "createPlanToolCall":
            return {
              case: "createPlanToolCall",
              value: e_(e.value, t)
            };
          case "webSearchToolCall":
            return {
              case: "webSearchToolCall",
              value: PN(e.value, t)
            };
          case "taskToolCall":
            return {
              case: "taskToolCall",
              value: NF(e.value, t)
            };
          case "listMcpResourcesToolCall":
            return {
              case: "listMcpResourcesToolCall",
              value: dI(e.value, t)
            };
          case "readMcpResourceToolCall":
            return {
              case: "readMcpResourceToolCall",
              value: mI(e.value, t)
            };
          case "applyAgentDiffToolCall":
            return {
              case: "applyAgentDiffToolCall",
              value: xm(e.value, t)
            };
          case "askQuestionToolCall":
            return {
              case: "askQuestionToolCall",
              value: Fm(e.value, t)
            };
          case "fetchToolCall":
            return {
              case: "fetchToolCall",
              value: Hb(e.value, t)
            };
          case "switchModeToolCall":
            return {
              case: "switchModeToolCall",
              value: Sq(e.value, t)
            };
          case "generateImageToolCall":
            return {
              case: "generateImageToolCall",
              value: oS(e.value, t)
            };
          case "recordScreenToolCall":
            return {
              case: "recordScreenToolCall",
              value: vA(e.value, t)
            };
          case "computerUseToolCall":
            return {
              case: "computerUseToolCall",
              value: ag(e.value, t)
            };
          case "writeShellStdinToolCall":
            return {
              case: "writeShellStdinToolCall",
              value: ZN(e.value, t)
            };
          case "reflectToolCall":
            return {
              case: "reflectToolCall",
              value: MA(e.value, t)
            };
          case "setupVmEnvironmentToolCall":
            return {
              case: "setupVmEnvironmentToolCall",
              value: JB(e.value, t)
            };
          case "truncatedToolCall":
            return {
              case: "truncatedToolCall",
              value: dU(e.value, t)
            };
          case "startGrindExecutionToolCall":
            return {
              case: "startGrindExecutionToolCall",
              value: VD(e.value, t)
            };
          case "startGrindPlanningToolCall":
            return {
              case: "startGrindPlanningToolCall",
              value: cq(e.value, t)
            };
          case "webFetchToolCall":
            return {
              case: "webFetchToolCall",
              value: oN(e.value, t)
            };
          case "reportBugfixResultsToolCall":
            return {
              case: "reportBugfixResultsToolCall",
              value: SR(e.value, t)
            };
          case "aiAttributionToolCall":
            return {
              case: "aiAttributionToolCall",
              value: bm(e.value, t)
            };
          case "prManagementToolCall":
            return {
              case: "prManagementToolCall",
              value: HC(e.value, t)
            };
          case "mcpAuthToolCall":
            return {
              case: "mcpAuthToolCall",
              value: cE(e.value, t)
            };
          case "awaitToolCall":
            return {
              case: "awaitToolCall",
              value: wh(e.value, t)
            };
          case "blameByFilePathToolCall":
            return {
              case: "blameByFilePathToolCall",
              value: Rh(e.value, t)
            };
          case "getMcpToolsToolCall":
            return {
              case: "getMcpToolsToolCall",
              value: LS(e.value, t)
            };
          case "reportBugToolCall":
            return {
              case: "reportBugToolCall",
              value: aR(e.value, t)
            };
          case "setActiveBranchToolCall":
            return {
              case: "setActiveBranchToolCall",
              value: QF(e.value, t)
            };
          case "communicateUpdateToolCall":
            return {
              case: "communicateUpdateToolCall",
              value: _f(e.value, t)
            };
          case "sendFinalSummaryToolCall":
            return {
              case: "sendFinalSummaryToolCall",
              value: WO(e.value, t)
            };
          case "replaceEnvToolCall":
            return {
              case: "replaceEnvToolCall",
              value: HA(e.value, t)
            };
          case "editPrLabelsToolCall":
            return {
              case: "editPrLabelsToolCall",
              value: Q_(e.value, t)
            };
          case "recordCiInvestigationFindingsToolCall":
            return {
              case: "recordCiInvestigationFindingsToolCall",
              value: tA(e.value, t)
            };
          case "sendMessageToolCall":
            return {
              case: "sendMessageToolCall",
              value: uB(e.value, t)
            };
          case "fetchCloudAgentDataToolCall":
            return {
              case: "fetchCloudAgentDataToolCall",
              value: Jb(e.value, t)
            };
          case "sendToUserToolCall":
            return {
              case: "sendToUserToolCall",
              value: SB(e.value, t)
            };
          case "piReadToolCall":
            return {
              case: "piReadToolCall",
              value: LT(e.value, t)
            };
          case "piBashToolCall":
            return {
              case: "piBashToolCall",
              value: CI(e.value, t)
            };
          case "piEditToolCall":
            return {
              case: "piEditToolCall",
              value: LI(e.value, t)
            };
          case "piWriteToolCall":
            return {
              case: "piWriteToolCall",
              value: eC(e.value, t)
            };
          case "piGrepToolCall":
            return {
              case: "piGrepToolCall",
              value: fT(e.value, t)
            };
          case "piFindToolCall":
            return {
              case: "piFindToolCall",
              value: rT(e.value, t)
            };
          case "piLsToolCall":
            return {
              case: "piLsToolCall",
              value: CT(e.value, t)
            };
          case "connectScmToolCall":
            return {
              case: "connectScmToolCall",
              value: Jg(e.value, t)
            };
          case "searchConversationsToolCall":
            return {
              case: "searchConversationsToolCall",
              value: GM(e.value, t)
            };
          case "createGoalToolCall":
            return {
              case: "createGoalToolCall",
              value: Ek(e.value, t)
            };
          case "updateGoalToolCall":
            return {
              case: "updateGoalToolCall",
              value: Ok(e.value, t)
            };
          case "getAgentStatusToolCall":
            return {
              case: "getAgentStatusToolCall",
              value: sy(e.value, t)
            };
          case "sendToAgentToolCall":
            return {
              case: "sendToAgentToolCall",
              value: wy(e.value, t)
            };
          case "readAgentTranscriptToolCall":
            return {
              case: "readAgentTranscriptToolCall",
              value: Ay(e.value, t)
            };
          case "createAgentToolCall":
            return {
              case: "createAgentToolCall",
              value: $y(e.value, t)
            };
          case "stopAgentToolCall":
            return {
              case: "stopAgentToolCall",
              value: ew(e.value, t)
            };
          case "writeCanvasToolCall":
            return {
              case: "writeCanvasToolCall",
              value: Kh(e.value, t)
            };
          case "readCanvasToolCall":
            return {
              case: "readCanvasToolCall",
              value: af(e.value, t)
            };
          case "generateVideoToolCall":
            return {
              case: "generateVideoToolCall",
              value: CS(e.value, t)
            };
          case "xSearchToolCall":
            return {
              case: "xSearchToolCall",
              value: hF(e.value, t)
            };
          case "getOriginPrCodeTourToolCall":
            return {
              case: "getOriginPrCodeTourToolCall",
              value: ek(e.value, t)
            };
          case "updateOriginPrCodeTourToolCall":
            return {
              case: "updateOriginPrCodeTourToolCall",
              value: zq(e.value, t)
            };
          case "listTrackedTasksToolCall":
            return {
              case: "listTrackedTasksToolCall",
              value: Cw(e.value, t)
            };
          case "createTrackedTasksToolCall":
            return {
              case: "createTrackedTasksToolCall",
              value: Uw(e.value, t)
            };
          case "updateTrackedTasksToolCall":
            return {
              case: "updateTrackedTasksToolCall",
              value: rv(e.value, t)
            };
          case "deleteTrackedTasksToolCall":
            return {
              case: "deleteTrackedTasksToolCall",
              value: hv(e.value, t)
            };
          case "updateTrackedTaskStatusesToolCall":
            return {
              case: "updateTrackedTaskStatusesToolCall",
              value: Iv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tU(e, t, r) {
        return new L.Dm_({
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => fx(e, t, r)),
          toolCallId: e.toolCallId,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          tool: rU(e.tool, t, r)
        });
      }