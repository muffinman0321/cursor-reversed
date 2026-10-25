class Uwt extends $2 {
      constructor(t) {
        super(), this.purchasedSeats = 0, this.inUseSeats = 0, this.availableSeats = 0, this.pendingReleaseSeats = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uwt, t, r);
      }
      static $() {
        return ["GetTeamSeatCapacityResponse|1 purchased_seats 5|2 in_use_seats 5|3 available_seats 5|4 pending_release_seats 5"];
      }
    }
    class Awt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, this.targetTier = M5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Awt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Awt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Awt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Awt, t, r);
      }
      static $() {
        return ["StartMergedTeamSeatChangeRequest|1 team_id 5|2 user_id 5|3 target_tier #0", M5];
      }
    }
    class Owt extends $2 {
      constructor(t) {
        super(), this.reason = M4.UNSPECIFIED, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Owt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Owt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Owt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Owt, t, r);
      }
      static $() {
        return ["MergedTeamSeatChangeRefusal|1 reason #0|2 message 9", M4];
      }
    }
    class Nwt extends $2 {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nwt, t, r);
      }
      static $() {
        return ["StartMergedTeamSeatChangeResponse|1 checkout_url 9 result|2 refusal #0 result", Owt];
      }
    }
    class Mwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, this.targetTier = M5.UNSPECIFIED, this.idempotencyKey = "", this.direct = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mwt, t, r);
      }
      static $() {
        return ["ChangeMergedTeamSeatRequest|1 team_id 5|2 user_id 5|3 target_tier #0|4 idempotency_key 9|5 direct 8", M5];
      }
    }
    class $wt extends $2 {
      constructor(t) {
        super(), this.outcome = $4.UNSPECIFIED, this.message = "", this.effectiveAt = "", this.manageOnGrokUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $wt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $wt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $wt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($wt, t, r);
      }
      static $() {
        return ["MergedTeamSeatChangeAnswer|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", $4, VNt];
      }
    }
    class Dwt extends $2 {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dwt, t, r);
      }
      static $() {
        return ["ChangeMergedTeamSeatResponse|1 checkout_url 9 result|2 refusal #0 result|3 answer #1 result", Owt, $wt];
      }
    }
    class Fwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fwt, t, r);
      }
      static $() {
        return ["GetMergedTeamSeatChangesRequest|1 team_id 5"];
      }
    }
    class Lwt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.pendingTier = M5.UNSPECIFIED, this.effectiveAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lwt, t, r);
      }
      static $() {
        return ["MergedTeamPendingSeatChange|1 user_id 5|2 pending_tier #0|3 effective_at 9", M5];
      }
    }
    class Gwt extends $2 {
      constructor(t) {
        super(), this.directChangeEnabled = !1, this.pendingChangesAvailable = !1, this.pendingChanges = [], this.seatAvailabilityAvailable = !1, this.availablePaidSeatTiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gwt, t, r);
      }
      static $() {
        return ["GetMergedTeamSeatChangesResponse|1 direct_change_enabled 8|2 pending_changes_available 8|3 pending_changes #0*|4 seat_availability_available 8|5 available_paid_seat_tiers #1*", Lwt, M5];
      }
    }
    class zwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zwt, t, r);
      }
      static $() {
        return ["GetXaiTeamPlanManagementRequest|1 team_id 5"];
      }
    }
    class Kwt extends $2 {
      constructor(t) {
        super(), this.skuId = "", this.quantity = 0, this.scheduledQuantity = 0, this.reducibleQuantity = 0, this.tier = M5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kwt, t, r);
      }
      static $() {
        return ["XaiTeamPlanSeatLine|1 sku_id 9|2 quantity 5|3 scheduled_quantity 5|4 reducible_quantity 5|5 tier #0", M5];
      }
    }
    class jwt extends $2 {
      constructor(t) {
        super(), this.skuId = "", this.tier = M5.UNSPECIFIED, this.currencyCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jwt, t, r);
      }
      static $() {
        return ["XaiTeamPlanSeatOffer|1 sku_id 9|2 tier #0|3 unit_price_micros 3?|4 currency_code 9", M5];
      }
    }
    class Vwt extends $2 {
      constructor(t) {
        super(), this.available = !1, this.cancelling = !1, this.seatLines = [], this.unassignedSeats = 0, this.manageOnGrokUrl = "", this.manageOnGrokOnly = !1, this.reducibleSeats = 0, this.pendingChangeAt = "", this.addSeatOffered = !1, this.seatOffers = [], this.maxSeatsPerPurchase = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vwt, t, r);
      }
      static $() {
        return ["GetXaiTeamPlanManagementResponse|1 available 8|2 cancelling 8|3 seat_lines #0*|4 unassigned_seats 5|5 manage_on_grok_url 9|6 manage_on_grok_only 8|7 reducible_seats 5|8 seats_after_pending_change 5?|9 pending_change_at 9|10 add_seat_offered 8|11 pending_payment_check #1|12 seat_offers #2*|13 max_seats_per_purchase 5", Kwt, HNt, jwt];
      }
    }
    class Hwt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.idempotencyKey = "", this.change = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hwt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest|1 team_id 5|2 idempotency_key 9|3 cancel #0 change|4 reinstate #1 change|5 reduce_seats #2 change|6 add_seat #3 change|7 finish_seat_payment_check #4 change", Wwt, Qwt, Ywt, Xwt, Zwt];
      }
    }
    class Wwt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wwt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.Cancel"];
      }
    }
    class Qwt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qwt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.Reinstate"];
      }
    }
    class Ywt extends $2 {
      constructor(t) {
        super(), this.quantity = 0, this.skuId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ywt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ywt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ywt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ywt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.ReduceSeats|1 quantity 5|2 sku_id 9"];
      }
    }
    class Xwt extends $2 {
      constructor(t) {
        super(), this.quantity = 0, this.skuId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xwt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.AddSeat|1 quantity 5|2 sku_id 9"];
      }
    }
    class Zwt extends $2 {
      constructor(t) {
        super(), this.checkId = "", this.confirmed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zwt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zwt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zwt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zwt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanRequest.FinishSeatPaymentCheck|1 check_id 9|2 confirmed 8"];
      }
    }
    class tJt extends $2 {
      constructor(t) {
        super(), this.outcome = D4.UNSPECIFIED, this.message = "", this.effectiveAt = "", this.manageOnGrokUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tJt, t, r);
      }
      static $() {
        return ["ChangeXaiTeamPlanResponse|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", D4, VNt];
      }
    }
    class rJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rJt, t, r);
      }
      static $() {
        return ["GetCurrentBillingCycleRequest|1 team_id 5?"];
      }
    }
    class eJt extends $2 {
      constructor(t) {
        super(), this.startDateEpochMillis = a.protoInt64.zero, this.endDateEpochMillis = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eJt, t, r);
      }
      static $() {
        return ["GetCurrentBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
      }
    }
    class nJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nJt, t, r);
      }
      static $() {
        return ["GetMonthlyBillingCycleRequest|1 team_id 5?"];
      }
    }
    class sJt extends $2 {
      constructor(t) {
        super(), this.startDateEpochMillis = a.protoInt64.zero, this.endDateEpochMillis = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sJt, t, r);
      }
      static $() {
        return ["GetMonthlyBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
      }
    }
    class iJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iJt, t, r);
      }
      static $() {
        return ["GetBugbotSettingsRequest"];
      }
    }
    class oJt extends $2 {
      constructor(t) {
        super(), this.available = !1, this.enabled = !1, this.prUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oJt, t, r);
      }
      static $() {
        return ["GetBugbotSettingsResponse|1 available 8|2 enabled 8|3 pr_urls 9*"];
      }
    }
    class aJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aJt, t, r);
      }
      static $() {
        return ["GetBugbotAnalyticsV2Request|1 start_date 9?|2 end_date 9?|3 grouping 9?|4 team_id 5?"];
      }
    }
    class uJt extends $2 {
      constructor(t) {
        super(), this.shouldSeeAnalytics = !1, this.prsReviewedSeries = [], this.bugsFoundSeries = [], this.numRunsSeries = [], this.bugsResolvedSeries = [], this.pctResolutionRate = 0, this.uniqueUsersSeries = [], this.uniqueUsersTotal = 0, this.highSevResolvedSeries = [], this.mediumSevResolvedSeries = [], this.lowSevResolvedSeries = [], this.autofixPrsMergedSeries = [], this.totalAutofixRuns = 0, this.costCentsSeries = [], this.numBilledRunsSeries = [], this.totalBugsFound = 0, this.totalBugsEvaluated = 0, this.bugsEvaluatedSeries = [], this.prsReviewedTotal = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uJt, t, r);
      }
      static $() {
        return ["GetBugbotAnalyticsV2Response|1 should_see_analytics 8|2 prs_reviewed_series #0*|3 bugs_found_series #0*|4 num_runs_series #0*|5 bugs_resolved_series #0*|6 pct_resolution_rate 1|7 unique_users_series #0*|8 unique_users_total 5|9 high_sev_resolved_series #0*|10 medium_sev_resolved_series #0*|11 low_sev_resolved_series #0*|12 autofix_prs_merged_series #0*|13 total_autofix_runs 5|14 cost_cents_series #0*|15 num_billed_runs_series #0*|16 total_bugs_found 5|17 total_bugs_evaluated 5|18 bugs_evaluated_series #0*|19 prs_reviewed_total 5", cJt];
      }
    }
    class cJt extends $2 {
      constructor(t) {
        super(), this.date = a.protoInt64.zero, this.value = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cJt, t, r);
      }
      static $() {
        return ["BugbotAnalyticsDataPoint|1 date 3|2 value 5"];
      }
    }
    class lJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lJt, t, r);
      }
      static $() {
        return ["GetBugBotPRAnalyticsRequest|1 github_repo_node_id 9?|2 status 9?|3 github_user_node_id 9?|4 start_date 9?|5 end_date 9?|6 min_bugs_found 5?|7 limit 5?|8 team_id 5?"];
      }
    }
    class mJt extends $2 {
      constructor(t) {
        super(), this.prs = [], this.userOptions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mJt, t, r);
      }
      static $() {
        return ["GetBugBotPRAnalyticsResponse|2 prs #0*|3 user_options #1*", fJt, dJt];
      }
    }
    class dJt extends $2 {
      constructor(t) {
        super(), this.githubUserNodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dJt, t, r);
      }
      static $() {
        return ["PRUserOption|1 github_user_node_id 9|2 github_username 9?"];
      }
    }
    class fJt extends $2 {
      constructor(t) {
        super(), this.githubRepoNodeId = "", this.prNumber = 0, this.requestTime = a.protoInt64.zero, this.totalRuns = 0, this.totalBugs = 0, this.resolvedBugs = 0, this.unresolvedBugs = 0, this.isMerged = !1, this.highSevResolvedBugs = 0, this.mediumSevResolvedBugs = 0, this.lowSevResolvedBugs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fJt, t, r);
      }
      static $() {
        return ["BugBotPRAnalytics|1 github_repo_node_id 9|2 pr_number 5|3 request_time 3|4 total_runs 5|5 total_bugs 5|6 resolved_bugs 5|7 unresolved_bugs 5|8 is_merged 8|9 github_username 9?|10 high_sev_resolved_bugs 5|11 medium_sev_resolved_bugs 5|12 low_sev_resolved_bugs 5"];
      }
    }
    class pJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationsRequest|2 include_team_owned_repos 8?|3 ghe_application 9?|4 search 9?|5 team_id 5?"];
      }
    }
    class hJt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hJt, t, r);
      }
      static $() {
        return ["GetScmConnectionStatusRequest|1 ghe_application 9?|2 team_id 5?|3 user_scoped 8?"];
      }
    }
    class gJt extends $2 {
      constructor(t) {
        super(), this.connected = !1, this.grantedInstallationOwners = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gJt, t, r);
      }
      static $() {
        return ["GetScmConnectionStatusResponse|1 connected 8|2 granted_installation_owners #0*|3 connected_at_ms 3?", _Jt];
      }
    }
    class _Jt extends $2 {
      constructor(t) {
        super(), this.ownerTeamId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Jt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Jt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Jt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Jt, t, r);
      }
      static $() {
        return ["GetScmConnectionStatusResponse.GrantedInstallationOwner|1 owner_team_id 3|2 owner_team_name 9?"];
      }
    }
    class yJt extends $2 {
      constructor(t) {
        super(), this.gheApplications = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yJt, t, r);
      }
      static $() {
        return ["GetScmConnectionStatusesRequest|1 ghe_applications 9*"];
      }
    }
    class wJt extends $2 {
      constructor(t) {
        super(), this.statuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wJt, t, r);
      }
      static $() {
        return ["GetScmConnectionStatusesResponse|1 statuses #0*", JJt];
      }
    }
    class JJt extends $2 {
      constructor(t) {
        super(), this.gheApplication = "", this.connected = !1, this.failed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JJt, t, r);
      }
      static $() {
        return ["GetScmConnectionStatusesResponse.Status|1 ghe_application 9|2 connected 8|3 connected_at_ms 3?|4 failed 8"];
      }
    }
    class SJt extends $2 {
      constructor(t) {
        super(), this.repoSlug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SJt, t, r);
      }
      static $() {
        return ["GetGithubRepoAccessStatusRequest|1 repo_slug 9"];
      }
    }
    class BJt extends $2 {
      constructor(t) {
        super(), this.granted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BJt, t, r);
      }
      static $() {
        return ["GetGithubRepoAccessStatusResponse|1 granted 8"];
      }
    }
    class qJt extends $2 {
      constructor(t) {
        super(), this.directPush = !1, this.sideBranchDelivery = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qJt, t, r);
      }
      static $() {
        return ["BugbotAutofixCapabilities|1 direct_push 8|2 side_branch_delivery 8"];
      }
    }
    class bJt extends $2 {
      constructor(t) {
        super(), this.autoEnableNewRepos = !1, this.learnedRules = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bJt, t, r);
      }
      static $() {
        return ["BugbotSettingsCapabilities|1 auto_enable_new_repos 8|2 learned_rules 8"];
      }
    }
    class vJt extends $2 {
      constructor(t) {
        super(), this.label = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vJt, t, r);
      }
      static $() {
        return ["BugbotSetupAction|1 label 9|2 url 9"];
      }
    }
    class kJt extends $2 {
      constructor(t) {
        super(), this.title = "", this.description = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kJt, t, r);
      }
      static $() {
        return ["BugbotSetupActionRequired|1 title 9|2 description 9|3 action #0?|4 reason 9", vJt];
      }
    }
    class PJt extends $2 {
      constructor(t) {
        super(), this.installations = [], this.githubConnected = !1, this.teamHasBugbotRepos = !1, this.githubUsernames = [], this.ssoRequiredOrgs = [], this.ssoRequiredOrgDisplayNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationsResponse|1 installations #0*|2 github_connected 8|3 team_has_bugbot_repos 8|4 github_usernames 9*|5 ghe_hostname 9?|6 ghe_app_slug 9?|7 sso_required_orgs 3*|8 sso_required_org_display_names 9*|9 github_app_slug 9?|10 repo_picker_search_debounce_ms 5?|11 reconnect_reason 9?|12 ghe_app_html_url 9?", TJt];
      }
    }
    class IJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repoNodeId = "", this.owner = "", this.name = "", this.htmlUrl = "", this.archived = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationsResponse.Repository|1 installation_id 3|2 repo_node_id 9|3 owner 9|4 name 9|5 html_url 9|6 settings #0|7 archived 8|8 bugbot_enabled_by_team_name 9?", FJt];
      }
    }
    class TJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.repos = [], this.canModify = !1, this.hasMoreRepos = !1, this.canModifyInstallationSettings = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationsResponse.Installation|1 installation_id 3|2 repos #0*|3 settings #1|4 can_modify 8|5 has_more_repos 8|6 total_pages 5?|7 access_error 9?|9 needs_team_scope 8?|10 can_modify_installation_settings 8|11 account_login 9?|12 autofix_capabilities #2?|13 team_owned 8?|14 settings_capabilities #3?|15 azure_devops_managed 8?|16 setup_action_required #4?|17 can_share_with_other_teams 8?|18 owner_team_id 3?|19 owner_team_name 9?", IJt, DJt, qJt, bJt, kJt];
      }
    }
    class xJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationTenantGrantsRequest|1 installation_id 3|2 ghe_application 9?"];
      }
    }
    class EJt extends $2 {
      constructor(t) {
        super(), this.teams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationTenantGrantsResponse|1 teams #0*", RJt];
      }
    }
    class RJt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.granted = !1, this.stale = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RJt, t, r);
      }
      static $() {
        return ["GetGithubInstallationTenantGrantsResponse.Team|1 team_id 5|2 team_name 9|3 granted 8|4 stale 8"];
      }
    }
    class CJt extends $2 {
      constructor(t) {
        super(), this.installationId = a.protoInt64.zero, this.targetTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CJt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CJt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CJt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CJt, t, r);
      }
      static $() {
        return ["GrantGithubInstallationTenantRequest|1 installation_id 3|2 ghe_application 9?|3 target_team_id 5"];
      }
    }