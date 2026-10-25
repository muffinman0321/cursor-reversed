LinterError = class _LinterError extends __protoMessage323 {
      constructor(data) {
        super();
        this.message = "";
        this.relatedInformation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinterError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinterError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinterError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinterError, a, b2);
      }
      static $() {
        return ["LinterError|1 message 9|2 range #0|3 source 9?|4 related_information #1*|5 severity #2?|6 is_stale 8?", CursorRange, Diagnostic_RelatedInformation, Diagnostic_DiagnosticSeverity];
      }
    };
    LinterErrors = class _LinterErrors extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.errors = [];
        this.fileContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinterErrors().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinterErrors().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinterErrors().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinterErrors, a, b2);
      }
      static $() {
        return ["LinterErrors|1 relative_workspace_path 9|2 errors #0*|3 file_contents 9", LinterError];
      }
    };
    LinterErrorsWithoutFileContents = class _LinterErrorsWithoutFileContents extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.errors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinterErrorsWithoutFileContents().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinterErrorsWithoutFileContents().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinterErrorsWithoutFileContents().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinterErrorsWithoutFileContents, a, b2);
      }
      static $() {
        return ["LinterErrorsWithoutFileContents|1 relative_workspace_path 9|2 errors #0*", LinterError];
      }
    };
    CursorRule2 = class _CursorRule extends __protoMessage323 {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        this.environments = [];
        this.disabledEnvironments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRule, a, b2);
      }
      static $() {
        return ["CursorRule|1 name 9|2 description 9|3 body 9?|4 is_from_glob 8?|5 always_apply 8?|6 attach_to_background_agents 8?|7 full_path 9?|8 environments 9*|9 disabled_environments 9*|10 plugin 9?|11 marketplace 9?"];
      }
    };
    ExplicitContext = class _ExplicitContext extends __protoMessage323 {
      constructor(data) {
        super();
        this.context = "";
        this.rules = [];
        this.mcpInstructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ExplicitContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ExplicitContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ExplicitContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExplicitContext, a, b2);
      }
      static $() {
        return ["ExplicitContext|1 context 9|2 repo_context 9?|3 rules #0*|4 mode_specific_context 9?|5 mcp_instructions #1*", CursorRule2, MCPInstructions];
      }
    };
    MCPInstructions = class _MCPInstructions extends __protoMessage323 {
      constructor(data) {
        super();
        this.serverName = "";
        this.serverIdentifier = "";
        this.instructions = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPInstructions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPInstructions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPInstructions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPInstructions, a, b2);
      }
      static $() {
        return ["MCPInstructions|1 server_name 9|2 server_identifier 9|3 instructions 9"];
      }
    };
    DocumentSymbol = class _DocumentSymbol extends __protoMessage323 {
      constructor(data) {
        super();
        this.name = "";
        this.detail = "";
        this.kind = DocumentSymbol_SymbolKind.UNSPECIFIED;
        this.containerName = "";
        this.children = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentSymbol().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentSymbol().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentSymbol().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentSymbol, a, b2);
      }
      static $() {
        return ["DocumentSymbol|1 name 9|2 detail 9|3 kind #0|5 container_name 9|6 range #1|7 selection_range #1|8 children #2*", DocumentSymbol_SymbolKind, DocumentSymbol_Range, _DocumentSymbol];
      }
    };
    DocumentSymbol_SymbolKind = enumType2(proto3, __protoPackage23, "DocumentSymbol.SymbolKind", [[0, "UNSPECIFIED"], [1, "FILE"], [2, "MODULE"], [3, "NAMESPACE"], [4, "PACKAGE"], [5, "CLASS"], [6, "METHOD"], [7, "PROPERTY"], [8, "FIELD"], [9, "CONSTRUCTOR"], [10, "ENUM"], [11, "INTERFACE"], [12, "FUNCTION"], [13, "VARIABLE"], [14, "CONSTANT"], [15, "STRING"], [16, "NUMBER"], [17, "BOOLEAN"], [18, "ARRAY"], [19, "OBJECT"], [20, "KEY"], [21, "NULL"], [22, "ENUM_MEMBER"], [23, "STRUCT"], [24, "EVENT"], [25, "OPERATOR"], [26, "TYPE_PARAMETER"]], 1);
    DocumentSymbol_Range = class _DocumentSymbol_Range extends __protoMessage323 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumber = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentSymbol_Range().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentSymbol_Range().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentSymbol_Range().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentSymbol_Range, a, b2);
      }
      static $() {
        return ["DocumentSymbol.Range|1 start_line_number 5|2 start_column 5|3 end_line_number 5|4 end_column 5"];
      }
    };
    HoverDetails = class _HoverDetails extends __protoMessage323 {
      constructor(data) {
        super();
        this.codeDetails = "";
        this.markdownBlocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HoverDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HoverDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HoverDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HoverDetails, a, b2);
      }
      static $() {
        return ["HoverDetails|1 code_details 9|2 markdown_blocks 9*"];
      }
    };
    UriComponents = class _UriComponents extends __protoMessage323 {
      constructor(data) {
        super();
        this.scheme = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UriComponents().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UriComponents().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UriComponents().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UriComponents, a, b2);
      }
      static $() {
        return ["UriComponents|1 scheme 9|2 authority 9?|3 path 9?|4 query 9?|5 fragment 9?"];
      }
    };
    DocumentSymbolWithText = class _DocumentSymbolWithText extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.textInSymbolRange = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentSymbolWithText().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentSymbolWithText().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentSymbolWithText().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentSymbolWithText, a, b2);
      }
      static $() {
        return ["DocumentSymbolWithText|1 symbol #0|2 relative_workspace_path 9|3 text_in_symbol_range 9|4 uri_components #1", DocumentSymbol, UriComponents];
      }
    };
    ErrorDetails = class _ErrorDetails extends __protoMessage323 {
      constructor(data) {
        super();
        this.error = ErrorDetails_Error.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ErrorDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ErrorDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ErrorDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ErrorDetails, a, b2);
      }
      static $() {
        return ["ErrorDetails|1 error #0|2 details #1|3 is_expected 8?", ErrorDetails_Error, CustomErrorDetails];
      }
    };
    ErrorDetails_Error = enumType2(proto3, __protoPackage23, "ErrorDetails.Error", [[0, "UNSPECIFIED"], [1, "BAD_API_KEY"], [42, "BAD_USER_API_KEY"], [2, "NOT_LOGGED_IN"], [3, "INVALID_AUTH_ID"], [4, "NOT_HIGH_ENOUGH_PERMISSIONS"], [18, "AGENT_REQUIRES_LOGIN"], [5, "BAD_MODEL_NAME"], [39, "NOT_FOUND"], [40, "DEPRECATED"], [6, "USER_NOT_FOUND"], [7, "FREE_USER_RATE_LIMIT_EXCEEDED"], [8, "PRO_USER_RATE_LIMIT_EXCEEDED"], [9, "FREE_USER_USAGE_LIMIT"], [10, "PRO_USER_USAGE_LIMIT"], [41, "RESOURCE_EXHAUSTED"], [11, "AUTH_TOKEN_NOT_FOUND"], [12, "AUTH_TOKEN_EXPIRED"], [13, "OPENAI"], [14, "OPENAI_RATE_LIMIT_EXCEEDED"], [20, "MAX_TOKENS"], [23, "PRO_USER_ONLY"], [21, "USER_ABORTED_REQUEST"], [25, "TIMEOUT"], [22, "GENERIC_RATE_LIMIT_EXCEEDED"], [28, "GPT_4_VISION_PREVIEW_RATE_LIMIT"], [29, "CUSTOM_MESSAGE"], [30, "OUTDATED_CLIENT"], [31, "CLAUDE_IMAGE_TOO_LARGE"], [33, "FILE_NOT_FOUND"], [34, "API_KEY_RATE_LIMIT"], [35, "DEBOUNCED"], [36, "BAD_REQUEST"], [37, "REPOSITORY_SERVICE_REPOSITORY_IS_NOT_INITIALIZED"], [38, "UNAUTHORIZED"], [43, "CONVERSATION_TOO_LONG"], [44, "USAGE_PRICING_REQUIRED"], [45, "USAGE_PRICING_REQUIRED_CHANGEABLE"], [46, "GITHUB_NO_USER_CREDENTIALS"], [47, "GITHUB_USER_NO_ACCESS"], [48, "GITHUB_APP_NO_ACCESS"], [49, "GITHUB_MULTIPLE_OWNERS"], [50, "RATE_LIMITED"], [51, "RATE_LIMITED_CHANGEABLE"], [52, "CUSTOM"], [53, "HOOKS_BLOCKED"], [54, "SUSPICIOUS_USAGE_BLOCKED"], [55, "EXTENSION_HOST_TIMEOUT"], [56, "NETWORK_ERROR"], [57, "PROVIDER_ERROR"], [58, "MODEL_BLOCKED"], [59, "INTERNAL"], [60, "MAX_MODE_REQUIRED"], [61, "MODEL_NO_LONGER_SUPPORTED"], [62, "PRICING_WARNING"], [63, "SLOW_POOL"], [64, "UNSUPPORTED_REGION"], [65, "ACCOUNT_CLOSED"], [66, "TENANT_RESTRICTION_VIOLATION"]], 1);
    CustomErrorDetails = class _CustomErrorDetails extends __protoMessage323 {
      constructor(data) {
        super();
        this.title = "";
        this.detail = "";
        this.buttons = [];
        this.additionalInfo = {};
        this.planChoices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomErrorDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomErrorDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomErrorDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomErrorDetails, a, b2);
      }
      static $() {
        return ["CustomErrorDetails|1 title 9|2 detail 9|3 allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown 8?|4 is_retryable 8?|5 show_request_id 8?|6 should_show_immediate_error 8?|8 buttons #0*|7 additional_info 9,9|9 plan_choices #1*|10 analytics_metadata #2?", ErrorButton, PlanChoice, ErrorAnalyticsMetadata];
      }
    };
    ErrorAnalyticsMetadata = class _ErrorAnalyticsMetadata extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ErrorAnalyticsMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ErrorAnalyticsMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ErrorAnalyticsMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ErrorAnalyticsMetadata, a, b2);
      }
      static $() {
        return ["ErrorAnalyticsMetadata|1 action_required 9?"];
      }
    };
    PlanChoice = class _PlanChoice extends __protoMessage323 {
      constructor(data) {
        super();
        this.label = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlanChoice().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlanChoice().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlanChoice().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlanChoice, a, b2);
      }
      static $() {
        return ["PlanChoice|1 label 9|2 sublabel 9?|3 description 9?|4 value 9"];
      }
    };
    ErrorButton = class _ErrorButton extends __protoMessage323 {
      constructor(data) {
        super();
        this.label = "";
        this.action = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ErrorButton().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ErrorButton().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ErrorButton().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ErrorButton, a, b2);
      }
      static $() {
        return ["ErrorButton|1 label 9|2 upgrade #0 action|3 switch_model #1 action|4 configure_spend_limit #2 action|5 url #3 action|6 upgrade_choice #4 action|7 dashboard_action #5 action|8 reload_window #6 action|9 client_action #7 action", UpgradeAction, SwitchModelAction, ConfigureSpendLimitAction, UrlAction, UpgradeChoice, DashboardAction, ReloadWindowAction, ClientAction];
      }
    };
    ClientAction = class _ClientAction extends __protoMessage323 {
      constructor(data) {
        super();
        this.commandId = "";
        this.args = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientAction, a, b2);
      }
      static $() {
        return ["ClientAction|1 command_id 9|2 args 9,9"];
      }
    };
    ReloadWindowAction = class _ReloadWindowAction extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReloadWindowAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReloadWindowAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReloadWindowAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReloadWindowAction, a, b2);
      }
      static $() {
        return ["ReloadWindowAction"];
      }
    };
    DashboardAction = class _DashboardAction extends __protoMessage323 {
      constructor(data) {
        super();
        this.action = "";
        this.args = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DashboardAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DashboardAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DashboardAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DashboardAction, a, b2);
      }
      static $() {
        return ["DashboardAction|1 action 9|2 args 9,9|3 success_message 9?"];
      }
    };
    UpgradeChoice = class _UpgradeChoice extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpgradeChoice().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpgradeChoice().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpgradeChoice().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpgradeChoice, a, b2);
      }
      static $() {
        return ["UpgradeChoice"];
      }
    };
    UpgradeAction = class _UpgradeAction extends __protoMessage323 {
      constructor(data) {
        super();
        this.membershipToUpgradeTo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpgradeAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpgradeAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpgradeAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpgradeAction, a, b2);
      }
      static $() {
        return ["UpgradeAction|1 membership_to_upgrade_to 9|2 try_immediate_upgrade 8?|3 allow_trial 8?|4 dashboard_action #0?", DashboardAction];
      }
    };
    SwitchModelAction = class _SwitchModelAction extends __protoMessage323 {
      constructor(data) {
        super();
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModelAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModelAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModelAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModelAction, a, b2);
      }
      static $() {
        return ["SwitchModelAction|1 suggested_model 9?|2 parameters #0*|3 max_mode 8?", SwitchModelAction_ModelParameterValue];
      }
    };
    SwitchModelAction_ModelParameterValue = class _SwitchModelAction_ModelParameterValue extends __protoMessage323 {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModelAction_ModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModelAction_ModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModelAction_ModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModelAction_ModelParameterValue, a, b2);
      }
      static $() {
        return ["SwitchModelAction.ModelParameterValue|1 id 9|2 value 9"];
      }
    };
    ConfigureSpendLimitAction = class _ConfigureSpendLimitAction extends __protoMessage323 {
      constructor(data) {
        super();
        this.confirmLabel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConfigureSpendLimitAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConfigureSpendLimitAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConfigureSpendLimitAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConfigureSpendLimitAction, a, b2);
      }
      static $() {
        return ["ConfigureSpendLimitAction|1 confirm_label 9"];
      }
    };
    UrlAction = class _UrlAction extends __protoMessage323 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UrlAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UrlAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UrlAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UrlAction, a, b2);
      }
      static $() {
        return ["UrlAction|1 url 9"];
      }
    };
    ImageProto = class _ImageProto extends __protoMessage323 {
      constructor(data) {
        super();
        this.data = new Uint8Array(0);
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImageProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImageProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImageProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImageProto, a, b2);
      }
      static $() {
        return ["ImageProto|1 data 12|2 dimension #0|3 uuid 9|4 task_specific_description 9?", ImageProto_Dimension];
      }
    };
    ImageProto_Dimension = class _ImageProto_Dimension extends __protoMessage323 {
      constructor(data) {
        super();
        this.width = 0;
        this.height = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ImageProto_Dimension().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ImageProto_Dimension().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ImageProto_Dimension().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImageProto_Dimension, a, b2);
      }
      static $() {
        return ["ImageProto.Dimension|1 width 5|2 height 5"];
      }
    };
    ChatQuote = class _ChatQuote extends __protoMessage323 {
      constructor(data) {
        super();
        this.markdown = "";
        this.bubbleId = "";
        this.sectionIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatQuote().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatQuote().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatQuote().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatQuote, a, b2);
      }
      static $() {
        return ["ChatQuote|1 markdown 9|2 bubble_id 9|3 section_index 5"];
      }
    };
    ChatExternalLink = class _ChatExternalLink extends __protoMessage323 {
      constructor(data) {
        super();
        this.url = "";
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChatExternalLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChatExternalLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChatExternalLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatExternalLink, a, b2);
      }
      static $() {
        return ["ChatExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?"];
      }
    };
    ComposerExternalLink = class _ComposerExternalLink extends __protoMessage323 {
      constructor(data) {
        super();
        this.url = "";
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerExternalLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerExternalLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerExternalLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerExternalLink, a, b2);
      }
      static $() {
        return ["ComposerExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?"];
      }
    };
    CmdKExternalLink = class _CmdKExternalLink extends __protoMessage323 {
      constructor(data) {
        super();
        this.url = "";
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKExternalLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKExternalLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKExternalLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKExternalLink, a, b2);
      }
      static $() {
        return ["CmdKExternalLink|1 url 9|2 uuid 9"];
      }
    };
    CommitNote = class _CommitNote extends __protoMessage323 {
      constructor(data) {
        super();
        this.note = "";
        this.commitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommitNote().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommitNote().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommitNote().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitNote, a, b2);
      }
      static $() {
        return ["CommitNote|1 note 9|2 commit_hash 9"];
      }
    };
    CommitNoteWithEmbeddings = class _CommitNoteWithEmbeddings extends __protoMessage323 {
      constructor(data) {
        super();
        this.note = "";
        this.commitHash = "";
        this.embeddings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommitNoteWithEmbeddings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommitNoteWithEmbeddings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommitNoteWithEmbeddings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitNoteWithEmbeddings, a, b2);
      }
      static $() {
        return ["CommitNoteWithEmbeddings|1 note 9|2 commit_hash 9|3 embeddings 1*"];
      }
    };
    CommitDiffString = class _CommitDiffString extends __protoMessage323 {
      constructor(data) {
        super();
        this.diff = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CommitDiffString().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CommitDiffString().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CommitDiffString().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitDiffString, a, b2);
      }
      static $() {
        return ["CommitDiffString|1 diff 9"];
      }
    };
    CodeChunk = class _CodeChunk extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.languageIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunk, a, b2);
      }
      static $() {
        return ["CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 summarization_strategy #0?|5 language_identifier 9|6 intent #1?|7 is_final_version 8?|8 is_first_version 8?", CodeChunk_SummarizationStrategy, CodeChunk_Intent];
      }
    };
    CodeChunk_Intent = enumType2(proto3, __protoPackage23, "CodeChunk.Intent", [[0, "UNSPECIFIED"], [1, "COMPOSER_FILE"], [2, "COMPRESSED_COMPOSER_FILE"]], 1);
    CodeChunk_SummarizationStrategy = enumType2(proto3, __protoPackage23, "CodeChunk.SummarizationStrategy", [[0, "NONE_UNSPECIFIED"], [1, "SUMMARIZED"], [2, "EMBEDDED"]], 1);
    RCPCallFrame = class _RCPCallFrame extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RCPCallFrame().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RCPCallFrame().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RCPCallFrame().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RCPCallFrame, a, b2);
      }
      static $() {
        return ["RCPCallFrame|1 function_name 9?|2 url 9?|3 line_number 5?|4 column_number 5?"];
      }
    };
    RCPStackTrace = class _RCPStackTrace extends __protoMessage323 {
      constructor(data) {
        super();
        this.callFrames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RCPStackTrace().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RCPStackTrace().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RCPStackTrace().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RCPStackTrace, a, b2);
      }
      static $() {
        return ["RCPStackTrace|1 call_frames #0*|2 raw_stack_trace 9?", RCPCallFrame];
      }
    };
    RCPLogEntry = class _RCPLogEntry extends __protoMessage323 {
      constructor(data) {
        super();
        this.message = "";
        this.timestamp = 0;
        this.level = "";
        this.clientName = "";
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RCPLogEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RCPLogEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RCPLogEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RCPLogEntry, a, b2);
      }
      static $() {
        return ["RCPLogEntry|1 message 9|2 timestamp 1|3 level 9|4 client_name 9|5 session_id 9|6 stack_trace #0?|7 object_data_json 9?", RCPStackTrace];
      }
    };
    RCPUIElementPicked = class _RCPUIElementPicked extends __protoMessage323 {
      constructor(data) {
        super();
        this.element = "";
        this.xpath = "";
        this.textContent = "";
        this.extra = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RCPUIElementPicked().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RCPUIElementPicked().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RCPUIElementPicked().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RCPUIElementPicked, a, b2);
      }
      static $() {
        return ["RCPUIElementPicked|1 element 9|2 xpath 9|3 text_content 9|4 extra 9|5 component 9?|6 component_props_json 9?"];
      }
    };