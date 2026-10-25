GetMeRequest = class _GetMeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMeRequest, a, b2);
      }
      static $() {
        return ["GetMeRequest|1 team_id 5?|2 source_site_hostname 9?|3 include_mobile_app_status 8?"];
      }
    };
    GetUnificationLegacySuperGrokPlanRequest = class _GetUnificationLegacySuperGrokPlanRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnificationLegacySuperGrokPlanRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnificationLegacySuperGrokPlanRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnificationLegacySuperGrokPlanRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnificationLegacySuperGrokPlanRequest, a, b2);
      }
      static $() {
        return ["GetUnificationLegacySuperGrokPlanRequest"];
      }
    };
    GetUnificationLegacySuperGrokPlanResponse = class _GetUnificationLegacySuperGrokPlanResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.plan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnificationLegacySuperGrokPlanResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnificationLegacySuperGrokPlanResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnificationLegacySuperGrokPlanResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnificationLegacySuperGrokPlanResponse, a, b2);
      }
      static $() {
        return ["GetUnificationLegacySuperGrokPlanResponse|1 plan 9"];
      }
    };
    GetMeResponse = class _GetMeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authId = "";
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMeResponse, a, b2);
      }
      static $() {
        return ["GetMeResponse|1 auth_id 9|2 user_id 5|3 email 9?|4 first_name 9?|5 last_name 9?|6 workos_id 9?|7 team_id 5?|8 created_at 9?|9 is_enterprise_user 8?|10 team_name 9?|11 email_domain_type 9?|12 country 9?|13 profile_picture_url 9?|14 cursor_review_onboarding_use_cursor_github_app 8?|15 organization_id 3?|16 organization_public_id 9?|17 is_team_admin 8?|18 has_active_mobile_session 8?|19 public_user_id 9?|20 scm_only_restricted 8?"];
      }
    };
    ListCollapseCandidatesRequest = class _ListCollapseCandidatesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCollapseCandidatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCollapseCandidatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCollapseCandidatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCollapseCandidatesRequest, a, b2);
      }
      static $() {
        return ["ListCollapseCandidatesRequest"];
      }
    };
    CollapseCandidateMembershipSummary = class _CollapseCandidateMembershipSummary extends __protoMessage3116 {
      constructor(data) {
        super();
        this.individualPlan = "";
        this.activeTeamCount = 0;
        this.hasEnterpriseMembership = false;
        this.hasSsoOrScimMembership = false;
        this.activeOrganizationCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CollapseCandidateMembershipSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CollapseCandidateMembershipSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CollapseCandidateMembershipSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CollapseCandidateMembershipSummary, a, b2);
      }
      static $() {
        return ["CollapseCandidateMembershipSummary|1 individual_plan 9|2 active_team_count 5|3 has_enterprise_membership 8|4 has_sso_or_scim_membership 8|5 active_organization_count 5"];
      }
    };
    CollapseCandidateApiKey = class _CollapseCandidateApiKey extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.maskedKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CollapseCandidateApiKey().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CollapseCandidateApiKey().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CollapseCandidateApiKey().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CollapseCandidateApiKey, a, b2);
      }
      static $() {
        return ["CollapseCandidateApiKey|1 name 9|2 masked_key 9"];
      }
    };
    CollapseCandidate = class _CollapseCandidate extends __protoMessage3116 {
      constructor(data) {
        super();
        this.matchReasons = [];
        this.mergeability = CollapseCandidateMergeability.UNSPECIFIED;
        this.blockReasons = [];
        this.suggestedTarget = false;
        this.requiresProof = false;
        this.xaiJitShadow = false;
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CollapseCandidate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CollapseCandidate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CollapseCandidate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CollapseCandidate, a, b2);
      }
      static $() {
        return ["CollapseCandidate|1 cursor_user_id 5?|2 auth_id 9?|3 email 9?|4 display_name 9?|5 workos_id 9?|6 membership #0|7 last_sign_in_at #1?|8 match_reasons #2*|9 mergeability #3|10 block_reasons #4*|11 suggested_target 8|12 suggestion_reason #5?|13 requires_proof 8|14 candidate_reference 9?|15 xai_jit_shadow 8|16 api_keys #6*", CollapseCandidateMembershipSummary, Timestamp, CollapseCandidateMatchReason, CollapseCandidateMergeability, CollapseCandidateBlockReason, CollapseCandidateSuggestionReason, CollapseCandidateApiKey];
      }
    };
    CollapseLinkedGrokAccount = class _CollapseLinkedGrokAccount extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CollapseLinkedGrokAccount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CollapseLinkedGrokAccount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CollapseLinkedGrokAccount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CollapseLinkedGrokAccount, a, b2);
      }
      static $() {
        return ["CollapseLinkedGrokAccount|1 email 9?"];
      }
    };
    ListCollapseCandidatesResponse = class _ListCollapseCandidatesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.candidates = [];
        this.legacyPrivacyAcknowledgementRequired = false;
        this.grokBotDataTransferBlocked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListCollapseCandidatesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListCollapseCandidatesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListCollapseCandidatesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCollapseCandidatesResponse, a, b2);
      }
      static $() {
        return ["ListCollapseCandidatesResponse|1 candidates #0*|2 linked_grok_account #1?|3 session_account_created_by_unification 8?|4 legacy_privacy_acknowledgement_required 8|6 grok_bot_data_transfer_blocked 8", CollapseCandidate, CollapseLinkedGrokAccount];
      }
    };
    LegacyBillingSettlement = class _LegacyBillingSettlement extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = LegacyBillingSettlementStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LegacyBillingSettlement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LegacyBillingSettlement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LegacyBillingSettlement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LegacyBillingSettlement, a, b2);
      }
      static $() {
        return ["LegacyBillingSettlement|1 status #0|2 hosted_invoice_url 9?|3 amount_cents 3?|4 currency 9?", LegacyBillingSettlementStatus];
      }
    };
    UnificationIntent = class _UnificationIntent extends __protoMessage3116 {
      constructor(data) {
        super();
        this.publicId = "";
        this.initiatedFrom = "";
        this.subjectType = "";
        this.step = UnificationIntentStep.UNSPECIFIED;
        this.xLinkState = UnificationIntentXLinkState.UNSPECIFIED;
        this.xaiSelectionKind = UnificationIntentXaiSelectionKind.UNSPECIFIED;
        this.backgroundGrokAccountSelected = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnificationIntent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnificationIntent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnificationIntent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnificationIntent, a, b2);
      }
      static $() {
        return ["UnificationIntent|1 public_id 9|2 initiated_from 9|4 subject_type 9|5 intended_xai_email 9?|6 created_at #0|7 updated_at #0|8 intended_cursor_resource_id 9?|9 intended_xai_resource_id 9?|10 joined_id 9?|11 step #1|12 collapse_run_id 9?|13 x_hosted_flow_returned_at #0?|14 x_link_state #2|15 pending_x_username 9?|16 xai_selection_kind #3|17 background_grok_account_selected 8|18 cursor_stripe_credit_balance_cents 3?|19 x_account_refusal #4?", Timestamp, UnificationIntentStep, UnificationIntentXLinkState, UnificationIntentXaiSelectionKind, UnificationIntentXAccountRefusal];
      }
    };
    GetUnificationIntentRequest = class _GetUnificationIntentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnificationIntentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnificationIntentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnificationIntentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnificationIntentRequest, a, b2);
      }
      static $() {
        return ["GetUnificationIntentRequest"];
      }
    };
    GetStoreSubscriptionsToCancelRequest = class _GetStoreSubscriptionsToCancelRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.forDuplicateSubscriptionReminder = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetStoreSubscriptionsToCancelRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetStoreSubscriptionsToCancelRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetStoreSubscriptionsToCancelRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetStoreSubscriptionsToCancelRequest, a, b2);
      }
      static $() {
        return ["GetStoreSubscriptionsToCancelRequest|1 for_duplicate_subscription_reminder 8"];
      }
    };
    StoreSubscriptionToCancel = class _StoreSubscriptionToCancel extends __protoMessage3116 {
      constructor(data) {
        super();
        this.store = StoreSubscriptionToCancel_Store.UNSPECIFIED;
        this.app = "";
        this.appName = "";
        this.planLabel = "";
        this.manageUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StoreSubscriptionToCancel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StoreSubscriptionToCancel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StoreSubscriptionToCancel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StoreSubscriptionToCancel, a, b2);
      }
      static $() {
        return ["StoreSubscriptionToCancel|1 store #0|2 app 9|3 app_name 9|4 plan_label 9|5 manage_url 9", StoreSubscriptionToCancel_Store];
      }
    };
    StoreSubscriptionToCancel_Store = enumType2(proto3, __protoPackage120, "StoreSubscriptionToCancel.Store", [[0, "UNSPECIFIED"], [1, "APPLE"], [2, "GOOGLE"]], 1);
    GetStoreSubscriptionsToCancelResponse = class _GetStoreSubscriptionsToCancelResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.subscriptions = [];
        this.duplicateSubscriptionReminderEligible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetStoreSubscriptionsToCancelResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetStoreSubscriptionsToCancelResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetStoreSubscriptionsToCancelResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetStoreSubscriptionsToCancelResponse, a, b2);
      }
      static $() {
        return ["GetStoreSubscriptionsToCancelResponse|1 subscriptions #0*|2 duplicate_subscription_reminder_eligible 8", StoreSubscriptionToCancel];
      }
    };
    GetUnificationIntentResponse = class _GetUnificationIntentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.mergeStatus = IndividualUnificationMergeStatus.UNSPECIFIED;
        this.emailUpdateStatus = IndividualUnificationEmailUpdateStatus.UNSPECIFIED;
        this.grokReselectionAllowed = false;
        this.cursorAccountLinkingEligible = false;
        this.linkedGrokAccountHasGrokBotEntitlement = false;
        this.hasPreviouslySelectedGrokAccount = false;
        this.continueWithFreeEligible = false;
        this.xFirstLinkingAvailable = false;
        this.blockedByCursorTeam = false;
        this.sameEmailGrokAccountLinked = false;
        this.legacyPrivacyAcknowledgementRequired = false;
        this.heldUnifiedPlanCarryOverEligible = false;
        this.xWaitsForGrokSignIn = false;
        this.grokBotDataTransferBlocked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnificationIntentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnificationIntentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnificationIntentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnificationIntentResponse, a, b2);
      }
      static $() {
        return ["GetUnificationIntentResponse|1 enabled 8|2 intent #0?|3 merge_status #1|4 merged_at #2?|5 email_update_status #3|6 linked_grok_account #4?|7 grok_reselection_allowed 8|8 cursor_account_linking_eligible 8|9 linked_grok_account_has_grok_bot_entitlement 8|10 has_previously_selected_grok_account 8|11 continue_with_free_eligible 8|12 legacy_billing_settlement #5?|13 x_first_linking_available 8|14 blocked_by_cursor_team 8|15 same_email_grok_account_linked 8|16 grok_email_account_exists 8?|17 grok_email_can_proceed_without_suggestion 8?|18 legacy_privacy_acknowledgement_required 8|19 grok_email_linked_to_different_email 8?|20 held_unified_plan_carry_over_eligible 8|21 x_waits_for_grok_sign_in 8|23 grok_bot_data_transfer_blocked 8", UnificationIntent, IndividualUnificationMergeStatus, Timestamp, IndividualUnificationEmailUpdateStatus, CollapseLinkedGrokAccount, LegacyBillingSettlement];
      }
    };
    GetIndividualUnificationPrepaidPreviewRequest = class _GetIndividualUnificationPrepaidPreviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetIndividualUnificationPrepaidPreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetIndividualUnificationPrepaidPreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetIndividualUnificationPrepaidPreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetIndividualUnificationPrepaidPreviewRequest, a, b2);
      }
      static $() {
        return ["GetIndividualUnificationPrepaidPreviewRequest"];
      }
    };
    GetIndividualUnificationPrepaidPreviewResponse = class _GetIndividualUnificationPrepaidPreviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.available = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetIndividualUnificationPrepaidPreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetIndividualUnificationPrepaidPreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetIndividualUnificationPrepaidPreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetIndividualUnificationPrepaidPreviewResponse, a, b2);
      }
      static $() {
        return ["GetIndividualUnificationPrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 xai_team_id 9?|5 grok_monthly_cap_cents 3?", PrepaidAutoTopUpRule];
      }
    };
    UpsertUnificationIntentRequest = class _UpsertUnificationIntentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.deselectXaiAccount = false;
        this.clearPendingXAccount = false;
        this.acknowledgeXAccountRefusal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpsertUnificationIntentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpsertUnificationIntentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpsertUnificationIntentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpsertUnificationIntentRequest, a, b2);
      }
      static $() {
        return ["UpsertUnificationIntentRequest|1 deselect_xai_account 8|2 clear_pending_x_account 8|3 acknowledge_x_account_refusal 8"];
      }
    };
    UpsertUnificationIntentResponse = class _UpsertUnificationIntentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpsertUnificationIntentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpsertUnificationIntentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpsertUnificationIntentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpsertUnificationIntentResponse, a, b2);
      }
      static $() {
        return ["UpsertUnificationIntentResponse|1 enabled 8|2 intent #0?", UnificationIntent];
      }
    };
    StartUnifyGrokOAuthRequest = class _StartUnifyGrokOAuthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redirectUri = "";
        this.appSheetVerifierHash = "";
        this.appSheetHost = UnifyAppSheetHost.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifyGrokOAuthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifyGrokOAuthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifyGrokOAuthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifyGrokOAuthRequest, a, b2);
      }
      static $() {
        return ["StartUnifyGrokOAuthRequest|1 redirect_uri 9|2 app_sheet_verifier_hash 9|3 app_sheet_host #0", UnifyAppSheetHost];
      }
    };
    StartUnifyGrokOAuthResponse = class _StartUnifyGrokOAuthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authorizeUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifyGrokOAuthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifyGrokOAuthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifyGrokOAuthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifyGrokOAuthResponse, a, b2);
      }
      static $() {
        return ["StartUnifyGrokOAuthResponse|1 authorize_url 9"];
      }
    };
    CompleteUnifyGrokOAuthRequest = class _CompleteUnifyGrokOAuthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteUnifyGrokOAuthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteUnifyGrokOAuthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteUnifyGrokOAuthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteUnifyGrokOAuthRequest, a, b2);
      }
      static $() {
        return ["CompleteUnifyGrokOAuthRequest|1 code 9|2 state 9"];
      }
    };
    CompleteUnifyGrokOAuthResponse = class _CompleteUnifyGrokOAuthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = CompleteUnifyGrokOAuthOutcome.UNSPECIFIED;
        this.returnPath = "";
        this.continueUrl = "";
        this.shadowReplacementBlockReason = CompleteUnifyGrokOAuthShadowReplacementBlockReason.UNSPECIFIED;
        this.conflictReason = CompleteUnifyGrokOAuthConflictReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteUnifyGrokOAuthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteUnifyGrokOAuthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteUnifyGrokOAuthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteUnifyGrokOAuthResponse, a, b2);
      }
      static $() {
        return ["CompleteUnifyGrokOAuthResponse|1 outcome #0|2 intent #1?|3 return_path 9|4 continue_url 9|5 xai_email 9?|6 shadow_replacement_block_reason #2|7 conflict_reason #3|8 linked_cursor_email_masked 9?", CompleteUnifyGrokOAuthOutcome, UnificationIntent, CompleteUnifyGrokOAuthShadowReplacementBlockReason, CompleteUnifyGrokOAuthConflictReason];
      }
    };
    StartUnifyXLoginRequest = class _StartUnifyXLoginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redirectUri = "";
        this.appSheetVerifierHash = "";
        this.appSheetHost = UnifyAppSheetHost.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifyXLoginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifyXLoginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifyXLoginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifyXLoginRequest, a, b2);
      }
      static $() {
        return ["StartUnifyXLoginRequest|1 redirect_uri 9|2 app_sheet_verifier_hash 9|3 app_sheet_host #0", UnifyAppSheetHost];
      }
    };
    StartUnifyXLoginResponse = class _StartUnifyXLoginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authorizeUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartUnifyXLoginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartUnifyXLoginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartUnifyXLoginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartUnifyXLoginResponse, a, b2);
      }
      static $() {
        return ["StartUnifyXLoginResponse|1 authorize_url 9"];
      }
    };
    CompleteUnifyXLoginRequest = class _CompleteUnifyXLoginRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteUnifyXLoginRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteUnifyXLoginRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteUnifyXLoginRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteUnifyXLoginRequest, a, b2);
      }
      static $() {
        return ["CompleteUnifyXLoginRequest|1 code 9|2 state 9"];
      }
    };
    CompleteUnifyXLoginResponse = class _CompleteUnifyXLoginResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = CompleteUnifyXLoginOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteUnifyXLoginResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteUnifyXLoginResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteUnifyXLoginResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteUnifyXLoginResponse, a, b2);
      }
      static $() {
        return ["CompleteUnifyXLoginResponse|1 intent #0|2 outcome #1|3 authkit_authorize_url 9?|4 email_verification_state 9?", UnificationIntent, CompleteUnifyXLoginOutcome];
      }
    };
    VerifyUnifyXLoginEmailRequest = class _VerifyUnifyXLoginEmailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.emailVerificationState = "";
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VerifyUnifyXLoginEmailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VerifyUnifyXLoginEmailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VerifyUnifyXLoginEmailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyUnifyXLoginEmailRequest, a, b2);
      }
      static $() {
        return ["VerifyUnifyXLoginEmailRequest|1 email_verification_state 9|2 code 9"];
      }
    };
    StartCollapseSourceProofRequest = class _StartCollapseSourceProofRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redirectUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCollapseSourceProofRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCollapseSourceProofRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCollapseSourceProofRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCollapseSourceProofRequest, a, b2);
      }
      static $() {
        return ["StartCollapseSourceProofRequest|1 redirect_uri 9|2 login_hint 9?|3 candidate_reference 9?"];
      }
    };
    StartCollapseSourceProofResponse = class _StartCollapseSourceProofResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authorizeUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartCollapseSourceProofResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartCollapseSourceProofResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartCollapseSourceProofResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCollapseSourceProofResponse, a, b2);
      }
      static $() {
        return ["StartCollapseSourceProofResponse|1 authorize_url 9"];
      }
    };
    CompleteCollapseSourceProofRequest = class _CompleteCollapseSourceProofRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteCollapseSourceProofRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteCollapseSourceProofRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteCollapseSourceProofRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteCollapseSourceProofRequest, a, b2);
      }
      static $() {
        return ["CompleteCollapseSourceProofRequest|1 code 9|2 state 9"];
      }
    };
    CompleteCollapseSourceProofResponse = class _CompleteCollapseSourceProofResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = CollapseSourceProofOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteCollapseSourceProofResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteCollapseSourceProofResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteCollapseSourceProofResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteCollapseSourceProofResponse, a, b2);
      }
      static $() {
        return ["CompleteCollapseSourceProofResponse|1 outcome #0", CollapseSourceProofOutcome];
      }
    };
    ProvisionUnifyGrokAccountRequest = class _ProvisionUnifyGrokAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProvisionUnifyGrokAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProvisionUnifyGrokAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProvisionUnifyGrokAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionUnifyGrokAccountRequest, a, b2);
      }
      static $() {
        return ["ProvisionUnifyGrokAccountRequest"];
      }
    };