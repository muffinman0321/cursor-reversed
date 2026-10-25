class $st extends $2 {
      constructor(t) {
        super(), this.rows = [], this.nextPageToken = "", this.teamDefaultBotsEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $st().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $st().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $st().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($st, t, r);
      }
      static $() {
        return ["ListTeamGrokBotAgentsAdminResponse|1 rows #0*|2 next_page_token 9|3 team_default_bots_enabled 8", Mst];
      }
    }
    class Dst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dst, t, r);
      }
      static $() {
        return ["UpdateTeamSandNetworkSettingsRequest|1 team_id 5|2 sand_network_controls #0", Apt];
      }
    }
    class Fst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fst, t, r);
      }
      static $() {
        return ["UpdateTeamSandNetworkSettingsResponse"];
      }
    }
    class Lst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lst, t, r);
      }
      static $() {
        return ["GetTeamGroupSandNetworkSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class Gst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gst, t, r);
      }
      static $() {
        return ["GetTeamGroupSandNetworkSettingsResponse|1 sand_network_controls #0|2 team_sand_network_controls #0", Apt];
      }
    }
    class zst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupSandNetworkSettingsRequest|1 team_id 5|2 group_id 3|3 sand_network_controls #0", Apt];
      }
    }
    class Kst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupSandNetworkSettingsResponse"];
      }
    }
    class jst extends $2 {
      constructor(t) {
        super(), this.cloudAgents = b5.UNSPECIFIED, this.localExecutionCeiling = _4.UNSPECIFIED, this.localEgressAllowed = b5.UNSPECIFIED, this.enforceAutoReview = b5.UNSPECIFIED, this.agentEmail = b5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jst, t, r);
      }
      static $() {
        return ["GrokBotGroupCapabilities|1 cloud_agents #0|2 local_execution_ceiling #1|3 local_egress_allowed #0|4 enforce_auto_review #0|5 auto_review_rules #2|6 agent_email #0", b5, _4, zpt];
      }
    }
    class Vst extends $2 {
      constructor(t) {
        super(), this.cloudAgentsAllowed = !1, this.localExecutionCeiling = _4.UNSPECIFIED, this.localEgressAllowed = !1, this.enforceAutoReview = !1, this.agentEmailAllowed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vst, t, r);
      }
      static $() {
        return ["GrokBotTeamCapabilities|1 cloud_agents_allowed 8|2 local_execution_ceiling #0|3 local_egress_allowed 8|4 enforce_auto_review 8|5 auto_review_rules #1|6 agent_email_allowed 8", _4, zpt];
      }
    }
    class Hst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hst, t, r);
      }
      static $() {
        return ["GetTeamGroupGrokBotCapabilitiesRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class Wst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wst, t, r);
      }
      static $() {
        return ["GetTeamGroupGrokBotCapabilitiesResponse|1 capabilities #0|2 team_capabilities #1", jst, Vst];
      }
    }
    class Qst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.cloudAgents = b5.UNSPECIFIED, this.localEgressAllowed = b5.UNSPECIFIED, this.enforceAutoReview = b5.UNSPECIFIED, this.agentEmail = b5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupGrokBotCapabilitiesRequest|1 team_id 5|2 group_id 3|3 cloud_agents #0|4 local_execution_ceiling #1?|5 local_egress_allowed #0|6 enforce_auto_review #0|7 auto_review_rules #2|8 agent_email #0", b5, _4, zpt];
      }
    }
    class Yst extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yst, t, r);
      }
      static $() {
        return ["UpdateTeamGroupGrokBotCapabilitiesResponse"];
      }
    }
    class Xst extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xst, t, r);
      }
      static $() {
        return ["GetTeamGroupSmartAutoSettingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class Zst extends $2 {
      constructor(t) {
        super(), this.canEnable = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zst().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zst().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zst().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zst, t, r);
      }
      static $() {
        return ["GetTeamGroupSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 new_chat_nudge_all_to_smart_auto 8?|4 models_auto_only 8?|5 new_chat_nudge_all_to_smart_auto_optimize_for 9?", dRt];
      }
    }
    class tit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tit, t, r);
      }
      static $() {
        return ["UpdateTeamGroupSmartAutoSettingsRequest|1 team_id 5|2 group_id 3|3 settings #0|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", dRt];
      }
    }
    class rit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rit, t, r);
      }
      static $() {
        return ["UpdateTeamGroupSmartAutoSettingsResponse"];
      }
    }
    class eit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eit, t, r);
      }
      static $() {
        return ["CreateTeamGroupAnthropicCyberEnrollmentUrlRequest|1 team_id 5|2 group_id 3"];
      }
    }
    class nit extends $2 {
      constructor(t) {
        super(), this.enrollmentUrl = "", this.userProfileId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nit, t, r);
      }
      static $() {
        return ["CreateTeamGroupAnthropicCyberEnrollmentUrlResponse|1 enrollment_url 9|2 user_profile_id 9"];
      }
    }
    class sit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sit, t, r);
      }
      static $() {
        return ["RequestTeamGroupAnthropicEfsRequest|1 team_id 5|2 group_id 3"];
      }
    }
    class iit extends $2 {
      constructor(t) {
        super(), this.anthropicEfsStatus = w5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iit, t, r);
      }
      static $() {
        return ["RequestTeamGroupAnthropicEfsResponse|1 anthropic_efs_status #0", w5];
      }
    }
    class oit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oit, t, r);
      }
      static $() {
        return ["GetTeamAnthropicEfsStatusRequest|1 team_id 5"];
      }
    }
    class ait extends $2 {
      constructor(t) {
        super(), this.organizationAnthropicEfsStatus = w5.UNSPECIFIED, this.canRequestAnthropicEfs = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ait().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ait().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ait().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ait, t, r);
      }
      static $() {
        return ["GetTeamAnthropicEfsStatusResponse|1 organization_anthropic_efs_status #0|2 can_request_anthropic_efs 8", w5];
      }
    }
    class uit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uit, t, r);
      }
      static $() {
        return ["ListTeamGroupScimDirectoriesRequest|1 team_id 5"];
      }
    }
    class cit extends $2 {
      constructor(t) {
        super(), this.directories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cit, t, r);
      }
      static $() {
        return ["ListTeamGroupScimDirectoriesResponse|1 directories #0*", DPt];
      }
    }
    class lit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.scimDirectoryId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lit, t, r);
      }
      static $() {
        return ["ListTeamGroupScimGroupsFromUpstreamRequest|1 team_id 5|2 scim_directory_id 3"];
      }
    }
    class mit extends $2 {
      constructor(t) {
        super(), this.groups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mit, t, r);
      }
      static $() {
        return ["ListTeamGroupScimGroupsFromUpstreamResponse|1 groups #0*", WPt];
      }
    }
    class dit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dit, t, r);
      }
      static $() {
        return ["ListTeamGroupScimTargetMappingsRequest|1 team_id 5|2 group_public_id 9"];
      }
    }
    class fit extends $2 {
      constructor(t) {
        super(), this.mappings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fit, t, r);
      }
      static $() {
        return ["ListTeamGroupScimTargetMappingsResponse|1 mappings #0*", XPt];
      }
    }
    class pit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.scimDirectoryId = a.protoInt64.zero, this.scimGroupExternalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pit, t, r);
      }
      static $() {
        return ["CreateTeamGroupScimTargetMappingRequest|1 team_id 5|2 group_id 3|3 scim_directory_id 3|4 scim_group_external_id 9"];
      }
    }
    class hit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hit, t, r);
      }
      static $() {
        return ["CreateTeamGroupScimTargetMappingResponse|1 mapping #0", XPt];
      }
    }
    class git extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.groupId = a.protoInt64.zero, this.scimTargetMappingId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new git().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new git().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new git().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(git, t, r);
      }
      static $() {
        return ["DeleteTeamGroupScimTargetMappingRequest|1 team_id 5|2 group_id 3|3 scim_target_mapping_id 3"];
      }
    }
    class _it extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _it().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _it().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _it().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_it, t, r);
      }
      static $() {
        return ["DeleteTeamGroupScimTargetMappingResponse"];
      }
    }
    class yit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.privacyModeForced = !1, this.privacyMode = Ye.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yit, t, r);
      }
      static $() {
        return ["SwitchTeamPrivacyModeRequest|1 team_id 5|2 privacy_mode_forced 8|3 privacy_mode #0", Ye];
      }
    }
    class wit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wit, t, r);
      }
      static $() {
        return ["SwitchTeamPrivacyModeResponse"];
      }
    }
    class Jit extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jit, t, r);
      }
      static $() {
        return ["GetTeamPrivacyModeForcedRequest|1 team_id 5"];
      }
    }
    class Sit extends $2 {
      constructor(t) {
        super(), this.privacyModeForced = !1, this.privacyMode = Ye.UNSPECIFIED, this.privacyModeMigrationOptedOut = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sit, t, r);
      }
      static $() {
        return ["GetTeamPrivacyModeForcedResponse|1 privacy_mode_forced 8|2 privacy_mode #0|3 privacy_mode_migration_opted_out 8", Ye];
      }
    }
    class Bit extends $2 {
      constructor(t) {
        super(), this.kind = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bit, t, r);
      }
      static $() {
        return ["BackgroundComposerSecretOwner|1 user 8 kind|2 team 8 kind|3 environment_id 9 kind"];
      }
    }
    class qit extends $2 {
      constructor(t) {
        super(), this.teamScope = !1, this.surface = k5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qit, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSecretsRequest|1 team_scope 8|2 owner #0|3 surface #1", Bit, k5];
      }
    }
    class bit extends $2 {
      constructor(t) {
        super(), this.secrets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bit, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSecretsResponse|1 secrets #0*", vit];
      }
    }
    class vit extends $2 {
      constructor(t) {
        super(), this.name = "", this.createdAt = 0, this.scopedToRepos = [], this.level = v5.UNSPECIFIED, this.id = 0, this.surface = k5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vit, t, r);
      }
      static $() {
        return ["ListBackgroundComposerSecretsResponse.Secret|1 name 9|2 created_at 1|3 scoped_to_repos 9*|4 level #0|5 id 5|6 owner #1|7 surface #2", v5, Bit, k5];
      }
    }
    class kit extends $2 {
      constructor(t) {
        super(), this.name = "", this.value = "", this.teamScope = !1, this.scopedToRepos = [], this.level = v5.UNSPECIFIED, this.surface = k5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kit, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerSecretRequest|1 name 9|2 value 9|3 team_scope 8|4 scoped_to_repos 9*|5 level #0|6 owner #1|7 surface #2", v5, Bit, k5];
      }
    }
    class Pit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pit, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerSecretResponse"];
      }
    }
    class Iit extends $2 {
      constructor(t) {
        super(), this.secrets = [], this.teamScope = !1, this.scopedToRepos = [], this.surface = k5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iit, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchRequest|1 secrets #0*|2 team_scope 8|3 scoped_to_repos 9*|4 owner #1|5 surface #2", Tit, Bit, k5];
      }
    }
    class Tit extends $2 {
      constructor(t) {
        super(), this.name = "", this.value = "", this.level = v5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tit, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchRequest.Secret|1 name 9|2 value 9|3 level #0", v5];
      }
    }
    class xit extends $2 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xit, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchResponse|1 results #0*", Cit];
      }
    }
    var Eit = (0, u.QT)(a.proto3, M2, "CreateBackgroundComposerSecretBatchResponse.Status", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "UPDATED"], [3, "ERROR"]], 1),
      Rit = (0, u.QT)(a.proto3, M2, "CreateBackgroundComposerSecretBatchResponse.ErrorType", [[0, "UNSPECIFIED"], [1, "BAD_REQUEST"], [2, "UNAUTHORIZED"], [3, "INTERNAL"]], 1);
    class Cit extends $2 {
      constructor(t) {
        super(), this.name = "", this.status = Eit.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cit, t, r);
      }
      static $() {
        return ["CreateBackgroundComposerSecretBatchResponse.Result|1 name 9|2 status #0|3 error_message 9?|4 error_type #1?", Eit, Rit];
      }
    }
    class Uit extends $2 {
      constructor(t) {
        super(), this.name = "", this.teamScope = !1, this.id = 0, this.surface = k5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uit, t, r);
      }
      static $() {
        return ["RevokeBackgroundComposerSecretRequest|1 name 9|2 team_scope 8|3 id 5|4 owner #0|5 surface #1", Bit, k5];
      }
    }
    class Ait extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ait().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ait().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ait().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ait, t, r);
      }
      static $() {
        return ["RevokeBackgroundComposerSecretResponse"];
      }
    }
    class Oit extends $2 {
      constructor(t) {
        super(), this.name = "", this.teamScope = !1, this.scopedToRepos = [], this.level = v5.UNSPECIFIED, this.id = 0, this.surface = k5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oit, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerSecretRequest|1 name 9|2 team_scope 8|3 scoped_to_repos 9*|4 level #0|5 value 9?|6 id 5|7 owner #1|8 surface #2", v5, Bit, k5];
      }
    }
    class Nit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nit, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerSecretResponse"];
      }
    }
    class Mit extends $2 {
      constructor(t) {
        super(), this.teamScope = !1, this.teamId = 0, this.redactSecrets = !1, this.expandPluginVariables = !1, this.localOverrideRowsOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mit, t, r);
      }
      static $() {
        return ["GetMcpConfigRequest|1 team_scope 8|2 team_id 5|3 redact_secrets 8|4 expand_plugin_variables 8|5 local_override_rows_only 8"];
      }
    }
    class $it extends $2 {
      constructor(t) {
        super(), this.serverId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $it().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $it().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $it().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($it, t, r);
      }
      static $() {
        return ["McpServerMetadata|1 plugin_id 3?|2 server_id 3|3 team_list_client_skip_reason 9?"];
      }
    }
    class Dit extends $2 {
      constructor(t) {
        super(), this.configJson = "", this.serverMetadataByName = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dit, t, r);
      }
      static $() {
        return ["GetMcpConfigResponse|1 config_json 9|2 server_metadata_by_name 9,#0", $it];
      }
    }
    class Fit extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fit, t, r);
      }
      static $() {
        return ["GetEffectiveMcpConfigForUserRequest"];
      }
    }
    class Lit extends $2 {
      constructor(t) {
        super(), this.configJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lit().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lit().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lit().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lit, t, r);
      }
      static $() {
        return ["GetEffectiveMcpConfigForUserResponse|1 config_json 9"];
      }
    }
    class Git extends $2 {
      constructor(t) {
        super(), this.agentId = "", this.sessionKind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Git().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Git().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Git().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Git, t, r);
      }
      static $() {
        return ["GrokBotPluginScope|1 agent_id 9|2 session_kind 9"];
      }
    }