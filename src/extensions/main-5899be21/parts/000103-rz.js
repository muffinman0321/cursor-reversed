class rz extends XG {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rz, t, r);
      }
      static $() {
        return ["ModelSelectionSnapshot.ModelParameterValue|1 id 9|2 value 9"];
      }
    }
    class ez extends XG {
      constructor(t) {
        super(), this.feature = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ez().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ez().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ez().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ez, t, r);
      }
      static $() {
        return ["UsageEventDetails|1 chat #0 feature|2 context_chat #1 feature|3 cmd_k #2 feature|4 terminal_cmd_k #3 feature|5 ai_review_accepted_comment #4 feature|6 interpreter_chat #5 feature|7 slash_edit #6 feature|8 composer #7 feature|9 fast_apply #8 feature|10 warm_composer #9 feature|11 bug_finder_trigger_v1 #10 feature|12 tool_call_composer #11 feature|14 bug_bot #12 feature|15 prompt_hook #13 feature|20 agent_sdk_managed #14?|13 override_num_requests_counted 5?|16 override_num_requests_counted_millis 5?|17 routed_model 9?|18 requested_model_selection #15?|19 effective_model_selection #15?", oz, mz, dz, fz, pz, hz, gz, uz, az, lz, sz, cz, iz, nz, _z, tz];
      }
    }
    class nz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nz, t, r);
      }
      static $() {
        return ["UsageEventDetails.PromptHook|1 model_intent 9|2 token_usage #0?|3 max_mode 8?|4 is_token_based_call 8?", Jz];
      }
    }
    class sz extends XG {
      constructor(t) {
        super(), this.inBackgroundSubsidized = !1, this.costCents = 0, this.isFast = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sz, t, r);
      }
      static $() {
        return ["UsageEventDetails.BugFinderTriggerV1|1 in_background_subsidized 8|2 cost_cents 5|3 is_fast 8"];
      }
    }
    class iz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", this.isTokenBasedCall = !1, this.maxMode = !1, this.discount = {
          case: void 0
        }, this.billingMode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iz, t, r);
      }
      static $() {
        return ["UsageEventDetails.BugBot|1 model_intent 9|2 token_usage #0|3 is_token_based_call 8|4 max_mode 8|5 no_discount #1 discount|6 free #1 discount|7 billing_mode 9", Jz, a.Empty];
      }
    }
    class oz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oz, t, r);
      }
      static $() {
        return ["UsageEventDetails.Chat|1 model_intent 9|2 override_num_requests_counted 5?|3 is_token_based_call 8?|4 token_usage #0?|5 max_mode 8?", Jz];
      }
    }
    class az extends XG {
      constructor(t) {
        super(), this.isOptimistic = !1, this.willingToPayExtraForSpeed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new az().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new az().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new az().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(az, t, r);
      }
      static $() {
        return ["UsageEventDetails.FastApply|1 is_optimistic 8|2 willing_to_pay_extra_for_speed 8"];
      }
    }
    class uz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uz, t, r);
      }
      static $() {
        return ["UsageEventDetails.Composer|1 model_intent 9|2 override_num_requests_counted 5?|3 is_headless 8?|4 is_token_based_call 8?|5 token_usage #0?|6 max_mode 8?", Jz];
      }
    }
    class cz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cz, t, r);
      }
      static $() {
        return ["UsageEventDetails.ToolCallComposer|1 model_intent 9|2 override_num_requests_counted 5?|3 is_headless 8?|4 is_token_based_call 8?|5 token_usage #0?|6 max_mode 8?", Jz];
      }
    }
    class lz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lz, t, r);
      }
      static $() {
        return ["UsageEventDetails.WarmComposer|1 model_intent 9|2 max_mode 8?"];
      }
    }
    class mz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mz, t, r);
      }
      static $() {
        return ["UsageEventDetails.ContextChat|1 model_intent 9|2 override_num_requests_counted 5?|3 is_token_based_call 8?|4 token_usage #0?|5 max_mode 8?", Jz];
      }
    }
    class dz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dz, t, r);
      }
      static $() {
        return ["UsageEventDetails.CmdK|1 model_intent 9|2 override_num_requests_counted 5?|3 is_token_based_call 8?|4 token_usage #0?|5 max_mode 8?", Jz];
      }
    }
    class fz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fz, t, r);
      }
      static $() {
        return ["UsageEventDetails.TerminalCmdK|1 model_intent 9|2 override_num_requests_counted 5?|3 is_token_based_call 8?|4 token_usage #0?|5 max_mode 8?", Jz];
      }
    }
    class pz extends XG {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pz, t, r);
      }
      static $() {
        return ["UsageEventDetails.AiReviewAcceptedComment"];
      }
    }
    class hz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hz, t, r);
      }
      static $() {
        return ["UsageEventDetails.InterpreterChat|1 model_intent 9|2 override_num_requests_counted 5?|3 is_token_based_call 8?|4 token_usage #0?|5 max_mode 8?", Jz];
      }
    }
    class gz extends XG {
      constructor(t) {
        super(), this.modelIntent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gz, t, r);
      }
      static $() {
        return ["UsageEventDetails.SlashEdit|1 model_intent 9|2 max_mode 8?"];
      }
    }
    class _z extends XG {
      constructor(t) {
        super(), this.managedType = "", this.applicationSlug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _z().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _z().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _z().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_z, t, r);
      }
      static $() {
        return ["UsageEventDetails.AgentSdkManagedProduct|1 managed_type 9|2 application_slug 9"];
      }
    }
    class yz extends XG {
      constructor(t) {
        super(), this.timestamp = a.protoInt64.zero, this.isSlow = !1, this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yz, t, r);
      }
      static $() {
        return ["UsageEvent|1 timestamp 3|2 details #0|3 subscription_product_id 9?|4 usage_price_id 9?|5 is_slow 8|6 status 9|7 owning_user 9?|8 owning_team 9?|9 price_cents 2?|10 team_membership_type 9?", ez];
      }
    }
    class wz extends XG {
      constructor(t) {
        super(), this.timestamp = a.protoInt64.zero, this.model = "", this.kind = ZG.UNSPECIFIED, this.maxMode = !1, this.requestsCosts = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wz, t, r);
      }
      static $() {
        return ["UsageEventDisplay|1 timestamp 3|2 model 9|3 kind #0|4 custom_subscription_name 9?|5 max_mode 8|6 requests_costs 2|7 usage_based_costs 9?|8 is_token_based_call 8?|9 token_usage #1?|10 owning_user 9?|11 owning_team 9?|12 user_email 9?|13 cursor_token_fee 2?|14 is_chargeable 8?|15 service_account_name 9?|16 service_account_id 9?|17 is_headless 8?|18 charged_cents 2?|19 cloud_agent_id 9?|20 automation_id 9?|21 automation_managed_type 9?|22 client_type 9?|23 conversation_id 9?|24 subscription_product_id 9?|25 pr_author 9?|26 repo 9?|27 pr_number 5?", ZG, Jz];
      }
    }
    class Jz extends XG {
      constructor(t) {
        super(), this.inputTokens = 0, this.outputTokens = 0, this.cacheWriteTokens = 0, this.cacheReadTokens = 0, this.totalCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jz, t, r);
      }
      static $() {
        return ["TokenUsage|1 input_tokens 5|2 output_tokens 5|3 cache_write_tokens 5|4 cache_read_tokens 5|5 total_cents 2|6 discount_percent_off 5?|7 enterprise_usage_discount_percent 2?"];
      }
    }
    const Sz = "aiserver.v1.";
    class Bz extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Sz;
      }
    }
    class qz extends Bz {
      constructor(t) {
        super(), this.interfaceRelativeWorkspacePath = "", this.interfaceLines = [], this.testLines = [], this.implementationLines = [], this.language = "", this.testingFramework = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qz, t, r);
      }
      static $() {
        return ["InterfaceAgentClientState|3 interface_relative_workspace_path 9|4 interface_lines 9*|5 test_relative_workspace_path 9?|10 test_lines 9*|6 implementation_relative_workspace_path 9?|7 implementation_lines 9*|8 language 9|9 testing_framework 9"];
      }
    }
    class bz extends Bz {
      constructor(t) {
        super(), this.validateConfiguration = vz.UNSPECIFIED, this.stubNewFunction = vz.UNSPECIFIED, this.verifySpec = vz.UNSPECIFIED, this.writeTestPlan = vz.UNSPECIFIED, this.writeTests = vz.UNSPECIFIED, this.writeImplementation = vz.UNSPECIFIED, this.implementNewFunction = vz.UNSPECIFIED, this.runTests = vz.UNSPECIFIED, this.validateConfigurationMessage = "", this.stubNewFunctionMessage = "", this.verifySpecMessage = "", this.writeTestPlanMessage = "", this.writeTestsMessage = "", this.writeImplementationMessage = "", this.implementNewFunctionMessage = "", this.runTestsMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bz, t, r);
      }
      static $() {
        return ["InterfaceAgentStatus|1 validate_configuration #0|2 stub_new_function #0|3 verify_spec #0|15 write_test_plan #0|4 write_tests #0|5 write_implementation #0|6 implement_new_function #0|7 run_tests #0|8 validate_configuration_message 9|9 stub_new_function_message 9|10 verify_spec_message 9|16 write_test_plan_message 9|11 write_tests_message 9|12 write_implementation_message 9|13 implement_new_function_message 9|14 run_tests_message 9", vz];
      }
    }
    var vz = (0, u.QT)(a.proto3, Sz, "InterfaceAgentStatus.Status", [[0, "UNSPECIFIED"], [1, "WAITING"], [2, "RUNNING"], [3, "SUCCESS"], [4, "FAILURE"]], 1);
    const kz = "aiserver.v1.";
    class Pz extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return kz;
      }
    }
    var Iz = (0, u.QT)(a.proto3, kz, "TaskListItemState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PAUSED"], [3, "NEEDS_INPUT"], [4, "DONE"]], 1),
      Tz = (0, u.QT)(a.proto3, kz, "InferenceHookTestOutcome", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "DENY"], [3, "URL_REJECTED"], [4, "PRIVATE_OR_INTERNAL_IP"], [5, "TIMEOUT"], [6, "TRANSPORT_ERROR"], [7, "NON_200_STATUS"], [8, "UNPARSEABLE_RESPONSE"], [9, "SIGNING_SECRET_REQUIRED"]], 1),
      xz = (0, u.QT)(a.proto3, kz, "AvailableModelsScope", [[0, "UNSPECIFIED"], [1, "USER_AVAILABLE"], [2, "AUTOMATIONS"], [3, "ADMIN_SETTINGS_ALL_APPLICATION_MODELS"]], 1),
      Ez = (0, u.QT)(a.proto3, kz, "CloudAgentEffortMode", [[0, "UNSPECIFIED"], [1, "STANDARD"], [2, "GRIND"]], 1),
      Rz = (0, u.QT)(a.proto3, kz, "TaskStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "PAUSED"], [3, "DONE"], [4, "NOT_STARTED"]], 1);
    class Cz extends Pz {
      constructor(t) {
        super(), this.inputText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cz, t, r);
      }
      static $() {
        return ["GetComposerAutocompleteRequest|1 input_text 9|2 composer_id 9?|3 context #0?", Az];
      }
    }
    class Uz extends Pz {
      constructor(t) {
        super(), this.suggestion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uz, t, r);
      }
      static $() {
        return ["GetComposerAutocompleteResponse|1 suggestion 9"];
      }
    }
    class Az extends Pz {
      constructor(t) {
        super(), this.cachedFiles = [], this.conversationMessages = [], this.firstUserMessages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Az().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Az().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Az().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Az, t, r);
      }
      static $() {
        return ["ComposerAutocompleteContext|1 current_file #0?|2 cached_files #1*|3 conversation_messages #2*|4 visible_viewport_text 9?|5 first_user_messages 9*", Oz, Nz, iN];
      }
    }
    class Oz extends Pz {
      constructor(t) {
        super(), this.relativePath = "", this.language = "", this.cursorLine = 0, this.fullContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oz, t, r);
      }
      static $() {
        return ["CurrentFileContext|1 relative_path 9|2 language 9|3 cursor_line 5|4 full_content 9"];
      }
    }
    class Nz extends Pz {
      constructor(t) {
        super(), this.relativePath = "", this.language = "", this.fullContent = "", this.lastViewedTimestamp = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nz, t, r);
      }
      static $() {
        return ["CachedFileContext|1 relative_path 9|2 language 9|3 full_content 9|4 last_viewed_timestamp 3"];
      }
    }
    class Mz extends Pz {
      constructor(t) {
        super(), this.text = "", this.reason = "", this.type = "", this.category = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mz, t, r);
      }
      static $() {
        return ["ChatSuggestionItem|1 text 9|2 reason 9|3 type 9|4 category 9"];
      }
    }
    class $z extends Pz {
      constructor(t) {
        super(), this.title = "", this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $z().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $z().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $z().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($z, t, r);
      }
      static $() {
        return ["RecentChat|1 title 9|2 timestamp 3?|3 summary 9?|4 messages #0*|5 todos 9?", Dz];
      }
    }
    class Dz extends Pz {
      constructor(t) {
        super(), this.role = "", this.text = "", this.context = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dz, t, r);
      }
      static $() {
        return ["RecentChatMessage|1 role 9|2 text 9|3 context 9"];
      }
    }
    class Fz extends Pz {
      constructor(t) {
        super(), this.recentChats = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fz, t, r);
      }
      static $() {
        return ["GetChatSuggestionsRequest|1 recent_chats #0*", $z];
      }
    }
    class Lz extends Pz {
      constructor(t) {
        super(), this.suggestions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lz, t, r);
      }
      static $() {
        return ["GetChatSuggestionsResponse|1 suggestions #0*", Mz];
      }
    }
    class Gz extends Pz {
      constructor(t) {
        super(), this.chats = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gz, t, r);
      }
      static $() {
        return ["GetUserInstructionsRequest|1 chats #0*|2 existing_instructions 9?", Dz];
      }
    }
    class zz extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zz, t, r);
      }
      static $() {
        return ["GetUserInstructionsResponse|1 text 9"];
      }
    }
    class Kz extends Pz {
      constructor(t) {
        super(), this.terminalContent = "", this.checkForHangs = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kz, t, r);
      }
      static $() {
        return ["IsTerminalFinishedRequest|1 terminal_content 9|2 check_for_hangs 8|3 chat_request_id 9?|4 command 9?"];
      }
    }
    class jz extends Pz {
      constructor(t) {
        super(), this.isFinished = !1, this.isHanging = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jz, t, r);
      }
      static $() {
        return ["IsTerminalFinishedResponseV2|1 is_finished 8|2 ended_reason #0?|3 exit_code 5?|4 is_hanging 8", NT];
      }
    }
    class Vz extends Pz {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vz, t, r);
      }
      static $() {
        return ["TestBidiRequest|1 message 9"];
      }
    }
    class Hz extends Pz {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hz, t, r);
      }
      static $() {
        return ["TestBidiResponse|1 message 9"];
      }
    }
    class Wz extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.fileContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wz, t, r);
      }
      static $() {
        return ["AutoContextFile|1 relative_workspace_path 9|2 file_content 9"];
      }
    }
    class Qz extends Pz {
      constructor(t) {
        super(), this.text = "", this.candidateFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qz, t, r);
      }
      static $() {
        return ["AutoContextRequest|1 text 9|2 candidate_files #0*|3 model_details #1", Wz, cu];
      }
    }
    class Yz extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.rerankingScore = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yz, t, r);
      }
      static $() {
        return ["AutoContextRankedFile|1 relative_workspace_path 9|2 reranking_score 2"];
      }
    }
    class Xz extends Pz {
      constructor(t) {
        super(), this.rankedFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xz, t, r);
      }
      static $() {
        return ["AutoContextResponse|1 ranked_files #0*", Yz];
      }
    }
    class Zz extends Pz {
      constructor(t) {
        super(), this.diffCharLen = 0, this.iterations = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zz, t, r);
      }
      static $() {
        return ["CheckBugBotPriceRequest|1 diff_char_len 5|2 iterations 5|3 model_details #0|4 session_id 9?", cu];
      }
    }
    class tK extends Pz {
      constructor(t) {
        super(), this.cost = 0, this.priceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tK, t, r);
      }
      static $() {
        return ["CheckBugBotPriceResponse|1 cost 1|2 price_id 9"];
      }
    }
    class rK extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rK, t, r);
      }
      static $() {
        return ["AcknowledgeGracePeriodDisclaimerRequest"];
      }
    }
    class eK extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eK, t, r);
      }
      static $() {
        return ["AcknowledgeGracePeriodDisclaimerResponse"];
      }
    }
    class nK extends Pz {
      constructor(t) {
        super(), this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nK, t, r);
      }
      static $() {
        return ["CheckBugBotTelemetryHealthyRequest|1 session_id 9"];
      }
    }
    class sK extends Pz {
      constructor(t) {
        super(), this.isHealthy = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sK, t, r);
      }
      static $() {
        return ["CheckBugBotTelemetryHealthyResponse|1 is_healthy 8"];
      }
    }
    class iK extends Pz {
      constructor(t) {
        super(), this.bugId = "", this.reaction = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iK, t, r);
      }
      static $() {
        return ["RecordIdeBugReactionRequest|1 bug_id 9|2 reaction 9"];
      }
    }
    class oK extends Pz {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oK, t, r);
      }
      static $() {
        return ["RecordIdeBugReactionResponse|1 success 8"];
      }
    }
    class aK extends Pz {
      constructor(t) {
        super(), this.diffCharLen = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aK, t, r);
      }
      static $() {
        return ["GetSuggestedBugBotIterationsRequest|1 diff_char_len 5|2 model_details #0", cu];
      }
    }
    class uK extends Pz {
      constructor(t) {
        super(), this.iterations = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uK, t, r);
      }
      static $() {
        return ["GetSuggestedBugBotIterationsResponse|1 iterations 5"];
      }
    }
    class cK extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cK().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cK().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cK().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cK, t, r);
      }
      static $() {
        return ["GetEditorBugbotAutoRunStatusRequest"];
      }
    }