class mU extends T {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.gitUrl = "", this.deprecateRemoved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mU, e, t);
        }
        static $() {
          return ["ApplyReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 deprecate_removed 8|5 release_tag 9?"];
        }
      }
      class hU extends T {
        constructor(e) {
          super(), this.createdCount = 0, this.updatedCount = 0, this.deprecatedCount = 0, this.createdPluginNames = [], this.updatedPluginNames = [], this.deprecatedPluginNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hU, e, t);
        }
        static $() {
          return ["ApplyReindexPluginRepoResponse|1 created_count 5|2 updated_count 5|3 deprecated_count 5|4 created_plugin_names 9*|5 updated_plugin_names 9*|6 deprecated_plugin_names 9*"];
        }
      }
      class fU extends T {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.distributionGitUrl = "", this.originRepoUuid = "", this.acknowledgeDistributionRisk = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fU, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceOriginDistributionInternalRequest|1 marketplace_id 3|2 distribution_git_url 9|3 origin_repo_uuid 9|4 acknowledge_distribution_risk 8"];
        }
      }
      class gU extends T {
        constructor(e) {
          super(), this.changed = !1, this.distributionGitUrl = "", this.originRepoUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gU, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceOriginDistributionInternalResponse|1 changed 8|2 distribution_git_url 9|3 origin_repo_uuid 9"];
        }
      }
      class yU extends T {
        constructor(e) {
          super(), this.cursorUserId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yU, e, t);
        }
        static $() {
          return ["GetXaiEmailEligibilityInternalRequest|1 cursor_user_id 3"];
        }
      }
      class wU extends T {
        constructor(e) {
          super(), this.kind = Br.UNSPECIFIED, this.accountExists = !1, this.xaiUserId = "", this.shouldBeSuggested = !1, this.unificationStatus = Mr.UNSPECIFIED, this.isLinkedToDifferentEmail = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wU, e, t);
        }
        static $() {
          return ["GetXaiEmailEligibilityInternalResponse|1 kind #0|2 account_exists 8|3 xai_user_id 9|4 should_be_suggested 8|5 unification_status #1|6 is_linked_to_different_email 8", Br, Mr];
        }
      }
      class vU extends T {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.fromGitUrl = "", this.toGitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vU, e, t);
        }
        static $() {
          return ["PreviewMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?"];
        }
      }
      class _U extends T {
        constructor(e) {
          super(), this.publisherName = "", this.fromGitUrl = "", this.toGitUrl = "", this.gitUrl = "", this.gitRef = "", this.commitSha = "", this.pluginDiffs = [], this.conflictingNames = [], this.targetRepoNameConflicts = [], this.deprecatedSourceNameConflicts = [], this.canApply = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_U, e, t);
        }
        static $() {
          return ["PreviewMigrateReindexPluginRepoResponse|1 publisher_name 9|2 from_git_url 9|3 to_git_url 9|4 git_url 9|5 git_ref 9|6 commit_sha 9|7 plugin_diffs #0*|8 summary #1|9 conflicting_names 9*|10 target_repo_name_conflicts 9*|11 deprecated_source_name_conflicts 9*|12 can_apply 8", lU, uU];
        }
      }
      class bU extends T {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.fromGitUrl = "", this.toGitUrl = "", this.deprecateRemoved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bU, e, t);
        }
        static $() {
          return ["ApplyMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?|6 deprecate_removed 8"];
        }
      }
      class SU extends T {
        constructor(e) {
          super(), this.migratedCount = 0, this.createdCount = 0, this.updatedCount = 0, this.deprecatedCount = 0, this.createdPluginNames = [], this.updatedPluginNames = [], this.deprecatedPluginNames = [], this.toGitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SU, e, t);
        }
        static $() {
          return ["ApplyMigrateReindexPluginRepoResponse|1 migrated_count 5|2 created_count 5|3 updated_count 5|4 deprecated_count 5|5 created_plugin_names 9*|6 updated_plugin_names 9*|7 deprecated_plugin_names 9*|8 to_git_url 9"];
        }
      }
      class kU extends T {
        constructor(e) {
          super(), this.targetUserId = n.protoInt64.zero, this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kU, e, t);
        }
        static $() {
          return ["CreateSupportImpersonationSessionInternalRequest|1 target_user_id 3|2 reason 9"];
        }
      }
      class IU extends T {
        constructor(e) {
          super(), this.redemptionCode = "", this.targetEmail = "", this.targetAuthId = "", this.redemptionExpiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IU, e, t);
        }
        static $() {
          return ["CreateSupportImpersonationSessionInternalResponse|1 redemption_code 9|2 target_email 9|3 target_auth_id 9|4 redemption_expires_at_ms 3"];
        }
      }
      class xU extends T {
        constructor(e) {
          super(), this.organizationPublicId = "", this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xU, e, t);
        }
        static $() {
          return ["RemoveOrganizationMemberInternalRequest|1 organization_public_id 9|2 user_id 5"];
        }
      }
      class EU extends T {
        constructor(e) {
          super(), this.removed = !1, this.removedTeamIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EU, e, t);
        }
        static $() {
          return ["RemoveOrganizationMemberInternalResponse|1 removed 8|2 removed_team_ids 5*"];
        }
      }
      class CU extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CU, e, t);
        }
        static $() {
          return ["SubmitPluginForApprovalRequest|1 plugin_id 3"];
        }
      }
      class TU extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TU, e, t);
        }
        static $() {
          return ["SubmitPluginForApprovalResponse|1 plugin #0", gN];
        }
      }
      class PU extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PU, e, t);
        }
        static $() {
          return ["ApprovePluginRequest|1 plugin_id 3"];
        }
      }
      class AU extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AU, e, t);
        }
        static $() {
          return ["ApprovePluginResponse|1 plugin #0", gN];
        }
      }
      class JU extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JU, e, t);
        }
        static $() {
          return ["RejectPluginRequest|1 plugin_id 3|2 reason 9?"];
        }
      }
      class RU extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RU, e, t);
        }
        static $() {
          return ["RejectPluginResponse|1 plugin #0", gN];
        }
      }
      class BU extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BU, e, t);
        }
        static $() {
          return ["ListUserPluginInstallsRequest|1 use_replica 8?"];
        }
      }
      class MU extends T {
        constructor(e) {
          super(), this.installs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MU, e, t);
        }
        static $() {
          return ["ListUserPluginInstallsResponse|1 installs #0*", wN];
        }
      }
      class qU extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qU, e, t);
        }
        static $() {
          return ["InstallUserPluginRequest|1 plugin_id 3|4 pinned_git_ref 9?|5 variables #0", n.Struct];
        }
      }
      class OU extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OU, e, t);
        }
        static $() {
          return ["InstallUserPluginResponse|1 install #0", wN];
        }
      }
      class DU extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DU, e, t);
        }
        static $() {
          return ["UpdateUserPluginInstallRequest|1 plugin_id 3|3 is_enabled 8?|5 pinned_git_ref 9?|6 variables #0", n.Struct];
        }
      }
      class NU extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NU, e, t);
        }
        static $() {
          return ["UpdateUserPluginInstallResponse|1 install #0", wN];
        }
      }
      class UU extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UU, e, t);
        }
        static $() {
          return ["UninstallUserPluginRequest|1 plugin_id 3"];
        }
      }
      class FU extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FU, e, t);
        }
        static $() {
          return ["UninstallUserPluginResponse|1 success 8"];
        }
      }
      class $U extends T {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.memberInstallCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $U().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $U().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $U().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($U, e, t);
        }
        static $() {
          return ["TeamPluginPopularityCount|1 plugin_id 3|2 member_install_count 5"];
        }
      }
      class LU extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LU, e, t);
        }
        static $() {
          return ["GetTeamPluginPopularityRequest|1 team_id 5|2 use_replica 8?"];
        }
      }
      class jU extends T {
        constructor(e) {
          super(), this.counts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jU, e, t);
        }
        static $() {
          return ["GetTeamPluginPopularityResponse|1 counts #0*", $U];
        }
      }
      class GU extends T {
        constructor(e) {
          super(), this.teamId = 0, this.primitiveType = qr.UNSPECIFIED, this.interval = Or.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GU, e, t);
        }
        static $() {
          return ["GetTeamPluginPrimitiveUsageRequest|1 team_id 5|2 primitive_type #0|3 interval #1|4 limit 5?|5 page_number 5?", qr, Or];
        }
      }
      class zU extends T {
        constructor(e) {
          super(), this.primitiveName = "", this.pluginId = n.protoInt64.zero, this.primitiveType = qr.UNSPECIFIED, this.usageCount = n.protoInt64.zero, this.humanUsageCount = n.protoInt64.zero, this.agentUsageCount = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zU, e, t);
        }
        static $() {
          return ["TeamPluginPrimitiveUsageRow|1 primitive_name 9|2 plugin_id 3|3 primitive_type #0|4 usage_count 4|5 human_usage_count 4|6 agent_usage_count 4", qr];
        }
      }
      class HU extends T {
        constructor(e) {
          super(), this.rows = [], this.hasMore = !1, this.pageSize = 0, this.pageNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HU, e, t);
        }
        static $() {
          return ["GetTeamPluginPrimitiveUsageResponse|1 rows #0*|2 has_more 8|3 page_size 5|4 page_number 5", zU];
        }
      }
      class WU extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WU, e, t);
        }
        static $() {
          return ["ListTeamAvailableMarketplacePluginsRequest|1 team_id 5|2 search 9?|3 page_size 5?|4 page_token 9?|5 sort_by_team_popularity 8?|6 offset 5?"];
        }
      }
      class KU extends T {
        constructor(e) {
          super(), this.plugins = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KU, e, t);
        }
        static $() {
          return ["ListTeamAvailableMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 total_count 5?", gN];
        }
      }
      class VU extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VU, e, t);
        }
        static $() {
          return ["GetTeamPinnedMarketplacePluginsRequest|1 team_id 5"];
        }
      }
      class YU extends T {
        constructor(e) {
          super(), this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YU, e, t);
        }
        static $() {
          return ["GetTeamPinnedMarketplacePluginsResponse|1 plugins #0*", gN];
        }
      }
      class ZU extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pluginIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZU, e, t);
        }
        static $() {
          return ["UpdateTeamPinnedMarketplacePluginsRequest|1 team_id 5|2 plugin_ids 3*"];
        }
      }
      class QU extends T {
        constructor(e) {
          super(), this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QU, e, t);
        }
        static $() {
          return ["UpdateTeamPinnedMarketplacePluginsResponse|1 plugins #0*", gN];
        }
      }
      class XU extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XU, e, t);
        }
        static $() {
          return ["InstallTeamPluginRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
        }
      }
      class eF extends T {
        constructor(e) {
          super(), this.serverId = n.protoInt64.zero, this.name = "", this.type = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eF, e, t);
        }
        static $() {
          return ["TeamPluginMcpServer|1 server_id 3|2 name 9|3 type 9"];
        }
      }
      class tF extends T {
        constructor(e) {
          super(), this.mcpServers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tF, e, t);
        }
        static $() {
          return ["InstallTeamPluginResponse|1 install #0|2 mcp_servers #1*", vN, eF];
        }
      }
      class rF extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rF, e, t);
        }
        static $() {
          return ["UpdateTeamPluginInstallRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
        }
      }
      class nF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nF, e, t);
        }
        static $() {
          return ["UpdateTeamPluginInstallResponse|1 install #0", vN];
        }
      }
      class sF extends T {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sF, e, t);
        }
        static $() {
          return ["UninstallTeamPluginRequest|1 team_id 5|2 plugin_id 3"];
        }
      }
      class oF extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oF, e, t);
        }
        static $() {
          return ["UninstallTeamPluginResponse|1 success 8"];
        }
      }
      class iF extends T {
        constructor(e) {
          super(), this.excludeConfiguredVariables = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iF, e, t);
        }
        static $() {
          return ["GetEffectiveUserPluginsRequest|1 use_replica 8?|2 team_id 5?|4 exclude_configured_variables 8"];
        }
      }
      class aF extends T {
        constructor(e) {
          super(), this.isTeamRequired = !1, this.isEnabled = !1, this.hasTeamConfiguredVariables = !1, this.installMode = Dr.UNSPECIFIED, this.configuredVariableKeys = [], this.servedBy = ye.UNSPECIFIED, this.viewerCanUnpublish = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aF, e, t);
        }
        static $() {
          return ["EffectivePlugin|1 plugin #0|3 is_team_required 8|4 is_enabled 8|6 pinned_git_ref 9?|7 configured_variables #1|8 has_team_configured_variables 8|9 inline_content_json 9?|10 install_mode #2|11 configured_variable_keys 9*|12 served_by #3|13 viewer_can_unpublish 8", gN, n.Struct, Dr, ye];
        }
      }
      class cF extends T {
        constructor(e) {
          super(), this.plugins = [], this.marketplaces = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cF, e, t);
        }
        static $() {
          return ["GetEffectiveUserPluginsResponse|1 plugins #0*|2 marketplaces #1*", aF, lN];
        }
      }
      class lF extends T {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lF, e, t);
        }
        static $() {
          return ["PluginRef|1 name 9|2 marketplace_name 9?"];
        }
      }
      class uF extends T {
        constructor(e) {
          super(), this.refs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uF, e, t);
        }
        static $() {
          return ["ResolvePluginsByRefRequest|1 refs #0*", lF];
        }
      }
      class dF extends T {
        constructor(e) {
          super(), this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dF, e, t);
        }
        static $() {
          return ["ResolvePluginsByRefResponse|1 plugins #0*", gN];
        }
      }
      class pF extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pF, e, t);
        }
        static $() {
          return ["ListMarketplacesRequest"];
        }
      }