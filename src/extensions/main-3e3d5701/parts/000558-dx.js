class dx extends R {
        constructor(e) {
          super(), this.inputTokens = 0, this.outputTokens = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dx, e, t);
        }
        static $() {
          return ["GetTokenUsageResponse|1 input_tokens 5|2 output_tokens 5"];
        }
      }
      class px extends R {
        constructor(e) {
          super(), this.teamId = 0, this.bedrockIamRole = "", this.region = "", this.modelId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new px().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new px().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new px().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(px, e, t);
        }
        static $() {
          return ["ValidateBedrockIamRoleRequest|1 team_id 5|2 bedrock_iam_role 9|3 region 9|4 model_id 9"];
        }
      }
      class mx extends R {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mx, e, t);
        }
        static $() {
          return ["ValidateBedrockIamRoleResponse|1 success 8|2 error_message 9"];
        }
      }
      class hx extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hx, e, t);
        }
        static $() {
          return ["DeleteBedrockIamRoleRequest|1 team_id 5"];
        }
      }
      class fx extends R {
        constructor(e) {
          super(), this.success = !1, this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fx, e, t);
        }
        static $() {
          return ["DeleteBedrockIamRoleResponse|1 success 8|2 error_message 9"];
        }
      }
      class gx extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gx, e, t);
        }
        static $() {
          return ["GetTeamSpendRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 sort_by 9?|5 sort_direction 9?|6 search_term 9?|7 directory_group_id 5?|8 start_date 3?|9 end_date 3?|10 user_id 5?"];
        }
      }
      class yx extends R {
        constructor(e) {
          super(), this.role = Ce.UNSPECIFIED, this.count = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yx, e, t);
        }
        static $() {
          return ["TeamRoleCount|1 role #0|2 count 5", Ce];
        }
      }
      class wx extends R {
        constructor(e) {
          super(), this.teamMemberSpend = [], this.subscriptionCycleStart = n.protoInt64.zero, this.totalMembers = 0, this.totalPages = 0, this.totalByRole = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wx, e, t);
        }
        static $() {
          return ["GetTeamSpendResponse|1 team_member_spend #0*|2 subscription_cycle_start 3|3 total_members 5|4 total_pages 5|5 total_by_role #1*|6 next_cycle_start 3?|7 pooled_limit_dollars 5?|8 limited_user_count 5?|9 max_user_spend_cents 5?|10 subscription_limited_users 5?|11 has_any_spend_limit_overrides 8?|12 has_any_free_usage 8?|13 self_serve_tiered_pricing_enabled 8?|14 merged_seat_rail 8?|15 unified_included_usage 8?|16 included_usage_resets_at 3?|17 on_demand_usage_unavailable 8?", vx, yx];
        }
      }
      class vx extends R {
        constructor(e) {
          super(), this.userId = 0, this.spendCents = 0, this.fastPremiumRequests = 0, this.name = "", this.email = "", this.role = Ce.UNSPECIFIED, this.hardLimitOverrideDollars = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vx, e, t);
        }
        static $() {
          return ["GetTeamSpendResponse.TeamMemberSpend|1 user_id 5|2 spend_cents 5|3 fast_premium_requests 5|4 name 9|5 email 9|6 role #0|7 hard_limit_override_dollars 5|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 monthly_limit_dollars 5?|11 removed_at 3?|12 effective_per_user_limit_dollars 5?|13 profile_picture_url 9?|14 billing_tier #1?|15 auto_percent_used 1?|16 api_percent_used 1?|17 total_percent_used 1?|18 usage_promo_expires_at 3?|19 first_party_models_additional_budget_dollars 5?|20 first_party_models_additional_budget_unlimited 8?|21 merged_seat_tier #2?|22 included_percent_used 1?", Ce, Pe, Ae];
        }
      }
      class _x extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_x, e, t);
        }
        static $() {
          return ["GetTeamSeatUpgradeRecommendationsRequest|1 team_id 5"];
        }
      }
      class bx extends R {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", this.role = Ce.UNSPECIFIED, this.billingTier = Pe.UNSPECIFIED, this.previousCycleSavings = !1, this.currentCyclePacing = !1, this.poolDriver = Pt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bx, e, t);
        }
        static $() {
          return ["SeatUpgradeRecommendation|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 previous_cycle_savings 8|8 current_cycle_pacing 8|9 pool_driver #2|10 previous_cycle_savings_cents 5?|11 projected_current_cycle_savings_cents 5?", Ce, Pe, Pt];
        }
      }
      class Sx extends R {
        constructor(e) {
          super(), this.recommendations = [], this.enabled = !1, this.totalMonthlySavingsCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sx, e, t);
        }
        static $() {
          return ["GetTeamSeatUpgradeRecommendationsResponse|1 recommendations #0*|2 enabled 8|3 total_monthly_savings_cents 5", bx];
        }
      }
      class kx extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kx, e, t);
        }
        static $() {
          return ["GetPendingSeatTierUpgradeRequestsRequest|1 team_id 5"];
        }
      }
      class xx extends R {
        constructor(e) {
          super(), this.userId = 0, this.name = "", this.email = "", this.role = Ce.UNSPECIFIED, this.billingTier = Pe.UNSPECIFIED, this.requestedAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xx, e, t);
        }
        static $() {
          return ["PendingSeatTierUpgradeRequest|1 user_id 5|2 name 9|3 email 9|4 profile_picture_url 9?|5 role #0|6 billing_tier #1|7 requested_at 9", Ce, Pe];
        }
      }
      class Ex extends R {
        constructor(e) {
          super(), this.requests = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ex().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ex().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ex().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ex, e, t);
        }
        static $() {
          return ["GetPendingSeatTierUpgradeRequestsResponse|1 requests #0*", xx];
        }
      }
      class Ix extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ix().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ix().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ix().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ix, e, t);
        }
        static $() {
          return ["GetTeamSeatCapacityRequest|1 team_id 5"];
        }
      }
      class Tx extends R {
        constructor(e) {
          super(), this.purchasedSeats = 0, this.inUseSeats = 0, this.availableSeats = 0, this.pendingReleaseSeats = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tx, e, t);
        }
        static $() {
          return ["GetTeamSeatCapacityResponse|1 purchased_seats 5|2 in_use_seats 5|3 available_seats 5|4 pending_release_seats 5"];
        }
      }
      class Cx extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.targetTier = Ae.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cx, e, t);
        }
        static $() {
          return ["StartMergedTeamSeatChangeRequest|1 team_id 5|2 user_id 5|3 target_tier #0", Ae];
        }
      }
      class Px extends R {
        constructor(e) {
          super(), this.reason = At.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Px().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Px().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Px().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Px, e, t);
        }
        static $() {
          return ["MergedTeamSeatChangeRefusal|1 reason #0|2 message 9", At];
        }
      }
      class Ax extends R {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ax().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ax().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ax().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ax, e, t);
        }
        static $() {
          return ["StartMergedTeamSeatChangeResponse|1 checkout_url 9 result|2 refusal #0 result", Px];
        }
      }
      class Rx extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.targetTier = Ae.UNSPECIFIED, this.idempotencyKey = "", this.direct = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rx, e, t);
        }
        static $() {
          return ["ChangeMergedTeamSeatRequest|1 team_id 5|2 user_id 5|3 target_tier #0|4 idempotency_key 9|5 direct 8", Ae];
        }
      }
      class Mx extends R {
        constructor(e) {
          super(), this.outcome = Rt.UNSPECIFIED, this.message = "", this.effectiveAt = "", this.manageOnGrokUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mx, e, t);
        }
        static $() {
          return ["MergedTeamSeatChangeAnswer|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", Rt, U$];
        }
      }
      class Jx extends R {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jx, e, t);
        }
        static $() {
          return ["ChangeMergedTeamSeatResponse|1 checkout_url 9 result|2 refusal #0 result|3 answer #1 result", Px, Mx];
        }
      }
      class Ox extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ox().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ox().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ox().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ox, e, t);
        }
        static $() {
          return ["GetMergedTeamSeatChangesRequest|1 team_id 5"];
        }
      }
      class Bx extends R {
        constructor(e) {
          super(), this.userId = 0, this.pendingTier = Ae.UNSPECIFIED, this.effectiveAt = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bx, e, t);
        }
        static $() {
          return ["MergedTeamPendingSeatChange|1 user_id 5|2 pending_tier #0|3 effective_at 9", Ae];
        }
      }
      class Dx extends R {
        constructor(e) {
          super(), this.directChangeEnabled = !1, this.pendingChangesAvailable = !1, this.pendingChanges = [], this.seatAvailabilityAvailable = !1, this.availablePaidSeatTiers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dx, e, t);
        }
        static $() {
          return ["GetMergedTeamSeatChangesResponse|1 direct_change_enabled 8|2 pending_changes_available 8|3 pending_changes #0*|4 seat_availability_available 8|5 available_paid_seat_tiers #1*", Bx, Ae];
        }
      }
      class qx extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qx, e, t);
        }
        static $() {
          return ["GetXaiTeamPlanManagementRequest|1 team_id 5"];
        }
      }
      class Nx extends R {
        constructor(e) {
          super(), this.skuId = "", this.quantity = 0, this.scheduledQuantity = 0, this.reducibleQuantity = 0, this.tier = Ae.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nx, e, t);
        }
        static $() {
          return ["XaiTeamPlanSeatLine|1 sku_id 9|2 quantity 5|3 scheduled_quantity 5|4 reducible_quantity 5|5 tier #0", Ae];
        }
      }
      class Fx extends R {
        constructor(e) {
          super(), this.skuId = "", this.tier = Ae.UNSPECIFIED, this.currencyCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fx, e, t);
        }
        static $() {
          return ["XaiTeamPlanSeatOffer|1 sku_id 9|2 tier #0|3 unit_price_micros 3?|4 currency_code 9", Ae];
        }
      }
      class Ux extends R {
        constructor(e) {
          super(), this.available = !1, this.cancelling = !1, this.seatLines = [], this.unassignedSeats = 0, this.manageOnGrokUrl = "", this.manageOnGrokOnly = !1, this.reducibleSeats = 0, this.pendingChangeAt = "", this.addSeatOffered = !1, this.seatOffers = [], this.maxSeatsPerPurchase = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ux().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ux().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ux().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ux, e, t);
        }
        static $() {
          return ["GetXaiTeamPlanManagementResponse|1 available 8|2 cancelling 8|3 seat_lines #0*|4 unassigned_seats 5|5 manage_on_grok_url 9|6 manage_on_grok_only 8|7 reducible_seats 5|8 seats_after_pending_change 5?|9 pending_change_at 9|10 add_seat_offered 8|11 pending_payment_check #1|12 seat_offers #2*|13 max_seats_per_purchase 5", Nx, L$, Fx];
        }
      }
      class Lx extends R {
        constructor(e) {
          super(), this.teamId = 0, this.idempotencyKey = "", this.change = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lx, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest|1 team_id 5|2 idempotency_key 9|3 cancel #0 change|4 reinstate #1 change|5 reduce_seats #2 change|6 add_seat #3 change|7 finish_seat_payment_check #4 change", $x, jx, Gx, zx, Wx];
        }
      }
      class $x extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($x, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.Cancel"];
        }
      }
      class jx extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jx, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.Reinstate"];
        }
      }
      class Gx extends R {
        constructor(e) {
          super(), this.quantity = 0, this.skuId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gx, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.ReduceSeats|1 quantity 5|2 sku_id 9"];
        }
      }
      class zx extends R {
        constructor(e) {
          super(), this.quantity = 0, this.skuId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zx, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.AddSeat|1 quantity 5|2 sku_id 9"];
        }
      }
      class Wx extends R {
        constructor(e) {
          super(), this.checkId = "", this.confirmed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wx, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanRequest.FinishSeatPaymentCheck|1 check_id 9|2 confirmed 8"];
        }
      }
      class Hx extends R {
        constructor(e) {
          super(), this.outcome = Mt.UNSPECIFIED, this.message = "", this.effectiveAt = "", this.manageOnGrokUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hx, e, t);
        }
        static $() {
          return ["ChangeXaiTeamPlanResponse|1 outcome #0|2 message 9|3 effective_at 9|4 manage_on_grok_url 9|5 payment_challenge #1", Mt, U$];
        }
      }
      class Kx extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kx, e, t);
        }
        static $() {
          return ["GetCurrentBillingCycleRequest|1 team_id 5?"];
        }
      }
      class Vx extends R {
        constructor(e) {
          super(), this.startDateEpochMillis = n.protoInt64.zero, this.endDateEpochMillis = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vx, e, t);
        }
        static $() {
          return ["GetCurrentBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
        }
      }
      class Yx extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yx, e, t);
        }
        static $() {
          return ["GetMonthlyBillingCycleRequest|1 team_id 5?"];
        }
      }
      class Qx extends R {
        constructor(e) {
          super(), this.startDateEpochMillis = n.protoInt64.zero, this.endDateEpochMillis = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qx, e, t);
        }
        static $() {
          return ["GetMonthlyBillingCycleResponse|1 start_date_epoch_millis 3|2 end_date_epoch_millis 3"];
        }
      }
      class Xx extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xx, e, t);
        }
        static $() {
          return ["GetBugbotSettingsRequest"];
        }
      }
      class Zx extends R {
        constructor(e) {
          super(), this.available = !1, this.enabled = !1, this.prUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zx().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zx().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zx().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zx, e, t);
        }
        static $() {
          return ["GetBugbotSettingsResponse|1 available 8|2 enabled 8|3 pr_urls 9*"];
        }
      }
      class eE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eE, e, t);
        }
        static $() {
          return ["GetBugbotAnalyticsV2Request|1 start_date 9?|2 end_date 9?|3 grouping 9?|4 team_id 5?"];
        }
      }
      class tE extends R {
        constructor(e) {
          super(), this.shouldSeeAnalytics = !1, this.prsReviewedSeries = [], this.bugsFoundSeries = [], this.numRunsSeries = [], this.bugsResolvedSeries = [], this.pctResolutionRate = 0, this.uniqueUsersSeries = [], this.uniqueUsersTotal = 0, this.highSevResolvedSeries = [], this.mediumSevResolvedSeries = [], this.lowSevResolvedSeries = [], this.autofixPrsMergedSeries = [], this.totalAutofixRuns = 0, this.costCentsSeries = [], this.numBilledRunsSeries = [], this.totalBugsFound = 0, this.totalBugsEvaluated = 0, this.bugsEvaluatedSeries = [], this.prsReviewedTotal = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tE, e, t);
        }
        static $() {
          return ["GetBugbotAnalyticsV2Response|1 should_see_analytics 8|2 prs_reviewed_series #0*|3 bugs_found_series #0*|4 num_runs_series #0*|5 bugs_resolved_series #0*|6 pct_resolution_rate 1|7 unique_users_series #0*|8 unique_users_total 5|9 high_sev_resolved_series #0*|10 medium_sev_resolved_series #0*|11 low_sev_resolved_series #0*|12 autofix_prs_merged_series #0*|13 total_autofix_runs 5|14 cost_cents_series #0*|15 num_billed_runs_series #0*|16 total_bugs_found 5|17 total_bugs_evaluated 5|18 bugs_evaluated_series #0*|19 prs_reviewed_total 5", rE];
        }
      }
      class rE extends R {
        constructor(e) {
          super(), this.date = n.protoInt64.zero, this.value = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rE, e, t);
        }
        static $() {
          return ["BugbotAnalyticsDataPoint|1 date 3|2 value 5"];
        }
      }
      class nE extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nE, e, t);
        }
        static $() {
          return ["GetBugBotPRAnalyticsRequest|1 github_repo_node_id 9?|2 status 9?|3 github_user_node_id 9?|4 start_date 9?|5 end_date 9?|6 min_bugs_found 5?|7 limit 5?|8 team_id 5?"];
        }
      }
      class sE extends R {
        constructor(e) {
          super(), this.prs = [], this.userOptions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sE, e, t);
        }
        static $() {
          return ["GetBugBotPRAnalyticsResponse|2 prs #0*|3 user_options #1*", iE, oE];
        }
      }
      class oE extends R {
        constructor(e) {
          super(), this.githubUserNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oE, e, t);
        }
        static $() {
          return ["PRUserOption|1 github_user_node_id 9|2 github_username 9?"];
        }
      }
      class iE extends R {
        constructor(e) {
          super(), this.githubRepoNodeId = "", this.prNumber = 0, this.requestTime = n.protoInt64.zero, this.totalRuns = 0, this.totalBugs = 0, this.resolvedBugs = 0, this.unresolvedBugs = 0, this.isMerged = !1, this.highSevResolvedBugs = 0, this.mediumSevResolvedBugs = 0, this.lowSevResolvedBugs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iE().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iE().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iE().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iE, e, t);
        }
        static $() {
          return ["BugBotPRAnalytics|1 github_repo_node_id 9|2 pr_number 5|3 request_time 3|4 total_runs 5|5 total_bugs 5|6 resolved_bugs 5|7 unresolved_bugs 5|8 is_merged 8|9 github_username 9?|10 high_sev_resolved_bugs 5|11 medium_sev_resolved_bugs 5|12 low_sev_resolved_bugs 5"];
        }
      }