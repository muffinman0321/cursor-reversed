function wq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new O.Gv({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var bq = r(69495);
      function _q(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? uq(e.args, t) : void 0,
          result: void 0 !== e.result ? pq(e.result, t) : void 0
        };
      }
      function Sq(e, t, r) {
        return new bq.k({
          args: void 0 !== e.args ? dq(e.args, t, r) : void 0,
          result: void 0 !== e.result ? mq(e.result, t, r) : void 0
        });
      }
      var xq = r(63583);
      function kq(e, t) {
        return {
          _privacyMode: t,
          query: br(e.query, Vt.CODE, "query", t),
          fromDate: e.fromDate,
          toDate: e.toDate,
          allowedXHandles: e.allowedXHandles.map(e => br(e, Vt.CODE, "allowed_x_handles", t)),
          excludedXHandles: e.excludedXHandles.map(e => br(e, Vt.CODE, "excluded_x_handles", t))
        };
      }
      function Tq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new xq._d({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          fromDate: e.fromDate,
          toDate: e.toDate,
          allowedXHandles: e.allowedXHandles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          excludedXHandles: e.excludedXHandles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      function Eq(e, t) {
        return {
          _privacyMode: t,
          result: Cq(e.result, t)
        };
      }
      function Cq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Pq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Rq(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Dq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Iq(e, t, r) {
        return new xq.q3({
          result: Aq(e.result, t, r)
        });
      }
      function Aq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Mq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Oq(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Nq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Pq(e, t) {
        return {
          _privacyMode: t,
          answer: br(e.answer, Vt.CODE, "answer", t),
          citations: e.citations.map(e => function (e, t) {
            return {
              _privacyMode: t,
              url: e.url,
              title: br(e.title, Vt.CODE, "title", t)
            };
          }(e, t))
        };
      }
      function Mq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new xq.gu({
          answer: e.answer.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          citations: e.citations.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new xq.W1({
              url: e.url,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function Rq(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Oq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new xq.zI({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Dq(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function Nq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new xq.JI({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Fq(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? kq(e.args, t) : void 0,
          result: void 0 !== e.result ? Eq(e.result, t) : void 0
        };
      }
      function Lq(e, t, r) {
        return new xq.Vi({
          args: void 0 !== e.args ? Tq(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Iq(e.result, t, r) : void 0
        });
      }
      function Uq(e, t) {
        return {
          _privacyMode: t,
          description: br(e.description, Vt.CODE, "description", t),
          prompt: br(e.prompt, Vt.CODE, "prompt", t),
          subagentType: void 0 !== e.subagentType ? rD(e.subagentType, t) : void 0,
          model: e.model,
          resume: e.resume,
          agentId: e.agentId,
          attachments: e.attachments.map(e => br(e, Vt.PATH, "attachments", t)),
          mode: e.mode,
          respondingToMessageIds: e.respondingToMessageIds,
          environment: e.environment,
          machine: void 0 !== e.machine ? $q(e.machine, t) : void 0
        };
      }
      function Bq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.dWK({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          prompt: e.prompt.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          subagentType: void 0 !== e.subagentType ? oD(e.subagentType, t, r) : void 0,
          model: e.model,
          resume: e.resume,
          agentId: e.agentId,
          attachments: e.attachments.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          mode: e.mode,
          respondingToMessageIds: e.respondingToMessageIds,
          environment: e.environment,
          machine: void 0 !== e.machine ? jq(e.machine, t, r) : void 0
        });
      }
      function $q(e, t) {
        return {
          _privacyMode: t,
          machine: qq(e.machine, t)
        };
      }
      function qq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "sameMachine":
            return {
              case: "sameMachine",
              value: zq(e.value, t)
            };
          case "newCloudVm":
            return {
              case: "newCloudVm",
              value: Wq(e.value, t)
            };
          case "selfHostedWorker":
            return {
              case: "selfHostedWorker",
              value: Yq(e.value, t)
            };
          case "selfHostedPool":
            return {
              case: "selfHostedPool",
              value: Kq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jq(e, t, r) {
        return new X.$Zl({
          machine: Jq(e.machine, t, r)
        });
      }
      function Jq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "sameMachine":
            return {
              case: "sameMachine",
              value: Hq(e.value, t, r)
            };
          case "newCloudVm":
            return {
              case: "newCloudVm",
              value: Gq(e.value, t, r)
            };
          case "selfHostedWorker":
            return {
              case: "selfHostedWorker",
              value: Vq(e.value, t, r)
            };
          case "selfHostedPool":
            return {
              case: "selfHostedPool",
              value: Zq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zq(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Hq(e, t, r) {
        return new X.xQ8({});
      }
      function Wq(e, t) {
        return {
          _privacyMode: t,
          environmentBuildId: e.environmentBuildId,
          baseBranch: e.baseBranch
        };
      }
      function Gq(e, t, r) {
        return new X.UU9({
          environmentBuildId: e.environmentBuildId,
          baseBranch: e.baseBranch
        });
      }
      function Yq(e, t) {
        return {
          _privacyMode: t,
          workerId: e.workerId
        };
      }
      function Vq(e, t, r) {
        return new X.dl_({
          workerId: e.workerId
        });
      }
      function Kq(e, t) {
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
      function Zq(e, t, r) {
        return new X.DC({
          pool: e.pool,
          labels: e.labels.map(e => function (e) {
            return new X.IZk({
              key: e.key,
              value: e.value
            });
          }(e))
        });
      }
      function Xq(e, t) {
        return {
          _privacyMode: t,
          conversationSteps: e.conversationSteps.map(e => Bj(e, t)),
          agentId: e.agentId,
          isBackground: e.isBackground,
          durationMs: e.durationMs,
          resultSuffix: void 0 !== e.resultSuffix ? br(e.resultSuffix, Vt.CODE, "result_suffix", t) : void 0,
          backgroundReason: e.backgroundReason,
          transcriptPath: void 0 !== e.transcriptPath ? br(e.transcriptPath, Vt.PATH, "transcript_path", t) : void 0
        };
      }
      function Qq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Xg3({
          conversationSteps: e.conversationSteps.map(e => qj(e, t, r)),
          agentId: e.agentId,
          isBackground: e.isBackground,
          durationMs: e.durationMs,
          resultSuffix: e.resultSuffix?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          backgroundReason: e.backgroundReason,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ej(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function tj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.IkE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function rj(e, t) {
        return {
          _privacyMode: t,
          result: nj(e.result, t)
        };
      }
      function nj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Xq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ej(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oj(e, t, r) {
        return new X.$$B({
          result: sj(e.result, t, r)
        });
      }
      function sj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Qq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: tj(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ij(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Uq(e.args, t) : void 0,
          result: void 0 !== e.result ? rj(e.result, t) : void 0,
          cloudAgentBcId: e.cloudAgentBcId
        };
      }
      function aj(e, t, r) {
        return new X.U4S({
          args: void 0 !== e.args ? Bq(e.args, t, r) : void 0,
          result: void 0 !== e.result ? oj(e.result, t, r) : void 0,
          cloudAgentBcId: e.cloudAgentBcId
        });
      }
      function lj(e, t) {
        return {
          _privacyMode: t,
          interactionUpdate: void 0 !== e.interactionUpdate ? wW(e.interactionUpdate, t) : void 0
        };
      }
      function cj(e, t, r) {
        return new X.aon({
          interactionUpdate: void 0 !== e.interactionUpdate ? _W(e.interactionUpdate, t, r) : void 0
        });
      }
      function uj(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          branchName: e.branchName
        };
      }
      function dj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.eus({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          branchName: e.branchName
        });
      }
      function pj(e, t) {
        return {
          _privacyMode: t
        };
      }
      function hj(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function mj(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.ZKF({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function fj(e, t) {
        return {
          _privacyMode: t,
          result: gj(e.result, t)
        };
      }
      function gj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pj(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: hj(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yj(e, t, r) {
        return new X.kxJ({
          result: vj(e.result, t, r)
        });
      }
      function vj(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new X.wBg({}))
            };
          case "error":
            return {
              case: "error",
              value: mj(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wj(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? uj(e.args, t) : void 0,
          result: void 0 !== e.result ? fj(e.result, t) : void 0
        };
      }
      function bj(e, t, r) {
        return new X.bct({
          args: void 0 !== e.args ? dj(e.args, t, r) : void 0,
          result: void 0 !== e.result ? yj(e.result, t, r) : void 0
        });
      }
      function _j(e, t) {
        return {
          _privacyMode: t,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => WE(e, t)),
          toolCallId: e.toolCallId,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          tool: Sj(e.tool, t)
        };
      }
      function Sj(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCall":
            return {
              case: "shellToolCall",
              value: ZU(e.value, t)
            };
          case "deleteToolCall":
            return {
              case: "deleteToolCall",
              value: yx(e.value, t)
            };
          case "globToolCall":
            return {
              case: "globToolCall",
              value: WT(e.value, t)
            };
          case "grepToolCall":
            return {
              case: "grepToolCall",
              value: JE(e.value, t)
            };
          case "readToolCall":
            return {
              case: "readToolCall",
              value: rR(e.value, t)
            };
          case "updateTodosToolCall":
            return {
              case: "updateTodosToolCall",
              value: cS(e.value, t)
            };
          case "readTodosToolCall":
            return {
              case: "readTodosToolCall",
              value: _S(e.value, t)
            };
          case "editToolCall":
            return {
              case: "editToolCall",
              value: Zx(e.value, t)
            };
          case "lsToolCall":
            return {
              case: "lsToolCall",
              value: fC(e.value, t)
            };
          case "readLintsToolCall":
            return {
              case: "readLintsToolCall",
              value: IM(e.value, t)
            };
          case "mcpToolCall":
            return {
              case: "mcpToolCall",
              value: XI(e.value, t)
            };
          case "semSearchToolCall":
            return {
              case: "semSearchToolCall",
              value: GF(e.value, t)
            };
          case "createPlanToolCall":
            return {
              case: "createPlanToolCall",
              value: OS(e.value, t)
            };
          case "webSearchToolCall":
            return {
              case: "webSearchToolCall",
              value: X$(e.value, t)
            };
          case "taskToolCall":
            return {
              case: "taskToolCall",
              value: ij(e.value, t)
            };
          case "listMcpResourcesToolCall":
            return {
              case: "listMcpResourcesToolCall",
              value: qI(e.value, t)
            };
          case "readMcpResourceToolCall":
            return {
              case: "readMcpResourceToolCall",
              value: JI(e.value, t)
            };
          case "applyAgentDiffToolCall":
            return {
              case: "applyAgentDiffToolCall",
              value: sg(e.value, t)
            };
          case "askQuestionToolCall":
            return {
              case: "askQuestionToolCall",
              value: bg(e.value, t)
            };
          case "fetchToolCall":
            return {
              case: "fetchToolCall",
              value: Ek(e.value, t)
            };
          case "switchModeToolCall":
            return {
              case: "switchModeToolCall",
              value: HB(e.value, t)
            };
          case "generateImageToolCall":
            return {
              case: "generateImageToolCall",
              value: Uk(e.value, t)
            };
          case "recordScreenToolCall":
            return {
              case: "recordScreenToolCall",
              value: YR(e.value, t)
            };
          case "computerUseToolCall":
            return {
              case: "computerUseToolCall",
              value: $v(e.value, t)
            };
          case "writeShellStdinToolCall":
            return {
              case: "writeShellStdinToolCall",
              value: _q(e.value, t)
            };
          case "reflectToolCall":
            return {
              case: "reflectToolCall",
              value: aO(e.value, t)
            };
          case "setupVmEnvironmentToolCall":
            return {
              case: "setupVmEnvironmentToolCall",
              value: nU(e.value, t)
            };
          case "truncatedToolCall":
            return {
              case: "truncatedToolCall",
              value: Oj(e.value, t)
            };
          case "startGrindExecutionToolCall":
            return {
              case: "startGrindExecutionToolCall",
              value: vB(e.value, t)
            };
          case "startGrindPlanningToolCall":
            return {
              case: "startGrindPlanningToolCall",
              value: MB(e.value, t)
            };
          case "webFetchToolCall":
            return {
              case: "webFetchToolCall",
              value: I$(e.value, t)
            };
          case "reportBugfixResultsToolCall":
            return {
              case: "reportBugfixResultsToolCall",
              value: KO(e.value, t)
            };
          case "aiAttributionToolCall":
            return {
              case: "aiAttributionToolCall",
              value: ng(e.value, t)
            };
          case "prManagementToolCall":
            return {
              case: "prManagementToolCall",
              value: xM(e.value, t)
            };
          case "mcpAuthToolCall":
            return {
              case: "mcpAuthToolCall",
              value: UC(e.value, t)
            };
          case "awaitToolCall":
            return {
              case: "awaitToolCall",
              value: Qg(e.value, t)
            };
          case "blameByFilePathToolCall":
            return {
              case: "blameByFilePathToolCall",
              value: py(e.value, t)
            };
          case "getMcpToolsToolCall":
            return {
              case: "getMcpToolsToolCall",
              value: bT(e.value, t)
            };
          case "reportBugToolCall":
            return {
              case: "reportBugToolCall",
              value: FO(e.value, t)
            };
          case "setActiveBranchToolCall":
            return {
              case: "setActiveBranchToolCall",
              value: wj(e.value, t)
            };
          case "communicateUpdateToolCall":
            return {
              case: "communicateUpdateToolCall",
              value: ev(e.value, t)
            };
          case "sendFinalSummaryToolCall":
            return {
              case: "sendFinalSummaryToolCall",
              value: gL(e.value, t)
            };
          case "replaceEnvToolCall":
            return {
              case: "replaceEnvToolCall",
              value: SO(e.value, t)
            };
          case "editPrLabelsToolCall":
            return {
              case: "editPrLabelsToolCall",
              value: Px(e.value, t)
            };
          case "recordCiInvestigationFindingsToolCall":
            return {
              case: "recordCiInvestigationFindingsToolCall",
              value: MR(e.value, t)
            };
          case "sendMessageToolCall":
            return {
              case: "sendMessageToolCall",
              value: DL(e.value, t)
            };
          case "fetchCloudAgentDataToolCall":
            return {
              case: "fetchCloudAgentDataToolCall",
              value: pk(e.value, t)
            };
          case "sendToUserToolCall":
            return {
              case: "sendToUserToolCall",
              value: WL(e.value, t)
            };
          case "piReadToolCall":
            return {
              case: "piReadToolCall",
              value: yP(e.value, t)
            };
          case "piBashToolCall":
            return {
              case: "piBashToolCall",
              value: oA(e.value, t)
            };
          case "piEditToolCall":
            return {
              case: "piEditToolCall",
              value: yA(e.value, t)
            };
          case "piWriteToolCall":
            return {
              case: "piWriteToolCall",
              value: PP(e.value, t)
            };
          case "piGrepToolCall":
            return {
              case: "piGrepToolCall",
              value: HA(e.value, t)
            };
          case "piFindToolCall":
            return {
              case: "piFindToolCall",
              value: RA(e.value, t)
            };
          case "piLsToolCall":
            return {
              case: "piLsToolCall",
              value: oP(e.value, t)
            };
          case "connectScmToolCall":
            return {
              case: "connectScmToolCall",
              value: pw(e.value, t)
            };
          case "searchConversationsToolCall":
            return {
              case: "searchConversationsToolCall",
              value: gN(e.value, t)
            };
          case "createGoalToolCall":
            return {
              case: "createGoalToolCall",
              value: oE(e.value, t)
            };
          case "updateGoalToolCall":
            return {
              case: "updateGoalToolCall",
              value: hE(e.value, t)
            };
          case "getAgentStatusToolCall":
            return {
              case: "getAgentStatusToolCall",
              value: Lw(e.value, t)
            };
          case "sendToAgentToolCall":
            return {
              case: "sendToAgentToolCall",
              value: Zw(e.value, t)
            };
          case "readAgentTranscriptToolCall":
            return {
              case: "readAgentTranscriptToolCall",
              value: cb(e.value, t)
            };
          case "createAgentToolCall":
            return {
              case: "createAgentToolCall",
              value: _b(e.value, t)
            };
          case "stopAgentToolCall":
            return {
              case: "stopAgentToolCall",
              value: Ob(e.value, t)
            };
          case "writeCanvasToolCall":
            return {
              case: "writeCanvasToolCall",
              value: Ay(e.value, t)
            };
          case "readCanvasToolCall":
            return {
              case: "readCanvasToolCall",
              value: qy(e.value, t)
            };
          case "generateVideoToolCall":
            return {
              case: "generateVideoToolCall",
              value: aT(e.value, t)
            };
          case "xSearchToolCall":
            return {
              case: "xSearchToolCall",
              value: Fq(e.value, t)
            };
          case "getOriginPrCodeTourToolCall":
            return {
              case: "getOriginPrCodeTourToolCall",
              value: OT(e.value, t)
            };
          case "updateOriginPrCodeTourToolCall":
            return {
              case: "updateOriginPrCodeTourToolCall",
              value: m$(e.value, t)
            };
          case "listTrackedTasksToolCall":
            return {
              case: "listTrackedTasksToolCall",
              value: a_(e.value, t)
            };
          case "createTrackedTasksToolCall":
            return {
              case: "createTrackedTasksToolCall",
              value: w_(e.value, t)
            };
          case "updateTrackedTasksToolCall":
            return {
              case: "updateTrackedTasksToolCall",
              value: N_(e.value, t)
            };
          case "deleteTrackedTasksToolCall":
            return {
              case: "deleteTrackedTasksToolCall",
              value: G_(e.value, t)
            };
          case "updateTrackedTaskStatusesToolCall":
            return {
              case: "updateTrackedTaskStatusesToolCall",
              value: sS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xj(e, t, r) {
        return new X.Dm_({
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => GE(e, t, r)),
          toolCallId: e.toolCallId,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          tool: kj(e.tool, t, r)
        });
      }