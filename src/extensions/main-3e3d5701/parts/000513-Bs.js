class Bs extends ct {
        constructor(e) {
          super(), this.snapshotId = "", this.visibility = As.UNSPECIFIED, this.createdAtMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bs, e, t);
        }
        static $() {
          return ["BackgroundComposerSnapshotSummary|1 snapshot_id 9|2 visibility #0|3 created_at_ms 1", As];
        }
      }
      class Ds extends ct {
        constructor(e) {
          super(), this.snapshots = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ds, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSnapshotsByBcIdResponse|1 snapshots #0*", Bs];
        }
      }
      class qs extends ct {
        constructor(e) {
          super(), this.bcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qs, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSnapshotStatusesByBcIdsRequest|1 bc_ids 9*|2 use_primary 8?"];
        }
      }
      class Ns extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ns, e, t);
        }
        static $() {
          return ["BackgroundComposerSnapshotStatusByBcId|1 bc_id 9|2 snapshot_id 9?|3 visibility #0?|4 created_at_ms 1?", As];
        }
      }
      class Fs extends ct {
        constructor(e) {
          super(), this.snapshotStatuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fs, e, t);
        }
        static $() {
          return ["ListBackgroundComposerSnapshotStatusesByBcIdsResponse|1 snapshot_statuses #0*", Ns];
        }
      }
      class Us extends ct {
        constructor(e) {
          super(), this.snapshotId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Us, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSnapshotStateRequest|1 snapshot_id 9"];
        }
      }
      class Ls extends ct {
        constructor(e) {
          super(), this.snapshotId = "", this.state = se.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ls, e, t);
        }
        static $() {
          return ["GetBackgroundComposerSnapshotStateResponse|1 snapshot_id 9|2 state #0|3 error_message 9?", se];
        }
      }
      class $s extends ct {
        constructor(e) {
          super(), this.snapshotId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($s, e, t);
        }
        static $() {
          return ["WatchBackgroundComposerSnapshotStateRequest|1 snapshot_id 9"];
        }
      }
      class js extends ct {
        constructor(e) {
          super(), this.snapshotId = "", this.state = se.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new js().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new js().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new js().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(js, e, t);
        }
        static $() {
          return ["WatchBackgroundComposerSnapshotStateResponse|1 snapshot_id 9|2 state #0|3 error_message 9?", se];
        }
      }
      class Gs extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gs, e, t);
        }
        static $() {
          return ["GetBackgroundComposerChangesHashRequest|1 bc_id 9|2 branch_name 9?"];
        }
      }
      class zs extends ct {
        constructor(e) {
          super(), this.hash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zs, e, t);
        }
        static $() {
          return ["GetBackgroundComposerChangesHashResponse|1 hash 9"];
        }
      }
      class Ws extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ws, e, t);
        }
        static $() {
          return ["GetBackgroundComposerDiffDetailsRequest|1 bc_id 9|2 branch_name 9?|3 repo_url 9?"];
        }
      }
      class Hs extends ct {
        constructor(e) {
          super(), this.path = "", this.originalContent = "", this.modifiedContent = "", this.fullPath = "", this.baseRef = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hs, e, t);
        }
        static $() {
          return ["BackgroundComposerFullDiff|1 path 9|2 original_content 9|3 modified_content 9|4 submodule_path 9?|5 git_diff #0|6 full_path 9|7 base_ref 9", s.o$];
        }
      }
      class Ks extends ct {
        constructor(e) {
          super(), this.branchName = "", this.baseBranch = "", this.diffs = [], this.gitDiffs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ks, e, t);
        }
        static $() {
          return ["GetBackgroundComposerDiffDetailsResponse|1 branch_name 9|2 base_branch 9|3 diffs #0*|4 git_diffs #1*", Hs, s.o$];
        }
      }
      class Vs extends ct {
        constructor(e) {
          super(), this.parentBcId = "", this.seedTurnCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vs, e, t);
        }
        static $() {
          return ["SideChatInfo|1 parent_bc_id 9|2 seed_turn_count 5"];
        }
      }
      class Ys extends ct {
        constructor(e) {
          super(), this.parentBcId = "", this.creationSource = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ys, e, t);
        }
        static $() {
          return ["StartSideChatBackgroundComposerRequest|1 parent_bc_id 9|2 name 9?|3 creation_source #0|4 creation_id 9?", wt];
        }
      }
      class Qs extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qs, e, t);
        }
        static $() {
          return ["StartSideChatBackgroundComposerResponse|1 composer #0", Ho];
        }
      }
      class Xs extends ct {
        constructor(e) {
          super(), this.parentBcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xs, e, t);
        }
        static $() {
          return ["ListBackgroundComposerChildrenRequest|1 parent_bc_id 9"];
        }
      }
      class Zs extends ct {
        constructor(e) {
          super(), this.composers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zs, e, t);
        }
        static $() {
          return ["ListBackgroundComposerChildrenResponse|1 composers #0*", Ho];
        }
      }
      class eo extends ct {
        constructor(e) {
          super(), this.id = "", this.ownerType = vt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eo, e, t);
        }
        static $() {
          return ["OwnerIdentifier|1 id 9|2 owner_type #0", vt];
        }
      }
      class to extends ct {
        constructor(e) {
          super(), this.owners = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new to().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new to().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new to().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(to, e, t);
        }
        static $() {
          return ["OwnerFilter|1 owners #0*", eo];
        }
      }
      class ro extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ro().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ro().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ro().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ro, e, t);
        }
        static $() {
          return ["PrAgentView|1 pr_url 9|2 head_sha 9?|3 code_tour #0?", oe.Ek];
        }
      }
      class no extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.pageSize = 0, this.involvedPageToken = "", this.otherPageToken = "", this.includeAgentKinds = !1, this.includeWatchers = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new no().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new no().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new no().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(no, e, t);
        }
        static $() {
          return ["ListPrBackgroundComposersRequest|1 pr_url 9|2 expected_scope #0|3 page_size 5|4 involved_page_token 9|5 other_page_token 9|6 selected_bc_id 9?|7 include_agent_kinds 8|8 include_watchers 8", ie.Y];
        }
      }
      class so extends ct {
        constructor(e) {
          super(), this.involvedComposers = [], this.otherComposers = [], this.nextInvolvedPageToken = "", this.nextOtherPageToken = "", this.involvedCountCapped = 0, this.selectedHasDirectActivity = !1, this.participants = [], this.participantDetailsUnavailable = !1, this.subscribedBcIds = [], this.watchingComposers = [], this.coordinatorComposers = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new so().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new so().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new so().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(so, e, t);
        }
        static $() {
          return ["ListPrBackgroundComposersResponse|1 involved_composers #0*|2 other_composers #0*|3 next_involved_page_token 9|4 next_other_page_token 9|5 involved_count_capped 13|6 sole_involved_bc_id 9?|7 selected_composer #0?|8 selected_has_direct_activity 8|9 participants #1*|10 participant_details_unavailable 8|11 subscribed_bc_ids 9*|12 watching_composers #0*|13 coordinator_composers #0*", Ho, Ko];
        }
      }
      class oo extends ct {
        constructor(e) {
          super(), this.includeTeamWide = !1, this.includeDiff = !1, this.bcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oo, e, t);
        }
        static $() {
          return ["ListDetailedBackgroundComposersRequest|1 include_team_wide 8|2 bc_id 9?|3 n 5?|4 include_diff 8|5 cursor 9?|6 bc_ids 9*|7 owner_filter #0?|8 repo_url_prefix 9?|9 pr_url 9?|10 include_archived 8?|11 status_only 8?|12 expected_scope #1|13 descendant_prs_as_refs 8?", to, ie.Y];
        }
      }
      class io extends ct {
        constructor(e) {
          super(), this.composers = [], this.participants = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new io().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new io().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new io().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(io, e, t);
        }
        static $() {
          return ["ListDetailedBackgroundComposersResponse|1 composers #0*|2 participants #1*", pc, Ko];
        }
      }
      class ao extends ct {
        constructor(e) {
          super(), this.field = bt.UNSPECIFIED, this.direction = St.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ao().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ao().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ao().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ao, e, t);
        }
        static $() {
          return ["CloudAgentDashboardRunSort|1 field #0|2 direction #1", bt, St];
        }
      }
      class co extends ct {
        constructor(e) {
          super(), this.createdAtMs = n.protoInt64.zero, this.bcId = "", this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new co().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new co().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new co().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(co, e, t);
        }
        static $() {
          return ["CloudAgentRunsCursor|1 created_at_ms 3|2 bc_id 9|3 id 3"];
        }
      }
      class lo extends ct {
        constructor(e) {
          super(), this.createdAfterMs = n.protoInt64.zero, this.createdBeforeMs = n.protoInt64.zero, this.triggers = [], this.statuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lo, e, t);
        }
        static $() {
          return ["CloudAgentDashboardRunFilter|1 team_id 9?|2 created_after_ms 3|3 created_before_ms 3|4 triggers #0*|5 statuses #1*|6 created_by_user_id 3?", ae, _t];
        }
      }
      class uo extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uo, e, t);
        }
        static $() {
          return ["ListCloudAgentRunsForDashboardRequest|1 filter #0|2 sort #1|3 cursor #2?", lo, ao, co];
        }
      }
      class po extends ct {
        constructor(e) {
          super(), this.bcId = "", this.createdAtMs = n.protoInt64.zero, this.trigger = ae.UNSPECIFIED, this.status = _t.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new po().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new po().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new po().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(po, e, t);
        }
        static $() {
          return ["CloudAgentDashboardRunRow|1 bc_id 9|2 created_at_ms 3|3 trigger #0|4 created_by_user_id 3?|5 created_by_display 9?|6 environment_name 9?|7 environment_public_id 9?|8 repo_url 9?|9 status #1", ae, _t];
        }
      }
      class mo extends ct {
        constructor(e) {
          super(), this.rows = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mo, e, t);
        }
        static $() {
          return ["ListCloudAgentRunsForDashboardResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?", po, co];
        }
      }
      class ho extends ct {
        constructor(e) {
          super(), this.tzOffsetMinutes = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ho().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ho().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ho().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ho, e, t);
        }
        static $() {
          return ["AggregateCloudAgentRunsForDashboardRequest|1 filter #0|2 tz_offset_minutes 5", lo];
        }
      }
      class fo extends ct {
        constructor(e) {
          super(), this.dayStartMs = n.protoInt64.zero, this.successCount = n.protoInt64.zero, this.warningCount = n.protoInt64.zero, this.failureCount = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fo, e, t);
        }
        static $() {
          return ["CloudAgentDashboardRunDayBucket|1 day_start_ms 3|2 success_count 3|3 warning_count 3|4 failure_count 3"];
        }
      }
      class go extends ct {
        constructor(e) {
          super(), this.buckets = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new go().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new go().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new go().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(go, e, t);
        }
        static $() {
          return ["AggregateCloudAgentRunsForDashboardResponse|1 buckets #0*", fo];
        }
      }
      class yo extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yo, e, t);
        }
        static $() {
          return ["GetCloudAgentRunForDashboardRequest|1 bc_id 9"];
        }
      }
      class wo extends ct {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wo, e, t);
        }
        static $() {
          return ["GetCloudAgentRunForDashboardResponse|1 row #0|2 name 9", po];
        }
      }
      class vo extends ct {
        constructor(e) {
          super(), this.publicId = "", this.createdAtMs = n.protoInt64.zero, this.category = kt.UNSPECIFIED, this.logLevel = xt.UNSPECIFIED, this.kind = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vo, e, t);
        }
        static $() {
          return ["CloudAgentRunEvent|1 public_id 9|2 created_at_ms 3|3 category #0|4 log_level #1|5 kind 9|6 title 9|7 detail 9?|8 link_url 9?", kt, xt];
        }
      }
      class _o extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_o, e, t);
        }
        static $() {
          return ["ListCloudAgentRunEventsForDashboardRequest|1 bc_id 9"];
        }
      }
      class bo extends ct {
        constructor(e) {
          super(), this.events = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bo, e, t);
        }
        static $() {
          return ["ListCloudAgentRunEventsForDashboardResponse|1 events #0*", vo];
        }
      }
      class So extends ct {
        constructor(e) {
          super(), this.bcId = "", this.source = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new So().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new So().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new So().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(So, e, t);
        }
        static $() {
          return ["PauseBackgroundComposerRequest|1 bc_id 9|3 source #0|4 run_id 9?|5 expected_scope #1", wt, ie.Y];
        }
      }
      class ko extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ko().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ko().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ko().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ko, e, t);
        }
        static $() {
          return ["PauseBackgroundComposerResponse"];
        }
      }
      class xo extends ct {
        constructor(e) {
          super(), this.bcId = "", this.toolCallId = "", this.source = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xo, e, t);
        }
        static $() {
          return ["CancelBackgroundComposerToolCallRequest|1 bc_id 9|2 tool_call_id 9|3 source #0", wt];
        }
      }
      class Eo extends ct {
        constructor(e) {
          super(), this.accepted = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eo, e, t);
        }
        static $() {
          return ["CancelBackgroundComposerToolCallResponse|1 accepted 8"];
        }
      }
      class Io extends ct {
        constructor(e) {
          super(), this.bcId = "", this.unarchive = !1, this.onlyNotifyRunner = !1, this.source = wt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Io().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Io().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Io().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Io, e, t);
        }
        static $() {
          return ["ArchiveBackgroundComposerRequest|1 bc_id 9|2 unarchive 8|3 only_notify_runner 8|4 source #0|5 close_pull_request 8?", wt];
        }
      }
      class To extends ct {
        constructor(e) {
          super(), this.closedPullRequest = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new To().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new To().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new To().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(To, e, t);
        }
        static $() {
          return ["ArchiveBackgroundComposerResponse|1 closed_pull_request 8"];
        }
      }
      class Co extends ct {
        constructor(e) {
          super(), this.repoUrls = [], this.source = wt.UNSPECIFIED, this.dryRun = !1, this.removeRepoEnvironmentJson = !1, this.includeSources = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Co().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Co().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Co().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Co, e, t);
        }
        static $() {
          return ["ArchiveRepoBackgroundComposersRequest|1 repo_urls 9*|2 team_id 5?|3 source #0|4 dry_run 8|5 remove_repo_environment_json 8|6 environment_scope #1?|7 include_sources #0*", wt, Po];
        }
      }
      class Po extends ct {
        constructor(e) {
          super(), this.selector = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Po().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Po().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Po().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Po, e, t);
        }
        static $() {
          return ["RepoArchiveEnvironmentScope|1 environment_public_id 9 selector|2 none 8 selector|3 unnamed_or_none 8 selector"];
        }
      }
      class Ao extends ct {
        constructor(e) {
          super(), this.archivedBcIds = [], this.failedBcIds = [], this.remainingCount = 0, this.runningCount = 0, this.hasRepoEnvironmentJson = !1, this.removedRepoEnvironmentJson = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ao().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ao().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ao().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ao, e, t);
        }
        static $() {
          return ["ArchiveRepoBackgroundComposersResponse|1 archived_bc_ids 9*|2 failed_bc_ids 9*|3 remaining_count 5|4 running_count 5|5 has_repo_environment_json 8|6 removed_repo_environment_json 8"];
        }
      }
      class Ro extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ro().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ro().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ro().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ro, e, t);
        }
        static $() {
          return ["DeleteBackgroundComposerRequest|1 bc_id 9"];
        }
      }
      class Mo extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mo, e, t);
        }
        static $() {
          return ["DeleteBackgroundComposerResponse"];
        }
      }
      class Jo extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jo, e, t);
        }
        static $() {
          return ["ResumeBackgroundComposerRequest|1 bc_id 9"];
        }
      }
      class Oo extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oo, e, t);
        }
        static $() {
          return ["ResumeBackgroundComposerResponse"];
        }
      }
      class Bo extends ct {
        constructor(e) {
          super(), this.bcId = "", this.commit = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bo, e, t);
        }
        static $() {
          return ["GetCursorServerUrlRequest|1 bc_id 9|2 commit 9|3 connection_token 9?"];
        }
      }