class Qn extends R {
        constructor(e) {
          super(), this.givenName = "", this.familyName = "", this.email = "", this.profileImageUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qn, e, t);
        }
        static $() {
          return ["AccountProfile|1 given_name 9|2 family_name 9|3 email 9|4 profile_image_url 9"];
        }
      }
      class Xn extends R {
        constructor(e) {
          super(), this.status = O.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xn, e, t);
        }
        static $() {
          return ["AccountXaiLink|1 status #0", O];
        }
      }
      class Zn extends R {
        constructor(e) {
          super(), this.onPaidTeam = !1, this.pricingOptedOut = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zn, e, t);
        }
        static $() {
          return ["AccountCursorControls|1 on_paid_team 8|2 pricing_opted_out 8"];
        }
      }
      class es extends R {
        constructor(e) {
          super(), this.target = B.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(es, e, t);
        }
        static $() {
          return ["CreateAccountHandoffRequest|1 target #0", B];
        }
      }
      class ts extends R {
        constructor(e) {
          super(), this.url = "", this.signedIn = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ts, e, t);
        }
        static $() {
          return ["CreateAccountHandoffResponse|1 url 9|2 signed_in 8"];
        }
      }
      class rs extends R {
        constructor(e) {
          super(), this.publicId = "", this.targetUserId = 0, this.status = "", this.sources = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rs, e, t);
        }
        static $() {
          return ["AccountCollapseRun|1 public_id 9|2 target_user_id 5|3 status 9|4 sources #0*|5 created_at #1|6 updated_at #1", ns, n.Timestamp];
        }
      }
      class ns extends R {
        constructor(e) {
          super(), this.sourceUserId = 0, this.status = "", this.steps = [], this.totalSteps = 0, this.doneSteps = 0, this.progressPercent = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ns, e, t);
        }
        static $() {
          return ["AccountCollapseRunSource|1 source_user_id 5|2 status 9|3 steps #0*|4 total_steps 5|5 done_steps 5|6 progress_percent 5", ss];
        }
      }
      class ss extends R {
        constructor(e) {
          super(), this.stepKey = "", this.status = "", this.attemptCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ss, e, t);
        }
        static $() {
          return ["AccountCollapseStep|1 step_key 9|2 status 9|3 attempt_count 5"];
        }
      }
      class os extends R {
        constructor(e) {
          super(), this.targetUserId = 0, this.sourceUserIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(os, e, t);
        }
        static $() {
          return ["StartAccountCollapseRunRequest|1 target_user_id 5|2 source_user_ids 5*"];
        }
      }
      class is extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(is, e, t);
        }
        static $() {
          return ["StartAccountCollapseRunResponse|1 run #0", rs];
        }
      }
      class as extends R {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new as().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new as().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new as().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(as, e, t);
        }
        static $() {
          return ["GetAccountCollapseRunRequest|1 public_id 9"];
        }
      }
      class cs extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cs, e, t);
        }
        static $() {
          return ["GetAccountCollapseRunResponse|1 run #0", rs];
        }
      }
      class ls extends R {
        constructor(e) {
          super(), this.targetCursorUserId = 0, this.sourceCursorUserIds = [], this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ls, e, t);
        }
        static $() {
          return ["StartCursorAccountCollapseRequest|1 target_cursor_user_id 5|2 source_cursor_user_ids 5*|3 legacy_privacy_acknowledged 8"];
        }
      }
      class us extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(us, e, t);
        }
        static $() {
          return ["StartCursorAccountCollapseResponse|1 run #0", rs];
        }
      }
      class ds extends R {
        constructor(e) {
          super(), this.targetCursorUserId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ds, e, t);
        }
        static $() {
          return ["GetCursorAccountCollapseByTargetRequest|1 target_cursor_user_id 5"];
        }
      }
      class ps extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ps, e, t);
        }
        static $() {
          return ["GetCursorAccountCollapseByTargetResponse|1 run #0?", rs];
        }
      }
      class ms extends R {
        constructor(e) {
          super(), this.sourceCursorUserIds = [], this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ms, e, t);
        }
        static $() {
          return ["StartCursorSessionAccountCollapseRequest|1 source_cursor_user_ids 5*|2 legacy_privacy_acknowledged 8"];
        }
      }
      class hs extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hs, e, t);
        }
        static $() {
          return ["GetCursorSessionAccountCollapseRequest"];
        }
      }
      class fs extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fs, e, t);
        }
        static $() {
          return ["ListCursorSessionAccountCollapseCandidatesRequest"];
        }
      }
      class gs extends R {
        constructor(e) {
          super(), this.redirectUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gs, e, t);
        }
        static $() {
          return ["StartCursorSessionAccountCollapseProofRequest|1 redirect_uri 9|2 candidate_reference 9?"];
        }
      }
      class ys extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ys, e, t);
        }
        static $() {
          return ["CompleteCursorSessionAccountCollapseProofRequest|1 code 9|2 state 9"];
        }
      }
      class ws extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ws, e, t);
        }
        static $() {
          return ["GetMeRequest|1 team_id 5?|2 source_site_hostname 9?|3 include_mobile_app_status 8?"];
        }
      }
      class vs extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vs, e, t);
        }
        static $() {
          return ["GetUnificationLegacySuperGrokPlanRequest"];
        }
      }
      class _s extends R {
        constructor(e) {
          super(), this.plan = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_s, e, t);
        }
        static $() {
          return ["GetUnificationLegacySuperGrokPlanResponse|1 plan 9"];
        }
      }
      class bs extends R {
        constructor(e) {
          super(), this.authId = "", this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bs, e, t);
        }
        static $() {
          return ["GetMeResponse|1 auth_id 9|2 user_id 5|3 email 9?|4 first_name 9?|5 last_name 9?|6 workos_id 9?|7 team_id 5?|8 created_at 9?|9 is_enterprise_user 8?|10 team_name 9?|11 email_domain_type 9?|12 country 9?|13 profile_picture_url 9?|14 cursor_review_onboarding_use_cursor_github_app 8?|15 organization_id 3?|16 organization_public_id 9?|17 is_team_admin 8?|18 has_active_mobile_session 8?|19 public_user_id 9?|20 scm_only_restricted 8?"];
        }
      }
      class Ss extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ss, e, t);
        }
        static $() {
          return ["ListCollapseCandidatesRequest"];
        }
      }
      class ks extends R {
        constructor(e) {
          super(), this.individualPlan = "", this.activeTeamCount = 0, this.hasEnterpriseMembership = !1, this.hasSsoOrScimMembership = !1, this.activeOrganizationCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ks, e, t);
        }
        static $() {
          return ["CollapseCandidateMembershipSummary|1 individual_plan 9|2 active_team_count 5|3 has_enterprise_membership 8|4 has_sso_or_scim_membership 8|5 active_organization_count 5"];
        }
      }
      class xs extends R {
        constructor(e) {
          super(), this.name = "", this.maskedKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xs, e, t);
        }
        static $() {
          return ["CollapseCandidateApiKey|1 name 9|2 masked_key 9"];
        }
      }
      class Es extends R {
        constructor(e) {
          super(), this.matchReasons = [], this.mergeability = q.UNSPECIFIED, this.blockReasons = [], this.suggestedTarget = !1, this.requiresProof = !1, this.xaiJitShadow = !1, this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Es, e, t);
        }
        static $() {
          return ["CollapseCandidate|1 cursor_user_id 5?|2 auth_id 9?|3 email 9?|4 display_name 9?|5 workos_id 9?|6 membership #0|7 last_sign_in_at #1?|8 match_reasons #2*|9 mergeability #3|10 block_reasons #4*|11 suggested_target 8|12 suggestion_reason #5?|13 requires_proof 8|14 candidate_reference 9?|15 xai_jit_shadow 8|16 api_keys #6*", ks, n.Timestamp, D, q, N, F, xs];
        }
      }
      class Is extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Is, e, t);
        }
        static $() {
          return ["CollapseLinkedGrokAccount|1 email 9?"];
        }
      }
      class Ts extends R {
        constructor(e) {
          super(), this.candidates = [], this.legacyPrivacyAcknowledgementRequired = !1, this.grokBotDataTransferBlocked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ts, e, t);
        }
        static $() {
          return ["ListCollapseCandidatesResponse|1 candidates #0*|2 linked_grok_account #1?|3 session_account_created_by_unification 8?|4 legacy_privacy_acknowledgement_required 8|6 grok_bot_data_transfer_blocked 8", Es, Is];
        }
      }
      class Cs extends R {
        constructor(e) {
          super(), this.status = L.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cs, e, t);
        }
        static $() {
          return ["LegacyBillingSettlement|1 status #0|2 hosted_invoice_url 9?|3 amount_cents 3?|4 currency 9?", L];
        }
      }
      class Ps extends R {
        constructor(e) {
          super(), this.publicId = "", this.initiatedFrom = "", this.subjectType = "", this.step = U.UNSPECIFIED, this.xLinkState = z.UNSPECIFIED, this.xaiSelectionKind = G.UNSPECIFIED, this.backgroundGrokAccountSelected = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ps, e, t);
        }
        static $() {
          return ["UnificationIntent|1 public_id 9|2 initiated_from 9|4 subject_type 9|5 intended_xai_email 9?|6 created_at #0|7 updated_at #0|8 intended_cursor_resource_id 9?|9 intended_xai_resource_id 9?|10 joined_id 9?|11 step #1|12 collapse_run_id 9?|13 x_hosted_flow_returned_at #0?|14 x_link_state #2|15 pending_x_username 9?|16 xai_selection_kind #3|17 background_grok_account_selected 8|18 cursor_stripe_credit_balance_cents 3?|19 x_account_refusal #4?", n.Timestamp, U, z, G, Y$];
        }
      }
      class As extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new As().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new As().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new As().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(As, e, t);
        }
        static $() {
          return ["GetUnificationIntentRequest"];
        }
      }
      class Rs extends R {
        constructor(e) {
          super(), this.forDuplicateSubscriptionReminder = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rs, e, t);
        }
        static $() {
          return ["GetStoreSubscriptionsToCancelRequest|1 for_duplicate_subscription_reminder 8"];
        }
      }
      class Ms extends R {
        constructor(e) {
          super(), this.store = Js.UNSPECIFIED, this.app = "", this.appName = "", this.planLabel = "", this.manageUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ms, e, t);
        }
        static $() {
          return ["StoreSubscriptionToCancel|1 store #0|2 app 9|3 app_name 9|4 plan_label 9|5 manage_url 9", Js];
        }
      }
      var Js = (0, i.QT)(n.proto3, A, "StoreSubscriptionToCancel.Store", [[0, "UNSPECIFIED"], [1, "APPLE"], [2, "GOOGLE"]], 1);
      class Os extends R {
        constructor(e) {
          super(), this.subscriptions = [], this.duplicateSubscriptionReminderEligible = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Os, e, t);
        }
        static $() {
          return ["GetStoreSubscriptionsToCancelResponse|1 subscriptions #0*|2 duplicate_subscription_reminder_eligible 8", Ms];
        }
      }
      class Bs extends R {
        constructor(e) {
          super(), this.enabled = !1, this.mergeStatus = $.UNSPECIFIED, this.emailUpdateStatus = j.UNSPECIFIED, this.grokReselectionAllowed = !1, this.cursorAccountLinkingEligible = !1, this.linkedGrokAccountHasGrokBotEntitlement = !1, this.hasPreviouslySelectedGrokAccount = !1, this.continueWithFreeEligible = !1, this.xFirstLinkingAvailable = !1, this.blockedByCursorTeam = !1, this.sameEmailGrokAccountLinked = !1, this.legacyPrivacyAcknowledgementRequired = !1, this.heldUnifiedPlanCarryOverEligible = !1, this.xWaitsForGrokSignIn = !1, this.grokBotDataTransferBlocked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bs, e, t);
        }
        static $() {
          return ["GetUnificationIntentResponse|1 enabled 8|2 intent #0?|3 merge_status #1|4 merged_at #2?|5 email_update_status #3|6 linked_grok_account #4?|7 grok_reselection_allowed 8|8 cursor_account_linking_eligible 8|9 linked_grok_account_has_grok_bot_entitlement 8|10 has_previously_selected_grok_account 8|11 continue_with_free_eligible 8|12 legacy_billing_settlement #5?|13 x_first_linking_available 8|14 blocked_by_cursor_team 8|15 same_email_grok_account_linked 8|16 grok_email_account_exists 8?|17 grok_email_can_proceed_without_suggestion 8?|18 legacy_privacy_acknowledgement_required 8|19 grok_email_linked_to_different_email 8?|20 held_unified_plan_carry_over_eligible 8|21 x_waits_for_grok_sign_in 8|23 grok_bot_data_transfer_blocked 8", Ps, $, n.Timestamp, j, Is, Cs];
        }
      }
      class Ds extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ds, e, t);
        }
        static $() {
          return ["GetIndividualUnificationPrepaidPreviewRequest"];
        }
      }
      class qs extends R {
        constructor(e) {
          super(), this.available = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qs, e, t);
        }
        static $() {
          return ["GetIndividualUnificationPrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 xai_team_id 9?|5 grok_monthly_cap_cents 3?", fm];
        }
      }
      class Ns extends R {
        constructor(e) {
          super(), this.deselectXaiAccount = !1, this.clearPendingXAccount = !1, this.acknowledgeXAccountRefusal = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ns, e, t);
        }
        static $() {
          return ["UpsertUnificationIntentRequest|1 deselect_xai_account 8|2 clear_pending_x_account 8|3 acknowledge_x_account_refusal 8"];
        }
      }
      class Fs extends R {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fs, e, t);
        }
        static $() {
          return ["UpsertUnificationIntentResponse|1 enabled 8|2 intent #0?", Ps];
        }
      }
      class Us extends R {
        constructor(e) {
          super(), this.redirectUri = "", this.appSheetVerifierHash = "", this.appSheetHost = W.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Us, e, t);
        }
        static $() {
          return ["StartUnifyGrokOAuthRequest|1 redirect_uri 9|2 app_sheet_verifier_hash 9|3 app_sheet_host #0", W];
        }
      }
      class Ls extends R {
        constructor(e) {
          super(), this.authorizeUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ls, e, t);
        }
        static $() {
          return ["StartUnifyGrokOAuthResponse|1 authorize_url 9"];
        }
      }
      class $s extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($s, e, t);
        }
        static $() {
          return ["CompleteUnifyGrokOAuthRequest|1 code 9|2 state 9"];
        }
      }
      class js extends R {
        constructor(e) {
          super(), this.outcome = H.UNSPECIFIED, this.returnPath = "", this.continueUrl = "", this.shadowReplacementBlockReason = K.UNSPECIFIED, this.conflictReason = V.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new js().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new js().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new js().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(js, e, t);
        }
        static $() {
          return ["CompleteUnifyGrokOAuthResponse|1 outcome #0|2 intent #1?|3 return_path 9|4 continue_url 9|5 xai_email 9?|6 shadow_replacement_block_reason #2|7 conflict_reason #3|8 linked_cursor_email_masked 9?", H, Ps, K, V];
        }
      }
      class Gs extends R {
        constructor(e) {
          super(), this.redirectUri = "", this.appSheetVerifierHash = "", this.appSheetHost = W.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gs, e, t);
        }
        static $() {
          return ["StartUnifyXLoginRequest|1 redirect_uri 9|2 app_sheet_verifier_hash 9|3 app_sheet_host #0", W];
        }
      }
      class zs extends R {
        constructor(e) {
          super(), this.authorizeUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zs, e, t);
        }
        static $() {
          return ["StartUnifyXLoginResponse|1 authorize_url 9"];
        }
      }
      class Ws extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ws, e, t);
        }
        static $() {
          return ["CompleteUnifyXLoginRequest|1 code 9|2 state 9"];
        }
      }
      class Hs extends R {
        constructor(e) {
          super(), this.outcome = Y.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hs, e, t);
        }
        static $() {
          return ["CompleteUnifyXLoginResponse|1 intent #0|2 outcome #1|3 authkit_authorize_url 9?|4 email_verification_state 9?", Ps, Y];
        }
      }
      class Ks extends R {
        constructor(e) {
          super(), this.emailVerificationState = "", this.code = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ks, e, t);
        }
        static $() {
          return ["VerifyUnifyXLoginEmailRequest|1 email_verification_state 9|2 code 9"];
        }
      }
      class Vs extends R {
        constructor(e) {
          super(), this.redirectUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vs, e, t);
        }
        static $() {
          return ["StartCollapseSourceProofRequest|1 redirect_uri 9|2 login_hint 9?|3 candidate_reference 9?"];
        }
      }