XaiTeamPlanSeatOffer = class _XaiTeamPlanSeatOffer extends __protoMessage3116 {
      constructor(data) {
        super();
        this.skuId = "";
        this.tier = MergedTeamSeatTier.UNSPECIFIED;
        this.currencyCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiTeamPlanSeatOffer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiTeamPlanSeatOffer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiTeamPlanSeatOffer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiTeamPlanSeatOffer, a, b2);
      }
      static $() {
        return ["XaiTeamPlanSeatOffer|1 sku_id 9|2 tier #0|3 unit_price_micros 3?|4 currency_code 9", MergedTeamSeatTier];
      }
    };
    GetXaiTeamPlanManagementResponse = class _GetXaiTeamPlanManagementResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.available = false;
        this.cancelling = false;
        this.seatLines = [];
        this.unassignedSeats = 0;
        this.manageOnGrokUrl = "";
        this.manageOnGrokOnly = false;
        this.reducibleSeats = 0;
        this.pendingChangeAt = "";
        this.addSeatOffered = false;
        this.seatOffers = [];
        this.maxSeatsPerPurchase = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetXaiTeamPlanManagementResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetXaiTeamPlanManagementResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetXaiTeamPlanManagementResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetXaiTeamPlanManagementResponse, a, b2);
      }
      static $() {
        return ["GetXaiTeamPlanManagementResponse|1 available 8|2 cancelling 8|3 seat_lines #0*|4 unassigned_seats 5|5 manage_on_grok_url 9|6 manage_on_grok_only 8|7 reducible_seats 5|8 seats_after_pending_change 5?|9 pending_change_at 9|10 add_seat_offered 8|11 pending_payment_check #1|12 seat_offers #2*|13 max_seats_per_purchase 5", XaiTeamPlanSeatLine, XaiSeatPaymentCheck, XaiTeamPlanSeatOffer];
      }
    };
    ChangeXaiTeamPlanRequest = class _ChangeXaiTeamPlanRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.idempotencyKey = "";
        this.change = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanRequest, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest|1 team_id 5|2 idempotency_key 9|3 cancel #0 change|4 reinstate #1 change|5 reduce_seats #2 change|6 add_seat #3 change|7 finish_seat_payment_check #4 change", ChangeXaiTeamPlanRequest_Cancel, ChangeXaiTeamPlanRequest_Reinstate, ChangeXaiTeamPlanRequest_ReduceSeats, ChangeXaiTeamPlanRequest_AddSeat, ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck];
      }
    };
    ChangeXaiTeamPlanRequest_Cancel = class _ChangeXaiTeamPlanRequest_Cancel extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanRequest_Cancel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanRequest_Cancel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanRequest_Cancel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanRequest_Cancel, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.Cancel"];
      }
    };
    ChangeXaiTeamPlanRequest_Reinstate = class _ChangeXaiTeamPlanRequest_Reinstate extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanRequest_Reinstate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanRequest_Reinstate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanRequest_Reinstate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanRequest_Reinstate, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.Reinstate"];
      }
    };
    ChangeXaiTeamPlanRequest_ReduceSeats = class _ChangeXaiTeamPlanRequest_ReduceSeats extends __protoMessage3116 {
      constructor(data) {
        super();
        this.quantity = 0;
        this.skuId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanRequest_ReduceSeats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanRequest_ReduceSeats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanRequest_ReduceSeats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanRequest_ReduceSeats, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.ReduceSeats|1 quantity 5|2 sku_id 9"];
      }
    };
    ChangeXaiTeamPlanRequest_AddSeat = class _ChangeXaiTeamPlanRequest_AddSeat extends __protoMessage3116 {
      constructor(data) {
        super();
        this.quantity = 0;
        this.skuId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanRequest_AddSeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanRequest_AddSeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanRequest_AddSeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanRequest_AddSeat, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.AddSeat|1 quantity 5|2 sku_id 9"];
      }
    };
    ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck = class _ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck extends __protoMessage3116 {
      constructor(data) {
        super();
        this.checkId = "";
        this.confirmed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanRequest_FinishSeatPaymentCheck, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.FinishSeatPaymentCheck|1 check_id 9|2 confirmed 8"];
      }
    };
    ChangeXaiTeamPlanResponse = class _ChangeXaiTeamPlanResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.outcome = XaiTeamPlanChangeOutcome.UNSPECIFIED;
        this.message = "";
        this.effectiveAt = "";
        this.manageOnGrokUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ChangeXaiTeamPlanResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ChangeXaiTeamPlanResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ChangeXaiTeamPlanResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeXaiTeamPlanResponse, a, b2);
      }
      static $() {
        return ["ChangeXaiTeamPlanResponse|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", XaiTeamPlanChangeOutcome, XaiPaymentChallenge];
      }
    };
    GetCurrentBillingCycleRequest = class _GetCurrentBillingCycleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentBillingCycleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentBillingCycleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentBillingCycleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentBillingCycleRequest, a, b2);
      }
      static $() {
        return ["GetCurrentBillingCycleRequest|1 team_id 5?"];
      }
    };
    GetCurrentBillingCycleResponse = class _GetCurrentBillingCycleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.startDateEpochMillis = protoInt64.zero;
        this.endDateEpochMillis = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCurrentBillingCycleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCurrentBillingCycleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCurrentBillingCycleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCurrentBillingCycleResponse, a, b2);
      }
      static $() {
        return ["GetCurrentBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
      }
    };
    GetMonthlyBillingCycleRequest = class _GetMonthlyBillingCycleRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyBillingCycleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyBillingCycleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyBillingCycleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyBillingCycleRequest, a, b2);
      }
      static $() {
        return ["GetMonthlyBillingCycleRequest|1 team_id 5?"];
      }
    };
    GetMonthlyBillingCycleResponse = class _GetMonthlyBillingCycleResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.startDateEpochMillis = protoInt64.zero;
        this.endDateEpochMillis = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMonthlyBillingCycleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMonthlyBillingCycleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMonthlyBillingCycleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMonthlyBillingCycleResponse, a, b2);
      }
      static $() {
        return ["GetMonthlyBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
      }
    };
    GetBugbotSettingsRequest = class _GetBugbotSettingsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotSettingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotSettingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotSettingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotSettingsRequest, a, b2);
      }
      static $() {
        return ["GetBugbotSettingsRequest"];
      }
    };
    GetBugbotSettingsResponse = class _GetBugbotSettingsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.available = false;
        this.enabled = false;
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotSettingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotSettingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotSettingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotSettingsResponse, a, b2);
      }
      static $() {
        return ["GetBugbotSettingsResponse|1 available 8|2 enabled 8|3 pr_urls 9*"];
      }
    };
    GetBugbotAnalyticsV2Request = class _GetBugbotAnalyticsV2Request extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotAnalyticsV2Request().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotAnalyticsV2Request().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotAnalyticsV2Request().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotAnalyticsV2Request, a, b2);
      }
      static $() {
        return ["GetBugbotAnalyticsV2Request|1 start_date 9?|2 end_date 9?|3 grouping 9?|4 team_id 5?"];
      }
    };
    GetBugbotAnalyticsV2Response = class _GetBugbotAnalyticsV2Response extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shouldSeeAnalytics = false;
        this.prsReviewedSeries = [];
        this.bugsFoundSeries = [];
        this.numRunsSeries = [];
        this.bugsResolvedSeries = [];
        this.pctResolutionRate = 0;
        this.uniqueUsersSeries = [];
        this.uniqueUsersTotal = 0;
        this.highSevResolvedSeries = [];
        this.mediumSevResolvedSeries = [];
        this.lowSevResolvedSeries = [];
        this.autofixPrsMergedSeries = [];
        this.totalAutofixRuns = 0;
        this.costCentsSeries = [];
        this.numBilledRunsSeries = [];
        this.totalBugsFound = 0;
        this.totalBugsEvaluated = 0;
        this.bugsEvaluatedSeries = [];
        this.prsReviewedTotal = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotAnalyticsV2Response().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotAnalyticsV2Response().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotAnalyticsV2Response().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotAnalyticsV2Response, a, b2);
      }
      static $() {
        return ["GetBugbotAnalyticsV2Response|1 should_see_analytics 8|2 prs_reviewed_series #0*|3 bugs_found_series #0*|4 num_runs_series #0*|5 bugs_resolved_series #0*|6 pct_resolution_rate 1|7 unique_users_series #0*|8 unique_users_total 5|9 high_sev_resolved_series #0*|10 medium_sev_resolved_series #0*|11 low_sev_resolved_series #0*|12 autofix_prs_merged_series #0*|13 total_autofix_runs 5|14 cost_cents_series #0*|15 num_billed_runs_series #0*|16 total_bugs_found 5|17 total_bugs_evaluated 5|18 bugs_evaluated_series #0*|19 prs_reviewed_total 5", BugbotAnalyticsDataPoint];
      }
    };
    BugbotAnalyticsDataPoint = class _BugbotAnalyticsDataPoint extends __protoMessage3116 {
      constructor(data) {
        super();
        this.date = protoInt64.zero;
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotAnalyticsDataPoint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotAnalyticsDataPoint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotAnalyticsDataPoint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotAnalyticsDataPoint, a, b2);
      }
      static $() {
        return ["BugbotAnalyticsDataPoint|1 date 3|2 value 5"];
      }
    };
    GetBugBotPRAnalyticsRequest = class _GetBugBotPRAnalyticsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugBotPRAnalyticsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugBotPRAnalyticsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugBotPRAnalyticsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotPRAnalyticsRequest, a, b2);
      }
      static $() {
        return ["GetBugBotPRAnalyticsRequest|1 github_repo_node_id 9?|2 status 9?|3 github_user_node_id 9?|4 start_date 9?|5 end_date 9?|6 min_bugs_found 5?|7 limit 5?|8 team_id 5?"];
      }
    };
    GetBugBotPRAnalyticsResponse = class _GetBugBotPRAnalyticsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.prs = [];
        this.userOptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugBotPRAnalyticsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugBotPRAnalyticsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugBotPRAnalyticsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotPRAnalyticsResponse, a, b2);
      }
      static $() {
        return ["GetBugBotPRAnalyticsResponse|2 prs #0*|3 user_options #1*", BugBotPRAnalytics, PRUserOption];
      }
    };
    PRUserOption = class _PRUserOption extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubUserNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PRUserOption().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PRUserOption().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PRUserOption().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRUserOption, a, b2);
      }
      static $() {
        return ["PRUserOption|1 github_user_node_id 9|2 github_username 9?"];
      }
    };
    BugBotPRAnalytics = class _BugBotPRAnalytics extends __protoMessage3116 {
      constructor(data) {
        super();
        this.githubRepoNodeId = "";
        this.prNumber = 0;
        this.requestTime = protoInt64.zero;
        this.totalRuns = 0;
        this.totalBugs = 0;
        this.resolvedBugs = 0;
        this.unresolvedBugs = 0;
        this.isMerged = false;
        this.highSevResolvedBugs = 0;
        this.mediumSevResolvedBugs = 0;
        this.lowSevResolvedBugs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugBotPRAnalytics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugBotPRAnalytics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugBotPRAnalytics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotPRAnalytics, a, b2);
      }
      static $() {
        return ["BugBotPRAnalytics|1 github_repo_node_id 9|2 pr_number 5|3 request_time 3|4 total_runs 5|5 total_bugs 5|6 resolved_bugs 5|7 unresolved_bugs 5|8 is_merged 8|9 github_username 9?|10 high_sev_resolved_bugs 5|11 medium_sev_resolved_bugs 5|12 low_sev_resolved_bugs 5"];
      }
    };
    GetGithubInstallationsRequest = class _GetGithubInstallationsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationsRequest, a, b2);
      }
      static $() {
        return ["GetGithubInstallationsRequest|2 include_team_owned_repos 8?|3 ghe_application 9?|4 search 9?|5 team_id 5?"];
      }
    };
    GetScmConnectionStatusRequest = class _GetScmConnectionStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScmConnectionStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScmConnectionStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScmConnectionStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScmConnectionStatusRequest, a, b2);
      }
      static $() {
        return ["GetScmConnectionStatusRequest|1 ghe_application 9?|2 team_id 5?|3 user_scoped 8?"];
      }
    };
    GetScmConnectionStatusResponse = class _GetScmConnectionStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.connected = false;
        this.grantedInstallationOwners = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScmConnectionStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScmConnectionStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScmConnectionStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScmConnectionStatusResponse, a, b2);
      }
      static $() {
        return ["GetScmConnectionStatusResponse|1 connected 8|2 granted_installation_owners #0*|3 connected_at_ms 3?", GetScmConnectionStatusResponse_GrantedInstallationOwner];
      }
    };
    GetScmConnectionStatusResponse_GrantedInstallationOwner = class _GetScmConnectionStatusResponse_GrantedInstallationOwner extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ownerTeamId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScmConnectionStatusResponse_GrantedInstallationOwner().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScmConnectionStatusResponse_GrantedInstallationOwner().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScmConnectionStatusResponse_GrantedInstallationOwner().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScmConnectionStatusResponse_GrantedInstallationOwner, a, b2);
      }
      static $() {
        return ["GetScmConnectionStatusResponse.GrantedInstallationOwner|1 owner_team_id 3|2 owner_team_name 9?"];
      }
    };
    GetScmConnectionStatusesRequest = class _GetScmConnectionStatusesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gheApplications = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScmConnectionStatusesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScmConnectionStatusesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScmConnectionStatusesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScmConnectionStatusesRequest, a, b2);
      }
      static $() {
        return ["GetScmConnectionStatusesRequest|1 ghe_applications 9*"];
      }
    };
    GetScmConnectionStatusesResponse = class _GetScmConnectionStatusesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.statuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScmConnectionStatusesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScmConnectionStatusesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScmConnectionStatusesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScmConnectionStatusesResponse, a, b2);
      }
      static $() {
        return ["GetScmConnectionStatusesResponse|1 statuses #0*", GetScmConnectionStatusesResponse_Status];
      }
    };
    GetScmConnectionStatusesResponse_Status = class _GetScmConnectionStatusesResponse_Status extends __protoMessage3116 {
      constructor(data) {
        super();
        this.gheApplication = "";
        this.connected = false;
        this.failed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetScmConnectionStatusesResponse_Status().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetScmConnectionStatusesResponse_Status().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetScmConnectionStatusesResponse_Status().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetScmConnectionStatusesResponse_Status, a, b2);
      }
      static $() {
        return ["GetScmConnectionStatusesResponse.Status|1 ghe_application 9|2 connected 8|3 connected_at_ms 3?|4 failed 8"];
      }
    };
    GetGithubRepoAccessStatusRequest = class _GetGithubRepoAccessStatusRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.repoSlug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubRepoAccessStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubRepoAccessStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubRepoAccessStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubRepoAccessStatusRequest, a, b2);
      }
      static $() {
        return ["GetGithubRepoAccessStatusRequest|1 repo_slug 9"];
      }
    };
    GetGithubRepoAccessStatusResponse = class _GetGithubRepoAccessStatusResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.granted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubRepoAccessStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubRepoAccessStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubRepoAccessStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubRepoAccessStatusResponse, a, b2);
      }
      static $() {
        return ["GetGithubRepoAccessStatusResponse|1 granted 8"];
      }
    };
    BugbotAutofixCapabilities = class _BugbotAutofixCapabilities extends __protoMessage3116 {
      constructor(data) {
        super();
        this.directPush = false;
        this.sideBranchDelivery = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotAutofixCapabilities().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotAutofixCapabilities().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotAutofixCapabilities().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotAutofixCapabilities, a, b2);
      }
      static $() {
        return ["BugbotAutofixCapabilities|1 direct_push 8|2 side_branch_delivery 8"];
      }
    };
    BugbotSettingsCapabilities = class _BugbotSettingsCapabilities extends __protoMessage3116 {
      constructor(data) {
        super();
        this.autoEnableNewRepos = false;
        this.learnedRules = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotSettingsCapabilities().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotSettingsCapabilities().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotSettingsCapabilities().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotSettingsCapabilities, a, b2);
      }
      static $() {
        return ["BugbotSettingsCapabilities|1 auto_enable_new_repos 8|2 learned_rules 8"];
      }
    };
    BugbotSetupAction = class _BugbotSetupAction extends __protoMessage3116 {
      constructor(data) {
        super();
        this.label = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotSetupAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotSetupAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotSetupAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotSetupAction, a, b2);
      }
      static $() {
        return ["BugbotSetupAction|1 label 9|2 url 9"];
      }
    };
    BugbotSetupActionRequired = class _BugbotSetupActionRequired extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        this.description = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotSetupActionRequired().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotSetupActionRequired().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotSetupActionRequired().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotSetupActionRequired, a, b2);
      }
      static $() {
        return ["BugbotSetupActionRequired|1 title 9|2 description 9|3 action #0?|4 reason 9", BugbotSetupAction];
      }
    };
    GetGithubInstallationsResponse = class _GetGithubInstallationsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.installations = [];
        this.githubConnected = false;
        this.teamHasBugbotRepos = false;
        this.githubUsernames = [];
        this.ssoRequiredOrgs = [];
        this.ssoRequiredOrgDisplayNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGithubInstallationsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGithubInstallationsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGithubInstallationsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubInstallationsResponse, a, b2);
      }
      static $() {
        return ["GetGithubInstallationsResponse|1 installations #0*|2 github_connected 8|3 team_has_bugbot_repos 8|4 github_usernames 9*|5 ghe_hostname 9?|6 ghe_app_slug 9?|7 sso_required_orgs 3*|8 sso_required_org_display_names 9*|9 github_app_slug 9?|10 repo_picker_search_debounce_ms 5?|11 reconnect_reason 9?|12 ghe_app_html_url 9?", GetGithubInstallationsResponse_Installation];
      }
    };