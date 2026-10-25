class tf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tf, e, t);
        }
        static $() {
          return ["UpdateGrokUserDataControlsResponse|1 exclude_from_training 8?|2 enable_memory 8?"];
        }
      }
      class rf extends R {
        constructor(e) {
          super(), this.conversations = je.UNSPECIFIED, this.projects = Ge.UNSPECIFIED, this.skills = ze.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rf, e, t);
        }
        static $() {
          return ["GrokAdminSharingCeiling|1 conversations #0|2 projects #1|3 skills #2", je, Ge, ze];
        }
      }
      class nf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nf, e, t);
        }
        static $() {
          return ["GetGrokAdminTeamSettingsRequest|1 team_id 5"];
        }
      }
      class sf extends R {
        constructor(e) {
          super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = je.UNSPECIFIED, this.projectSharing = Ge.UNSPECIFIED, this.skillSharing = ze.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sf, e, t);
        }
        static $() {
          return ["GetGrokAdminTeamSettingsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 organization_ceiling #4", Wh, je, Ge, ze, rf];
        }
      }
      class of extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new of().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new of().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new of().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(of, e, t);
        }
        static $() {
          return ["UpdateGrokAdminTeamSettingsRequest|1 team_id 5|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8?|4 conversation_sharing #0?|5 project_sharing #1?|6 skill_sharing #2?", je, Ge, ze];
        }
      }
      class af extends R {
        constructor(e) {
          super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = je.UNSPECIFIED, this.projectSharing = Ge.UNSPECIFIED, this.skillSharing = ze.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new af().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new af().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new af().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(af, e, t);
        }
        static $() {
          return ["UpdateGrokAdminTeamSettingsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 organization_ceiling #4", Wh, je, Ge, ze, rf];
        }
      }
      class cf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cf, e, t);
        }
        static $() {
          return ["GetGrokAdminOrganizationControlsRequest|1 team_id 5"];
        }
      }
      class lf extends R {
        constructor(e) {
          super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = je.UNSPECIFIED, this.projectSharing = Ge.UNSPECIFIED, this.skillSharing = ze.UNSPECIFIED, this.disableDictation = !1, this.disableBots = !1, this.disablePrivateChats = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lf, e, t);
        }
        static $() {
          return ["GetGrokAdminOrganizationControlsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 disable_dictation 8|8 disable_bots 8|9 disable_private_chats 8", Wh, je, Ge, ze];
        }
      }
      class uf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.retention = We.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uf, e, t);
        }
        static $() {
          return ["UpdateGrokAdminOrganizationControlsRequest|1 team_id 5|2 retention #0|3 conversations_retention_period_days 5?|4 conversation_sharing #1?|5 project_sharing #2?|6 skill_sharing #3?|7 disable_dictation 8?|8 disable_bots 8?|9 disable_private_chats 8?", We, je, Ge, ze];
        }
      }
      class df extends R {
        constructor(e) {
          super(), this.conversationsRetentionPeriodDisabled = !1, this.conversationSharing = je.UNSPECIFIED, this.projectSharing = Ge.UNSPECIFIED, this.skillSharing = ze.UNSPECIFIED, this.disableDictation = !1, this.disableBots = !1, this.disablePrivateChats = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new df().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new df().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new df().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(df, e, t);
        }
        static $() {
          return ["UpdateGrokAdminOrganizationControlsResponse|1 status #0|2 conversations_retention_period_days 5?|3 conversations_retention_period_disabled 8|4 conversation_sharing #1|5 project_sharing #2|6 skill_sharing #3|7 disable_dictation 8|8 disable_bots 8|9 disable_private_chats 8", Wh, je, Ge, ze];
        }
      }
      class pf extends R {
        constructor(e) {
          super(), this.guardrailId = "", this.guardrailName = "", this.guardrailContent = "", this.isActive = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pf, e, t);
        }
        static $() {
          return ["GrokAdminGuardrail|1 guardrail_id 9|2 guardrail_name 9|3 guardrail_description 9?|4 guardrail_content 9|5 is_active 8"];
        }
      }
      class mf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mf, e, t);
        }
        static $() {
          return ["ListGrokAdminGuardrailsRequest|1 team_id 5"];
        }
      }
      class hf extends R {
        constructor(e) {
          super(), this.guardrails = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hf, e, t);
        }
        static $() {
          return ["ListGrokAdminGuardrailsResponse|1 status #0|2 guardrails #1*", Wh, pf];
        }
      }
      class ff extends R {
        constructor(e) {
          super(), this.teamId = 0, this.guardrailId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ff().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ff().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ff().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ff, e, t);
        }
        static $() {
          return ["GetGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
        }
      }
      class gf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gf, e, t);
        }
        static $() {
          return ["GetGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", Wh, pf];
        }
      }
      class yf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.guardrailName = "", this.guardrailDescription = "", this.guardrailContent = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yf, e, t);
        }
        static $() {
          return ["CreateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_name 9|3 guardrail_description 9|4 guardrail_content 9"];
        }
      }
      class wf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wf, e, t);
        }
        static $() {
          return ["CreateGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", Wh, pf];
        }
      }
      class vf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.guardrailId = "", this.guardrailName = "", this.guardrailDescription = "", this.guardrailContent = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vf, e, t);
        }
        static $() {
          return ["UpdateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9|3 guardrail_name 9|4 guardrail_description 9|5 guardrail_content 9"];
        }
      }
      class _f extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_f, e, t);
        }
        static $() {
          return ["UpdateGrokAdminGuardrailResponse|1 status #0|2 guardrail #1", Wh, pf];
        }
      }
      class bf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.guardrailId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bf, e, t);
        }
        static $() {
          return ["RemoveGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
        }
      }
      class Sf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sf, e, t);
        }
        static $() {
          return ["RemoveGrokAdminGuardrailResponse|1 status #0", Wh];
        }
      }
      class kf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.guardrailId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kf, e, t);
        }
        static $() {
          return ["SetGrokAdminGuardrailActiveRequest|1 team_id 5|2 guardrail_id 9"];
        }
      }
      class xf extends R {
        constructor(e) {
          super(), this.guardrails = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xf, e, t);
        }
        static $() {
          return ["SetGrokAdminGuardrailActiveResponse|1 status #0|2 guardrails #1*", Wh, pf];
        }
      }
      class Ef extends R {
        constructor(e) {
          super(), this.teamId = 0, this.guardrailId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ef().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ef().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ef().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ef, e, t);
        }
        static $() {
          return ["DeactivateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
        }
      }
      class If extends R {
        constructor(e) {
          super(), this.guardrails = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new If().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new If().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new If().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(If, e, t);
        }
        static $() {
          return ["DeactivateGrokAdminGuardrailResponse|1 status #0|2 guardrails #1*", Wh, pf];
        }
      }
      class Tf extends R {
        constructor(e) {
          super(), this.hasBlocklist = !1, this.entryCount = n.protoInt64.zero, this.fileName = "", this.version = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tf, e, t);
        }
        static $() {
          return ["GrokAdminBlockedUrlInfo|1 has_blocklist 8|2 entry_count 3|3 uploaded_at 3?|4 file_name 9|5 version 5"];
        }
      }
      class Cf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cf, e, t);
        }
        static $() {
          return ["GetGrokAdminBlockedUrlsRequest|1 team_id 5"];
        }
      }
      class Pf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pf, e, t);
        }
        static $() {
          return ["GetGrokAdminBlockedUrlsResponse|1 status #0|2 info #1", Wh, Tf];
        }
      }
      class Af extends R {
        constructor(e) {
          super(), this.teamId = 0, this.fileName = "", this.content = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Af().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Af().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Af().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Af, e, t);
        }
        static $() {
          return ["UploadGrokAdminBlockedUrlsRequest|1 team_id 5|2 file_name 9|3 content 12"];
        }
      }
      class Rf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rf, e, t);
        }
        static $() {
          return ["UploadGrokAdminBlockedUrlsResponse|1 status #0|2 info #1", Wh, Tf];
        }
      }
      class Mf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mf, e, t);
        }
        static $() {
          return ["DeleteGrokAdminBlockedUrlsRequest|1 team_id 5"];
        }
      }
      class Jf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jf, e, t);
        }
        static $() {
          return ["DeleteGrokAdminBlockedUrlsResponse|1 status #0", Wh];
        }
      }
      class Of extends R {
        constructor(e) {
          super(), this.id = "", this.promptText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Of().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Of().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Of().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Of, e, t);
        }
        static $() {
          return ["GrokAdminOnboardingPrompt|1 id 9|2 prompt_text 9|3 source 9?|4 connector_id 9?"];
        }
      }
      class Bf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bf, e, t);
        }
        static $() {
          return ["ListGrokAdminOnboardingPromptsRequest|1 team_id 5"];
        }
      }
      class Df extends R {
        constructor(e) {
          super(), this.prompts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Df().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Df().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Df().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Df, e, t);
        }
        static $() {
          return ["ListGrokAdminOnboardingPromptsResponse|1 status #0|2 prompts #1*", Wh, Of];
        }
      }
      class qf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.promptText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qf, e, t);
        }
        static $() {
          return ["CreateGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_text 9|3 source 9?|4 connector_id 9?"];
        }
      }
      class Nf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nf, e, t);
        }
        static $() {
          return ["CreateGrokAdminOnboardingPromptResponse|1 status #0|2 prompt #1", Wh, Of];
        }
      }
      class Ff extends R {
        constructor(e) {
          super(), this.teamId = 0, this.promptId = "", this.promptText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ff().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ff().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ff().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ff, e, t);
        }
        static $() {
          return ["UpdateGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_id 9|3 prompt_text 9|4 source 9?|5 connector_id 9?"];
        }
      }
      class Uf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uf, e, t);
        }
        static $() {
          return ["UpdateGrokAdminOnboardingPromptResponse|1 status #0|2 prompt #1", Wh, Of];
        }
      }
      class Lf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.promptId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lf, e, t);
        }
        static $() {
          return ["DeleteGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_id 9"];
        }
      }
      class $f extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($f, e, t);
        }
        static $() {
          return ["DeleteGrokAdminOnboardingPromptResponse|1 status #0", Wh];
        }
      }
      class jf extends R {
        constructor(e) {
          super(), this.apiKeyId = "", this.maskedKey = "", this.name = "", this.acls = [], this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jf, e, t);
        }
        static $() {
          return ["XaiManagementApiKey|1 api_key_id 9|2 masked_key 9|3 name 9|4 acls 9*|5 created_at 3|6 updated_at 3"];
        }
      }
      class Gf extends R {
        constructor(e) {
          super(), this.acl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gf, e, t);
        }
        static $() {
          return ["XaiManagementApiKeyEndpointAcl|1 acl 9|2 description 9?"];
        }
      }
      class zf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zf, e, t);
        }
        static $() {
          return ["ListXaiManagementApiKeysRequest|1 team_id 5"];
        }
      }
      class Wf extends R {
        constructor(e) {
          super(), this.apiKeys = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wf, e, t);
        }
        static $() {
          return ["ListXaiManagementApiKeysResponse|1 api_keys #0*|2 team_linked 8?", jf];
        }
      }
      class Hf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.name = "", this.acls = [], this.ipRanges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hf, e, t);
        }
        static $() {
          return ["CreateXaiManagementApiKeyRequest|1 team_id 5|2 name 9|3 acls 9*|4 ip_ranges 9*"];
        }
      }
      class Kf extends R {
        constructor(e) {
          super(), this.apiKey = "", this.apiKeyId = "", this.acls = [], this.ipRanges = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kf, e, t);
        }
        static $() {
          return ["CreateXaiManagementApiKeyResponse|1 api_key 9|2 api_key_id 9|3 acls 9*|4 ip_ranges 9*"];
        }
      }
      class Vf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", this.name = "", this.acls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vf, e, t);
        }
        static $() {
          return ["UpdateXaiManagementApiKeyRequest|1 team_id 5|2 api_key_id 9|3 name 9|4 acls 9*"];
        }
      }
      class Yf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yf, e, t);
        }
        static $() {
          return ["UpdateXaiManagementApiKeyResponse"];
        }
      }
      class Qf extends R {
        constructor(e) {
          super(), this.teamId = 0, this.apiKeyId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qf, e, t);
        }
        static $() {
          return ["DeleteXaiManagementApiKeyRequest|1 team_id 5|2 api_key_id 9"];
        }
      }
      class Xf extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xf, e, t);
        }
        static $() {
          return ["DeleteXaiManagementApiKeyResponse"];
        }
      }
      class Zf extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zf, e, t);
        }
        static $() {
          return ["ListXaiManagementApiKeyEndpointAclsRequest|1 team_id 5"];
        }
      }
      class eg extends R {
        constructor(e) {
          super(), this.acls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eg, e, t);
        }
        static $() {
          return ["ListXaiManagementApiKeyEndpointAclsResponse|1 acls #0*", Gf];
        }
      }
      class tg extends R {
        constructor(e) {
          super(), this.id = "", this.maskedKey = "", this.name = "", this.createdAt = n.protoInt64.zero, this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tg().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tg().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tg().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tg, e, t);
        }
        static $() {
          return ["OrganizationApiKey|1 id 9|2 masked_key 9|3 name 9|4 created_at 3|5 scopes 9*|6 expires_at 3?"];
        }
      }