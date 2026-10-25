class hn extends ve {
        constructor(e) {
          super(), this.id = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hn, e, t);
        }
        static $() {
          return ["FeedbackRequestCategory|1 id 9|2 label 9"];
        }
      }
      class fn extends ve {
        constructor(e) {
          super(), this.id = "", this.prompt = "", this.categories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fn, e, t);
        }
        static $() {
          return ["FeedbackRequestCategoryGroup|1 id 9|2 prompt 9|3 categories #0*", hn];
        }
      }
      class gn extends ve {
        constructor(e) {
          super(), this.requestId = "", this.categories = [], this.categoryGroups = [], this.showFormImmediately = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gn, e, t);
        }
        static $() {
          return ["FeedbackRequestUpdate|1 request_id 9|2 canonical_model_name 9?|3 categories #0*|4 category_groups #1*|5 show_form_immediately 8|6 title 9?|7 negative_title 9?|8 comment_placeholder 9?", hn, fn];
        }
      }
      class yn extends ve {
        constructor(e) {
          super(), this.displayOrder = Ae.UNSPECIFIED, this.parentInvocationId = "", this.alternateInvocationId = "", this.parentResponse = "", this.comparisonConfigId = "", this.alternateModelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yn, e, t);
        }
        static $() {
          return ["ResponseComparisonStarted|1 display_order #0|2 parent_invocation_id 9|3 alternate_invocation_id 9|4 parent_response 9|5 comparison_config_id 9|6 alternate_model_id 9", Ae];
        }
      }
      class wn extends ve {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wn, e, t);
        }
        static $() {
          return ["ResponseComparisonTextDelta|1 text 9"];
        }
      }
      class vn extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vn, e, t);
        }
        static $() {
          return ["ResponseComparisonCompleted"];
        }
      }
      class _n extends ve {
        constructor(e) {
          super(), this.reason = Je.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_n, e, t);
        }
        static $() {
          return ["ResponseComparisonSkipped|1 reason #0", Je];
        }
      }
      class bn extends ve {
        constructor(e) {
          super(), this.comparisonId = "", this.event = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bn, e, t);
        }
        static $() {
          return ["ResponseComparisonUpdate|1 comparison_id 9|2 started #0 event|3 text_delta #1 event|4 completed #2 event|5 skipped #3 event", yn, wn, vn, _n];
        }
      }
      class Sn extends ve {
        constructor(e) {
          super(), this.message = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sn, e, t);
        }
        static $() {
          return ["InteractionUpdate|1 text_delta #0 message|7 partial_tool_call #1 message|15 tool_call_delta #2 message|2 tool_call_started #3 message|3 tool_call_completed #4 message|4 thinking_delta #5 message|5 thinking_completed #6 message|6 user_message_appended #7 message|8 token_delta #8 message|9 summary #9 message|10 summary_started #10 message|11 summary_completed #11 message|12 shell_output_delta #12 message|13 heartbeat #13 message|14 turn_ended #14 message|16 step_started #15 message|17 step_completed #16 message|27 tool_requests_listed #17 message|19 post_request_prompt #18 message|20 active_branch_change #19 message|21 feedback_request #20 message|22 response_comparison #21 message|23 context_injection_state #22 message|24 routed_model #23 message|26 grok_bot_nudge #24 message|25 message_started_at_ms 4?", Wr, Qr, Zr, Vr, Yr, Xr, en, ln, tn, rn, nn, on, an, sn, cn, un, pn, dn, In, mn, gn, bn, kn, Kr, xn];
        }
      }
      class kn extends ve {
        constructor(e) {
          super(), this.injectionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kn, e, t);
        }
        static $() {
          return ["ContextInjectionStateUpdate|1 injection_id 9|2 state #0", Bt];
        }
      }
      class In extends ve {
        constructor(e) {
          super(), this.title = "", this.message = "", this.buttonLabel = "", this.buttonUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new In().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new In().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new In().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(In, e, t);
        }
        static $() {
          return ["PostRequestPromptUpdate|1 title 9|2 message 9|3 button_label 9|4 button_url 9"];
        }
      }
      class xn extends ve {
        constructor(e) {
          super(), this.job = "", this.description = "", this.showNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xn, e, t);
        }
        static $() {
          return ["GrokBotNudgeUpdate|1 job 9|2 description 9|3 show_number 13"];
        }
      }
      class En extends ve {
        constructor(e) {
          super(), this.id = 0, this.query = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new En().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new En().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new En().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(En, e, t);
        }
        static $() {
          return ["InteractionQuery|1 id 13|2 web_search_request_query #0 query|3 ask_question_interaction_query #1 query|4 switch_mode_request_query #2 query|7 create_plan_request_query #3 query|8 setup_vm_environment_args #4 query|9 web_fetch_request_query #5 query|10 pr_management_request_query #6 query|11 mcp_auth_request_query #7 query|12 generate_image_request_query #8 query|13 replace_env_args #9 query|14 connect_scm_request_query #10 query", y.KL, Tn, S.Nc, g.vR, T.BI, J.Un, M.DY, q.uL, k.Uj, L.TO, te.$1];
        }
      }
      class Cn extends ve {
        constructor(e) {
          super(), this.id = 0, this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cn, e, t);
        }
        static $() {
          return ["InteractionResponse|1 id 13|2 web_search_request_response #0 result|3 ask_question_interaction_response #1 result|4 switch_mode_request_response #2 result|7 create_plan_request_response #3 result|8 setup_vm_environment_result #4 result|9 web_fetch_request_response #5 result|10 pr_management_result #6 result|11 mcp_auth_request_response #7 result|12 generate_image_request_response #8 result|13 replace_env_result #9 result|14 connect_scm_request_response #10 result", y.lI, Pn, S.w$, g.gz, T.r$, J.fS, M.HL, q.h, k.vW, L.dV, te.qG];
        }
      }
      class Tn extends ve {
        constructor(e) {
          super(), this.toolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tn, e, t);
        }
        static $() {
          return ["AskQuestionInteractionQuery|1 args #0|2 tool_call_id 9", _.ju];
        }
      }
      class Pn extends ve {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pn, e, t);
        }
        static $() {
          return ["AskQuestionInteractionResponse|1 result #0", _.tz];
        }
      }
      class An extends ve {
        constructor(e) {
          super(), this.description = "", this.prompt = "", this.subagentType = "", this.attachments = [], this.environment = s.dU.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new An().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new An().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new An().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(An, e, t);
        }
        static $() {
          return ["TaskToolCallArgsProto|1 description 9|2 prompt 9|3 model 9?|4 subagent_type 9|5 resume 9?|6 readonly 8?|7 run_in_background 8?|8 attachments 9*|9 environment #0|10 cloud_base_branch 9?|11 cloud_requested_environment_build_id 9?|12 machine #1?|13 interrupt 8?", s.dU, Be];
        }
      }
      class Jn extends ve {
        constructor(e) {
          super(), this.credentials = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jn, e, t);
        }
        static $() {
          return ["SubagentCredentials|1 api_key_credentials #0 credentials|2 azure_credentials #1 credentials|3 bedrock_credentials #2 credentials", he.G0, he.ih, he.R4];
        }
      }
      class Rn extends ve {
        constructor(e) {
          super(), this.resolved = !1, this.inlineMcpConfigBlobId = new Uint8Array(0), this.teamMcpServerNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rn, e, t);
        }
        static $() {
          return ["CloudSubagentInheritedContext|1 automation_run_bc_id 9?|3 inline_mcp_config_json 9?|4 resolved 8|5 inline_mcp_config_blob_id 12|6 team_mcp_server_names 9*"];
        }
      }
      class Bn extends ve {
        constructor(e) {
          super(), this.subagentId = "", this.subagentTypeName = "", this.analyticsSubagentType = "", this.resolvedModelId = "", this.effectiveReadonly = !1, this.useAskModeForSubagent = !1, this.initialTurnsCount = 0, this.subagentRequestId = "", this.toolCallId = "", this.isResume = !1, this.taskPrompt = "", this.taskDescription = "", this.parentModelName = "", this.enableExecuteHookExec = !1, this.configuredSteps = [], this.readonlyShellEnabled = !1, this.toolName = "", this.resolvedModelParameters = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bn, e, t);
        }
        static $() {
          return ["PreparedTaskSubagent|1 subagent_id 9|2 subagent_type_name 9|3 subagent_type #0|4 analytics_subagent_type 9|5 resolved_model_id 9|6 effective_readonly 8|7 use_ask_mode_for_subagent 8|8 conversation_state #1|9 initial_action #2|10 initial_turns_count 13|11 subagent_request_id 9|12 tool_call_id 9|13 is_resume 8|14 parent_request_id 9?|15 root_parent_request_id 9?|16 task_prompt 9|17 task_description 9|18 selected_context #3?|19 plugin 9?|20 marketplace 9?|21 parent_model_name 9|22 raw_args #4|23 subagent_credentials #5|25 result_suffix 9?|26 enable_execute_hook_exec 8|27 configured_steps 9*|28 readonly_shell_enabled 8|29 tool_name 9|30 prepared_timestamp_unix_ms 3?|31 plugin_id 9?|32 marketplace_id 9?|33 subagent_source 9?|34 cloud_subagent_bc_id 9?|35 provider_tool_name 9?|36 inherited_context #6?|37 usage_uuid 9?|38 resolved_model_parameters #7*", s._L, Fr, nt, me.xv, An, Jn, Rn, he.SR];
        }
      }