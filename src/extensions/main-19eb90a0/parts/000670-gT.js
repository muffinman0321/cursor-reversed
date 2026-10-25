function gT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: mT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yT(e, t, r) {
        return new SC.EKX({
          result: wT(e.result, t, r)
        });
      }
      function wT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new SC.y35({}))
            };
          case "error":
            return {
              case: "error",
              value: hT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vT(e, t) {
        return {
          _privacyMode: t,
          originalStepBlobId: e.originalStepBlobId,
          args: void 0 !== e.args ? dT(e.args, t) : void 0,
          result: void 0 !== e.result ? fT(e.result, t) : void 0,
          originalStepSizeBytes: e.originalStepSizeBytes,
          preview: void 0 !== e.preview ? iT(e.preview, t) : void 0
        };
      }
      function _T(e, t, r) {
        return new SC.xF4({
          originalStepBlobId: e.originalStepBlobId,
          args: void 0 !== e.args ? (e.args, new SC.aFC({})) : void 0,
          result: void 0 !== e.result ? yT(e.result, t, r) : void 0,
          originalStepSizeBytes: e.originalStepSizeBytes,
          preview: void 0 !== e.preview ? cT(e.preview, t, r) : void 0
        });
      }
      function bT(e, t) {
        return {
          _privacyMode: t,
          delta: ST(e.delta, t)
        };
      }
      function ST(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCallDelta":
            return {
              case: "shellToolCallDelta",
              value: CI(e.value, t)
            };
          case "taskToolCallDelta":
            return {
              case: "taskToolCallDelta",
              value: WC(e.value, t)
            };
          case "editToolCallDelta":
            return {
              case: "editToolCallDelta",
              value: Ja(e.value, t)
            };
          case "replaceEnvToolCallDelta":
            return {
              case: "replaceEnvToolCallDelta",
              value: nw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kT(e, t, r) {
        return new SC.V1v({
          delta: IT(e.delta, t, r)
        });
      }
      function IT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellToolCallDelta":
            return {
              case: "shellToolCallDelta",
              value: PI(e.value, t, r)
            };
          case "taskToolCallDelta":
            return {
              case: "taskToolCallDelta",
              value: KC(e.value, t, r)
            };
          case "editToolCallDelta":
            return {
              case: "editToolCallDelta",
              value: Ra(e.value, t, r)
            };
          case "replaceEnvToolCallDelta":
            return {
              case: "replaceEnvToolCallDelta",
              value: (n = e.value, new Ly.km({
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
      function xT(e, t) {
        return {
          _privacyMode: t,
          message: ET(e.message, t)
        };
      }
      function ET(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "assistantMessage":
            return {
              case: "assistantMessage",
              value: vA(e.value, t)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: iT(e.value, t)
            };
          case "thinkingMessage":
            return {
              case: "thinkingMessage",
              value: bA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CT(e, t, r) {
        return new SC.kJk({
          message: TT(e.message, t, r)
        });
      }
      function TT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "assistantMessage":
            return {
              case: "assistantMessage",
              value: _A(e.value, t, r)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: cT(e.value, t, r)
            };
          case "thinkingMessage":
            return {
              case: "thinkingMessage",
              value: SA(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PT(e, t) {
        return {
          _privacyMode: t,
          triggeringAuthId: e.triggeringAuthId,
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? JT(e.triggeringUserInfo, t) : void 0,
          requestContextParts: void 0 !== e.requestContextParts ? zv(e.requestContextParts, t) : void 0,
          action: AT(e.action, t)
        };
      }
      function AT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "userMessageAction":
            return {
              case: "userMessageAction",
              value: gP(e.value, t)
            };
          case "resumeAction":
            return {
              case: "resumeAction",
              value: VP(e.value, t)
            };
          case "cancelAction":
            return {
              case: "cancelAction",
              value: KP(e.value, t)
            };
          case "summarizeAction":
            return {
              case: "summarizeAction",
              value: ZP(e.value, t)
            };
          case "shellCommandAction":
            return {
              case: "shellCommandAction",
              value: QP(e.value, t)
            };
          case "startPlanAction":
            return {
              case: "startPlanAction",
              value: XP(e.value, t)
            };
          case "executePlanAction":
            return {
              case: "executePlanAction",
              value: eA(e.value, t)
            };
          case "asyncAskQuestionCompletionAction":
            return {
              case: "asyncAskQuestionCompletionAction",
              value: YP(e.value, t)
            };
          case "cancelSubagentAction":
            return {
              case: "cancelSubagentAction",
              value: DT(e.value, t)
            };
          case "backgroundTaskCompletionAction":
            return {
              case: "backgroundTaskCompletionAction",
              value: BT(e.value, t)
            };
          case "backgroundShellAction":
            return {
              case: "backgroundShellAction",
              value: NT(e.value, t)
            };
          case "backgroundSubagentAction":
            return {
              case: "backgroundSubagentAction",
              value: UT(e.value, t)
            };
          case "subscriptionNotificationAction":
            return {
              case: "subscriptionNotificationAction",
              value: wP(e.value, t)
            };
          case "goalContinuationAction":
            return {
              case: "goalContinuationAction",
              value: vP(e.value, t)
            };
          case "injectContextAction":
            return {
              case: "injectContextAction",
              value: _P(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function JT(e, t) {
        return {
          _privacyMode: t,
          authId: e.authId,
          userId: e.userId
        };
      }
      function RT(e, t, r) {
        return new SC.iHX({
          authId: e.authId,
          userId: e.userId
        });
      }
      function BT(e, t) {
        return {
          _privacyMode: t,
          completions: e.completions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              taskId: e.taskId,
              kind: e.kind,
              status: e.status,
              title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
              detail: void 0 !== e.detail ? (0, n.cZ)(e.detail, n.po.CODE, "detail", t) : void 0,
              outputPath: void 0 !== e.outputPath ? (0, n.cZ)(e.outputPath, n.po.PATH, "output_path", t) : void 0,
              threadId: e.threadId,
              reason: e.reason,
              subagentId: e.subagentId,
              toolCallId: e.toolCallId,
              notificationContext: e.notificationContext,
              completedAtMs: e.completedAtMs,
              recordOnly: e.recordOnly
            };
          }(e, t)),
          systemReminder: void 0 !== e.systemReminder ? (0, n.cZ)(e.systemReminder, n.po.CODE, "system_reminder", t) : void 0,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0
        };
      }
      function MT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Kwc({
          completions: e.completions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new SC.KFq({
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
          requestContext: void 0 !== e.requestContext ? Gv(e.requestContext, t, r) : void 0
        });
      }
      function qT(e, t) {
        return {
          _privacyMode: t,
          parentToolCallId: e.parentToolCallId,
          subagentId: e.subagentId,
          environment: e.environment,
          status: e.status,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
          detail: void 0 !== e.detail ? (0, n.cZ)(e.detail, n.po.CODE, "detail", t) : void 0,
          transcriptPath: void 0 !== e.transcriptPath ? (0, n.cZ)(e.transcriptPath, n.po.PATH, "transcript_path", t) : void 0,
          outputPath: void 0 !== e.outputPath ? (0, n.cZ)(e.outputPath, n.po.PATH, "output_path", t) : void 0,
          completedTimestampMs: e.completedTimestampMs,
          completionReason: e.completionReason
        };
      }
      function OT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.ayE({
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
      function DT(e, t) {
        return {
          _privacyMode: t,
          subagentId: e.subagentId
        };
      }
      function NT(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function UT(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function FT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: Mk(e.value, t)
            };
          case "taskResult":
            return {
              case: "taskResult",
              value: $C(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $T(e, t, r) {
        return new SC.i_E({
          toolCallId: e.toolCallId,
          resolution: LT(e.resolution, t, r)
        });
      }
      function LT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: Ok(e.value, t, r)
            };
          case "taskResult":
            return {
              case: "taskResult",
              value: jC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jT(e, t) {
        return {
          _privacyMode: t,
          resolutions: e.resolutions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              toolCallId: e.toolCallId,
              resolution: FT(e.resolution, t)
            };
          }(e, t))
        };
      }
      function GT(e, t) {
        return {
          _privacyMode: t,
          messages: e.messages.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: HT(e.message, t)
            };
          }(e, t)),
          replaceUserInfo: e.replaceUserInfo
        };
      }
      function zT(e, t, r) {
        return new SC.iBA({
          messages: e.messages.map(e => function (e, t, r) {
            return new SC.lkY({
              message: WT(e.message, t, r)
            });
          }(e, t, r)),
          replaceUserInfo: e.replaceUserInfo
        });
      }
      function HT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "user":
            return {
              case: "user",
              value: KT(e.value, t)
            };
          case "assistant":
            return {
              case: "assistant",
              value: rP(e.value, t)
            };
          case "tool":
            return {
              case: "tool",
              value: pP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function WT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "user":
            return {
              case: "user",
              value: VT(e.value, t, r)
            };
          case "assistant":
            return {
              case: "assistant",
              value: nP(e.value, t, r)
            };
          case "tool":
            return {
              case: "tool",
              value: mP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KT(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: YT(e.content, t)
            };
          }(e, t))
        };
      }
      function VT(e, t, r) {
        return new SC.cX_({
          content: e.content.map(e => function (e, t, r) {
            return new SC.mXO({
              content: ZT(e.content, t, r)
            });
          }(e, t, r))
        });
      }
      function YT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: QT(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: eP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ZT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: XT(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: tP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QT(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t)
        };
      }
      function XT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.cIe({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function eP(e, t) {
        return {
          _privacyMode: t,
          data: (0, n.cZ)(e.data, n.po.CODE, "data", t),
          mimeType: e.mimeType
        };
      }
      function tP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.KKi({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mimeType: e.mimeType
        });
      }
      function rP(e, t) {
        return {
          _privacyMode: t,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: sP(e.content, t)
            };
          }(e, t))
        };
      }
      function nP(e, t, r) {
        return new SC.Nsi({
          content: e.content.map(e => function (e, t, r) {
            return new SC.B1y({
              content: oP(e.content, t, r)
            });
          }(e, t, r))
        });
      }
      function sP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: QT(e.value, t)
            };
          case "reasoning":
            return {
              case: "reasoning",
              value: iP(e.value, t)
            };
          case "redactedReasoning":
            return {
              case: "redactedReasoning",
              value: cP(e.value, t)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: uP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: XT(e.value, t, r)
            };
          case "reasoning":
            return {
              case: "reasoning",
              value: aP(e.value, t, r)
            };
          case "redactedReasoning":
            return {
              case: "redactedReasoning",
              value: lP(e.value, t, r)
            };
          case "toolCall":
            return {
              case: "toolCall",
              value: dP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iP(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          signature: void 0 !== e.signature ? (0, n.cZ)(e.signature, n.po.CODE, "signature", t) : void 0
        };
      }
      function aP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.FPh({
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
      function cP(e, t) {
        return {
          _privacyMode: t,
          data: (0, n.cZ)(e.data, n.po.CODE, "data", t)
        };
      }
      function lP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.JDM({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function uP(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          argsJson: (0, n.cZ)(e.argsJson, n.po.CODE, "args_json", t)
        };
      }
      function dP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.czD({
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          argsJson: e.argsJson.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function pP(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: hP(e.content, t)
            };
          }(e, t)),
          isError: e.isError,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Eu(e, t))
        };
      }
      function mP(e, t, r) {
        return new SC.zg9({
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          content: e.content.map(e => function (e, t, r) {
            return new SC.iF_({
              content: fP(e.content, t, r)
            });
          }(e, t, r)),
          isError: e.isError,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Cu(e, t, r))
        });
      }
      function hP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: QT(e.value, t)
            };
          case "image":
            return {
              case: "image",
              value: eP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: XT(e.value, t, r)
            };
          case "image":
            return {
              case: "image",
              value: tP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gP(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? mA(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0,
          sendToInteractionListener: e.sendToInteractionListener,
          prependUserMessages: e.prependUserMessages.map(e => mA(e, t)),
          interruptedPendingToolCallResolutions: void 0 !== e.interruptedPendingToolCallResolutions ? jT(e.interruptedPendingToolCallResolutions, t) : void 0,
          conversationHistory: void 0 !== e.conversationHistory ? GT(e.conversationHistory, t) : void 0,
          trailingConversationHistory: void 0 !== e.trailingConversationHistory ? GT(e.trailingConversationHistory, t) : void 0
        };
      }
      function yP(e, t) {
        return {
          userMessage: void 0,
          requestContext: void 0,
          sendToInteractionListener: void 0,
          prependUserMessages: [],
          interruptedPendingToolCallResolutions: void 0,
          conversationHistory: void 0,
          trailingConversationHistory: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function wP(e, t) {
        return {
          _privacyMode: t,
          notifications: e.notifications.map(e => mA(e, t)),
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0,
          sendToInteractionListener: e.sendToInteractionListener
        };
      }
      function vP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function _P(e, t) {
        return {
          _privacyMode: t,
          injectionId: e.injectionId,
          expectedRunId: e.expectedRunId,
          payload: bP(e.payload, t)
        };
      }
      function bP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "userContext":
            return {
              case: "userContext",
              value: SP(e.value, t)
            };
          case "systemContext":
            return {
              case: "systemContext",
              value: kP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function SP(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? mA(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0
        };
      }
      function kP(e, t) {
        return {
          _privacyMode: t,
          producer: e.producer,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function IP(e, t) {
        return {
          _privacyMode: t,
          state: xP(e.state, t)
        };
      }
      function xP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "queued":
            return {
              case: "queued",
              value: TP(e.value, t)
            };
          case "delivered":
            return {
              case: "delivered",
              value: AP(e.value, t)
            };
          case "queuedForNextTurn":
            return {
              case: "queuedForNextTurn",
              value: RP(e.value, t)
            };
          case "cancelled":
            return {
              case: "cancelled",
              value: MP(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: OP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function EP(e, t, r) {
        return new SC.O$x({
          state: CP(e.state, t, r)
        });
      }
      function CP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "queued":
            return {
              case: "queued",
              value: PP(e.value, t, r)
            };
          case "delivered":
            return {
              case: "delivered",
              value: JP(e.value, t, r)
            };
          case "queuedForNextTurn":
            return {
              case: "queuedForNextTurn",
              value: BP(e.value, t, r)
            };
          case "cancelled":
            return {
              case: "cancelled",
              value: qP(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: DP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function PP(e, t, r) {
        return new SC.WAK({});
      }
      function AP(e, t) {
        return {
          _privacyMode: t,
          step: e.step,
          deliveryBatchId: e.deliveryBatchId,
          deliveredAtMs: e.deliveredAtMs
        };
      }
      function JP(e, t, r) {
        return new SC.HsH({
          step: e.step,
          deliveryBatchId: e.deliveryBatchId,
          deliveredAtMs: e.deliveredAtMs
        });
      }
      function RP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function BP(e, t, r) {
        return new SC.f1A({});
      }
      function MP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function qP(e, t, r) {
        return new SC._4P({});
      }
      function OP(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason
        };
      }
      function DP(e, t, r) {
        return new SC.ttX({
          reason: e.reason
        });
      }
      function NP(e, t) {
        return {
          _privacyMode: t,
          id: (0, n.cZ)(e.id, n.po.PATH, "id", t),
          label: e.label,
          source: e.source,
          sourcePath: void 0 !== e.sourcePath ? (0, n.cZ)(e.sourcePath, n.po.PATH, "source_path", t) : void 0,
          sourceHash: e.sourceHash,
          managedSkillId: e.managedSkillId,
          pluginId: e.pluginId,
          pluginSnapshotToken: void 0 !== e.pluginSnapshotToken ? (0, n.cZ)(e.pluginSnapshotToken, n.po.CREDENTIALS, "plugin_snapshot_token", t) : void 0
        };
      }
      function UP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.e9f({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          label: e.label,
          source: e.source,
          sourcePath: e.sourcePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          sourceHash: e.sourceHash,
          managedSkillId: e.managedSkillId,
          pluginId: e.pluginId,
          pluginSnapshotToken: e.pluginSnapshotToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function FP(e, t) {
        return {
          _privacyMode: t,
          id: (0, n.cZ)(e.id, n.po.PATH, "id", t),
          label: e.label
        };
      }
      function $P(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.hNe({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          label: e.label
        });
      }
      function LP(e, t) {
        return {
          _privacyMode: t,
          nextMode: e.nextMode,
          exitedMode: void 0 !== e.exitedMode ? FP(e.exitedMode, t) : void 0
        };
      }
      function jP(e, t, r) {
        return new SC.RP3({
          nextMode: e.nextMode,
          exitedMode: void 0 !== e.exitedMode ? $P(e.exitedMode, t, r) : void 0
        });
      }
      function GP(e, t) {
        return {
          _privacyMode: t,
          intent: zP(e.intent, t)
        };
      }
      function zP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "enter":
            return {
              case: "enter",
              value: NP(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: LP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HP(e, t, r) {
        return new SC.Pmj({
          intent: WP(e.intent, t, r)
        });
      }
      function WP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "enter":
            return {
              case: "enter",
              value: UP(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: jP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KP(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t),
          interruptedPendingToolCallResolutions: void 0 !== e.interruptedPendingToolCallResolutions ? jT(e.interruptedPendingToolCallResolutions, t) : void 0
        };
      }
      function VP(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0
        };
      }
      function YP(e, t) {
        return {
          _privacyMode: t,
          originalToolCallId: e.originalToolCallId,
          originalArgs: void 0 !== e.originalArgs ? z(e.originalArgs, t) : void 0,
          result: void 0 !== e.result ? V(e.result, t) : void 0,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0
        };
      }
      function ZP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function QP(e, t) {
        return {
          _privacyMode: t,
          shellCommand: void 0 !== e.shellCommand ? kA(e.shellCommand, t) : void 0,
          execId: e.execId
        };
      }
      function XP(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? mA(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0,
          isSpec: e.isSpec
        };
      }