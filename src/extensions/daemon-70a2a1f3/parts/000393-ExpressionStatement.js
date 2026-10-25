UnprepareXaiCursorTeamMergeCheckoutRequest = class _UnprepareXaiCursorTeamMergeCheckoutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnprepareXaiCursorTeamMergeCheckoutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnprepareXaiCursorTeamMergeCheckoutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnprepareXaiCursorTeamMergeCheckoutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnprepareXaiCursorTeamMergeCheckoutRequest, a, b2);
      }
      static $() {
        return ["UnprepareXaiCursorTeamMergeCheckoutRequest|1 team_id 5"];
      }
    };
    UnprepareXaiCursorTeamMergeCheckoutResponse = class _UnprepareXaiCursorTeamMergeCheckoutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.xaiTeamId = "";
        this.checkoutState = XaiCursorTeamMergeCheckoutState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnprepareXaiCursorTeamMergeCheckoutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnprepareXaiCursorTeamMergeCheckoutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnprepareXaiCursorTeamMergeCheckoutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnprepareXaiCursorTeamMergeCheckoutResponse, a, b2);
      }
      static $() {
        return ["UnprepareXaiCursorTeamMergeCheckoutResponse|1 xai_team_id 9|2 checkout_state #0", XaiCursorTeamMergeCheckoutState];
      }
    };
    FinalizeXaiCursorTeamMergeCheckoutRequest = class _FinalizeXaiCursorTeamMergeCheckoutRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.legacyPrivacyAcknowledged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinalizeXaiCursorTeamMergeCheckoutRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinalizeXaiCursorTeamMergeCheckoutRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinalizeXaiCursorTeamMergeCheckoutRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinalizeXaiCursorTeamMergeCheckoutRequest, a, b2);
      }
      static $() {
        return ["FinalizeXaiCursorTeamMergeCheckoutRequest|1 team_id 5|2 checkout_outcome #0?|3 legacy_privacy_acknowledged 8", IndividualUnificationCheckoutOutcome];
      }
    };
    FinalizeXaiCursorTeamMergeCheckoutResponse = class _FinalizeXaiCursorTeamMergeCheckoutResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkoutState = XaiCursorTeamMergeCheckoutState.UNSPECIFIED;
        this.xaiTeamId = "";
        this.legacyPrivacyAcknowledgementRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FinalizeXaiCursorTeamMergeCheckoutResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FinalizeXaiCursorTeamMergeCheckoutResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FinalizeXaiCursorTeamMergeCheckoutResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinalizeXaiCursorTeamMergeCheckoutResponse, a, b2);
      }
      static $() {
        return ["FinalizeXaiCursorTeamMergeCheckoutResponse|1 checkout_state #0|2 xai_team_id 9|3 legacy_billing_settlement #1?|4 legacy_privacy_acknowledgement_required 8", XaiCursorTeamMergeCheckoutState, LegacyBillingSettlement];
      }
    };
    EnsureXaiCursorTeamForMergeRequest = class _EnsureXaiCursorTeamForMergeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureXaiCursorTeamForMergeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureXaiCursorTeamForMergeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureXaiCursorTeamForMergeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureXaiCursorTeamForMergeRequest, a, b2);
      }
      static $() {
        return ["EnsureXaiCursorTeamForMergeRequest|1 team_id 5"];
      }
    };
    EnsureXaiCursorTeamForMergeResponse = class _EnsureXaiCursorTeamForMergeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = EnsureXaiCursorTeamForMergeOutcome.UNSPECIFIED;
        this.xaiTeamId = "";
        this.created = false;
        this.intentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnsureXaiCursorTeamForMergeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnsureXaiCursorTeamForMergeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnsureXaiCursorTeamForMergeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureXaiCursorTeamForMergeResponse, a, b2);
      }
      static $() {
        return ["EnsureXaiCursorTeamForMergeResponse|3 outcome #0|1 xai_team_id 9|2 created 8|4 intent_public_id 9", EnsureXaiCursorTeamForMergeOutcome];
      }
    };
    GetXaiCursorTeamMergePrepaidPreviewRequest = class _GetXaiCursorTeamMergePrepaidPreviewRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMergePrepaidPreviewRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMergePrepaidPreviewRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMergePrepaidPreviewRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMergePrepaidPreviewRequest, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMergePrepaidPreviewRequest|1 team_id 5"];
      }
    };
    GetXaiCursorTeamMergePrepaidPreviewResponse = class _GetXaiCursorTeamMergePrepaidPreviewResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.available = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCursorTeamMergePrepaidPreviewResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCursorTeamMergePrepaidPreviewResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCursorTeamMergePrepaidPreviewResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCursorTeamMergePrepaidPreviewResponse, a, b2);
      }
      static $() {
        return ["GetXaiCursorTeamMergePrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 grok_monthly_cap_cents 3?", PrepaidAutoTopUpRule];
      }
    };
    CancelXaiCursorTeamMergeProposalRequest = class _CancelXaiCursorTeamMergeProposalRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelXaiCursorTeamMergeProposalRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelXaiCursorTeamMergeProposalRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelXaiCursorTeamMergeProposalRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelXaiCursorTeamMergeProposalRequest, a, b2);
      }
      static $() {
        return ["CancelXaiCursorTeamMergeProposalRequest|1 team_id 5"];
      }
    };
    CancelXaiCursorTeamMergeProposalResponse = class _CancelXaiCursorTeamMergeProposalResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CancelXaiCursorTeamMergeProposalResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CancelXaiCursorTeamMergeProposalResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CancelXaiCursorTeamMergeProposalResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelXaiCursorTeamMergeProposalResponse, a, b2);
      }
      static $() {
        return ["CancelXaiCursorTeamMergeProposalResponse"];
      }
    };
    TransferXaiCreditsRequest = class _TransferXaiCreditsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.amountCents = protoInt64.zero;
        this.transferId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TransferXaiCreditsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TransferXaiCreditsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TransferXaiCreditsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TransferXaiCreditsRequest, a, b2);
      }
      static $() {
        return ["TransferXaiCreditsRequest|1 organization_id 9|2 amount_cents 3|3 transfer_id 9"];
      }
    };
    TransferXaiCreditsResponse = class _TransferXaiCreditsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = XaiCreditTransferOutcome.UNSPECIFIED;
        this.transferId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TransferXaiCreditsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TransferXaiCreditsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TransferXaiCreditsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TransferXaiCreditsResponse, a, b2);
      }
      static $() {
        return ["TransferXaiCreditsResponse|1 outcome #0|2 transfer_id 9", XaiCreditTransferOutcome];
      }
    };
    GetXaiCreditTransferStatusRequest = class _GetXaiCreditTransferStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.transferId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCreditTransferStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCreditTransferStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCreditTransferStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCreditTransferStatusRequest, a, b2);
      }
      static $() {
        return ["GetXaiCreditTransferStatusRequest|1 organization_id 9|2 transfer_id 9"];
      }
    };
    ListXaiCreditTransfersRequest = class _ListXaiCreditTransfersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.pageSize = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiCreditTransfersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiCreditTransfersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiCreditTransfersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiCreditTransfersRequest, a, b2);
      }
      static $() {
        return ["ListXaiCreditTransfersRequest|1 organization_id 9|2 page_size 5"];
      }
    };
    XaiCreditTransfer = class _XaiCreditTransfer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.transferId = "";
        this.createdAtMs = protoInt64.zero;
        this.amountCents = protoInt64.zero;
        this.status = "";
        this.outcome = XaiCreditTransferOutcome.UNSPECIFIED;
        this.requestedByUserDisplayName = "";
        this.requestedByUserEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCreditTransfer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCreditTransfer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCreditTransfer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCreditTransfer, a, b2);
      }
      static $() {
        return ["XaiCreditTransfer|1 transfer_id 9|2 created_at_ms 3|3 amount_cents 3|4 status 9|5 outcome #0|6 requested_by_user_id 5?|7 requested_by_user_display_name 9|8 requested_by_user_email 9", XaiCreditTransferOutcome];
      }
    };
    ListXaiCreditTransfersResponse = class _ListXaiCreditTransfersResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.transfers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiCreditTransfersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiCreditTransfersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiCreditTransfersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiCreditTransfersResponse, a, b2);
      }
      static $() {
        return ["ListXaiCreditTransfersResponse|1 transfers #0*", XaiCreditTransfer];
      }
    };
    GetLinearTeamsRequest = class _GetLinearTeamsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearTeamsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearTeamsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearTeamsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearTeamsRequest, a, b2);
      }
      static $() {
        return ["GetLinearTeamsRequest"];
      }
    };
    GetLinearTeamsResponse = class _GetLinearTeamsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teams = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearTeamsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearTeamsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearTeamsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearTeamsResponse, a, b2);
      }
      static $() {
        return ["GetLinearTeamsResponse|1 teams #0*|2 error 9?", LinearTeam];
      }
    };
    LinearTeam = class _LinearTeam extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.key = "";
        this.name = "";
        this.displayName = "";
        this.projects = [];
        this.labels = [];
        this.states = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearTeam().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearTeam().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearTeam().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearTeam, a, b2);
      }
      static $() {
        return ["LinearTeam|1 id 9|2 key 9|3 name 9|4 display_name 9|5 description 9?|6 projects #0*|7 labels #1*|8 states #2*", LinearProject, LinearLabel, LinearWorkflowState];
      }
    };
    LinearWorkflowState = class _LinearWorkflowState extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.type = "";
        this.position = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearWorkflowState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearWorkflowState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearWorkflowState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearWorkflowState, a, b2);
      }
      static $() {
        return ["LinearWorkflowState|1 id 9|2 name 9|3 color 9?|4 type 9|5 position 1"];
      }
    };
    LinearProject = class _LinearProject extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearProject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearProject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearProject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearProject, a, b2);
      }
      static $() {
        return ["LinearProject|1 id 9|2 name 9"];
      }
    };
    LinearProjectSettings = class _LinearProjectSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.projectId = "";
        this.runOption = LinearRunOption.UNSPECIFIED;
        this.conditions = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearProjectSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearProjectSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearProjectSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearProjectSettings, a, b2);
      }
      static $() {
        return ["LinearProjectSettings|1 project_id 9|2 run_option #0|3 conditions 9", LinearRunOption];
      }
    };
    LinearTeamSettings = class _LinearTeamSettings extends __protoMessage3116 {
      constructor(data) {
        super();
        this.linearTeamId = "";
        this.defaultRunOption = LinearRunOption.UNSPECIFIED;
        this.projectSettings = [];
        this.defaultConditions = "";
        this.labelFilterMode = LabelFilterMode.UNSPECIFIED;
        this.requiredLabelIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearTeamSettings().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearTeamSettings().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearTeamSettings().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearTeamSettings, a, b2);
      }
      static $() {
        return ["LinearTeamSettings|1 linear_team_id 9|2 default_run_option #0|3 project_settings #1*|4 default_conditions 9|5 label_filter_mode #2|6 required_label_ids 9*|7 autorun_as_user_id 5?", LinearRunOption, LinearProjectSettings, LabelFilterMode];
      }
    };
    GetLinearSettingsRequest = class _GetLinearSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearSettingsRequest, a, b2);
      }
      static $() {
        return ["GetLinearSettingsRequest|1 team_id 5?"];
      }
    };
    GetLinearSettingsResponse = class _GetLinearSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamSettings = [];
        this.isTeamSettings = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearSettingsResponse, a, b2);
      }
      static $() {
        return ["GetLinearSettingsResponse|1 team_settings #0*|2 is_team_settings 8", LinearTeamSettings];
      }
    };
    UpdateLinearTeamSettingRequest = class _UpdateLinearTeamSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.linearTeamId = "";
        this.defaultRunOption = LinearRunOption.UNSPECIFIED;
        this.defaultConditions = "";
        this.labelFilterMode = LabelFilterMode.UNSPECIFIED;
        this.requiredLabelIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateLinearTeamSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateLinearTeamSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateLinearTeamSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateLinearTeamSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateLinearTeamSettingRequest|1 team_id 5?|2 linear_team_id 9|3 default_run_option #0|4 default_conditions 9|5 label_filter_mode #1|6 required_label_ids 9*|7 autorun_as_user_id 5?", LinearRunOption, LabelFilterMode];
      }
    };
    UpdateLinearTeamSettingResponse = class _UpdateLinearTeamSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateLinearTeamSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateLinearTeamSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateLinearTeamSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateLinearTeamSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateLinearTeamSettingResponse|1 success 8"];
      }
    };
    UpdateLinearProjectSettingRequest = class _UpdateLinearProjectSettingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.linearTeamId = "";
        this.projectId = "";
        this.runOption = LinearRunOption.UNSPECIFIED;
        this.conditions = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateLinearProjectSettingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateLinearProjectSettingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateLinearProjectSettingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateLinearProjectSettingRequest, a, b2);
      }
      static $() {
        return ["UpdateLinearProjectSettingRequest|1 team_id 5?|2 linear_team_id 9|3 project_id 9|4 run_option #0|5 conditions 9", LinearRunOption];
      }
    };
    UpdateLinearProjectSettingResponse = class _UpdateLinearProjectSettingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateLinearProjectSettingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateLinearProjectSettingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateLinearProjectSettingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateLinearProjectSettingResponse, a, b2);
      }
      static $() {
        return ["UpdateLinearProjectSettingResponse|1 success 8"];
      }
    };
    LinearLabel = class _LinearLabel extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearLabel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearLabel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearLabel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearLabel, a, b2);
      }
      static $() {
        return ["LinearLabel|1 id 9|2 name 9|3 color 9?"];
      }
    };
    GetLinearLabelsRequest = class _GetLinearLabelsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearLabelsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearLabelsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearLabelsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearLabelsRequest, a, b2);
      }
      static $() {
        return ["GetLinearLabelsRequest|1 team_id 5?"];
      }
    };
    GetLinearLabelsResponse = class _GetLinearLabelsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.labels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearLabelsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearLabelsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearLabelsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearLabelsResponse, a, b2);
      }
      static $() {
        return ["GetLinearLabelsResponse|1 labels #0*|2 error 9?", LinearLabel];
      }
    };
    GetLinearIssuesRequest = class _GetLinearIssuesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.orderBy = LinearIssuesOrderBy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearIssuesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearIssuesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearIssuesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearIssuesRequest, a, b2);
      }
      static $() {
        return ["GetLinearIssuesRequest|1 team_id 5?|2 linear_team_id 9?|3 search_query 9?|4 include_completed 8?|5 include_archived 8?|6 first 5?|7 after 9?|8 order_by #0|9 assigned_to_me_only 8?", LinearIssuesOrderBy];
      }
    };
    GetLinearIssuesResponse = class _GetLinearIssuesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issues = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLinearIssuesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLinearIssuesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLinearIssuesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLinearIssuesResponse, a, b2);
      }
      static $() {
        return ["GetLinearIssuesResponse|1 issues #0*|2 next_cursor 9?|3 has_more 8|4 error 9?", LinearIssue];
      }
    };
    LinearIssue = class _LinearIssue extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.identifier = "";
        this.title = "";
        this.labelIds = [];
        this.archived = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearIssue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearIssue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearIssue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearIssue, a, b2);
      }
      static $() {
        return ["LinearIssue|1 id 9|2 identifier 9|3 title 9|4 description 9?|5 state_id 9?|6 state_name 9?|7 state_type 9?|8 team_id 9?|9 project_id 9?|10 project_name 9?|11 assignee_id 9?|12 assignee_name 9?|13 label_ids 9*|14 priority 5?|15 archived 8|16 created_at 3?|17 updated_at 3?|18 url 9?|19 due_date 9?"];
      }
    };
    BatchGetLinearIssueSummariesRequest = class _BatchGetLinearIssueSummariesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.workspaceUrlKey = "";
        this.identifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetLinearIssueSummariesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetLinearIssueSummariesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetLinearIssueSummariesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetLinearIssueSummariesRequest, a, b2);
      }
      static $() {
        return ["BatchGetLinearIssueSummariesRequest|1 workspace_url_key 9|2 identifiers 9*|3 team_id 5?"];
      }
    };
    LinearIssueSummary = class _LinearIssueSummary extends __protoMessage3116 {
      constructor(data) {
        super();
        this.identifier = "";
        this.title = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LinearIssueSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LinearIssueSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LinearIssueSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearIssueSummary, a, b2);
      }
      static $() {
        return ["LinearIssueSummary|1 identifier 9|2 title 9|3 url 9|4 state_name 9?|5 state_type 9?|6 state_color 9?|7 assignee_name 9?|8 assignee_avatar_url 9?|9 project_name 9?|10 team_name 9?|11 priority 5?|12 priority_label 9?|13 updated_at 3?"];
      }
    };
    BatchGetLinearIssueSummariesResponse = class _BatchGetLinearIssueSummariesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.issues = [];
        this.missingIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BatchGetLinearIssueSummariesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BatchGetLinearIssueSummariesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BatchGetLinearIssueSummariesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetLinearIssueSummariesResponse, a, b2);
      }
      static $() {
        return ["BatchGetLinearIssueSummariesResponse|1 issues #0*|2 missing_identifiers 9*|3 unavailable_reason #1?|4 retry_after_ms 3?", LinearIssueSummary, LinearIssueSummariesUnavailableReason];
      }
    };