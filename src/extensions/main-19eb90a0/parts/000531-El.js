class El extends et {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentBuildRequest|1 build_id 9"];
        }
      }
      class Cl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentBuildResponse|1 row #0", yl];
        }
      }
      class Tl extends et {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentBuildConfigRequest|1 build_id 9"];
        }
      }
      class Pl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentBuildConfigResponse|1 environment_version #0?", Vl];
        }
      }
      class Al extends et {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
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
          return ["UpdateEnvironmentBuildRequest|1 build_id 9|2 is_draft 8?"];
        }
      }
      class Jl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateEnvironmentBuildResponse|1 row #0", yl];
        }
      }
      class Rl extends et {
        constructor(e) {
          super(), this.environmentPublicId = "", this.refs = [], n.proto3.util.initPartial(e, this);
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
          return ["TriggerEnvironmentBuildRequest|1 environment_public_id 9|2 is_draft 8?|3 refs #0*", yi];
        }
      }
      class Bl extends et {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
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
          return ["TriggerEnvironmentBuildResponse|1 build_id 9|2 row #0", yl];
        }
      }
      class Ml extends et {
        constructor(e) {
          super(), this.buildId = "", n.proto3.util.initPartial(e, this);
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
          return ["AttachEnvironmentBuildLogRequest|1 build_id 9|2 cursor 9?"];
        }
      }
      class ql extends et {
        constructor(e) {
          super(), this.text = "", this.nextCursor = "", this.status = Mt.UNSPECIFIED, this.logComplete = !1, n.proto3.util.initPartial(e, this);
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
          return ["AttachEnvironmentBuildLogResponse|1 text 9|2 next_cursor 9|3 status #0|4 log_complete 8", Mt];
        }
      }
      class Ol extends et {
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
          return ["CancelEnvironmentBuildRequest|1 build_id 9"];
        }
      }
      class Dl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["CancelEnvironmentBuildResponse|1 row #0", yl];
        }
      }
      class Nl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentBuildSettings|1 fast_forward_default_branch 8?|3 auto_fast_forward_staleness_hours 5?|2 builds_enabled 8?"];
        }
      }
      class Ul extends et {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentBuildSettingsRequest|1 environment_public_id 9"];
        }
      }
      class Fl extends et {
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
          return ["GetEnvironmentBuildSettingsResponse|1 settings #0", Nl];
        }
      }
      class $l extends et {
        constructor(e) {
          super(), this.environmentPublicId = "", this.clearFastForwardDefaultBranch = !1, this.clearBuildsEnabled = !1, this.clearAutoFastForwardStalenessHours = !1, n.proto3.util.initPartial(e, this);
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
          return ["UpdateEnvironmentBuildSettingsRequest|1 environment_public_id 9|2 fast_forward_default_branch 8?|3 clear_fast_forward_default_branch 8|4 builds_enabled 8?|5 clear_builds_enabled 8|6 auto_fast_forward_staleness_hours 5?|7 clear_auto_fast_forward_staleness_hours 8"];
        }
      }
      class Ll extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UpdateEnvironmentBuildSettingsResponse|1 settings #0", Nl];
        }
      }
      class jl extends et {
        constructor(e) {
          super(), this.ownerId = {
            case: void 0
          }, this.writeSource = At.UNSPECIFIED, this.reusePolicy = Ut.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["ResolveOrCreateMultiRepoEnvironmentRequest|1 user_id 5 owner_id|2 team_id 5 owner_id|3 service_account_id 9 owner_id|4 repo_config #0|5 write_source #1|6 reuse_policy #2", gi, At, Ut];
        }
      }
      class Gl extends et {
        constructor(e) {
          super(), this.created = !1, n.proto3.util.initPartial(e, this);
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
          return ["ResolveOrCreateMultiRepoEnvironmentResponse|1 environment #0|2 created 8", il];
        }
      }
      class zl extends et {
        constructor(e) {
          super(), this.bcId = "", this.targetScope = Rt.UNSPECIFIED, this.repoUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["ResolveOrCreateDraftEnvironmentRequest|1 bc_id 9|2 target_scope #0|3 repo_url 9|4 repo_config #1?", Rt, gi];
        }
      }
      class Hl extends et {
        constructor(e) {
          super(), this.created = !1, n.proto3.util.initPartial(e, this);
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
          return ["ResolveOrCreateDraftEnvironmentResponse|1 environment #0|2 created 8", il];
        }
      }
      class Wl extends et {
        constructor(e) {
          super(), this.repoUrls = [], n.proto3.util.initPartial(e, this);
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
          return ["RepoConfigSummary|1 repo_urls 9*|2 environment_json_path 9?"];
        }
      }
      class Kl extends et {
        constructor(e) {
          super(), this.restoredFromEnvironmentVersionPublicId = "", this.restoredFromSourceKind = Ft.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentVersionRestoreMetadata|1 restored_from_environment_version_public_id 9|2 restored_from_source_kind #0|3 restored_from_environment_public_id 9?|4 restored_from_environment_name 9?|5 restored_from_snapshot_id 9?", Ft];
        }
      }
      class Vl extends et {
        constructor(e) {
          super(), this.publicId = "", this.sourceKind = Ft.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.environmentJsonEffectivelyEmpty = !1, n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentVersionSummary|1 public_id 9|2 source_kind #0|3 commit_hash 9?|4 environment_public_id 9?|5 repo_config #1?|6 created_at_ms 3|7 environment_json 9?|8 environment_name 9?|9 snapshot_id 9?|10 recorded_via 9?|11 update_script 9?|12 environment_json_effectively_empty 8|13 environment_json_restricted 8?", Ft, Wl];
        }
      }
      class Yl extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerEnvironmentVersionRequest|1 bc_id 9"];
        }
      }
      class Zl extends et {
        constructor(e) {
          super(), this.environmentVersionHistory = [], n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerEnvironmentVersionResponse|1 environment_version_history #0*", Vl];
        }
      }
      class Ql extends et {
        constructor(e) {
          super(), this.bcId = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentSetupRunLink|1 bc_id 9|2 status 9?|3 created_at_ms 3|4 snapshot_id 9?"];
        }
      }
      class Xl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentHistoryVersion|1 version #0|2 setup_run #1?", Vl, Ql];
        }
      }
      class eu extends et {
        constructor(e) {
          super(), this.publicId = "", this.eventKind = $t.UNSPECIFIED, this.sourceKind = Ft.UNSPECIFIED, this.recordedVia = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentHistoryLifecycleEvent|1 public_id 9|2 event_kind #0|3 source_kind #1|4 recorded_via 9|5 created_at_ms 3|6 version #2?|7 setup_run #3?|8 restore_metadata #4?", $t, Ft, Vl, Ql, Kl];
        }
      }
      class tu extends et {
        constructor(e) {
          super(), this.versions = [], this.lifecycleEvents = [], n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentHistoryObject|1 environment #0|2 versions #1*|3 lifecycle_events #2*", il, Xl, eu];
        }
      }
      class ru extends et {
        constructor(e) {
          super(), this.id = "", this.createdAtMs = n.protoInt64.zero, this.scope = Rt.UNSPECIFIED, this.eventKind = $t.UNSPECIFIED, this.title = "", this.description = "", n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentEffectiveHistoryEvent|1 id 9|2 created_at_ms 3|3 scope #0|4 event_kind #1|5 title 9|6 description 9|7 version #2?|8 fallback_version #2?|9 setup_run #3?|10 environment_public_id 9?|11 environment_name 9?|12 restore_metadata #4?|13 recorded_via 9?", Rt, $t, Vl, Ql, Kl];
        }
      }
      class nu extends et {
        constructor(e) {
          super(), this.environmentPublicIds = [], n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentHistoryRequest|1 repo_config #0?|2 environment_public_ids 9*|3 limit 5?|4 dashboard_scope_id 9?", gi];
        }
      }
      class su extends et {
        constructor(e) {
          super(), this.effectiveEvents = [], this.environmentHistories = [], this.truncated = !1, this.dashboardScopeUnavailable = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentHistoryResponse|1 effective_events #0*|2 environment_histories #1*|3 truncated 8|4 dashboard_scope_unavailable 8", ru, tu];
        }
      }
      class ou extends et {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["DeleteTeamEnvironmentRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", At];
        }
      }
      class iu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DeleteTeamEnvironmentResponse"];
        }
      }
      class au extends et {
        constructor(e) {
          super(), this.environmentVersionPublicId = "", this.targetScope = Rt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["RestoreEnvironmentVersionRequest|1 environment_version_public_id 9|2 target_scope #0|3 target_environment_public_id 9?|4 delete_personal_environment_public_id 9?", Rt];
        }
      }
      class cu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["RestoreEnvironmentVersionResponse|1 environment #0?", il];
        }
      }
      class lu extends et {
        constructor(e) {
          super(), this.environmentJson = "", this.repoUrl = "", this.scmRepoNodeId = "", this.deletePersonalEnvironment = !1, this.writeSource = At.UNSPECIFIED, this.createOnly = !1, this.applyRename = !1, n.proto3.util.initPartial(e, this);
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
          return ["SetTeamEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 scm_repo_node_id 9|4 git_enterprise_uuid 9?|5 delete_personal_environment 8|6 write_source #0|7 source_bc_id 9?|8 environment_name 9?|9 repo_config #1?|10 environment_id 3?|11 environment_public_id 9?|12 delete_personal_environment_public_id 9?|13 create_only 8|14 apply_rename 8", At, gi];
        }
      }
      class uu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SetTeamEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", il, Uc];
        }
      }
      class du extends et {
        constructor(e) {
          super(), this.target = pu.UNSPECIFIED, this.bcId = "", this.repoUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["SnapshotAndSaveEnvironmentRequest|1 target #0|2 bc_id 9|3 repo_url 9|4 install_command 9?|5 existing_snapshot_id 9?|6 scm_repo_node_id 9?|7 git_enterprise_uuid 9?|8 environment_name 9?|9 repo_config #1?|10 environment_public_id 9?|11 egress_config #2?|12 start_command 9?|13 environment_build_id 9?", pu, gi, mu];
        }
      }
      var pu = (0, i.QT)(n.proto3, Xe, "SnapshotAndSaveEnvironmentRequest.Target", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1);
      class mu extends et {
        constructor(e) {
          super(), this.mode = Ge.Gyw.UNSPECIFIED, this.allowlist = [], n.proto3.util.initPartial(e, this);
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
          return ["SnapshotAndSaveEnvironmentRequest.EgressConfig|1 mode #0|2 allowlist 9*", Ge.Gyw];
        }
      }
      class hu extends et {
        constructor(e) {
          super(), this.snapshotId = "", n.proto3.util.initPartial(e, this);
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
          return ["SnapshotAndSaveEnvironmentResponse|1 snapshot_id 9"];
        }
      }
      class fu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListReposWithLocalEnvironmentRequest"];
        }
      }
      class gu extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.fileExists = !1, this.lastSeenAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["RepoWithLocalEnvironment|1 repo_url 9|2 file_exists 8|3 last_seen_at_ms 3"];
        }
      }
      class yu extends et {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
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
          return ["ListReposWithLocalEnvironmentResponse|1 repos #0*", gu];
        }
      }
      class wu extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["MarkBackgroundComposerReadRequest|1 bc_id 9"];
        }
      }
      class vu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["MarkBackgroundComposerReadResponse"];
        }
      }
      class _u extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_u, e, t);
        }
        static $() {
          return ["MarkBackgroundComposerUnreadRequest|1 bc_id 9"];
        }
      }
      class bu extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["MarkBackgroundComposerUnreadResponse"];
        }
      }
      class Su extends et {
        constructor(e) {
          super(), this.bcId = "", this.readUpToMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["AdvanceBackgroundComposerReadCursorRequest|1 bc_id 9|2 read_up_to_ms 3"];
        }
      }
      class ku extends et {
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
          return ["AdvanceBackgroundComposerReadCursorResponse"];
        }
      }
      class Iu extends et {
        constructor(e) {
          super(), this.bcId = "", this.startIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iu, e, t);
        }
        static $() {
          return ["FetchBackgroundComposerRequest|1 bc_id 9|2 start_index 5|3 limit 5?"];
        }
      }
      class xu extends et {
        constructor(e) {
          super(), this.responses = [], this.totalResponses = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xu, e, t);
        }
        static $() {
          return ["FetchBackgroundComposerResponse|1 responses #0*|2 total_responses 5", fa];
        }
      }
      class Eu extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eu, e, t);
        }
        static $() {
          return ["GetTurnSummaryBackgroundComposerRequest|1 bc_id 9|2 source_type #0?", ut];
        }
      }