class pzt extends bDt {
      constructor(t) {
        super(), this.composers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pzt, t, r);
      }
      static $() {
        return ["ListBackgroundComposerChildrenResponse|1 composers #0*", aKt];
      }
    }
    class hzt extends bDt {
      constructor(t) {
        super(), this.id = "", this.ownerType = ADt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hzt, t, r);
      }
      static $() {
        return ["OwnerIdentifier|1 id 9|2 owner_type #0", ADt];
      }
    }
    class gzt extends bDt {
      constructor(t) {
        super(), this.owners = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gzt, t, r);
      }
      static $() {
        return ["OwnerFilter|1 owners #0*", hzt];
      }
    }
    class _zt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _zt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _zt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _zt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_zt, t, r);
      }
      static $() {
        return ["PrAgentView|1 pr_url 9|2 head_sha 9?|3 code_tour #0?", zA];
      }
    }
    class yzt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.pageSize = 0, this.involvedPageToken = "", this.otherPageToken = "", this.includeAgentKinds = !1, this.includeWatchers = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yzt, t, r);
      }
      static $() {
        return ["ListPrBackgroundComposersRequest|1 pr_url 9|2 expected_scope #0|3 page_size 5|4 involved_page_token 9|5 other_page_token 9|6 selected_bc_id 9?|7 include_agent_kinds 8|8 include_watchers 8", EG];
      }
    }
    class wzt extends bDt {
      constructor(t) {
        super(), this.involvedComposers = [], this.otherComposers = [], this.nextInvolvedPageToken = "", this.nextOtherPageToken = "", this.involvedCountCapped = 0, this.selectedHasDirectActivity = !1, this.participants = [], this.participantDetailsUnavailable = !1, this.subscribedBcIds = [], this.watchingComposers = [], this.coordinatorComposers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wzt, t, r);
      }
      static $() {
        return ["ListPrBackgroundComposersResponse|1 involved_composers #0*|2 other_composers #0*|3 next_involved_page_token 9|4 next_other_page_token 9|5 involved_count_capped 13|6 sole_involved_bc_id 9?|7 selected_composer #0?|8 selected_has_direct_activity 8|9 participants #1*|10 participant_details_unavailable 8|11 subscribed_bc_ids 9*|12 watching_composers #0*|13 coordinator_composers #0*", aKt, uKt];
      }
    }
    class Jzt extends bDt {
      constructor(t) {
        super(), this.includeTeamWide = !1, this.includeDiff = !1, this.bcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jzt, t, r);
      }
      static $() {
        return ["ListDetailedBackgroundComposersRequest|1 include_team_wide 8|2 bc_id 9?|3 n 5?|4 include_diff 8|5 cursor 9?|6 bc_ids 9*|7 owner_filter #0?|8 repo_url_prefix 9?|9 pr_url 9?|10 include_archived 8?|11 status_only 8?|12 expected_scope #1|13 descendant_prs_as_refs 8?", gzt, EG];
      }
    }
    class Szt extends bDt {
      constructor(t) {
        super(), this.composers = [], this.participants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Szt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Szt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Szt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Szt, t, r);
      }
      static $() {
        return ["ListDetailedBackgroundComposersResponse|1 composers #0*|2 participants #1*", kVt, uKt];
      }
    }
    class Bzt extends bDt {
      constructor(t) {
        super(), this.field = NDt.UNSPECIFIED, this.direction = MDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bzt, t, r);
      }
      static $() {
        return ["CloudAgentDashboardRunSort|1 field #0|2 direction #1", NDt, MDt];
      }
    }
    class qzt extends bDt {
      constructor(t) {
        super(), this.createdAtMs = a.protoInt64.zero, this.bcId = "", this.id = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qzt, t, r);
      }
      static $() {
        return ["CloudAgentRunsCursor|1 created_at_ms 3|2 bc_id 9|3 id 3"];
      }
    }
    class bzt extends bDt {
      constructor(t) {
        super(), this.createdAfterMs = a.protoInt64.zero, this.createdBeforeMs = a.protoInt64.zero, this.triggers = [], this.statuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bzt, t, r);
      }
      static $() {
        return ["CloudAgentDashboardRunFilter|1 team_id 9?|2 created_after_ms 3|3 created_before_ms 3|4 triggers #0*|5 statuses #1*|6 created_by_user_id 3?", c0, ODt];
      }
    }
    class vzt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vzt, t, r);
      }
      static $() {
        return ["ListCloudAgentRunsForDashboardRequest|1 filter #0|2 sort #1|3 cursor #2?", bzt, Bzt, qzt];
      }
    }
    class kzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.createdAtMs = a.protoInt64.zero, this.trigger = c0.UNSPECIFIED, this.status = ODt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kzt, t, r);
      }
      static $() {
        return ["CloudAgentDashboardRunRow|1 bc_id 9|2 created_at_ms 3|3 trigger #0|4 created_by_user_id 3?|5 created_by_display 9?|6 environment_name 9?|7 environment_public_id 9?|8 repo_url 9?|9 status #1", c0, ODt];
      }
    }
    class Pzt extends bDt {
      constructor(t) {
        super(), this.rows = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pzt, t, r);
      }
      static $() {
        return ["ListCloudAgentRunsForDashboardResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?", kzt, qzt];
      }
    }
    class Izt extends bDt {
      constructor(t) {
        super(), this.tzOffsetMinutes = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Izt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Izt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Izt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Izt, t, r);
      }
      static $() {
        return ["AggregateCloudAgentRunsForDashboardRequest|1 filter #0|2 tz_offset_minutes 5", bzt];
      }
    }
    class Tzt extends bDt {
      constructor(t) {
        super(), this.dayStartMs = a.protoInt64.zero, this.successCount = a.protoInt64.zero, this.warningCount = a.protoInt64.zero, this.failureCount = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tzt, t, r);
      }
      static $() {
        return ["CloudAgentDashboardRunDayBucket|1 day_start_ms 3|2 success_count 3|3 warning_count 3|4 failure_count 3"];
      }
    }
    class xzt extends bDt {
      constructor(t) {
        super(), this.buckets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xzt, t, r);
      }
      static $() {
        return ["AggregateCloudAgentRunsForDashboardResponse|1 buckets #0*", Tzt];
      }
    }
    class Ezt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ezt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ezt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ezt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ezt, t, r);
      }
      static $() {
        return ["GetCloudAgentRunForDashboardRequest|1 bc_id 9"];
      }
    }
    class Rzt extends bDt {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rzt, t, r);
      }
      static $() {
        return ["GetCloudAgentRunForDashboardResponse|1 row #0|2 name 9", kzt];
      }
    }
    class Czt extends bDt {
      constructor(t) {
        super(), this.publicId = "", this.createdAtMs = a.protoInt64.zero, this.category = $Dt.UNSPECIFIED, this.logLevel = DDt.UNSPECIFIED, this.kind = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Czt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Czt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Czt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Czt, t, r);
      }
      static $() {
        return ["CloudAgentRunEvent|1 public_id 9|2 created_at_ms 3|3 category #0|4 log_level #1|5 kind 9|6 title 9|7 detail 9?|8 link_url 9?", $Dt, DDt];
      }
    }
    class Uzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uzt, t, r);
      }
      static $() {
        return ["ListCloudAgentRunEventsForDashboardRequest|1 bc_id 9"];
      }
    }
    class Azt extends bDt {
      constructor(t) {
        super(), this.events = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Azt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Azt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Azt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Azt, t, r);
      }
      static $() {
        return ["ListCloudAgentRunEventsForDashboardResponse|1 events #0*", Czt];
      }
    }
    class Ozt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.source = UDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ozt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ozt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ozt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ozt, t, r);
      }
      static $() {
        return ["PauseBackgroundComposerRequest|1 bc_id 9|3 source #0|4 run_id 9?|5 expected_scope #1", UDt, EG];
      }
    }
    class Nzt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nzt, t, r);
      }
      static $() {
        return ["PauseBackgroundComposerResponse"];
      }
    }
    class Mzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.toolCallId = "", this.source = UDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mzt, t, r);
      }
      static $() {
        return ["CancelBackgroundComposerToolCallRequest|1 bc_id 9|2 tool_call_id 9|3 source #0", UDt];
      }
    }
    class $zt extends bDt {
      constructor(t) {
        super(), this.accepted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $zt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $zt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $zt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($zt, t, r);
      }
      static $() {
        return ["CancelBackgroundComposerToolCallResponse|1 accepted 8"];
      }
    }
    class Dzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.unarchive = !1, this.onlyNotifyRunner = !1, this.source = UDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dzt, t, r);
      }
      static $() {
        return ["ArchiveBackgroundComposerRequest|1 bc_id 9|2 unarchive 8|3 only_notify_runner 8|4 source #0|5 close_pull_request 8?", UDt];
      }
    }
    class Fzt extends bDt {
      constructor(t) {
        super(), this.closedPullRequest = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fzt, t, r);
      }
      static $() {
        return ["ArchiveBackgroundComposerResponse|1 closed_pull_request 8"];
      }
    }
    class Lzt extends bDt {
      constructor(t) {
        super(), this.repoUrls = [], this.source = UDt.UNSPECIFIED, this.dryRun = !1, this.removeRepoEnvironmentJson = !1, this.includeSources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lzt, t, r);
      }
      static $() {
        return ["ArchiveRepoBackgroundComposersRequest|1 repo_urls 9*|2 team_id 5?|3 source #0|4 dry_run 8|5 remove_repo_environment_json 8|6 environment_scope #1?|7 include_sources #0*", UDt, Gzt];
      }
    }
    class Gzt extends bDt {
      constructor(t) {
        super(), this.selector = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gzt, t, r);
      }
      static $() {
        return ["RepoArchiveEnvironmentScope|1 environment_public_id 9 selector|2 none 8 selector|3 unnamed_or_none 8 selector"];
      }
    }
    class zzt extends bDt {
      constructor(t) {
        super(), this.archivedBcIds = [], this.failedBcIds = [], this.remainingCount = 0, this.runningCount = 0, this.hasRepoEnvironmentJson = !1, this.removedRepoEnvironmentJson = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zzt, t, r);
      }
      static $() {
        return ["ArchiveRepoBackgroundComposersResponse|1 archived_bc_ids 9*|2 failed_bc_ids 9*|3 remaining_count 5|4 running_count 5|5 has_repo_environment_json 8|6 removed_repo_environment_json 8"];
      }
    }
    class Kzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kzt, t, r);
      }
      static $() {
        return ["DeleteBackgroundComposerRequest|1 bc_id 9"];
      }
    }
    class jzt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jzt, t, r);
      }
      static $() {
        return ["DeleteBackgroundComposerResponse"];
      }
    }
    class Vzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vzt, t, r);
      }
      static $() {
        return ["ResumeBackgroundComposerRequest|1 bc_id 9"];
      }
    }
    class Hzt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hzt, t, r);
      }
      static $() {
        return ["ResumeBackgroundComposerResponse"];
      }
    }
    class Wzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.commit = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wzt, t, r);
      }
      static $() {
        return ["GetCursorServerUrlRequest|1 bc_id 9|2 commit 9|3 connection_token 9?"];
      }
    }
    class Qzt extends bDt {
      constructor(t) {
        super(), this.host = "", this.port = 0, this.connectionToken = "", this.headers = [], this.upgradePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qzt, t, r);
      }
      static $() {
        return ["GetCursorServerUrlResponse|1 host 9|2 port 5|3 connection_token 9|4 headers #0*|5 upgrade_path 9", Yzt];
      }
    }
    class Yzt extends bDt {
      constructor(t) {
        super(), this.key = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yzt, t, r);
      }
      static $() {
        return ["GetCursorServerUrlResponse.Header|1 key 9|2 value 9"];
      }
    }
    class Xzt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.commit = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xzt, t, r);
      }
      static $() {
        return ["WarmCursorServerDownloadRequest|1 bc_id 9|2 commit 9"];
      }
    }
    class Zzt extends bDt {
      constructor(t) {
        super(), this.alreadyDownloaded = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zzt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zzt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zzt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zzt, t, r);
      }
      static $() {
        return ["WarmCursorServerDownloadResponse|1 already_downloaded 8"];
      }
    }
    class tKt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tKt, t, r);
      }
      static $() {
        return ["MakePRBackgroundComposerRequest|1 bc_id 9|2 workflow_id 9?|3 branch_name 9?"];
      }
    }
    class rKt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.branchName = "", this.hasCommits = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rKt, t, r);
      }
      static $() {
        return ["MakePRBackgroundComposerResponse|1 pr_url 9|2 branch_name 9|3 has_commits 8|4 owner 9?|5 repo 9?"];
      }
    }
    class eKt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.agentStateBlobId = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eKt, t, r);
      }
      static $() {
        return ["OpenPRBackgroundComposerRequest|1 bc_id 9|2 title 9?|3 body 9?|4 base_branch 9?|5 draft 8?|6 open_as_cursor_github_app 8?|7 skip_reviewer_request 8?|8 agent_state_blob_id 12|9 workflow_id 9?|10 branch_name 9?|11 repo_url 9?"];
      }
    }
    class nKt extends bDt {
      constructor(t) {
        super(), this.prUrl = "", this.prNumber = 0, this.branchName = "", this.baseBranch = "", this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nKt, t, r);
      }
      static $() {
        return ["OpenPRBackgroundComposerResponse|1 pr_url 9|2 pr_number 5|3 branch_name 9|4 base_branch 9|5 success 8|6 error 9?"];
      }
    }
    class sKt extends bDt {
      constructor(t) {
        super(), this.n = 0, this.includeTeamWide = !1, this.additionalRepoUrls = [], this.includeStatus = !1, this.includeSources = [], this.includeHiddenSources = [], this.includeBackgroundAgentAccessAggregate = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sKt, t, r);
      }
      static $() {
        return ["ListBackgroundComposersRequest|1 n 5|2 include_team_wide 8|3 bc_id 9?|4 preferred_repo_url 9?|5 additional_repo_urls 9*|6 include_status 8|7 include_sources #0*|8 owner_filter #1?|9 last_message_activity_at_ms_offset 1?|10 include_archived 8?|11 should_include_collaborators 8?|12 team_id 5?|13 include_hidden_sources #0*|14 preferred_workspace_binding_id 9?|15 include_pinned_state 8?|16 include_workers 8?|17 include_subagents 8?|18 use_page_tokens 8?|19 page_token 9?|21 include_background_agent_access_aggregate 8|22 inbox_section_runs_only 8?|23 project_filter #2?|24 archived_filter #3?|25 include_stored_prs 8?", UDt, gzt, iKt, oKt];
      }
    }
    var iKt = (0, u.QT)(a.proto3, qDt, "ListBackgroundComposersRequest.ProjectFilter", [[0, "UNSPECIFIED"], [1, "PROJECTS_ONLY"], [2, "EXCLUDE_PROJECTS"]], 1),
      oKt = (0, u.QT)(a.proto3, qDt, "ListBackgroundComposersRequest.ArchivedFilter", [[0, "UNSPECIFIED"], [1, "EXCLUDE_ARCHIVED"], [2, "ARCHIVED_ONLY"]], 1);
    class aKt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.workspaceRootPath = "", this.isOwnedByDifferentTeamMember = !1, this.name = "", this.branchName = "", this.hasStartedVm = !1, this.repoUrl = "", this.isArchived = !1, this.nId = "", this.isKilled = !1, this.status = RDt.UNSPECIFIED, this.workflowStatus = CDt.UNSPECIFIED, this.isUnread = !1, this.source = UDt.UNSPECIFIED, this.githubIssueId = "", this.slackChannelId = "", this.slackMessageTimestamp = "", this.slackTeamId = "", this.linearIssueId = "", this.linearOrgId = "", this.promptGroupId = "", this.prUrl = "", this.isPrMerged = !1, this.triggeredPrincipalType = "", this.triggeredPrincipalId = "", this.visibility = "", this.ensembleStatus = zDt.UNSPECIFIED, this.participantUserIds = [], this.repoUrls = [], this.initiatedEnvSetup = !1, this.startedAsNewProject = !1, this.hasPendingInteraction = !1, this.runsOnAnotherAgentsMachine = !1, this.storedPrs = [], this.readOnlyForViewer = !1, this.usesTrackedTasks = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aKt, t, r);
      }
      static $() {
        return ["BackgroundComposer|1 bc_id 9|2 created_at_ms 1|20 updated_at_ms 1|3 workspace_root_path 9|4 is_owned_by_different_team_member 8|5 name 9|6 branch_name 9|7 has_started_vm 8|8 repo_url 9|9 is_archived 8|10 n_id 9|11 is_killed 8|12 status #0|77 workflow_status #1|13 is_unread 8|14 source #2|24 github_issue_id 9|15 slack_channel_id 9|16 slack_message_timestamp 9|17 slack_team_id 9|18 linear_issue_id 9|19 linear_org_id 9|21 prompt_group_id 9|22 pr_url 9|23 is_pr_merged 8|25 lines_added 5?|26 lines_removed 5?|27 files_changed 5?|28 model_details #3?|29 triggered_principal_type 9|30 triggered_principal_id 9|31 visibility 9|32 ensemble_status #4|33 workflow_id 9?|34 agent_session_id 9?|35 kickoff_message_id 9?|36 grind_phase 9?|37 commit_count 5?|38 latest_commit_sha 9?|39 latest_commit_message 9?|40 last_message_activity_at_ms 1?|41 owning_service_account 9?|42 owning_service_account_name 9?|43 pr_status #5?|57 external_source_metadata #6?|58 worker_id 9?|59 requested_model #7?|60 use_private_worker 8?|45 participant_user_ids 5*|61 cloud_subagent_parent #8?|62 repo_urls 9*|63 environment_name 9?|64 private_workspace_identifier #9?|65 private_worker_display_name 9?|66 workspace_binding #10?|67 use_experimental_model_opt_out 8?|68 side_chat_info #11?|69 manager_agent_id 9?|70 initiated_env_setup 8|71 started_as_new_project 8|72 project_metadata #12?|73 environment_public_id 9?|74 publish_button_hidden 8?|75 publish_button_reconnect 8?|76 has_pending_interaction 8|78 last_read_at_ms 3?|79 runs_on_another_agents_machine 8|80 stored_prs #13*|81 shared_project_root_bc_id 9?|82 read_only_for_viewer 8|83 uses_tracked_tasks 8", RDt, CDt, UDt, cu, zDt, FDt, SKt, NB, kKt, BKt, qKt, lzt, QFt, TVt];
      }
    }
    class uKt extends bDt {
      constructor(t) {
        super(), this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uKt, t, r);
      }
      static $() {
        return ["BackgroundComposerParticipant|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
      }
    }
    class cKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cKt, t, r);
      }
      static $() {
        return ["NamedAgentProfile|1 profile_picture_url 9?"];
      }
    }
    class lKt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", this.bcId = "", this.sessionKey = "", this.sessionKind = "", this.createdAtMs = 0, this.updatedAtMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lKt, t, r);
      }
      static $() {
        return ["NamedAgentSession|1 named_agent_id 9|2 bc_id 9|3 session_key 9|4 session_kind 9|10 created_at_ms 1|11 updated_at_ms 1|12 last_awakened_at_ms 1?|13 slack_channel_id 9?|14 slack_channel_name 9?|15 slack_permalink 9?"];
      }
    }
    class mKt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", this.homeBcId = "", this.name = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.pinned = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mKt, t, r);
      }
      static $() {
        return ["NamedAgent|1 named_agent_id 9|2 home_bc_id 9|3 name 9|4 creator #0?|5 created_at_ms 1|6 updated_at_ms 1|7 pinned 8|8 profile #1?", uKt, cKt];
      }
    }