class hI extends T {
        constructor(e) {
          super(), this.role = xe.UNSPECIFIED, this.count = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hI, e, t);
        }
        static $() {
          return ["TeamRoleCount|1 role #0|2 count 5", xe];
        }
      }
      class fI extends T {
        constructor(e) {
          super(), this.teamMemberSpend = [], this.subscriptionCycleStart = n.protoInt64.zero, this.totalMembers = 0, this.totalPages = 0, this.totalByRole = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fI, e, t);
        }
        static $() {
          return ["GetTeamSpendResponse|1 team_member_spend #0*|2 subscription_cycle_start 3|3 total_members 5|4 total_pages 5|5 total_by_role #1*|6 next_cycle_start 3?|7 pooled_limit_dollars 5?|8 limited_user_count 5?|9 max_user_spend_cents 5?|10 subscription_limited_users 5?|11 has_any_spend_limit_overrides 8?|12 has_any_free_usage 8?|13 self_serve_tiered_pricing_enabled 8?|14 merged_seat_rail 8?|15 unified_included_usage 8?|16 included_usage_resets_at 3?|17 on_demand_usage_unavailable 8?", gI, hI];
        }
      }
      class gI extends T {
        constructor(e) {
          super(), this.userId = 0, this.spendCents = 0, this.fastPremiumRequests = 0, this.name = "", this.email = "", this.role = xe.UNSPECIFIED, this.hardLimitOverrideDollars = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gI, e, t);
        }
        static $() {
          return ["GetTeamSpendResponse.TeamMemberSpend|1 user_id 5|2 spend_cents 5|3 fast_premium_requests 5|4 name 9|5 email 9|6 role #0|7 hard_limit_override_dollars 5|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 monthly_limit_dollars 5?|11 removed_at 3?|12 effective_per_user_limit_dollars 5?|13 profile_picture_url 9?|14 billing_tier #1?|15 auto_percent_used 1?|16 api_percent_used 1?|17 total_percent_used 1?|18 usage_promo_expires_at 3?|19 first_party_models_additional_budget_dollars 5?|20 first_party_models_additional_budget_unlimited 8?|21 merged_seat_tier #2?|22 included_percent_used 1?", xe, Ee, Ce];
        }
      }
      class yI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yI, e, t);
        }
        static $() {
          return ["GetTeamSeatUpgradeRecommendationsRequest|1 team_id 5"];
        }
      }
      class wI extends T {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", this.role = xe.UNSPECIFIED, this.billingTier = Ee.UNSPECIFIED, this.previousCycleSavings = !1, this.currentCyclePacing = !1, this.poolDriver = Et.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wI, e, t);
        }
        static $() {
          return ["SeatUpgradeRecommendation|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 previous_cycle_savings 8|8 current_cycle_pacing 8|9 pool_driver #2|10 previous_cycle_savings_cents 5?|11 projected_current_cycle_savings_cents 5?", xe, Ee, Et];
        }
      }
      class vI extends T {
        constructor(e) {
          super(), this.recommendations = [], this.enabled = !1, this.totalMonthlySavingsCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vI, e, t);
        }
        static $() {
          return ["GetTeamSeatUpgradeRecommendationsResponse|1 recommendations #0*|2 enabled 8|3 total_monthly_savings_cents 5", wI];
        }
      }
      class _I extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_I, e, t);
        }
        static $() {
          return ["GetPendingSeatTierUpgradeRequestsRequest|1 team_id 5"];
        }
      }
      class bI extends T {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", this.role = xe.UNSPECIFIED, this.billingTier = Ee.UNSPECIFIED, this.requestedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bI, e, t);
        }
        static $() {
          return ["PendingSeatTierUpgradeRequest|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 requested_at 9", xe, Ee];
        }
      }
      class SI extends T {
        constructor(e) {
          super(), this.requests = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SI, e, t);
        }
        static $() {
          return ["GetPendingSeatTierUpgradeRequestsResponse|1 requests #0*", bI];
        }
      }
      class kI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kI, e, t);
        }
        static $() {
          return ["GetTeamSeatCapacityRequest|1 team_id 5"];
        }
      }
      class II extends T {
        constructor(e) {
          super(), this.purchasedSeats = 0, this.inUseSeats = 0, this.availableSeats = 0, this.pendingReleaseSeats = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new II().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new II().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new II().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(II, e, t);
        }
        static $() {
          return ["GetTeamSeatCapacityResponse|1 purchased_seats 5|2 in_use_seats 5|3 available_seats 5|4 pending_release_seats 5"];
        }
      }
      class xI extends T {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.targetTier = Ce.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xI, e, t);
        }
        static $() {
          return ["StartMergedTeamSeatChangeRequest|1 team_id 5|2 user_id 5|3 target_tier #0", Ce];
        }
      }
      class EI extends T {
        constructor(e) {
          super(), this.reason = Ct.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EI, e, t);
        }
        static $() {
          return ["MergedTeamSeatChangeRefusal|1 reason #0|2 message 9", Ct];
        }
      }
      class CI extends T {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CI, e, t);
        }
        static $() {
          return ["StartMergedTeamSeatChangeResponse|1 checkout_url 9 result|2 refusal #0 result", EI];
        }
      }
      class TI extends T {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.targetTier = Ce.UNSPECIFIED, this.idempotencyKey = "", this.direct = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TI, e, t);
        }
        static $() {
          return ["ChangeMergedTeamSeatRequest|1 team_id 5|2 user_id 5|3 target_tier #0|4 idempotency_key 9|5 direct 8", Ce];
        }
      }
      class PI extends T {
        constructor(e) {
          super(), this.outcome = Tt.UNSPECIFIED, this.message = "", this.effectiveAt = "", this.manageOnGrokUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PI, e, t);
        }
        static $() {
          return ["MergedTeamSeatChangeAnswer|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", Tt, DL];
        }
      }
      class AI extends T {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AI, e, t);
        }
        static $() {
          return ["ChangeMergedTeamSeatResponse|1 checkout_url 9 result|2 refusal #0 result|3 answer #1 result", EI, PI];
        }
      }
      class JI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JI, e, t);
        }
        static $() {
          return ["GetMergedTeamSeatChangesRequest|1 team_id 5"];
        }
      }
      class RI extends T {
        constructor(e) {
          super(), this.userId = 0, this.pendingTier = Ce.UNSPECIFIED, this.effectiveAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RI, e, t);
        }
        static $() {
          return ["MergedTeamPendingSeatChange|1 user_id 5|2 pending_tier #0|3 effective_at 9", Ce];
        }
      }
      class BI extends T {
        constructor(e) {
          super(), this.directChangeEnabled = !1, this.pendingChangesAvailable = !1, this.pendingChanges = [], this.seatAvailabilityAvailable = !1, this.availablePaidSeatTiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BI, e, t);
        }
        static $() {
          return ["GetMergedTeamSeatChangesResponse|1 direct_change_enabled 8|2 pending_changes_available 8|3 pending_changes #0*|4 seat_availability_available 8|5 available_paid_seat_tiers #1*", RI, Ce];
        }
      }
      class MI extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MI, e, t);
        }
        static $() {
          return ["GetXaiTeamPlanManagementRequest|1 team_id 5"];
        }
      }
      class qI extends T {
        constructor(e) {
          super(), this.skuId = "", this.quantity = 0, this.scheduledQuantity = 0, this.reducibleQuantity = 0, this.tier = Ce.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qI, e, t);
        }
        static $() {
          return ["XaiTeamPlanSeatLine|1 sku_id 9|2 quantity 5|3 scheduled_quantity 5|4 reducible_quantity 5|5 tier #0", Ce];
        }
      }
      class OI extends T {
        constructor(e) {
          super(), this.skuId = "", this.tier = Ce.UNSPECIFIED, this.currencyCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OI, e, t);
        }
        static $() {
          return ["XaiTeamPlanSeatOffer|1 sku_id 9|2 tier #0|3 unit_price_micros 3?|4 currency_code 9", Ce];
        }
      }
      class DI extends T {
        constructor(e) {
          super(), this.available = !1, this.cancelling = !1, this.seatLines = [], this.unassignedSeats = 0, this.manageOnGrokUrl = "", this.manageOnGrokOnly = !1, this.reducibleSeats = 0, this.pendingChangeAt = "", this.addSeatOffered = !1, this.seatOffers = [], this.maxSeatsPerPurchase = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DI, e, t);
        }
        static $() {
          return ["GetXaiTeamPlanManagementResponse|1 available 8|2 cancelling 8|3 seat_lines #0*|4 unassigned_seats 5|5 manage_on_grok_url 9|6 manage_on_grok_only 8|7 reducible_seats 5|8 seats_after_pending_change 5?|9 pending_change_at 9|10 add_seat_offered 8|11 pending_payment_check #1|12 seat_offers #2*|13 max_seats_per_purchase 5", qI, NL, OI];
        }
      }
      class NI extends T {
        constructor(e) {
          super(), this.teamId = 0, this.idempotencyKey = "", this.change = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NI, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest|1 team_id 5|2 idempotency_key 9|3 cancel #0 change|4 reinstate #1 change|5 reduce_seats #2 change|6 add_seat #3 change|7 finish_seat_payment_check #4 change", UI, FI, $I, LI, jI];
        }
      }
      class UI extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UI, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.Cancel"];
        }
      }
      class FI extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FI, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.Reinstate"];
        }
      }
      class $I extends T {
        constructor(e) {
          super(), this.quantity = 0, this.skuId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($I, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.ReduceSeats|1 quantity 5|2 sku_id 9"];
        }
      }
      class LI extends T {
        constructor(e) {
          super(), this.quantity = 0, this.skuId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LI, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.AddSeat|1 quantity 5|2 sku_id 9"];
        }
      }
      class jI extends T {
        constructor(e) {
          super(), this.checkId = "", this.confirmed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jI, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.FinishSeatPaymentCheck|1 check_id 9|2 confirmed 8"];
        }
      }
      class GI extends T {
        constructor(e) {
          super(), this.outcome = Pt.UNSPECIFIED, this.message = "", this.effectiveAt = "", this.manageOnGrokUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GI, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanResponse|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", Pt, DL];
        }
      }
      class zI extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zI, e, t);
        }
        static $() {
          return ["GetCurrentBillingCycleRequest|1 team_id 5?"];
        }
      }
      class HI extends T {
        constructor(e) {
          super(), this.startDateEpochMillis = n.protoInt64.zero, this.endDateEpochMillis = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HI, e, t);
        }
        static $() {
          return ["GetCurrentBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
        }
      }
      class WI extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WI, e, t);
        }
        static $() {
          return ["GetMonthlyBillingCycleRequest|1 team_id 5?"];
        }
      }
      class KI extends T {
        constructor(e) {
          super(), this.startDateEpochMillis = n.protoInt64.zero, this.endDateEpochMillis = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KI, e, t);
        }
        static $() {
          return ["GetMonthlyBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
        }
      }
      class VI extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VI, e, t);
        }
        static $() {
          return ["GetBugbotSettingsRequest"];
        }
      }
      class YI extends T {
        constructor(e) {
          super(), this.available = !1, this.enabled = !1, this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YI, e, t);
        }
        static $() {
          return ["GetBugbotSettingsResponse|1 available 8|2 enabled 8|3 pr_urls 9*"];
        }
      }
      class ZI extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZI, e, t);
        }
        static $() {
          return ["GetBugbotAnalyticsV2Request|1 start_date 9?|2 end_date 9?|3 grouping 9?|4 team_id 5?"];
        }
      }
      class QI extends T {
        constructor(e) {
          super(), this.shouldSeeAnalytics = !1, this.prsReviewedSeries = [], this.bugsFoundSeries = [], this.numRunsSeries = [], this.bugsResolvedSeries = [], this.pctResolutionRate = 0, this.uniqueUsersSeries = [], this.uniqueUsersTotal = 0, this.highSevResolvedSeries = [], this.mediumSevResolvedSeries = [], this.lowSevResolvedSeries = [], this.autofixPrsMergedSeries = [], this.totalAutofixRuns = 0, this.costCentsSeries = [], this.numBilledRunsSeries = [], this.totalBugsFound = 0, this.totalBugsEvaluated = 0, this.bugsEvaluatedSeries = [], this.prsReviewedTotal = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QI, e, t);
        }
        static $() {
          return ["GetBugbotAnalyticsV2Response|1 should_see_analytics 8|2 prs_reviewed_series #0*|3 bugs_found_series #0*|4 num_runs_series #0*|5 bugs_resolved_series #0*|6 pct_resolution_rate 1|7 unique_users_series #0*|8 unique_users_total 5|9 high_sev_resolved_series #0*|10 medium_sev_resolved_series #0*|11 low_sev_resolved_series #0*|12 autofix_prs_merged_series #0*|13 total_autofix_runs 5|14 cost_cents_series #0*|15 num_billed_runs_series #0*|16 total_bugs_found 5|17 total_bugs_evaluated 5|18 bugs_evaluated_series #0*|19 prs_reviewed_total 5", XI];
        }
      }
      class XI extends T {
        constructor(e) {
          super(), this.date = n.protoInt64.zero, this.value = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XI().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XI().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XI().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XI, e, t);
        }
        static $() {
          return ["BugbotAnalyticsDataPoint|1 date 3|2 value 5"];
        }
      }
      class ex extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ex().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ex().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ex().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ex, e, t);
        }
        static $() {
          return ["GetBugBotPRAnalyticsRequest|1 github_repo_node_id 9?|2 status 9?|3 github_user_node_id 9?|4 start_date 9?|5 end_date 9?|6 min_bugs_found 5?|7 limit 5?|8 team_id 5?"];
        }
      }
      class tx extends T {
        constructor(e) {
          super(), this.prs = [], this.userOptions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tx, e, t);
        }
        static $() {
          return ["GetBugBotPRAnalyticsResponse|2 prs #0*|3 user_options #1*", nx, rx];
        }
      }
      class rx extends T {
        constructor(e) {
          super(), this.githubUserNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rx, e, t);
        }
        static $() {
          return ["PRUserOption|1 github_user_node_id 9|2 github_username 9?"];
        }
      }
      class nx extends T {
        constructor(e) {
          super(), this.githubRepoNodeId = "", this.prNumber = 0, this.requestTime = n.protoInt64.zero, this.totalRuns = 0, this.totalBugs = 0, this.resolvedBugs = 0, this.unresolvedBugs = 0, this.isMerged = !1, this.highSevResolvedBugs = 0, this.mediumSevResolvedBugs = 0, this.lowSevResolvedBugs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nx, e, t);
        }
        static $() {
          return ["BugBotPRAnalytics|1 github_repo_node_id 9|2 pr_number 5|3 request_time 3|4 total_runs 5|5 total_bugs 5|6 resolved_bugs 5|7 unresolved_bugs 5|8 is_merged 8|9 github_username 9?|10 high_sev_resolved_bugs 5|11 medium_sev_resolved_bugs 5|12 low_sev_resolved_bugs 5"];
        }
      }
      class sx extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sx, e, t);
        }
        static $() {
          return ["GetGithubInstallationsRequest|2 include_team_owned_repos 8?|3 ghe_application 9?|4 search 9?|5 team_id 5?"];
        }
      }
      class ox extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ox().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ox().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ox().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ox, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusRequest|1 ghe_application 9?|2 team_id 5?|3 user_scoped 8?"];
        }
      }
      class ix extends T {
        constructor(e) {
          super(), this.connected = !1, this.grantedInstallationOwners = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ix().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ix().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ix().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ix, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusResponse|1 connected 8|2 granted_installation_owners #0*|3 connected_at_ms 3?", ax];
        }
      }
      class ax extends T {
        constructor(e) {
          super(), this.ownerTeamId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ax().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ax().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ax().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ax, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusResponse.GrantedInstallationOwner|1 owner_team_id 3|2 owner_team_name 9?"];
        }
      }
      class cx extends T {
        constructor(e) {
          super(), this.gheApplications = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cx, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusesRequest|1 ghe_applications 9*"];
        }
      }
      class lx extends T {
        constructor(e) {
          super(), this.statuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lx, e, t);
        }
        static $() {
          return ["GetScmConnectionStatusesResponse|1 statuses #0*", ux];
        }
      }