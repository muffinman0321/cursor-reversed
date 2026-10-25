class dF extends R {
        constructor(e) {
          super(), this.type = "", this.added = [], this.removed = [], n.proto3.util.initPartial(e, this);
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
          return ["ReindexComponentDiff|1 type 9|2 added 9*|3 removed 9*"];
        }
      }
      class pF extends R {
        constructor(e) {
          super(), this.name = "", this.displayName = "", this.status = "", this.componentChanges = [], this.metadataChanges = [], n.proto3.util.initPartial(e, this);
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
          return ["ReindexPluginDiff|1 name 9|2 display_name 9|3 status 9|4 component_changes #0*|5 metadata_changes 9*", dF];
        }
      }
      class mF extends R {
        constructor(e) {
          super(), this.newPlugins = 0, this.removedPlugins = 0, this.updatedPlugins = 0, this.unchangedPlugins = 0, this.totalNewComponents = 0, this.totalRemovedComponents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mF, e, t);
        }
        static $() {
          return ["ReindexSummary|1 new_plugins 5|2 removed_plugins 5|3 updated_plugins 5|4 unchanged_plugins 5|5 total_new_components 5|6 total_removed_components 5"];
        }
      }
      class hF extends R {
        constructor(e) {
          super(), this.publisherName = "", this.gitUrl = "", this.gitRef = "", this.commitSha = "", this.pluginDiffs = [], this.newCommitCount = 0, this.conflictingNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hF, e, t);
        }
        static $() {
          return ["PreviewReindexPluginRepoResponse|1 publisher_name 9|2 git_url 9|3 git_ref 9|4 commit_sha 9|5 plugin_diffs #0*|6 summary #1|7 new_commit_count 5|8 conflicting_names 9*", pF, mF];
        }
      }
      class fF extends R {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.gitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fF, e, t);
        }
        static $() {
          return ["PreviewReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 pinned_git_ref 9?|5 release_tag 9?"];
        }
      }
      class gF extends R {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.gitUrl = "", this.deprecateRemoved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gF, e, t);
        }
        static $() {
          return ["ApplyReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 deprecate_removed 8|5 release_tag 9?"];
        }
      }
      class yF extends R {
        constructor(e) {
          super(), this.createdCount = 0, this.updatedCount = 0, this.deprecatedCount = 0, this.createdPluginNames = [], this.updatedPluginNames = [], this.deprecatedPluginNames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yF, e, t);
        }
        static $() {
          return ["ApplyReindexPluginRepoResponse|1 created_count 5|2 updated_count 5|3 deprecated_count 5|4 created_plugin_names 9*|5 updated_plugin_names 9*|6 deprecated_plugin_names 9*"];
        }
      }
      class wF extends R {
        constructor(e) {
          super(), this.marketplaceId = n.protoInt64.zero, this.distributionGitUrl = "", this.originRepoUuid = "", this.acknowledgeDistributionRisk = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wF, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceOriginDistributionInternalRequest|1 marketplace_id 3|2 distribution_git_url 9|3 origin_repo_uuid 9|4 acknowledge_distribution_risk 8"];
        }
      }
      class vF extends R {
        constructor(e) {
          super(), this.changed = !1, this.distributionGitUrl = "", this.originRepoUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vF, e, t);
        }
        static $() {
          return ["UpdateTeamMarketplaceOriginDistributionInternalResponse|1 changed 8|2 distribution_git_url 9|3 origin_repo_uuid 9"];
        }
      }
      class _F extends R {
        constructor(e) {
          super(), this.cursorUserId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_F, e, t);
        }
        static $() {
          return ["GetXaiEmailEligibilityInternalRequest|1 cursor_user_id 3"];
        }
      }
      class bF extends R {
        constructor(e) {
          super(), this.kind = Dr.UNSPECIFIED, this.accountExists = !1, this.xaiUserId = "", this.shouldBeSuggested = !1, this.unificationStatus = qr.UNSPECIFIED, this.isLinkedToDifferentEmail = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bF, e, t);
        }
        static $() {
          return ["GetXaiEmailEligibilityInternalResponse|1 kind #0|2 account_exists 8|3 xai_user_id 9|4 should_be_suggested 8|5 unification_status #1|6 is_linked_to_different_email 8", Dr, qr];
        }
      }
      class SF extends R {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.fromGitUrl = "", this.toGitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SF, e, t);
        }
        static $() {
          return ["PreviewMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?"];
        }
      }
      class kF extends R {
        constructor(e) {
          super(), this.publisherName = "", this.fromGitUrl = "", this.toGitUrl = "", this.gitUrl = "", this.gitRef = "", this.commitSha = "", this.pluginDiffs = [], this.conflictingNames = [], this.targetRepoNameConflicts = [], this.deprecatedSourceNameConflicts = [], this.canApply = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kF, e, t);
        }
        static $() {
          return ["PreviewMigrateReindexPluginRepoResponse|1 publisher_name 9|2 from_git_url 9|3 to_git_url 9|4 git_url 9|5 git_ref 9|6 commit_sha 9|7 plugin_diffs #0*|8 summary #1|9 conflicting_names 9*|10 target_repo_name_conflicts 9*|11 deprecated_source_name_conflicts 9*|12 can_apply 8", pF, mF];
        }
      }
      class xF extends R {
        constructor(e) {
          super(), this.publisherId = n.protoInt64.zero, this.fromGitUrl = "", this.toGitUrl = "", this.deprecateRemoved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xF, e, t);
        }
        static $() {
          return ["ApplyMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?|6 deprecate_removed 8"];
        }
      }
      class EF extends R {
        constructor(e) {
          super(), this.migratedCount = 0, this.createdCount = 0, this.updatedCount = 0, this.deprecatedCount = 0, this.createdPluginNames = [], this.updatedPluginNames = [], this.deprecatedPluginNames = [], this.toGitUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new EF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new EF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new EF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(EF, e, t);
        }
        static $() {
          return ["ApplyMigrateReindexPluginRepoResponse|1 migrated_count 5|2 created_count 5|3 updated_count 5|4 deprecated_count 5|5 created_plugin_names 9*|6 updated_plugin_names 9*|7 deprecated_plugin_names 9*|8 to_git_url 9"];
        }
      }
      class IF extends R {
        constructor(e) {
          super(), this.targetUserId = n.protoInt64.zero, this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IF, e, t);
        }
        static $() {
          return ["CreateSupportImpersonationSessionInternalRequest|1 target_user_id 3|2 reason 9"];
        }
      }
      class TF extends R {
        constructor(e) {
          super(), this.redemptionCode = "", this.targetEmail = "", this.targetAuthId = "", this.redemptionExpiresAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TF, e, t);
        }
        static $() {
          return ["CreateSupportImpersonationSessionInternalResponse|1 redemption_code 9|2 target_email 9|3 target_auth_id 9|4 redemption_expires_at_ms 3"];
        }
      }
      class CF extends R {
        constructor(e) {
          super(), this.organizationPublicId = "", this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CF, e, t);
        }
        static $() {
          return ["RemoveOrganizationMemberInternalRequest|1 organization_public_id 9|2 user_id 5"];
        }
      }
      class PF extends R {
        constructor(e) {
          super(), this.removed = !1, this.removedTeamIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PF, e, t);
        }
        static $() {
          return ["RemoveOrganizationMemberInternalResponse|1 removed 8|2 removed_team_ids 5*"];
        }
      }
      class AF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AF, e, t);
        }
        static $() {
          return ["SubmitPluginForApprovalRequest|1 plugin_id 3"];
        }
      }
      class RF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RF, e, t);
        }
        static $() {
          return ["SubmitPluginForApprovalResponse|1 plugin #0", vN];
        }
      }
      class MF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new MF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new MF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new MF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(MF, e, t);
        }
        static $() {
          return ["ApprovePluginRequest|1 plugin_id 3"];
        }
      }
      class JF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JF, e, t);
        }
        static $() {
          return ["ApprovePluginResponse|1 plugin #0", vN];
        }
      }
      class OF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OF, e, t);
        }
        static $() {
          return ["RejectPluginRequest|1 plugin_id 3|2 reason 9?"];
        }
      }
      class BF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BF, e, t);
        }
        static $() {
          return ["RejectPluginResponse|1 plugin #0", vN];
        }
      }
      class DF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DF, e, t);
        }
        static $() {
          return ["ListUserPluginInstallsRequest|1 use_replica 8?"];
        }
      }
      class qF extends R {
        constructor(e) {
          super(), this.installs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qF, e, t);
        }
        static $() {
          return ["ListUserPluginInstallsResponse|1 installs #0*", bN];
        }
      }
      class NF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NF, e, t);
        }
        static $() {
          return ["InstallUserPluginRequest|1 plugin_id 3|4 pinned_git_ref 9?|5 variables #0", n.Struct];
        }
      }
      class FF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FF, e, t);
        }
        static $() {
          return ["InstallUserPluginResponse|1 install #0", bN];
        }
      }
      class UF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new UF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new UF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new UF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(UF, e, t);
        }
        static $() {
          return ["UpdateUserPluginInstallRequest|1 plugin_id 3|3 is_enabled 8?|5 pinned_git_ref 9?|6 variables #0", n.Struct];
        }
      }
      class LF extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LF, e, t);
        }
        static $() {
          return ["UpdateUserPluginInstallResponse|1 install #0", bN];
        }
      }
      class $F extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $F().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $F().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $F().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($F, e, t);
        }
        static $() {
          return ["UninstallUserPluginRequest|1 plugin_id 3"];
        }
      }
      class jF extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jF, e, t);
        }
        static $() {
          return ["UninstallUserPluginResponse|1 success 8"];
        }
      }
      class GF extends R {
        constructor(e) {
          super(), this.pluginId = n.protoInt64.zero, this.memberInstallCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new GF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new GF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new GF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(GF, e, t);
        }
        static $() {
          return ["TeamPluginPopularityCount|1 plugin_id 3|2 member_install_count 5"];
        }
      }
      class zF extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zF, e, t);
        }
        static $() {
          return ["GetTeamPluginPopularityRequest|1 team_id 5|2 use_replica 8?"];
        }
      }
      class WF extends R {
        constructor(e) {
          super(), this.counts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new WF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new WF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new WF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(WF, e, t);
        }
        static $() {
          return ["GetTeamPluginPopularityResponse|1 counts #0*", GF];
        }
      }
      class HF extends R {
        constructor(e) {
          super(), this.teamId = 0, this.primitiveType = Nr.UNSPECIFIED, this.interval = Fr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HF, e, t);
        }
        static $() {
          return ["GetTeamPluginPrimitiveUsageRequest|1 team_id 5|2 primitive_type #0|3 interval #1|4 limit 5?|5 page_number 5?", Nr, Fr];
        }
      }
      class KF extends R {
        constructor(e) {
          super(), this.primitiveName = "", this.pluginId = n.protoInt64.zero, this.primitiveType = Nr.UNSPECIFIED, this.usageCount = n.protoInt64.zero, this.humanUsageCount = n.protoInt64.zero, this.agentUsageCount = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KF, e, t);
        }
        static $() {
          return ["TeamPluginPrimitiveUsageRow|1 primitive_name 9|2 plugin_id 3|3 primitive_type #0|4 usage_count 4|5 human_usage_count 4|6 agent_usage_count 4", Nr];
        }
      }
      class VF extends R {
        constructor(e) {
          super(), this.rows = [], this.hasMore = !1, this.pageSize = 0, this.pageNumber = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VF, e, t);
        }
        static $() {
          return ["GetTeamPluginPrimitiveUsageResponse|1 rows #0*|2 has_more 8|3 page_size 5|4 page_number 5", KF];
        }
      }
      class YF extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YF, e, t);
        }
        static $() {
          return ["ListTeamAvailableMarketplacePluginsRequest|1 team_id 5|2 search 9?|3 page_size 5?|4 page_token 9?|5 sort_by_team_popularity 8?|6 offset 5?"];
        }
      }
      class QF extends R {
        constructor(e) {
          super(), this.plugins = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QF, e, t);
        }
        static $() {
          return ["ListTeamAvailableMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 total_count 5?", vN];
        }
      }
      class XF extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XF, e, t);
        }
        static $() {
          return ["GetTeamPinnedMarketplacePluginsRequest|1 team_id 5"];
        }
      }
      class ZF extends R {
        constructor(e) {
          super(), this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZF().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZF().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZF().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZF, e, t);
        }
        static $() {
          return ["GetTeamPinnedMarketplacePluginsResponse|1 plugins #0*", vN];
        }
      }
      class eU extends R {
        constructor(e) {
          super(), this.teamId = 0, this.pluginIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eU, e, t);
        }
        static $() {
          return ["UpdateTeamPinnedMarketplacePluginsRequest|1 team_id 5|2 plugin_ids 3*"];
        }
      }
      class tU extends R {
        constructor(e) {
          super(), this.plugins = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tU, e, t);
        }
        static $() {
          return ["UpdateTeamPinnedMarketplacePluginsResponse|1 plugins #0*", vN];
        }
      }
      class rU extends R {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rU, e, t);
        }
        static $() {
          return ["InstallTeamPluginRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
        }
      }
      class nU extends R {
        constructor(e) {
          super(), this.serverId = n.protoInt64.zero, this.name = "", this.type = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nU, e, t);
        }
        static $() {
          return ["TeamPluginMcpServer|1 server_id 3|2 name 9|3 type 9"];
        }
      }
      class sU extends R {
        constructor(e) {
          super(), this.mcpServers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sU, e, t);
        }
        static $() {
          return ["InstallTeamPluginResponse|1 install #0|2 mcp_servers #1*", SN, nU];
        }
      }
      class oU extends R {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oU, e, t);
        }
        static $() {
          return ["UpdateTeamPluginInstallRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
        }
      }
      class iU extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iU, e, t);
        }
        static $() {
          return ["UpdateTeamPluginInstallResponse|1 install #0", SN];
        }
      }
      class aU extends R {
        constructor(e) {
          super(), this.teamId = 0, this.pluginId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aU, e, t);
        }
        static $() {
          return ["UninstallTeamPluginRequest|1 team_id 5|2 plugin_id 3"];
        }
      }
      class cU extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cU, e, t);
        }
        static $() {
          return ["UninstallTeamPluginResponse|1 success 8"];
        }
      }
      class lU extends R {
        constructor(e) {
          super(), this.excludeConfiguredVariables = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lU().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lU().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lU().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lU, e, t);
        }
        static $() {
          return ["GetEffectiveUserPluginsRequest|1 use_replica 8?|2 team_id 5?|4 exclude_configured_variables 8"];
        }
      }