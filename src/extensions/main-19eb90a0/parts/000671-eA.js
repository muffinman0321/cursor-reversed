function eA(e, t) {
        return {
          _privacyMode: t,
          requestContext: void 0 !== e.requestContext ? jv(e.requestContext, t) : void 0,
          plan: void 0 !== e.plan ? TA(e.plan, t) : void 0,
          planFileUri: void 0 !== e.planFileUri ? (0, n.cZ)(e.planFileUri, n.po.PATH, "plan_file_uri", t) : void 0,
          planFileContent: void 0 !== e.planFileContent ? (0, n.cZ)(e.planFileContent, n.po.CODE, "plan_file_content", t) : void 0,
          executionMode: e.executionMode,
          kickoffMessageId: e.kickoffMessageId,
          planId: e.planId,
          planFilePath: void 0 !== e.planFilePath ? (0, n.cZ)(e.planFilePath, n.po.PATH, "plan_file_path", t) : void 0
        };
      }
      function tA(e, t) {
        return {
          _privacyMode: t,
          interactionId: e.interactionId,
          response: void 0 !== e.response ? SR(e.response, t) : void 0,
          skippedQuestionIds: e.skippedQuestionIds
        };
      }
      function rA(e, t, r) {
        return new SC.nh0({
          interactionId: e.interactionId,
          response: void 0 !== e.response ? IR(e.response, t, r) : void 0,
          skippedQuestionIds: e.skippedQuestionIds
        });
      }
      function nA(e, t) {
        return {
          _privacyMode: t,
          displayLabel: void 0 !== e.displayLabel ? (0, n.cZ)(e.displayLabel, n.po.CODE, "display_label", t) : void 0,
          resourceUrl: void 0 !== e.resourceUrl ? (0, n.cZ)(e.resourceUrl, n.po.CODE, "resource_url", t) : void 0,
          subscriptionId: e.subscriptionId
        };
      }
      function sA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.gan({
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
      function oA(e, t) {
        return {
          _privacyMode: t,
          planId: e.planId,
          planTitle: e.planTitle
        };
      }
      function iA(e, t, r) {
        return new SC.TGR({
          planId: e.planId,
          planTitle: e.planTitle
        });
      }
      function aA(e, t) {
        return {
          _privacyMode: t,
          name: void 0 !== e.name ? (0, n.cZ)(e.name, n.po.CODE, "name", t) : void 0,
          subagent: void 0 !== e.subagent ? lA(e.subagent, t) : void 0,
          sideChat: void 0 !== e.sideChat ? dA(e.sideChat, t) : void 0,
          initDescription: void 0 !== e.initDescription ? (0, n.cZ)(e.initDescription, n.po.CODE, "init_description", t) : void 0
        };
      }
      function cA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.umU({
          name: e.name?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          subagent: void 0 !== e.subagent ? uA(e.subagent, t, r) : void 0,
          sideChat: void 0 !== e.sideChat ? pA(e.sideChat, t, r) : void 0,
          initDescription: e.initDescription?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lA(e, t) {
        return {
          _privacyMode: t,
          storeDir: void 0 !== e.storeDir ? (0, n.cZ)(e.storeDir, n.po.CODE, "store_dir", t) : void 0
        };
      }
      function uA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.H1o({
          storeDir: e.storeDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function dA(e, t) {
        return {
          _privacyMode: t,
          storeDir: (0, n.cZ)(e.storeDir, n.po.CODE, "store_dir", t)
        };
      }
      function pA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Dk0({
          storeDir: e.storeDir.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function mA(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          messageId: e.messageId,
          selectedContext: void 0 !== e.selectedContext ? wb(e.selectedContext, t) : void 0,
          mode: e.mode,
          isSimulatedMsg: e.isSimulatedMsg,
          bestOfNGroupId: e.bestOfNGroupId,
          tryUseBestOfNPromotion: e.tryUseBestOfNPromotion,
          richText: void 0 !== e.richText ? (0, n.cZ)(e.richText, n.po.CODE, "rich_text", t) : void 0,
          simulatedMsgReason: e.simulatedMsgReason,
          conversationStateBlobId: e.conversationStateBlobId,
          subagentSystemReminder: void 0 !== e.subagentSystemReminder ? (0, n.cZ)(e.subagentSystemReminder, n.po.CODE, "subagent_system_reminder", t) : void 0,
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? JT(e.triggeringUserInfo, t) : void 0,
          executePlanInfo: void 0 !== e.executePlanInfo ? oA(e.executePlanInfo, t) : void 0,
          simulatedMessageMetadata: void 0 !== e.simulatedMessageMetadata ? fA(e.simulatedMessageMetadata, t) : void 0,
          promptReferenceId: e.promptReferenceId,
          threadId: e.threadId,
          textBlobId: e.textBlobId,
          richTextBlobId: e.richTextBlobId,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Eu(e, t)),
          customModeIntent: void 0 !== e.customModeIntent ? GP(e.customModeIntent, t) : void 0,
          projectDetails: void 0 !== e.projectDetails ? aA(e.projectDetails, t) : void 0,
          turnSteer: e.turnSteer,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          sentByAgentId: e.sentByAgentId,
          sentByVoiceCall: e.sentByVoiceCall,
          sender: void 0 !== e.sender ? yA(e.sender, t) : void 0,
          forkedContext: void 0 !== e.forkedContext ? (0, n.cZ)(e.forkedContext, n.po.CODE, "forked_context", t) : void 0,
          replyTo: e.replyTo
        };
      }
      function hA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.RGk({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageId: e.messageId,
          selectedContext: void 0 !== e.selectedContext ? vb(e.selectedContext, t, r) : void 0,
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
          triggeringUserInfo: void 0 !== e.triggeringUserInfo ? RT(e.triggeringUserInfo) : void 0,
          executePlanInfo: void 0 !== e.executePlanInfo ? iA(e.executePlanInfo) : void 0,
          simulatedMessageMetadata: void 0 !== e.simulatedMessageMetadata ? gA(e.simulatedMessageMetadata, t, r) : void 0,
          promptReferenceId: e.promptReferenceId,
          threadId: e.threadId,
          textBlobId: void 0 !== e.textBlobId ? e.textBlobId : void 0,
          richTextBlobId: void 0 !== e.richTextBlobId ? e.richTextBlobId : void 0,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Cu(e, t, r)),
          customModeIntent: void 0 !== e.customModeIntent ? HP(e.customModeIntent, t, r) : void 0,
          projectDetails: void 0 !== e.projectDetails ? cA(e.projectDetails, t, r) : void 0,
          turnSteer: e.turnSteer,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs,
          sentByAgentId: e.sentByAgentId,
          sentByVoiceCall: e.sentByVoiceCall,
          sender: void 0 !== e.sender ? wA(e.sender, t, r) : void 0,
          forkedContext: e.forkedContext?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          replyTo: e.replyTo
        });
      }
      function fA(e, t) {
        return {
          _privacyMode: t,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
          taskId: e.taskId,
          fsdFindingAction: e.fsdFindingAction,
          url: void 0 !== e.url ? (0, n.cZ)(e.url, n.po.CODE, "url", t) : void 0,
          subscriptionSource: e.subscriptionSource,
          subscriptionEventDisplay: void 0 !== e.subscriptionEventDisplay ? nA(e.subscriptionEventDisplay, t) : void 0,
          interactionResponse: void 0 !== e.interactionResponse ? tA(e.interactionResponse, t) : void 0
        };
      }
      function gA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Aiv({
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
          subscriptionEventDisplay: void 0 !== e.subscriptionEventDisplay ? sA(e.subscriptionEventDisplay, t, r) : void 0,
          interactionResponse: void 0 !== e.interactionResponse ? rA(e.interactionResponse, t, r) : void 0
        });
      }
      function yA(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          id: e.id,
          displayName: (0, n.cZ)(e.displayName, n.po.CODE, "display_name", t)
        };
      }
      function wA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.D$r({
          kind: e.kind,
          id: e.id,
          displayName: e.displayName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function vA(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        };
      }
      function _A(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Gd6({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        });
      }
      function bA(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          durationMs: e.durationMs,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        };
      }
      function SA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.qon({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          durationMs: e.durationMs,
          startedAtMs: e.startedAtMs,
          completedAtMs: e.completedAtMs
        });
      }
      function kA(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t)
        };
      }
      function IA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.oIR({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function xA(e, t) {
        return {
          _privacyMode: t,
          stdout: (0, n.cZ)(e.stdout, n.po.CODE, "stdout", t),
          stderr: (0, n.cZ)(e.stderr, n.po.CODE, "stderr", t),
          exitCode: e.exitCode
        };
      }
      function EA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.qKL({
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
      function CA(e, t) {
        return {
          stdout: (0, n.cZ)("", n.po.CODE, "stdout", e),
          stderr: (0, n.cZ)("", n.po.CODE, "stderr", e),
          exitCode: 0,
          ...t,
          _privacyMode: e
        };
      }
      function TA(e, t) {
        return {
          _privacyMode: t,
          plan: (0, n.cZ)(e.plan, n.po.CODE, "plan", t)
        };
      }
      function PA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.ThX({
          plan: e.plan.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function AA(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function JA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Tm3({
          id: e.id,
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function RA(e, t) {
        return {
          _privacyMode: t,
          conversationId: e.conversationId,
          goalId: e.goalId,
          objective: (0, n.cZ)(e.objective, n.po.CODE, "objective", t),
          status: e.status,
          idleContinuationsWithoutToolCalls: e.idleContinuationsWithoutToolCalls,
          activeDurationMs: e.activeDurationMs,
          lastAccruedAtMs: e.lastAccruedAtMs,
          continuationCount: e.continuationCount,
          agentSessionId: e.agentSessionId,
          contextTokensAdded: e.contextTokensAdded
        };
      }
      function BA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.dDN({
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
      function MA(e, t) {
        return {
          _privacyMode: t,
          summary: (0, n.cZ)(e.summary, n.po.CODE, "summary", t)
        };
      }
      function qA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.KRq({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function OA(e, t) {
        return {
          summary: (0, n.cZ)("", n.po.CODE, "summary", e),
          ...t,
          _privacyMode: e
        };
      }
      function DA(e, t) {
        return {
          _privacyMode: t,
          summarizedMessages: e.summarizedMessages,
          summary: (0, n.cZ)(e.summary, n.po.CODE, "summary", t),
          windowTail: e.windowTail,
          summaryMessage: e.summaryMessage
        };
      }
      function NA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Anz({
          summarizedMessages: e.summarizedMessages.map(e => e),
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          windowTail: e.windowTail,
          summaryMessage: e.summaryMessage
        });
      }
      function UA(e, t) {
        return {
          summarizedMessages: [],
          summary: (0, n.cZ)("", n.po.CODE, "summary", e),
          windowTail: 0,
          summaryMessage: new Uint8Array(),
          ...t,
          _privacyMode: e
        };
      }
      function FA(e, t) {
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
      function $A(e, t, r) {
        return new SC.Dsb({
          totalUsedTokens: e.totalUsedTokens,
          maxTokens: e.maxTokens,
          categories: e.categories.map(e => function (e) {
            return new SC.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount
            });
          }(e))
        });
      }
      function LA(e, t) {
        return {
          _privacyMode: t,
          sourceType: e.sourceType,
          messageIndex: e.messageIndex,
          contentPath: e.contentPath,
          startOffset: e.startOffset,
          endOffset: e.endOffset
        };
      }
      function jA(e, t, r) {
        return new SC.Ulp({
          sourceType: e.sourceType,
          messageIndex: e.messageIndex,
          contentPath: e.contentPath,
          startOffset: e.startOffset,
          endOffset: e.endOffset
        });
      }
      function GA(e, t) {
        return {
          _privacyMode: t,
          schemaVersion: e.schemaVersion,
          nodes: e.nodes.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              parentId: e.parentId,
              kind: e.kind,
              label: (0, n.cZ)(e.label, n.po.CODE, "label", t),
              categoryId: e.categoryId,
              estimatedTokens: e.estimatedTokens,
              characterCount: e.characterCount,
              contentAvailable: e.contentAvailable,
              source: void 0 !== e.source ? LA(e.source, t) : void 0,
              inlineContent: void 0 !== e.inlineContent ? (0, n.cZ)(e.inlineContent, n.po.CODE, "inline_content", t) : void 0
            };
          }(e, t))
        };
      }
      function zA(e, t, r) {
        return new SC.d2k({
          schemaVersion: e.schemaVersion,
          nodes: e.nodes.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new SC.mDu({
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
              source: void 0 !== e.source ? jA(e.source) : void 0,
              inlineContent: e.inlineContent?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function HA(e, t) {
        return {
          _privacyMode: t,
          usedTokens: e.usedTokens,
          maxTokens: e.maxTokens,
          breakdown: void 0 !== e.breakdown ? FA(e.breakdown, t) : void 0,
          promptContextUsageTree: void 0 !== e.promptContextUsageTree ? GA(e.promptContextUsageTree, t) : void 0
        };
      }
      function WA(e, t, r) {
        return new SC.VNy({
          usedTokens: e.usedTokens,
          maxTokens: e.maxTokens,
          breakdown: void 0 !== e.breakdown ? $A(e.breakdown) : void 0,
          promptContextUsageTree: void 0 !== e.promptContextUsageTree ? zA(e.promptContextUsageTree, t, r) : void 0
        });
      }
      function KA(e, t) {
        return {
          usedTokens: 0,
          maxTokens: 0,
          breakdown: void 0,
          promptContextUsageTree: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function VA(e, t) {
        return {
          _privacyMode: t,
          content: void 0 !== e.content ? (0, n.Yz)(e.content, n.po.CODE, "content", t) : void 0,
          initialContent: void 0 !== e.initialContent ? (0, n.Yz)(e.initialContent, n.po.CODE, "initial_content", t) : void 0
        };
      }
      function YA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.rhc({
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
      function ZA(e, t) {
        return {
          _privacyMode: t,
          completedTurnCountCapped: e.completedTurnCountCapped,
          lastCompletedTurnTimestampMs: e.lastCompletedTurnTimestampMs
        };
      }
      function QA(e, t, r) {
        return new SC.iDt({
          completedTurnCountCapped: e.completedTurnCountCapped,
          lastCompletedTurnTimestampMs: e.lastCompletedTurnTimestampMs
        });
      }
      function XA(e, t) {
        return {
          _privacyMode: t,
          step: (0, n.cZ)(e.step, n.po.CODE, "step", t),
          messageIndex: e.messageIndex
        };
      }
      function eJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.NH9({
          step: e.step.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageIndex: e.messageIndex
        });
      }
      function tJ(e, t) {
        return {
          _privacyMode: t,
          history: e.history.map(e => XA(e, t)),
          finalSummary: void 0 !== e.finalSummary ? (0, n.cZ)(e.finalSummary, n.po.CODE, "final_summary", t) : void 0,
          completedSubtitle: void 0 !== e.completedSubtitle ? (0, n.cZ)(e.completedSubtitle, n.po.CODE, "completed_subtitle", t) : void 0
        };
      }
      function rJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.RCW({
          history: e.history.map(e => eJ(e, t, r)),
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
      function nJ(e, t) {
        return {
          _privacyMode: t,
          conversationState: void 0 !== e.conversationState ? aJ(e.conversationState, t) : void 0,
          createdTimestampMs: e.createdTimestampMs,
          lastUsedTimestampMs: e.lastUsedTimestampMs,
          subagentType: void 0 !== e.subagentType ? Dw(e.subagentType, t) : void 0,
          modelId: e.modelId,
          environment: e.environment,
          cloudSubagent: void 0 !== e.cloudSubagent ? oJ(e.cloudSubagent, t) : void 0,
          firstClassBcId: e.firstClassBcId,
          cloudRequestedEnvironmentBuildId: e.cloudRequestedEnvironmentBuildId,
          machine: void 0 !== e.machine ? xC(e.machine, t) : void 0
        };
      }
      function sJ(e, t, r) {
        return new SC.aK_({
          conversationState: void 0 !== e.conversationState ? cJ(e.conversationState, t, r) : void 0,
          createdTimestampMs: e.createdTimestampMs,
          lastUsedTimestampMs: e.lastUsedTimestampMs,
          subagentType: void 0 !== e.subagentType ? Uw(e.subagentType, t, r) : void 0,
          modelId: e.modelId,
          environment: e.environment,
          cloudSubagent: void 0 !== e.cloudSubagent ? iJ(e.cloudSubagent, t, r) : void 0,
          firstClassBcId: e.firstClassBcId,
          cloudRequestedEnvironmentBuildId: e.cloudRequestedEnvironmentBuildId,
          machine: void 0 !== e.machine ? CC(e.machine, t, r) : void 0
        });
      }
      function oJ(e, t) {
        return {
          _privacyMode: t,
          bcId: e.bcId,
          transcriptPath: void 0 !== e.transcriptPath ? (0, n.cZ)(e.transcriptPath, n.po.PATH, "transcript_path", t) : void 0
        };
      }
      function iJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.AMN({
          bcId: e.bcId,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function aJ(e, t) {
        return {
          _privacyMode: t,
          rootPromptMessagesJson: e.rootPromptMessagesJson,
          turns: e.turns,
          todos: e.todos,
          pendingToolCalls: e.pendingToolCalls.map(e => (0, n.cZ)(e, n.po.CODE, "pending_tool_calls", t)),
          tokenDetails: void 0 !== e.tokenDetails ? HA(e.tokenDetails, t) : void 0,
          summary: e.summary,
          plan: e.plan,
          previousWorkspaceUris: e.previousWorkspaceUris.map(e => (0, n.cZ)(e, n.po.PATH, "previous_workspace_uris", t)),
          mode: e.mode,
          summaryArchive: e.summaryArchive,
          fileStates: new Map(Object.entries(e.fileStates).map(([e, r]) => [(0, n.cZ)(e, n.po.PATH, "file_states", t), r])),
          fileStatesV2: new Map(Object.entries(e.fileStatesV2).map(([e, r]) => [(0, n.cZ)(e, n.po.PATH, "file_states_v2", t), VA(r, t)])),
          summaryArchives: e.summaryArchives,
          turnTimings: e.turnTimings.map(e => function (e, t) {
            return {
              _privacyMode: t,
              durationMs: e.durationMs,
              timestampMs: e.timestampMs
            };
          }(e, t)),
          subagentStates: new Map(Object.entries(e.subagentStates).map(([e, r]) => [e, nJ(r, t)])),
          selfSummaryCount: e.selfSummaryCount,
          readPaths: e.readPaths.map(e => (0, n.cZ)(e, n.po.PATH, "read_paths", t)),
          activeBranchName: e.activeBranchName,
          plans: new Map(Object.entries(e.plans).map(([e, r]) => [e, AA(r, t)])),
          trackedGitRepoBranches: e.trackedGitRepoBranches.map(e => function (e, t) {
            return {
              _privacyMode: t,
              repoPath: (0, n.cZ)(e.repoPath, n.po.PATH, "repo_path", t),
              branchName: e.branchName
            };
          }(e, t)),
          agentType: e.agentType,
          communicateUpdateHistory: e.communicateUpdateHistory.map(e => XA(e, t)),
          subagentThreads: new Map(Object.entries(e.subagentThreads)),
          communicateUpdateFinalSummary: void 0 !== e.communicateUpdateFinalSummary ? (0, n.cZ)(e.communicateUpdateFinalSummary, n.po.CODE, "communicate_update_final_summary", t) : void 0,
          communicateUpdateCompletedSubtitle: void 0 !== e.communicateUpdateCompletedSubtitle ? (0, n.cZ)(e.communicateUpdateCompletedSubtitle, n.po.CODE, "communicate_update_completed_subtitle", t) : void 0,
          communicateUpdateStatesByParentToolCallId: new Map(Object.entries(e.communicateUpdateStatesByParentToolCallId).map(([e, r]) => [e, tJ(r, t)])),
          subagentRunsByParentToolCallId: new Map(Object.entries(e.subagentRunsByParentToolCallId).map(([e, r]) => [e, qT(r, t)])),
          conversationStartedTimestampMs: e.conversationStartedTimestampMs,
          conversationStartedTimeZone: e.conversationStartedTimeZone,
          subagentStateRefs: new Map(Object.entries(e.subagentStateRefs)),
          goalState: void 0 !== e.goalState ? RA(e.goalState, t) : void 0,
          isRootProjectConversation: e.isRootProjectConversation,
          completedAskQuestionToolCallIds: e.completedAskQuestionToolCallIds,
          durableSkillBlocks: e.durableSkillBlocks.map(e => (0, n.cZ)(e, n.po.CODE, "durable_skill_blocks", t)),
          durableCustomModeId: void 0 !== e.durableCustomModeId ? (0, n.cZ)(e.durableCustomModeId, n.po.PATH, "durable_custom_mode_id", t) : void 0,
          messageCountAtLastCompaction: e.messageCountAtLastCompaction,
          recentUserMessageIds: e.recentUserMessageIds,
          recentUserMessageIdsOlderTurnCount: e.recentUserMessageIdsOlderTurnCount,
          turnTelemetry: void 0 !== e.turnTelemetry ? ZA(e.turnTelemetry, t) : void 0,
          mentionedAgentIds: e.mentionedAgentIds
        };
      }
      function cJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.Y9z({
          rootPromptMessagesJson: e.rootPromptMessagesJson.map(e => e),
          turns: e.turns.map(e => e),
          todos: e.todos.map(e => e),
          pendingToolCalls: e.pendingToolCalls.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          tokenDetails: void 0 !== e.tokenDetails ? WA(e.tokenDetails, t, r) : void 0,
          summary: void 0 !== e.summary ? e.summary : void 0,
          plan: void 0 !== e.plan ? e.plan : void 0,
          previousWorkspaceUris: e.previousWorkspaceUris.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          mode: e.mode,
          summaryArchive: void 0 !== e.summaryArchive ? e.summaryArchive : void 0,
          fileStates: Object.fromEntries(Array.from(e.fileStates.entries()).map(([e, r]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), r])),
          fileStatesV2: Object.fromEntries(Array.from(e.fileStatesV2.entries()).map(([e, o]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), YA(o, t, r)])),
          summaryArchives: e.summaryArchives.map(e => e),
          turnTimings: e.turnTimings.map(e => function (e) {
            return new SC.H3V({
              durationMs: e.durationMs,
              timestampMs: e.timestampMs
            });
          }(e)),
          subagentStates: Object.fromEntries(Array.from(e.subagentStates.entries()).map(([e, n]) => [e, sJ(n, t, r)])),
          selfSummaryCount: e.selfSummaryCount,
          readPaths: e.readPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          activeBranchName: e.activeBranchName,
          plans: Object.fromEntries(Array.from(e.plans.entries()).map(([e, n]) => [e, JA(n, t, r)])),
          trackedGitRepoBranches: e.trackedGitRepoBranches.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new SC.FRJ({
              repoPath: e.repoPath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              branchName: e.branchName
            });
          }(e, t, r)),
          agentType: e.agentType,
          communicateUpdateHistory: e.communicateUpdateHistory.map(e => eJ(e, t, r)),
          subagentThreads: Object.fromEntries(e.subagentThreads.entries()),
          communicateUpdateFinalSummary: e.communicateUpdateFinalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          communicateUpdateCompletedSubtitle: e.communicateUpdateCompletedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          communicateUpdateStatesByParentToolCallId: Object.fromEntries(Array.from(e.communicateUpdateStatesByParentToolCallId.entries()).map(([e, n]) => [e, rJ(n, t, r)])),
          subagentRunsByParentToolCallId: Object.fromEntries(Array.from(e.subagentRunsByParentToolCallId.entries()).map(([e, n]) => [e, OT(n, t, r)])),
          conversationStartedTimestampMs: e.conversationStartedTimestampMs,
          conversationStartedTimeZone: e.conversationStartedTimeZone,
          subagentStateRefs: Object.fromEntries(Array.from(e.subagentStateRefs.entries()).map(([e, t]) => [e, t])),
          goalState: void 0 !== e.goalState ? BA(e.goalState, t, r) : void 0,
          isRootProjectConversation: e.isRootProjectConversation,
          completedAskQuestionToolCallIds: e.completedAskQuestionToolCallIds,
          durableSkillBlocks: e.durableSkillBlocks.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          durableCustomModeId: e.durableCustomModeId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageCountAtLastCompaction: e.messageCountAtLastCompaction,
          recentUserMessageIds: e.recentUserMessageIds,
          recentUserMessageIdsOlderTurnCount: e.recentUserMessageIdsOlderTurnCount,
          turnTelemetry: void 0 !== e.turnTelemetry ? QA(e.turnTelemetry) : void 0,
          mentionedAgentIds: e.mentionedAgentIds
        });
      }
      function lJ(e, t) {
        return {
          _privacyMode: t,
          text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
          isServerNotice: e.isServerNotice
        };
      }
      function uJ(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new SC.PtE({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isServerNotice: e.isServerNotice
        });
      }
      function dJ(e, t) {
        return {
          _privacyMode: t,
          displayName: e.displayName
        };
      }
      function pJ(e, t, r) {
        return new SC.IQS({
          displayName: e.displayName
        });
      }
      function mJ(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? iT(e.toolCall, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function hJ(e, t, r) {
        return new SC.xuG({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? cT(e.toolCall, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function fJ(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? iT(e.toolCall, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function gJ(e, t, r) {
        return new SC.LLS({
          callId: e.callId,
          toolCall: void 0 !== e.toolCall ? cT(e.toolCall, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }
      function yJ(e, t) {
        return {
          _privacyMode: t,
          callId: e.callId,
          toolCallDelta: void 0 !== e.toolCallDelta ? bT(e.toolCallDelta, t) : void 0,
          modelCallId: e.modelCallId
        };
      }
      function wJ(e, t, r) {
        return new SC.I0n({
          callId: e.callId,
          toolCallDelta: void 0 !== e.toolCallDelta ? kT(e.toolCallDelta, t, r) : void 0,
          modelCallId: e.modelCallId
        });
      }