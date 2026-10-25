ProvisionUnifyGrokAccountResponse = class _ProvisionUnifyGrokAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = ProvisionUnifyGrokAccountOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProvisionUnifyGrokAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProvisionUnifyGrokAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProvisionUnifyGrokAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionUnifyGrokAccountResponse, a, b2);
      }
      static $() {
        return ["ProvisionUnifyGrokAccountResponse|1 intent #0|2 outcome #1", UnificationIntent, ProvisionUnifyGrokAccountOutcome];
      }
    };
    GetUnifyCtaRequest = class _GetUnifyCtaRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnifyCtaRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnifyCtaRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnifyCtaRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnifyCtaRequest, a, b2);
      }
      static $() {
        return ["GetUnifyCtaRequest"];
      }
    };
    GetUnifyCtaResponse = class _GetUnifyCtaResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.show = false;
        this.audience = UnifyCtaAudience.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnifyCtaResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnifyCtaResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnifyCtaResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnifyCtaResponse, a, b2);
      }
      static $() {
        return ["GetUnifyCtaResponse|1 show 8|2 audience #0|3 href 9?", UnifyCtaAudience];
      }
    };
    FinalizeIndividualUnificationRequest = class _FinalizeIndividualUnificationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.continueWithFree = false;
        this.legacyPrivacyAcknowledged = false;
        this.carryOverHeldPlan = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinalizeIndividualUnificationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinalizeIndividualUnificationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinalizeIndividualUnificationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinalizeIndividualUnificationRequest, a, b2);
      }
      static $() {
        return ["FinalizeIndividualUnificationRequest|1 checkout_outcome #0?|2 continue_with_free 8|3 marketing_opted_out 8?|4 legacy_privacy_acknowledged 8|5 carry_over_held_plan 8", IndividualUnificationCheckoutOutcome];
      }
    };
    IndividualUnificationCheckoutOutcome = class _IndividualUnificationCheckoutOutcome extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IndividualUnificationCheckoutOutcome().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IndividualUnificationCheckoutOutcome().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IndividualUnificationCheckoutOutcome().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IndividualUnificationCheckoutOutcome, a, b2);
      }
      static $() {
        return ["IndividualUnificationCheckoutOutcome|1 purchase_id 9?|2 subscription_id 9?"];
      }
    };
    FinalizeIndividualUnificationResponse = class _FinalizeIndividualUnificationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mergeStatus = IndividualUnificationMergeStatus.UNSPECIFIED;
        this.emailUpdateStatus = IndividualUnificationEmailUpdateStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinalizeIndividualUnificationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinalizeIndividualUnificationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinalizeIndividualUnificationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinalizeIndividualUnificationResponse, a, b2);
      }
      static $() {
        return ["FinalizeIndividualUnificationResponse|1 merge_status #0|2 merged_at #1?|3 email_update_status #2|4 legacy_billing_settlement #3?|5 x_account_refusal #4?", IndividualUnificationMergeStatus, Timestamp, IndividualUnificationEmailUpdateStatus, LegacyBillingSettlement, UnificationIntentXAccountRefusal];
      }
    };
    GetOrCreateXaiUnificationIntentRequest = class _GetOrCreateXaiUnificationIntentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrCreateXaiUnificationIntentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrCreateXaiUnificationIntentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrCreateXaiUnificationIntentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrCreateXaiUnificationIntentRequest, a, b2);
      }
      static $() {
        return ["GetOrCreateXaiUnificationIntentRequest|1 surface 9?"];
      }
    };
    GetOrCreateXaiUnificationIntentResponse = class _GetOrCreateXaiUnificationIntentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetOrCreateXaiUnificationIntentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetOrCreateXaiUnificationIntentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetOrCreateXaiUnificationIntentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOrCreateXaiUnificationIntentResponse, a, b2);
      }
      static $() {
        return ["GetOrCreateXaiUnificationIntentResponse|1 intent #0|2 created 8", UnificationIntent];
      }
    };
    GetXaiUnificationIntentRequest = class _GetXaiUnificationIntentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiUnificationIntentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiUnificationIntentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiUnificationIntentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiUnificationIntentRequest, a, b2);
      }
      static $() {
        return ["GetXaiUnificationIntentRequest"];
      }
    };
    XaiUnificationLinkedCursorAccount = class _XaiUnificationLinkedCursorAccount extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiUnificationLinkedCursorAccount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiUnificationLinkedCursorAccount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiUnificationLinkedCursorAccount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiUnificationLinkedCursorAccount, a, b2);
      }
      static $() {
        return ["XaiUnificationLinkedCursorAccount|1 cursor_user_id 5?|2 email 9?"];
      }
    };
    GetXaiUnificationIntentResponse = class _GetXaiUnificationIntentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mergeStatus = IndividualUnificationMergeStatus.UNSPECIFIED;
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiUnificationIntentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiUnificationIntentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiUnificationIntentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiUnificationIntentResponse, a, b2);
      }
      static $() {
        return ["GetXaiUnificationIntentResponse|1 intent #0?|2 merge_status #1|3 merged_at #2?|4 linked_cursor_account #3?|5 legacy_privacy_acknowledgement_required 8", UnificationIntent, IndividualUnificationMergeStatus, Timestamp, XaiUnificationLinkedCursorAccount];
      }
    };
    SelectXaiUnificationCursorAccountRequest = class _SelectXaiUnificationCursorAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectXaiUnificationCursorAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectXaiUnificationCursorAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectXaiUnificationCursorAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectXaiUnificationCursorAccountRequest, a, b2);
      }
      static $() {
        return ["SelectXaiUnificationCursorAccountRequest|1 cursor_user_id 5|2 surface 9?"];
      }
    };
    SelectXaiUnificationCursorAccountResponse = class _SelectXaiUnificationCursorAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = SelectXaiUnificationCursorAccountOutcome.UNSPECIFIED;
        this.blockReasons = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectXaiUnificationCursorAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectXaiUnificationCursorAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectXaiUnificationCursorAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectXaiUnificationCursorAccountResponse, a, b2);
      }
      static $() {
        return ["SelectXaiUnificationCursorAccountResponse|1 outcome #0|2 intent #1?|3 block_reasons #2*|4 outstanding_invoice_url 9?", SelectXaiUnificationCursorAccountOutcome, UnificationIntent, CollapseCandidateBlockReason];
      }
    };
    DeselectXaiUnificationCursorAccountRequest = class _DeselectXaiUnificationCursorAccountRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeselectXaiUnificationCursorAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeselectXaiUnificationCursorAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeselectXaiUnificationCursorAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeselectXaiUnificationCursorAccountRequest, a, b2);
      }
      static $() {
        return ["DeselectXaiUnificationCursorAccountRequest|1 cursor_user_id 5"];
      }
    };
    DeselectXaiUnificationCursorAccountResponse = class _DeselectXaiUnificationCursorAccountResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = DeselectXaiUnificationCursorAccountOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeselectXaiUnificationCursorAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeselectXaiUnificationCursorAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeselectXaiUnificationCursorAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeselectXaiUnificationCursorAccountResponse, a, b2);
      }
      static $() {
        return ["DeselectXaiUnificationCursorAccountResponse|1 outcome #0|2 intent #1?", DeselectXaiUnificationCursorAccountOutcome, UnificationIntent];
      }
    };
    ListXaiUnificationCollapseCandidatesRequest = class _ListXaiUnificationCollapseCandidatesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiUnificationCollapseCandidatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiUnificationCollapseCandidatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiUnificationCollapseCandidatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiUnificationCollapseCandidatesRequest, a, b2);
      }
      static $() {
        return ["ListXaiUnificationCollapseCandidatesRequest"];
      }
    };
    StartXaiUnificationCursorAccountProofRequest = class _StartXaiUnificationCursorAccountProofRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redirectUri = "";
        this.returnUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiUnificationCursorAccountProofRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiUnificationCursorAccountProofRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiUnificationCursorAccountProofRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiUnificationCursorAccountProofRequest, a, b2);
      }
      static $() {
        return ["StartXaiUnificationCursorAccountProofRequest|1 redirect_uri 9|2 return_uri 9|3 login_hint 9?"];
      }
    };
    StartXaiUnificationCursorAccountProofResponse = class _StartXaiUnificationCursorAccountProofResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authorizeUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiUnificationCursorAccountProofResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiUnificationCursorAccountProofResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiUnificationCursorAccountProofResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiUnificationCursorAccountProofResponse, a, b2);
      }
      static $() {
        return ["StartXaiUnificationCursorAccountProofResponse|1 authorize_url 9"];
      }
    };
    CompleteXaiUnificationCursorAccountProofRequest = class _CompleteXaiUnificationCursorAccountProofRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteXaiUnificationCursorAccountProofRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteXaiUnificationCursorAccountProofRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteXaiUnificationCursorAccountProofRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteXaiUnificationCursorAccountProofRequest, a, b2);
      }
      static $() {
        return ["CompleteXaiUnificationCursorAccountProofRequest|1 code 9?|2 state 9|3 oauth_error 9?"];
      }
    };
    CompleteXaiUnificationCursorAccountProofResponse = class _CompleteXaiUnificationCursorAccountProofResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = XaiUnificationCursorAccountProofOutcome.UNSPECIFIED;
        this.returnUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteXaiUnificationCursorAccountProofResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteXaiUnificationCursorAccountProofResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteXaiUnificationCursorAccountProofResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteXaiUnificationCursorAccountProofResponse, a, b2);
      }
      static $() {
        return ["CompleteXaiUnificationCursorAccountProofResponse|1 outcome #0|2 return_uri 9|3 continuation_state 9?", XaiUnificationCursorAccountProofOutcome];
      }
    };
    AdvanceXaiUnificationIntentRequest = class _AdvanceXaiUnificationIntentRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.continueWithFree = false;
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdvanceXaiUnificationIntentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdvanceXaiUnificationIntentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdvanceXaiUnificationIntentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdvanceXaiUnificationIntentRequest, a, b2);
      }
      static $() {
        return ["AdvanceXaiUnificationIntentRequest|1 checkout_outcome #0?|2 continue_with_free 8|3 existing_subscription_id 9?|4 legacy_privacy_acknowledged 8|5 surface 9?", IndividualUnificationCheckoutOutcome];
      }
    };
    AdvanceXaiUnificationIntentResponse = class _AdvanceXaiUnificationIntentResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mergeStatus = IndividualUnificationMergeStatus.UNSPECIFIED;
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AdvanceXaiUnificationIntentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AdvanceXaiUnificationIntentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AdvanceXaiUnificationIntentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdvanceXaiUnificationIntentResponse, a, b2);
      }
      static $() {
        return ["AdvanceXaiUnificationIntentResponse|1 intent #0|2 merge_status #1|3 merged_at #2?|4 legacy_privacy_acknowledgement_required 8", UnificationIntent, IndividualUnificationMergeStatus, Timestamp];
      }
    };
    StartXaiCursorAccountLinkRequest = class _StartXaiCursorAccountLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.redirectUri = "";
        this.returnUri = "";
        this.replaceLinkedShadow = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiCursorAccountLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiCursorAccountLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiCursorAccountLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiCursorAccountLinkRequest, a, b2);
      }
      static $() {
        return ["StartXaiCursorAccountLinkRequest|1 redirect_uri 9|2 return_uri 9|3 login_hint 9?|4 replace_linked_shadow 8"];
      }
    };
    StartXaiCursorAccountLinkResponse = class _StartXaiCursorAccountLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.authorizeUrl = "";
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartXaiCursorAccountLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartXaiCursorAccountLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartXaiCursorAccountLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartXaiCursorAccountLinkResponse, a, b2);
      }
      static $() {
        return ["StartXaiCursorAccountLinkResponse|1 authorize_url 9|2 legacy_privacy_acknowledgement_required 8|3 replaced_shadow_email 9?|4 replaced_shadow_created_at #0?", Timestamp];
      }
    };
    CompleteXaiCursorAccountLinkRequest = class _CompleteXaiCursorAccountLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = "";
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteXaiCursorAccountLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteXaiCursorAccountLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteXaiCursorAccountLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteXaiCursorAccountLinkRequest, a, b2);
      }
      static $() {
        return ["CompleteXaiCursorAccountLinkRequest|1 code 9?|2 state 9|3 oauth_error 9?|4 legacy_privacy_acknowledged 8|5 consent_token 9?"];
      }
    };
    CompleteXaiCursorAccountLinkResponse = class _CompleteXaiCursorAccountLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = XaiCursorAccountLinkOutcome.UNSPECIFIED;
        this.returnUri = "";
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompleteXaiCursorAccountLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompleteXaiCursorAccountLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompleteXaiCursorAccountLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteXaiCursorAccountLinkResponse, a, b2);
      }
      static $() {
        return ["CompleteXaiCursorAccountLinkResponse|1 outcome #0|2 return_uri 9|3 continuation_state 9?|4 cursor_user_id 5?|5 cursor_email 9?|6 legacy_privacy_acknowledgement_required 8|7 consent_token 9?|8 xai_email 9?|9 replaced_shadow_email 9?", XaiCursorAccountLinkOutcome];
      }
    };
    PeekXaiCursorAccountLinkContinuationRequest = class _PeekXaiCursorAccountLinkContinuationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.state = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PeekXaiCursorAccountLinkContinuationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PeekXaiCursorAccountLinkContinuationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PeekXaiCursorAccountLinkContinuationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PeekXaiCursorAccountLinkContinuationRequest, a, b2);
      }
      static $() {
        return ["PeekXaiCursorAccountLinkContinuationRequest|1 state 9"];
      }
    };
    PeekXaiCursorAccountLinkContinuationResponse = class _PeekXaiCursorAccountLinkContinuationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.cursorEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PeekXaiCursorAccountLinkContinuationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PeekXaiCursorAccountLinkContinuationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PeekXaiCursorAccountLinkContinuationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PeekXaiCursorAccountLinkContinuationResponse, a, b2);
      }
      static $() {
        return ["PeekXaiCursorAccountLinkContinuationResponse|1 cursor_email 9|2 replaced_shadow_email 9?|3 replaced_shadow_created_at #0?", Timestamp];
      }
    };
    GetAgenticOnboardingConfigRequest = class _GetAgenticOnboardingConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgenticOnboardingConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgenticOnboardingConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgenticOnboardingConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgenticOnboardingConfigRequest, a, b2);
      }
      static $() {
        return ["GetAgenticOnboardingConfigRequest"];
      }
    };
    GetAgenticOnboardingConfigResponse = class _GetAgenticOnboardingConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.agenticOnboardingEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgenticOnboardingConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgenticOnboardingConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgenticOnboardingConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgenticOnboardingConfigResponse, a, b2);
      }
      static $() {
        return ["GetAgenticOnboardingConfigResponse|1 agentic_onboarding_enabled 8"];
      }
    };
    GetUserOrganizationsRequest = class _GetUserOrganizationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserOrganizationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserOrganizationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserOrganizationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserOrganizationsRequest, a, b2);
      }
      static $() {
        return ["GetUserOrganizationsRequest"];
      }
    };
    GetTeamLinkedOrganizationRequest = class _GetTeamLinkedOrganizationRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamLinkedOrganizationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamLinkedOrganizationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamLinkedOrganizationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamLinkedOrganizationRequest, a, b2);
      }
      static $() {
        return ["GetTeamLinkedOrganizationRequest|1 team_id 5"];
      }
    };
    GetTeamLinkedOrganizationResponse = class _GetTeamLinkedOrganizationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamLinkedOrganizationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamLinkedOrganizationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamLinkedOrganizationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamLinkedOrganizationResponse, a, b2);
      }
      static $() {
        return ["GetTeamLinkedOrganizationResponse|1 organization #0?", GetTeamLinkedOrganizationResponse_Organization];
      }
    };
    GetTeamLinkedOrganizationResponse_Organization = class _GetTeamLinkedOrganizationResponse_Organization extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.organizationName = "";
        this.organizationSlug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamLinkedOrganizationResponse_Organization().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamLinkedOrganizationResponse_Organization().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamLinkedOrganizationResponse_Organization().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamLinkedOrganizationResponse_Organization, a, b2);
      }
      static $() {
        return ["GetTeamLinkedOrganizationResponse.Organization|1 organization_id 9|2 organization_name 9|3 organization_slug 9"];
      }
    };
    SetUserDefaultTeamRequest = class _SetUserDefaultTeamRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserDefaultTeamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserDefaultTeamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserDefaultTeamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserDefaultTeamRequest, a, b2);
      }
      static $() {
        return ["SetUserDefaultTeamRequest|1 team_id 5"];
      }
    };
    SetUserDefaultTeamResponse = class _SetUserDefaultTeamResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserDefaultTeamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserDefaultTeamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserDefaultTeamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserDefaultTeamResponse, a, b2);
      }
      static $() {
        return ["SetUserDefaultTeamResponse"];
      }
    };
    GetUserOrganizationsResponse = class _GetUserOrganizationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserOrganizationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserOrganizationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserOrganizationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserOrganizationsResponse, a, b2);
      }
      static $() {
        return ["GetUserOrganizationsResponse|1 organizations #0*", GetUserOrganizationsResponse_Organization];
      }
    };