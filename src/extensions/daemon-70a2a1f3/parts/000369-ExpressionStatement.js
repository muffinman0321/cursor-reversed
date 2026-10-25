PrepaidTopUpEntry = class _PrepaidTopUpEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ticket = protoInt64.zero;
        this.origin = "";
        this.amountCents = protoInt64.zero;
        this.status = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepaidTopUpEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepaidTopUpEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepaidTopUpEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepaidTopUpEntry, a, b2);
      }
      static $() {
        return ["PrepaidTopUpEntry|1 ticket 3|2 origin 9|3 amount_cents 3|4 status 9|5 failure_code 9?|6 created_at_ms 3|7 succeeded_at_ms 3?|8 invoice_url 9?|9 invoice_pdf_url 9?"];
      }
    };
    GetTeamPrepaidBillingRequest = class _GetTeamPrepaidBillingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPrepaidBillingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPrepaidBillingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPrepaidBillingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPrepaidBillingRequest, a, b2);
      }
      static $() {
        return ["GetTeamPrepaidBillingRequest|1 team_id 5|2 limit 5?|3 skip_balance_cache 8?"];
      }
    };
    GetTeamPrepaidBillingResponse = class _GetTeamPrepaidBillingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.billingMode = PrepaidBillingMode.UNSPECIFIED;
        this.eligible = false;
        this.availableCents = protoInt64.zero;
        this.fundedCents = protoInt64.zero;
        this.spentCents = protoInt64.zero;
        this.topUps = [];
        this.hasPaymentMethod = false;
        this.pendingTopUps = 0;
        this.autoTopUpChargedThisMonthCents = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamPrepaidBillingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamPrepaidBillingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamPrepaidBillingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamPrepaidBillingResponse, a, b2);
      }
      static $() {
        return ["GetTeamPrepaidBillingResponse|1 billing_mode #0|2 eligible 8|3 available_cents 3|4 funded_cents 3|5 spent_cents 3|6 auto_top_up #1?|7 top_ups #2*|8 has_payment_method 8|9 pending_top_ups 5|10 auto_top_up_charged_this_month_cents 3|11 spent_this_month_cents 3?", PrepaidBillingMode, PrepaidAutoTopUpRule, PrepaidTopUpEntry];
      }
    };
    SetTeamPrepaidAutoTopUpRequest = class _SetTeamPrepaidAutoTopUpRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamPrepaidAutoTopUpRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamPrepaidAutoTopUpRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamPrepaidAutoTopUpRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamPrepaidAutoTopUpRequest, a, b2);
      }
      static $() {
        return ["SetTeamPrepaidAutoTopUpRequest|1 team_id 5|2 rule #0?", PrepaidAutoTopUpRule];
      }
    };
    SetTeamPrepaidAutoTopUpResponse = class _SetTeamPrepaidAutoTopUpResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetTeamPrepaidAutoTopUpResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetTeamPrepaidAutoTopUpResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetTeamPrepaidAutoTopUpResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamPrepaidAutoTopUpResponse, a, b2);
      }
      static $() {
        return ["SetTeamPrepaidAutoTopUpResponse|1 rule #0?", PrepaidAutoTopUpRule];
      }
    };
    CreatePrepaidTopUpRequest = class _CreatePrepaidTopUpRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.amountCents = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePrepaidTopUpRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePrepaidTopUpRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePrepaidTopUpRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePrepaidTopUpRequest, a, b2);
      }
      static $() {
        return ["CreatePrepaidTopUpRequest|1 team_id 5|2 amount_cents 3|3 payment_method_id 9?"];
      }
    };
    CreatePrepaidTopUpResponse = class _CreatePrepaidTopUpResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ticket = protoInt64.zero;
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePrepaidTopUpResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePrepaidTopUpResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePrepaidTopUpResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePrepaidTopUpResponse, a, b2);
      }
      static $() {
        return ["CreatePrepaidTopUpResponse|1 ticket 3|2 status 9|3 invoice_url 9?|4 failure_code 9?"];
      }
    };
    GetUserPrepaidBillingRequest = class _GetUserPrepaidBillingRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserPrepaidBillingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserPrepaidBillingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserPrepaidBillingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserPrepaidBillingRequest, a, b2);
      }
      static $() {
        return ["GetUserPrepaidBillingRequest|1 limit 5?|2 xai_team_id 9?|3 skip_balance_cache 8?"];
      }
    };
    GetUserPrepaidBillingResponse = class _GetUserPrepaidBillingResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.billingMode = PrepaidBillingMode.UNSPECIFIED;
        this.eligible = false;
        this.availableCents = protoInt64.zero;
        this.fundedCents = protoInt64.zero;
        this.spentCents = protoInt64.zero;
        this.topUps = [];
        this.hasPaymentMethod = false;
        this.pendingTopUps = 0;
        this.autoTopUpChargedThisMonthCents = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUserPrepaidBillingResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUserPrepaidBillingResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUserPrepaidBillingResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserPrepaidBillingResponse, a, b2);
      }
      static $() {
        return ["GetUserPrepaidBillingResponse|1 billing_mode #0|2 eligible 8|3 available_cents 3|4 funded_cents 3|5 spent_cents 3|6 auto_top_up #1?|7 top_ups #2*|8 has_payment_method 8|9 pending_top_ups 5|10 auto_top_up_charged_this_month_cents 3|11 spent_this_month_cents 3?", PrepaidBillingMode, PrepaidAutoTopUpRule, PrepaidTopUpEntry];
      }
    };
    SetUserPrepaidAutoTopUpRequest = class _SetUserPrepaidAutoTopUpRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserPrepaidAutoTopUpRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserPrepaidAutoTopUpRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserPrepaidAutoTopUpRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserPrepaidAutoTopUpRequest, a, b2);
      }
      static $() {
        return ["SetUserPrepaidAutoTopUpRequest|1 rule #0?|2 xai_team_id 9?", PrepaidAutoTopUpRule];
      }
    };
    SetUserPrepaidAutoTopUpResponse = class _SetUserPrepaidAutoTopUpResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUserPrepaidAutoTopUpResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUserPrepaidAutoTopUpResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUserPrepaidAutoTopUpResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUserPrepaidAutoTopUpResponse, a, b2);
      }
      static $() {
        return ["SetUserPrepaidAutoTopUpResponse|1 rule #0?", PrepaidAutoTopUpRule];
      }
    };
    CreateUserPrepaidTopUpRequest = class _CreateUserPrepaidTopUpRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.amountCents = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateUserPrepaidTopUpRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateUserPrepaidTopUpRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateUserPrepaidTopUpRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateUserPrepaidTopUpRequest, a, b2);
      }
      static $() {
        return ["CreateUserPrepaidTopUpRequest|1 amount_cents 3|2 payment_method_id 9?"];
      }
    };
    CreateUserPrepaidTopUpResponse = class _CreateUserPrepaidTopUpResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ticket = protoInt64.zero;
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateUserPrepaidTopUpResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateUserPrepaidTopUpResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateUserPrepaidTopUpResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateUserPrepaidTopUpResponse, a, b2);
      }
      static $() {
        return ["CreateUserPrepaidTopUpResponse|1 ticket 3|2 status 9|3 invoice_url 9?|4 failure_code 9?"];
      }
    };
    GetXaiCommerceBearerTokenRequest = class _GetXaiCommerceBearerTokenRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.purpose = XaiCommerceBearerPurpose.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCommerceBearerTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCommerceBearerTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCommerceBearerTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCommerceBearerTokenRequest, a, b2);
      }
      static $() {
        return ["GetXaiCommerceBearerTokenRequest|1 purpose #0", XaiCommerceBearerPurpose];
      }
    };
    XaiCommerceBearerCredential = class _XaiCommerceBearerCredential extends __protoMessage3116 {
      constructor(data) {
        super();
        this.token = "";
        this.edgeBaseUrl = "";
        this.tokenSource = XaiCommerceBearerTokenSource.UNSPECIFIED;
        this.expiresInSeconds = 0;
        this.assetServerBaseUrl = "";
        this.country = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCommerceBearerCredential().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCommerceBearerCredential().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCommerceBearerCredential().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCommerceBearerCredential, a, b2);
      }
      static $() {
        return ["XaiCommerceBearerCredential|1 token 9|2 edge_base_url 9|3 token_source #0|4 expires_in_seconds 13|5 asset_server_base_url 9|6 country 9", XaiCommerceBearerTokenSource];
      }
    };
    XaiCommerceBearerRefusal = class _XaiCommerceBearerRefusal extends __protoMessage3116 {
      constructor(data) {
        super();
        this.reason = XaiCommerceBearerRefusalReason.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiCommerceBearerRefusal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiCommerceBearerRefusal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiCommerceBearerRefusal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiCommerceBearerRefusal, a, b2);
      }
      static $() {
        return ["XaiCommerceBearerRefusal|1 reason #0|2 message 9", XaiCommerceBearerRefusalReason];
      }
    };
    GetXaiCommerceBearerTokenResponse = class _GetXaiCommerceBearerTokenResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiCommerceBearerTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiCommerceBearerTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiCommerceBearerTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiCommerceBearerTokenResponse, a, b2);
      }
      static $() {
        return ["GetXaiCommerceBearerTokenResponse|1 credential #0 result|2 refusal #1 result", XaiCommerceBearerCredential, XaiCommerceBearerRefusal];
      }
    };
    SetSlackAuthRequest = class _SetSlackAuthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.slackTeamId = "";
        this.slackUserId = "";
        this.nonce = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSlackAuthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSlackAuthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSlackAuthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSlackAuthRequest, a, b2);
      }
      static $() {
        return ["SetSlackAuthRequest|1 slack_team_id 9|2 slack_user_id 9|3 nonce 9|4 setup_complete 8?|5 cursor_team_id 5?"];
      }
    };
    SetSlackAuthResponse = class _SetSlackAuthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetSlackAuthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetSlackAuthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetSlackAuthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetSlackAuthResponse, a, b2);
      }
      static $() {
        return ["SetSlackAuthResponse"];
      }
    };
    GetSlackTeamSettingsRequest = class _GetSlackTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["GetSlackTeamSettingsRequest|1 team_id 5"];
      }
    };
    SlackChannelRepoMapping = class _SlackChannelRepoMapping extends __protoMessage3116 {
      constructor(data) {
        super();
        this.slackChannel = "";
        this.repo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SlackChannelRepoMapping().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SlackChannelRepoMapping().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SlackChannelRepoMapping().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackChannelRepoMapping, a, b2);
      }
      static $() {
        return ["SlackChannelRepoMapping|1 slack_channel 9|2 repo 9"];
      }
    };
    GetSlackTeamSettingsResponse = class _GetSlackTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.defaultRepo = "";
        this.defaultBranch = "";
        this.defaultModel = "";
        this.shareSummary = false;
        this.shareSummaryInExternalChannel = false;
        this.channelRepoMappings = [];
        this.branchPrefix = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["GetSlackTeamSettingsResponse|1 default_repo 9|2 default_branch 9|3 default_model 9|4 share_summary 8|5 share_summary_in_external_channel 8|6 channel_repo_mappings #0*|7 auto_draft_enabled 8?|8 use_github_app_for_auto_draft_prs 8?|9 branch_prefix 9|10 default_model_selection #1?|12 default_environment_public_id 9?", SlackChannelRepoMapping, CloudAgentModelSelection];
      }
    };
    UpdateSlackTeamSettingsRequest = class _UpdateSlackTeamSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.defaultRepo = "";
        this.defaultBranch = "";
        this.defaultModel = "";
        this.shareSummary = false;
        this.shareSummaryInExternalChannel = false;
        this.channelRepoMappings = [];
        this.branchPrefix = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSlackTeamSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSlackTeamSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSlackTeamSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSlackTeamSettingsRequest, a, b2);
      }
      static $() {
        return ["UpdateSlackTeamSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 share_summary 8|6 share_summary_in_external_channel 8|7 channel_repo_mappings #0*|8 use_github_app_for_auto_draft_prs 8?|9 branch_prefix 9|10 default_model_selection #1?|12 default_environment_public_id 9?", SlackChannelRepoMapping, CloudAgentModelSelection];
      }
    };
    UpdateSlackTeamSettingsResponse = class _UpdateSlackTeamSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateSlackTeamSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateSlackTeamSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateSlackTeamSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateSlackTeamSettingsResponse, a, b2);
      }
      static $() {
        return ["UpdateSlackTeamSettingsResponse"];
      }
    };
    GetSlackSettingsRequest = class _GetSlackSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackSettingsRequest, a, b2);
      }
      static $() {
        return ["GetSlackSettingsRequest"];
      }
    };
    GetSlackSettingsResponse = class _GetSlackSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.available = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackSettingsResponse, a, b2);
      }
      static $() {
        return ["GetSlackSettingsResponse|1 available 8"];
      }
    };
    GetSlackInstallUrlRequest = class _GetSlackInstallUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackInstallUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackInstallUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackInstallUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackInstallUrlRequest, a, b2);
      }
      static $() {
        return ["GetSlackInstallUrlRequest|1 team_id 5|2 repo_url 9?|3 source #0?|4 attempt_id 9?|5 grok_bot_callback_url 9?|6 site #1?", SlackConnectSource, SlackConnectSite];
      }
    };
    GetSlackInstallUrlResponse = class _GetSlackInstallUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.source = SlackConnectSource.UNSPECIFIED;
        this.attemptId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackInstallUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackInstallUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackInstallUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackInstallUrlResponse, a, b2);
      }
      static $() {
        return ["GetSlackInstallUrlResponse|1 url 9|2 source #0|3 attempt_id 9", SlackConnectSource];
      }
    };
    GetPublicSlackInstallUrlRequest = class _GetPublicSlackInstallUrlRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSlackInstallUrlRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSlackInstallUrlRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSlackInstallUrlRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSlackInstallUrlRequest, a, b2);
      }
      static $() {
        return ["GetPublicSlackInstallUrlRequest|1 source #0?|2 attempt_id 9?", SlackConnectSource];
      }
    };
    GetPublicSlackInstallUrlResponse = class _GetPublicSlackInstallUrlResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.source = SlackConnectSource.UNSPECIFIED;
        this.attemptId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSlackInstallUrlResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSlackInstallUrlResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSlackInstallUrlResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSlackInstallUrlResponse, a, b2);
      }
      static $() {
        return ["GetPublicSlackInstallUrlResponse|1 url 9|2 source #0|3 attempt_id 9", SlackConnectSource];
      }
    };
    GetPublicSlackInstallUrlWithUserScopesRequest = class _GetPublicSlackInstallUrlWithUserScopesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSlackInstallUrlWithUserScopesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSlackInstallUrlWithUserScopesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSlackInstallUrlWithUserScopesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSlackInstallUrlWithUserScopesRequest, a, b2);
      }
      static $() {
        return ["GetPublicSlackInstallUrlWithUserScopesRequest|1 source #0?|2 attempt_id 9?", SlackConnectSource];
      }
    };
    GetPublicSlackInstallUrlWithUserScopesResponse = class _GetPublicSlackInstallUrlWithUserScopesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.url = "";
        this.source = SlackConnectSource.UNSPECIFIED;
        this.attemptId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSlackInstallUrlWithUserScopesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSlackInstallUrlWithUserScopesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSlackInstallUrlWithUserScopesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSlackInstallUrlWithUserScopesResponse, a, b2);
      }
      static $() {
        return ["GetPublicSlackInstallUrlWithUserScopesResponse|1 url 9|2 source #0|3 attempt_id 9", SlackConnectSource];
      }
    };
    GetSlackModelOptionsRequest = class _GetSlackModelOptionsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackModelOptionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackModelOptionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackModelOptionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackModelOptionsRequest, a, b2);
      }
      static $() {
        return ["GetSlackModelOptionsRequest"];
      }
    };
    GetSlackModelOptionsResponse = class _GetSlackModelOptionsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.modelOptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSlackModelOptionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSlackModelOptionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSlackModelOptionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSlackModelOptionsResponse, a, b2);
      }
      static $() {
        return ["GetSlackModelOptionsResponse|1 model_options 9*"];
      }
    };
    GetTeamMembersRequest = class _GetTeamMembersRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamMembersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamMembersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamMembersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamMembersRequest, a, b2);
      }
      static $() {
        return ["GetTeamMembersRequest|1 team_id 5|2 include_org_admins 8?"];
      }
    };
    TeamMember = class _TeamMember extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.email = "";
        this.id = 0;
        this.role = TeamRole.UNSPECIFIED;
        this.isRemoved = false;
        this.billingTier = TeamMemberBillingTier.UNSPECIFIED;
        this.pendingBillingTier = TeamMemberBillingTier.UNSPECIFIED;
        this.roleIsManaged = false;
        this.isOrgAdmin = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamMember().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamMember().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamMember().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamMember, a, b2);
      }
      static $() {
        return ["TeamMember|1 name 9|4 email 9|2 id 5|3 role #0|5 is_removed 8|6 billing_tier #1|7 pending_billing_tier #1|8 role_is_managed 8|10 is_org_admin 8|11 merged_seat_tier #2?|12 profile_picture_url 9?", TeamRole, TeamMemberBillingTier, MergedTeamSeatTier];
      }
    };
    TeamOrgAdmin = class _TeamOrgAdmin extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.id = 0;
        this.email = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamOrgAdmin().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamOrgAdmin().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamOrgAdmin().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamOrgAdmin, a, b2);
      }
      static $() {
        return ["TeamOrgAdmin|1 name 9|2 id 5|3 email 9"];
      }
    };