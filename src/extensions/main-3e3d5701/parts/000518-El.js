class El extends ct {
        constructor(e) {
          super(), this.buildId = "", this.environmentPublicId = "", this.status = $t.UNSPECIFIED, this.triggerType = jt.UNSPECIFIED, this.source = Gt.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.isDraft = !1, this.hasRefOverrides = !1, this.requestedRefs = [], this.repoCommits = [], this.willAdoptEnvironmentSettingsOnActivate = !1, this.snapshotReapState = Wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new El().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new El().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new El().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(El, e, t);
        }
        static $() {
          return ["EnvironmentBuildRow|1 build_id 9|2 environment_public_id 9|3 status #0|4 trigger_type #1|5 source #2|6 failure_type #3?|7 environment_version_id 3?|8 user_facing_snapshot_id 9?|9 created_at_ms 3|10 updated_at_ms 3|11 completed_at_ms 3?|12 is_draft 8|13 has_ref_overrides 8|14 requested_refs #4*|15 repo_commits #5*|16 created_by_display 9?|17 will_adopt_environment_settings_on_activate 8|18 source_bc_id 9?|19 failure_code 9?|20 snapshot_reap_state #6", $t, jt, Gt, zt, Ei, xl, Wt];
        }
      }
      class Il extends ct {
        constructor(e) {
          super(), this.createdAtMs = n.protoInt64.zero, this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Il().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Il().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Il().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Il, e, t);
        }
        static $() {
          return ["EnvironmentBuildsCursor|1 created_at_ms 3|2 build_id 9"];
        }
      }
      class Tl extends ct {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tl, e, t);
        }
        static $() {
          return ["ListEnvironmentBuildsRequest|1 environment_public_id 9|2 cursor #0?", Il];
        }
      }
      class Cl extends ct {
        constructor(e) {
          super(), this.rows = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cl, e, t);
        }
        static $() {
          return ["ListEnvironmentBuildsResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?|4 latest_boot_build_id 9?", El, Il];
        }
      }
      class Pl extends ct {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pl, e, t);
        }
        static $() {
          return ["GetEnvironmentActiveBuildRequest|1 environment_public_id 9"];
        }
      }
      class Al extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Al().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Al().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Al().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Al, e, t);
        }
        static $() {
          return ["GetEnvironmentActiveBuildResponse|1 row #0?", El];
        }
      }
      class Rl extends ct {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rl, e, t);
        }
        static $() {
          return ["GetEnvironmentPersistentRecurringBuildFailuresRequest|1 environment_public_id 9"];
        }
      }
      class Ml extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ml().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ml().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ml().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ml, e, t);
        }
        static $() {
          return ["GetEnvironmentPersistentRecurringBuildFailuresResponse|1 failure #0?", Jl];
        }
      }
      class Jl extends ct {
        constructor(e) {
          super(), this.consecutiveFailedCount = 0, this.firstFailedAtMs = n.protoInt64.zero, this.lastFailedAtMs = n.protoInt64.zero, this.latestFailedBuildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jl, e, t);
        }
        static $() {
          return ["PersistentRecurringBuildFailure|1 consecutive_failed_count 13|2 first_failed_at_ms 3|3 last_failed_at_ms 3|4 latest_failed_build_id 9"];
        }
      }
      class Ol extends ct {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ol().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ol().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ol().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ol, e, t);
        }
        static $() {
          return ["GetEnvironmentBuildRequest|1 build_id 9"];
        }
      }
      class Bl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bl, e, t);
        }
        static $() {
          return ["GetEnvironmentBuildResponse|1 row #0", El];
        }
      }
      class Dl extends ct {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dl, e, t);
        }
        static $() {
          return ["GetEnvironmentBuildConfigRequest|1 build_id 9"];
        }
      }
      class ql extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ql().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ql().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ql().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ql, e, t);
        }
        static $() {
          return ["GetEnvironmentBuildConfigResponse|1 environment_version #0?", nu];
        }
      }
      class Nl extends ct {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nl, e, t);
        }
        static $() {
          return ["UpdateEnvironmentBuildRequest|1 build_id 9|2 is_draft 8?"];
        }
      }
      class Fl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fl, e, t);
        }
        static $() {
          return ["UpdateEnvironmentBuildResponse|1 row #0", El];
        }
      }
      class Ul extends ct {
        constructor(e) {
          super(), this.environmentPublicId = "", this.refs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ul().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ul().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ul().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ul, e, t);
        }
        static $() {
          return ["TriggerEnvironmentBuildRequest|1 environment_public_id 9|2 is_draft 8?|3 refs #0*", Ei];
        }
      }
      class Ll extends ct {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ll().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ll().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ll().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ll, e, t);
        }
        static $() {
          return ["TriggerEnvironmentBuildResponse|1 build_id 9|2 row #0", El];
        }
      }
      class $l extends ct {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($l, e, t);
        }
        static $() {
          return ["AttachEnvironmentBuildLogRequest|1 build_id 9|2 cursor 9?"];
        }
      }
      class jl extends ct {
        constructor(e) {
          super(), this.text = "", this.nextCursor = "", this.status = $t.UNSPECIFIED, this.logComplete = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jl, e, t);
        }
        static $() {
          return ["AttachEnvironmentBuildLogResponse|1 text 9|2 next_cursor 9|3 status #0|4 log_complete 8", $t];
        }
      }
      class Gl extends ct {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gl, e, t);
        }
        static $() {
          return ["CancelEnvironmentBuildRequest|1 build_id 9"];
        }
      }
      class zl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zl, e, t);
        }
        static $() {
          return ["CancelEnvironmentBuildResponse|1 row #0", El];
        }
      }
      class Wl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wl, e, t);
        }
        static $() {
          return ["EnvironmentBuildSettings|1 fast_forward_default_branch 8?|3 auto_fast_forward_staleness_hours 5?|2 builds_enabled 8?"];
        }
      }
      class Hl extends ct {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hl, e, t);
        }
        static $() {
          return ["GetEnvironmentBuildSettingsRequest|1 environment_public_id 9"];
        }
      }
      class Kl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kl, e, t);
        }
        static $() {
          return ["GetEnvironmentBuildSettingsResponse|1 settings #0", Wl];
        }
      }
      class Vl extends ct {
        constructor(e) {
          super(), this.environmentPublicId = "", this.clearFastForwardDefaultBranch = !1, this.clearBuildsEnabled = !1, this.clearAutoFastForwardStalenessHours = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vl, e, t);
        }
        static $() {
          return ["UpdateEnvironmentBuildSettingsRequest|1 environment_public_id 9|2 fast_forward_default_branch 8?|3 clear_fast_forward_default_branch 8|4 builds_enabled 8?|5 clear_builds_enabled 8|6 auto_fast_forward_staleness_hours 5?|7 clear_auto_fast_forward_staleness_hours 8"];
        }
      }
      class Yl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yl, e, t);
        }
        static $() {
          return ["UpdateEnvironmentBuildSettingsResponse|1 settings #0", Wl];
        }
      }
      class Ql extends ct {
        constructor(e) {
          super(), this.ownerId = {
            case: void 0
          }, this.writeSource = Nt.UNSPECIFIED, this.reusePolicy = Ht.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ql().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ql().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ql().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ql, e, t);
        }
        static $() {
          return ["ResolveOrCreateMultiRepoEnvironmentRequest|1 user_id 5 owner_id|2 team_id 5 owner_id|3 service_account_id 9 owner_id|4 repo_config #0|5 write_source #1|6 reuse_policy #2", xi, Nt, Ht];
        }
      }
      class Xl extends ct {
        constructor(e) {
          super(), this.created = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xl, e, t);
        }
        static $() {
          return ["ResolveOrCreateMultiRepoEnvironmentResponse|1 environment #0|2 created 8", hl];
        }
      }
      class Zl extends ct {
        constructor(e) {
          super(), this.bcId = "", this.targetScope = Ut.UNSPECIFIED, this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zl, e, t);
        }
        static $() {
          return ["ResolveOrCreateDraftEnvironmentRequest|1 bc_id 9|2 target_scope #0|3 repo_url 9|4 repo_config #1?", Ut, xi];
        }
      }
      class eu extends ct {
        constructor(e) {
          super(), this.created = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eu, e, t);
        }
        static $() {
          return ["ResolveOrCreateDraftEnvironmentResponse|1 environment #0|2 created 8", hl];
        }
      }
      class tu extends ct {
        constructor(e) {
          super(), this.repoUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tu, e, t);
        }
        static $() {
          return ["RepoConfigSummary|1 repo_urls 9*|2 environment_json_path 9?"];
        }
      }
      class ru extends ct {
        constructor(e) {
          super(), this.restoredFromEnvironmentVersionPublicId = "", this.restoredFromSourceKind = Kt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ru().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ru().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ru().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ru, e, t);
        }
        static $() {
          return ["EnvironmentVersionRestoreMetadata|1 restored_from_environment_version_public_id 9|2 restored_from_source_kind #0|3 restored_from_environment_public_id 9?|4 restored_from_environment_name 9?|5 restored_from_snapshot_id 9?", Kt];
        }
      }
      class nu extends ct {
        constructor(e) {
          super(), this.publicId = "", this.sourceKind = Kt.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.environmentJsonEffectivelyEmpty = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nu, e, t);
        }
        static $() {
          return ["EnvironmentVersionSummary|1 public_id 9|2 source_kind #0|3 commit_hash 9?|4 environment_public_id 9?|5 repo_config #1?|6 created_at_ms 3|7 environment_json 9?|8 environment_name 9?|9 snapshot_id 9?|10 recorded_via 9?|11 update_script 9?|12 environment_json_effectively_empty 8|13 environment_json_restricted 8?", Kt, tu];
        }
      }
      class su extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new su().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new su().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new su().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(su, e, t);
        }
        static $() {
          return ["GetBackgroundComposerEnvironmentVersionRequest|1 bc_id 9"];
        }
      }
      class ou extends ct {
        constructor(e) {
          super(), this.environmentVersionHistory = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ou().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ou().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ou().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ou, e, t);
        }
        static $() {
          return ["GetBackgroundComposerEnvironmentVersionResponse|1 environment_version_history #0*", nu];
        }
      }
      class iu extends ct {
        constructor(e) {
          super(), this.bcId = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iu, e, t);
        }
        static $() {
          return ["EnvironmentSetupRunLink|1 bc_id 9|2 status 9?|3 created_at_ms 3|4 snapshot_id 9?"];
        }
      }
      class au extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new au().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new au().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new au().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(au, e, t);
        }
        static $() {
          return ["EnvironmentHistoryVersion|1 version #0|2 setup_run #1?", nu, iu];
        }
      }
      class cu extends ct {
        constructor(e) {
          super(), this.publicId = "", this.eventKind = Vt.UNSPECIFIED, this.sourceKind = Kt.UNSPECIFIED, this.recordedVia = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cu, e, t);
        }
        static $() {
          return ["EnvironmentHistoryLifecycleEvent|1 public_id 9|2 event_kind #0|3 source_kind #1|4 recorded_via 9|5 created_at_ms 3|6 version #2?|7 setup_run #3?|8 restore_metadata #4?", Vt, Kt, nu, iu, ru];
        }
      }
      class lu extends ct {
        constructor(e) {
          super(), this.versions = [], this.lifecycleEvents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lu, e, t);
        }
        static $() {
          return ["EnvironmentHistoryObject|1 environment #0|2 versions #1*|3 lifecycle_events #2*", hl, au, cu];
        }
      }
      class uu extends ct {
        constructor(e) {
          super(), this.id = "", this.createdAtMs = n.protoInt64.zero, this.scope = Ut.UNSPECIFIED, this.eventKind = Vt.UNSPECIFIED, this.title = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uu, e, t);
        }
        static $() {
          return ["EnvironmentEffectiveHistoryEvent|1 id 9|2 created_at_ms 3|3 scope #0|4 event_kind #1|5 title 9|6 description 9|7 version #2?|8 fallback_version #2?|9 setup_run #3?|10 environment_public_id 9?|11 environment_name 9?|12 restore_metadata #4?|13 recorded_via 9?", Ut, Vt, nu, iu, ru];
        }
      }
      class du extends ct {
        constructor(e) {
          super(), this.environmentPublicIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new du().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new du().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new du().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(du, e, t);
        }
        static $() {
          return ["GetEnvironmentHistoryRequest|1 repo_config #0?|2 environment_public_ids 9*|3 limit 5?|4 dashboard_scope_id 9?", xi];
        }
      }
      class pu extends ct {
        constructor(e) {
          super(), this.effectiveEvents = [], this.environmentHistories = [], this.truncated = !1, this.dashboardScopeUnavailable = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pu, e, t);
        }
        static $() {
          return ["GetEnvironmentHistoryResponse|1 effective_events #0*|2 environment_histories #1*|3 truncated 8|4 dashboard_scope_unavailable 8", uu, lu];
        }
      }
      class mu extends ct {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mu, e, t);
        }
        static $() {
          return ["DeleteTeamEnvironmentRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", Nt];
        }
      }
      class hu extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hu, e, t);
        }
        static $() {
          return ["DeleteTeamEnvironmentResponse"];
        }
      }
      class fu extends ct {
        constructor(e) {
          super(), this.environmentVersionPublicId = "", this.targetScope = Ut.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fu, e, t);
        }
        static $() {
          return ["RestoreEnvironmentVersionRequest|1 environment_version_public_id 9|2 target_scope #0|3 target_environment_public_id 9?|4 delete_personal_environment_public_id 9?", Ut];
        }
      }
      class gu extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gu, e, t);
        }
        static $() {
          return ["RestoreEnvironmentVersionResponse|1 environment #0?", hl];
        }
      }
      class yu extends ct {
        constructor(e) {
          super(), this.environmentJson = "", this.repoUrl = "", this.scmRepoNodeId = "", this.deletePersonalEnvironment = !1, this.writeSource = Nt.UNSPECIFIED, this.createOnly = !1, this.applyRename = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yu, e, t);
        }
        static $() {
          return ["SetTeamEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 scm_repo_node_id 9|4 git_enterprise_uuid 9?|5 delete_personal_environment 8|6 write_source #0|7 source_bc_id 9?|8 environment_name 9?|9 repo_config #1?|10 environment_id 3?|11 environment_public_id 9?|12 delete_personal_environment_public_id 9?|13 create_only 8|14 apply_rename 8", Nt, xi];
        }
      }
      class wu extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wu, e, t);
        }
        static $() {
          return ["SetTeamEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", hl, Hc];
        }
      }
      class vu extends ct {
        constructor(e) {
          super(), this.target = _u.UNSPECIFIED, this.bcId = "", this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vu, e, t);
        }
        static $() {
          return ["SnapshotAndSaveEnvironmentRequest|1 target #0|2 bc_id 9|3 repo_url 9|4 install_command 9?|5 existing_snapshot_id 9?|6 scm_repo_node_id 9?|7 git_enterprise_uuid 9?|8 environment_name 9?|9 repo_config #1?|10 environment_public_id 9?|11 egress_config #2?|12 start_command 9?|13 environment_build_id 9?", _u, xi, bu];
        }
      }
      var _u = (0, i.QT)(n.proto3, at, "SnapshotAndSaveEnvironmentRequest.Target", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1);
      class bu extends ct {
        constructor(e) {
          super(), this.mode = Ge.Gyw.UNSPECIFIED, this.allowlist = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bu, e, t);
        }
        static $() {
          return ["SnapshotAndSaveEnvironmentRequest.EgressConfig|1 mode #0|2 allowlist 9*", Ge.Gyw];
        }
      }
      class Su extends ct {
        constructor(e) {
          super(), this.snapshotId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Su().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Su().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Su().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Su, e, t);
        }
        static $() {
          return ["SnapshotAndSaveEnvironmentResponse|1 snapshot_id 9"];
        }
      }
      class ku extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ku().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ku().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ku().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ku, e, t);
        }
        static $() {
          return ["ListReposWithLocalEnvironmentRequest"];
        }
      }