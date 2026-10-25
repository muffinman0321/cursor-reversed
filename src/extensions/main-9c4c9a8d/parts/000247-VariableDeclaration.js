const StartUnifiedCheckoutResponse_Outcome = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.StartUnifiedCheckoutResponse.Outcome", [{
      no: 0,
      name: "OUTCOME_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "OUTCOME_CHECKOUT",
      localName: "CHECKOUT"
    }, {
      no: 2,
      name: "OUTCOME_UNIFY_REQUIRED",
      localName: "UNIFY_REQUIRED"
    }, {
      no: 3,
      name: "OUTCOME_ALREADY_SUBSCRIBED",
      localName: "ALREADY_SUBSCRIBED"
    }, {
      no: 4,
      name: "OUTCOME_NOT_AVAILABLE",
      localName: "NOT_AVAILABLE"
    }, {
      no: 5,
      name: "OUTCOME_UNAVAILABLE",
      localName: "UNAVAILABLE"
    }]);

    /**
     * @generated from message aiserver.v1.ParkUnifyGrokOAuthForAppSheetRequest
     */
    const ParkUnifyGrokOAuthForAppSheetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ParkUnifyGrokOAuthForAppSheetResponse
     */
    const ParkUnifyGrokOAuthForAppSheetResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParkUnifyGrokOAuthForAppSheetResponse", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteUnifyGrokOAuthFromAppSheetRequest
     */
    const CompleteUnifyGrokOAuthFromAppSheetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteUnifyGrokOAuthFromAppSheetRequest", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "verifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A validated team draft, as StartUnifiedTeamCheckout stored it.
     *
     * @generated from message aiserver.v1.UnifiedTeamStartDraft
     */
    const UnifiedTeamStartDraft = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnifiedTeamStartDraft", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "privacy_mode_forced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "yearly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ResolveUnifiedTeamStartRequest
     */
    const ResolveUnifiedTeamStartRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartRequest", []);

    /**
     * @generated from message aiserver.v1.ResolveUnifiedTeamStartResponse
     */
    const ResolveUnifiedTeamStartResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ResolveUnifiedTeamStartResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ResolveUnifiedTeamStartResponse_State)
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "draft",
      kind: "message",
      T: UnifiedTeamStartDraft
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "tiers",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * Where /team/start sends the caller next. StartUnifiedTeamCheckout answers the same states.
     *
     * @generated from enum aiserver.v1.ResolveUnifiedTeamStartResponse.State
     */
    const ResolveUnifiedTeamStartResponse_State = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ResolveUnifiedTeamStartResponse.State", [{
      no: 0,
      name: "STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATE_STRIPE",
      localName: "STRIPE"
    }, {
      no: 2,
      name: "STATE_TEAM_READY",
      localName: "TEAM_READY"
    }, {
      no: 3,
      name: "STATE_ALREADY_ON_TEAM",
      localName: "ALREADY_ON_TEAM"
    }, {
      no: 4,
      name: "STATE_NAME_TEAM",
      localName: "NAME_TEAM"
    }, {
      no: 5,
      name: "STATE_CHECKOUT",
      localName: "CHECKOUT"
    }, {
      no: 6,
      name: "STATE_AWAITING_PAYMENT",
      localName: "AWAITING_PAYMENT"
    }, {
      no: 7,
      name: "STATE_CREATING_TEAM",
      localName: "CREATING_TEAM"
    }, {
      no: 8,
      name: "STATE_UNIFY_REQUIRED",
      localName: "UNIFY_REQUIRED"
    }, {
      no: 9,
      name: "STATE_ALREADY_ON_PLAN",
      localName: "ALREADY_ON_PLAN"
    }, {
      no: 10,
      name: "STATE_NOT_AVAILABLE",
      localName: "NOT_AVAILABLE"
    }, {
      no: 11,
      name: "STATE_UNAVAILABLE",
      localName: "UNAVAILABLE"
    }, {
      no: 12,
      name: "STATE_CREATE_FAILED",
      localName: "CREATE_FAILED"
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifiedTeamCheckoutRequest
     */
    const StartUnifiedTeamCheckoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutRequest", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "yearly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "team",
      kind: "message",
      T: CreateTeamRequest
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifiedTeamCheckoutResponse
     */
    const StartUnifiedTeamCheckoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifiedTeamCheckoutResponse", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ResolveUnifiedTeamStartResponse_State)
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateGrokSignInLinkRequest
     */
    const CreateGrokSignInLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGrokSignInLinkRequest", () => [{
      no: 1,
      name: "return_to",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "cursor_return_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateGrokSignInLinkResponse
     */
    const CreateGrokSignInLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateGrokSignInLinkResponse", () => [{
      no: 1,
      name: "sign_in_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ParkUnifyXLoginForAppSheetRequest
     */
    const ParkUnifyXLoginForAppSheetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "state",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.ParkUnifyXLoginForAppSheetResponse
     */
    const ParkUnifyXLoginForAppSheetResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ParkUnifyXLoginForAppSheetResponse", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CompleteUnifyXLoginFromAppSheetRequest
     */
    const CompleteUnifyXLoginFromAppSheetRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CompleteUnifyXLoginFromAppSheetRequest", () => [{
      no: 1,
      name: "handle",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "verifier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Stores or clears the OAuth client of a Data Center incoming application
     * link. Members connect their accounts through it.
     *
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest
     */
    const UpdateBitbucketServerInstanceOauthAppRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest", () => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "set_oauth_app",
      kind: "message",
      T: UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp,
      oneof: "action"
    }, {
      no: 3,
      name: "clear_oauth_app",
      kind: "message",
      T: UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp,
      oneof: "action"
    }]);

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp
     */
    const UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.SetOauthApp", () => [{
      no: 1,
      name: "client_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "client_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "UpdateBitbucketServerInstanceOauthAppRequest_SetOauthApp"
    });

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp
     */
    const UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppRequest.ClearOauthApp", [], {
      localName: "UpdateBitbucketServerInstanceOauthAppRequest_ClearOauthApp"
    });

    /**
     * @generated from message aiserver.v1.UpdateBitbucketServerInstanceOauthAppResponse
     */
    const UpdateBitbucketServerInstanceOauthAppResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateBitbucketServerInstanceOauthAppResponse", []);

    /**
     * @generated from message aiserver.v1.RemoveSandMachineRequest
     */
    const RemoveSandMachineRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveSandMachineRequest", () => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveSandMachineResponse
     */
    const RemoveSandMachineResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveSandMachineResponse", []);

    /**
     * @generated from message aiserver.v1.ListUnpaidUsageInvoicesRequest
     */
    const ListUnpaidUsageInvoicesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListUnpaidUsageInvoicesResponse
     */
    const ListUnpaidUsageInvoicesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListUnpaidUsageInvoicesResponse", () => [{
      no: 1,
      name: "invoices",
      kind: "message",
      T: InvoiceInfo,
      repeated: true
    }, {
      no: 2,
      name: "needs_team_admin",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * A Stripe charge on xAI's Stripe account that needs the cardholder: run
     * Stripe.js handleNextAction({clientSecret: client_secret}) with
     * publishable_key, then resend the request with the same idempotency key.
     *
     * @generated from message aiserver.v1.XaiPaymentChallenge
     */
    const XaiPaymentChallenge = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiPaymentChallenge", () => [{
      no: 1,
      name: "client_secret",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "publishable_key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * A partner join parked on xAI's card check for its seat. The cardholder runs
     * payment_challenge, then FinishSeatPaymentCheck reads the charge from xAI.
     * Once that charge has settled, approved is set and payment_challenge is
     * unset, so a refetch does not reopen the check. The join may still be
     * taking its seat.
     *
     * @generated from message aiserver.v1.XaiSeatPaymentCheck
     */
    const XaiSeatPaymentCheck = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.XaiSeatPaymentCheck", () => [{
      no: 1,
      name: "check_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "joiner_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "payment_challenge",
      kind: "message",
      T: XaiPaymentChallenge
    }, {
      no: 4,
      name: "cardholder_unknown",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "expires_at",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 6,
      name: "approved",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListGrokApiKeyAclOptionsRequest
     */
    const ListGrokApiKeyAclOptionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListGrokApiKeyAclOptionsResponse
     */
    const ListGrokApiKeyAclOptionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListGrokApiKeyAclOptionsResponse", () => [{
      no: 1,
      name: "models_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ListGrokApiKeyAclOptionsResponse_CatalogStatus)
    }, {
      no: 2,
      name: "chat_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 3,
      name: "image_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 4,
      name: "video_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 5,
      name: "embedding_models",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "endpoints_status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(ListGrokApiKeyAclOptionsResponse_CatalogStatus)
    }, {
      no: 7,
      name: "endpoints",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from enum aiserver.v1.ListGrokApiKeyAclOptionsResponse.CatalogStatus
     */
    const ListGrokApiKeyAclOptionsResponse_CatalogStatus = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.ListGrokApiKeyAclOptionsResponse.CatalogStatus", [{
      no: 0,
      name: "CATALOG_STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CATALOG_STATUS_AVAILABLE",
      localName: "AVAILABLE"
    }, {
      no: 2,
      name: "CATALOG_STATUS_NOT_OFFERED",
      localName: "NOT_OFFERED"
    }, {
      no: 3,
      name: "CATALOG_STATUS_FAILED",
      localName: "FAILED"
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokApiKeyAccessRequest
     */
    const GetGrokApiKeyAccessRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokApiKeyAccessRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetGrokApiKeyPropagationRequest
     */
    const GetGrokApiKeyPropagationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "api_key_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * Whether a new key works on every Grok inference cluster yet. Grok says new
     * keys typically take between 1 and 10 seconds.
     *
     * @generated from message aiserver.v1.GetGrokApiKeyPropagationResponse
     */
    const GetGrokApiKeyPropagationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokApiKeyPropagationResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(GetGrokApiKeyPropagationResponse_Status)
    }]);

    /**
     * @generated from enum aiserver.v1.GetGrokApiKeyPropagationResponse.Status
     */
    const GetGrokApiKeyPropagationResponse_Status = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.GetGrokApiKeyPropagationResponse.Status", [{
      no: 0,
      name: "STATUS_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STATUS_PENDING",
      localName: "PENDING"
    }, {
      no: 2,
      name: "STATUS_PROPAGATED",
      localName: "PROPAGATED"
    }, {
      no: 3,
      name: "STATUS_UNKNOWN",
      localName: "UNKNOWN"
    }]);

    /**
     * What Grok lets the viewer do with the team's keys, from the viewer's Grok
     * team ACLs and the team's key policy.
     *
     * @generated from message aiserver.v1.GetGrokApiKeyAccessResponse
     */
    const GetGrokApiKeyAccessResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetGrokApiKeyAccessResponse", () => [{
      no: 1,
      name: "known",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "can_view_api_keys",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "can_create_api_keys",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "can_view_management_keys",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "can_create_management_keys",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 6,
      name: "can_manage_files",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 7,
      name: "allow_all_models",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "allow_all_endpoints",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Why Cursor left an X account out of a unification.
     *
     * @generated from message aiserver.v1.UnificationIntentXAccountRefusal
     */
    const UnificationIntentXAccountRefusal = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnificationIntentXAccountRefusal", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "x_username",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "stage",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(UnificationIntentXAccountRefusal_Stage)
    }, {
      no: 4,
      name: "already_linked_to_selected_grok",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from enum aiserver.v1.UnificationIntentXAccountRefusal.Stage
     */
    const UnificationIntentXAccountRefusal_Stage = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeEnum("aiserver.v1.UnificationIntentXAccountRefusal.Stage", [{
      no: 0,
      name: "STAGE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "STAGE_SIGN_IN",
      localName: "SIGN_IN"
    }, {
      no: 2,
      name: "STAGE_FINALIZE",
      localName: "FINALIZE"
    }]);

    /**
     * Kept at the end so adding the waitlist API does not renumber the portal's
     * generated per-signature proto split groups for existing dashboard messages.
     *
     * @generated from message aiserver.v1.GetUnifyWaitlistStatusRequest
     */
    const GetUnifyWaitlistStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusRequest", []);

    /**
     * @generated from message aiserver.v1.GetUnifyWaitlistStatusResponse
     */
    const GetUnifyWaitlistStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetUnifyWaitlistStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_unify_waitlist_pb_js__WEBPACK_IMPORTED_MODULE_14__.UnifyWaitlistStatus)
    }, {
      no: 2,
      name: "joined_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }, {
      no: 3,
      name: "granted_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.JoinUnifyWaitlistRequest
     */
    const JoinUnifyWaitlistRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinUnifyWaitlistRequest", []);

    /**
     * @generated from message aiserver.v1.JoinUnifyWaitlistResponse
     */
    const JoinUnifyWaitlistResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JoinUnifyWaitlistResponse", () => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(_unify_waitlist_pb_js__WEBPACK_IMPORTED_MODULE_14__.UnifyWaitlistStatus)
    }, {
      no: 2,
      name: "joined_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.TeamGroupServiceAccountMember
     */
    const TeamGroupServiceAccountMember = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.TeamGroupServiceAccountMember", () => [{
      no: 1,
      name: "service_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "service_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "owning_team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "owning_team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "joined_at",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 7,
      name: "archived",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupServiceAccountMembersRequest
     */
    const GetTeamGroupServiceAccountMembersRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_public_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamGroupServiceAccountMembersResponse
     */
    const GetTeamGroupServiceAccountMembersResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamGroupServiceAccountMembersResponse", () => [{
      no: 1,
      name: "service_accounts",
      kind: "message",
      T: TeamGroupServiceAccountMember,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddTeamGroupServiceAccountsRequest
     */
    const AddTeamGroupServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "service_account_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.AddTeamGroupServiceAccountsResponse
     */
    const AddTeamGroupServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.AddTeamGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "added_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.RemoveTeamGroupServiceAccountsRequest
     */
    const RemoveTeamGroupServiceAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "group_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "service_account_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.RemoveTeamGroupServiceAccountsResponse
     */
    const RemoveTeamGroupServiceAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.RemoveTeamGroupServiceAccountsResponse", () => [{
      no: 1,
      name: "removed_count",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetPostPurchaseMergeOfferRequest
     */
    const GetPostPurchaseMergeOfferRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferRequest", []);

    /**
     * @generated from message aiserver.v1.GetPostPurchaseMergeOfferResponse
     */
    const GetPostPurchaseMergeOfferResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPostPurchaseMergeOfferResponse", () => [{
      no: 1,
      name: "offered",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Who a private inference policy assigns. A person has the assignment on a
     * team when the team is assigned or any of their groups is.
     *
     * @generated from message aiserver.v1.PrivateInferenceAssignment
     */
    const PrivateInferenceAssignment = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateInferenceAssignment", () => [{
      no: 1,
      name: "all_teams",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 2,
      name: "team_ids",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      repeated: true
    }, {
      no: 3,
      name: "group_ids",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */,
      repeated: true
    }]);

    /**
     * Self-serve private inference policy. Organization admins own it for an
     * organization; a standalone team's admins own it for their team. Takes
     * effect only while Cursor has turned on private inference for the
     * organization (or standalone team). Organization admins, and a standalone
     * team's admins, can always switch, whatever `can_switch` says.
     *
     * @generated from message aiserver.v1.PrivateInferencePolicy
     */
    const PrivateInferencePolicy = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PrivateInferencePolicy", () => [{
      no: 1,
      name: "enrolled",
      kind: "message",
      T: PrivateInferenceAssignment
    }, {
      no: 2,
      name: "can_switch",
      kind: "message",
      T: PrivateInferenceAssignment
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationPrivateInferencePolicyRequest
     */
    const GetOrganizationPrivateInferencePolicyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetOrganizationPrivateInferencePolicyResponse
     */
    const GetOrganizationPrivateInferencePolicyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetOrganizationPrivateInferencePolicyResponse", () => [{
      no: 4,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "policy",
      kind: "message",
      T: PrivateInferencePolicy
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationPrivateInferencePolicyRequest
     */
    const UpdateOrganizationPrivateInferencePolicyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "organization_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "policy",
      kind: "message",
      T: PrivateInferencePolicy
    }]);

    /**
     * @generated from message aiserver.v1.UpdateOrganizationPrivateInferencePolicyResponse
     */
    const UpdateOrganizationPrivateInferencePolicyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateOrganizationPrivateInferencePolicyResponse", () => [{
      no: 1,
      name: "policy",
      kind: "message",
      T: PrivateInferencePolicy
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPrivateInferencePolicyRequest
     */
    const GetTeamPrivateInferencePolicyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetTeamPrivateInferencePolicyResponse
     */
    const GetTeamPrivateInferencePolicyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetTeamPrivateInferencePolicyResponse", () => [{
      no: 5,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 3,
      name: "managed_by_organization",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 4,
      name: "policy",
      kind: "message",
      T: PrivateInferencePolicy,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamPrivateInferencePolicyRequest
     */
    const UpdateTeamPrivateInferencePolicyRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "policy",
      kind: "message",
      T: PrivateInferencePolicy
    }]);

    /**
     * @generated from message aiserver.v1.UpdateTeamPrivateInferencePolicyResponse
     */
    const UpdateTeamPrivateInferencePolicyResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateTeamPrivateInferencePolicyResponse", () => [{
      no: 1,
      name: "policy",
      kind: "message",
      T: PrivateInferencePolicy
    }]);

    /**
     * SetPageAddress messages are declared last on purpose: the portal splits
     * this module into per-RPC-signature groups numbered in declaration order,
     * so a new message in the middle renumbers every later group.
     * Names (or renames) the canvas's page, at any visibility: a private canvas
     * gets its address here and keeps it when shared later. ALREADY_EXISTS when
     * another page holds the slug; INVALID_ARGUMENT for a malformed or reserved one.
     *
     * @generated from message aiserver.v1.SetPageAddressRequest
     */
    const SetPageAddressRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetPageAddressRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "canvas_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.SetPageAddressResponse
     */
    const SetPageAddressResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetPageAddressResponse", () => [{
      no: 1,
      name: "slug",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "page_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);