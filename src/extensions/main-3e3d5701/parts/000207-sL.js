function sL(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: iL(e.content, t)
            };
          }(e, t)),
          isError: e.isError,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => hx(e, t))
        };
      }
      function oL(e, t, r) {
        return new L.zg9({
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          content: e.content.map(e => function (e, t, r) {
            return new L.iF_({
              content: aL(e.content, t, r)
            });
          }(e, t, r)),
          isError: e.isError,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => fx(e, t, r))
        });
      }
      function iL(e, t) {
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
      function aL(e, t, r) {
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
      function cL(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? o$(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0,
          sendToInteractionListener: e.sendToInteractionListener,
          prependUserMessages: e.prependUserMessages.map(e => o$(e, t)),
          interruptedPendingToolCallResolutions: void 0 !== e.interruptedPendingToolCallResolutions ? BU(e.interruptedPendingToolCallResolutions, t) : void 0,
          conversationHistory: void 0 !== e.conversationHistory ? DU(e.conversationHistory, t) : void 0,
          trailingConversationHistory: void 0 !== e.trailingConversationHistory ? DU(e.trailingConversationHistory, t) : void 0
        };
      }
      function lL(e, t) {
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
      function uL(e, t) {
        return {
          _privacyMode: t,
          notifications: e.notifications.map(e => o$(e, t)),
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0,
          sendToInteractionListener: e.sendToInteractionListener
        };
      }
      function dL(e, t) {
        return {
          _privacyMode: t
        };
      }
      function pL(e, t) {
        return {
          _privacyMode: t,
          injectionId: e.injectionId,
          expectedRunId: e.expectedRunId,
          payload: mL(e.payload, t)
        };
      }
      function mL(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "userContext":
            return {
              case: "userContext",
              value: hL(e.value, t)
            };
          case "systemContext":
            return {
              case: "systemContext",
              value: fL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hL(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? o$(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0
        };
      }
      function fL(e, t) {
        return {
          _privacyMode: t,
          producer: e.producer,
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function gL(e, t) {
        return {
          _privacyMode: t,
          state: yL(e.state, t)
        };
      }
      function yL(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "queued":
            return {
              case: "queued",
              value: _L(e.value, t)
            };
          case "delivered":
            return {
              case: "delivered",
              value: SL(e.value, t)
            };
          case "queuedForNextTurn":
            return {
              case: "queuedForNextTurn",
              value: xL(e.value, t)
            };
          case "cancelled":
            return {
              case: "cancelled",
              value: IL(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: CL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wL(e, t, r) {
        return new L.O$x({
          state: vL(e.state, t, r)
        });
      }
      function vL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "queued":
            return {
              case: "queued",
              value: bL(e.value, t, r)
            };
          case "delivered":
            return {
              case: "delivered",
              value: kL(e.value, t, r)
            };
          case "queuedForNextTurn":
            return {
              case: "queuedForNextTurn",
              value: EL(e.value, t, r)
            };
          case "cancelled":
            return {
              case: "cancelled",
              value: TL(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: PL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _L(e, t) {
        return {
          _privacyMode: t
        };
      }
      function bL(e, t, r) {
        return new L.WAK({});
      }
      function SL(e, t) {
        return {
          _privacyMode: t,
          step: e.step,
          deliveryBatchId: e.deliveryBatchId,
          deliveredAtMs: e.deliveredAtMs
        };
      }
      function kL(e, t, r) {
        return new L.HsH({
          step: e.step,
          deliveryBatchId: e.deliveryBatchId,
          deliveredAtMs: e.deliveredAtMs
        });
      }
      function xL(e, t) {
        return {
          _privacyMode: t
        };
      }
      function EL(e, t, r) {
        return new L.f1A({});
      }
      function IL(e, t) {
        return {
          _privacyMode: t
        };
      }
      function TL(e, t, r) {
        return new L._4P({});
      }
      function CL(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason
        };
      }
      function PL(e, t, r) {
        return new L.ttX({
          reason: e.reason
        });
      }
      function AL(e, t) {
        return {
          _privacyMode: t,
          id: bt(e.id, Ye.PATH, "id", t),
          label: e.label,
          source: e.source,
          sourcePath: void 0 !== e.sourcePath ? bt(e.sourcePath, Ye.PATH, "source_path", t) : void 0,
          sourceHash: e.sourceHash,
          managedSkillId: e.managedSkillId,
          pluginId: e.pluginId,
          pluginSnapshotToken: void 0 !== e.pluginSnapshotToken ? bt(e.pluginSnapshotToken, Ye.CREDENTIALS, "plugin_snapshot_token", t) : void 0
        };
      }
      function RL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.e9f({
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
      function ML(e, t) {
        return {
          _privacyMode: t,
          id: bt(e.id, Ye.PATH, "id", t),
          label: e.label
        };
      }
      function JL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.hNe({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          label: e.label
        });
      }
      function OL(e, t) {
        return {
          _privacyMode: t,
          nextMode: e.nextMode,
          exitedMode: void 0 !== e.exitedMode ? ML(e.exitedMode, t) : void 0
        };
      }
      function BL(e, t, r) {
        return new L.RP3({
          nextMode: e.nextMode,
          exitedMode: void 0 !== e.exitedMode ? JL(e.exitedMode, t, r) : void 0
        });
      }
      function DL(e, t) {
        return {
          _privacyMode: t,
          intent: qL(e.intent, t)
        };
      }
      function qL(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "enter":
            return {
              case: "enter",
              value: AL(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: OL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function NL(e, t, r) {
        return new L.Pmj({
          intent: FL(e.intent, t, r)
        });
      }
      function FL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "enter":
            return {
              case: "enter",
              value: RL(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: BL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UL(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t),
          interruptedPendingToolCallResolutions: void 0 !== e.interruptedPendingToolCallResolutions ? BU(e.interruptedPendingToolCallResolutions, t) : void 0
        };
      }
      function LL(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0
        };
      }
      function $L(e, t) {
        return {
          _privacyMode: t,
          originalToolCallId: e.originalToolCallId,
          originalArgs: void 0 !== e.originalArgs ? Lm(e.originalArgs, t) : void 0,
          result: void 0 !== e.result ? Gm(e.result, t) : void 0,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0
        };
      }
      function jL(e, t) {
        return {
          _privacyMode: t
        };
      }
      function GL(e, t) {
        return {
          _privacyMode: t,
          shellCommand: void 0 !== e.shellCommand ? f$(e.shellCommand, t) : void 0,
          execId: e.execId
        };
      }
      function zL(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? o$(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0,
          isSpec: e.isSpec
        };
      }
      function WL(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? kM(e.requestContext, t) : void 0,
          plan: void 0 !== e.plan ? v$(e.plan, t) : void 0,
          planFileUri: void 0 !== e.planFileUri ? bt(e.planFileUri, Ye.PATH, "plan_file_uri", t) : void 0,
          planFileContent: void 0 !== e.planFileContent ? bt(e.planFileContent, Ye.CODE, "plan_file_content", t) : void 0,
          executionMode: e.executionMode,
          kickoffMessageId: e.kickoffMessageId,
          planId: e.planId,
          planFilePath: void 0 !== e.planFilePath ? bt(e.planFilePath, Ye.PATH, "plan_file_path", t) : void 0
        };
      }
      function HL(e, t) {
        return {
          _privacyMode: t,
          interactionId: e.interactionId,
          response: void 0 !== e.response ? lG(e.response, t) : void 0,
          skippedQuestionIds: e.skippedQuestionIds
        };
      }
      function KL(e, t, r) {
        return new L.nh0({
          interactionId: e.interactionId,
          response: void 0 !== e.response ? dG(e.response, t, r) : void 0,
          skippedQuestionIds: e.skippedQuestionIds
        });
      }
      function VL(e, t) {
        return {
          _privacyMode: t,
          displayLabel: void 0 !== e.displayLabel ? bt(e.displayLabel, Ye.CODE, "display_label", t) : void 0,
          resourceUrl: void 0 !== e.resourceUrl ? bt(e.resourceUrl, Ye.CODE, "resource_url", t) : void 0,
          subscriptionId: e.subscriptionId
        };
      }
      function YL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.gan({
          displayLabel: e.displayLabel?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          resourceUrl: e.resourceUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          subscriptionId: e.subscriptionId
        });
      }
      function QL(e, t) {
        return {
          _privacyMode: t,
          planId: e.planId,
          planTitle: e.planTitle
        };
      }
      function XL(e, t, r) {
        return new L.TGR({
          planId: e.planId,
          planTitle: e.planTitle
        });
      }
      function ZL(e, t) {
        return {
          _privacyMode: t,
          name: void 0 !== e.name ? bt(e.name, Ye.CODE, "name", t) : void 0,
          subagent: void 0 !== e.subagent ? t$(e.subagent, t) : void 0,
          sideChat: void 0 !== e.sideChat ? n$(e.sideChat, t) : void 0,
          initDescription: void 0 !== e.initDescription ? bt(e.initDescription, Ye.CODE, "init_description", t) : void 0
        };
      }
      function e$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.umU({
          name: e.name?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          subagent: void 0 !== e.subagent ? r$(e.subagent, t, r) : void 0,
          sideChat: void 0 !== e.sideChat ? s$(e.sideChat, t, r) : void 0,
          initDescription: e.initDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function t$(e, t) {
        return {
          _privacyMode: t,
          storeDir: void 0 !== e.storeDir ? bt(e.storeDir, Ye.CODE, "store_dir", t) : void 0
        };
      }
      function r$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.H1o({
          storeDir: e.storeDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function n$(e, t) {
        return {
          _privacyMode: t,
          storeDir: bt(e.storeDir, Ye.CODE, "store_dir", t)
        };
      }
      function s$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Dk0({
          storeDir: e.storeDir.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function o$(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          messageId: e.messageId,
          selectedContext: void 0 !== e.selectedContext ? jJ(e.selectedContext, t) : void 0,
          mode: e.mode,
          isSimulatedMsg: e.isSimulatedMsg,
          bestOfNGroupId: e.bestOfNGroupId,
          tryUseBestOfNPromotion: e.tryUseBestOfNPromotion,
          richText: void 0 !== e.richText ? bt(e.richText, Ye.CODE, "rich_text", t) : void 0,
          simulatedMsgReason: e.simulatedMsgReason,
          conversationStateBlobId: e.conversationStateBlobId,
          subagentSystemReminder: void 0 !== e.subagentSystemReminder ? bt(e.subagentSystemReminder, Ye.CODE, "subagent_system_reminder", t) : void 0,
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? kU(e.triggeringUserInfo, t) : void 0,
          executePlanInfo: void 0 !== e.executePlanInfo ? QL(e.executePlanInfo, t) : void 0,
          simulatedMessageMetadata: void 0 !== e.simulatedMessageMetadata ? a$(e.simulatedMessageMetadata, t) : void 0,
          promptReferenceId: e.promptReferenceId,
          threadId: e.threadId,
          textBlobId: e.textBlobId,
          richTextBlobId: e.richTextBlobId,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => hx(e, t)),
          customModeIntent: void 0 !== e.customModeIntent ? DL(e.customModeIntent, t) : void 0,
          projectDetails: void 0 !== e.projectDetails ? ZL(e.projectDetails, t) : void 0,
          turnSteer: e.turnSteer,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          sentByAgentId: e.sentByAgentId,
          sentByVoiceCall: e.sentByVoiceCall,
          sender: void 0 !== e.sender ? l$(e.sender, t) : void 0,
          forkedContext: void 0 !== e.forkedContext ? bt(e.forkedContext, Ye.CODE, "forked_context", t) : void 0,
          replyTo: e.replyTo
        };
      }
      function i$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.RGk({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageId: e.messageId,
          selectedContext: void 0 !== e.selectedContext ? GJ(e.selectedContext, t, r) : void 0,
          mode: e.mode,
          isSimulatedMsg: e.isSimulatedMsg,
          bestOfNGroupId: e.bestOfNGroupId,
          tryUseBestOfNPromotion: e.tryUseBestOfNPromotion,
          richText: e.richText?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          simulatedMsgReason: e.simulatedMsgReason,
          conversationStateBlobId: e.conversationStateBlobId,
          subagentSystemReminder: e.subagentSystemReminder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? xU(e.triggeringUserInfo) : void 0,
          executePlanInfo: void 0 !== e.executePlanInfo ? XL(e.executePlanInfo) : void 0,
          simulatedMessageMetadata: void 0 !== e.simulatedMessageMetadata ? c$(e.simulatedMessageMetadata, t, r) : void 0,
          promptReferenceId: e.promptReferenceId,
          threadId: e.threadId,
          textBlobId: void 0 !== e.textBlobId ? e.textBlobId : void 0,
          richTextBlobId: void 0 !== e.richTextBlobId ? e.richTextBlobId : void 0,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => fx(e, t, r)),
          customModeIntent: void 0 !== e.customModeIntent ? NL(e.customModeIntent, t, r) : void 0,
          projectDetails: void 0 !== e.projectDetails ? e$(e.projectDetails, t, r) : void 0,
          turnSteer: e.turnSteer,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          sentByAgentId: e.sentByAgentId,
          sentByVoiceCall: e.sentByVoiceCall,
          sender: void 0 !== e.sender ? u$(e.sender, t, r) : void 0,
          forkedContext: e.forkedContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          replyTo: e.replyTo
        });
      }
      function a$(e, t) {
        return {
          _privacyMode: t,
          title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
          taskId: e.taskId,
          fsdFindingAction: e.fsdFindingAction,
          url: void 0 !== e.url ? bt(e.url, Ye.CODE, "url", t) : void 0,
          subscriptionSource: e.subscriptionSource,
          subscriptionEventDisplay: void 0 !== e.subscriptionEventDisplay ? VL(e.subscriptionEventDisplay, t) : void 0,
          interactionResponse: void 0 !== e.interactionResponse ? HL(e.interactionResponse, t) : void 0
        };
      }
      function c$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Aiv({
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          taskId: e.taskId,
          fsdFindingAction: e.fsdFindingAction,
          url: e.url?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          subscriptionSource: e.subscriptionSource,
          subscriptionEventDisplay: void 0 !== e.subscriptionEventDisplay ? YL(e.subscriptionEventDisplay, t, r) : void 0,
          interactionResponse: void 0 !== e.interactionResponse ? KL(e.interactionResponse, t, r) : void 0
        });
      }
      function l$(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          id: e.id,
          displayName: bt(e.displayName, Ye.CODE, "display_name", t)
        };
      }
      function u$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.D$r({
          kind: e.kind,
          id: e.id,
          displayName: e.displayName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function d$(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        };
      }
      function p$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Gd6({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        });
      }
      function m$(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t),
          durationMs: e.durationMs,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        };
      }
      function h$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.qon({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          durationMs: e.durationMs,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        });
      }
      function f$(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t)
        };
      }
      function g$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.oIR({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function y$(e, t) {
        return {
          _privacyMode: t,
          stdout: bt(e.stdout, Ye.CODE, "stdout", t),
          stderr: bt(e.stderr, Ye.CODE, "stderr", t),
          exitCode: e.exitCode
        };
      }
      function w$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.qKL({
          stdout: e.stdout.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          stderr: e.stderr.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          exitCode: e.exitCode
        });
      }
      function v$(e, t) {
        return {
          _privacyMode: t,
          plan: bt(e.plan, Ye.CODE, "plan", t)
        };
      }
      function _$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.ThX({
          plan: e.plan.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function b$(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          path: bt(e.path, Ye.PATH, "path", t)
        };
      }
      function S$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Tm3({
          id: e.id,
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function k$(e, t) {
        return {
          _privacyMode: t,
          conversationId: e.conversationId,
          goalId: e.goalId,
          objective: bt(e.objective, Ye.CODE, "objective", t),
          status: e.status,
          idleContinuationsWithoutToolCalls: e.idleContinuationsWithoutToolCalls,
          activeDurationMs: e.activeDurationMs,
          lastAccruedAtMs: e.lastAccruedAtMs,
          continuationCount: e.continuationCount,
          agentSessionId: e.agentSessionId,
          contextTokensAdded: e.contextTokensAdded
        };
      }
      function x$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.dDN({
          conversationId: e.conversationId,
          goalId: e.goalId,
          objective: e.objective.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          status: e.status,
          idleContinuationsWithoutToolCalls: e.idleContinuationsWithoutToolCalls,
          activeDurationMs: e.activeDurationMs,
          lastAccruedAtMs: e.lastAccruedAtMs,
          continuationCount: e.continuationCount,
          agentSessionId: e.agentSessionId,
          contextTokensAdded: e.contextTokensAdded
        });
      }
      function E$(e, t) {
        return {
          _privacyMode: t,
          summary: bt(e.summary, Ye.CODE, "summary", t)
        };
      }
      function I$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.KRq({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function T$(e, t) {
        return {
          _privacyMode: t,
          summarizedMessages: e.summarizedMessages,
          summary: bt(e.summary, Ye.CODE, "summary", t),
          windowTail: e.windowTail,
          summaryMessage: e.summaryMessage
        };
      }
      function C$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.Anz({
          summarizedMessages: e.summarizedMessages.map(e => e),
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          windowTail: e.windowTail,
          summaryMessage: e.summaryMessage
        });
      }
      function P$(e, t) {
        return {
          _privacyMode: t,
          totalUsedTokens: e.totalUsedTokens,
          maxTokens: e.maxTokens,
          categories: e.categories.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              label: e.label,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount
            };
          }(e, t))
        };
      }
      function A$(e, t, r) {
        return new L.Dsb({
          totalUsedTokens: e.totalUsedTokens,
          maxTokens: e.maxTokens,
          categories: e.categories.map(e => function (e) {
            return new L.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount
            });
          }(e))
        });
      }
      function R$(e, t) {
        return {
          _privacyMode: t,
          sourceType: e.sourceType,
          messageIndex: e.messageIndex,
          contentPath: e.contentPath,
          startOffset: e.startOffset,
          endOffset: e.endOffset
        };
      }
      function M$(e, t, r) {
        return new L.Ulp({
          sourceType: e.sourceType,
          messageIndex: e.messageIndex,
          contentPath: e.contentPath,
          startOffset: e.startOffset,
          endOffset: e.endOffset
        });
      }
      function J$(e, t) {
        return {
          _privacyMode: t,
          schemaVersion: e.schemaVersion,
          nodes: e.nodes.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              parentId: e.parentId,
              kind: e.kind,
              label: bt(e.label, Ye.CODE, "label", t),
              categoryId: e.categoryId,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount,
              contentAvailable: e.contentAvailable,
              source: void 0 !== e.source ? R$(e.source, t) : void 0,
              inlineContent: void 0 !== e.inlineContent ? bt(e.inlineContent, Ye.CODE, "inline_content", t) : void 0
            };
          }(e, t))
        };
      }
      function O$(e, t, r) {
        return new L.d2k({
          schemaVersion: e.schemaVersion,
          nodes: e.nodes.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new L.mDu({
              id: e.id,
              parentId: e.parentId,
              kind: e.kind,
              label: e.label.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              categoryId: e.categoryId,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount,
              contentAvailable: e.contentAvailable,
              source: void 0 !== e.source ? M$(e.source) : void 0,
              inlineContent: e.inlineContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function B$(e, t) {
        return {
          _privacyMode: t,
          usedTokens: e.usedTokens,
          maxTokens: e.maxTokens,
          breakdown: void 0 !== e.breakdown ? P$(e.breakdown, t) : void 0,
          promptContextUsageTree: void 0 !== e.promptContextUsageTree ? J$(e.promptContextUsageTree, t) : void 0
        };
      }
      function D$(e, t, r) {
        return new L.VNy({
          usedTokens: e.usedTokens,
          maxTokens: e.maxTokens,
          breakdown: void 0 !== e.breakdown ? A$(e.breakdown) : void 0,
          promptContextUsageTree: void 0 !== e.promptContextUsageTree ? O$(e.promptContextUsageTree, t, r) : void 0
        });
      }
      function q$(e, t) {
        return {
          usedTokens: 0,
          maxTokens: 0,
          breakdown: void 0,
          promptContextUsageTree: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function N$(e, t) {
        return {
          _privacyMode: t,
          content: void 0 !== e.content ? St(e.content, Ye.CODE, "content", t) : void 0,
          initialContent: void 0 !== e.initialContent ? St(e.initialContent, Ye.CODE, "initial_content", t) : void 0
        };
      }
      function F$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.rhc({
          content: e.content?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          initialContent: e.initialContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function U$(e, t) {
        return {
          _privacyMode: t,
          completedTurnCountCapped: e.completedTurnCountCapped,
          lastCompletedTurnTimestampMs: e.lastCompletedTurnTimestampMs
        };
      }
      function L$(e, t, r) {
        return new L.iDt({
          completedTurnCountCapped: e.completedTurnCountCapped,
          lastCompletedTurnTimestampMs: e.lastCompletedTurnTimestampMs
        });
      }
      function $$(e, t) {
        return {
          _privacyMode: t,
          step: bt(e.step, Ye.CODE, "step", t),
          messageIndex: e.messageIndex
        };
      }
      function j$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.NH9({
          step: e.step.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageIndex: e.messageIndex
        });
      }
      function G$(e, t) {
        return {
          _privacyMode: t,
          history: e.history.map(e => $$(e, t)),
          finalSummary: void 0 !== e.finalSummary ? bt(e.finalSummary, Ye.CODE, "final_summary", t) : void 0,
          completedSubtitle: void 0 !== e.completedSubtitle ? bt(e.completedSubtitle, Ye.CODE, "completed_subtitle", t) : void 0
        };
      }
      function z$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new L.RCW({
          history: e.history.map(e => j$(e, t, r)),
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          completedSubtitle: e.completedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function W$(e, t) {
        return {
          _privacyMode: t,
          conversationState: void 0 !== e.conversationState ? Y$(e.conversationState, t) : void 0,
          createdTimestampMs: e.createdTimestampMs,
          lastUsedTimestampMs: e.lastUsedTimestampMs,
          subagentType: void 0 !== e.subagentType ? PR(e.subagentType, t) : void 0,
          modelId: e.modelId,
          environment: e.environment,
          cloudSubagent: void 0 !== e.cloudSubagent ? K$(e.cloudSubagent, t) : void 0,
          firstClassBcId: e.firstClassBcId,
          cloudRequestedEnvironmentBuildId: e.cloudRequestedEnvironmentBuildId,
          machine: void 0 !== e.machine ? wF(e.machine, t) : void 0
        };
      }