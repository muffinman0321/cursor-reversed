class Xa extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xa().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xa().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xa().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xa, e, t);
        }
        static $() {
          return ["GetOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Za extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Za().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Za().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Za().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Za, e, t);
        }
        static $() {
          return ["GetOrganizationGroupAutoReviewSettingsResponse|1 auto_review #0", Aw];
        }
      }
      class ec extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ec().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ec().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ec().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ec, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_review #0", Aw];
        }
      }
      class tc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tc, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupAutoReviewSettingsResponse"];
        }
      }
      class rc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rc, e, t);
        }
        static $() {
          return ["GetOrganizationGroupSmartAutoSettingsRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class nc extends R {
        constructor(e) {
          super(), this.canEnable = !1, this.memberTeamConflicts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nc, e, t);
        }
        static $() {
          return ["GetOrganizationGroupSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 new_chat_nudge_all_to_smart_auto 8?|4 member_team_conflicts #1*|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", oq, dq];
        }
      }
      class sc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sc, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupSmartAutoSettingsRequest|1 organization_id 9|2 group_id 3|3 settings #0|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", oq];
        }
      }
      class oc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oc, e, t);
        }
        static $() {
          return ["UpdateOrganizationGroupSmartAutoSettingsResponse"];
        }
      }
      class ic extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ic().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ic().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ic().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ic, e, t);
        }
        static $() {
          return ["CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest|1 organization_id 9|2 group_id 3"];
        }
      }
      class ac extends R {
        constructor(e) {
          super(), this.enrollmentUrl = "", this.userProfileId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ac().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ac().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ac().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ac, e, t);
        }
        static $() {
          return ["CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse|1 enrollment_url 9|2 user_profile_id 9"];
        }
      }
      class cc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cc, e, t);
        }
        static $() {
          return ["RequestOrganizationGroupAnthropicEfsRequest|1 organization_id 9|2 group_id 3"];
        }
      }
      class lc extends R {
        constructor(e) {
          super(), this.anthropicEfsStatus = de.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lc, e, t);
        }
        static $() {
          return ["RequestOrganizationGroupAnthropicEfsResponse|1 anthropic_efs_status #0", de];
        }
      }
      class uc extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uc, e, t);
        }
        static $() {
          return ["RequestOrganizationAnthropicEfsRequest|1 organization_id 9"];
        }
      }
      class dc extends R {
        constructor(e) {
          super(), this.anthropicEfsStatus = de.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dc, e, t);
        }
        static $() {
          return ["RequestOrganizationAnthropicEfsResponse|1 anthropic_efs_status #0", de];
        }
      }
      class pc extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pc, e, t);
        }
        static $() {
          return ["GetOrganizationAnthropicEfsStatusRequest|1 organization_id 9"];
        }
      }
      class mc extends R {
        constructor(e) {
          super(), this.anthropicEfsStatus = de.UNSPECIFIED, this.canRequestAnthropicEfs = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mc, e, t);
        }
        static $() {
          return ["GetOrganizationAnthropicEfsStatusResponse|1 anthropic_efs_status #0|2 can_request_anthropic_efs 8", de];
        }
      }
      class hc extends R {
        constructor(e) {
          super(), this.target = {
            case: void 0
          }, this.decision = fe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hc, e, t);
        }
        static $() {
          return ["ReviewAnthropicEfsRequestInternalRequest|1 group_id 3 target|3 organization_id 3 target|2 decision #0", fe];
        }
      }
      class fc extends R {
        constructor(e) {
          super(), this.anthropicEfsStatus = de.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fc, e, t);
        }
        static $() {
          return ["ReviewAnthropicEfsRequestInternalResponse|1 anthropic_efs_status #0", de];
        }
      }
      class gc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gc, e, t);
        }
        static $() {
          return ["AddOrganizationGroupMembersRequest|1 organization_id 9|2 group_id 3|3 user_ids 5*"];
        }
      }
      class yc extends R {
        constructor(e) {
          super(), this.addedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yc, e, t);
        }
        static $() {
          return ["AddOrganizationGroupMembersResponse|1 added_count 5"];
        }
      }
      class wc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wc, e, t);
        }
        static $() {
          return ["RemoveOrganizationGroupMembersRequest|1 organization_id 9|2 group_id 3|3 user_ids 5*"];
        }
      }
      class vc extends R {
        constructor(e) {
          super(), this.removedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vc, e, t);
        }
        static $() {
          return ["RemoveOrganizationGroupMembersResponse|1 removed_count 5"];
        }
      }
      class _c extends R {
        constructor(e) {
          super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.joinedAt = n.protoInt64.zero, this.archived = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_c, e, t);
        }
        static $() {
          return ["OrganizationGroupServiceAccountMember|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5?|5 owning_team_name 9?|6 joined_at 3|7 archived 8"];
        }
      }
      class bc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bc, e, t);
        }
        static $() {
          return ["GetOrganizationGroupServiceAccountMembersRequest|1 organization_id 9|2 group_public_id 9"];
        }
      }
      class Sc extends R {
        constructor(e) {
          super(), this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sc, e, t);
        }
        static $() {
          return ["GetOrganizationGroupServiceAccountMembersResponse|1 service_accounts #0*", _c];
        }
      }
      class kc extends R {
        constructor(e) {
          super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.owningTeamId = 0, this.createdAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kc, e, t);
        }
        static $() {
          return ["OrganizationServiceAccount|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5|5 owning_team_name 9?|6 created_at 3"];
        }
      }
      class xc extends R {
        constructor(e) {
          super(), this.organizationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xc, e, t);
        }
        static $() {
          return ["GetOrganizationServiceAccountsRequest|1 organization_id 9"];
        }
      }
      class Ec extends R {
        constructor(e) {
          super(), this.serviceAccounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ec().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ec().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ec().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ec, e, t);
        }
        static $() {
          return ["GetOrganizationServiceAccountsResponse|1 service_accounts #0*", kc];
        }
      }
      class Ic extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, this.serviceAccountIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ic().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ic().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ic().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ic, e, t);
        }
        static $() {
          return ["AddOrganizationGroupServiceAccountsRequest|1 organization_id 9|2 group_id 3|3 service_account_ids 9*"];
        }
      }
      class Tc extends R {
        constructor(e) {
          super(), this.addedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tc, e, t);
        }
        static $() {
          return ["AddOrganizationGroupServiceAccountsResponse|1 added_count 5"];
        }
      }
      class Cc extends R {
        constructor(e) {
          super(), this.organizationId = "", this.groupId = n.protoInt64.zero, this.serviceAccountIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cc, e, t);
        }
        static $() {
          return ["RemoveOrganizationGroupServiceAccountsRequest|1 organization_id 9|2 group_id 3|3 service_account_ids 9*"];
        }
      }
      class Pc extends R {
        constructor(e) {
          super(), this.removedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pc, e, t);
        }
        static $() {
          return ["RemoveOrganizationGroupServiceAccountsResponse|1 removed_count 5"];
        }
      }
      class Ac extends R {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.name = "", this.teamId = 0, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.memberCount = 0, this.publicId = "", this.antCyberApproved = !1, this.visibility = pe.UNSPECIFIED, this.anthropicEfsStatus = de.UNSPECIFIED, this.isIdpSynced = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ac().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ac().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ac().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ac, e, t);
        }
        static $() {
          return ["TeamGroup|1 id 3|2 name 9|3 team_id 5|4 created_at 3|5 updated_at 3|6 member_count 5|7 public_id 9|8 monthly_spending_limit_dollars 5?|9 ant_cyber_approved 8|10 ant_cyber_verification_status #0?|11 visibility #1|12 grok_bot_enabled 8?|15 cloud_agent_enabled 8?|13 anthropic_efs_status #2|14 is_idp_synced 8|16 slug 9?", ue, pe, de];
        }
      }
      class Rc extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rc, e, t);
        }
        static $() {
          return ["GetTeamGroupsRequest|1 team_id 5|2 page 5?|3 page_size 5?|4 search_term 9?"];
        }
      }
      class Mc extends R {
        constructor(e) {
          super(), this.groups = [], this.totalGroups = 0, this.totalPages = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mc, e, t);
        }
        static $() {
          return ["GetTeamGroupsResponse|1 groups #0*|2 total_groups 5|3 total_pages 5", Ac];
        }
      }
      class Jc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jc, e, t);
        }
        static $() {
          return ["GetTeamGroupRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class Oc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oc, e, t);
        }
        static $() {
          return ["GetTeamGroupResponse|1 group #0", Ac];
        }
      }
      class Bc extends R {
        constructor(e) {
          super(), this.userId = 0, this.joinedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bc, e, t);
        }
        static $() {
          return ["TeamGroupMember|1 user_id 5|2 email 9?|3 first_name 9?|4 last_name 9?|5 joined_at 3|6 monthly_spending_limit_dollars 5?|7 spend_cents 5?|8 included_spend_cents 5?|9 overall_spend_cents 5?|10 fast_premium_requests 5?"];
        }
      }
      class Dc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dc, e, t);
        }
        static $() {
          return ["GetTeamGroupMembersRequest|1 team_id 5|2 group_public_id 9|3 page 5?|4 page_size 5?|5 search_term 9?|6 sort_by 9?|7 sort_direction 9?"];
        }
      }
      class qc extends R {
        constructor(e) {
          super(), this.members = [], this.totalMembers = 0, this.totalPages = 0, this.isPooledPlan = !1, this.hasTokenBasedPricing = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qc, e, t);
        }
        static $() {
          return ["GetTeamGroupMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5|4 is_pooled_plan 8|5 has_token_based_pricing 8", Bc];
        }
      }
      class Nc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.visibility = pe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nc, e, t);
        }
        static $() {
          return ["CreateTeamGroupRequest|1 team_id 5|2 name 9|3 scim_mapping #0?|4 visibility #1", _a, pe];
        }
      }
      class Fc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fc, e, t);
        }
        static $() {
          return ["CreateTeamGroupResponse|1 group #0", Ac];
        }
      }
      class Uc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.name = "", this.clearMonthlySpendingLimitDollars = !1, this.visibility = pe.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uc, e, t);
        }
        static $() {
          return ["UpdateTeamGroupRequest|1 team_id 5|2 group_id 3|3 name 9|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8|6 visibility #0|7 grok_bot_enabled 8?|8 cloud_agent_enabled 8?", pe];
        }
      }
      class Lc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lc, e, t);
        }
        static $() {
          return ["UpdateTeamGroupResponse|1 group #0", Ac];
        }
      }
      class $c extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($c, e, t);
        }
        static $() {
          return ["DeleteTeamGroupRequest|1 team_id 5|2 group_id 3"];
        }
      }
      class jc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jc, e, t);
        }
        static $() {
          return ["DeleteTeamGroupResponse"];
        }
      }
      class Gc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gc, e, t);
        }
        static $() {
          return ["AddTeamGroupMembersRequest|1 team_id 5|2 group_id 3|3 user_ids 5*"];
        }
      }
      class zc extends R {
        constructor(e) {
          super(), this.addedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zc, e, t);
        }
        static $() {
          return ["AddTeamGroupMembersResponse|1 added_count 5"];
        }
      }
      class Wc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.userIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wc, e, t);
        }
        static $() {
          return ["RemoveTeamGroupMembersRequest|1 team_id 5|2 group_id 3|3 user_ids 5*"];
        }
      }
      class Hc extends R {
        constructor(e) {
          super(), this.removedCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hc, e, t);
        }
        static $() {
          return ["RemoveTeamGroupMembersResponse|1 removed_count 5"];
        }
      }
      class Kc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupId = n.protoInt64.zero, this.userId = 0, this.clearMonthlySpendingLimitDollars = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kc, e, t);
        }
        static $() {
          return ["UpdateTeamGroupMemberRequest|1 team_id 5|2 group_id 3|3 user_id 5|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8"];
        }
      }
      class Vc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vc, e, t);
        }
        static $() {
          return ["UpdateTeamGroupMemberResponse|1 member #0", Bc];
        }
      }
      class Yc extends R {
        constructor(e) {
          super(), this.teamId = 0, this.groupPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yc, e, t);
        }
        static $() {
          return ["GetTeamGroupAutorunSettingsRequest|1 team_id 5|2 group_public_id 9"];
        }
      }
      class Qc extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qc, e, t);
        }
        static $() {
          return ["GetTeamGroupAutorunSettingsResponse|1 auto_run_controls #0|2 auto_review_run_mode_reset #1", Pw, J_];
        }
      }