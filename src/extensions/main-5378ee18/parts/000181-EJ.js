function EJ(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          content: e.content.map(e => function (e, t) {
            return {
              _privacyMode: t,
              content: IJ(e.content, t)
            };
          }(e, t)),
          isError: e.isError,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => WE(e, t))
        };
      }
      function CJ(e, t, r) {
        return new X.zg9({
          toolCallId: e.toolCallId,
          toolName: e.toolName,
          content: e.content.map(e => function (e, t, r) {
            return new X.iF_({
              content: AJ(e.content, t, r)
            });
          }(e, t, r)),
          isError: e.isError,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => GE(e, t, r))
        });
      }
      function IJ(e, t) {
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
      function AJ(e, t, r) {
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
      function PJ(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? Cz(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0,
          sendToInteractionListener: e.sendToInteractionListener,
          prependUserMessages: e.prependUserMessages.map(e => Cz(e, t)),
          interruptedPendingToolCallResolutions: void 0 !== e.interruptedPendingToolCallResolutions ? nJ(e.interruptedPendingToolCallResolutions, t) : void 0,
          conversationHistory: void 0 !== e.conversationHistory ? oJ(e.conversationHistory, t) : void 0,
          trailingConversationHistory: void 0 !== e.trailingConversationHistory ? oJ(e.trailingConversationHistory, t) : void 0
        };
      }
      function MJ(e, t) {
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
      function RJ(e, t) {
        return {
          _privacyMode: t,
          notifications: e.notifications.map(e => Cz(e, t)),
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0,
          sendToInteractionListener: e.sendToInteractionListener
        };
      }
      function OJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function DJ(e, t) {
        return {
          _privacyMode: t,
          injectionId: e.injectionId,
          expectedRunId: e.expectedRunId,
          payload: NJ(e.payload, t)
        };
      }
      function NJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "userContext":
            return {
              case: "userContext",
              value: FJ(e.value, t)
            };
          case "systemContext":
            return {
              case: "systemContext",
              value: LJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FJ(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? Cz(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0
        };
      }
      function LJ(e, t) {
        return {
          _privacyMode: t,
          producer: e.producer,
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function UJ(e, t) {
        return {
          _privacyMode: t,
          state: BJ(e.state, t)
        };
      }
      function BJ(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "queued":
            return {
              case: "queued",
              value: jJ(e.value, t)
            };
          case "delivered":
            return {
              case: "delivered",
              value: zJ(e.value, t)
            };
          case "queuedForNextTurn":
            return {
              case: "queuedForNextTurn",
              value: WJ(e.value, t)
            };
          case "cancelled":
            return {
              case: "cancelled",
              value: YJ(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: KJ(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $J(e, t, r) {
        return new X.O$x({
          state: qJ(e.state, t, r)
        });
      }
      function qJ(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "queued":
            return {
              case: "queued",
              value: JJ(e.value, t, r)
            };
          case "delivered":
            return {
              case: "delivered",
              value: HJ(e.value, t, r)
            };
          case "queuedForNextTurn":
            return {
              case: "queuedForNextTurn",
              value: GJ(e.value, t, r)
            };
          case "cancelled":
            return {
              case: "cancelled",
              value: VJ(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ZJ(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function JJ(e, t, r) {
        return new X.WAK({});
      }
      function zJ(e, t) {
        return {
          _privacyMode: t,
          step: e.step,
          deliveryBatchId: e.deliveryBatchId,
          deliveredAtMs: e.deliveredAtMs
        };
      }
      function HJ(e, t, r) {
        return new X.HsH({
          step: e.step,
          deliveryBatchId: e.deliveryBatchId,
          deliveredAtMs: e.deliveredAtMs
        });
      }
      function WJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function GJ(e, t, r) {
        return new X.f1A({});
      }
      function YJ(e, t) {
        return {
          _privacyMode: t
        };
      }
      function VJ(e, t, r) {
        return new X._4P({});
      }
      function KJ(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason
        };
      }
      function ZJ(e, t, r) {
        return new X.ttX({
          reason: e.reason
        });
      }
      function XJ(e, t) {
        return {
          _privacyMode: t,
          id: br(e.id, Vt.PATH, "id", t),
          label: e.label,
          source: e.source,
          sourcePath: void 0 !== e.sourcePath ? br(e.sourcePath, Vt.PATH, "source_path", t) : void 0,
          sourceHash: e.sourceHash,
          managedSkillId: e.managedSkillId,
          pluginId: e.pluginId,
          pluginSnapshotToken: void 0 !== e.pluginSnapshotToken ? br(e.pluginSnapshotToken, Vt.CREDENTIALS, "plugin_snapshot_token", t) : void 0
        };
      }
      function QJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.e9f({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          label: e.label,
          source: e.source,
          sourcePath: e.sourcePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          sourceHash: e.sourceHash,
          managedSkillId: e.managedSkillId,
          pluginId: e.pluginId,
          pluginSnapshotToken: e.pluginSnapshotToken?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ez(e, t) {
        return {
          _privacyMode: t,
          id: br(e.id, Vt.PATH, "id", t),
          label: e.label
        };
      }
      function tz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.hNe({
          id: e.id.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          label: e.label
        });
      }
      function rz(e, t) {
        return {
          _privacyMode: t,
          nextMode: e.nextMode,
          exitedMode: void 0 !== e.exitedMode ? ez(e.exitedMode, t) : void 0
        };
      }
      function nz(e, t, r) {
        return new X.RP3({
          nextMode: e.nextMode,
          exitedMode: void 0 !== e.exitedMode ? tz(e.exitedMode, t, r) : void 0
        });
      }
      function oz(e, t) {
        return {
          _privacyMode: t,
          intent: sz(e.intent, t)
        };
      }
      function sz(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "enter":
            return {
              case: "enter",
              value: XJ(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: rz(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iz(e, t, r) {
        return new X.Pmj({
          intent: az(e.intent, t, r)
        });
      }
      function az(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "enter":
            return {
              case: "enter",
              value: QJ(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: nz(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lz(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t),
          interruptedPendingToolCallResolutions: void 0 !== e.interruptedPendingToolCallResolutions ? nJ(e.interruptedPendingToolCallResolutions, t) : void 0
        };
      }
      function cz(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0
        };
      }
      function uz(e, t) {
        return {
          _privacyMode: t,
          originalToolCallId: e.originalToolCallId,
          originalArgs: void 0 !== e.originalArgs ? Sg(e.originalArgs, t) : void 0,
          result: void 0 !== e.result ? Tg(e.result, t) : void 0,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0
        };
      }
      function dz(e, t) {
        return {
          _privacyMode: t
        };
      }
      function pz(e, t) {
        return {
          _privacyMode: t,
          shellCommand: void 0 !== e.shellCommand ? Lz(e.shellCommand, t) : void 0,
          execId: e.execId
        };
      }
      function hz(e, t) {
        return {
          _privacyMode: t,
          userMessage: void 0 !== e.userMessage ? Cz(e.userMessage, t) : void 0,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0,
          isSpec: e.isSpec
        };
      }
      function mz(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? VD(e.requestContext, t) : void 0,
          plan: void 0 !== e.plan ? qz(e.plan, t) : void 0,
          planFileUri: void 0 !== e.planFileUri ? br(e.planFileUri, Vt.PATH, "plan_file_uri", t) : void 0,
          planFileContent: void 0 !== e.planFileContent ? br(e.planFileContent, Vt.CODE, "plan_file_content", t) : void 0,
          executionMode: e.executionMode,
          kickoffMessageId: e.kickoffMessageId,
          planId: e.planId,
          planFilePath: void 0 !== e.planFilePath ? br(e.planFilePath, Vt.PATH, "plan_file_path", t) : void 0
        };
      }
      function fz(e, t) {
        return {
          _privacyMode: t,
          interactionId: e.interactionId,
          response: void 0 !== e.response ? MW(e.response, t) : void 0,
          skippedQuestionIds: e.skippedQuestionIds
        };
      }
      function gz(e, t, r) {
        return new X.nh0({
          interactionId: e.interactionId,
          response: void 0 !== e.response ? OW(e.response, t, r) : void 0,
          skippedQuestionIds: e.skippedQuestionIds
        });
      }
      function yz(e, t) {
        return {
          _privacyMode: t,
          displayLabel: void 0 !== e.displayLabel ? br(e.displayLabel, Vt.CODE, "display_label", t) : void 0,
          resourceUrl: void 0 !== e.resourceUrl ? br(e.resourceUrl, Vt.CODE, "resource_url", t) : void 0,
          subscriptionId: e.subscriptionId
        };
      }
      function vz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.gan({
          displayLabel: e.displayLabel?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          resourceUrl: e.resourceUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          subscriptionId: e.subscriptionId
        });
      }
      function wz(e, t) {
        return {
          _privacyMode: t,
          planId: e.planId,
          planTitle: e.planTitle
        };
      }
      function bz(e, t, r) {
        return new X.TGR({
          planId: e.planId,
          planTitle: e.planTitle
        });
      }
      function _z(e, t) {
        return {
          _privacyMode: t,
          name: void 0 !== e.name ? br(e.name, Vt.CODE, "name", t) : void 0,
          subagent: void 0 !== e.subagent ? xz(e.subagent, t) : void 0,
          sideChat: void 0 !== e.sideChat ? Tz(e.sideChat, t) : void 0,
          initDescription: void 0 !== e.initDescription ? br(e.initDescription, Vt.CODE, "init_description", t) : void 0
        };
      }
      function Sz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.umU({
          name: e.name?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          subagent: void 0 !== e.subagent ? kz(e.subagent, t, r) : void 0,
          sideChat: void 0 !== e.sideChat ? Ez(e.sideChat, t, r) : void 0,
          initDescription: e.initDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function xz(e, t) {
        return {
          _privacyMode: t,
          storeDir: void 0 !== e.storeDir ? br(e.storeDir, Vt.CODE, "store_dir", t) : void 0
        };
      }
      function kz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.H1o({
          storeDir: e.storeDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Tz(e, t) {
        return {
          _privacyMode: t,
          storeDir: br(e.storeDir, Vt.CODE, "store_dir", t)
        };
      }
      function Ez(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Dk0({
          storeDir: e.storeDir.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Cz(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          messageId: e.messageId,
          selectedContext: void 0 !== e.selectedContext ? mF(e.selectedContext, t) : void 0,
          mode: e.mode,
          isSimulatedMsg: e.isSimulatedMsg,
          bestOfNGroupId: e.bestOfNGroupId,
          tryUseBestOfNPromotion: e.tryUseBestOfNPromotion,
          richText: void 0 !== e.richText ? br(e.richText, Vt.CODE, "rich_text", t) : void 0,
          simulatedMsgReason: e.simulatedMsgReason,
          conversationStateBlobId: e.conversationStateBlobId,
          subagentSystemReminder: void 0 !== e.subagentSystemReminder ? br(e.subagentSystemReminder, Vt.CODE, "subagent_system_reminder", t) : void 0,
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? Hj(e.triggeringUserInfo, t) : void 0,
          executePlanInfo: void 0 !== e.executePlanInfo ? wz(e.executePlanInfo, t) : void 0,
          simulatedMessageMetadata: void 0 !== e.simulatedMessageMetadata ? Az(e.simulatedMessageMetadata, t) : void 0,
          promptReferenceId: e.promptReferenceId,
          threadId: e.threadId,
          textBlobId: e.textBlobId,
          richTextBlobId: e.richTextBlobId,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => WE(e, t)),
          customModeIntent: void 0 !== e.customModeIntent ? oz(e.customModeIntent, t) : void 0,
          projectDetails: void 0 !== e.projectDetails ? _z(e.projectDetails, t) : void 0,
          turnSteer: e.turnSteer,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          sentByAgentId: e.sentByAgentId,
          sentByVoiceCall: e.sentByVoiceCall,
          sender: void 0 !== e.sender ? Mz(e.sender, t) : void 0,
          forkedContext: void 0 !== e.forkedContext ? br(e.forkedContext, Vt.CODE, "forked_context", t) : void 0,
          replyTo: e.replyTo
        };
      }
      function Iz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.RGk({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          messageId: e.messageId,
          selectedContext: void 0 !== e.selectedContext ? fF(e.selectedContext, t, r) : void 0,
          mode: e.mode,
          isSimulatedMsg: e.isSimulatedMsg,
          bestOfNGroupId: e.bestOfNGroupId,
          tryUseBestOfNPromotion: e.tryUseBestOfNPromotion,
          richText: e.richText?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          simulatedMsgReason: e.simulatedMsgReason,
          conversationStateBlobId: e.conversationStateBlobId,
          subagentSystemReminder: e.subagentSystemReminder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? Wj(e.triggeringUserInfo) : void 0,
          executePlanInfo: void 0 !== e.executePlanInfo ? bz(e.executePlanInfo) : void 0,
          simulatedMessageMetadata: void 0 !== e.simulatedMessageMetadata ? Pz(e.simulatedMessageMetadata, t, r) : void 0,
          promptReferenceId: e.promptReferenceId,
          threadId: e.threadId,
          textBlobId: void 0 !== e.textBlobId ? e.textBlobId : void 0,
          richTextBlobId: void 0 !== e.richTextBlobId ? e.richTextBlobId : void 0,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => GE(e, t, r)),
          customModeIntent: void 0 !== e.customModeIntent ? iz(e.customModeIntent, t, r) : void 0,
          projectDetails: void 0 !== e.projectDetails ? Sz(e.projectDetails, t, r) : void 0,
          turnSteer: e.turnSteer,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          sentByAgentId: e.sentByAgentId,
          sentByVoiceCall: e.sentByVoiceCall,
          sender: void 0 !== e.sender ? Rz(e.sender, t, r) : void 0,
          forkedContext: e.forkedContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          replyTo: e.replyTo
        });
      }
      function Az(e, t) {
        return {
          _privacyMode: t,
          title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
          taskId: e.taskId,
          fsdFindingAction: e.fsdFindingAction,
          url: void 0 !== e.url ? br(e.url, Vt.CODE, "url", t) : void 0,
          subscriptionSource: e.subscriptionSource,
          subscriptionEventDisplay: void 0 !== e.subscriptionEventDisplay ? yz(e.subscriptionEventDisplay, t) : void 0,
          interactionResponse: void 0 !== e.interactionResponse ? fz(e.interactionResponse, t) : void 0
        };
      }
      function Pz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Aiv({
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          taskId: e.taskId,
          fsdFindingAction: e.fsdFindingAction,
          url: e.url?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          subscriptionSource: e.subscriptionSource,
          subscriptionEventDisplay: void 0 !== e.subscriptionEventDisplay ? vz(e.subscriptionEventDisplay, t, r) : void 0,
          interactionResponse: void 0 !== e.interactionResponse ? gz(e.interactionResponse, t, r) : void 0
        });
      }
      function Mz(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          id: e.id,
          displayName: br(e.displayName, Vt.CODE, "display_name", t)
        };
      }
      function Rz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.D$r({
          kind: e.kind,
          id: e.id,
          displayName: e.displayName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Oz(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        };
      }
      function Dz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Gd6({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        });
      }
      function Nz(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t),
          durationMs: e.durationMs,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        };
      }
      function Fz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.qon({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          durationMs: e.durationMs,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        });
      }
      function Lz(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t)
        };
      }
      function Uz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.oIR({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Bz(e, t) {
        return {
          _privacyMode: t,
          stdout: br(e.stdout, Vt.CODE, "stdout", t),
          stderr: br(e.stderr, Vt.CODE, "stderr", t),
          exitCode: e.exitCode
        };
      }
      function $z(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.qKL({
          stdout: e.stdout.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          stderr: e.stderr.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          exitCode: e.exitCode
        });
      }
      function qz(e, t) {
        return {
          _privacyMode: t,
          plan: br(e.plan, Vt.CODE, "plan", t)
        };
      }
      function jz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.ThX({
          plan: e.plan.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Jz(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          path: br(e.path, Vt.PATH, "path", t)
        };
      }
      function zz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Tm3({
          id: e.id,
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Hz(e, t) {
        return {
          _privacyMode: t,
          conversationId: e.conversationId,
          goalId: e.goalId,
          objective: br(e.objective, Vt.CODE, "objective", t),
          status: e.status,
          idleContinuationsWithoutToolCalls: e.idleContinuationsWithoutToolCalls,
          activeDurationMs: e.activeDurationMs,
          lastAccruedAtMs: e.lastAccruedAtMs,
          continuationCount: e.continuationCount,
          agentSessionId: e.agentSessionId,
          contextTokensAdded: e.contextTokensAdded
        };
      }
      function Wz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.dDN({
          conversationId: e.conversationId,
          goalId: e.goalId,
          objective: e.objective.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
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
      function Gz(e, t) {
        return {
          _privacyMode: t,
          summary: br(e.summary, Vt.CODE, "summary", t)
        };
      }
      function Yz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.KRq({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Vz(e, t) {
        return {
          _privacyMode: t,
          summarizedMessages: e.summarizedMessages,
          summary: br(e.summary, Vt.CODE, "summary", t),
          windowTail: e.windowTail,
          summaryMessage: e.summaryMessage
        };
      }
      function Kz(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.Anz({
          summarizedMessages: e.summarizedMessages.map(e => e),
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          windowTail: e.windowTail,
          summaryMessage: e.summaryMessage
        });
      }
      function Zz(e, t) {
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
      function Xz(e, t, r) {
        return new X.Dsb({
          totalUsedTokens: e.totalUsedTokens,
          maxTokens: e.maxTokens,
          categories: e.categories.map(e => function (e) {
            return new X.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount
            });
          }(e))
        });
      }
      function Qz(e, t) {
        return {
          _privacyMode: t,
          sourceType: e.sourceType,
          messageIndex: e.messageIndex,
          contentPath: e.contentPath,
          startOffset: e.startOffset,
          endOffset: e.endOffset
        };
      }
      function eH(e, t, r) {
        return new X.Ulp({
          sourceType: e.sourceType,
          messageIndex: e.messageIndex,
          contentPath: e.contentPath,
          startOffset: e.startOffset,
          endOffset: e.endOffset
        });
      }
      function tH(e, t) {
        return {
          _privacyMode: t,
          schemaVersion: e.schemaVersion,
          nodes: e.nodes.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              parentId: e.parentId,
              kind: e.kind,
              label: br(e.label, Vt.CODE, "label", t),
              categoryId: e.categoryId,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount,
              contentAvailable: e.contentAvailable,
              source: void 0 !== e.source ? Qz(e.source, t) : void 0,
              inlineContent: void 0 !== e.inlineContent ? br(e.inlineContent, Vt.CODE, "inline_content", t) : void 0
            };
          }(e, t))
        };
      }
      function rH(e, t, r) {
        return new X.d2k({
          schemaVersion: e.schemaVersion,
          nodes: e.nodes.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new X.mDu({
              id: e.id,
              parentId: e.parentId,
              kind: e.kind,
              label: e.label.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              categoryId: e.categoryId,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount,
              contentAvailable: e.contentAvailable,
              source: void 0 !== e.source ? eH(e.source) : void 0,
              inlineContent: e.inlineContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function nH(e, t) {
        return {
          _privacyMode: t,
          usedTokens: e.usedTokens,
          maxTokens: e.maxTokens,
          breakdown: void 0 !== e.breakdown ? Zz(e.breakdown, t) : void 0,
          promptContextUsageTree: void 0 !== e.promptContextUsageTree ? tH(e.promptContextUsageTree, t) : void 0
        };
      }
      function oH(e, t, r) {
        return new X.VNy({
          usedTokens: e.usedTokens,
          maxTokens: e.maxTokens,
          breakdown: void 0 !== e.breakdown ? Xz(e.breakdown) : void 0,
          promptContextUsageTree: void 0 !== e.promptContextUsageTree ? rH(e.promptContextUsageTree, t, r) : void 0
        });
      }
      function sH(e, t) {
        return {
          usedTokens: 0,
          maxTokens: 0,
          breakdown: void 0,
          promptContextUsageTree: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function iH(e, t) {
        return {
          _privacyMode: t,
          content: void 0 !== e.content ? _r(e.content, Vt.CODE, "content", t) : void 0,
          initialContent: void 0 !== e.initialContent ? _r(e.initialContent, Vt.CODE, "initial_content", t) : void 0
        };
      }
      function aH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.rhc({
          content: e.content?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          initialContent: e.initialContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function lH(e, t) {
        return {
          _privacyMode: t,
          completedTurnCountCapped: e.completedTurnCountCapped,
          lastCompletedTurnTimestampMs: e.lastCompletedTurnTimestampMs
        };
      }
      function cH(e, t, r) {
        return new X.iDt({
          completedTurnCountCapped: e.completedTurnCountCapped,
          lastCompletedTurnTimestampMs: e.lastCompletedTurnTimestampMs
        });
      }
      function uH(e, t) {
        return {
          _privacyMode: t,
          step: br(e.step, Vt.CODE, "step", t),
          messageIndex: e.messageIndex
        };
      }
      function dH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.NH9({
          step: e.step.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          messageIndex: e.messageIndex
        });
      }
      function pH(e, t) {
        return {
          _privacyMode: t,
          history: e.history.map(e => uH(e, t)),
          finalSummary: void 0 !== e.finalSummary ? br(e.finalSummary, Vt.CODE, "final_summary", t) : void 0,
          completedSubtitle: void 0 !== e.completedSubtitle ? br(e.completedSubtitle, Vt.CODE, "completed_subtitle", t) : void 0
        };
      }
      function hH(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new X.RCW({
          history: e.history.map(e => dH(e, t, r)),
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          completedSubtitle: e.completedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function mH(e, t) {
        return {
          _privacyMode: t,
          conversationState: void 0 !== e.conversationState ? vH(e.conversationState, t) : void 0,
          createdTimestampMs: e.createdTimestampMs,
          lastUsedTimestampMs: e.lastUsedTimestampMs,
          subagentType: void 0 !== e.subagentType ? rD(e.subagentType, t) : void 0,
          modelId: e.modelId,
          environment: e.environment,
          cloudSubagent: void 0 !== e.cloudSubagent ? gH(e.cloudSubagent, t) : void 0,
          firstClassBcId: e.firstClassBcId,
          cloudRequestedEnvironmentBuildId: e.cloudRequestedEnvironmentBuildId,
          machine: void 0 !== e.machine ? $q(e.machine, t) : void 0
        };
      }