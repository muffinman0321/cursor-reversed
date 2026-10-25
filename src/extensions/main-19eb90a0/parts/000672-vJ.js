function vJ(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? iT(e.toolCall, t) : void 0,
          argsTextDelta: (0, n.cZ)(e.argsTextDelta, n.po.CODE, "args_text_delta", t),
          modelCallId: e.modelCallId
        };
      }
      function _J(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.fxF({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? cT(e.toolCall, t, r) : void 0,
          argsTextDelta: e.argsTextDelta.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          modelCallId: e.modelCallId
        });
      }
      function bJ(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          thinkingStyle: e.thinkingStyle
        };
      }
      function SJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.cHB({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          thinkingStyle: e.thinkingStyle
        });
      }
      function kJ(e, t) {
        return {
          _privacyMode: t,
          thinkingDurationMs: e.thinkingDurationMs
        };
      }
      function IJ(e, t) {
        return {
          _privacyMode: t,
          tokens: e.tokens
        };
      }
      function xJ(e, t, r) {
        return new SC.Fyz({
          tokens: e.tokens
        });
      }
      function EJ(e, t) {
        return {
          _privacyMode: t,
          summary: (0, n.cZ)(e.summary, n.po.CODE, "summary", t)
        };
      }
      function CJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.ECk({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function TJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function PJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function AJ(e, t) {
        return {
          _privacyMode: t,
          hookMessage: void 0 !== e.hookMessage ? (0, n.cZ)(e.hookMessage, n.po.CODE, "hook_message", t) : void 0,
          failed: e.failed
        };
      }
      function JJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.ZM9({
          hookMessage: e.hookMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          failed: e.failed
        });
      }
      function RJ(e, t) {
        return {
          _privacyMode: t,
          event: BJ(e.event, t)
        };
      }
      function BJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: Fk(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: jk(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: Hk(e.value, t)
            };
          case "start":
            return {
              case: "start",
              value: Vk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function MJ(e, t, r) {
        return new SC.Nn_({
          event: qJ(e.event, t, r)
        });
      }
      function qJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: $k(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: Gk(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: Wk(e.value, t, r)
            };
          case "start":
            return {
              case: "start",
              value: Yk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OJ(e, t) {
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
      function DJ(e, t, r) {
        return new SC.lJj({
          inputTokens: e.inputTokens,
          outputTokens: e.outputTokens,
          cacheReadTokens: e.cacheReadTokens,
          cacheWriteTokens: e.cacheWriteTokens,
          reasoningTokens: e.reasoningTokens,
          endedAtMs: e.endedAtMs
        });
      }
      function NJ(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? mA(e.userMessage, t) : void 0
        };
      }
      function UJ(e, t, r) {
        return new SC.v$T({
          userMessage: void 0 !== e.userMessage ? hA(e.userMessage, t, r) : void 0
        });
      }
      function FJ(e, t) {
        return {
          _privacyMode: t,
          stepId: e.stepId
        };
      }
      function $J(e, t, r) {
        return new SC.dwJ({
          stepId: e.stepId
        });
      }
      function LJ(e, t) {
        return {
          _privacyMode: t,
          callCount: e.callCount
        };
      }
      function jJ(e, t, r) {
        return new SC.BU$({
          callCount: e.callCount
        });
      }
      function GJ(e, t) {
        return {
          _privacyMode: t,
          stepId: e.stepId,
          stepDurationMs: e.stepDurationMs
        };
      }
      function zJ(e, t, r) {
        return new SC.Lrv({
          stepId: e.stepId,
          stepDurationMs: e.stepDurationMs
        });
      }
      function HJ(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          branchName: e.branchName
        };
      }
      function WJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.PSN({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          branchName: e.branchName
        });
      }
      function KJ(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          label: e.label
        };
      }
      function VJ(e, t, r) {
        return new SC.xBB({
          id: e.id,
          label: e.label
        });
      }
      function YJ(e, t) {
        return {
          _privacyMode: t,
          requestId: e.requestId,
          canonicalModelName: e.canonicalModelName,
          categories: e.categories.map(e => KJ(e, t)),
          categoryGroups: e.categoryGroups.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              prompt: e.prompt,
              categories: e.categories.map(e => KJ(e, t))
            };
          }(e, t)),
          showFormImmediately: e.showFormImmediately,
          title: e.title,
          negativeTitle: e.negativeTitle,
          commentPlaceholder: e.commentPlaceholder
        };
      }
      function ZJ(e, t, r) {
        return new SC.apn({
          requestId: e.requestId,
          canonicalModelName: e.canonicalModelName,
          categories: e.categories.map(e => VJ(e)),
          categoryGroups: e.categoryGroups.map(e => function (e) {
            return new SC.upy({
              id: e.id,
              prompt: e.prompt,
              categories: e.categories.map(e => VJ(e))
            });
          }(e)),
          showFormImmediately: e.showFormImmediately,
          title: e.title,
          negativeTitle: e.negativeTitle,
          commentPlaceholder: e.commentPlaceholder
        });
      }
      function QJ(e, t) {
        return {
          _privacyMode: t,
          displayOrder: e.displayOrder,
          parentInvocationId: e.parentInvocationId,
          alternateInvocationId: e.alternateInvocationId,
          parentResponse: (0, n.cZ)(e.parentResponse, n.po.CODE, "parent_response", t),
          comparisonConfigId: e.comparisonConfigId,
          alternateModelId: e.alternateModelId
        };
      }
      function XJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.mue({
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
      function eR(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t)
        };
      }
      function tR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.c0E({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function nR(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason
        };
      }
      function sR(e, t) {
        return {
          _privacyMode: t,
          comparisonId: e.comparisonId,
          event: oR(e.event, t)
        };
      }
      function oR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "started":
            return {
              case: "started",
              value: QJ(e.value, t)
            };
          case "textDelta":
            return {
              case: "textDelta",
              value: eR(e.value, t)
            };
          case "completed":
            return {
              case: "completed",
              value: rR(e.value, t)
            };
          case "skipped":
            return {
              case: "skipped",
              value: nR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iR(e, t, r) {
        return new SC.Cnm({
          comparisonId: e.comparisonId,
          event: aR(e.event, t, r)
        });
      }
      function aR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "started":
            return {
              case: "started",
              value: XJ(e.value, t, r)
            };
          case "textDelta":
            return {
              case: "textDelta",
              value: tR(e.value, t, r)
            };
          case "completed":
            return {
              case: "completed",
              value: (e.value, new SC.q8c({}))
            };
          case "skipped":
            return {
              case: "skipped",
              value: (n = e.value, new SC.TNM({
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
      function cR(e, t) {
        return {
          _privacyMode: t,
          messageStartedAtMs: e.messageStartedAtMs,
          message: lR(e.message, t)
        };
      }
      function lR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "textDelta":
            return {
              case: "textDelta",
              value: lJ(e.value, t)
            };
          case "partialToolCall":
            return {
              case: "partialToolCall",
              value: vJ(e.value, t)
            };
          case "toolCallDelta":
            return {
              case: "toolCallDelta",
              value: yJ(e.value, t)
            };
          case "toolCallStarted":
            return {
              case: "toolCallStarted",
              value: mJ(e.value, t)
            };
          case "toolCallCompleted":
            return {
              case: "toolCallCompleted",
              value: fJ(e.value, t)
            };
          case "thinkingDelta":
            return {
              case: "thinkingDelta",
              value: bJ(e.value, t)
            };
          case "thinkingCompleted":
            return {
              case: "thinkingCompleted",
              value: kJ(e.value, t)
            };
          case "userMessageAppended":
            return {
              case: "userMessageAppended",
              value: NJ(e.value, t)
            };
          case "tokenDelta":
            return {
              case: "tokenDelta",
              value: IJ(e.value, t)
            };
          case "summary":
            return {
              case: "summary",
              value: EJ(e.value, t)
            };
          case "summaryStarted":
            return {
              case: "summaryStarted",
              value: TJ(e.value, t)
            };
          case "summaryCompleted":
            return {
              case: "summaryCompleted",
              value: AJ(e.value, t)
            };
          case "shellOutputDelta":
            return {
              case: "shellOutputDelta",
              value: RJ(e.value, t)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: PJ(e.value, t)
            };
          case "turnEnded":
            return {
              case: "turnEnded",
              value: OJ(e.value, t)
            };
          case "stepStarted":
            return {
              case: "stepStarted",
              value: FJ(e.value, t)
            };
          case "stepCompleted":
            return {
              case: "stepCompleted",
              value: GJ(e.value, t)
            };
          case "toolRequestsListed":
            return {
              case: "toolRequestsListed",
              value: LJ(e.value, t)
            };
          case "postRequestPrompt":
            return {
              case: "postRequestPrompt",
              value: hR(e.value, t)
            };
          case "activeBranchChange":
            return {
              case: "activeBranchChange",
              value: HJ(e.value, t)
            };
          case "feedbackRequest":
            return {
              case: "feedbackRequest",
              value: YJ(e.value, t)
            };
          case "responseComparison":
            return {
              case: "responseComparison",
              value: sR(e.value, t)
            };
          case "contextInjectionState":
            return {
              case: "contextInjectionState",
              value: pR(e.value, t)
            };
          case "routedModel":
            return {
              case: "routedModel",
              value: dJ(e.value, t)
            };
          case "grokBotNudge":
            return {
              case: "grokBotNudge",
              value: gR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uR(e, t, r) {
        return new SC.Uq({
          messageStartedAtMs: e.messageStartedAtMs,
          message: dR(e.message, t, r)
        });
      }
      function dR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "textDelta":
            return {
              case: "textDelta",
              value: uJ(e.value, t, r)
            };
          case "partialToolCall":
            return {
              case: "partialToolCall",
              value: _J(e.value, t, r)
            };
          case "toolCallDelta":
            return {
              case: "toolCallDelta",
              value: wJ(e.value, t, r)
            };
          case "toolCallStarted":
            return {
              case: "toolCallStarted",
              value: hJ(e.value, t, r)
            };
          case "toolCallCompleted":
            return {
              case: "toolCallCompleted",
              value: gJ(e.value, t, r)
            };
          case "thinkingDelta":
            return {
              case: "thinkingDelta",
              value: SJ(e.value, t, r)
            };
          case "thinkingCompleted":
            return {
              case: "thinkingCompleted",
              value: (n = e.value, new SC.tr3({
                thinkingDurationMs: n.thinkingDurationMs
              }))
            };
          case "userMessageAppended":
            return {
              case: "userMessageAppended",
              value: UJ(e.value, t, r)
            };
          case "tokenDelta":
            return {
              case: "tokenDelta",
              value: xJ(e.value)
            };
          case "summary":
            return {
              case: "summary",
              value: CJ(e.value, t, r)
            };
          case "summaryStarted":
            return {
              case: "summaryStarted",
              value: (e.value, new SC.lWT({}))
            };
          case "summaryCompleted":
            return {
              case: "summaryCompleted",
              value: JJ(e.value, t, r)
            };
          case "shellOutputDelta":
            return {
              case: "shellOutputDelta",
              value: MJ(e.value, t, r)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: (e.value, new SC.ih1({}))
            };
          case "turnEnded":
            return {
              case: "turnEnded",
              value: DJ(e.value)
            };
          case "stepStarted":
            return {
              case: "stepStarted",
              value: $J(e.value)
            };
          case "stepCompleted":
            return {
              case: "stepCompleted",
              value: zJ(e.value)
            };
          case "toolRequestsListed":
            return {
              case: "toolRequestsListed",
              value: jJ(e.value)
            };
          case "postRequestPrompt":
            return {
              case: "postRequestPrompt",
              value: fR(e.value, t, r)
            };
          case "activeBranchChange":
            return {
              case: "activeBranchChange",
              value: WJ(e.value, t, r)
            };
          case "feedbackRequest":
            return {
              case: "feedbackRequest",
              value: ZJ(e.value)
            };
          case "responseComparison":
            return {
              case: "responseComparison",
              value: iR(e.value, t, r)
            };
          case "contextInjectionState":
            return {
              case: "contextInjectionState",
              value: mR(e.value, t, r)
            };
          case "routedModel":
            return {
              case: "routedModel",
              value: pJ(e.value)
            };
          case "grokBotNudge":
            return {
              case: "grokBotNudge",
              value: yR(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function pR(e, t) {
        return {
          _privacyMode: t,
          injectionId: e.injectionId,
          state: void 0 !== e.state ? IP(e.state, t) : void 0
        };
      }
      function mR(e, t, r) {
        return new SC.b63({
          injectionId: e.injectionId,
          state: void 0 !== e.state ? EP(e.state, t, r) : void 0
        });
      }
      function hR(e, t) {
        return {
          _privacyMode: t,
          title: e.title,
          message: e.message,
          buttonLabel: e.buttonLabel,
          buttonUrl: e.buttonUrl
        };
      }
      function fR(e, t, r) {
        return new SC.HMi({
          title: e.title,
          message: e.message,
          buttonLabel: e.buttonLabel,
          buttonUrl: e.buttonUrl
        });
      }
      function gR(e, t) {
        return {
          _privacyMode: t,
          job: e.job,
          description: e.description,
          showNumber: e.showNumber
        };
      }
      function yR(e, t, r) {
        return new SC.ZVT({
          job: e.job,
          description: e.description,
          showNumber: e.showNumber
        });
      }
      function wR(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          query: vR(e.query, t)
        };
      }
      function vR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestQuery":
            return {
              case: "webSearchRequestQuery",
              value: CE(e.value, t)
            };
          case "askQuestionInteractionQuery":
            return {
              case: "askQuestionInteractionQuery",
              value: ER(e.value, t)
            };
          case "switchModeRequestQuery":
            return {
              case: "switchModeRequestQuery",
              value: wx(e.value, t)
            };
          case "createPlanRequestQuery":
            return {
              case: "createPlanRequestQuery",
              value: ki(e.value, t)
            };
          case "setupVmEnvironmentArgs":
            return {
              case: "setupVmEnvironmentArgs",
              value: ak(e.value, t)
            };
          case "webFetchRequestQuery":
            return {
              case: "webFetchRequestQuery",
              value: rE(e.value, t)
            };
          case "prManagementRequestQuery":
            return {
              case: "prManagementRequestQuery",
              value: Nf(e.value, t)
            };
          case "mcpAuthRequestQuery":
            return {
              case: "mcpAuthRequestQuery",
              value: xd(e.value, t)
            };
          case "generateImageRequestQuery":
            return {
              case: "generateImageRequestQuery",
              value: vc(e.value, t)
            };
          case "replaceEnvArgs":
            return {
              case: "replaceEnvArgs",
              value: zy(e.value, t)
            };
          case "connectScmRequestQuery":
            return {
              case: "connectScmRequestQuery",
              value: Lr(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _R(e, t, r) {
        return new SC.Pd7({
          id: e.id,
          query: bR(e.query, t, r)
        });
      }
      function bR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestQuery":
            return {
              case: "webSearchRequestQuery",
              value: TE(e.value, t, r)
            };
          case "askQuestionInteractionQuery":
            return {
              case: "askQuestionInteractionQuery",
              value: CR(e.value, t, r)
            };
          case "switchModeRequestQuery":
            return {
              case: "switchModeRequestQuery",
              value: vx(e.value, t, r)
            };
          case "createPlanRequestQuery":
            return {
              case: "createPlanRequestQuery",
              value: Ii(e.value, t, r)
            };
          case "setupVmEnvironmentArgs":
            return {
              case: "setupVmEnvironmentArgs",
              value: ck(e.value, t, r)
            };
          case "webFetchRequestQuery":
            return {
              case: "webFetchRequestQuery",
              value: nE(e.value, t, r)
            };
          case "prManagementRequestQuery":
            return {
              case: "prManagementRequestQuery",
              value: Uf(e.value, t, r)
            };
          case "mcpAuthRequestQuery":
            return {
              case: "mcpAuthRequestQuery",
              value: (n = e.value, new ud.uL({
                args: void 0 !== n.args ? pd(n.args) : void 0
              }))
            };
          case "generateImageRequestQuery":
            return {
              case: "generateImageRequestQuery",
              value: _c(e.value, t, r)
            };
          case "replaceEnvArgs":
            return {
              case: "replaceEnvArgs",
              value: Hy(e.value, t, r)
            };
          case "connectScmRequestQuery":
            return {
              case: "connectScmRequestQuery",
              value: jr(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function SR(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          result: kR(e.result, t)
        };
      }
      function kR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestResponse":
            return {
              case: "webSearchRequestResponse",
              value: PE(e.value, t)
            };
          case "askQuestionInteractionResponse":
            return {
              case: "askQuestionInteractionResponse",
              value: TR(e.value, t)
            };
          case "switchModeRequestResponse":
            return {
              case: "switchModeRequestResponse",
              value: _x(e.value, t)
            };
          case "createPlanRequestResponse":
            return {
              case: "createPlanRequestResponse",
              value: xi(e.value, t)
            };
          case "setupVmEnvironmentResult":
            return {
              case: "setupVmEnvironmentResult",
              value: lk(e.value, t)
            };
          case "webFetchRequestResponse":
            return {
              case: "webFetchRequestResponse",
              value: sE(e.value, t)
            };
          case "prManagementResult":
            return {
              case: "prManagementResult",
              value: Sf(e.value, t)
            };
          case "mcpAuthRequestResponse":
            return {
              case: "mcpAuthRequestResponse",
              value: Ed(e.value, t)
            };
          case "generateImageRequestResponse":
            return {
              case: "generateImageRequestResponse",
              value: bc(e.value, t)
            };
          case "replaceEnvResult":
            return {
              case: "replaceEnvResult",
              value: Zy(e.value, t)
            };
          case "connectScmRequestResponse":
            return {
              case: "connectScmRequestResponse",
              value: Gr(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function IR(e, t, r) {
        return new SC.Y5({
          id: e.id,
          result: xR(e.result, t, r)
        });
      }
      function xR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestResponse":
            return {
              case: "webSearchRequestResponse",
              value: JE(e.value, t, r)
            };
          case "askQuestionInteractionResponse":
            return {
              case: "askQuestionInteractionResponse",
              value: PR(e.value, t, r)
            };
          case "switchModeRequestResponse":
            return {
              case: "switchModeRequestResponse",
              value: Sx(e.value, t, r)
            };
          case "createPlanRequestResponse":
            return {
              case: "createPlanRequestResponse",
              value: Ei(e.value, t, r)
            };
          case "setupVmEnvironmentResult":
            return {
              case: "setupVmEnvironmentResult",
              value: dk(e.value, t, r)
            };
          case "webFetchRequestResponse":
            return {
              case: "webFetchRequestResponse",
              value: iE(e.value, t, r)
            };
          case "prManagementResult":
            return {
              case: "prManagementResult",
              value: If(e.value, t, r)
            };
          case "mcpAuthRequestResponse":
            return {
              case: "mcpAuthRequestResponse",
              value: Td(e.value, t, r)
            };
          case "generateImageRequestResponse":
            return {
              case: "generateImageRequestResponse",
              value: kc(e.value, t, r)
            };
          case "replaceEnvResult":
            return {
              case: "replaceEnvResult",
              value: Xy(e.value, t, r)
            };
          case "connectScmRequestResponse":
            return {
              case: "connectScmRequestResponse",
              value: Hr(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ER(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? z(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function CR(e, t, r) {
        return new SC.qZY({
          args: void 0 !== e.args ? H(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function TR(e, t) {
        return {
          _privacyMode: t,
          result: void 0 !== e.result ? V(e.result, t) : void 0
        };
      }
      function PR(e, t, r) {
        return new SC.zT({
          result: void 0 !== e.result ? Z(e.result, t, r) : void 0
        });
      }
      var AR = r(91448);
      function JR(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          toolCallId: e.toolCallId
        };
      }
      function RR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AR.yN({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function BR(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
          saveState: e.saveState,
          saveDetail: void 0 !== e.saveDetail ? (0, n.cZ)(e.saveDetail, n.po.CODE, "save_detail", t) : void 0,
          result: MR(e.result, t)
        };
      }
      function MR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: DR(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: UR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AR.GL({
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          saveState: e.saveState,
          saveDetail: e.saveDetail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          result: OR(e.result, t, r)
        });
      }
      function OR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NR(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: FR(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DR(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          diagnostics: e.diagnostics.map(e => Vf(e, t))
        };
      }
      function NR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AR.uX({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          diagnostics: e.diagnostics.map(e => Yf(e, t, r))
        });
      }
      function UR(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function FR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AR.HW({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var $R = r(88701);
      function LR(e, t) {
        return {
          _privacyMode: t,
          journalEpoch: e.journalEpoch,
          seq: e.seq,
          lastEventId: e.lastEventId
        };
      }
      function jR(e, t, r) {
        return new $R.LK({
          journalEpoch: e.journalEpoch,
          seq: e.seq,
          lastEventId: e.lastEventId
        });
      }
      function GR(e, t) {
        return {
          _privacyMode: t,
          cursor: void 0 !== e.cursor ? LR(e.cursor, t) : void 0,
          advance: e.advance,
          includeQuotaNotices: e.includeQuotaNotices
        };
      }
      function zR(e, t, r) {
        return new $R.Uz({
          cursor: void 0 !== e.cursor ? jR(e.cursor) : void 0,
          advance: e.advance,
          includeQuotaNotices: e.includeQuotaNotices
        });
      }
      function HR(e, t) {
        return {
          _privacyMode: t,
          result: WR(e.result, t)
        };
      }
      function WR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: YR(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: QR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KR(e, t, r) {
        return new $R.Ev({
          result: VR(e.result, t, r)
        });
      }