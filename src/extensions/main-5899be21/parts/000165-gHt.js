class gHt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.environmentJson = "", this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, this.id = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gHt, t, r);
      }
      static $() {
        return ["PersonalEnvironment|1 repo_url 9|2 environment_json 9|3 created_at_ms 3|4 updated_at_ms 3|5 id 3|6 environment_public_id 9?"];
      }
    }
    class _Ht extends bDt {
      constructor(t) {
        super(), this.environments = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Ht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Ht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Ht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Ht, t, r);
      }
      static $() {
        return ["ListPersonalEnvironmentsResponse|1 environments #0*", gHt];
      }
    }
    class yHt extends bDt {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yHt, t, r);
      }
      static $() {
        return ["DeletePersonalEnvironmentJsonRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", tFt];
      }
    }
    class wHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wHt, t, r);
      }
      static $() {
        return ["DeletePersonalEnvironmentJsonResponse"];
      }
    }
    class JHt extends bDt {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.environmentType = rFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JHt, t, r);
      }
      static $() {
        return ["PublishEnvironmentRequest|1 id 3|2 environment_type #0", rFt];
      }
    }
    class SHt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.prUrl = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SHt, t, r);
      }
      static $() {
        return ["PublishEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
      }
    }
    class BHt extends bDt {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BHt, t, r);
      }
      static $() {
        return ["PublishPersonalEnvironmentRequest|1 id 3"];
      }
    }
    class qHt extends bDt {
      constructor(t) {
        super(), this.success = !1, this.prUrl = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qHt, t, r);
      }
      static $() {
        return ["PublishPersonalEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
      }
    }
    class bHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bHt, t, r);
      }
      static $() {
        return ["ListTeamEnvironmentsRequest|1 limit 5?|2 existence_only 8?"];
      }
    }
    class vHt extends bDt {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.teamId = 0, this.repoUrl = "", this.environmentJson = "", this.createdByUserId = 0, this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, this.scmRepoNodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vHt, t, r);
      }
      static $() {
        return ["TeamEnvironment|1 id 3|2 team_id 5|3 repo_url 9|4 environment_json 9|5 created_by_user_id 5|6 created_at_ms 3|7 updated_at_ms 3|8 scm_repo_node_id 9|9 git_enterprise_uuid 9?|10 environment_public_id 9?"];
      }
    }
    class kHt extends bDt {
      constructor(t) {
        super(), this.environments = [], this.hasEnvironmentsHiddenByRepoAccess = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kHt, t, r);
      }
      static $() {
        return ["ListTeamEnvironmentsResponse|1 environments #0*|2 has_environments_hidden_by_repo_access 8|3 has_any_team_environment 8?", vHt];
      }
    }
    class PHt extends bDt {
      constructor(t) {
        super(), this.repositoryScopeRepoUrls = [], this.filterRepoUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PHt, t, r);
      }
      static $() {
        return ["ListEnvironmentsRequest|1 limit 5?|6 page_token 9?|7 search_query 9?|2 include_environment_json 8?|3 repository_scope_repo_urls 9*|4 include_repository_scope_environments 8?|5 include_environments_without_repo_access 8?|9 filter_repo_urls 9*"];
      }
    }
    class IHt extends bDt {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.publicId = "", this.name = "", this.scope = eFt.UNSPECIFIED, this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, this.ineligibleRepoUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IHt, t, r);
      }
      static $() {
        return ["LogicalEnvironment|1 id 3|2 public_id 9|3 name 9|4 scope #0|5 owning_team 5?|6 owning_user 5?|7 repo_config #1?|8 created_at_ms 3|9 updated_at_ms 3|10 environment_json 9?|11 latest_environment_version_public_id 9?|12 ineligibility_reason #2?|13 ineligible_repo_urls 9*", eFt, MKt, nFt];
      }
    }
    class THt extends bDt {
      constructor(t) {
        super(), this.environments = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new THt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new THt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new THt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(THt, t, r);
      }
      static $() {
        return ["ListEnvironmentsResponse|1 environments #0*|2 dashboard_scope_id 9?|3 has_more 8|4 next_page_token 9?", IHt];
      }
    }
    class xHt extends bDt {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xHt, t, r);
      }
      static $() {
        return ["GetEnvironmentRequest|1 public_id 9|2 include_environment_json 8?"];
      }
    }
    class EHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EHt, t, r);
      }
      static $() {
        return ["GetEnvironmentResponse|1 environment #0?", IHt];
      }
    }
    class RHt extends bDt {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RHt, t, r);
      }
      static $() {
        return ["RenameEnvironmentRequest|1 public_id 9|2 name 9?|3 write_source #0?", tFt];
      }
    }
    class CHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CHt, t, r);
      }
      static $() {
        return ["RenameEnvironmentResponse"];
      }
    }
    class UHt extends bDt {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UHt, t, r);
      }
      static $() {
        return ["MigrateEnvironmentToOriginRequest|1 public_id 9"];
      }
    }
    class AHt extends bDt {
      constructor(t) {
        super(), this.newEnvironmentPublicId = "", this.repoUrls = [], this.copiedSecretCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AHt, t, r);
      }
      static $() {
        return ["MigrateEnvironmentToOriginResponse|1 new_environment_public_id 9|2 repo_urls 9*|3 copied_secret_count 5"];
      }
    }
    class OHt extends bDt {
      constructor(t) {
        super(), this.publicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OHt, t, r);
      }
      static $() {
        return ["DuplicateEnvironmentRequest|1 public_id 9|2 name 9?"];
      }
    }
    class NHt extends bDt {
      constructor(t) {
        super(), this.newEnvironmentPublicId = "", this.name = "", this.copiedSecretCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NHt, t, r);
      }
      static $() {
        return ["DuplicateEnvironmentResponse|1 new_environment_public_id 9|2 name 9|3 copied_secret_count 5"];
      }
    }
    class MHt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.workspaceRootPath = "", this.commitHashHex = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MHt, t, r);
      }
      static $() {
        return ["EnvironmentBuildRepoCommit|1 repo_url 9|2 workspace_root_path 9|3 commit_hash_hex 9"];
      }
    }
    class $Ht extends bDt {
      constructor(t) {
        super(), this.buildId = "", this.environmentPublicId = "", this.status = sFt.UNSPECIFIED, this.triggerType = iFt.UNSPECIFIED, this.source = oFt.UNSPECIFIED, this.createdAtMs = a.protoInt64.zero, this.updatedAtMs = a.protoInt64.zero, this.isDraft = !1, this.hasRefOverrides = !1, this.requestedRefs = [], this.repoCommits = [], this.willAdoptEnvironmentSettingsOnActivate = !1, this.snapshotReapState = uFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Ht().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Ht().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Ht().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Ht, t, r);
      }
      static $() {
        return ["EnvironmentBuildRow|1 build_id 9|2 environment_public_id 9|3 status #0|4 trigger_type #1|5 source #2|6 failure_type #3?|7 environment_version_id 3?|8 user_facing_snapshot_id 9?|9 created_at_ms 3|10 updated_at_ms 3|11 completed_at_ms 3?|12 is_draft 8|13 has_ref_overrides 8|14 requested_refs #4*|15 repo_commits #5*|16 created_by_display 9?|17 will_adopt_environment_settings_on_activate 8|18 source_bc_id 9?|19 failure_code 9?|20 snapshot_reap_state #6", sFt, iFt, oFt, aFt, $Kt, MHt, uFt];
      }
    }
    class DHt extends bDt {
      constructor(t) {
        super(), this.createdAtMs = a.protoInt64.zero, this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DHt, t, r);
      }
      static $() {
        return ["EnvironmentBuildsCursor|1 created_at_ms 3|2 build_id 9"];
      }
    }
    class FHt extends bDt {
      constructor(t) {
        super(), this.environmentPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FHt, t, r);
      }
      static $() {
        return ["ListEnvironmentBuildsRequest|1 environment_public_id 9|2 cursor #0?", DHt];
      }
    }
    class LHt extends bDt {
      constructor(t) {
        super(), this.rows = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LHt, t, r);
      }
      static $() {
        return ["ListEnvironmentBuildsResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?|4 latest_boot_build_id 9?", $Ht, DHt];
      }
    }
    class GHt extends bDt {
      constructor(t) {
        super(), this.environmentPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GHt, t, r);
      }
      static $() {
        return ["GetEnvironmentActiveBuildRequest|1 environment_public_id 9"];
      }
    }
    class zHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zHt, t, r);
      }
      static $() {
        return ["GetEnvironmentActiveBuildResponse|1 row #0?", $Ht];
      }
    }
    class KHt extends bDt {
      constructor(t) {
        super(), this.environmentPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KHt, t, r);
      }
      static $() {
        return ["GetEnvironmentPersistentRecurringBuildFailuresRequest|1 environment_public_id 9"];
      }
    }
    class jHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jHt, t, r);
      }
      static $() {
        return ["GetEnvironmentPersistentRecurringBuildFailuresResponse|1 failure #0?", VHt];
      }
    }
    class VHt extends bDt {
      constructor(t) {
        super(), this.consecutiveFailedCount = 0, this.firstFailedAtMs = a.protoInt64.zero, this.lastFailedAtMs = a.protoInt64.zero, this.latestFailedBuildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VHt, t, r);
      }
      static $() {
        return ["PersistentRecurringBuildFailure|1 consecutive_failed_count 13|2 first_failed_at_ms 3|3 last_failed_at_ms 3|4 latest_failed_build_id 9"];
      }
    }
    class HHt extends bDt {
      constructor(t) {
        super(), this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HHt, t, r);
      }
      static $() {
        return ["GetEnvironmentBuildRequest|1 build_id 9"];
      }
    }
    class WHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WHt, t, r);
      }
      static $() {
        return ["GetEnvironmentBuildResponse|1 row #0", $Ht];
      }
    }
    class QHt extends bDt {
      constructor(t) {
        super(), this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QHt, t, r);
      }
      static $() {
        return ["GetEnvironmentBuildConfigRequest|1 build_id 9"];
      }
    }
    class YHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YHt, t, r);
      }
      static $() {
        return ["GetEnvironmentBuildConfigResponse|1 environment_version #0?", _Wt];
      }
    }
    class XHt extends bDt {
      constructor(t) {
        super(), this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XHt, t, r);
      }
      static $() {
        return ["UpdateEnvironmentBuildRequest|1 build_id 9|2 is_draft 8?"];
      }
    }
    class ZHt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZHt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZHt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZHt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZHt, t, r);
      }
      static $() {
        return ["UpdateEnvironmentBuildResponse|1 row #0", $Ht];
      }
    }
    class tWt extends bDt {
      constructor(t) {
        super(), this.environmentPublicId = "", this.refs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tWt, t, r);
      }
      static $() {
        return ["TriggerEnvironmentBuildRequest|1 environment_public_id 9|2 is_draft 8?|3 refs #0*", $Kt];
      }
    }
    class rWt extends bDt {
      constructor(t) {
        super(), this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rWt, t, r);
      }
      static $() {
        return ["TriggerEnvironmentBuildResponse|1 build_id 9|2 row #0", $Ht];
      }
    }
    class eWt extends bDt {
      constructor(t) {
        super(), this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eWt, t, r);
      }
      static $() {
        return ["AttachEnvironmentBuildLogRequest|1 build_id 9|2 cursor 9?"];
      }
    }
    class nWt extends bDt {
      constructor(t) {
        super(), this.text = "", this.nextCursor = "", this.status = sFt.UNSPECIFIED, this.logComplete = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nWt, t, r);
      }
      static $() {
        return ["AttachEnvironmentBuildLogResponse|1 text 9|2 next_cursor 9|3 status #0|4 log_complete 8", sFt];
      }
    }
    class sWt extends bDt {
      constructor(t) {
        super(), this.buildId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sWt, t, r);
      }
      static $() {
        return ["CancelEnvironmentBuildRequest|1 build_id 9"];
      }
    }
    class iWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iWt, t, r);
      }
      static $() {
        return ["CancelEnvironmentBuildResponse|1 row #0", $Ht];
      }
    }
    class oWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oWt, t, r);
      }
      static $() {
        return ["EnvironmentBuildSettings|1 fast_forward_default_branch 8?|3 auto_fast_forward_staleness_hours 5?|2 builds_enabled 8?"];
      }
    }
    class aWt extends bDt {
      constructor(t) {
        super(), this.environmentPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aWt, t, r);
      }
      static $() {
        return ["GetEnvironmentBuildSettingsRequest|1 environment_public_id 9"];
      }
    }
    class uWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uWt, t, r);
      }
      static $() {
        return ["GetEnvironmentBuildSettingsResponse|1 settings #0", oWt];
      }
    }
    class cWt extends bDt {
      constructor(t) {
        super(), this.environmentPublicId = "", this.clearFastForwardDefaultBranch = !1, this.clearBuildsEnabled = !1, this.clearAutoFastForwardStalenessHours = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cWt, t, r);
      }
      static $() {
        return ["UpdateEnvironmentBuildSettingsRequest|1 environment_public_id 9|2 fast_forward_default_branch 8?|3 clear_fast_forward_default_branch 8|4 builds_enabled 8?|5 clear_builds_enabled 8|6 auto_fast_forward_staleness_hours 5?|7 clear_auto_fast_forward_staleness_hours 8"];
      }
    }
    class lWt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lWt, t, r);
      }
      static $() {
        return ["UpdateEnvironmentBuildSettingsResponse|1 settings #0", oWt];
      }
    }
    class mWt extends bDt {
      constructor(t) {
        super(), this.ownerId = {
          case: void 0
        }, this.writeSource = tFt.UNSPECIFIED, this.reusePolicy = cFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mWt, t, r);
      }
      static $() {
        return ["ResolveOrCreateMultiRepoEnvironmentRequest|1 user_id 5 owner_id|2 team_id 5 owner_id|3 service_account_id 9 owner_id|4 repo_config #0|5 write_source #1|6 reuse_policy #2", MKt, tFt, cFt];
      }
    }
    class dWt extends bDt {
      constructor(t) {
        super(), this.created = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dWt, t, r);
      }
      static $() {
        return ["ResolveOrCreateMultiRepoEnvironmentResponse|1 environment #0|2 created 8", IHt];
      }
    }
    class fWt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.targetScope = eFt.UNSPECIFIED, this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fWt, t, r);
      }
      static $() {
        return ["ResolveOrCreateDraftEnvironmentRequest|1 bc_id 9|2 target_scope #0|3 repo_url 9|4 repo_config #1?", eFt, MKt];
      }
    }
    class pWt extends bDt {
      constructor(t) {
        super(), this.created = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pWt, t, r);
      }
      static $() {
        return ["ResolveOrCreateDraftEnvironmentResponse|1 environment #0|2 created 8", IHt];
      }
    }
    class hWt extends bDt {
      constructor(t) {
        super(), this.repoUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hWt, t, r);
      }
      static $() {
        return ["RepoConfigSummary|1 repo_urls 9*|2 environment_json_path 9?"];
      }
    }
    class gWt extends bDt {
      constructor(t) {
        super(), this.restoredFromEnvironmentVersionPublicId = "", this.restoredFromSourceKind = lFt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gWt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gWt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gWt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gWt, t, r);
      }
      static $() {
        return ["EnvironmentVersionRestoreMetadata|1 restored_from_environment_version_public_id 9|2 restored_from_source_kind #0|3 restored_from_environment_public_id 9?|4 restored_from_environment_name 9?|5 restored_from_snapshot_id 9?", lFt];
      }
    }
    class _Wt extends bDt {
      constructor(t) {
        super(), this.publicId = "", this.sourceKind = lFt.UNSPECIFIED, this.createdAtMs = a.protoInt64.zero, this.environmentJsonEffectivelyEmpty = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Wt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Wt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Wt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Wt, t, r);
      }
      static $() {
        return ["EnvironmentVersionSummary|1 public_id 9|2 source_kind #0|3 commit_hash 9?|4 environment_public_id 9?|5 repo_config #1?|6 created_at_ms 3|7 environment_json 9?|8 environment_name 9?|9 snapshot_id 9?|10 recorded_via 9?|11 update_script 9?|12 environment_json_effectively_empty 8|13 environment_json_restricted 8?", lFt, hWt];
      }
    }