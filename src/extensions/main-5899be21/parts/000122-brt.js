class brt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.userId = 0, this.teamIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new brt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new brt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new brt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(brt, t, r);
      }
      static $() {
        return ["SetOrganizationMemberTeamsRequest|1 organization_id 9|2 user_id 5|3 team_ids 5*"];
      }
    }
    class vrt extends $2 {
      constructor(t) {
        super(), this.changed = !1, this.addedTeamIds = [], this.removedTeamIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vrt, t, r);
      }
      static $() {
        return ["SetOrganizationMemberTeamsResponse|1 changed 8|2 added_team_ids 5*|3 removed_team_ids 5*"];
      }
    }
    class krt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new krt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new krt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new krt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(krt, t, r);
      }
      static $() {
        return ["RemoveOrganizationMemberRequest|1 organization_id 9|2 user_id 5"];
      }
    }
    class Prt extends $2 {
      constructor(t) {
        super(), this.removed = !1, this.removedTeamIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Prt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Prt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Prt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Prt, t, r);
      }
      static $() {
        return ["RemoveOrganizationMemberResponse|1 removed 8|2 removed_team_ids 5*"];
      }
    }
    class Irt extends $2 {
      constructor(t) {
        super(), this.email = "", this.destinationTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Irt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Irt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Irt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Irt, t, r);
      }
      static $() {
        return ["OrganizationMemberTeamMove|1 email 9|2 destination_team_id 5|3 destination_team_name 9?"];
      }
    }
    class Trt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.moves = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Trt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Trt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Trt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Trt, t, r);
      }
      static $() {
        return ["BulkMoveOrganizationMembersRequest|1 organization_id 9|2 moves #0*", Irt];
      }
    }
    class xrt extends $2 {
      constructor(t) {
        super(), this.addedCount = 0, this.removedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xrt, t, r);
      }
      static $() {
        return ["BulkOrganizationMemberMoveResult|1 added_count 5|2 removed_count 5|3 error_message 9?"];
      }
    }
    class Ert extends $2 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ert().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ert().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ert().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ert, t, r);
      }
      static $() {
        return ["BulkMoveOrganizationMembersResponse|1 results #0*", xrt];
      }
    }
    class Rrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.moves = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rrt, t, r);
      }
      static $() {
        return ["StartBulkMoveOrganizationMembersRequest|1 organization_id 9|2 moves #0*", Irt];
      }
    }
    class Crt extends $2 {
      constructor(t) {
        super(), this.jobHandle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Crt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Crt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Crt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Crt, t, r);
      }
      static $() {
        return ["StartBulkMoveOrganizationMembersResponse|1 job_handle 9"];
      }
    }
    class Urt extends $2 {
      constructor(t) {
        super(), this.jobHandle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Urt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Urt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Urt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Urt, t, r);
      }
      static $() {
        return ["GetBackgroundJobRequest|1 job_handle 9"];
      }
    }
    class Art extends $2 {
      constructor(t) {
        super(), this.phase = "", this.percentDone = 0, this.metadata = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Art().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Art().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Art().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Art, t, r);
      }
      static $() {
        return ["BackgroundJobStatus|1 phase 9|2 percent_done 2|3 message 9?|4 error 9?|5 metadata 9,9|6 result_json 9?"];
      }
    }
    class Ort extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ort().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ort().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ort().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ort, t, r);
      }
      static $() {
        return ["GetBackgroundJobResponse|1 status #0?", Art];
      }
    }
    class Nrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.userId = 0, this.role = d5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nrt, t, r);
      }
      static $() {
        return ["SetOrganizationMemberRoleRequest|1 organization_id 9|2 user_id 5|3 role #0", d5];
      }
    }
    class Mrt extends $2 {
      constructor(t) {
        super(), this.updated = !1, this.role = d5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mrt, t, r);
      }
      static $() {
        return ["SetOrganizationMemberRoleResponse|1 updated 8|2 role #0", d5];
      }
    }
    class $rt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $rt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $rt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $rt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($rt, t, r);
      }
      static $() {
        return ["UpdateOrganizationRequest|1 organization_id 9|2 name 9"];
      }
    }
    class Drt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Drt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Drt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Drt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Drt, t, r);
      }
      static $() {
        return ["UpdateOrganizationResponse|1 name 9"];
      }
    }
    class Frt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.teamId = 0, this.name = "", this.slug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Frt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Frt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Frt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Frt, t, r);
      }
      static $() {
        return ["UpdateOrganizationTeamRequest|1 organization_id 9|2 team_id 5|3 name 9|4 slug 9"];
      }
    }
    class Lrt extends $2 {
      constructor(t) {
        super(), this.name = "", this.slug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lrt, t, r);
      }
      static $() {
        return ["UpdateOrganizationTeamResponse|1 name 9|2 slug 9"];
      }
    }
    class Grt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.name = "", this.slug = "", this.ownerUserId = 0, this.identityProviderMode = h5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Grt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Grt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Grt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Grt, t, r);
      }
      static $() {
        return ["CreateOrganizationTeamRequest|1 organization_id 9|2 name 9|3 slug 9|4 owner_user_id 5|5 scim_mapping #0?|6 identity_provider_mode #1|7 settings_copy #2?", ret, h5, zrt];
      }
    }
    class zrt extends $2 {
      constructor(t) {
        super(), this.sourceTeamId = 0, this.categories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zrt, t, r);
      }
      static $() {
        return ["OrganizationTeamSettingsCopy|1 source_team_id 5|2 categories #0*", f5];
      }
    }
    class Krt extends $2 {
      constructor(t) {
        super(), this.category = f5.UNSPECIFIED, this.outcome = p5.UNSPECIFIED, this.itemCount = 0, this.detail = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Krt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Krt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Krt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Krt, t, r);
      }
      static $() {
        return ["OrganizationTeamSettingsCopyCategoryResult|1 category #0|2 outcome #1|3 item_count 5|4 detail 9", f5, p5];
      }
    }
    class jrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jrt, t, r);
      }
      static $() {
        return ["PreviewOrganizationTeamSettingsCopyRequest|1 organization_id 9|2 settings_copy #0|3 target_team_id 5?", zrt];
      }
    }
    class Vrt extends $2 {
      constructor(t) {
        super(), this.results = [], this.reconnectTypes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vrt, t, r);
      }
      static $() {
        return ["PreviewOrganizationTeamSettingsCopyResponse|1 results #0*|2 reconnect_types 9*|3 existing_team #1", Krt, Hrt];
      }
    }
    class Hrt extends $2 {
      constructor(t) {
        super(), this.changedAreas = [], this.setupScriptsRemovedCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hrt, t, r);
      }
      static $() {
        return ["OrganizationTeamSettingsCopyExistingTeamPreview|1 changed_areas 9*|2 setup_scripts_removed_count 5|3 team_rules #0|4 refused_reason 9?", Wrt];
      }
    }
    class Wrt extends $2 {
      constructor(t) {
        super(), this.addedCount = 0, this.skippedExistingNameCount = 0, this.notCopiedReason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wrt, t, r);
      }
      static $() {
        return ["OrganizationTeamSettingsCopyGrokBotTeamRules|1 added_count 5|2 skipped_existing_name_count 5|3 not_copied_reason 9"];
      }
    }
    class Qrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.targetTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qrt, t, r);
      }
      static $() {
        return ["CopyOrganizationTeamSettingsToTeamRequest|1 organization_id 9|2 target_team_id 5|3 settings_copy #0", zrt];
      }
    }
    class Yrt extends $2 {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yrt, t, r);
      }
      static $() {
        return ["CopyOrganizationTeamSettingsToTeamResponse|1 results #0*|2 team_rules #1", Krt, Wrt];
      }
    }
    class Xrt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.targetTeamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xrt, t, r);
      }
      static $() {
        return ["ListOrganizationTeamSettingsCopySourcesRequest|1 organization_id 9|2 target_team_id 5|3 category #0?", f5];
      }
    }
    class Zrt extends $2 {
      constructor(t) {
        super(), this.sourceTeams = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zrt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zrt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zrt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zrt, t, r);
      }
      static $() {
        return ["ListOrganizationTeamSettingsCopySourcesResponse|1 source_teams #0*", tet];
      }
    }
    class tet extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.teamName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tet, t, r);
      }
      static $() {
        return ["OrganizationTeamSettingsCopySourceTeam|1 team_id 5|2 team_name 9"];
      }
    }
    class ret extends $2 {
      constructor(t) {
        super(), this.scimDirectoryId = a.protoInt64.zero, this.scimGroupExternalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ret().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ret().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ret().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ret, t, r);
      }
      static $() {
        return ["CreateOrganizationTeamScimMapping|1 scim_directory_id 3|2 scim_group_external_id 9"];
      }
    }
    class eet extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.name = "", this.slug = "", this.settingsCopyResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eet, t, r);
      }
      static $() {
        return ["CreateOrganizationTeamResponse|1 team_id 5|2 name 9|3 slug 9|4 settings_copy_results #0*", Krt];
      }
    }
    class net extends $2 {
      constructor(t) {
        super(), this.id = "", this.status = g5.UNSPECIFIED, this.reason = "", this.reasonCode = "", this.issues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new net().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new net().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new net().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(net, t, r);
      }
      static $() {
        return ["EnterpriseGrokMigration|1 id 9|2 status #0|3 reason 9|4 reason_code 9|5 consented_at #1|6 completed_at #1?|7 issues #2*", g5, a.Timestamp, set];
      }
    }
    class set extends $2 {
      constructor(t) {
        super(), this.code = "", this.message = "", this.members = [], this.memberCount = 0, this.teamNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new set().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new set().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new set().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(set, t, r);
      }
      static $() {
        return ["EnterpriseGrokMigrationIssue|1 code 9|2 message 9|3 members 9*|4 member_count 5|5 team_names 9*"];
      }
    }
    class iet extends $2 {
      constructor(t) {
        super(), this.status = _5.UNSPECIFIED, this.issues = [], this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iet, t, r);
      }
      static $() {
        return ["EnterpriseGrokMigrationEligibility|1 status #0|2 issues #1*|3 reason 9|4 started_at #2?|5 completed_at #2?", _5, set, a.Timestamp];
      }
    }
    class oet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oet, t, r);
      }
      static $() {
        return ["CheckEnterpriseGrokMigrationEligibilityRequest|1 organization_id 9"];
      }
    }
    class aet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aet, t, r);
      }
      static $() {
        return ["CheckEnterpriseGrokMigrationEligibilityResponse|1 eligibility #0", iet];
      }
    }
    class uet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.acknowledgments = [], this.termsVersion = "", this.legacyPrivacyAcknowledged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uet, t, r);
      }
      static $() {
        return ["StartEnterpriseGrokMigrationRequest|1 organization_id 9|2 acknowledgments 9*|3 terms_version 9|4 marketing_opted_out 8?|5 legacy_privacy_acknowledged 8"];
      }
    }
    class cet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cet, t, r);
      }
      static $() {
        return ["StartEnterpriseGrokMigrationResponse|1 migration #0", net];
      }
    }
    class met extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new met().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new met().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new met().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(met, t, r);
      }
      static $() {
        return ["GetEnterpriseGrokMigrationStatusRequest|1 organization_id 9"];
      }
    }
    class det extends $2 {
      constructor(t) {
        super(), this.legacyPrivacyAcknowledgementRequired = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new det().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new det().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new det().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(det, t, r);
      }
      static $() {
        return ["GetEnterpriseGrokMigrationStatusResponse|1 migration #0?|2 legacy_privacy_acknowledgement_required 8|3 eligibility #1?", net, iet];
      }
    }
    class fet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fet, t, r);
      }
      static $() {
        return ["GetOrganizationTeamAdminCandidatesRequest|1 organization_id 9"];
      }
    }
    class pet extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.email = "", this.firstName = "", this.lastName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pet, t, r);
      }
      static $() {
        return ["OrganizationTeamAdminCandidate|1 user_id 5|2 email 9|3 first_name 9|4 last_name 9"];
      }
    }
    class het extends $2 {
      constructor(t) {
        super(), this.candidates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new het().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new het().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new het().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(het, t, r);
      }
      static $() {
        return ["GetOrganizationTeamAdminCandidatesResponse|1 candidates #0*", pet];
      }
    }
    class get extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.name = "", this.organizationId = "", this.createdAt = a.protoInt64.zero, this.updatedAt = a.protoInt64.zero, this.memberCount = 0, this.publicId = "", this.antCyberApproved = !1, this.visibility = J5.UNSPECIFIED, this.anthropicEfsStatus = w5.UNSPECIFIED, this.isIdpSynced = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new get().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new get().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new get().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(get, t, r);
      }
      static $() {
        return ["OrganizationGroup|1 id 3|2 name 9|3 organization_id 9|4 created_at 3|5 updated_at 3|6 member_count 5|7 public_id 9|8 monthly_spending_limit_dollars 5?|9 ant_cyber_approved 8|10 ant_cyber_verification_status #0?|11 visibility #1|12 anthropic_efs_status #2|13 is_idp_synced 8|14 slug 9?", y5, J5, w5];
      }
    }
    class _et extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _et().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _et().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _et().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_et, t, r);
      }
      static $() {
        return ["GetOrganizationGroupsRequest|1 organization_id 9|2 page 5?|3 page_size 5?|4 search_term 9?"];
      }
    }
    class yet extends $2 {
      constructor(t) {
        super(), this.groups = [], this.totalGroups = 0, this.totalPages = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupsResponse|1 groups #0*|2 total_groups 5|3 total_pages 5", get];
      }
    }
    class wet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupRequest|1 organization_id 9|3 group_public_id 9"];
      }
    }
    class Jet extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupResponse|1 group #0", get];
      }
    }
    class Bet extends $2 {
      constructor(t) {
        super(), this.userId = 0, this.joinedAt = a.protoInt64.zero, this.isAdmin = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bet, t, r);
      }
      static $() {
        return ["OrganizationGroupMember|1 user_id 5|2 email 9?|3 first_name 9?|4 last_name 9?|5 joined_at 3|6 is_admin 8|7 monthly_spending_limit_dollars 5?|8 monthly_usage_cents 5?"];
      }
    }
    class qet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupMembersRequest|1 organization_id 9|3 group_public_id 9|4 page 5?|5 page_size 5?|6 search_term 9?|7 sort_by 9?|8 sort_direction 9?"];
      }
    }
    class bet extends $2 {
      constructor(t) {
        super(), this.members = [], this.totalMembers = 0, this.totalPages = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bet, t, r);
      }
      static $() {
        return ["GetOrganizationGroupMembersResponse|1 members #0*|2 total_members 5|3 total_pages 5", Bet];
      }
    }
    class vet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.groupId = a.protoInt64.zero, this.userId = 0, this.clearMonthlySpendingLimitDollars = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vet, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupMemberRequest|1 organization_id 9|2 group_id 3|3 user_id 5|4 monthly_spending_limit_dollars 5?|5 clear_monthly_spending_limit_dollars 8"];
      }
    }
    class ket extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ket().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ket().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ket().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ket, t, r);
      }
      static $() {
        return ["UpdateOrganizationGroupMemberResponse|1 member #0", Bet];
      }
    }
    class Pet extends $2 {
      constructor(t) {
        super(), this.organizationId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pet, t, r);
      }
      static $() {
        return ["CreateOrganizationGroupRequest|1 organization_id 9|2 name 9|3 scim_mapping #0?", Iet];
      }
    }
    class Iet extends $2 {
      constructor(t) {
        super(), this.scimDirectoryId = a.protoInt64.zero, this.scimGroupExternalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iet().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iet().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iet().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iet, t, r);
      }
      static $() {
        return ["CreateOrganizationGroupScimMapping|1 scim_directory_id 3|2 scim_group_external_id 9"];
      }
    }