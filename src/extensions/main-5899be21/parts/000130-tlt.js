class tlt extends $2 {
      constructor(t) {
        super(), this.outcome = H5.UNSPECIFIED, this.reason = "", this.cursorOnlyEnterprise = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tlt, t, r);
      }
      static $() {
        return ["GrokAdminCallStatus|1 outcome #0|2 reason 9|3 cursor_only_enterprise 8", H5];
      }
    }
    class rlt extends $2 {
      constructor(t) {
        super(), this.enableFileUploads = !1, this.enableImageUploads = !1, this.enableWebSearch = !1, this.enableXSearch = !1, this.enableVoiceMode = !1, this.enableImagine = !1, this.enableImagineChat = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rlt, t, r);
      }
      static $() {
        return ["GrokAdminFeatureControls|1 enable_file_uploads 8|2 enable_image_uploads 8|3 enable_web_search 8|4 enable_x_search 8|5 enable_voice_mode 8|6 enable_imagine 8|7 enable_imagine_chat 8|8 enable_grok_chat 8?|9 enable_dictation 8?|10 enable_bots 8?"];
      }
    }
    class elt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new elt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new elt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new elt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(elt, t, r);
      }
      static $() {
        return ["GetGrokAdminFeatureControlsRequest|1 team_id 5"];
      }
    }
    class nlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nlt, t, r);
      }
      static $() {
        return ["GetGrokAdminFeatureControlsResponse|1 status #0|2 controls #1", tlt, rlt];
      }
    }
    class slt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.field = W5.UNSPECIFIED, this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new slt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new slt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new slt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(slt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminFeatureControlsRequest|1 team_id 5|2 field #0|3 enabled 8", W5];
      }
    }
    class ilt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ilt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ilt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ilt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ilt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminFeatureControlsResponse|1 status #0|2 controls #1", tlt, rlt];
      }
    }
    class olt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new olt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new olt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new olt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(olt, t, r);
      }
      static $() {
        return ["GetGrokUserDataControlsRequest"];
      }
    }
    class alt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new alt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new alt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new alt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(alt, t, r);
      }
      static $() {
        return ["UpdateGrokUserDataControlsRequest|1 exclude_from_training 8?|2 enable_memory 8?"];
      }
    }
    class ult extends $2 {
      constructor(t) {
        super(), this.status = Q5.UNSPECIFIED, this.excludeFromTrainingLocked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ult().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ult().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ult().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ult, t, r);
      }
      static $() {
        return ["GetGrokUserDataControlsResponse|1 status #0|2 exclude_from_training 8?|3 enable_memory 8?|4 exclude_from_training_locked 8", Q5];
      }
    }
    class clt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new clt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new clt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new clt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(clt, t, r);
      }
      static $() {
        return ["UpdateGrokUserDataControlsResponse|1 exclude_from_training 8?|2 enable_memory 8?"];
      }
    }
    class llt extends $2 {
      constructor(t) {
        super(), this.conversations = Y5.UNSPECIFIED, this.projects = X5.UNSPECIFIED, this.skills = Z5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new llt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new llt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new llt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(llt, t, r);
      }
      static $() {
        return ["GrokAdminSharingCeiling|1 conversations #0|2 projects #1|3 skills #2", Y5, X5, Z5];
      }
    }
    class mlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mlt, t, r);
      }
      static $() {
        return ["GetGrokAdminTeamSettingsRequest|1 team_id 5"];
      }
    }
    class dlt extends $2 {
      constructor(t) {
        super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = Y5.UNSPECIFIED, this.projectSharing = X5.UNSPECIFIED, this.skillSharing = Z5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dlt, t, r);
      }
      static $() {
        return ["GetGrokAdminTeamSettingsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 organization_ceiling #4", tlt, Y5, X5, Z5, llt];
      }
    }
    class flt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new flt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new flt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new flt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(flt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminTeamSettingsRequest|1 team_id 5|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8?|4 conversation_sharing #0?|5 project_sharing #1?|6 skill_sharing #2?", Y5, X5, Z5];
      }
    }
    class plt extends $2 {
      constructor(t) {
        super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = Y5.UNSPECIFIED, this.projectSharing = X5.UNSPECIFIED, this.skillSharing = Z5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new plt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new plt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new plt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(plt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminTeamSettingsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 organization_ceiling #4", tlt, Y5, X5, Z5, llt];
      }
    }
    class hlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hlt, t, r);
      }
      static $() {
        return ["GetGrokAdminOrganizationControlsRequest|1 team_id 5"];
      }
    }
    class glt extends $2 {
      constructor(t) {
        super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = Y5.UNSPECIFIED, this.projectSharing = X5.UNSPECIFIED, this.skillSharing = Z5.UNSPECIFIED, this.disableDictation = !1, this.disableBots = !1, this.disablePrivateChats = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new glt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new glt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new glt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(glt, t, r);
      }
      static $() {
        return ["GetGrokAdminOrganizationControlsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 disable_dictation 8|8 disable_bots 8|9 disable_private_chats 8", tlt, Y5, X5, Z5];
      }
    }
    class _lt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.retention = t4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _lt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _lt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _lt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_lt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminOrganizationControlsRequest|1 team_id 5|2 retention #0|3 conversations_retention_period_days 5?|4 conversation_sharing #1?|5 project_sharing #2?|6 skill_sharing #3?|7 disable_dictation 8?|8 disable_bots 8?|9 disable_private_chats 8?", t4, Y5, X5, Z5];
      }
    }
    class ylt extends $2 {
      constructor(t) {
        super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = Y5.UNSPECIFIED, this.projectSharing = X5.UNSPECIFIED, this.skillSharing = Z5.UNSPECIFIED, this.disableDictation = !1, this.disableBots = !1, this.disablePrivateChats = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ylt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ylt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ylt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ylt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminOrganizationControlsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 disable_dictation 8|8 disable_bots 8|9 disable_private_chats 8", tlt, Y5, X5, Z5];
      }
    }
    class wlt extends $2 {
      constructor(t) {
        super(), this.guardrailId = "", this.guardrailName = "", this.guardrailContent = "", this.isActive = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wlt, t, r);
      }
      static $() {
        return ["GrokAdminGuardrail|1 guardrail_id 9|2 guardrail_name 9|3 guardrail_description 9?|4 guardrail_content 9|5 is_active 8"];
      }
    }
    class Jlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jlt, t, r);
      }
      static $() {
        return ["ListGrokAdminGuardrailsRequest|1 team_id 5"];
      }
    }
    class Slt extends $2 {
      constructor(t) {
        super(), this.guardrails = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Slt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Slt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Slt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Slt, t, r);
      }
      static $() {
        return ["ListGrokAdminGuardrailsResponse|1 status #0|2 guardrails #1*", tlt, wlt];
      }
    }
    class Blt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.guardrailId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Blt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Blt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Blt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Blt, t, r);
      }
      static $() {
        return ["GetGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
      }
    }
    class qlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qlt, t, r);
      }
      static $() {
        return ["GetGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", tlt, wlt];
      }
    }
    class blt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.guardrailName = "", this.guardrailDescription = "", this.guardrailContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new blt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new blt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new blt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(blt, t, r);
      }
      static $() {
        return ["CreateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_name 9|3 guardrail_description 9|4 guardrail_content 9"];
      }
    }
    class vlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vlt, t, r);
      }
      static $() {
        return ["CreateGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", tlt, wlt];
      }
    }
    class klt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.guardrailId = "", this.guardrailName = "", this.guardrailDescription = "", this.guardrailContent = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new klt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new klt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new klt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(klt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9|3 guardrail_name 9|4 guardrail_description 9|5 guardrail_content 9"];
      }
    }
    class Plt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Plt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Plt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Plt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Plt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", tlt, wlt];
      }
    }
    class Ilt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.guardrailId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ilt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ilt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ilt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ilt, t, r);
      }
      static $() {
        return ["RemoveGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
      }
    }
    class Tlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tlt, t, r);
      }
      static $() {
        return ["RemoveGrokAdminGuardrailResponse|1 status #0", tlt];
      }
    }
    class xlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.guardrailId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xlt, t, r);
      }
      static $() {
        return ["SetGrokAdminGuardrailActiveRequest|1 team_id 5|2 guardrail_id 9"];
      }
    }
    class Elt extends $2 {
      constructor(t) {
        super(), this.guardrails = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Elt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Elt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Elt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Elt, t, r);
      }
      static $() {
        return ["SetGrokAdminGuardrailActiveResponse|1 status #0|2 guardrails #1*", tlt, wlt];
      }
    }
    class Rlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.guardrailId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rlt, t, r);
      }
      static $() {
        return ["DeactivateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
      }
    }
    class Clt extends $2 {
      constructor(t) {
        super(), this.guardrails = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Clt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Clt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Clt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Clt, t, r);
      }
      static $() {
        return ["DeactivateGrokAdminGuardrailResponse|1 status #0|2 guardrails #1*", tlt, wlt];
      }
    }
    class Ult extends $2 {
      constructor(t) {
        super(), this.hasBlocklist = !1, this.entryCount = a.protoInt64.zero, this.fileName = "", this.version = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ult().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ult().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ult().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ult, t, r);
      }
      static $() {
        return ["GrokAdminBlockedUrlInfo|1 has_blocklist 8|2 entry_count 3|3 uploaded_at 3?|4 file_name 9|5 version 5"];
      }
    }
    class Alt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Alt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Alt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Alt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Alt, t, r);
      }
      static $() {
        return ["GetGrokAdminBlockedUrlsRequest|1 team_id 5"];
      }
    }
    class Olt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Olt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Olt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Olt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Olt, t, r);
      }
      static $() {
        return ["GetGrokAdminBlockedUrlsResponse|1 status #0|2 info #1", tlt, Ult];
      }
    }
    class Nlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.fileName = "", this.content = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nlt, t, r);
      }
      static $() {
        return ["UploadGrokAdminBlockedUrlsRequest|1 team_id 5|2 file_name 9|3 content 12"];
      }
    }
    class Mlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mlt, t, r);
      }
      static $() {
        return ["UploadGrokAdminBlockedUrlsResponse|1 status #0|2 info #1", tlt, Ult];
      }
    }
    class $lt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $lt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $lt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $lt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($lt, t, r);
      }
      static $() {
        return ["DeleteGrokAdminBlockedUrlsRequest|1 team_id 5"];
      }
    }
    class Dlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dlt, t, r);
      }
      static $() {
        return ["DeleteGrokAdminBlockedUrlsResponse|1 status #0", tlt];
      }
    }
    class Flt extends $2 {
      constructor(t) {
        super(), this.id = "", this.promptText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Flt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Flt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Flt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Flt, t, r);
      }
      static $() {
        return ["GrokAdminOnboardingPrompt|1 id 9|2 prompt_text 9|3 source 9?|4 connector_id 9?"];
      }
    }
    class Llt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Llt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Llt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Llt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Llt, t, r);
      }
      static $() {
        return ["ListGrokAdminOnboardingPromptsRequest|1 team_id 5"];
      }
    }
    class Glt extends $2 {
      constructor(t) {
        super(), this.prompts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Glt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Glt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Glt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Glt, t, r);
      }
      static $() {
        return ["ListGrokAdminOnboardingPromptsResponse|1 status #0|2 prompts #1*", tlt, Flt];
      }
    }
    class zlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.promptText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zlt, t, r);
      }
      static $() {
        return ["CreateGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_text 9|3 source 9?|4 connector_id 9?"];
      }
    }
    class Klt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Klt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Klt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Klt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Klt, t, r);
      }
      static $() {
        return ["CreateGrokAdminOnboardingPromptResponse|1 status #0|2 prompt #1", tlt, Flt];
      }
    }
    class jlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.promptId = "", this.promptText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jlt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_id 9|3 prompt_text 9|4 source 9?|5 connector_id 9?"];
      }
    }
    class Vlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vlt, t, r);
      }
      static $() {
        return ["UpdateGrokAdminOnboardingPromptResponse|1 status #0|2 prompt #1", tlt, Flt];
      }
    }
    class Hlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.promptId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hlt, t, r);
      }
      static $() {
        return ["DeleteGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_id 9"];
      }
    }
    class Wlt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wlt, t, r);
      }
      static $() {
        return ["DeleteGrokAdminOnboardingPromptResponse|1 status #0", tlt];
      }
    }
    class Qlt extends $2 {
      constructor(t) {
        super(), this.apiKeyId = "", this.maskedKey = "", this.name = "", this.acls = [], this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qlt, t, r);
      }
      static $() {
        return ["XaiManagementApiKey|1 api_key_id 9|2 masked_key 9|3 name 9|4 acls 9*|5 created_at 3|6 updated_at 3"];
      }
    }
    class Ylt extends $2 {
      constructor(t) {
        super(), this.acl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ylt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ylt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ylt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ylt, t, r);
      }
      static $() {
        return ["XaiManagementApiKeyEndpointAcl|1 acl 9|2 description 9?"];
      }
    }
    class Xlt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xlt, t, r);
      }
      static $() {
        return ["ListXaiManagementApiKeysRequest|1 team_id 5"];
      }
    }
    class Zlt extends $2 {
      constructor(t) {
        super(), this.apiKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zlt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zlt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zlt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zlt, t, r);
      }
      static $() {
        return ["ListXaiManagementApiKeysResponse|1 api_keys #0*|2 team_linked 8?", Qlt];
      }
    }
    class tmt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.acls = [], this.ipRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tmt, t, r);
      }
      static $() {
        return ["CreateXaiManagementApiKeyRequest|1 team_id 5|2 name 9|3 acls 9*|4 ip_ranges 9*"];
      }
    }
    class rmt extends $2 {
      constructor(t) {
        super(), this.apiKey = "", this.apiKeyId = "", this.acls = [], this.ipRanges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rmt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rmt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rmt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rmt, t, r);
      }
      static $() {
        return ["CreateXaiManagementApiKeyResponse|1 api_key 9|2 api_key_id 9|3 acls 9*|4 ip_ranges 9*"];
      }
    }
    class emt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.apiKeyId = "", this.name = "", this.acls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new emt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new emt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new emt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(emt, t, r);
      }
      static $() {
        return ["UpdateXaiManagementApiKeyRequest|1 team_id 5|2 api_key_id 9|3 name 9|4 acls 9*"];
      }
    }