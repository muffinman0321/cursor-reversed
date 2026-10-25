class ft extends ve {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ft, e, t);
        }
        static $() {
          return ["ConversationHistoryMessage|1 user #0 message|2 assistant #1 message|3 tool #2 message", gt, _t, xt];
        }
      }
      class gt extends ve {
        constructor(e) {
          super(), this.content = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gt, e, t);
        }
        static $() {
          return ["ConversationHistoryUserMessage|1 content #0*", yt];
        }
      }
      class yt extends ve {
        constructor(e) {
          super(), this.content = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yt, e, t);
        }
        static $() {
          return ["ConversationHistoryUserContent|1 text #0 content|2 image #1 content", wt, vt];
        }
      }
      class wt extends ve {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wt, e, t);
        }
        static $() {
          return ["ConversationHistoryTextContent|1 text 9"];
        }
      }
      class vt extends ve {
        constructor(e) {
          super(), this.data = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vt, e, t);
        }
        static $() {
          return ["ConversationHistoryImageContent|1 data 9|2 mime_type 9?"];
        }
      }
      class _t extends ve {
        constructor(e) {
          super(), this.content = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_t, e, t);
        }
        static $() {
          return ["ConversationHistoryAssistantMessage|1 content #0*", bt];
        }
      }
      class bt extends ve {
        constructor(e) {
          super(), this.content = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bt, e, t);
        }
        static $() {
          return ["ConversationHistoryAssistantContent|1 text #0 content|2 reasoning #1 content|3 redacted_reasoning #2 content|4 tool_call #3 content", wt, St, kt, It];
        }
      }
      class St extends ve {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new St().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new St().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new St().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(St, e, t);
        }
        static $() {
          return ["ConversationHistoryReasoningContent|1 text 9|2 signature 9?"];
        }
      }
      class kt extends ve {
        constructor(e) {
          super(), this.data = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kt, e, t);
        }
        static $() {
          return ["ConversationHistoryRedactedReasoningContent|1 data 9"];
        }
      }
      class It extends ve {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.argsJson = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new It().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new It().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new It().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(It, e, t);
        }
        static $() {
          return ["ConversationHistoryToolCall|1 tool_call_id 9|2 tool_name 9|3 args_json 9"];
        }
      }
      class xt extends ve {
        constructor(e) {
          super(), this.toolCallId = "", this.toolName = "", this.content = [], this.hookAdditionalContexts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xt, e, t);
        }
        static $() {
          return ["ConversationHistoryToolMessage|1 tool_call_id 9|2 tool_name 9|3 content #0*|4 is_error 8?|5 hook_additional_contexts #1*", Et, ue.C];
        }
      }
      class Et extends ve {
        constructor(e) {
          super(), this.content = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Et, e, t);
        }
        static $() {
          return ["ConversationHistoryToolResultContent|1 text #0 content|2 image #1 content", wt, vt];
        }
      }
      class Ct extends ve {
        constructor(e) {
          super(), this.prependUserMessages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ct, e, t);
        }
        static $() {
          return ["UserMessageAction|1 user_message #0|2 request_context #1|3 send_to_interaction_listener 8?|4 prepend_user_messages #0*|6 interrupted_pending_tool_call_resolutions #2?|7 conversation_history #3?|8 trailing_conversation_history #3?", sr, de.bb, mt, ht];
        }
      }
      class Tt extends ve {
        constructor(e) {
          super(), this.notifications = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tt, e, t);
        }
        static $() {
          return ["SubscriptionNotificationAction|1 notifications #0*|2 request_context #1|3 send_to_interaction_listener 8?", sr, de.bb];
        }
      }
      class Pt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pt, e, t);
        }
        static $() {
          return ["GoalContinuationAction"];
        }
      }
      class At extends ve {
        constructor(e) {
          super(), this.injectionId = "", this.expectedRunId = "", this.payload = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new At().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new At().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new At().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(At, e, t);
        }
        static $() {
          return ["InjectContextAction|1 injection_id 9|2 expected_run_id 9|3 user_context #0 payload|4 system_context #1 payload", Jt, Rt];
        }
      }
      class Jt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jt, e, t);
        }
        static $() {
          return ["UserContextInjection|1 user_message #0|2 request_context #1", sr, de.bb];
        }
      }
      class Rt extends ve {
        constructor(e) {
          super(), this.producer = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rt, e, t);
        }
        static $() {
          return ["SystemContextInjection|1 producer 9|2 content 9"];
        }
      }
      class Bt extends ve {
        constructor(e) {
          super(), this.state = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bt, e, t);
        }
        static $() {
          return ["ContextInjectionState|1 queued #0 state|2 delivered #1 state|3 queued_for_next_turn #2 state|4 cancelled #3 state|5 rejected #4 state", Mt, qt, Ot, Dt, Nt];
        }
      }
      class Mt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mt, e, t);
        }
        static $() {
          return ["ContextInjectionQueued"];
        }
      }
      class qt extends ve {
        constructor(e) {
          super(), this.step = 0, this.deliveryBatchId = "", this.deliveredAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qt, e, t);
        }
        static $() {
          return ["ContextInjectionDelivered|1 step 5|2 delivery_batch_id 9|3 delivered_at_ms 3"];
        }
      }
      class Ot extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ot, e, t);
        }
        static $() {
          return ["ContextInjectionQueuedForNextTurn"];
        }
      }
      class Dt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dt, e, t);
        }
        static $() {
          return ["ContextInjectionCancelled"];
        }
      }
      class Nt extends ve {
        constructor(e) {
          super(), this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nt, e, t);
        }
        static $() {
          return ["ContextInjectionRejected|1 reason 9"];
        }
      }
      class Ut extends ve {
        constructor(e) {
          super(), this.id = "", this.label = "", this.source = Ee.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ut, e, t);
        }
        static $() {
          return ["SubmittedCustomMode|1 id 9|2 label 9|5 source #0|6 source_path 9?|7 source_hash 9?|10 managed_skill_id 9?|11 plugin_id 9?|12 plugin_snapshot_token 9?", Ee];
        }
      }
      class Ft extends ve {
        constructor(e) {
          super(), this.id = "", this.label = "", this.source = Ee.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ft, e, t);
        }
        static $() {
          return ["CustomModeDescriptor|1 id 9|2 label 9|3 description 9?|4 icon 9?|5 color 9?|6 source #0|7 source_path 9?|8 source_hash 9?|9 managed_skill_id 9?|10 plugin_id 9?|11 plugin_snapshot_token 9?", Ee];
        }
      }
      class $t extends ve {
        constructor(e) {
          super(), this.id = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($t, e, t);
        }
        static $() {
          return ["SubmittedExitedCustomMode|1 id 9|2 label 9"];
        }
      }
      class Lt extends ve {
        constructor(e) {
          super(), this.nextMode = _e.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lt, e, t);
        }
        static $() {
          return ["CustomModeExitIntent|1 next_mode #0|2 exited_mode #1", _e, $t];
        }
      }
      class jt extends ve {
        constructor(e) {
          super(), this.intent = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jt, e, t);
        }
        static $() {
          return ["CustomModeIntent|1 enter #0 intent|2 exit #1 intent", Ut, Lt];
        }
      }
      class Gt extends ve {
        constructor(e) {
          super(), this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gt, e, t);
        }
        static $() {
          return ["CancelAction|1 reason 9|3 interrupted_pending_tool_call_resolutions #0?", mt];
        }
      }
      class zt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zt, e, t);
        }
        static $() {
          return ["ResumeAction|2 request_context #0", de.bb];
        }
      }
      class Ht extends ve {
        constructor(e) {
          super(), this.originalToolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ht, e, t);
        }
        static $() {
          return ["AsyncAskQuestionCompletionAction|1 original_tool_call_id 9|2 original_args #0|3 result #1|4 request_context #2", _.ju, _.tz, de.bb];
        }
      }
      class Wt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wt, e, t);
        }
        static $() {
          return ["SummarizeAction"];
        }
      }
      class Kt extends ve {
        constructor(e) {
          super(), this.execId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kt, e, t);
        }
        static $() {
          return ["ShellCommandAction|1 shell_command #0|2 exec_id 9", ur];
        }
      }
      class Vt extends ve {
        constructor(e) {
          super(), this.isSpec = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vt, e, t);
        }
        static $() {
          return ["StartPlanAction|1 user_message #0|2 request_context #1|3 is_spec 8", sr, de.bb];
        }
      }
      class Yt extends ve {
        constructor(e) {
          super(), this.executionMode = _e.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yt, e, t);
        }
        static $() {
          return ["ExecutePlanAction|1 request_context #0|2 plan #1?|3 plan_file_uri 9?|4 plan_file_content 9?|5 execution_mode #2|6 kickoff_message_id 9?|7 plan_id 9?|8 plan_file_path 9?", de.bb, mr, _e];
        }
      }
      class Zt extends ve {
        constructor(e) {
          super(), this.interactionId = "", this.skippedQuestionIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zt, e, t);
        }
        static $() {
          return ["InteractionResponseMetadata|1 interaction_id 9|2 response #0?|3 skipped_question_ids 9*", Cn];
        }
      }
      class Qt extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qt, e, t);
        }
        static $() {
          return ["SubscriptionEventDisplay|1 display_label 9?|2 resource_url 9?|3 subscription_id 9?"];
        }
      }
      class Xt extends ve {
        constructor(e) {
          super(), this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xt, e, t);
        }
        static $() {
          return ["UserDisplayInfo|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
        }
      }
      class er extends ve {
        constructor(e) {
          super(), this.planId = "", this.planTitle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(er, e, t);
        }
        static $() {
          return ["ExecutePlanInfo|1 plan_id 9|2 plan_title 9"];
        }
      }
      class tr extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tr, e, t);
        }
        static $() {
          return ["ProjectDetails|1 name 9?|2 subagent #0?|3 side_chat #1?|4 init_description 9?", rr, nr];
        }
      }
      class rr extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rr, e, t);
        }
        static $() {
          return ["ProjectSubagentDetails|2 store_dir 9?"];
        }
      }
      class nr extends ve {
        constructor(e) {
          super(), this.storeDir = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nr, e, t);
        }
        static $() {
          return ["ProjectSideChatDetails|1 store_dir 9"];
        }
      }
      class sr extends ve {
        constructor(e) {
          super(), this.text = "", this.messageId = "", this.mode = _e.UNSPECIFIED, this.conversationStateBlobId = new Uint8Array(0), this.hookAdditionalContexts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sr, e, t);
        }
        static $() {
          return ["UserMessage|1 text 9|2 message_id 9|3 selected_context #0?|4 mode #1|5 is_simulated_msg 8?|6 best_of_n_group_id 9?|7 try_use_best_of_n_promotion 8?|8 rich_text 9?|9 simulated_msg_reason #2?|10 conversation_state_blob_id 12|11 subagent_system_reminder 9?|13 triggering_user_info #3?|14 execute_plan_info #4?|15 simulated_message_metadata #5?|16 prompt_reference_id 9?|17 thread_id 9?|18 text_blob_id 12?|19 rich_text_blob_id 12?|21 hook_additional_contexts #6*|22 custom_mode_intent #7?|23 project_details #8?|24 turn_steer 8?|25 started_at_ms 4?|26 completed_at_ms 4?|27 sent_by_agent_id 9?|28 sent_by_voice_call 8?|29 sender #9?|30 forked_context 9?|31 reply_to 9?", me.xv, _e, Ce, st, er, or, ue.C, jt, tr, ir];
        }
      }
      class or extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(or, e, t);
        }
        static $() {
          return ["UserMessage.SimulatedMessageMetadata|1 title 9?|2 task_id 9?|3 fsd_finding_action 9?|4 url 9?|5 subscription_source #0?|6 subscription_event_display #1?|7 interaction_response #2?", Te, Qt, Zt];
        }
      }
      class ir extends ve {
        constructor(e) {
          super(), this.kind = ar.UNSPECIFIED, this.id = "", this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ir, e, t);
        }
        static $() {
          return ["MessageSender|1 kind #0|2 id 9|3 display_name 9", ar];
        }
      }
      var ar = (0, ye.QT)(n.proto3, we, "MessageSender.Kind", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "VOICE_CALL"], [3, "MAIN_BOT"], [4, "PROJECT"]], 1);
      class cr extends ve {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cr, e, t);
        }
        static $() {
          return ["AssistantMessage|1 text 9|2 started_at_ms 4?|3 completed_at_ms 4?"];
        }
      }
      class lr extends ve {
        constructor(e) {
          super(), this.text = "", this.durationMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lr, e, t);
        }
        static $() {
          return ["ThinkingMessage|1 text 9|2 duration_ms 13|3 started_at_ms 4?|4 completed_at_ms 4?"];
        }
      }
      class ur extends ve {
        constructor(e) {
          super(), this.command = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ur, e, t);
        }
        static $() {
          return ["ShellCommand|1 command 9"];
        }
      }
      class dr extends ve {
        constructor(e) {
          super(), this.stdout = "", this.stderr = "", this.exitCode = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dr, e, t);
        }
        static $() {
          return ["ShellOutput|1 stdout 9|2 stderr 9|3 exit_code 5"];
        }
      }
      class pr extends ve {
        constructor(e) {
          super(), this.turn = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pr, e, t);
        }
        static $() {
          return ["ConversationTurn|1 agent_conversation_turn #0 turn|2 shell_conversation_turn #1 turn", yr, _r];
        }
      }
      class mr extends ve {
        constructor(e) {
          super(), this.plan = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mr, e, t);
        }
        static $() {
          return ["ConversationPlan|1 plan 9"];
        }
      }
      class hr extends ve {
        constructor(e) {
          super(), this.id = "", this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hr, e, t);
        }
        static $() {
          return ["PlanRegistryEntry|1 id 9|2 path 9"];
        }
      }
      class fr extends ve {
        constructor(e) {
          super(), this.conversationId = "", this.goalId = "", this.objective = "", this.status = ne.O4.UNSPECIFIED, this.idleContinuationsWithoutToolCalls = 0, this.continuationCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fr, e, t);
        }
        static $() {
          return ["GoalState|1 conversation_id 9|2 goal_id 9|3 objective 9|4 status #0|5 idle_continuations_without_tool_calls 13|6 active_duration_ms 4?|7 last_accrued_at_ms 4?|8 continuation_count 13|9 agent_session_id 9?|11 context_tokens_added 3?", ne.O4];
        }
      }
      class gr extends ve {
        constructor(e) {
          super(), this.turn = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gr, e, t);
        }
        static $() {
          return ["ConversationTurnStructure|1 agent_conversation_turn #0 turn|2 shell_conversation_turn #1 turn", wr, br];
        }
      }