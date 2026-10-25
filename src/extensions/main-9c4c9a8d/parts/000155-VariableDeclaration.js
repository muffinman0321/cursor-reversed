const AvailableModelsResponse_TooltipData = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.TooltipData", () => [{
      no: 1,
      name: "primary_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "secondary_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "secondary_warning_text",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "icon",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "tertiary_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "tertiary_text_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "markdown_content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "AvailableModelsResponse_TooltipData"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelVendor
     */
    const AvailableModelsResponse_ModelVendor = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelVendor", () => [{
      no: 1,
      name: "id",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AvailableModelsResponse_ModelVendorId)
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AvailableModelsResponse_ModelVendor"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerBadge
     */
    const AvailableModelsResponse_ModelPickerBadge = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerBadge", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "variant",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AvailableModelsResponse_ModelPickerBadge_Variant)
    }, {
      no: 3,
      name: "dismiss_on_selection",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }], {
      localName: "AvailableModelsResponse_ModelPickerBadge"
    });

    /**
     * @generated from enum aiserver.v1.AvailableModelsResponse.ModelPickerBadge.Variant
     */
    const AvailableModelsResponse_ModelPickerBadge_Variant = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AvailableModelsResponse.ModelPickerBadge.Variant", [{
      no: 0,
      name: "VARIANT_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "VARIANT_ACCENT",
      localName: "ACCENT"
    }, {
      no: 2,
      name: "VARIANT_NEUTRAL",
      localName: "NEUTRAL"
    }, {
      no: 3,
      name: "VARIANT_SUCCESS",
      localName: "SUCCESS"
    }, {
      no: 4,
      name: "VARIANT_WARN",
      localName: "WARN"
    }, {
      no: 5,
      name: "VARIANT_DANGER",
      localName: "DANGER"
    }]);

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.AvailableModel
     */
    const AvailableModelsResponse_AvailableModel = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.AvailableModel", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "default_on",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "is_long_context_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "is_chat_only",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "supports_agent",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "degradation_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AvailableModelsResponse_DegradationStatus),
      opt: true
    }, {
      no: 7,
      name: "price",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */,
      opt: true
    }, {
      no: 8,
      name: "tooltip_data",
      kind: "message",
      T: AvailableModelsResponse_TooltipData,
      opt: true
    }, {
      no: 20,
      name: "tooltip_data_for_max_mode",
      kind: "message",
      T: AvailableModelsResponse_TooltipData,
      opt: true
    }, {
      no: 9,
      name: "supports_thinking",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 10,
      name: "supports_images",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 11,
      name: "supports_auto_context",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 12,
      name: "auto_context_max_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 13,
      name: "auto_context_extended_max_tokens",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 14,
      name: "supports_max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 19,
      name: "supports_non_max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 15,
      name: "context_token_limit",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 16,
      name: "context_token_limit_for_max_mode",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 17,
      name: "client_display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 18,
      name: "server_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 21,
      name: "is_recommended_for_background_composer",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 22,
      name: "supports_plan_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 25,
      name: "supports_sandboxing",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 23,
      name: "is_user_added",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 24,
      name: "inputbox_short_model_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 26,
      name: "supports_cmd_k",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 27,
      name: "only_supports_cmd_k",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 28,
      name: "background_composer_sort_order",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 29,
      name: "parameter_definitions",
      kind: "message",
      T: ModelParameterDefinition,
      repeated: true
    }, {
      no: 30,
      name: "variants",
      kind: "message",
      T: AvailableModelsResponse_ModelVariantConfig,
      repeated: true
    }, {
      no: 32,
      name: "cloud_agent_effort_mode",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentEffortMode),
      opt: true
    }, {
      no: 33,
      name: "cloud_migrate_to_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 34,
      name: "upgrade_model_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 35,
      name: "is_hidden",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 36,
      name: "legacy_slugs",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 37,
      name: "id_aliases",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 38,
      name: "named_model_section_index",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 39,
      name: "tagline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 40,
      name: "visible_in_routed_model_view",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 41,
      name: "vendor_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 42,
      name: "vendor",
      kind: "message",
      T: AvailableModelsResponse_ModelVendor,
      opt: true
    }, {
      no: 43,
      name: "default_disabled_in_admin_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 44,
      name: "cloud_agent_effort_modes",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(CloudAgentEffortMode),
      repeated: true
    }, {
      no: 45,
      name: "supports_smart_mode_classifier",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 46,
      name: "requires_data_retention",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 47,
      name: "reason_for_zdr_consent_block",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 48,
      name: "model_picker_badges",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerBadge,
      repeated: true
    }], {
      localName: "AvailableModelsResponse_AvailableModel"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelVariantConfig
     */
    const AvailableModelsResponse_ModelVariantConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelVariantConfig", () => [{
      no: 1,
      name: "parameter_values",
      kind: "message",
      T: _agent_v1_requested_model_pb_js__WEBPACK_IMPORTED_MODULE_7__.RequestedModel_ModelParameterValue,
      repeated: true
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 8,
      name: "display_name_outside_picker",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "is_max_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "is_default_max_config",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "is_default_non_max_config",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "tooltip_data",
      kind: "message",
      T: AvailableModelsResponse_TooltipData,
      opt: true
    }, {
      no: 7,
      name: "tagline",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "variant_string_representation",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "confirmation_dialogue",
      kind: "message",
      T: AvailableModelsResponse_ConfirmationDialogue,
      opt: true
    }, {
      no: 11,
      name: "legacy_slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "AvailableModelsResponse_ModelVariantConfig"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ConfirmationDialogue
     */
    const AvailableModelsResponse_ConfirmationDialogue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ConfirmationDialogue", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "body",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "blocks_submission",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "presentation",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(AvailableModelsResponse_ConfirmationDialogue_Presentation),
      opt: true
    }], {
      localName: "AvailableModelsResponse_ConfirmationDialogue"
    });

    /**
     * @generated from enum aiserver.v1.AvailableModelsResponse.ConfirmationDialogue.Presentation
     */
    const AvailableModelsResponse_ConfirmationDialogue_Presentation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.AvailableModelsResponse.ConfirmationDialogue.Presentation", [{
      no: 0,
      name: "PRESENTATION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "PRESENTATION_POST_PICKER_WARNING",
      localName: "POST_PICKER_WARNING"
    }]);

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.FeatureModelConfig
     */
    const AvailableModelsResponse_FeatureModelConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.FeatureModelConfig", () => [{
      no: 1,
      name: "default_model",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "fallback_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "best_of_n_default_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "AvailableModelsResponse_FeatureModelConfig"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration", () => [{
      no: 1,
      name: "routed_model_view_config",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig
    }, {
      no: 2,
      name: "named_models_view_config",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig
    }, {
      no: 3,
      name: "hide_search_bar",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "hide_add_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "model_selection_restriction_message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "routed_model_view_to_named_view_toggle",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle,
      opt: true
    }, {
      no: 3,
      name: "routed_model_view_to_named_view_button",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton,
      opt: true
    }, {
      no: 4,
      name: "hide_search_bar",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "hide_routed_model_view",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig"
    });

    /**
     * A toggle which lives at the top of the routed model view.
     *
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewToggle
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewToggle", () => [{
      no: 1,
      name: "title_markdown",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "subtitle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "set_to_last_named_model",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle"
    });

    /**
     * A button which lives at the bottom of the routed model view.
     *
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewButton
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewButton", () => [{
      no: 1,
      name: "markdown",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig", () => [{
      no: 2,
      name: "named_view_to_routed_model_view_toggle",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle,
      opt: true
    }, {
      no: 3,
      name: "named_view_to_routed_model_view_no_button",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton,
      opt: true
    }, {
      no: 4,
      name: "named_view_to_routed_model_view_button",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton,
      opt: true
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewToggle
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewToggle", () => [{
      no: 1,
      name: "markdown",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewNoButton
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewNoButton", [], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton"
    });

    /**
     * @generated from message aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewButton
     */
    const AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewButton", () => [{
      no: 1,
      name: "markdown",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton"
    });

    /**
     * @generated from message aiserver.v1.ModelParameterDefinition
     */
    const ModelParameterDefinition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelParameterDefinition", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "markdown_tooltip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "parameter_type",
      kind: "message",
      T: ModelParameterDefinition_ModelParameterType
    }, {
      no: 5,
      name: "is_cycleable_by_hotkey",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * Wrapper message for parameter type - exactly one of the inner fields should be set
     * Using separate optional fields instead of oneof for serialization compatibility
     *
     * @generated from message aiserver.v1.ModelParameterDefinition.ModelParameterType
     */
    const ModelParameterDefinition_ModelParameterType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelParameterDefinition.ModelParameterType", () => [{
      no: 1,
      name: "boolean_parameter",
      kind: "message",
      T: ModelParameterDefinition_BooleanParameterDefinition,
      opt: true
    }, {
      no: 2,
      name: "enum_parameter",
      kind: "message",
      T: ModelParameterDefinition_EnumParameterDefinition,
      opt: true
    }], {
      localName: "ModelParameterDefinition_ModelParameterType"
    });

    /**
     * @generated from message aiserver.v1.ModelParameterDefinition.BooleanParameterDefinition
     */
    const ModelParameterDefinition_BooleanParameterDefinition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelParameterDefinition.BooleanParameterDefinition", () => [{
      no: 1,
      name: "values",
      kind: "message",
      T: ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue,
      repeated: true
    }], {
      localName: "ModelParameterDefinition_BooleanParameterDefinition"
    });

    /**
     * @generated from message aiserver.v1.ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue
     */
    const ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "increases_model_cost",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "default_blocked_in_admin_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "hide_from_user_picker_when_admin_blocked",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 6,
      name: "blocked_by_admin_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue"
    });

    /**
     * @generated from message aiserver.v1.ModelParameterDefinition.EnumParameterDefinition
     */
    const ModelParameterDefinition_EnumParameterDefinition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelParameterDefinition.EnumParameterDefinition", () => [{
      no: 1,
      name: "values",
      kind: "message",
      T: ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue,
      repeated: true
    }], {
      localName: "ModelParameterDefinition_EnumParameterDefinition"
    });

    /**
     * @generated from message aiserver.v1.ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue
     */
    const ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue", () => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "display_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "increases_model_cost",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 4,
      name: "blocked_by_admin_allowlist",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 5,
      name: "markdown_tooltip",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "model_picker_badges",
      kind: "message",
      T: AvailableModelsResponse_ModelPickerBadge,
      repeated: true
    }], {
      localName: "ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue"
    });

    /**
     * @generated from message aiserver.v1.ServerTimeRequest
     */
    const ServerTimeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServerTimeRequest", []);

    /**
     * @generated from message aiserver.v1.ServerTimeResponse
     */
    const ServerTimeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ServerTimeResponse", () => [{
      no: 1,
      name: "receive_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }, {
      no: 2,
      name: "transmit_timestamp",
      kind: "scalar",
      T: 1 /* ScalarType.DOUBLE */
    }]);

    /**
     * @generated from message aiserver.v1.HealthCheckRequest
     */
    const HealthCheckRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HealthCheckRequest", []);

    /**
     * the health check always responds with Healthy if healthy
     * if unhealthy, we respond with a 503 status code
     *
     * @generated from message aiserver.v1.HealthCheckResponse
     */
    const HealthCheckResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.HealthCheckResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(HealthCheckResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.HealthCheckResponse.Status
     */
    const HealthCheckResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.HealthCheckResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_HEALTHY",
      localName: "HEALTHY"
    }]);

    /**
     * @generated from message aiserver.v1.PrivacyCheckRequest
     */
    const PrivacyCheckRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivacyCheckRequest", []);

    /**
     * @generated from message aiserver.v1.PrivacyCheckResponse
     */
    const PrivacyCheckResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivacyCheckResponse", () => [{
      no: 1,
      name: "is_on_privacy_pod",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "is_ghost_mode_on",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.TimeLeftHealthCheckResponse
     */
    const TimeLeftHealthCheckResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TimeLeftHealthCheckResponse", () => [{
      no: 1,
      name: "time_left",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.StreamGenerateRequest
     */
    const StreamGenerateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StreamGenerateRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CurrentFileInfo
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: _chat_pb_js__WEBPACK_IMPORTED_MODULE_1__.ConversationMessage,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: _repository_pb_js__WEBPACK_IMPORTED_MODULE_11__.RepositoryInfo,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ExplicitContext
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "query",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.ModelDetails
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LinterErrors
    }, {
      no: 12,
      name: "prompt_code_blocks",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CodeBlock,
      repeated: true
    }, {
      no: 14,
      name: "session_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 13,
      name: "cmd_k_debug_info",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.CmdKDebugInfo
    }, {
      no: 15,
      name: "fast_mode",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 16,
      name: "original_request",
      kind: "message",
      T: StreamGenerateRequest
    }]);

    /**
     * @generated from message aiserver.v1.ReviewRequest
     */
    const ReviewRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewRequest", () => [{
      no: 1,
      name: "chunk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "chunk_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }, {
      no: 4,
      name: "diff_string",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "custom_instructions",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ReviewChatMessage
     */
    const ReviewChatMessage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewChatMessage", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "type",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ReviewChatMessage_ReviewChatMessageType)
    }]);

    /**
     * @generated from enum aiserver.v1.ReviewChatMessage.ReviewChatMessageType
     */
    const ReviewChatMessage_ReviewChatMessageType = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ReviewChatMessage.ReviewChatMessageType", [{
      no: 0,
      name: "REVIEW_CHAT_MESSAGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REVIEW_CHAT_MESSAGE_TYPE_HUMAN",
      localName: "HUMAN"
    }, {
      no: 2,
      name: "REVIEW_CHAT_MESSAGE_TYPE_AI",
      localName: "AI"
    }]);

    /**
     * @generated from message aiserver.v1.ReviewChatRequest
     */
    const ReviewChatRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewChatRequest", () => [{
      no: 1,
      name: "chunk",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "file_context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "chunk_range",
      kind: "message",
      T: _utils_pb_js__WEBPACK_IMPORTED_MODULE_3__.LineRange
    }, {
      no: 4,
      name: "messages",
      kind: "message",
      T: ReviewChatMessage,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.ReviewChatResponse
     */
    const ReviewChatResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ReviewChatResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "should_resolve",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);