class Ts extends H {
        constructor(e) {
          super(), this.name = "", this.defaultOn = !1, this.parameterDefinitions = [], this.variants = [], this.legacySlugs = [], this.idAliases = [], this.cloudAgentEffortModes = [], this.modelPickerBadges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ts, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.AvailableModel|1 name 9|2 default_on 8|3 is_long_context_only 8?|4 is_chat_only 8?|5 supports_agent 8?|6 degradation_status #0?|7 price 1?|8 tooltip_data #1?|20 tooltip_data_for_max_mode #1?|9 supports_thinking 8?|10 supports_images 8?|11 supports_auto_context 8?|12 auto_context_max_tokens 5?|13 auto_context_extended_max_tokens 5?|14 supports_max_mode 8?|19 supports_non_max_mode 8?|15 context_token_limit 5?|16 context_token_limit_for_max_mode 5?|17 client_display_name 9?|18 server_model_name 9?|21 is_recommended_for_background_composer 8?|22 supports_plan_mode 8?|25 supports_sandboxing 8?|23 is_user_added 8?|24 inputbox_short_model_name 9?|26 supports_cmd_k 8?|27 only_supports_cmd_k 8?|28 background_composer_sort_order 5?|29 parameter_definitions #2*|30 variants #3*|32 cloud_agent_effort_mode #4?|33 cloud_migrate_to_model 9?|34 upgrade_model_id 9?|35 is_hidden 8?|36 legacy_slugs 9*|37 id_aliases 9*|38 named_model_section_index 5?|39 tagline 9?|40 visible_in_routed_model_view 8?|41 vendor_name 9?|42 vendor #5?|43 default_disabled_in_admin_allowlist 8?|44 cloud_agent_effort_modes #4*|45 supports_smart_mode_classifier 8?|46 requires_data_retention 8?|47 reason_for_zdr_consent_block 9?|48 model_picker_badges #6*", Ss, Is, $s, Ps, Y, xs, Es];
        }
      }
      class Ps extends H {
        constructor(e) {
          super(), this.parameterValues = [], this.displayName = "", this.isMaxMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ps, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelVariantConfig|1 parameter_values #0*|2 display_name 9|8 display_name_outside_picker 9?|3 is_max_mode 8|4 is_default_max_config 8?|5 is_default_non_max_config 8?|6 tooltip_data #1?|7 tagline 9?|9 variant_string_representation 9?|10 confirmation_dialogue #2?|11 legacy_slug 9?", u.SR, Is, As];
        }
      }
      class As extends H {
        constructor(e) {
          super(), this.title = "", this.body = "", this.key = "", this.blocksSubmission = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new As().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new As().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new As().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(As, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ConfirmationDialogue|1 title 9|2 body 9|3 key 9|4 blocks_submission 8|5 presentation #0?", Js];
        }
      }
      var Js = (0, v.QT)(n.proto3, z, "AvailableModelsResponse.ConfirmationDialogue.Presentation", [[0, "UNSPECIFIED"], [1, "POST_PICKER_WARNING"]], 1);
      class Rs extends H {
        constructor(e) {
          super(), this.defaultModel = "", this.fallbackModels = [], this.bestOfNDefaultModels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rs, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.FeatureModelConfig|1 default_model 9|2 fallback_models 9*|3 best_of_n_default_models 9*"];
        }
      }
      class Bs extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bs, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration|1 routed_model_view_config #0|2 named_models_view_config #1|3 hide_search_bar 8?|4 hide_add_models 8?|5 model_selection_restriction_message 9?", Ms, Ds];
        }
      }
      class Ms extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ms, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig|1 title 9?|2 routed_model_view_to_named_view_toggle #0?|3 routed_model_view_to_named_view_button #1?|4 hide_search_bar 8?|5 hide_routed_model_view 8?", qs, Os];
        }
      }
      class qs extends H {
        constructor(e) {
          super(), this.titleMarkdown = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qs, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewToggle|1 title_markdown 9|2 subtitle 9?|3 set_to_last_named_model 8?"];
        }
      }
      class Os extends H {
        constructor(e) {
          super(), this.markdown = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Os, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewButton|1 markdown 9"];
        }
      }
      class Ds extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ds, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig|2 named_view_to_routed_model_view_toggle #0?|3 named_view_to_routed_model_view_no_button #1?|4 named_view_to_routed_model_view_button #2?", Ns, Us, Fs];
        }
      }
      class Ns extends H {
        constructor(e) {
          super(), this.markdown = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ns, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewToggle|1 markdown 9"];
        }
      }
      class Us extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Us, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewNoButton"];
        }
      }
      class Fs extends H {
        constructor(e) {
          super(), this.markdown = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fs, e, t);
        }
        static $() {
          return ["AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewButton|1 markdown 9"];
        }
      }
      class $s extends H {
        constructor(e) {
          super(), this.id = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($s, e, t);
        }
        static $() {
          return ["ModelParameterDefinition|1 id 9|2 name 9|3 markdown_tooltip 9?|4 parameter_type #0|5 is_cycleable_by_hotkey 8?", Ls];
        }
      }
      class Ls extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ls, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.ModelParameterType|1 boolean_parameter #0?|2 enum_parameter #1?", js, zs];
        }
      }
      class js extends H {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new js().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new js().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new js().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(js, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.BooleanParameterDefinition|1 values #0*", Gs];
        }
      }
      class Gs extends H {
        constructor(e) {
          super(), this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gs, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 default_blocked_in_admin_allowlist 8?|5 hide_from_user_picker_when_admin_blocked 8?|6 blocked_by_admin_allowlist 8?"];
        }
      }
      class zs extends H {
        constructor(e) {
          super(), this.values = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zs, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.EnumParameterDefinition|1 values #0*", Hs];
        }
      }
      class Hs extends H {
        constructor(e) {
          super(), this.value = "", this.modelPickerBadges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hs, e, t);
        }
        static $() {
          return ["ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue|1 value 9|2 display_name 9?|3 increases_model_cost 8?|4 blocked_by_admin_allowlist 8?|5 markdown_tooltip 9?|6 model_picker_badges #0*", Es];
        }
      }
      class Ws extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ws, e, t);
        }
        static $() {
          return ["ServerTimeRequest"];
        }
      }
      class Ks extends H {
        constructor(e) {
          super(), this.receiveTimestamp = 0, this.transmitTimestamp = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ks, e, t);
        }
        static $() {
          return ["ServerTimeResponse|1 receive_timestamp 1|2 transmit_timestamp 1"];
        }
      }
      class Vs extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vs, e, t);
        }
        static $() {
          return ["HealthCheckRequest"];
        }
      }
      class Ys extends H {
        constructor(e) {
          super(), this.status = Zs.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ys, e, t);
        }
        static $() {
          return ["HealthCheckResponse|1 status #0", Zs];
        }
      }
      var Zs = (0, v.QT)(n.proto3, z, "HealthCheckResponse.Status", [[0, "UNSPECIFIED"], [1, "HEALTHY"]], 1);
      class Qs extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qs, e, t);
        }
        static $() {
          return ["PrivacyCheckRequest"];
        }
      }
      class Xs extends H {
        constructor(e) {
          super(), this.isOnPrivacyPod = !1, this.isGhostModeOn = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xs, e, t);
        }
        static $() {
          return ["PrivacyCheckResponse|1 is_on_privacy_pod 8|2 is_ghost_mode_on 8"];
        }
      }
      class eo extends H {
        constructor(e) {
          super(), this.timeLeft = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eo, e, t);
        }
        static $() {
          return ["TimeLeftHealthCheckResponse|1 time_left 9"];
        }
      }
      class to extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], this.promptCodeBlocks = [], this.sessionId = "", this.fastMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new to().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new to().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new to().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(to, e, t);
        }
        static $() {
          return ["StreamGenerateRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 linter_errors #6|12 prompt_code_blocks #4*|14 session_id 9|13 cmd_k_debug_info #7|15 fast_mode 8|16 original_request #8", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm, i.wZ, i.n6, to];
        }
      }
      class ro extends H {
        constructor(e) {
          super(), this.chunk = "", this.fileContext = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ro().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ro().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ro().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ro, e, t);
        }
        static $() {
          return ["ReviewRequest|1 chunk 9|2 file_context 9|3 chunk_range #0|4 diff_string 9?|5 custom_instructions 9?", i.MT];
        }
      }
      class no extends H {
        constructor(e) {
          super(), this.text = "", this.type = so.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new no().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new no().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new no().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(no, e, t);
        }
        static $() {
          return ["ReviewChatMessage|1 text 9|2 type #0", so];
        }
      }
      var so = (0, v.QT)(n.proto3, z, "ReviewChatMessage.ReviewChatMessageType", [[0, "UNSPECIFIED"], [1, "HUMAN"], [2, "AI"]], 1);
      class oo extends H {
        constructor(e) {
          super(), this.chunk = "", this.fileContext = "", this.messages = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oo, e, t);
        }
        static $() {
          return ["ReviewChatRequest|1 chunk 9|2 file_context 9|3 chunk_range #0|4 messages #1*", i.MT, no];
        }
      }
      class io extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new io().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new io().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new io().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(io, e, t);
        }
        static $() {
          return ["ReviewChatResponse|1 text 9|2 should_resolve 8?"];
        }
      }
      class ao extends H {
        constructor(e) {
          super(), this.id = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ao().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ao().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ao().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ao, e, t);
        }
        static $() {
          return ["ReviewBug|1 id 9|2 start_line 5?|3 end_line 5?|4 description 9?|5 severity 5?|6 tldr 9?"];
        }
      }
      class co extends H {
        constructor(e) {
          super(), this.text = "", this.bugs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new co().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new co().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new co().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(co, e, t);
        }
        static $() {
          return ["ReviewResponse|1 text 9|2 prompt 9?|3 tldr 9?|4 is_bug 8?|5 bugs #0*", ao];
        }
      }
      class lo extends H {
        constructor(e) {
          super(), this.conversation = [], this.isCmdI = !1, this.files = [], this.useFastApply = !1, this.fastApplyModelType = uo.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lo, e, t);
        }
        static $() {
          return ["SlashEditRequest|2 current_file #0|3 conversation #1*|4 explicit_context #2|7 model_details #3|8 is_cmd_i 8|11 summary 9?|12 summary_up_until_index 5?|13 should_use_turbo_debug_prompt 8?|14 edit_selection #4?|15 files #0*|16 clicked_code_block_contents 9?|17 is_an_optimistic_request_for_caching_and_linting 8?|18 specific_instructions 9?|19 use_fast_apply 8|20 fast_apply_model_type #5|25 use_chunk_speculation_for_long_files 8?|26 parent_request_id 9?|27 source #6?|28 is_reapply 8?|29 willing_to_pay_extra_for_speed 8?|30 attempt_number 5?|31 should_throw_timeout_error 8?", i.qW, s.hS, i.Y1, i.Gm, i.MT, uo, b];
        }
      }
      var uo = (0, v.QT)(n.proto3, z, "SlashEditRequest.FastApplyModelType", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "DEEPSEEK"], [3, "SONNET"], [4, "OPUS_DIFF"], [5, "SMART_REWRITE"], [6, "GPT4"], [7, "GPT4_NOSPEC"], [8, "SMART_REWRITE_NOSPEC"], [9, "OPUS"], [10, "HAIKU"], [11, "GPT4O_NOSPEC"], [12, "GPT4O_DIFF"], [13, "CODESTRAL_REWRITE"], [14, "DEEPSEEK_33B"], [15, "SONNET_35_DIFF"], [16, "SONNET_35_REWRITE"], [17, "PROMPTED_DEEPSEEK_V2"], [18, "CODESTRAL_REWRITE_OLD"], [19, "CODESTRAL_REWRITE_FP16"], [20, "DEEPSEEK_33B_V2"], [21, "CODESTRAL_V4"], [22, "CODESTRAL_V5"], [23, "CODESTRAL_V6"], [24, "CODESTRAL_V7"]], 1);
      class po extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new po().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new po().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new po().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(po, e, t);
        }
        static $() {
          return ["SlashEditResponse|1 cmd_k_response #0", m.Z$];
        }
      }
      class mo extends H {
        constructor(e) {
          super(), this.originalLines = [], this.newLines = [], this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mo, e, t);
        }
        static $() {
          return ["SlashEditPreviousEdit|1 original_lines 9*|2 new_lines 9*|3 relative_workspace_path 9|4 range #0", i.MT];
        }
      }
      class ho extends H {
        constructor(e) {
          super(), this.conversation = [], this.previousEdits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ho().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ho().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ho().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ho, e, t);
        }
        static $() {
          return ["SlashEditFollowUpWithPreviousEditsRequest|1 conversation #0*|2 model_details #1|3 previous_edits #2*", s.hS, i.Gm, mo];
        }
      }
      class fo extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fo, e, t);
        }
        static $() {
          return ["StreamSlashEditFollowUpWithPreviousEditsResponse|1 chat #0 response|2 edits_to_update #1 response", go, yo];
        }
      }
      class go extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new go().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new go().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new go().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(go, e, t);
        }
        static $() {
          return ["StreamSlashEditFollowUpWithPreviousEditsResponse.Chat|1 text 9"];
        }
      }
      class yo extends H {
        constructor(e) {
          super(), this.previousEdits = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yo, e, t);
        }
        static $() {
          return ["StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate|1 previous_edits #0*", mo];
        }
      }
      class wo extends H {
        constructor(e) {
          super(), this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wo, e, t);
        }
        static $() {
          return ["StreamFastEditRequest|1 current_file #0|3 repositories #1*|4 explicit_context #2|5 workspace_root_path 9?|6 query 9|7 code_blocks #3*|9 model_details #4|10 documentation_identifiers 9*|11 linter_errors #5", i.qW, h.bn, i.Y1, i.NG, i.Gm, i.wZ];
        }
      }
      class vo extends H {
        constructor(e) {
          super(), this.lineNumber = 0, this.replaceNumLines = 0, this.editUuid = "", this.resetNewLines = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vo, e, t);
        }
        static $() {
          return ["StreamFastEditResponse|2 line_number 5|3 replace_num_lines 5|5 edit_uuid 9|4 done 8?|6 new_line 9?|7 reset_new_lines 8"];
        }
      }
      class _o extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], this.promptCodeBlocks = [], this.sessionId = "", this.fastMode = !1, this.images = [], this.links = [], this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_o, e, t);
        }
        static $() {
          return ["StreamEditRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 linter_errors #6|12 prompt_code_blocks #4*|14 session_id 9|13 cmd_k_debug_info #7|15 fast_mode 8|16 original_request #8|17 images #9*|18 links #10*|19 rules #11*", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm, i.wZ, i.n6, _o, i.UR, i.LI, i.DX];
        }
      }
      class bo extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bo, e, t);
        }
        static $() {
          return ["PreloadEditRequest|1 req #0", _o];
        }
      }
      class So extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new So().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new So().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new So().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(So, e, t);
        }
        static $() {
          return ["PreloadEditResponse"];
        }
      }
      class ko extends H {
        constructor(e) {
          super(), this.chunksToAnalyze = [], this.dismissedBugs = [], this.activeBugs = [], this.lintRules = [], this.clients = [], this.forceEnableDiscriminators = [], this.forceDisableDiscriminators = [], this.forceEnableGenerators = [], this.forceDisableGenerators = [], this.version = 0, this.debugMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ko().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ko().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ko().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ko, e, t);
        }
        static $() {
          return ["StreamAiLintBugRequest|1 chunks_to_analyze #0*|4 explicit_context #1|5 workspace_root_path 9?|9 model_details #2|10 dismissed_bugs #3*|11 active_bugs #3*|12 lint_rules #4*|14 clients #5*|17 force_enable_discriminators #6*|18 force_disable_discriminators #6*|19 force_enable_generators #7*|20 force_disable_generators #7*|21 version 5|15 discriminator_options #8?|16 debug_mode 8", Io, i.Y1, i.Gm, C, P, xo, I, x, Eo];
        }
      }
      class Io extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.contextLinesBefore = [], this.contextLinesAfter = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Io().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Io().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Io().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Io, e, t);
        }
        static $() {
          return ["StreamAiLintBugRequest.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 context_lines_before 9*|5 context_lines_after 9*"];
        }
      }
      class xo extends H {
        constructor(e) {
          super(), this.chunks = [], this.referredStartLines = [], this.referredEndLines = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xo, e, t);
        }
        static $() {
          return ["StreamAiLintBugRequest.CodeChunkList|13 chunks #0*|14 referred_start_lines 5*|15 referred_end_lines 5*", Io];
        }
      }