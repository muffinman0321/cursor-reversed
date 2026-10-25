GetUsageBasedPremiumRequestsRequest = class _GetUsageBasedPremiumRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageBasedPremiumRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageBasedPremiumRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageBasedPremiumRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageBasedPremiumRequestsRequest, a, b2);
      }
      static $() {
        return ["GetUsageBasedPremiumRequestsRequest|1 team_id 5"];
      }
    };
    GetUsageBasedPremiumRequestsResponse = class _GetUsageBasedPremiumRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.usageBasedPremiumRequests = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUsageBasedPremiumRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUsageBasedPremiumRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUsageBasedPremiumRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUsageBasedPremiumRequestsResponse, a, b2);
      }
      static $() {
        return ["GetUsageBasedPremiumRequestsResponse|1 usage_based_premium_requests 8"];
      }
    };
    SetUsageBasedPremiumRequestsRequest = class _SetUsageBasedPremiumRequestsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.usageBasedPremiumRequests = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUsageBasedPremiumRequestsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUsageBasedPremiumRequestsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUsageBasedPremiumRequestsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUsageBasedPremiumRequestsRequest, a, b2);
      }
      static $() {
        return ["SetUsageBasedPremiumRequestsRequest|1 team_id 5|2 usage_based_premium_requests 8"];
      }
    };
    SetUsageBasedPremiumRequestsResponse = class _SetUsageBasedPremiumRequestsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetUsageBasedPremiumRequestsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetUsageBasedPremiumRequestsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetUsageBasedPremiumRequestsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetUsageBasedPremiumRequestsResponse, a, b2);
      }
      static $() {
        return ["SetUsageBasedPremiumRequestsResponse"];
      }
    };
    GetReferralsRequest = class _GetReferralsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetReferralsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetReferralsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetReferralsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetReferralsRequest, a, b2);
      }
      static $() {
        return ["GetReferralsRequest"];
      }
    };
    GetReferralsResponse = class _GetReferralsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.numReferrals = 0;
        this.referralCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetReferralsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetReferralsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetReferralsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetReferralsResponse, a, b2);
      }
      static $() {
        return ["GetReferralsResponse|1 num_referrals 5|2 referral_code 9"];
      }
    };
    GetReferralCodesRequest = class _GetReferralCodesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetReferralCodesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetReferralCodesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetReferralCodesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetReferralCodesRequest, a, b2);
      }
      static $() {
        return ["GetReferralCodesRequest"];
      }
    };
    GetReferralCodesResponse = class _GetReferralCodesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.referralCodes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetReferralCodesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetReferralCodesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetReferralCodesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetReferralCodesResponse, a, b2);
      }
      static $() {
        return ["GetReferralCodesResponse|1 referral_codes #0*", ReferralCodeEntry];
      }
    };
    CreateP2PReferralLinkRequest = class _CreateP2PReferralLinkRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateP2PReferralLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateP2PReferralLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateP2PReferralLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateP2PReferralLinkRequest, a, b2);
      }
      static $() {
        return ["CreateP2PReferralLinkRequest"];
      }
    };
    CreateP2PReferralLinkResponse = class _CreateP2PReferralLinkResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.urlPath = "";
        this.title = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateP2PReferralLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateP2PReferralLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateP2PReferralLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateP2PReferralLinkResponse, a, b2);
      }
      static $() {
        return ["CreateP2PReferralLinkResponse|1 code 9|2 url_path 9|3 title 9|4 description 9"];
      }
    };
    GetP2PReferralStatusRequest = class _GetP2PReferralStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetP2PReferralStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetP2PReferralStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetP2PReferralStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetP2PReferralStatusRequest, a, b2);
      }
      static $() {
        return ["GetP2PReferralStatusRequest"];
      }
    };
    GetP2PReferralStatusResponse = class _GetP2PReferralStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isEligible = false;
        this.successfulReferrals = 0;
        this.pendingReferrals = 0;
        this.remainingCap = 0;
        this.totalCreditCentsEarned = protoInt64.zero;
        this.cycleCreditCentsEarned = protoInt64.zero;
        this.title = "";
        this.description = "";
        this.invitedReferrals = 0;
        this.invitedRewardEarned = 0;
        this.invitedSignedUp = 0;
        this.invitedNotEligible = 0;
        this.invitedClawedBack = 0;
        this.capWindowLabel = "";
        this.referrerCreditCents = 0;
        this.refereeCreditCents = 0;
        this.currency = "";
        this.referrerMode = "";
        this.refereeMode = "";
        this.remainingRedemptionCap = 0;
        this.rewardedReferrals = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetP2PReferralStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetP2PReferralStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetP2PReferralStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetP2PReferralStatusResponse, a, b2);
      }
      static $() {
        return ["GetP2PReferralStatusResponse|1 is_eligible 8|2 code 9?|3 url_path 9?|4 successful_referrals 5|5 pending_referrals 5|6 remaining_cap 5|7 total_credit_cents_earned 3|22 cycle_credit_cents_earned 3|8 title 9|9 description 9|10 cycle_start_ms 3?|11 invited_referrals 5|12 invited_reward_earned 5|13 invited_signed_up 5|14 invited_not_eligible 5|15 invited_clawed_back 5|16 cap_window_label 9|17 referrer_credit_cents 5|18 referee_credit_cents 5|19 currency 9|20 referrer_mode 9|21 referee_mode 9|23 remaining_redemption_cap 5|24 rewarded_referrals 5"];
      }
    };
    SendP2PReferralInvitesRequest = class _SendP2PReferralInvitesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.emails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendP2PReferralInvitesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendP2PReferralInvitesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendP2PReferralInvitesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendP2PReferralInvitesRequest, a, b2);
      }
      static $() {
        return ["SendP2PReferralInvitesRequest|1 emails 9*"];
      }
    };
    SendP2PReferralInvitesResponse = class _SendP2PReferralInvitesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.sentEmails = [];
        this.failures = [];
        this.code = "";
        this.urlPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendP2PReferralInvitesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendP2PReferralInvitesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendP2PReferralInvitesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendP2PReferralInvitesResponse, a, b2);
      }
      static $() {
        return ["SendP2PReferralInvitesResponse|1 sent_emails 9*|2 failures #0*|3 code 9|4 url_path 9", SendP2PReferralInvitesFailure];
      }
    };
    SendP2PReferralInvitesFailure = class _SendP2PReferralInvitesFailure extends __protoMessage3116 {
      constructor(data) {
        super();
        this.email = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendP2PReferralInvitesFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendP2PReferralInvitesFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendP2PReferralInvitesFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendP2PReferralInvitesFailure, a, b2);
      }
      static $() {
        return ["SendP2PReferralInvitesFailure|1 email 9|2 reason 9"];
      }
    };
    GetP2PReferralHistoryRequest = class _GetP2PReferralHistoryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetP2PReferralHistoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetP2PReferralHistoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetP2PReferralHistoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetP2PReferralHistoryRequest, a, b2);
      }
      static $() {
        return ["GetP2PReferralHistoryRequest"];
      }
    };
    GetP2PReferralHistoryResponse = class _GetP2PReferralHistoryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetP2PReferralHistoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetP2PReferralHistoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetP2PReferralHistoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetP2PReferralHistoryResponse, a, b2);
      }
      static $() {
        return ["GetP2PReferralHistoryResponse|1 entries #0*", P2PReferralHistoryEntry];
      }
    };
    P2PReferralHistoryEntry = class _P2PReferralHistoryEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.refereeLabel = "";
        this.displayStatus = "";
        this.creditCentsEarned = protoInt64.zero;
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _P2PReferralHistoryEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _P2PReferralHistoryEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _P2PReferralHistoryEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_P2PReferralHistoryEntry, a, b2);
      }
      static $() {
        return ["P2PReferralHistoryEntry|1 referee_label 9|2 display_status 9|3 credit_cents_earned 3|4 created_at_ms 3"];
      }
    };
    CheckReferralAllowlistRequest = class _CheckReferralAllowlistRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckReferralAllowlistRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckReferralAllowlistRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckReferralAllowlistRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckReferralAllowlistRequest, a, b2);
      }
      static $() {
        return ["CheckReferralAllowlistRequest"];
      }
    };
    CheckReferralAllowlistResponse = class _CheckReferralAllowlistResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isInAllowlist = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckReferralAllowlistResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckReferralAllowlistResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckReferralAllowlistResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckReferralAllowlistResponse, a, b2);
      }
      static $() {
        return ["CheckReferralAllowlistResponse|1 is_in_allowlist 8"];
      }
    };
    ReferralCodeEntry = class _ReferralCodeEntry extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReferralCodeEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReferralCodeEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReferralCodeEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReferralCodeEntry, a, b2);
      }
      static $() {
        return ["ReferralCodeEntry|1 code 9|2 created_at_ms 3|3 redeemed_at_ms 3?|4 redeemer_name 9?"];
      }
    };
    CheckReferralCodeRequest = class _CheckReferralCodeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.referralCode = "";
        this.authId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckReferralCodeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckReferralCodeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckReferralCodeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckReferralCodeRequest, a, b2);
      }
      static $() {
        return ["CheckReferralCodeRequest|1 referral_code 9|2 auth_id 9"];
      }
    };
    CheckReferralCodeResponse = class _CheckReferralCodeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.isValid = false;
        this.userIsEligible = false;
        this.maxRedemptions = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckReferralCodeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckReferralCodeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckReferralCodeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckReferralCodeResponse, a, b2);
      }
      static $() {
        return ["CheckReferralCodeResponse|1 is_valid 8|2 user_is_eligible 8|3 max_redemptions 8|4 metadata #0?", Metadata];
      }
    };
    Metadata = class _Metadata extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Metadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Metadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Metadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Metadata, a, b2);
      }
      static $() {
        return ["Metadata|1 title 9?|2 description 9?|3 discount_type 9?"];
      }
    };
    GetTeamReposRequest = class _GetTeamReposRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamReposRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamReposRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamReposRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamReposRequest, a, b2);
      }
      static $() {
        return ["GetTeamReposRequest|1 team_id 5"];
      }
    };
    GetTeamReposResponse = class _GetTeamReposResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repos = [];
        this.teamRepoType = "";
        this.allowedRepos = [];
        this.disableLocalExecAllowlistEnforcement = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamReposResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamReposResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamReposResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamReposResponse, a, b2);
      }
      static $() {
        return ["GetTeamReposResponse|1 repos #0*|2 team_repo_type 9|3 allowed_repos #0*|4 disable_local_exec_allowlist_enforcement 8", GetTeamReposResponse_Repo];
      }
    };
    GetTeamReposResponse_Repo = class _GetTeamReposResponse_Repo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.url = "";
        this.patterns = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamReposResponse_Repo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamReposResponse_Repo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamReposResponse_Repo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamReposResponse_Repo, a, b2);
      }
      static $() {
        return ["GetTeamReposResponse.Repo|1 id 5|2 url 9|3 patterns #0*", GetTeamReposResponse_Pattern];
      }
    };
    GetTeamReposResponse_Pattern = class _GetTeamReposResponse_Pattern extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = 0;
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamReposResponse_Pattern().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamReposResponse_Pattern().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamReposResponse_Pattern().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamReposResponse_Pattern, a, b2);
      }
      static $() {
        return ["GetTeamReposResponse.Pattern|1 id 5|2 pattern 9"];
      }
    };
    CreateTeamRepoRequest = class _CreateTeamRepoRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.repoUrl = "";
        this.repoType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamRepoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamRepoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamRepoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamRepoRequest, a, b2);
      }
      static $() {
        return ["CreateTeamRepoRequest|1 team_id 5|2 repo_url 9|3 repo_type 9"];
      }
    };
    CreateTeamRepoResponse = class _CreateTeamRepoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repoId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTeamRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTeamRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTeamRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTeamRepoResponse, a, b2);
      }
      static $() {
        return ["CreateTeamRepoResponse|1 repo_id 5"];
      }
    };
    DeleteTeamRepoRequest = class _DeleteTeamRepoRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.repoId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamRepoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamRepoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamRepoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamRepoRequest, a, b2);
      }
      static $() {
        return ["DeleteTeamRepoRequest|1 team_id 5|2 repo_id 5"];
      }
    };
    DeleteTeamRepoResponse = class _DeleteTeamRepoResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTeamRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTeamRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTeamRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamRepoResponse, a, b2);
      }
      static $() {
        return ["DeleteTeamRepoResponse"];
      }
    };
    AddRepoPatternRequest = class _AddRepoPatternRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.repoId = 0;
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddRepoPatternRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddRepoPatternRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddRepoPatternRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddRepoPatternRequest, a, b2);
      }
      static $() {
        return ["AddRepoPatternRequest|1 team_id 5|2 repo_id 5|3 pattern 9"];
      }
    };
    AddRepoPatternResponse = class _AddRepoPatternResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.patternId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddRepoPatternResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddRepoPatternResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddRepoPatternResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddRepoPatternResponse, a, b2);
      }
      static $() {
        return ["AddRepoPatternResponse|1 pattern_id 5"];
      }
    };
    RemoveRepoPatternRequest = class _RemoveRepoPatternRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.repoId = 0;
        this.patternId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepoPatternRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepoPatternRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepoPatternRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepoPatternRequest, a, b2);
      }
      static $() {
        return ["RemoveRepoPatternRequest|1 team_id 5|2 repo_id 5|3 pattern_id 5"];
      }
    };
    RemoveRepoPatternResponse = class _RemoveRepoPatternResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepoPatternResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepoPatternResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepoPatternResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepoPatternResponse, a, b2);
      }
      static $() {
        return ["RemoveRepoPatternResponse"];
      }
    };
    ProtectedGitScope = class _ProtectedGitScope extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.teamId = 0;
        this.teamName = "";
        this.gitOrgOwner = "";
        this.gitProvider = ProtectedGitProvider.UNSPECIFIED;
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProtectedGitScope().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProtectedGitScope().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProtectedGitScope().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProtectedGitScope, a, b2);
      }
      static $() {
        return ["ProtectedGitScope|1 id 3|2 team_id 5|3 team_name 9|4 git_org_owner 9|5 git_provider #0|6 git_enterprise_uuid 9?|7 created_at 3|8 updated_at 3", ProtectedGitProvider];
      }
    };
    GetProtectedGitScopesRequest = class _GetProtectedGitScopesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProtectedGitScopesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProtectedGitScopesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProtectedGitScopesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProtectedGitScopesRequest, a, b2);
      }
      static $() {
        return ["GetProtectedGitScopesRequest|1 team_id 5"];
      }
    };
    GetProtectedGitScopesResponse = class _GetProtectedGitScopesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProtectedGitScopesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProtectedGitScopesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProtectedGitScopesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProtectedGitScopesResponse, a, b2);
      }
      static $() {
        return ["GetProtectedGitScopesResponse|1 scopes #0*", ProtectedGitScope];
      }
    };
    CreateProtectedGitScopeRequest = class _CreateProtectedGitScopeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateProtectedGitScopeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateProtectedGitScopeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateProtectedGitScopeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateProtectedGitScopeRequest, a, b2);
      }
      static $() {
        return ["CreateProtectedGitScopeRequest|1 team_id 5|2 repo_url 9"];
      }
    };
    CreateProtectedGitScopeResponse = class _CreateProtectedGitScopeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateProtectedGitScopeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateProtectedGitScopeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateProtectedGitScopeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateProtectedGitScopeResponse, a, b2);
      }
      static $() {
        return ["CreateProtectedGitScopeResponse|1 scope #0", ProtectedGitScope];
      }
    };