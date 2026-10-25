class Ys extends R {
        constructor(e) {
          super(), this.authorizeUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ys, e, t);
        }
        static $() {
          return ["StartCollapseSourceProofResponse|1 authorize_url 9"];
        }
      }
      class Qs extends R {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qs, e, t);
        }
        static $() {
          return ["CompleteCollapseSourceProofRequest|1 code 9|2 state 9"];
        }
      }
      class Xs extends R {
        constructor(e) {
          super(), this.outcome = Q.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xs, e, t);
        }
        static $() {
          return ["CompleteCollapseSourceProofResponse|1 outcome #0", Q];
        }
      }
      class Zs extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zs, e, t);
        }
        static $() {
          return ["ProvisionUnifyGrokAccountRequest"];
        }
      }
      class eo extends R {
        constructor(e) {
          super(), this.outcome = X.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eo, e, t);
        }
        static $() {
          return ["ProvisionUnifyGrokAccountResponse|1 intent #0|2 outcome #1", Ps, X];
        }
      }
      class to extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new to().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new to().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new to().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(to, e, t);
        }
        static $() {
          return ["GetUnifyCtaRequest"];
        }
      }
      class ro extends R {
        constructor(e) {
          super(), this.show = !1, this.audience = Z.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ro().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ro().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ro().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ro, e, t);
        }
        static $() {
          return ["GetUnifyCtaResponse|1 show 8|2 audience #0|3 href 9?", Z];
        }
      }
      class no extends R {
        constructor(e) {
          super(), this.continueWithFree = !1, this.legacyPrivacyAcknowledged = !1, this.carryOverHeldPlan = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new no().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new no().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new no().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(no, e, t);
        }
        static $() {
          return ["FinalizeIndividualUnificationRequest|1 checkout_outcome #0?|2 continue_with_free 8|3 marketing_opted_out 8?|4 legacy_privacy_acknowledged 8|5 carry_over_held_plan 8", so];
        }
      }
      class so extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new so().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new so().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new so().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(so, e, t);
        }
        static $() {
          return ["IndividualUnificationCheckoutOutcome|1 purchase_id 9?|2 subscription_id 9?"];
        }
      }
      class oo extends R {
        constructor(e) {
          super(), this.mergeStatus = $.UNSPECIFIED, this.emailUpdateStatus = j.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oo, e, t);
        }
        static $() {
          return ["FinalizeIndividualUnificationResponse|1 merge_status #0|2 merged_at #1?|3 email_update_status #2|4 legacy_billing_settlement #3?|5 x_account_refusal #4?", $, n.Timestamp, j, Cs, Y$];
        }
      }
      class io extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new io().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new io().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new io().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(io, e, t);
        }
        static $() {
          return ["GetOrCreateXaiUnificationIntentRequest|1 surface 9?"];
        }
      }
      class ao extends R {
        constructor(e) {
          super(), this.created = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ao().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ao().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ao().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ao, e, t);
        }
        static $() {
          return ["GetOrCreateXaiUnificationIntentResponse|1 intent #0|2 created 8", Ps];
        }
      }
      class co extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new co().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new co().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new co().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(co, e, t);
        }
        static $() {
          return ["GetXaiUnificationIntentRequest"];
        }
      }
      class lo extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lo, e, t);
        }
        static $() {
          return ["XaiUnificationLinkedCursorAccount|1 cursor_user_id 5?|2 email 9?"];
        }
      }
      class uo extends R {
        constructor(e) {
          super(), this.mergeStatus = $.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uo, e, t);
        }
        static $() {
          return ["GetXaiUnificationIntentResponse|1 intent #0?|2 merge_status #1|3 merged_at #2?|4 linked_cursor_account #3?|5 legacy_privacy_acknowledgement_required 8", Ps, $, n.Timestamp, lo];
        }
      }
      class po extends R {
        constructor(e) {
          super(), this.cursorUserId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new po().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new po().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new po().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(po, e, t);
        }
        static $() {
          return ["SelectXaiUnificationCursorAccountRequest|1 cursor_user_id 5|2 surface 9?"];
        }
      }
      class mo extends R {
        constructor(e) {
          super(), this.outcome = ee.UNSPECIFIED, this.blockReasons = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mo, e, t);
        }
        static $() {
          return ["SelectXaiUnificationCursorAccountResponse|1 outcome #0|2 intent #1?|3 block_reasons #2*|4 outstanding_invoice_url 9?", ee, Ps, N];
        }
      }
      class ho extends R {
        constructor(e) {
          super(), this.cursorUserId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ho().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ho().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ho().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ho, e, t);
        }
        static $() {
          return ["DeselectXaiUnificationCursorAccountRequest|1 cursor_user_id 5"];
        }
      }
      class fo extends R {
        constructor(e) {
          super(), this.outcome = te.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fo, e, t);
        }
        static $() {
          return ["DeselectXaiUnificationCursorAccountResponse|1 outcome #0|2 intent #1?", te, Ps];
        }
      }
      class go extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new go().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new go().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new go().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(go, e, t);
        }
        static $() {
          return ["ListXaiUnificationCollapseCandidatesRequest"];
        }
      }
      class yo extends R {
        constructor(e) {
          super(), this.redirectUri = "", this.returnUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yo, e, t);
        }
        static $() {
          return ["StartXaiUnificationCursorAccountProofRequest|1 redirect_uri 9|2 return_uri 9|3 login_hint 9?"];
        }
      }
      class wo extends R {
        constructor(e) {
          super(), this.authorizeUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wo, e, t);
        }
        static $() {
          return ["StartXaiUnificationCursorAccountProofResponse|1 authorize_url 9"];
        }
      }
      class vo extends R {
        constructor(e) {
          super(), this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vo, e, t);
        }
        static $() {
          return ["CompleteXaiUnificationCursorAccountProofRequest|1 code 9?|2 state 9|3 oauth_error 9?"];
        }
      }
      class _o extends R {
        constructor(e) {
          super(), this.outcome = re.UNSPECIFIED, this.returnUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_o, e, t);
        }
        static $() {
          return ["CompleteXaiUnificationCursorAccountProofResponse|1 outcome #0|2 return_uri 9|3 continuation_state 9?", re];
        }
      }
      class bo extends R {
        constructor(e) {
          super(), this.continueWithFree = !1, this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bo, e, t);
        }
        static $() {
          return ["AdvanceXaiUnificationIntentRequest|1 checkout_outcome #0?|2 continue_with_free 8|3 existing_subscription_id 9?|4 legacy_privacy_acknowledged 8|5 surface 9?", so];
        }
      }
      class So extends R {
        constructor(e) {
          super(), this.mergeStatus = $.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new So().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new So().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new So().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(So, e, t);
        }
        static $() {
          return ["AdvanceXaiUnificationIntentResponse|1 intent #0|2 merge_status #1|3 merged_at #2?|4 legacy_privacy_acknowledgement_required 8", Ps, $, n.Timestamp];
        }
      }
      class ko extends R {
        constructor(e) {
          super(), this.redirectUri = "", this.returnUri = "", this.replaceLinkedShadow = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ko().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ko().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ko().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ko, e, t);
        }
        static $() {
          return ["StartXaiCursorAccountLinkRequest|1 redirect_uri 9|2 return_uri 9|3 login_hint 9?|4 replace_linked_shadow 8"];
        }
      }
      class xo extends R {
        constructor(e) {
          super(), this.authorizeUrl = "", this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xo, e, t);
        }
        static $() {
          return ["StartXaiCursorAccountLinkResponse|1 authorize_url 9|2 legacy_privacy_acknowledgement_required 8|3 replaced_shadow_email 9?|4 replaced_shadow_created_at #0?", n.Timestamp];
        }
      }
      class Eo extends R {
        constructor(e) {
          super(), this.state = "", this.legacyPrivacyAcknowledged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eo, e, t);
        }
        static $() {
          return ["CompleteXaiCursorAccountLinkRequest|1 code 9?|2 state 9|3 oauth_error 9?|4 legacy_privacy_acknowledged 8|5 consent_token 9?"];
        }
      }
      class Io extends R {
        constructor(e) {
          super(), this.outcome = ne.UNSPECIFIED, this.returnUri = "", this.legacyPrivacyAcknowledgementRequired = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Io().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Io().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Io().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Io, e, t);
        }
        static $() {
          return ["CompleteXaiCursorAccountLinkResponse|1 outcome #0|2 return_uri 9|3 continuation_state 9?|4 cursor_user_id 5?|5 cursor_email 9?|6 legacy_privacy_acknowledgement_required 8|7 consent_token 9?|8 xai_email 9?|9 replaced_shadow_email 9?", ne];
        }
      }
      class To extends R {
        constructor(e) {
          super(), this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new To().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new To().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new To().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(To, e, t);
        }
        static $() {
          return ["PeekXaiCursorAccountLinkContinuationRequest|1 state 9"];
        }
      }
      class Co extends R {
        constructor(e) {
          super(), this.cursorEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Co().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Co().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Co().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Co, e, t);
        }
        static $() {
          return ["PeekXaiCursorAccountLinkContinuationResponse|1 cursor_email 9|2 replaced_shadow_email 9?|3 replaced_shadow_created_at #0?", n.Timestamp];
        }
      }
      class Po extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Po().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Po().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Po().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Po, e, t);
        }
        static $() {
          return ["GetAgenticOnboardingConfigRequest"];
        }
      }
      class Ao extends R {
        constructor(e) {
          super(), this.agenticOnboardingEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ao().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ao().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ao().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ao, e, t);
        }
        static $() {
          return ["GetAgenticOnboardingConfigResponse|1 agentic_onboarding_enabled 8"];
        }
      }
      class Ro extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ro().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ro().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ro().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ro, e, t);
        }
        static $() {
          return ["GetUserOrganizationsRequest"];
        }
      }
      class Mo extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mo, e, t);
        }
        static $() {
          return ["GetTeamLinkedOrganizationRequest|1 team_id 5"];
        }
      }
      class Jo extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jo, e, t);
        }
        static $() {
          return ["GetTeamLinkedOrganizationResponse|1 organization #0?", Oo];
        }
      }
      class Oo extends R {
        constructor(e) {
          super(), this.organizationId = "", this.organizationName = "", this.organizationSlug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oo, e, t);
        }
        static $() {
          return ["GetTeamLinkedOrganizationResponse.Organization|1 organization_id 9|2 organization_name 9|3 organization_slug 9"];
        }
      }
      class Bo extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bo, e, t);
        }
        static $() {
          return ["SetUserDefaultTeamRequest|1 team_id 5"];
        }
      }
      class Do extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Do().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Do().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Do().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Do, e, t);
        }
        static $() {
          return ["SetUserDefaultTeamResponse"];
        }
      }
      class qo extends R {
        constructor(e) {
          super(), this.organizations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qo, e, t);
        }
        static $() {
          return ["GetUserOrganizationsResponse|1 organizations #0*", Fo];
        }
      }
      class No extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.teamSlug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new No().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new No().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new No().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(No, e, t);
        }
        static $() {
          return ["GetUserOrganizationsResponse.Team|1 team_id 5|2 team_name 9|3 team_slug 9|4 team_organization_membership_created_at_ms 3?|5 viewer_team_role #0?|6 team_deleted_at_ms 3?", Ce];
        }
      }
      class Fo extends R {
        constructor(e) {
          super(), this.organizationId = "", this.organizationName = "", this.organizationSlug = "", this.role = se.UNSPECIFIED, this.teams = [], this.grantedPermissions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fo, e, t);
        }
        static $() {
          return ["GetUserOrganizationsResponse.Organization|1 organization_id 9|2 organization_name 9|3 organization_slug 9|4 role #0|5 teams #1*|6 default_team_id 5?|7 effective_max_teams 5?|8 granted_permissions 9*|9 can_create_organization_teams 8?|10 root_team_id 5?|11 xai_team_linked 8?", se, No];
        }
      }
      class Uo extends R {
        constructor(e) {
          super(), this.teamId = 0, this.teamName = "", this.teamSlug = "", this.teamRole = Ce.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uo, e, t);
        }
        static $() {
          return ["OrganizationMemberTeam|1 team_id 5|2 team_name 9|3 team_slug 9|4 team_role #0", Ce];
        }
      }
      class Lo extends R {
        constructor(e) {
          super(), this.userId = 0, this.authId = "", this.role = se.UNSPECIFIED, this.teams = [], this.memberPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lo, e, t);
        }
        static $() {
          return ["OrganizationMember|1 user_id 5|2 auth_id 9|3 email 9?|4 first_name 9?|5 last_name 9?|6 role #0|7 teams #1*|8 member_public_id 9", se, Uo];
        }
      }
      class $o extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($o, e, t);
        }
        static $() {
          return ["GetOrganizationMembersRequest|1 organization_id 9|2 page 5?|3 page_size 5?|4 search_term 9?|5 sort_by 9?|6 sort_direction 9?|7 role_filter #0?", se];
        }
      }
      class jo extends R {
        constructor(e) {
          super(), this.members = [], this.totalMembers = 0, this.totalPages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jo, e, t);
        }
        static $() {
          return ["GetOrganizationMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5", Lo];
        }
      }
      class Go extends R {
        constructor(e) {
          super(), this.groupPublicId = "", this.groupName = "", this.joinedAt = n.protoInt64.zero, this.isAdmin = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Go().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Go().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Go().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Go, e, t);
        }
        static $() {
          return ["OrganizationMemberGroup|1 group_public_id 9|2 group_name 9|3 joined_at 3|4 is_admin 8|5 monthly_spending_limit_dollars 5?"];
        }
      }
      class zo extends R {
        constructor(e) {
          super(), this.organizationId = "", this.memberPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zo, e, t);
        }
        static $() {
          return ["GetOrganizationMemberRequest|1 organization_id 9|2 member_public_id 9"];
        }
      }
      class Wo extends R {
        constructor(e) {
          super(), this.groups = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wo, e, t);
        }
        static $() {
          return ["GetOrganizationMemberResponse|1 member #0|2 groups #1*", Lo, Go];
        }
      }
      class Ho extends R {
        constructor(e) {
          super(), this.teamPublicId = "", this.teamName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ho().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ho().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ho().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ho, e, t);
        }
        static $() {
          return ["OrganizationIdentityProviderUsedByTeam|1 team_public_id 9|2 team_name 9"];
        }
      }
      class Ko extends R {
        constructor(e) {
          super(), this.connected = !1, this.summary = "", this.manageLink = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ko().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ko().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ko().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ko, e, t);
        }
        static $() {
          return ["OrganizationIdentityProviderSsoSettings|1 connected 8|2 summary 9|3 manage_link 9"];
        }
      }
      class Vo extends R {
        constructor(e) {
          super(), this.verified = [], this.pending = [], this.verifyLink = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vo, e, t);
        }
        static $() {
          return ["OrganizationIdentityProviderDomains|1 verified 9*|2 pending 9*|3 verify_link 9"];
        }
      }
      class Yo extends R {
        constructor(e) {
          super(), this.connected = !1, this.summary = "", this.manageLink = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yo, e, t);
        }
        static $() {
          return ["OrganizationIdentityProviderScimSettings|1 connected 8|2 summary 9|3 manage_link 9"];
        }
      }
      class Qo extends R {
        constructor(e) {
          super(), this.enabled = !1, this.allowedDomains = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qo, e, t);
        }
        static $() {
          return ["OrganizationIdentityProviderDomainJoinSettings|1 enabled 8|2 allowed_domains 9*"];
        }
      }