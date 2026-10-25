class J7 extends $2 {
      constructor(t) {
        super(), this.sourceCursorUserIds = [], this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J7, t, r);
      }
      static $() {
        return ["StartCursorSessionAccountCollapseRequest|1 source_cursor_user_ids 5*|2 legacy_privacy_acknowledged 8"];
      }
    }
    class S7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S7, t, r);
      }
      static $() {
        return ["GetCursorSessionAccountCollapseRequest"];
      }
    }
    class B7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B7, t, r);
      }
      static $() {
        return ["ListCursorSessionAccountCollapseCandidatesRequest"];
      }
    }
    class q7 extends $2 {
      constructor(t) {
        super(), this.redirectUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q7, t, r);
      }
      static $() {
        return ["StartCursorSessionAccountCollapseProofRequest|1 redirect_uri 9|2 candidate_reference 9?"];
      }
    }
    class b7 extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b7, t, r);
      }
      static $() {
        return ["CompleteCursorSessionAccountCollapseProofRequest|1 code 9|2 state 9"];
      }
    }
    class v7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v7, t, r);
      }
      static $() {
        return ["GetMeRequest|1 team_id 5?|2 source_site_hostname 9?|3 include_mobile_app_status 8?"];
      }
    }
    class k7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k7, t, r);
      }
      static $() {
        return ["GetUnificationLegacySuperGrokPlanRequest"];
      }
    }
    class P7 extends $2 {
      constructor(t) {
        super(), this.plan = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P7, t, r);
      }
      static $() {
        return ["GetUnificationLegacySuperGrokPlanResponse|1 plan 9"];
      }
    }
    class I7 extends $2 {
      constructor(t) {
        super(), this.authId = "", this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I7, t, r);
      }
      static $() {
        return ["GetMeResponse|1 auth_id 9|2 user_id 5|3 email 9?|4 first_name 9?|5 last_name 9?|6 workos_id 9?|7 team_id 5?|8 created_at 9?|9 is_enterprise_user 8?|10 team_name 9?|11 email_domain_type 9?|12 country 9?|13 profile_picture_url 9?|14 cursor_review_onboarding_use_cursor_github_app 8?|15 organization_id 3?|16 organization_public_id 9?|17 is_team_admin 8?|18 has_active_mobile_session 8?|19 public_user_id 9?|20 scm_only_restricted 8?"];
      }
    }
    class T7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T7, t, r);
      }
      static $() {
        return ["ListCollapseCandidatesRequest"];
      }
    }
    class x7 extends $2 {
      constructor(t) {
        super(), this.individualPlan = "", this.activeTeamCount = 0, this.hasEnterpriseMembership = !1, this.hasSsoOrScimMembership = !1, this.activeOrganizationCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x7, t, r);
      }
      static $() {
        return ["CollapseCandidateMembershipSummary|1 individual_plan 9|2 active_team_count 5|3 has_enterprise_membership 8|4 has_sso_or_scim_membership 8|5 active_organization_count 5"];
      }
    }
    class E7 extends $2 {
      constructor(t) {
        super(), this.name = "", this.maskedKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E7, t, r);
      }
      static $() {
        return ["CollapseCandidateApiKey|1 name 9|2 masked_key 9"];
      }
    }
    class R7 extends $2 {
      constructor(t) {
        super(), this.matchReasons = [], this.mergeability = K2.UNSPECIFIED, this.blockReasons = [], this.suggestedTarget = !1, this.requiresProof = !1, this.xaiJitShadow = !1, this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R7, t, r);
      }
      static $() {
        return ["CollapseCandidate|1 cursor_user_id 5?|2 auth_id 9?|3 email 9?|4 display_name 9?|5 workos_id 9?|6 membership #0|7 last_sign_in_at #1?|8 match_reasons #2*|9 mergeability #3|10 block_reasons #4*|11 suggested_target 8|12 suggestion_reason #5?|13 requires_proof 8|14 candidate_reference 9?|15 xai_jit_shadow 8|16 api_keys #6*", x7, a.Timestamp, z2, K2, j2, V2, E7];
      }
    }
    class C7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C7, t, r);
      }
      static $() {
        return ["CollapseLinkedGrokAccount|1 email 9?"];
      }
    }
    class U7 extends $2 {
      constructor(t) {
        super(), this.candidates = [], this.legacyPrivacyAcknowledgementRequired = !1, this.grokBotDataTransferBlocked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U7, t, r);
      }
      static $() {
        return ["ListCollapseCandidatesResponse|1 candidates #0*|2 linked_grok_account #1?|3 session_account_created_by_unification 8?|4 legacy_privacy_acknowledgement_required 8|6 grok_bot_data_transfer_blocked 8", R7, C7];
      }
    }
    class A7 extends $2 {
      constructor(t) {
        super(), this.status = W2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A7, t, r);
      }
      static $() {
        return ["LegacyBillingSettlement|1 status #0|2 hosted_invoice_url 9?|3 amount_cents 3?|4 currency 9?", W2];
      }
    }
    class O7 extends $2 {
      constructor(t) {
        super(), this.publicId = "", this.initiatedFrom = "", this.subjectType = "", this.step = H2.UNSPECIFIED, this.xLinkState = Z2.UNSPECIFIED, this.xaiSelectionKind = X2.UNSPECIFIED, this.backgroundGrokAccountSelected = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O7, t, r);
      }
      static $() {
        return ["UnificationIntent|1 public_id 9|2 initiated_from 9|4 subject_type 9|5 intended_xai_email 9?|6 created_at #0|7 updated_at #0|8 intended_cursor_resource_id 9?|9 intended_xai_resource_id 9?|10 joined_id 9?|11 step #1|12 collapse_run_id 9?|13 x_hosted_flow_returned_at #0?|14 x_link_state #2|15 pending_x_username 9?|16 xai_selection_kind #3|17 background_grok_account_selected 8|18 cursor_stripe_credit_balance_cents 3?|19 x_account_refusal #4?", a.Timestamp, H2, Z2, X2, nMt];
      }
    }
    class N7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N7, t, r);
      }
      static $() {
        return ["GetUnificationIntentRequest"];
      }
    }
    class M7 extends $2 {
      constructor(t) {
        super(), this.forDuplicateSubscriptionReminder = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M7, t, r);
      }
      static $() {
        return ["GetStoreSubscriptionsToCancelRequest|1 for_duplicate_subscription_reminder 8"];
      }
    }
    class $7 extends $2 {
      constructor(t) {
        super(), this.store = D7.UNSPECIFIED, this.app = "", this.appName = "", this.planLabel = "", this.manageUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($7, t, r);
      }
      static $() {
        return ["StoreSubscriptionToCancel|1 store #0|2 app 9|3 app_name 9|4 plan_label 9|5 manage_url 9", D7];
      }
    }
    var D7 = (0, u.QT)(a.proto3, M2, "StoreSubscriptionToCancel.Store", [[0, "UNSPECIFIED"], [1, "APPLE"], [2, "GOOGLE"]], 1);
    class F7 extends $2 {
      constructor(t) {
        super(), this.subscriptions = [], this.duplicateSubscriptionReminderEligible = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F7, t, r);
      }
      static $() {
        return ["GetStoreSubscriptionsToCancelResponse|1 subscriptions #0*|2 duplicate_subscription_reminder_eligible 8", $7];
      }
    }
    class L7 extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.mergeStatus = Q2.UNSPECIFIED, this.emailUpdateStatus = Y2.UNSPECIFIED, this.grokReselectionAllowed = !1, this.cursorAccountLinkingEligible = !1, this.linkedGrokAccountHasGrokBotEntitlement = !1, this.hasPreviouslySelectedGrokAccount = !1, this.continueWithFreeEligible = !1, this.xFirstLinkingAvailable = !1, this.blockedByCursorTeam = !1, this.sameEmailGrokAccountLinked = !1, this.legacyPrivacyAcknowledgementRequired = !1, this.heldUnifiedPlanCarryOverEligible = !1, this.xWaitsForGrokSignIn = !1, this.grokBotDataTransferBlocked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L7, t, r);
      }
      static $() {
        return ["GetUnificationIntentResponse|1 enabled 8|2 intent #0?|3 merge_status #1|4 merged_at #2?|5 email_update_status #3|6 linked_grok_account #4?|7 grok_reselection_allowed 8|8 cursor_account_linking_eligible 8|9 linked_grok_account_has_grok_bot_entitlement 8|10 has_previously_selected_grok_account 8|11 continue_with_free_eligible 8|12 legacy_billing_settlement #5?|13 x_first_linking_available 8|14 blocked_by_cursor_team 8|15 same_email_grok_account_linked 8|16 grok_email_account_exists 8?|17 grok_email_can_proceed_without_suggestion 8?|18 legacy_privacy_acknowledgement_required 8|19 grok_email_linked_to_different_email 8?|20 held_unified_plan_carry_over_eligible 8|21 x_waits_for_grok_sign_in 8|23 grok_bot_data_transfer_blocked 8", O7, Q2, a.Timestamp, Y2, C7, A7];
      }
    }
    class G7 extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G7, t, r);
      }
      static $() {
        return ["GetIndividualUnificationPrepaidPreviewRequest"];
      }
    }
    class z7 extends $2 {
      constructor(t) {
        super(), this.available = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z7, t, r);
      }
      static $() {
        return ["GetIndividualUnificationPrepaidPreviewResponse|1 available 8|2 prepaid_balance_cents 3?|3 grok_auto_top_up #0?|4 xai_team_id 9?|5 grok_monthly_cap_cents 3?", qut];
      }
    }
    class K7 extends $2 {
      constructor(t) {
        super(), this.deselectXaiAccount = !1, this.clearPendingXAccount = !1, this.acknowledgeXAccountRefusal = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K7, t, r);
      }
      static $() {
        return ["UpsertUnificationIntentRequest|1 deselect_xai_account 8|2 clear_pending_x_account 8|3 acknowledge_x_account_refusal 8"];
      }
    }
    class j7 extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j7, t, r);
      }
      static $() {
        return ["UpsertUnificationIntentResponse|1 enabled 8|2 intent #0?", O7];
      }
    }
    class V7 extends $2 {
      constructor(t) {
        super(), this.redirectUri = "", this.appSheetVerifierHash = "", this.appSheetHost = t5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V7, t, r);
      }
      static $() {
        return ["StartUnifyGrokOAuthRequest|1 redirect_uri 9|2 app_sheet_verifier_hash 9|3 app_sheet_host #0", t5];
      }
    }
    class H7 extends $2 {
      constructor(t) {
        super(), this.authorizeUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H7, t, r);
      }
      static $() {
        return ["StartUnifyGrokOAuthResponse|1 authorize_url 9"];
      }
    }
    class W7 extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W7, t, r);
      }
      static $() {
        return ["CompleteUnifyGrokOAuthRequest|1 code 9|2 state 9"];
      }
    }
    class Q7 extends $2 {
      constructor(t) {
        super(), this.outcome = r5.UNSPECIFIED, this.returnPath = "", this.continueUrl = "", this.shadowReplacementBlockReason = e5.UNSPECIFIED, this.conflictReason = n5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q7, t, r);
      }
      static $() {
        return ["CompleteUnifyGrokOAuthResponse|1 outcome #0|2 intent #1?|3 return_path 9|4 continue_url 9|5 xai_email 9?|6 shadow_replacement_block_reason #2|7 conflict_reason #3|8 linked_cursor_email_masked 9?", r5, O7, e5, n5];
      }
    }
    class Y7 extends $2 {
      constructor(t) {
        super(), this.redirectUri = "", this.appSheetVerifierHash = "", this.appSheetHost = t5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y7, t, r);
      }
      static $() {
        return ["StartUnifyXLoginRequest|1 redirect_uri 9|2 app_sheet_verifier_hash 9|3 app_sheet_host #0", t5];
      }
    }
    class X7 extends $2 {
      constructor(t) {
        super(), this.authorizeUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X7, t, r);
      }
      static $() {
        return ["StartUnifyXLoginResponse|1 authorize_url 9"];
      }
    }
    class Z7 extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z7().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z7().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z7().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z7, t, r);
      }
      static $() {
        return ["CompleteUnifyXLoginRequest|1 code 9|2 state 9"];
      }
    }
    class ttt extends $2 {
      constructor(t) {
        super(), this.outcome = s5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ttt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ttt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ttt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ttt, t, r);
      }
      static $() {
        return ["CompleteUnifyXLoginResponse|1 intent #0|2 outcome #1|3 authkit_authorize_url 9?|4 email_verification_state 9?", O7, s5];
      }
    }
    class rtt extends $2 {
      constructor(t) {
        super(), this.emailVerificationState = "", this.code = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rtt, t, r);
      }
      static $() {
        return ["VerifyUnifyXLoginEmailRequest|1 email_verification_state 9|2 code 9"];
      }
    }
    class ett extends $2 {
      constructor(t) {
        super(), this.redirectUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ett().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ett().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ett().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ett, t, r);
      }
      static $() {
        return ["StartCollapseSourceProofRequest|1 redirect_uri 9|2 login_hint 9?|3 candidate_reference 9?"];
      }
    }
    class ntt extends $2 {
      constructor(t) {
        super(), this.authorizeUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ntt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ntt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ntt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ntt, t, r);
      }
      static $() {
        return ["StartCollapseSourceProofResponse|1 authorize_url 9"];
      }
    }
    class stt extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new stt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new stt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new stt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(stt, t, r);
      }
      static $() {
        return ["CompleteCollapseSourceProofRequest|1 code 9|2 state 9"];
      }
    }
    class itt extends $2 {
      constructor(t) {
        super(), this.outcome = i5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new itt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new itt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new itt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(itt, t, r);
      }
      static $() {
        return ["CompleteCollapseSourceProofResponse|1 outcome #0", i5];
      }
    }
    class ott extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ott().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ott().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ott().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ott, t, r);
      }
      static $() {
        return ["ProvisionUnifyGrokAccountRequest"];
      }
    }
    class att extends $2 {
      constructor(t) {
        super(), this.outcome = o5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new att().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new att().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new att().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(att, t, r);
      }
      static $() {
        return ["ProvisionUnifyGrokAccountResponse|1 intent #0|2 outcome #1", O7, o5];
      }
    }
    class utt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new utt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new utt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new utt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(utt, t, r);
      }
      static $() {
        return ["GetUnifyCtaRequest"];
      }
    }
    class ctt extends $2 {
      constructor(t) {
        super(), this.show = !1, this.audience = a5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ctt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ctt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ctt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ctt, t, r);
      }
      static $() {
        return ["GetUnifyCtaResponse|1 show 8|2 audience #0|3 href 9?", a5];
      }
    }
    class ltt extends $2 {
      constructor(t) {
        super(), this.continueWithFree = !1, this.legacyPrivacyAcknowledged = !1, this.carryOverHeldPlan = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ltt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ltt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ltt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ltt, t, r);
      }
      static $() {
        return ["FinalizeIndividualUnificationRequest|1 checkout_outcome #0?|2 continue_with_free 8|3 marketing_opted_out 8?|4 legacy_privacy_acknowledged 8|5 carry_over_held_plan 8", mtt];
      }
    }
    class mtt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mtt, t, r);
      }
      static $() {
        return ["IndividualUnificationCheckoutOutcome|1 purchase_id 9?|2 subscription_id 9?"];
      }
    }
    class dtt extends $2 {
      constructor(t) {
        super(), this.mergeStatus = Q2.UNSPECIFIED, this.emailUpdateStatus = Y2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dtt, t, r);
      }
      static $() {
        return ["FinalizeIndividualUnificationResponse|1 merge_status #0|2 merged_at #1?|3 email_update_status #2|4 legacy_billing_settlement #3?|5 x_account_refusal #4?", Q2, a.Timestamp, Y2, A7, nMt];
      }
    }
    class ftt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ftt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ftt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ftt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ftt, t, r);
      }
      static $() {
        return ["GetOrCreateXaiUnificationIntentRequest|1 surface 9?"];
      }
    }
    class ptt extends $2 {
      constructor(t) {
        super(), this.created = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ptt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ptt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ptt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ptt, t, r);
      }
      static $() {
        return ["GetOrCreateXaiUnificationIntentResponse|1 intent #0|2 created 8", O7];
      }
    }
    class htt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new htt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new htt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new htt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(htt, t, r);
      }
      static $() {
        return ["GetXaiUnificationIntentRequest"];
      }
    }
    class gtt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gtt, t, r);
      }
      static $() {
        return ["XaiUnificationLinkedCursorAccount|1 cursor_user_id 5?|2 email 9?"];
      }
    }
    class _tt extends $2 {
      constructor(t) {
        super(), this.mergeStatus = Q2.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _tt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _tt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _tt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_tt, t, r);
      }
      static $() {
        return ["GetXaiUnificationIntentResponse|1 intent #0?|2 merge_status #1|3 merged_at #2?|4 linked_cursor_account #3?|5 legacy_privacy_acknowledgement_required 8", O7, Q2, a.Timestamp, gtt];
      }
    }
    class ytt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ytt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ytt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ytt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ytt, t, r);
      }
      static $() {
        return ["SelectXaiUnificationCursorAccountRequest|1 cursor_user_id 5|2 surface 9?"];
      }
    }
    class wtt extends $2 {
      constructor(t) {
        super(), this.outcome = u5.UNSPECIFIED, this.blockReasons = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wtt, t, r);
      }
      static $() {
        return ["SelectXaiUnificationCursorAccountResponse|1 outcome #0|2 intent #1?|3 block_reasons #2*|4 outstanding_invoice_url 9?", u5, O7, j2];
      }
    }
    class Jtt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jtt, t, r);
      }
      static $() {
        return ["DeselectXaiUnificationCursorAccountRequest|1 cursor_user_id 5"];
      }
    }
    class Stt extends $2 {
      constructor(t) {
        super(), this.outcome = c5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Stt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Stt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Stt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Stt, t, r);
      }
      static $() {
        return ["DeselectXaiUnificationCursorAccountResponse|1 outcome #0|2 intent #1?", c5, O7];
      }
    }