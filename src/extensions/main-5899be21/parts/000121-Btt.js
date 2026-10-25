class Btt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Btt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Btt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Btt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Btt, t, r);
      }
      static $() {
        return ["ListXaiUnificationCollapseCandidatesRequest"];
      }
    }
    class qtt extends $2 {
      constructor(t) {
        super(), this.redirectUri = "", this.returnUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qtt, t, r);
      }
      static $() {
        return ["StartXaiUnificationCursorAccountProofRequest|1 redirect_uri 9|2 return_uri 9|3 login_hint 9?"];
      }
    }
    class btt extends $2 {
      constructor(t) {
        super(), this.authorizeUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new btt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new btt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new btt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(btt, t, r);
      }
      static $() {
        return ["StartXaiUnificationCursorAccountProofResponse|1 authorize_url 9"];
      }
    }
    class vtt extends $2 {
      constructor(t) {
        super(), this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vtt, t, r);
      }
      static $() {
        return ["CompleteXaiUnificationCursorAccountProofRequest|1 code 9?|2 state 9|3 oauth_error 9?"];
      }
    }
    class ktt extends $2 {
      constructor(t) {
        super(), this.outcome = l5.UNSPECIFIED, this.returnUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ktt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ktt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ktt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ktt, t, r);
      }
      static $() {
        return ["CompleteXaiUnificationCursorAccountProofResponse|1 outcome #0|2 return_uri 9|3 continuation_state 9?", l5];
      }
    }
    class Ptt extends $2 {
      constructor(t) {
        super(), this.continueWithFree = !1, this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ptt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ptt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ptt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ptt, t, r);
      }
      static $() {
        return ["AdvanceXaiUnificationIntentRequest|1 checkout_outcome #0?|2 continue_with_free 8|3 existing_subscription_id 9?|4 legacy_privacy_acknowledged 8|5 surface 9?", mtt];
      }
    }
    class Itt extends $2 {
      constructor(t) {
        super(), this.mergeStatus = Q2.UNSPECIFIED, this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Itt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Itt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Itt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Itt, t, r);
      }
      static $() {
        return ["AdvanceXaiUnificationIntentResponse|1 intent #0|2 merge_status #1|3 merged_at #2?|4 legacy_privacy_acknowledgement_required 8", O7, Q2, a.Timestamp];
      }
    }
    class Ttt extends $2 {
      constructor(t) {
        super(), this.redirectUri = "", this.returnUri = "", this.replaceLinkedShadow = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ttt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ttt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ttt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ttt, t, r);
      }
      static $() {
        return ["StartXaiCursorAccountLinkRequest|1 redirect_uri 9|2 return_uri 9|3 login_hint 9?|4 replace_linked_shadow 8"];
      }
    }
    class xtt extends $2 {
      constructor(t) {
        super(), this.authorizeUrl = "", this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xtt, t, r);
      }
      static $() {
        return ["StartXaiCursorAccountLinkResponse|1 authorize_url 9|2 legacy_privacy_acknowledgement_required 8|3 replaced_shadow_email 9?|4 replaced_shadow_created_at #0?", a.Timestamp];
      }
    }
    class Ett extends $2 {
      constructor(t) {
        super(), this.state = "", this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ett().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ett().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ett().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ett, t, r);
      }
      static $() {
        return ["CompleteXaiCursorAccountLinkRequest|1 code 9?|2 state 9|3 oauth_error 9?|4 legacy_privacy_acknowledged 8|5 consent_token 9?"];
      }
    }
    class Rtt extends $2 {
      constructor(t) {
        super(), this.outcome = m5.UNSPECIFIED, this.returnUri = "", this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rtt, t, r);
      }
      static $() {
        return ["CompleteXaiCursorAccountLinkResponse|1 outcome #0|2 return_uri 9|3 continuation_state 9?|4 cursor_user_id 5?|5 cursor_email 9?|6 legacy_privacy_acknowledgement_required 8|7 consent_token 9?|8 xai_email 9?|9 replaced_shadow_email 9?", m5];
      }
    }
    class Ctt extends $2 {
      constructor(t) {
        super(), this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ctt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ctt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ctt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ctt, t, r);
      }
      static $() {
        return ["PeekXaiCursorAccountLinkContinuationRequest|1 state 9"];
      }
    }
    class Utt extends $2 {
      constructor(t) {
        super(), this.cursorEmail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Utt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Utt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Utt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Utt, t, r);
      }
      static $() {
        return ["PeekXaiCursorAccountLinkContinuationResponse|1 cursor_email 9|2 replaced_shadow_email 9?|3 replaced_shadow_created_at #0?", a.Timestamp];
      }
    }
    class Att extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Att().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Att().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Att().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Att, t, r);
      }
      static $() {
        return ["GetAgenticOnboardingConfigRequest"];
      }
    }
    class Ott extends $2 {
      constructor(t) {
        super(), this.agenticOnboardingEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ott().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ott().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ott().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ott, t, r);
      }
      static $() {
        return ["GetAgenticOnboardingConfigResponse|1 agentic_onboarding_enabled 8"];
      }
    }
    class Ntt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ntt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ntt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ntt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ntt, t, r);
      }
      static $() {
        return ["GetUserOrganizationsRequest"];
      }
    }
    class Mtt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mtt, t, r);
      }
      static $() {
        return ["GetTeamLinkedOrganizationRequest|1 team_id 5"];
      }
    }
    class $tt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $tt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $tt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $tt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($tt, t, r);
      }
      static $() {
        return ["GetTeamLinkedOrganizationResponse|1 organization #0?", Dtt];
      }
    }
    class Dtt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.organizationName = "", this.organizationSlug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dtt, t, r);
      }
      static $() {
        return ["GetTeamLinkedOrganizationResponse.Organization|1 organization_id 9|2 organization_name 9|3 organization_slug 9"];
      }
    }
    class Ftt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ftt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ftt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ftt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ftt, t, r);
      }
      static $() {
        return ["SetUserDefaultTeamRequest|1 team_id 5"];
      }
    }
    class Ltt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ltt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ltt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ltt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ltt, t, r);
      }
      static $() {
        return ["SetUserDefaultTeamResponse"];
      }
    }
    class Gtt extends $2 {
      constructor(t) {
        super(), this.organizations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gtt, t, r);
      }
      static $() {
        return ["GetUserOrganizationsResponse|1 organizations #0*", Ktt];
      }
    }
    class ztt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.teamSlug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ztt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ztt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ztt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ztt, t, r);
      }
      static $() {
        return ["GetUserOrganizationsResponse.Team|1 team_id 5|2 team_name 9|3 team_slug 9|4 team_organization_membership_created_at_ms 3?|5 viewer_team_role #0?|6 team_deleted_at_ms 3?", O5];
      }
    }
    class Ktt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.organizationName = "", this.organizationSlug = "", this.role = d5.UNSPECIFIED, this.teams = [], this.grantedPermissions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ktt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ktt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ktt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ktt, t, r);
      }
      static $() {
        return ["GetUserOrganizationsResponse.Organization|1 organization_id 9|2 organization_name 9|3 organization_slug 9|4 role #0|5 teams #1*|6 default_team_id 5?|7 effective_max_teams 5?|8 granted_permissions 9*|9 can_create_organization_teams 8?|10 root_team_id 5?|11 xai_team_linked 8?", d5, ztt];
      }
    }
    class jtt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", this.teamSlug = "", this.teamRole = O5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jtt, t, r);
      }
      static $() {
        return ["OrganizationMemberTeam|1 team_id 5|2 team_name 9|3 team_slug 9|4 team_role #0", O5];
      }
    }
    class Vtt extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.authId = "", this.role = d5.UNSPECIFIED, this.teams = [], this.memberPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vtt, t, r);
      }
      static $() {
        return ["OrganizationMember|1 user_id 5|2 auth_id 9|3 email 9?|4 first_name 9?|5 last_name 9?|6 role #0|7 teams #1*|8 member_public_id 9", d5, jtt];
      }
    }
    class Htt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Htt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Htt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Htt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Htt, t, r);
      }
      static $() {
        return ["GetOrganizationMembersRequest|1 organization_id 9|2 page 5?|3 page_size 5?|4 search_term 9?|5 sort_by 9?|6 sort_direction 9?|7 role_filter #0?", d5];
      }
    }
    class Wtt extends $2 {
      constructor(t) {
        super(), this.members = [], this.totalMembers = 0, this.totalPages = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wtt, t, r);
      }
      static $() {
        return ["GetOrganizationMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5", Vtt];
      }
    }
    class Qtt extends $2 {
      constructor(t) {
        super(), this.groupPublicId = "", this.groupName = "", this.joinedAt = a.protoInt64.zero, this.isAdmin = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qtt, t, r);
      }
      static $() {
        return ["OrganizationMemberGroup|1 group_public_id 9|2 group_name 9|3 joined_at 3|4 is_admin 8|5 monthly_spending_limit_dollars 5?"];
      }
    }
    class Ytt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.memberPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ytt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ytt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ytt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ytt, t, r);
      }
      static $() {
        return ["GetOrganizationMemberRequest|1 organization_id 9|2 member_public_id 9"];
      }
    }
    class Xtt extends $2 {
      constructor(t) {
        super(), this.groups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xtt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xtt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xtt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xtt, t, r);
      }
      static $() {
        return ["GetOrganizationMemberResponse|1 member #0|2 groups #1*", Vtt, Qtt];
      }
    }
    class Ztt extends $2 {
      constructor(t) {
        super(), this.teamPublicId = "", this.teamName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ztt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ztt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ztt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ztt, t, r);
      }
      static $() {
        return ["OrganizationIdentityProviderUsedByTeam|1 team_public_id 9|2 team_name 9"];
      }
    }
    class trt extends $2 {
      constructor(t) {
        super(), this.connected = !1, this.summary = "", this.manageLink = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new trt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new trt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new trt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(trt, t, r);
      }
      static $() {
        return ["OrganizationIdentityProviderSsoSettings|1 connected 8|2 summary 9|3 manage_link 9"];
      }
    }
    class rrt extends $2 {
      constructor(t) {
        super(), this.verified = [], this.pending = [], this.verifyLink = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rrt, t, r);
      }
      static $() {
        return ["OrganizationIdentityProviderDomains|1 verified 9*|2 pending 9*|3 verify_link 9"];
      }
    }
    class ert extends $2 {
      constructor(t) {
        super(), this.connected = !1, this.summary = "", this.manageLink = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ert().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ert().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ert().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ert, t, r);
      }
      static $() {
        return ["OrganizationIdentityProviderScimSettings|1 connected 8|2 summary 9|3 manage_link 9"];
      }
    }
    class nrt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.allowedDomains = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nrt, t, r);
      }
      static $() {
        return ["OrganizationIdentityProviderDomainJoinSettings|1 enabled 8|2 allowed_domains 9*"];
      }
    }
    class srt extends $2 {
      constructor(t) {
        super(), this.publicId = "", this.isDefault = !1, this.status = "", this.usedByTeams = [], this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new srt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new srt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new srt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(srt, t, r);
      }
      static $() {
        return ["OrganizationIdentityProvider|1 public_id 9|2 is_default 8|3 status 9|4 used_by_teams #0*|5 description 9|6 sso #1|7 domains #2|8 scim #3|9 domain_join #4", Ztt, trt, rrt, ert, nrt];
      }
    }
    class irt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new irt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new irt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new irt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(irt, t, r);
      }
      static $() {
        return ["ListOrganizationIdentityProvidersRequest|1 organization_id 9"];
      }
    }
    class ort extends $2 {
      constructor(t) {
        super(), this.providers = [], this.mergeEnabled = !1, this.scimInsideIdentityProviderEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ort().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ort().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ort().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ort, t, r);
      }
      static $() {
        return ["ListOrganizationIdentityProvidersResponse|1 providers #0*|2 merge_enabled 8|3 scim_inside_identity_provider_enabled 8", srt];
      }
    }
    class art extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.identityProviderPublicId = "", this.allowSso = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new art().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new art().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new art().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(art, t, r);
      }
      static $() {
        return ["UpdateOrganizationIdentityProviderSsoSettingsRequest|1 organization_id 9|2 identity_provider_public_id 9|3 allow_sso 8"];
      }
    }
    class urt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.identityProviderPublicId = "", this.allowDomainJoin = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new urt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new urt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new urt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(urt, t, r);
      }
      static $() {
        return ["SetOrganizationIdentityProviderAllowDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 allow_domain_join 8"];
      }
    }
    class crt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.identityProviderPublicId = "", this.domain = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new crt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new crt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new crt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(crt, t, r);
      }
      static $() {
        return ["AddOrganizationIdentityProviderDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 domain 9"];
      }
    }
    class lrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.identityProviderPublicId = "", this.domain = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lrt, t, r);
      }
      static $() {
        return ["RemoveOrganizationIdentityProviderDomainJoinRequest|1 organization_id 9|2 identity_provider_public_id 9|3 domain 9"];
      }
    }
    class mrt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mrt, t, r);
      }
      static $() {
        return ["UpdateOrganizationIdentityProviderResponse|1 provider #0", srt];
      }
    }
    class drt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.sourceIdentityProviderPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new drt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new drt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new drt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(drt, t, r);
      }
      static $() {
        return ["MergeOrganizationIdentityProviderRequest|1 organization_id 9|2 source_identity_provider_public_id 9"];
      }
    }
    class frt extends $2 {
      constructor(t) {
        super(), this.requestPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new frt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new frt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new frt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(frt, t, r);
      }
      static $() {
        return ["MergeOrganizationIdentityProviderResponse|1 request_public_id 9"];
      }
    }
    class prt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.sourceIdentityProviderPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new prt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new prt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new prt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(prt, t, r);
      }
      static $() {
        return ["PreflightMergeOrganizationIdentityProviderRequest|1 organization_id 9|2 source_identity_provider_public_id 9"];
      }
    }
    class hrt extends $2 {
      constructor(t) {
        super(), this.code = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hrt, t, r);
      }
      static $() {
        return ["OrganizationMergeIdpBlocker|1 code 9|2 message 9"];
      }
    }
    class grt extends $2 {
      constructor(t) {
        super(), this.canMerge = !1, this.blockers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new grt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new grt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new grt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(grt, t, r);
      }
      static $() {
        return ["PreflightMergeOrganizationIdentityProviderResponse|1 can_merge 8|2 blockers #0*", hrt];
      }
    }
    class _rt extends $2 {
      constructor(t) {
        super(), this.requestPublicId = "", this.status = "", this.processedUsers = 0, this.movedMembershipCount = 0, this.skippedMembershipCount = 0, this.failedMembershipCount = 0, this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _rt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _rt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _rt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_rt, t, r);
      }
      static $() {
        return ["OrganizationMergeIdpRequestInfo|1 request_public_id 9|2 status 9|3 current_phase 9?|4 source_identity_provider_public_id 9?|5 target_identity_provider_public_id 9?|6 total_users 5?|7 processed_users 5|8 moved_membership_count 5|9 skipped_membership_count 5|10 failed_membership_count 5|11 last_error 9?|12 created_at_ms 3|13 started_at_ms 3?|14 completed_at_ms 3?|15 source_deletion_eligible_at_ms 3?"];
      }
    }
    class yrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.requestPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yrt, t, r);
      }
      static $() {
        return ["GetOrganizationMergeIdpRequestRequest|1 organization_id 9|2 request_public_id 9"];
      }
    }
    class wrt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wrt, t, r);
      }
      static $() {
        return ["GetOrganizationMergeIdpRequestResponse|1 request #0", _rt];
      }
    }
    class Jrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jrt, t, r);
      }
      static $() {
        return ["ListOrganizationMergeIdpRequestsRequest|1 organization_id 9"];
      }
    }
    class Srt extends $2 {
      constructor(t) {
        super(), this.requests = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Srt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Srt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Srt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Srt, t, r);
      }
      static $() {
        return ["ListOrganizationMergeIdpRequestsResponse|1 requests #0*", _rt];
      }
    }
    class Brt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.userId = 0, this.destinationTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Brt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Brt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Brt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Brt, t, r);
      }
      static $() {
        return ["MoveOrganizationMemberToTeamRequest|1 organization_id 9|2 user_id 5|3 destination_team_id 5"];
      }
    }
    class qrt extends $2 {
      constructor(t) {
        super(), this.moved = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qrt, t, r);
      }
      static $() {
        return ["MoveOrganizationMemberToTeamResponse|1 moved 8"];
      }
    }