class hv extends T {
        constructor(e) {
          super(), this.enabled = !1, this.disabledByTeamAdmin = !1, this.disabledByPrivacyMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hv, e, t);
        }
        static $() {
          return ["GetEffectiveUserAgentStoreSkillsSettingsResponse|1 enabled 8|2 disabled_by_team_admin 8|3 disabled_by_privacy_mode 8"];
        }
      }
      class fv extends T {
        constructor(e) {
          super(), this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fv, e, t);
        }
        static $() {
          return ["UpdateUserAgentStoreSkillsSettingsRequest|1 enabled 8"];
        }
      }
      class gv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gv, e, t);
        }
        static $() {
          return ["UpdateUserAgentStoreSkillsSettingsResponse"];
        }
      }
      class yv extends T {
        constructor(e) {
          super(), this.verificationEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yv, e, t);
        }
        static $() {
          return ["ExtensionSigningSettings|1 verification_enabled 8"];
        }
      }
      class wv extends T {
        constructor(e) {
          super(), this.cooldownHours = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wv, e, t);
        }
        static $() {
          return ["ExtensionInstallCooldownSettings|1 cooldown_hours 5"];
        }
      }
      class vv extends T {
        constructor(e) {
          super(), this.disableAttribution = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vv, e, t);
        }
        static $() {
          return ["AttributionControls|1 disable_attribution 8"];
        }
      }
      class _v extends T {
        constructor(e) {
          super(), this.modelId = "", this.parameters = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_v, e, t);
        }
        static $() {
          return ["TeamAdminModelRef|1 model_id 9|2 parameters #0*", bv];
        }
      }
      class bv extends T {
        constructor(e) {
          super(), this.id = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bv, e, t);
        }
        static $() {
          return ["TeamAdminModelRef.ModelParameterValue|1 id 9|2 value 9"];
        }
      }
      class Sv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sv, e, t);
        }
        static $() {
          return ["TeamAdminNewChatModelResetRule|1 source_model #0|2 target_model #0", _v];
        }
      }
      class kv extends T {
        constructor(e) {
          super(), this.enabled = !1, this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kv, e, t);
        }
        static $() {
          return ["TeamAdminNewChatModelResetSettings|1 enabled 8|2 rules #0*", Sv];
        }
      }
      class Iv extends T {
        constructor(e) {
          super(), this.permissionCeiling = it.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iv, e, t);
        }
        static $() {
          return ["LocalToolControls|1 permission_ceiling #0", it];
        }
      }
      class xv extends T {
        constructor(e) {
          super(), this.egressMode = at.UNSPECIFIED, this.allowlist = [], this.locked = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xv, e, t);
        }
        static $() {
          return ["SandNetworkControls|1 egress_mode #0|2 allowlist 9*|3 locked 8", at];
        }
      }
      class Ev extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ev().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ev().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ev().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ev, e, t);
        }
        static $() {
          return ["SandActionAuditSettings|1 enabled 8?"];
        }
      }
      class Cv extends T {
        constructor(e) {
          super(), this.allowInstructions = [], this.blockInstructions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cv, e, t);
        }
        static $() {
          return ["SandAutoReviewControls|1 enforce_enabled 8?|2 allow_instructions 9*|3 block_instructions 9*|4 update_instructions 8?"];
        }
      }
      class Tv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tv, e, t);
        }
        static $() {
          return ["SandLocalEgressControls|1 allowed 8?"];
        }
      }
      class Pv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pv, e, t);
        }
        static $() {
          return ["SandShareBotExportSettings|1 policy 9?"];
        }
      }
      class Av extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Av().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Av().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Av().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Av, e, t);
        }
        static $() {
          return ["GetTeamSandShareBotExportSettingsRequest|1 team_id 5"];
        }
      }
      class Jv extends T {
        constructor(e) {
          super(), this.effectivePolicy = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jv, e, t);
        }
        static $() {
          return ["GetTeamSandShareBotExportSettingsResponse|1 settings #0|2 effective_policy 9", Pv];
        }
      }
      class Rv extends T {
        constructor(e) {
          super(), this.teamId = 0, this.policy = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rv, e, t);
        }
        static $() {
          return ["UpdateTeamSandShareBotExportSettingsRequest|1 team_id 5|2 policy 9"];
        }
      }
      class Bv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bv, e, t);
        }
        static $() {
          return ["UpdateTeamSandShareBotExportSettingsResponse"];
        }
      }
      class Mv extends T {
        constructor(e) {
          super(), this.allowInstructions = [], this.blockInstructions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mv, e, t);
        }
        static $() {
          return ["GrokBotAutoReviewRules|1 allow_instructions 9*|2 block_instructions 9*"];
        }
      }
      class qv extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qv, e, t);
        }
        static $() {
          return ["UpdateTeamGrokBotCapabilitiesRequest|1 team_id 5|2 action_recording 8?|3 enforce_auto_review 8?|4 auto_review_rules #0|5 local_execution_ceiling #1?|6 local_egress_allowed 8?|7 agent_email_allowed 8?|8 box_sudo_disallowed 8?|9 cloud_agent_secret_forwarding_allowed 8?|10 meetings_allowed 8?|11 pages_team_sharing_allowed 8?", Mv, it];
        }
      }
      class Ov extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ov().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ov().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ov().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ov, e, t);
        }
        static $() {
          return ["UpdateTeamGrokBotCapabilitiesResponse"];
        }
      }
      class Dv extends T {
        constructor(e) {
          super(), this.enabled = !1, this.minimumHibernationDays = 0, this.deletesFiles = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dv, e, t);
        }
        static $() {
          return ["SandHibernatedOwnerVmTerminationSettings|1 enabled 8|2 minimum_hibernation_days 5|3 deletes_files 8"];
        }
      }
      class Nv extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nv, e, t);
        }
        static $() {
          return ["GetTeamSandHibernatedOwnerVmTerminationSettingsRequest|1 team_id 5"];
        }
      }
      class Uv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uv, e, t);
        }
        static $() {
          return ["GetTeamSandHibernatedOwnerVmTerminationSettingsResponse|1 settings #0", Dv];
        }
      }
      class Fv extends T {
        constructor(e) {
          super(), this.teamId = 0, this.enabled = !1, this.acknowledged = !1, this.acknowledgedFileDeletion = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fv, e, t);
        }
        static $() {
          return ["UpdateTeamSandHibernatedOwnerVmTerminationSettingsRequest|1 team_id 5|2 enabled 8|3 acknowledged 8|4 acknowledged_file_deletion 8"];
        }
      }
      class $v extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($v, e, t);
        }
        static $() {
          return ["UpdateTeamSandHibernatedOwnerVmTerminationSettingsResponse|1 settings #0", Dv];
        }
      }
      class Lv extends T {
        constructor(e) {
          super(), this.allTeam = !1, this.groupIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lv, e, t);
        }
        static $() {
          return ["TeamGrokBotDefaultAudience|1 all_team 8|2 group_ids 3*"];
        }
      }
      class jv extends T {
        constructor(e) {
          super(), this.agentId = "", this.name = "", this.description = "", this.avatarShape = "", this.avatarColor = "", this.ownerDisplayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jv, e, t);
        }
        static $() {
          return ["TeamGrokBotDefaultAgent|1 agent_id 9|2 name 9|3 description 9|4 avatar_url 9?|5 avatar_shape 9|6 avatar_color 9|7 owner_display_name 9|8 audience #0", Lv];
        }
      }
      class Gv extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pageToken = "", this.query = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gv, e, t);
        }
        static $() {
          return ["ListTeamGrokBotDefaultAgentsRequest|1 team_id 5|2 page_size 5?|3 page_token 9|4 query 9"];
        }
      }
      class zv extends T {
        constructor(e) {
          super(), this.agents = [], this.nextPageToken = "", this.enabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zv, e, t);
        }
        static $() {
          return ["ListTeamGrokBotDefaultAgentsResponse|1 agents #0*|2 next_page_token 9|3 enabled 8", jv];
        }
      }
      class Hv extends T {
        constructor(e) {
          super(), this.teamId = 0, this.agentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hv, e, t);
        }
        static $() {
          return ["SetTeamGrokBotDefaultAudienceRequest|1 team_id 5|2 agent_id 9|3 audience #0", Lv];
        }
      }
      class Wv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wv, e, t);
        }
        static $() {
          return ["SetTeamGrokBotDefaultAudienceResponse|1 audience #0", Lv];
        }
      }
      class Kv extends T {
        constructor(e) {
          super(), this.agentId = "", this.creatorUserId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kv, e, t);
        }
        static $() {
          return ["TeamGrokBotAgentAccess|1 agent_id 9|2 state #0|3 creator_user_id 5", w];
        }
      }
      class Vv extends T {
        constructor(e) {
          super(), this.teamId = 0, this.agentIds = [], this.listsCrossTierPrincipals = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vv, e, t);
        }
        static $() {
          return ["ListTeamGrokBotAgentAccessRequest|1 team_id 5|2 agent_ids 9*|3 lists_cross_tier_principals 8"];
        }
      }
      class Yv extends T {
        constructor(e) {
          super(), this.agents = [], this.enabled = !1, this.settingUpAgentIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yv, e, t);
        }
        static $() {
          return ["ListTeamGrokBotAgentAccessResponse|1 agents #0*|2 enabled 8|3 setting_up_agent_ids 9*", Kv];
        }
      }
      class Zv extends T {
        constructor(e) {
          super(), this.teamId = 0, this.agentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zv, e, t);
        }
        static $() {
          return ["SetTeamGrokBotAgentAccessRequest|1 team_id 5|2 agent_id 9|3 update #0", v];
        }
      }
      class Qv extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qv, e, t);
        }
        static $() {
          return ["SetTeamGrokBotAgentAccessResponse|1 access #0", Kv];
        }
      }
      class Xv extends T {
        constructor(e) {
          super(), this.allowedUserIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xv().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xv().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xv().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xv, e, t);
        }
        static $() {
          return ["GlassSettings|1 allowed_user_ids 5*|2 allow_all_team_members 8?"];
        }
      }
      class e_ extends T {
        constructor(e) {
          super(), this.allowedValues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new e_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new e_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new e_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(e_, e, t);
        }
        static $() {
          return ["ModelAllowlistParameterRestriction|1 allowed_values 9*"];
        }
      }
      class t_ extends T {
        constructor(e) {
          super(), this.grantedValues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new t_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new t_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new t_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(t_, e, t);
        }
        static $() {
          return ["ModelAllowlistParameterGrant|1 granted_values 9*"];
        }
      }
      class r_ extends T {
        constructor(e) {
          super(), this.enabled = !1, this.parameterRestrictions = {}, this.parameterGrants = {}, this.defaultParameterValues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new r_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new r_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new r_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(r_, e, t);
        }
        static $() {
          return ["ModelAllowlistModelEntry|1 enabled 8|2 parameter_restrictions 9,#0|3 parameter_grants 9,#1|4 default_parameter_values #2*", e_, t_, bv];
        }
      }
      class n_ extends T {
        constructor(e) {
          super(), this.enabled = !1, this.models = {}, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new n_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new n_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new n_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(n_, e, t);
        }
        static $() {
          return ["ModelAllowlistProviderEntry|1 enabled 8|2 models 9,#0", r_];
        }
      }
      class s_ extends T {
        constructor(e) {
          super(), this.enabled = !1, this.models = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new s_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new s_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new s_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(s_, e, t);
        }
        static $() {
          return ["ModelAllowlistByokEntry|1 enabled 8|2 models 9*"];
        }
      }
      class o_ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new o_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new o_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new o_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(o_, e, t);
        }
        static $() {
          return ["ModelAllowlistByok|1 openai #0?|2 anthropic #0?|3 google #0?|4 azure #0?|5 bedrock #0?", s_];
        }
      }
      class i_ extends T {
        constructor(e) {
          super(), this.newProviderDefault = a_.UNSPECIFIED, this.newModelDefault = a_.UNSPECIFIED, this.providers = {}, this.firstPartyPendingModels = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i_, e, t);
        }
        static $() {
          return ["ModelAllowlist|1 new_provider_default #0|2 new_model_default #0|3 providers 9,#1|4 byok #2?|5 new_model_default_enabled_at 3?|6 new_first_party_model_default #3?|7 can_set_first_party_default_manually 8?|8 new_first_party_model_default_enabled_at 3?|9 first_party_pending_models #4*", a_, n_, o_, c_, l_];
        }
      }
      var a_ = (0, d.QT)(n.proto3, C, "ModelAllowlist.DefaultBehavior", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1),
        c_ = (0, d.QT)(n.proto3, C, "ModelAllowlist.FirstPartyModelDefault", [[0, "UNSPECIFIED"], [1, "IMMEDIATELY"], [2, "AFTER_7_DAYS"], [3, "MANUALLY"]], 1);
      class l_ extends T {
        constructor(e) {
          super(), this.mcid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l_, e, t);
        }
        static $() {
          return ["FirstPartyPendingModel|1 mcid 9|2 enables_at 3?"];
        }
      }
      class u_ extends T {
        constructor(e) {
          super(), this.configured = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u_, e, t);
        }
        static $() {
          return ["LlmGatewayTeamCredentialStatus|1 configured 8"];
        }
      }
      class d_ extends T {
        constructor(e) {
          super(), this.configured = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d_, e, t);
        }
        static $() {
          return ["TeamLlmGatewayCredentialStatus|1 configured 8|2 credential_version 5?|3 updated_at_epoch_millis 3?"];
        }
      }
      class p_ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p_, e, t);
        }
        static $() {
          return ["GetTeamLlmGatewayCredentialStatusRequest|1 team_id 5"];
        }
      }
      class m_ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m_, e, t);
        }
        static $() {
          return ["GetTeamLlmGatewayCredentialStatusResponse|1 status #0", d_];
        }
      }
      class h_ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.credential = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h_, e, t);
        }
        static $() {
          return ["SetTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
        }
      }
      class f_ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f_, e, t);
        }
        static $() {
          return ["SetTeamLlmGatewayCredentialResponse|1 status #0", d_];
        }
      }
      class g_ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.credential = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g_, e, t);
        }
        static $() {
          return ["ReplaceTeamLlmGatewayCredentialRequest|1 team_id 5|2 credential 9"];
        }
      }
      class y_ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y_().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y_().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y_().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y_, e, t);
        }
        static $() {
          return ["ReplaceTeamLlmGatewayCredentialResponse|1 status #0", d_];
        }
      }