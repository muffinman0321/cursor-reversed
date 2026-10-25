ThrowErrorCheckResponse = class _ThrowErrorCheckResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ThrowErrorCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ThrowErrorCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ThrowErrorCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThrowErrorCheckResponse, a, b2);
      }
      static $() {
        return ["ThrowErrorCheckResponse"];
      }
    };
    AvailableModelsRequest = class _AvailableModelsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.isNightly = false;
        this.includeLongContextModels = false;
        this.excludeMaxNamedModels = false;
        this.additionalModelNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsRequest, a, b2);
      }
      static $() {
        return ["AvailableModelsRequest|1 is_nightly 8|2 include_long_context_models 8|3 exclude_max_named_models 8|4 additional_model_names 9*|5 use_model_parameters 8?|6 include_hidden_models 8?|7 do_not_use_markdown 8?|8 variants_will_be_shown_in_exploded_list 8?|9 for_automations 8?|10 scope #0?|14 byok_enabled 8?|11 use_react_model_picker 8?|12 use_cloud_agent_effort_modes 8?|15 use_parameterized_automations_models 8?|13 admin_settings_group_public_id 9?|16 expected_scope #1|17 client_llm_gateway_credential #2?|18 refresh_llm_gateway_models 8?", AvailableModelsScope, CloudAgentRequestScope, ClientLlmGatewayCredential];
      }
    };
    AvailableModelsResponse = class _AvailableModelsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.models = [];
        this.modelNames = [];
        this.subagentModelConfigs = {};
        this.useModelParameters = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse|2 models #0*|1 model_names 9*|4 composer_model_config #1?|5 cmd_k_model_config #1?|6 background_composer_model_config #1?|7 plan_execution_model_config #1?|8 spec_model_config #1?|9 deep_search_model_config #1?|10 quick_agent_model_config #1?|16 subagent_model_configs 9,#1|11 use_model_parameters 8|12 disable_unused_models_after_n_hours 5?|13 upgrade_unchanged_models_after_n_hours 5?|15 display_configuration #2|19 experimental_model_id 9?|20 experimental_model_display_name 9?|21 nudge_new_chats_to_auto_optimize_for 9?", AvailableModelsResponse_AvailableModel, AvailableModelsResponse_FeatureModelConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration];
      }
    };
    AvailableModelsResponse_DegradationStatus = enumType2(proto3, __protoPackage149, "AvailableModelsResponse.DegradationStatus", [[0, "UNSPECIFIED"], [1, "DEGRADED"], [2, "DISABLED"]], 1);
    AvailableModelsResponse_ModelVendorId = enumType2(proto3, __protoPackage149, "AvailableModelsResponse.ModelVendorId", [[0, "UNSPECIFIED"], [1, "ANTHROPIC"], [2, "OPENAI"], [3, "GOOGLE"], [4, "XAI"], [5, "MOONSHOT"], [6, "CURSOR"], [7, "NVIDIA"], [8, "ZAI"], [9, "META"], [10, "DEEPSEEK"], [11, "ALIBABA"], [12, "MISTRAL"]], 1);
    AvailableModelsResponse_TooltipData = class _AvailableModelsResponse_TooltipData extends __protoMessage3140 {
      constructor(data) {
        super();
        this.primaryText = "";
        this.secondaryText = "";
        this.secondaryWarningText = false;
        this.icon = "";
        this.tertiaryText = "";
        this.tertiaryTextUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_TooltipData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_TooltipData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_TooltipData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_TooltipData, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.TooltipData|1 primary_text 9|2 secondary_text 9|3 secondary_warning_text 8|4 icon 9|5 tertiary_text 9|6 tertiary_text_url 9|7 markdown_content 9?"];
      }
    };
    AvailableModelsResponse_ModelVendor = class _AvailableModelsResponse_ModelVendor extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = AvailableModelsResponse_ModelVendorId.UNSPECIFIED;
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelVendor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelVendor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelVendor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelVendor, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelVendor|1 id #0|2 display_name 9", AvailableModelsResponse_ModelVendorId];
      }
    };
    AvailableModelsResponse_ModelPickerBadge = class _AvailableModelsResponse_ModelPickerBadge extends __protoMessage3140 {
      constructor(data) {
        super();
        this.label = "";
        this.variant = AvailableModelsResponse_ModelPickerBadge_Variant.UNSPECIFIED;
        this.dismissOnSelection = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerBadge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerBadge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerBadge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerBadge, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerBadge|1 label 9|2 variant #0|3 dismiss_on_selection 8", AvailableModelsResponse_ModelPickerBadge_Variant];
      }
    };
    AvailableModelsResponse_ModelPickerBadge_Variant = enumType2(proto3, __protoPackage149, "AvailableModelsResponse.ModelPickerBadge.Variant", [[0, "UNSPECIFIED"], [1, "ACCENT"], [2, "NEUTRAL"], [3, "SUCCESS"], [4, "WARN"], [5, "DANGER"]], 1);
    AvailableModelsResponse_AvailableModel = class _AvailableModelsResponse_AvailableModel extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.defaultOn = false;
        this.parameterDefinitions = [];
        this.variants = [];
        this.legacySlugs = [];
        this.idAliases = [];
        this.cloudAgentEffortModes = [];
        this.modelPickerBadges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_AvailableModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_AvailableModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_AvailableModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_AvailableModel, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.AvailableModel|1 name 9|2 default_on 8|3 is_long_context_only 8?|4 is_chat_only 8?|5 supports_agent 8?|6 degradation_status #0?|7 price 1?|8 tooltip_data #1?|20 tooltip_data_for_max_mode #1?|9 supports_thinking 8?|10 supports_images 8?|11 supports_auto_context 8?|12 auto_context_max_tokens 5?|13 auto_context_extended_max_tokens 5?|14 supports_max_mode 8?|19 supports_non_max_mode 8?|15 context_token_limit 5?|16 context_token_limit_for_max_mode 5?|17 client_display_name 9?|18 server_model_name 9?|21 is_recommended_for_background_composer 8?|22 supports_plan_mode 8?|25 supports_sandboxing 8?|23 is_user_added 8?|24 inputbox_short_model_name 9?|26 supports_cmd_k 8?|27 only_supports_cmd_k 8?|28 background_composer_sort_order 5?|29 parameter_definitions #2*|30 variants #3*|32 cloud_agent_effort_mode #4?|33 cloud_migrate_to_model 9?|34 upgrade_model_id 9?|35 is_hidden 8?|36 legacy_slugs 9*|37 id_aliases 9*|38 named_model_section_index 5?|39 tagline 9?|40 visible_in_routed_model_view 8?|41 vendor_name 9?|42 vendor #5?|43 default_disabled_in_admin_allowlist 8?|44 cloud_agent_effort_modes #4*|45 supports_smart_mode_classifier 8?|46 requires_data_retention 8?|47 reason_for_zdr_consent_block 9?|48 model_picker_badges #6*", AvailableModelsResponse_DegradationStatus, AvailableModelsResponse_TooltipData, ModelParameterDefinition, AvailableModelsResponse_ModelVariantConfig, CloudAgentEffortMode, AvailableModelsResponse_ModelVendor, AvailableModelsResponse_ModelPickerBadge];
      }
    };
    AvailableModelsResponse_ModelVariantConfig = class _AvailableModelsResponse_ModelVariantConfig extends __protoMessage3140 {
      constructor(data) {
        super();
        this.parameterValues = [];
        this.displayName = "";
        this.isMaxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelVariantConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelVariantConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelVariantConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelVariantConfig, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelVariantConfig|1 parameter_values #0*|2 display_name 9|8 display_name_outside_picker 9?|3 is_max_mode 8|4 is_default_max_config 8?|5 is_default_non_max_config 8?|6 tooltip_data #1?|7 tagline 9?|9 variant_string_representation 9?|10 confirmation_dialogue #2?|11 legacy_slug 9?", RequestedModel_ModelParameterValue, AvailableModelsResponse_TooltipData, AvailableModelsResponse_ConfirmationDialogue];
      }
    };
    AvailableModelsResponse_ConfirmationDialogue = class _AvailableModelsResponse_ConfirmationDialogue extends __protoMessage3140 {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.key = "";
        this.blocksSubmission = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ConfirmationDialogue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ConfirmationDialogue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ConfirmationDialogue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ConfirmationDialogue, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ConfirmationDialogue|1 title 9|2 body 9|3 key 9|4 blocks_submission 8|5 presentation #0?", AvailableModelsResponse_ConfirmationDialogue_Presentation];
      }
    };
    AvailableModelsResponse_ConfirmationDialogue_Presentation = enumType2(proto3, __protoPackage149, "AvailableModelsResponse.ConfirmationDialogue.Presentation", [[0, "UNSPECIFIED"], [1, "POST_PICKER_WARNING"]], 1);
    AvailableModelsResponse_FeatureModelConfig = class _AvailableModelsResponse_FeatureModelConfig extends __protoMessage3140 {
      constructor(data) {
        super();
        this.defaultModel = "";
        this.fallbackModels = [];
        this.bestOfNDefaultModels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_FeatureModelConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_FeatureModelConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_FeatureModelConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_FeatureModelConfig, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.FeatureModelConfig|1 default_model 9|2 fallback_models 9*|3 best_of_n_default_models 9*"];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration = class _AvailableModelsResponse_ModelPickerDisplayConfiguration extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration|1 routed_model_view_config #0|2 named_models_view_config #1|3 hide_search_bar 8?|4 hide_add_models 8?|5 model_selection_restriction_message 9?", AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig|1 title 9?|2 routed_model_view_to_named_view_toggle #0?|3 routed_model_view_to_named_view_button #1?|4 hide_search_bar 8?|5 hide_routed_model_view 8?", AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle extends __protoMessage3140 {
      constructor(data) {
        super();
        this.titleMarkdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewToggle|1 title_markdown 9|2 subtitle 9?|3 set_to_last_named_model 8?"];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton extends __protoMessage3140 {
      constructor(data) {
        super();
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewButton|1 markdown 9"];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig|2 named_view_to_routed_model_view_toggle #0?|3 named_view_to_routed_model_view_no_button #1?|4 named_view_to_routed_model_view_button #2?", AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle extends __protoMessage3140 {
      constructor(data) {
        super();
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewToggle|1 markdown 9"];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewNoButton"];
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton extends __protoMessage3140 {
      constructor(data) {
        super();
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton, a, b2);
      }
      static $() {
        return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewButton|1 markdown 9"];
      }
    };
    ModelParameterDefinition = class _ModelParameterDefinition extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelParameterDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelParameterDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelParameterDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition, a, b2);
      }
      static $() {
        return ["ModelParameterDefinition|1 id 9|2 name 9|3 markdown_tooltip 9?|4 parameter_type #0|5 is_cycleable_by_hotkey 8?", ModelParameterDefinition_ModelParameterType];
      }
    };
    ModelParameterDefinition_ModelParameterType = class _ModelParameterDefinition_ModelParameterType extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelParameterDefinition_ModelParameterType().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelParameterDefinition_ModelParameterType().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelParameterDefinition_ModelParameterType().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_ModelParameterType, a, b2);
      }
      static $() {
        return ["ModelParameterDefinition.ModelParameterType|1 boolean_parameter #0?|2 enum_parameter #1?", ModelParameterDefinition_BooleanParameterDefinition, ModelParameterDefinition_EnumParameterDefinition];
      }
    };
    ModelParameterDefinition_BooleanParameterDefinition = class _ModelParameterDefinition_BooleanParameterDefinition extends __protoMessage3140 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelParameterDefinition_BooleanParameterDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelParameterDefinition_BooleanParameterDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelParameterDefinition_BooleanParameterDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_BooleanParameterDefinition, a, b2);
      }
      static $() {
        return ["ModelParameterDefinition.BooleanParameterDefinition|1 values #0*", ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue];
      }
    };
    ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue = class _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue extends __protoMessage3140 {
      constructor(data) {
        super();
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue, a, b2);
      }
      static $() {
        return ["ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 default_blocked_in_admin_allowlist 8?|5 hide_from_user_picker_when_admin_blocked 8?|6 blocked_by_admin_allowlist 8?"];
      }
    };
    ModelParameterDefinition_EnumParameterDefinition = class _ModelParameterDefinition_EnumParameterDefinition extends __protoMessage3140 {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelParameterDefinition_EnumParameterDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelParameterDefinition_EnumParameterDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelParameterDefinition_EnumParameterDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_EnumParameterDefinition, a, b2);
      }
      static $() {
        return ["ModelParameterDefinition.EnumParameterDefinition|1 values #0*", ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue];
      }
    };
    ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue = class _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue extends __protoMessage3140 {
      constructor(data) {
        super();
        this.value = "";
        this.modelPickerBadges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue, a, b2);
      }
      static $() {
        return ["ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 blocked_by_admin_allowlist 8?|5 markdown_tooltip 9?|6 model_picker_badges #0*", AvailableModelsResponse_ModelPickerBadge];
      }
    };
    ServerTimeRequest = class _ServerTimeRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServerTimeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServerTimeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServerTimeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerTimeRequest, a, b2);
      }
      static $() {
        return ["ServerTimeRequest"];
      }
    };
    ServerTimeResponse = class _ServerTimeResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.receiveTimestamp = 0;
        this.transmitTimestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServerTimeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServerTimeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServerTimeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerTimeResponse, a, b2);
      }
      static $() {
        return ["ServerTimeResponse|1 receive_timestamp 1|2 transmit_timestamp 1"];
      }
    };
    HealthCheckRequest = class _HealthCheckRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HealthCheckRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HealthCheckRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HealthCheckRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthCheckRequest, a, b2);
      }
      static $() {
        return ["HealthCheckRequest"];
      }
    };
    HealthCheckResponse = class _HealthCheckResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.status = HealthCheckResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HealthCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HealthCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HealthCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthCheckResponse, a, b2);
      }
      static $() {
        return ["HealthCheckResponse|1 status #0", HealthCheckResponse_Status];
      }
    };
    HealthCheckResponse_Status = enumType2(proto3, __protoPackage149, "HealthCheckResponse.Status", [[0, "UNSPECIFIED"], [1, "HEALTHY"]], 1);
    PrivacyCheckRequest = class _PrivacyCheckRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrivacyCheckRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrivacyCheckRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrivacyCheckRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivacyCheckRequest, a, b2);
      }
      static $() {
        return ["PrivacyCheckRequest"];
      }
    };