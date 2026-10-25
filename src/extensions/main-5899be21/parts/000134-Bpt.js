class Bpt extends $2 {
      constructor(t) {
        super(), this.allowed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bpt, t, r);
      }
      static $() {
        return ["UserAgentStoreSkillsSyncSettings|1 allowed 8"];
      }
    }
    class qpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qpt, t, r);
      }
      static $() {
        return ["GetEffectiveUserAgentStoreSkillsSettingsRequest"];
      }
    }
    class bpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.disabledByTeamAdmin = !1, this.disabledByPrivacyMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bpt, t, r);
      }
      static $() {
        return ["GetEffectiveUserAgentStoreSkillsSettingsResponse|1 enabled 8|2 disabled_by_team_admin 8|3 disabled_by_privacy_mode 8"];
      }
    }
    class vpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vpt, t, r);
      }
      static $() {
        return ["UpdateUserAgentStoreSkillsSettingsRequest|1 enabled 8"];
      }
    }
    class kpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kpt, t, r);
      }
      static $() {
        return ["UpdateUserAgentStoreSkillsSettingsResponse"];
      }
    }
    class Ppt extends $2 {
      constructor(t) {
        super(), this.verificationEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ppt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ppt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ppt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ppt, t, r);
      }
      static $() {
        return ["ExtensionSigningSettings|1 verification_enabled 8"];
      }
    }
    class Ipt extends $2 {
      constructor(t) {
        super(), this.cooldownHours = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ipt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ipt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ipt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ipt, t, r);
      }
      static $() {
        return ["ExtensionInstallCooldownSettings|1 cooldown_hours 5"];
      }
    }
    class Tpt extends $2 {
      constructor(t) {
        super(), this.disableAttribution = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tpt, t, r);
      }
      static $() {
        return ["AttributionControls|1 disable_attribution 8"];
      }
    }
    class xpt extends $2 {
      constructor(t) {
        super(), this.modelId = "", this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xpt, t, r);
      }
      static $() {
        return ["TeamAdminModelRef|1 model_id 9|2 parameters #0*", Ept];
      }
    }
    class Ept extends $2 {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ept().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ept().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ept().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ept, t, r);
      }
      static $() {
        return ["TeamAdminModelRef.ModelParameterValue|1 id 9|2 value 9"];
      }
    }
    class Rpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rpt, t, r);
      }
      static $() {
        return ["TeamAdminNewChatModelResetRule|1 source_model #0|2 target_model #0", xpt];
      }
    }
    class Cpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cpt, t, r);
      }
      static $() {
        return ["TeamAdminNewChatModelResetSettings|1 enabled 8|2 rules #0*", Rpt];
      }
    }
    class Upt extends $2 {
      constructor(t) {
        super(), this.permissionCeiling = _4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Upt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Upt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Upt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Upt, t, r);
      }
      static $() {
        return ["LocalToolControls|1 permission_ceiling #0", _4];
      }
    }
    class Apt extends $2 {
      constructor(t) {
        super(), this.egressMode = y4.UNSPECIFIED, this.allowlist = [], this.locked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Apt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Apt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Apt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Apt, t, r);
      }
      static $() {
        return ["SandNetworkControls|1 egress_mode #0|2 allowlist 9*|3 locked 8", y4];
      }
    }
    class Opt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Opt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Opt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Opt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Opt, t, r);
      }
      static $() {
        return ["SandActionAuditSettings|1 enabled 8?"];
      }
    }
    class Npt extends $2 {
      constructor(t) {
        super(), this.allowInstructions = [], this.blockInstructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Npt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Npt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Npt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Npt, t, r);
      }
      static $() {
        return ["SandAutoReviewControls|1 enforce_enabled 8?|2 allow_instructions 9*|3 block_instructions 9*|4 update_instructions 8?"];
      }
    }
    class Mpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mpt, t, r);
      }
      static $() {
        return ["SandLocalEgressControls|1 allowed 8?"];
      }
    }
    class $pt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $pt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $pt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $pt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($pt, t, r);
      }
      static $() {
        return ["SandShareBotExportSettings|1 policy 9?"];
      }
    }
    class Dpt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dpt, t, r);
      }
      static $() {
        return ["GetTeamSandShareBotExportSettingsRequest|1 team_id 5"];
      }
    }
    class Fpt extends $2 {
      constructor(t) {
        super(), this.effectivePolicy = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fpt, t, r);
      }
      static $() {
        return ["GetTeamSandShareBotExportSettingsResponse|1 settings #0|2 effective_policy 9", $pt];
      }
    }
    class Lpt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.policy = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lpt, t, r);
      }
      static $() {
        return ["UpdateTeamSandShareBotExportSettingsRequest|1 team_id 5|2 policy 9"];
      }
    }
    class Gpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gpt, t, r);
      }
      static $() {
        return ["UpdateTeamSandShareBotExportSettingsResponse"];
      }
    }
    class zpt extends $2 {
      constructor(t) {
        super(), this.allowInstructions = [], this.blockInstructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zpt, t, r);
      }
      static $() {
        return ["GrokBotAutoReviewRules|1 allow_instructions 9*|2 block_instructions 9*"];
      }
    }
    class Kpt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kpt, t, r);
      }
      static $() {
        return ["UpdateTeamGrokBotCapabilitiesRequest|1 team_id 5|2 action_recording 8?|3 enforce_auto_review 8?|4 auto_review_rules #0|5 local_execution_ceiling #1?|6 local_egress_allowed 8?|7 agent_email_allowed 8?|8 box_sudo_disallowed 8?|9 cloud_agent_secret_forwarding_allowed 8?|10 meetings_allowed 8?|11 pages_team_sharing_allowed 8?", zpt, _4];
      }
    }
    class jpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jpt, t, r);
      }
      static $() {
        return ["UpdateTeamGrokBotCapabilitiesResponse"];
      }
    }
    class Vpt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.minimumHibernationDays = 0, this.deletesFiles = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vpt, t, r);
      }
      static $() {
        return ["SandHibernatedOwnerVmTerminationSettings|1 enabled 8|2 minimum_hibernation_days 5|3 deletes_files 8"];
      }
    }
    class Hpt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hpt, t, r);
      }
      static $() {
        return ["GetTeamSandHibernatedOwnerVmTerminationSettingsRequest|1 team_id 5"];
      }
    }
    class Wpt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wpt, t, r);
      }
      static $() {
        return ["GetTeamSandHibernatedOwnerVmTerminationSettingsResponse|1 settings #0", Vpt];
      }
    }
    class Qpt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.enabled = !1, this.acknowledged = !1, this.acknowledgedFileDeletion = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qpt, t, r);
      }
      static $() {
        return ["UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest|1 team_id 5|2 enabled 8|3 acknowledged 8|4 acknowledged_file_deletion 8"];
      }
    }
    class Ypt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ypt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ypt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ypt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ypt, t, r);
      }
      static $() {
        return ["UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse|1 settings #0", Vpt];
      }
    }
    class Xpt extends $2 {
      constructor(t) {
        super(), this.allTeam = !1, this.groupIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xpt, t, r);
      }
      static $() {
        return ["TeamGrokBotDefaultAudience|1 all_team 8|2 group_ids 3*"];
      }
    }
    class Zpt extends $2 {
      constructor(t) {
        super(), this.agentId = "", this.name = "", this.description = "", this.avatarShape = "", this.avatarColor = "", this.ownerDisplayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zpt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zpt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zpt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zpt, t, r);
      }
      static $() {
        return ["TeamGrokBotDefaultAgent|1 agent_id 9|2 name 9|3 description 9|4 avatar_url 9?|5 avatar_shape 9|6 avatar_color 9|7 owner_display_name 9|8 audience #0", Xpt];
      }
    }
    class tht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pageToken = "", this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tht, t, r);
      }
      static $() {
        return ["ListTeamGrokBotDefaultAgentsRequest|1 team_id 5|2 page_size 5?|3 page_token 9|4 query 9"];
      }
    }
    class rht extends $2 {
      constructor(t) {
        super(), this.agents = [], this.nextPageToken = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rht, t, r);
      }
      static $() {
        return ["ListTeamGrokBotDefaultAgentsResponse|1 agents #0*|2 next_page_token 9|3 enabled 8", Zpt];
      }
    }
    class eht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eht, t, r);
      }
      static $() {
        return ["SetTeamGrokBotDefaultAudienceRequest|1 team_id 5|2 agent_id 9|3 audience #0", Xpt];
      }
    }
    class nht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nht, t, r);
      }
      static $() {
        return ["SetTeamGrokBotDefaultAudienceResponse|1 audience #0", Xpt];
      }
    }
    class sht extends $2 {
      constructor(t) {
        super(), this.agentId = "", this.creatorUserId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sht, t, r);
      }
      static $() {
        return ["TeamGrokBotAgentAccess|1 agent_id 9|2 state #0|3 creator_user_id 5", T2];
      }
    }
    class iht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.agentIds = [], this.listsCrossTierPrincipals = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iht, t, r);
      }
      static $() {
        return ["ListTeamGrokBotAgentAccessRequest|1 team_id 5|2 agent_ids 9*|3 lists_cross_tier_principals 8"];
      }
    }
    class oht extends $2 {
      constructor(t) {
        super(), this.agents = [], this.enabled = !1, this.settingUpAgentIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oht, t, r);
      }
      static $() {
        return ["ListTeamGrokBotAgentAccessResponse|1 agents #0*|2 enabled 8|3 setting_up_agent_ids 9*", sht];
      }
    }
    class aht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aht, t, r);
      }
      static $() {
        return ["SetTeamGrokBotAgentAccessRequest|1 team_id 5|2 agent_id 9|3 update #0", x2];
      }
    }
    class uht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uht, t, r);
      }
      static $() {
        return ["SetTeamGrokBotAgentAccessResponse|1 access #0", sht];
      }
    }
    class cht extends $2 {
      constructor(t) {
        super(), this.allowedUserIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cht, t, r);
      }
      static $() {
        return ["GlassSettings|1 allowed_user_ids 5*|2 allow_all_team_members 8?"];
      }
    }
    class lht extends $2 {
      constructor(t) {
        super(), this.allowedValues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lht, t, r);
      }
      static $() {
        return ["ModelAllowlistParameterRestriction|1 allowed_values 9*"];
      }
    }
    class mht extends $2 {
      constructor(t) {
        super(), this.grantedValues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mht, t, r);
      }
      static $() {
        return ["ModelAllowlistParameterGrant|1 granted_values 9*"];
      }
    }
    class dht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.parameterRestrictions = {}, this.parameterGrants = {}, this.defaultParameterValues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dht, t, r);
      }
      static $() {
        return ["ModelAllowlistModelEntry|1 enabled 8|2 parameter_restrictions 9,#0|3 parameter_grants 9,#1|4 default_parameter_values #2*", lht, mht, Ept];
      }
    }
    class fht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.models = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fht, t, r);
      }
      static $() {
        return ["ModelAllowlistProviderEntry|1 enabled 8|2 models 9,#0", dht];
      }
    }
    class pht extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.models = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pht, t, r);
      }
      static $() {
        return ["ModelAllowlistByokEntry|1 enabled 8|2 models 9*"];
      }
    }
    class hht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hht, t, r);
      }
      static $() {
        return ["ModelAllowlistByok|1 openai #0?|2 anthropic #0?|3 google #0?|4 azure #0?|5 bedrock #0?", pht];
      }
    }
    class ght extends $2 {
      constructor(t) {
        super(), this.newProviderDefault = _ht.UNSPECIFIED, this.newModelDefault = _ht.UNSPECIFIED, this.providers = {}, this.firstPartyPendingModels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ght().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ght().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ght().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ght, t, r);
      }
      static $() {
        return ["ModelAllowlist|1 new_provider_default #0|2 new_model_default #0|3 providers 9,#1|4 byok #2?|5 new_model_default_enabled_at 3?|6 new_first_party_model_default #3?|7 can_set_first_party_default_manually 8?|8 new_first_party_model_default_enabled_at 3?|9 first_party_pending_models #4*", _ht, fht, hht, yht, wht];
      }
    }
    var _ht = (0, u.QT)(a.proto3, M2, "ModelAllowlist.DefaultBehavior", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1),
      yht = (0, u.QT)(a.proto3, M2, "ModelAllowlist.FirstPartyModelDefault", [[0, "UNSPECIFIED"], [1, "IMMEDIATELY"], [2, "AFTER_7_DAYS"], [3, "MANUALLY"]], 1);
    class wht extends $2 {
      constructor(t) {
        super(), this.mcid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wht, t, r);
      }
      static $() {
        return ["FirstPartyPendingModel|1 mcid 9|2 enables_at 3?"];
      }
    }
    class Jht extends $2 {
      constructor(t) {
        super(), this.configured = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jht, t, r);
      }
      static $() {
        return ["LlmGatewayTeamCredentialStatus|1 configured 8"];
      }
    }
    class Sht extends $2 {
      constructor(t) {
        super(), this.configured = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sht, t, r);
      }
      static $() {
        return ["TeamLlmGatewayCredentialStatus|1 configured 8|2 credential_version 5?|3 updated_at_epoch_millis 3?"];
      }
    }
    class Bht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bht, t, r);
      }
      static $() {
        return ["GetTeamLlmGatewayCredentialStatusRequest|1 team_id 5"];
      }
    }
    class qht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qht, t, r);
      }
      static $() {
        return ["GetTeamLlmGatewayCredentialStatusResponse|1 status #0", Sht];
      }
    }
    class bht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.credential = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bht, t, r);
      }
      static $() {
        return ["SetTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
      }
    }
    class vht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vht, t, r);
      }
      static $() {
        return ["SetTeamLlmGatewayCredentialResponse|1 status #0", Sht];
      }
    }
    class kht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.credential = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kht, t, r);
      }
      static $() {
        return ["ReplaceTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
      }
    }
    class Pht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pht, t, r);
      }
      static $() {
        return ["ReplaceTeamLlmGatewayCredentialResponse|1 status #0", Sht];
      }
    }
    class Iht extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iht, t, r);
      }
      static $() {
        return ["ClearTeamLlmGatewayCredentialRequest|1 team_id 5"];
      }
    }
    class Tht extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tht, t, r);
      }
      static $() {
        return ["ClearTeamLlmGatewayCredentialResponse|1 status #0", Sht];
      }
    }