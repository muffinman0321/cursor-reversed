class Tet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tet, t, r);
      }
      static $() {
        return ["CreateOrganizationGroupResponse|1 group #0", get];
      }
    }
    class xet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, this.name = "", this.clearMonthlySpendingLimitDollars = !1, this.visibility = J5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xet, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupRequest|1 organization_id 9|2 group_id 3|3 name 9|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8|6 visibility #0", J5];
      }
    }
    class Eet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eet, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupResponse|1 group #0", get];
      }
    }
    class Ret extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ret().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ret().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ret().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ret, t, r);
      }
      static $() {
        return ["DeleteOrganizationGroupRequest|1 organization_id 9|2 group_id 3"];
      }
    }
    class Cet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cet, t, r);
      }
      static $() {
        return ["DeleteOrganizationGroupResponse"];
      }
    }
    class Uet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupAutorunSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class Aet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupAutorunSettingsResponse|1 auto_run_controls #0|2 auto_review_run_mode_reset #1", Oft, Dht];
      }
    }
    class Oet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oet, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupAutorunSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_run_controls #0", Oft];
      }
    }
    class Net extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Net().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Net().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Net().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Net, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupAutorunSettingsResponse"];
      }
    }
    class Met extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Met().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Met().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Met().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Met, t, r);
      }
      static $() {
        return ["GetOrganizationGroupMcpSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class $et extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $et().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $et().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $et().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($et, t, r);
      }
      static $() {
        return ["GetOrganizationGroupMcpSettingsResponse|1 allowed_mcp_configuration #0", Dft];
      }
    }
    class Det extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Det().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Det().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Det().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Det, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupMcpSettingsRequest|1 organization_id 9|2 group_id 3|3 allowed_mcp_configuration #0", Dft];
      }
    }
    class Fet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fet, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupMcpSettingsResponse"];
      }
    }
    class Let extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Let().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Let().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Let().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Let, t, r);
      }
      static $() {
        return ["ExportOrganizationGroupMcpAllowlistRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class Get extends $2 {
      constructor(t) {
        super(), this.fileJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Get().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Get().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Get().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Get, t, r);
      }
      static $() {
        return ["ExportOrganizationGroupMcpAllowlistResponse|1 file_json 9"];
      }
    }
    class zet extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zet, t, r);
      }
      static $() {
        return ["ExportTeamMcpAllowlistRequest|1 team_id 5"];
      }
    }
    class Ket extends $2 {
      constructor(t) {
        super(), this.fileJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ket().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ket().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ket().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ket, t, r);
      }
      static $() {
        return ["ExportTeamMcpAllowlistResponse|1 file_json 9"];
      }
    }
    class jet extends $2 {
      constructor(t) {
        super(), this.path = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jet, t, r);
      }
      static $() {
        return ["McpAllowlistImportIssue|1 path 9|2 message 9"];
      }
    }
    class Vet extends $2 {
      constructor(t) {
        super(), this.key = "", this.list = S5.UNSPECIFIED, this.status = B5.UNSPECIFIED, this.existingList = S5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vet, t, r);
      }
      static $() {
        return ["McpAllowlistImportRow|1 key 9|2 list #0|3 status #1|4 incoming #2|5 existing #2?|6 existing_list #0", S5, B5, $ft];
      }
    }
    class Het extends $2 {
      constructor(t) {
        super(), this.rows = [], this.baseFingerprint = "", this.targetInheritsTeamPolicy = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Het().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Het().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Het().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Het, t, r);
      }
      static $() {
        return ["McpAllowlistImportPlan|1 rows #0*|2 base_fingerprint 9|3 target_inherits_team_policy 8", Vet];
      }
    }
    class Wet extends $2 {
      constructor(t) {
        super(), this.issues = [], this.applied = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wet, t, r);
      }
      static $() {
        return ["McpAllowlistImportResult|1 issues #0*|2 plan #1|3 applied 8", jet, Het];
      }
    }
    class Qet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", this.fileJson = "", this.dryRun = !1, this.baseFingerprint = "", this.useFileRowKeys = [], this.acknowledgeReplacesTeamPolicy = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qet, t, r);
      }
      static $() {
        return ["ImportOrganizationGroupMcpAllowlistRequest|1 organization_id 9|2 group_public_id 9|3 file_json 9|4 dry_run 8|5 base_fingerprint 9|6 use_file_row_keys 9*|7 acknowledge_replaces_team_policy 8"];
      }
    }
    class Yet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yet, t, r);
      }
      static $() {
        return ["ImportOrganizationGroupMcpAllowlistResponse|1 result #0", Wet];
      }
    }
    class Xet extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.fileJson = "", this.dryRun = !1, this.baseFingerprint = "", this.useFileRowKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xet, t, r);
      }
      static $() {
        return ["ImportTeamMcpAllowlistRequest|1 team_id 5|2 file_json 9|3 dry_run 8|4 base_fingerprint 9|5 use_file_row_keys 9*"];
      }
    }
    class Zet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zet, t, r);
      }
      static $() {
        return ["ImportTeamMcpAllowlistResponse|1 result #0", Wet];
      }
    }
    class tnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tnt, t, r);
      }
      static $() {
        return ["ResetOrganizationGroupAgentRunModeToAutoReviewRequest|1 organization_id 9|2 group_id 3"];
      }
    }
    class rnt extends $2 {
      constructor(t) {
        super(), this.issuedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rnt, t, r);
      }
      static $() {
        return ["ResetOrganizationGroupAgentRunModeToAutoReviewResponse|1 issued_at_ms 3"];
      }
    }
    class ent extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ent().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ent().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ent().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ent, t, r);
      }
      static $() {
        return ["GetOrganizationGroupModelAllowlistRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class nnt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nnt, t, r);
      }
      static $() {
        return ["GetOrganizationGroupModelAllowlistResponse|1 model_allowlist #0?", ght];
      }
    }
    class snt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new snt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new snt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new snt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(snt, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupModelAllowlistRequest|1 organization_id 9|2 group_id 3|3 model_allowlist #0?", ght];
      }
    }
    class int extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new int().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new int().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new int().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(int, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupModelAllowlistResponse"];
      }
    }
    class ont extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ont().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ont().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ont().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ont, t, r);
      }
      static $() {
        return ["GetOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class ant extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ant().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ant().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ant().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ant, t, r);
      }
      static $() {
        return ["GetOrganizationGroupAutoReviewSettingsResponse|1 auto_review #0", Nft];
      }
    }
    class unt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new unt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new unt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new unt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(unt, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupAutoReviewSettingsRequest|1 organization_id 9|2 group_id 3|3 auto_review #0", Nft];
      }
    }
    class cnt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cnt, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupAutoReviewSettingsResponse"];
      }
    }
    class lnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lnt, t, r);
      }
      static $() {
        return ["GetOrganizationGroupSmartAutoSettingsRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class mnt extends $2 {
      constructor(t) {
        super(), this.canEnable = !1, this.memberTeamConflicts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mnt, t, r);
      }
      static $() {
        return ["GetOrganizationGroupSmartAutoSettingsResponse|1 settings #0|2 can_enable 8|3 new_chat_nudge_all_to_smart_auto 8?|4 member_team_conflicts #1*|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", dRt, yRt];
      }
    }
    class dnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dnt, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupSmartAutoSettingsRequest|1 organization_id 9|2 group_id 3|3 settings #0|4 new_chat_nudge_all_to_smart_auto 8?|5 models_auto_only 8?|6 new_chat_nudge_all_to_smart_auto_optimize_for 9?", dRt];
      }
    }
    class fnt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fnt, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupSmartAutoSettingsResponse"];
      }
    }
    class pnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pnt, t, r);
      }
      static $() {
        return ["CreateOrganizationGroupAnthropicCyberEnrollmentUrlRequest|1 organization_id 9|2 group_id 3"];
      }
    }
    class hnt extends $2 {
      constructor(t) {
        super(), this.enrollmentUrl = "", this.userProfileId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hnt, t, r);
      }
      static $() {
        return ["CreateOrganizationGroupAnthropicCyberEnrollmentUrlResponse|1 enrollment_url 9|2 user_profile_id 9"];
      }
    }
    class gnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gnt, t, r);
      }
      static $() {
        return ["RequestOrganizationGroupAnthropicEfsRequest|1 organization_id 9|2 group_id 3"];
      }
    }
    class _nt extends $2 {
      constructor(t) {
        super(), this.anthropicEfsStatus = w5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _nt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _nt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _nt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_nt, t, r);
      }
      static $() {
        return ["RequestOrganizationGroupAnthropicEfsResponse|1 anthropic_efs_status #0", w5];
      }
    }
    class ynt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ynt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ynt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ynt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ynt, t, r);
      }
      static $() {
        return ["RequestOrganizationAnthropicEfsRequest|1 organization_id 9"];
      }
    }
    class wnt extends $2 {
      constructor(t) {
        super(), this.anthropicEfsStatus = w5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wnt, t, r);
      }
      static $() {
        return ["RequestOrganizationAnthropicEfsResponse|1 anthropic_efs_status #0", w5];
      }
    }
    class Jnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jnt, t, r);
      }
      static $() {
        return ["GetOrganizationAnthropicEfsStatusRequest|1 organization_id 9"];
      }
    }
    class Snt extends $2 {
      constructor(t) {
        super(), this.anthropicEfsStatus = w5.UNSPECIFIED, this.canRequestAnthropicEfs = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Snt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Snt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Snt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Snt, t, r);
      }
      static $() {
        return ["GetOrganizationAnthropicEfsStatusResponse|1 anthropic_efs_status #0|2 can_request_anthropic_efs 8", w5];
      }
    }
    class Bnt extends $2 {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, this.decision = q5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bnt, t, r);
      }
      static $() {
        return ["ReviewAnthropicEfsRequestInternalRequest|1 group_id 3 target|3 organization_id 3 target|2 decision #0", q5];
      }
    }
    class qnt extends $2 {
      constructor(t) {
        super(), this.anthropicEfsStatus = w5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qnt, t, r);
      }
      static $() {
        return ["ReviewAnthropicEfsRequestInternalResponse|1 anthropic_efs_status #0", w5];
      }
    }
    class bnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bnt, t, r);
      }
      static $() {
        return ["AddOrganizationGroupMembersRequest|1 organization_id 9|2 group_id 3|3 user_ids 5*"];
      }
    }
    class vnt extends $2 {
      constructor(t) {
        super(), this.addedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vnt, t, r);
      }
      static $() {
        return ["AddOrganizationGroupMembersResponse|1 added_count 5"];
      }
    }
    class knt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, this.userIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new knt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new knt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new knt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(knt, t, r);
      }
      static $() {
        return ["RemoveOrganizationGroupMembersRequest|1 organization_id 9|2 group_id 3|3 user_ids 5*"];
      }
    }
    class Pnt extends $2 {
      constructor(t) {
        super(), this.removedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pnt, t, r);
      }
      static $() {
        return ["RemoveOrganizationGroupMembersResponse|1 removed_count 5"];
      }
    }
    class Int extends $2 {
      constructor(t) {
        super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.joinedAt = a.protoInt64.zero, this.archived = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Int().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Int().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Int().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Int, t, r);
      }
      static $() {
        return ["OrganizationGroupServiceAccountMember|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5?|5 owning_team_name 9?|6 joined_at 3|7 archived 8"];
      }
    }
    class Tnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tnt, t, r);
      }
      static $() {
        return ["GetOrganizationGroupServiceAccountMembersRequest|1 organization_id 9|2 group_public_id 9"];
      }
    }
    class xnt extends $2 {
      constructor(t) {
        super(), this.serviceAccounts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xnt, t, r);
      }
      static $() {
        return ["GetOrganizationGroupServiceAccountMembersResponse|1 service_accounts #0*", Int];
      }
    }
    class Ent extends $2 {
      constructor(t) {
        super(), this.serviceAccountId = "", this.name = "", this.serviceType = "", this.owningTeamId = 0, this.createdAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ent().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ent().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ent().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ent, t, r);
      }
      static $() {
        return ["OrganizationServiceAccount|1 service_account_id 9|2 name 9|3 service_type 9|4 owning_team_id 5|5 owning_team_name 9?|6 created_at 3"];
      }
    }
    class Rnt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rnt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rnt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rnt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rnt, t, r);
      }
      static $() {
        return ["GetOrganizationServiceAccountsRequest|1 organization_id 9"];
      }
    }