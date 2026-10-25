class lu extends ba {
      constructor(t) {
        super(), this.modelId = "", this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lu, t, r);
      }
      static $() {
        return ["CloudAgentModelSelection|1 model_id 9|2 parameters #0*|3 max_mode 8?", mu];
      }
    }
    class mu extends ba {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mu, t, r);
      }
      static $() {
        return ["CloudAgentModelSelection.ParameterValue|1 id 9|2 value 9"];
      }
    }
    class du extends ba {
      constructor(t) {
        super(), this.modelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new du().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new du().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new du().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(du, t, r);
      }
      static $() {
        return ["ModelInfo|1 model_name 9"];
      }
    }
    class fu extends ba {
      constructor(t) {
        super(), this.name = "", this.shape = "", this.dataDimensionality = 0, this.columns = [], this.rowCount = 0, this.indexColumn = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fu, t, r);
      }
      static $() {
        return ["DataframeInfo|1 name 9|2 shape 9|3 data_dimensionality 5|6 columns #0*|7 row_count 5|8 index_column 9", pu];
      }
    }
    class pu extends ba {
      constructor(t) {
        super(), this.key = "", this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pu, t, r);
      }
      static $() {
        return ["DataframeInfo.Column|1 key 9|2 type 9"];
      }
    }
    class hu extends ba {
      constructor(t) {
        super(), this.message = "", this.relatedInformation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hu, t, r);
      }
      static $() {
        return ["LinterError|1 message 9|2 range #0|3 source 9?|4 related_information #1*|5 severity #2?|6 is_stale 8?", Va, eu, ru];
      }
    }
    class gu extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.errors = [], this.fileContents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gu, t, r);
      }
      static $() {
        return ["LinterErrors|1 relative_workspace_path 9|2 errors #0*|3 file_contents 9", hu];
      }
    }
    class _u extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.errors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _u().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _u().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _u().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_u, t, r);
      }
      static $() {
        return ["LinterErrorsWithoutFileContents|1 relative_workspace_path 9|2 errors #0*", hu];
      }
    }
    class yu extends ba {
      constructor(t) {
        super(), this.name = "", this.description = "", this.environments = [], this.disabledEnvironments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yu, t, r);
      }
      static $() {
        return ["CursorRule|1 name 9|2 description 9|3 body 9?|4 is_from_glob 8?|5 always_apply 8?|6 attach_to_background_agents 8?|7 full_path 9?|8 environments 9*|9 disabled_environments 9*|10 plugin 9?|11 marketplace 9?"];
      }
    }
    class wu extends ba {
      constructor(t) {
        super(), this.context = "", this.rules = [], this.mcpInstructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wu, t, r);
      }
      static $() {
        return ["ExplicitContext|1 context 9|2 repo_context 9?|3 rules #0*|4 mode_specific_context 9?|5 mcp_instructions #1*", yu, Ju];
      }
    }
    class Ju extends ba {
      constructor(t) {
        super(), this.serverName = "", this.serverIdentifier = "", this.instructions = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ju().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ju().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ju().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ju, t, r);
      }
      static $() {
        return ["MCPInstructions|1 server_name 9|2 server_identifier 9|3 instructions 9"];
      }
    }
    a.proto3;
    class Su extends ba {
      constructor(t) {
        super(), this.name = "", this.detail = "", this.kind = Bu.UNSPECIFIED, this.containerName = "", this.children = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Su().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Su().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Su().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Su, t, r);
      }
      static $() {
        return ["DocumentSymbol|1 name 9|2 detail 9|3 kind #0|5 container_name 9|6 range #1|7 selection_range #1|8 children #2*", Bu, qu, Su];
      }
    }
    var Bu = (0, u.QT)(a.proto3, qa, "DocumentSymbol.SymbolKind", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "MODULE"], [3, "NAMESPACE"], [4, "PACKAGE"], [5, "CLASS"], [6, "METHOD"], [7, "PROPERTY"], [8, "FIELD"], [9, "CONSTRUCTOR"], [10, "ENUM"], [11, "INTERFACE"], [12, "FUNCTION"], [13, "VARIABLE"], [14, "CONSTANT"], [15, "STRING"], [16, "NUMBER"], [17, "BOOLEAN"], [18, "ARRAY"], [19, "OBJECT"], [20, "KEY"], [21, "NULL"], [22, "ENUM_MEMBER"], [23, "STRUCT"], [24, "EVENT"], [25, "OPERATOR"], [26, "TYPE_PARAMETER"]], 1);
    class qu extends ba {
      constructor(t) {
        super(), this.startLineNumber = 0, this.startColumn = 0, this.endLineNumber = 0, this.endColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qu, t, r);
      }
      static $() {
        return ["DocumentSymbol.Range|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
      }
    }
    class bu extends ba {
      constructor(t) {
        super(), this.codeDetails = "", this.markdownBlocks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bu, t, r);
      }
      static $() {
        return ["HoverDetails|1 code_details 9|2 markdown_blocks 9*"];
      }
    }
    class vu extends ba {
      constructor(t) {
        super(), this.scheme = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vu, t, r);
      }
      static $() {
        return ["UriComponents|1 scheme 9|2 authority 9?|3 path 9?|4 query 9?|5 fragment 9?"];
      }
    }
    class ku extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.textInSymbolRange = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ku().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ku().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ku().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ku, t, r);
      }
      static $() {
        return ["DocumentSymbolWithText|1 symbol #0|2 relative_workspace_path 9|3 text_in_symbol_range 9|4 uri_components #1", Su, vu];
      }
    }
    class Pu extends ba {
      constructor(t) {
        super(), this.error = Iu.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pu, t, r);
      }
      static $() {
        return ["ErrorDetails|1 error #0|2 details #1|3 is_expected 8?", Iu, Tu];
      }
    }
    var Iu = (0, u.QT)(a.proto3, qa, "ErrorDetails.Error", [[0, "UNSPECIFIED"], [1, "BAD_API_KEY"], [42, "BAD_USER_API_KEY"], [2, "NOT_LOGGED_IN"], [3, "INVALID_AUTH_ID"], [4, "NOT_HIGH_ENOUGH_PERMISSIONS"], [18, "AGENT_REQUIRES_LOGIN"], [5, "BAD_MODEL_NAME"], [39, "NOT_FOUND"], [40, "DEPRECATED"], [6, "USER_NOT_FOUND"], [7, "FREE_USER_RATE_LIMIT_EXCEEDED"], [8, "PRO_USER_RATE_LIMIT_EXCEEDED"], [9, "FREE_USER_USAGE_LIMIT"], [10, "PRO_USER_USAGE_LIMIT"], [41, "RESOURCE_EXHAUSTED"], [11, "AUTH_TOKEN_NOT_FOUND"], [12, "AUTH_TOKEN_EXPIRED"], [13, "OPENAI"], [14, "OPENAI_RATE_LIMIT_EXCEEDED"], [20, "MAX_TOKENS"], [23, "PRO_USER_ONLY"], [21, "USER_ABORTED_REQUEST"], [25, "TIMEOUT"], [22, "GENERIC_RATE_LIMIT_EXCEEDED"], [28, "GPT_4_VISION_PREVIEW_RATE_LIMIT"], [29, "CUSTOM_MESSAGE"], [30, "OUTDATED_CLIENT"], [31, "CLAUDE_IMAGE_TOO_LARGE"], [33, "FILE_NOT_FOUND"], [34, "API_KEY_RATE_LIMIT"], [35, "DEBOUNCED"], [36, "BAD_REQUEST"], [37, "REPOSITORY_SERVICE_REPOSITORY_IS_NOT_INITIALIZED"], [38, "UNAUTHORIZED"], [43, "CONVERSATION_TOO_LONG"], [44, "USAGE_PRICING_REQUIRED"], [45, "USAGE_PRICING_REQUIRED_CHANGEABLE"], [46, "GITHUB_NO_USER_CREDENTIALS"], [47, "GITHUB_USER_NO_ACCESS"], [48, "GITHUB_APP_NO_ACCESS"], [49, "GITHUB_MULTIPLE_OWNERS"], [50, "RATE_LIMITED"], [51, "RATE_LIMITED_CHANGEABLE"], [52, "CUSTOM"], [53, "HOOKS_BLOCKED"], [54, "SUSPICIOUS_USAGE_BLOCKED"], [55, "EXTENSION_HOST_TIMEOUT"], [56, "NETWORK_ERROR"], [57, "PROVIDER_ERROR"], [58, "MODEL_BLOCKED"], [59, "INTERNAL"], [60, "MAX_MODE_REQUIRED"], [61, "MODEL_NO_LONGER_SUPPORTED"], [62, "PRICING_WARNING"], [63, "SLOW_POOL"], [64, "UNSUPPORTED_REGION"], [65, "ACCOUNT_CLOSED"], [66, "TENANT_RESTRICTION_VIOLATION"]], 1);
    class Tu extends ba {
      constructor(t) {
        super(), this.title = "", this.detail = "", this.buttons = [], this.additionalInfo = {}, this.planChoices = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tu, t, r);
      }
      static $() {
        return ["CustomErrorDetails|1 title 9|2 detail 9|3 allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown 8?|4 is_retryable 8?|5 show_request_id 8?|6 should_show_immediate_error 8?|8 buttons #0*|7 additional_info 9,9|9 plan_choices #1*|10 analytics_metadata #2?", Ru, Eu, xu];
      }
    }
    class xu extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xu, t, r);
      }
      static $() {
        return ["ErrorAnalyticsMetadata|1 action_required 9?"];
      }
    }
    class Eu extends ba {
      constructor(t) {
        super(), this.label = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eu, t, r);
      }
      static $() {
        return ["PlanChoice|1 label 9|2 sublabel 9?|3 description 9?|4 value 9"];
      }
    }
    class Ru extends ba {
      constructor(t) {
        super(), this.label = "", this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ru().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ru().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ru().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ru, t, r);
      }
      static $() {
        return ["ErrorButton|1 label 9|2 upgrade #0 action|3 switch_model #1 action|4 configure_spend_limit #2 action|5 url #3 action|6 upgrade_choice #4 action|7 dashboard_action #5 action|8 reload_window #6 action|9 client_action #7 action", Nu, Mu, Du, Fu, Ou, Au, Uu, Cu];
      }
    }
    class Cu extends ba {
      constructor(t) {
        super(), this.commandId = "", this.args = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cu, t, r);
      }
      static $() {
        return ["ClientAction|1 command_id 9|2 args 9,9"];
      }
    }
    class Uu extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uu, t, r);
      }
      static $() {
        return ["ReloadWindowAction"];
      }
    }
    class Au extends ba {
      constructor(t) {
        super(), this.action = "", this.args = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Au().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Au().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Au().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Au, t, r);
      }
      static $() {
        return ["DashboardAction|1 action 9|2 args 9,9|3 success_message 9?"];
      }
    }
    class Ou extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ou().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ou().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ou().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ou, t, r);
      }
      static $() {
        return ["UpgradeChoice"];
      }
    }
    class Nu extends ba {
      constructor(t) {
        super(), this.membershipToUpgradeTo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nu, t, r);
      }
      static $() {
        return ["UpgradeAction|1 membership_to_upgrade_to 9|2 try_immediate_upgrade 8?|3 allow_trial 8?|4 dashboard_action #0?", Au];
      }
    }
    class Mu extends ba {
      constructor(t) {
        super(), this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mu, t, r);
      }
      static $() {
        return ["SwitchModelAction|1 suggested_model 9?|2 parameters #0*|3 max_mode 8?", $u];
      }
    }
    class $u extends ba {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $u().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $u().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $u().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($u, t, r);
      }
      static $() {
        return ["SwitchModelAction.ModelParameterValue|1 id 9|2 value 9"];
      }
    }
    class Du extends ba {
      constructor(t) {
        super(), this.confirmLabel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Du().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Du().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Du().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Du, t, r);
      }
      static $() {
        return ["ConfigureSpendLimitAction|1 confirm_label 9"];
      }
    }
    class Fu extends ba {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fu, t, r);
      }
      static $() {
        return ["UrlAction|1 url 9"];
      }
    }
    class Lu extends ba {
      constructor(t) {
        super(), this.data = new Uint8Array(0), this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lu, t, r);
      }
      static $() {
        return ["ImageProto|1 data 12|2 dimension #0|3 uuid 9|4 task_specific_description 9?", Gu];
      }
    }
    class Gu extends ba {
      constructor(t) {
        super(), this.width = 0, this.height = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gu, t, r);
      }
      static $() {
        return ["ImageProto.Dimension|1 width 5|2 height 5"];
      }
    }
    class zu extends ba {
      constructor(t) {
        super(), this.markdown = "", this.bubbleId = "", this.sectionIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zu, t, r);
      }
      static $() {
        return ["ChatQuote|1 markdown 9|2 bubble_id 9|3 section_index 5"];
      }
    }
    class Ku extends ba {
      constructor(t) {
        super(), this.url = "", this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ku().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ku().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ku().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ku, t, r);
      }
      static $() {
        return ["ChatExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?"];
      }
    }
    class ju extends ba {
      constructor(t) {
        super(), this.url = "", this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ju().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ju().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ju().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ju, t, r);
      }
      static $() {
        return ["ComposerExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?"];
      }
    }
    class Vu extends ba {
      constructor(t) {
        super(), this.url = "", this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vu, t, r);
      }
      static $() {
        return ["CmdKExternalLink|1 url 9|2 uuid 9"];
      }
    }
    class Hu extends ba {
      constructor(t) {
        super(), this.note = "", this.commitHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hu, t, r);
      }
      static $() {
        return ["CommitNote|1 note 9|2 commit_hash 9"];
      }
    }
    class Wu extends ba {
      constructor(t) {
        super(), this.note = "", this.commitHash = "", this.embeddings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wu, t, r);
      }
      static $() {
        return ["CommitNoteWithEmbeddings|1 note 9|2 commit_hash 9|3 embeddings 1*"];
      }
    }
    class Qu extends ba {
      constructor(t) {
        super(), this.diff = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qu, t, r);
      }
      static $() {
        return ["CommitDiffString|1 diff 9"];
      }
    }
    class Yu extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.languageIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yu, t, r);
      }
      static $() {
        return ["CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 summarization_strategy #0?|5 language_identifier 9|6 intent #1?|7 is_final_version 8?|8 is_first_version 8?", Zu, Xu];
      }
    }
    var Xu = (0, u.QT)(a.proto3, qa, "CodeChunk.Intent", [[0, "UNSPECIFIED"], [1, "COMPOSER_FILE"], [2, "COMPRESSED_COMPOSER_FILE"]], 1),
      Zu = (0, u.QT)(a.proto3, qa, "CodeChunk.SummarizationStrategy", [[0, "NONE_UNSPECIFIED"], [1, "SUMMARIZED"], [2, "EMBEDDED"]], 1);
    class tc extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tc, t, r);
      }
      static $() {
        return ["RCPCallFrame|1 function_name 9?|2 url 9?|3 line_number 5?|4 column_number 5?"];
      }
    }
    class rc extends ba {
      constructor(t) {
        super(), this.callFrames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rc, t, r);
      }
      static $() {
        return ["RCPStackTrace|1 call_frames #0*|2 raw_stack_trace 9?", tc];
      }
    }
    class ec extends ba {
      constructor(t) {
        super(), this.message = "", this.timestamp = 0, this.level = "", this.clientName = "", this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ec().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ec().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ec().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ec, t, r);
      }
      static $() {
        return ["RCPLogEntry|1 message 9|2 timestamp 1|3 level 9|4 client_name 9|5 session_id 9|6 stack_trace #0?|7 object_data_json 9?", rc];
      }
    }
    class nc extends ba {
      constructor(t) {
        super(), this.element = "", this.xpath = "", this.textContent = "", this.extra = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nc, t, r);
      }
      static $() {
        return ["RCPUIElementPicked|1 element 9|2 xpath 9|3 text_content 9|4 extra 9|5 component 9?|6 component_props_json 9?"];
      }
    }
    const sc = "aiserver.v1.";
    class ic extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return sc;
      }
    }
    class oc extends ic {
      constructor(t) {
        super(), this.files = [], this.targetDir = "", this.repo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oc, t, r);
      }
      static $() {
        return ["CreateExperimentalIndexRequest|1 files 9*|2 target_dir 9|3 repo 9"];
      }
    }
    class ac extends ic {
      constructor(t) {
        super(), this.indexId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ac().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ac().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ac().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ac, t, r);
      }
      static $() {
        return ["CreateExperimentalIndexResponse|1 index_id 9"];
      }
    }
    class uc extends ic {
      constructor(t) {
        super(), this.indexId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uc, t, r);
      }
      static $() {
        return ["ListExperimentalIndexFilesRequest|1 index_id 9"];
      }
    }
    class cc extends ic {
      constructor(t) {
        super(), this.indexId = "", this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cc, t, r);
      }
      static $() {
        return ["ListExperimentalIndexFilesResponse|1 index_id 9|2 files #0*", Nc];
      }
    }
    class lc extends ic {
      constructor(t) {
        super(), this.indexId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexRequest|1 index_id 9"];
      }
    }
    class mc extends ic {
      constructor(t) {
        super(), this.indexId = "", this.item = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexResponse|1 index_id 9|2 ready #0 item|3 register #1 item|4 choose #2 item|5 summarize #3 item|6 error #4 item", dc, fc, pc, hc, gc];
      }
    }
    class dc extends ic {
      constructor(t) {
        super(), this.indexId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexResponse.ReadyItem|1 index_id 9|2 request #0", lc];
      }
    }
    class fc extends ic {
      constructor(t) {
        super(), this.reqUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexResponse.RegisterItem|1 response #0|2 request #1|3 req_uuid 9", yc, _c];
      }
    }
    class pc extends ic {
      constructor(t) {
        super(), this.reqUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexResponse.ChooseItem|1 response #0|2 request #1|3 req_uuid 9", kc, qc];
      }
    }
    class hc extends ic {
      constructor(t) {
        super(), this.reqUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexResponse.SummarizeItem|1 response #0|2 request #1|3 req_uuid 9", Rc, Ec];
      }
    }