class SUt extends $2 {
      constructor(t) {
        super(), this.publisherName = "", this.gitUrl = "", this.gitRef = "", this.commitSha = "", this.pluginDiffs = [], this.newCommitCount = 0, this.conflictingNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SUt, t, r);
      }
      static $() {
        return ["PreviewReindexPluginRepoResponse|1 publisher_name 9|2 git_url 9|3 git_ref 9|4 commit_sha 9|5 plugin_diffs #0*|6 summary #1|7 new_commit_count 5|8 conflicting_names 9*", wUt, JUt];
      }
    }
    class BUt extends $2 {
      constructor(t) {
        super(), this.publisherId = a.protoInt64.zero, this.gitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BUt, t, r);
      }
      static $() {
        return ["PreviewReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 pinned_git_ref 9?|5 release_tag 9?"];
      }
    }
    class qUt extends $2 {
      constructor(t) {
        super(), this.publisherId = a.protoInt64.zero, this.gitUrl = "", this.deprecateRemoved = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qUt, t, r);
      }
      static $() {
        return ["ApplyReindexPluginRepoInternalRequest|1 publisher_id 3|2 git_url 9|3 git_ref 9?|4 deprecate_removed 8|5 release_tag 9?"];
      }
    }
    class bUt extends $2 {
      constructor(t) {
        super(), this.createdCount = 0, this.updatedCount = 0, this.deprecatedCount = 0, this.createdPluginNames = [], this.updatedPluginNames = [], this.deprecatedPluginNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bUt, t, r);
      }
      static $() {
        return ["ApplyReindexPluginRepoResponse|1 created_count 5|2 updated_count 5|3 deprecated_count 5|4 created_plugin_names 9*|5 updated_plugin_names 9*|6 deprecated_plugin_names 9*"];
      }
    }
    class vUt extends $2 {
      constructor(t) {
        super(), this.marketplaceId = a.protoInt64.zero, this.distributionGitUrl = "", this.originRepoUuid = "", this.acknowledgeDistributionRisk = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vUt, t, r);
      }
      static $() {
        return ["UpdateTeamMarketplaceOriginDistributionInternalRequest|1 marketplace_id 3|2 distribution_git_url 9|3 origin_repo_uuid 9|4 acknowledge_distribution_risk 8"];
      }
    }
    class kUt extends $2 {
      constructor(t) {
        super(), this.changed = !1, this.distributionGitUrl = "", this.originRepoUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kUt, t, r);
      }
      static $() {
        return ["UpdateTeamMarketplaceOriginDistributionInternalResponse|1 changed 8|2 distribution_git_url 9|3 origin_repo_uuid 9"];
      }
    }
    class PUt extends $2 {
      constructor(t) {
        super(), this.cursorUserId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PUt, t, r);
      }
      static $() {
        return ["GetXaiEmailEligibilityInternalRequest|1 cursor_user_id 3"];
      }
    }
    class IUt extends $2 {
      constructor(t) {
        super(), this.kind = z8.UNSPECIFIED, this.accountExists = !1, this.xaiUserId = "", this.shouldBeSuggested = !1, this.unificationStatus = K8.UNSPECIFIED, this.isLinkedToDifferentEmail = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IUt, t, r);
      }
      static $() {
        return ["GetXaiEmailEligibilityInternalResponse|1 kind #0|2 account_exists 8|3 xai_user_id 9|4 should_be_suggested 8|5 unification_status #1|6 is_linked_to_different_email 8", z8, K8];
      }
    }
    class TUt extends $2 {
      constructor(t) {
        super(), this.publisherId = a.protoInt64.zero, this.fromGitUrl = "", this.toGitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TUt, t, r);
      }
      static $() {
        return ["PreviewMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?"];
      }
    }
    class xUt extends $2 {
      constructor(t) {
        super(), this.publisherName = "", this.fromGitUrl = "", this.toGitUrl = "", this.gitUrl = "", this.gitRef = "", this.commitSha = "", this.pluginDiffs = [], this.conflictingNames = [], this.targetRepoNameConflicts = [], this.deprecatedSourceNameConflicts = [], this.canApply = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xUt, t, r);
      }
      static $() {
        return ["PreviewMigrateReindexPluginRepoResponse|1 publisher_name 9|2 from_git_url 9|3 to_git_url 9|4 git_url 9|5 git_ref 9|6 commit_sha 9|7 plugin_diffs #0*|8 summary #1|9 conflicting_names 9*|10 target_repo_name_conflicts 9*|11 deprecated_source_name_conflicts 9*|12 can_apply 8", wUt, JUt];
      }
    }
    class EUt extends $2 {
      constructor(t) {
        super(), this.publisherId = a.protoInt64.zero, this.fromGitUrl = "", this.toGitUrl = "", this.deprecateRemoved = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EUt, t, r);
      }
      static $() {
        return ["ApplyMigrateReindexPluginRepoInternalRequest|1 publisher_id 3|2 from_git_url 9|3 to_git_url 9|4 git_ref 9?|5 release_tag 9?|6 deprecate_removed 8"];
      }
    }
    class RUt extends $2 {
      constructor(t) {
        super(), this.migratedCount = 0, this.createdCount = 0, this.updatedCount = 0, this.deprecatedCount = 0, this.createdPluginNames = [], this.updatedPluginNames = [], this.deprecatedPluginNames = [], this.toGitUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RUt, t, r);
      }
      static $() {
        return ["ApplyMigrateReindexPluginRepoResponse|1 migrated_count 5|2 created_count 5|3 updated_count 5|4 deprecated_count 5|5 created_plugin_names 9*|6 updated_plugin_names 9*|7 deprecated_plugin_names 9*|8 to_git_url 9"];
      }
    }
    class CUt extends $2 {
      constructor(t) {
        super(), this.targetUserId = a.protoInt64.zero, this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CUt, t, r);
      }
      static $() {
        return ["CreateSupportImpersonationSessionInternalRequest|1 target_user_id 3|2 reason 9"];
      }
    }
    class UUt extends $2 {
      constructor(t) {
        super(), this.redemptionCode = "", this.targetEmail = "", this.targetAuthId = "", this.redemptionExpiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UUt, t, r);
      }
      static $() {
        return ["CreateSupportImpersonationSessionInternalResponse|1 redemption_code 9|2 target_email 9|3 target_auth_id 9|4 redemption_expires_at_ms 3"];
      }
    }
    class AUt extends $2 {
      constructor(t) {
        super(), this.organizationPublicId = "", this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AUt, t, r);
      }
      static $() {
        return ["RemoveOrganizationMemberInternalRequest|1 organization_public_id 9|2 user_id 5"];
      }
    }
    class OUt extends $2 {
      constructor(t) {
        super(), this.removed = !1, this.removedTeamIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OUt, t, r);
      }
      static $() {
        return ["RemoveOrganizationMemberInternalResponse|1 removed 8|2 removed_team_ids 5*"];
      }
    }
    class NUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NUt, t, r);
      }
      static $() {
        return ["SubmitPluginForApprovalRequest|1 plugin_id 3"];
      }
    }
    class MUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MUt, t, r);
      }
      static $() {
        return ["SubmitPluginForApprovalResponse|1 plugin #0", kCt];
      }
    }
    class $Ut extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Ut().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Ut().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Ut().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Ut, t, r);
      }
      static $() {
        return ["ApprovePluginRequest|1 plugin_id 3"];
      }
    }
    class DUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DUt, t, r);
      }
      static $() {
        return ["ApprovePluginResponse|1 plugin #0", kCt];
      }
    }
    class FUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FUt, t, r);
      }
      static $() {
        return ["RejectPluginRequest|1 plugin_id 3|2 reason 9?"];
      }
    }
    class LUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LUt, t, r);
      }
      static $() {
        return ["RejectPluginResponse|1 plugin #0", kCt];
      }
    }
    class GUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GUt, t, r);
      }
      static $() {
        return ["ListUserPluginInstallsRequest|1 use_replica 8?"];
      }
    }
    class zUt extends $2 {
      constructor(t) {
        super(), this.installs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zUt, t, r);
      }
      static $() {
        return ["ListUserPluginInstallsResponse|1 installs #0*", ICt];
      }
    }
    class KUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KUt, t, r);
      }
      static $() {
        return ["InstallUserPluginRequest|1 plugin_id 3|4 pinned_git_ref 9?|5 variables #0", a.Struct];
      }
    }
    class jUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jUt, t, r);
      }
      static $() {
        return ["InstallUserPluginResponse|1 install #0", ICt];
      }
    }
    class VUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VUt, t, r);
      }
      static $() {
        return ["UpdateUserPluginInstallRequest|1 plugin_id 3|3 is_enabled 8?|5 pinned_git_ref 9?|6 variables #0", a.Struct];
      }
    }
    class HUt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HUt, t, r);
      }
      static $() {
        return ["UpdateUserPluginInstallResponse|1 install #0", ICt];
      }
    }
    class WUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WUt, t, r);
      }
      static $() {
        return ["UninstallUserPluginRequest|1 plugin_id 3"];
      }
    }
    class QUt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QUt, t, r);
      }
      static $() {
        return ["UninstallUserPluginResponse|1 success 8"];
      }
    }
    class YUt extends $2 {
      constructor(t) {
        super(), this.pluginId = a.protoInt64.zero, this.memberInstallCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YUt, t, r);
      }
      static $() {
        return ["TeamPluginPopularityCount|1 plugin_id 3|2 member_install_count 5"];
      }
    }
    class XUt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XUt, t, r);
      }
      static $() {
        return ["GetTeamPluginPopularityRequest|1 team_id 5|2 use_replica 8?"];
      }
    }
    class ZUt extends $2 {
      constructor(t) {
        super(), this.counts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZUt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZUt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZUt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZUt, t, r);
      }
      static $() {
        return ["GetTeamPluginPopularityResponse|1 counts #0*", YUt];
      }
    }
    class tAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.primitiveType = j8.UNSPECIFIED, this.interval = V8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tAt, t, r);
      }
      static $() {
        return ["GetTeamPluginPrimitiveUsageRequest|1 team_id 5|2 primitive_type #0|3 interval #1|4 limit 5?|5 page_number 5?", j8, V8];
      }
    }
    class rAt extends $2 {
      constructor(t) {
        super(), this.primitiveName = "", this.pluginId = a.protoInt64.zero, this.primitiveType = j8.UNSPECIFIED, this.usageCount = a.protoInt64.zero, this.humanUsageCount = a.protoInt64.zero, this.agentUsageCount = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rAt, t, r);
      }
      static $() {
        return ["TeamPluginPrimitiveUsageRow|1 primitive_name 9|2 plugin_id 3|3 primitive_type #0|4 usage_count 4|5 human_usage_count 4|6 agent_usage_count 4", j8];
      }
    }
    class eAt extends $2 {
      constructor(t) {
        super(), this.rows = [], this.hasMore = !1, this.pageSize = 0, this.pageNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eAt, t, r);
      }
      static $() {
        return ["GetTeamPluginPrimitiveUsageResponse|1 rows #0*|2 has_more 8|3 page_size 5|4 page_number 5", rAt];
      }
    }
    class nAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nAt, t, r);
      }
      static $() {
        return ["ListTeamAvailableMarketplacePluginsRequest|1 team_id 5|2 search 9?|3 page_size 5?|4 page_token 9?|5 sort_by_team_popularity 8?|6 offset 5?"];
      }
    }
    class sAt extends $2 {
      constructor(t) {
        super(), this.plugins = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sAt, t, r);
      }
      static $() {
        return ["ListTeamAvailableMarketplacePluginsResponse|1 plugins #0*|2 next_page_token 9?|3 has_more 8|4 total_count 5?", kCt];
      }
    }
    class iAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iAt, t, r);
      }
      static $() {
        return ["GetTeamPinnedMarketplacePluginsRequest|1 team_id 5"];
      }
    }
    class oAt extends $2 {
      constructor(t) {
        super(), this.plugins = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oAt, t, r);
      }
      static $() {
        return ["GetTeamPinnedMarketplacePluginsResponse|1 plugins #0*", kCt];
      }
    }
    class aAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pluginIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aAt, t, r);
      }
      static $() {
        return ["UpdateTeamPinnedMarketplacePluginsRequest|1 team_id 5|2 plugin_ids 3*"];
      }
    }
    class uAt extends $2 {
      constructor(t) {
        super(), this.plugins = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uAt, t, r);
      }
      static $() {
        return ["UpdateTeamPinnedMarketplacePluginsResponse|1 plugins #0*", kCt];
      }
    }
    class cAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cAt, t, r);
      }
      static $() {
        return ["InstallTeamPluginRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
      }
    }
    class lAt extends $2 {
      constructor(t) {
        super(), this.serverId = a.protoInt64.zero, this.name = "", this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lAt, t, r);
      }
      static $() {
        return ["TeamPluginMcpServer|1 server_id 3|2 name 9|3 type 9"];
      }
    }
    class mAt extends $2 {
      constructor(t) {
        super(), this.mcpServers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mAt, t, r);
      }
      static $() {
        return ["InstallTeamPluginResponse|1 install #0|2 mcp_servers #1*", TCt, lAt];
      }
    }
    class dAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dAt, t, r);
      }
      static $() {
        return ["UpdateTeamPluginInstallRequest|1 team_id 5|2 plugin_id 3|4 is_required 8?|5 pinned_git_ref 9?"];
      }
    }
    class fAt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fAt, t, r);
      }
      static $() {
        return ["UpdateTeamPluginInstallResponse|1 install #0", TCt];
      }
    }
    class pAt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pluginId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pAt, t, r);
      }
      static $() {
        return ["UninstallTeamPluginRequest|1 team_id 5|2 plugin_id 3"];
      }
    }
    class hAt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hAt, t, r);
      }
      static $() {
        return ["UninstallTeamPluginResponse|1 success 8"];
      }
    }
    class gAt extends $2 {
      constructor(t) {
        super(), this.excludeConfiguredVariables = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gAt, t, r);
      }
      static $() {
        return ["GetEffectiveUserPluginsRequest|1 use_replica 8?|2 team_id 5?|4 exclude_configured_variables 8"];
      }
    }
    class _At extends $2 {
      constructor(t) {
        super(), this.isTeamRequired = !1, this.isEnabled = !1, this.hasTeamConfiguredVariables = !1, this.installMode = H8.UNSPECIFIED, this.configuredVariableKeys = [], this.servedBy = I5.UNSPECIFIED, this.viewerCanUnpublish = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _At().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _At().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _At().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_At, t, r);
      }
      static $() {
        return ["EffectivePlugin|1 plugin #0|3 is_team_required 8|4 is_enabled 8|6 pinned_git_ref 9?|7 configured_variables #1|8 has_team_configured_variables 8|9 inline_content_json 9?|10 install_mode #2|11 configured_variable_keys 9*|12 served_by #3|13 viewer_can_unpublish 8", kCt, a.Struct, H8, I5];
      }
    }
    class yAt extends $2 {
      constructor(t) {
        super(), this.plugins = [], this.marketplaces = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yAt, t, r);
      }
      static $() {
        return ["GetEffectiveUserPluginsResponse|1 plugins #0*|2 marketplaces #1*", _At, wCt];
      }
    }
    class wAt extends $2 {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wAt, t, r);
      }
      static $() {
        return ["PluginRef|1 name 9|2 marketplace_name 9?"];
      }
    }
    class JAt extends $2 {
      constructor(t) {
        super(), this.refs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JAt, t, r);
      }
      static $() {
        return ["ResolvePluginsByRefRequest|1 refs #0*", wAt];
      }
    }
    class SAt extends $2 {
      constructor(t) {
        super(), this.plugins = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SAt, t, r);
      }
      static $() {
        return ["ResolvePluginsByRefResponse|1 plugins #0*", kCt];
      }
    }
    class BAt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BAt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BAt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BAt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BAt, t, r);
      }
      static $() {
        return ["ListMarketplacesRequest"];
      }
    }