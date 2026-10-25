class Do extends ct {
        constructor(e) {
          super(), this.host = "", this.port = 0, this.connectionToken = "", this.headers = [], this.upgradePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Do().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Do().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Do().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Do, e, t);
        }
        static $() {
          return ["GetCursorServerUrlResponse|1 host 9|2 port 5|3 connection_token 9|4 headers #0*|5 upgrade_path 9", qo];
        }
      }
      class qo extends ct {
        constructor(e) {
          super(), this.key = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qo, e, t);
        }
        static $() {
          return ["GetCursorServerUrlResponse.Header|1 key 9|2 value 9"];
        }
      }
      class No extends ct {
        constructor(e) {
          super(), this.bcId = "", this.commit = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new No().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new No().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new No().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(No, e, t);
        }
        static $() {
          return ["WarmCursorServerDownloadRequest|1 bc_id 9|2 commit 9"];
        }
      }
      class Fo extends ct {
        constructor(e) {
          super(), this.alreadyDownloaded = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fo, e, t);
        }
        static $() {
          return ["WarmCursorServerDownloadResponse|1 already_downloaded 8"];
        }
      }
      class Uo extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uo, e, t);
        }
        static $() {
          return ["MakePRBackgroundComposerRequest|1 bc_id 9|2 workflow_id 9?|3 branch_name 9?"];
        }
      }
      class Lo extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.branchName = "", this.hasCommits = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lo, e, t);
        }
        static $() {
          return ["MakePRBackgroundComposerResponse|1 pr_url 9|2 branch_name 9|3 has_commits 8|4 owner 9?|5 repo 9?"];
        }
      }
      class $o extends ct {
        constructor(e) {
          super(), this.bcId = "", this.agentStateBlobId = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($o, e, t);
        }
        static $() {
          return ["OpenPRBackgroundComposerRequest|1 bc_id 9|2 title 9?|3 body 9?|4 base_branch 9?|5 draft 8?|6 open_as_cursor_github_app 8?|7 skip_reviewer_request 8?|8 agent_state_blob_id 12|9 workflow_id 9?|10 branch_name 9?|11 repo_url 9?"];
        }
      }
      class jo extends ct {
        constructor(e) {
          super(), this.prUrl = "", this.prNumber = 0, this.branchName = "", this.baseBranch = "", this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jo, e, t);
        }
        static $() {
          return ["OpenPRBackgroundComposerResponse|1 pr_url 9|2 pr_number 5|3 branch_name 9|4 base_branch 9|5 success 8|6 error 9?"];
        }
      }
      class Go extends ct {
        constructor(e) {
          super(), this.n = 0, this.includeTeamWide = !1, this.additionalRepoUrls = [], this.includeStatus = !1, this.includeSources = [], this.includeHiddenSources = [], this.includeBackgroundAgentAccessAggregate = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Go().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Go().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Go().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Go, e, t);
        }
        static $() {
          return ["ListBackgroundComposersRequest|1 n 5|2 include_team_wide 8|3 bc_id 9?|4 preferred_repo_url 9?|5 additional_repo_urls 9*|6 include_status 8|7 include_sources #0*|8 owner_filter #1?|9 last_message_activity_at_ms_offset 1?|10 include_archived 8?|11 should_include_collaborators 8?|12 team_id 5?|13 include_hidden_sources #0*|14 preferred_workspace_binding_id 9?|15 include_pinned_state 8?|16 include_workers 8?|17 include_subagents 8?|18 use_page_tokens 8?|19 page_token 9?|21 include_background_agent_access_aggregate 8|22 inbox_section_runs_only 8?|23 project_filter #2?|24 archived_filter #3?|25 include_stored_prs 8?", wt, to, zo, Wo];
        }
      }
      var zo = (0, i.QT)(n.proto3, at, "ListBackgroundComposersRequest.ProjectFilter", [[0, "UNSPECIFIED"], [1, "PROJECTS_ONLY"], [2, "EXCLUDE_PROJECTS"]], 1),
        Wo = (0, i.QT)(n.proto3, at, "ListBackgroundComposersRequest.ArchivedFilter", [[0, "UNSPECIFIED"], [1, "EXCLUDE_ARCHIVED"], [2, "ARCHIVED_ONLY"]], 1);
      class Ho extends ct {
        constructor(e) {
          super(), this.bcId = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.workspaceRootPath = "", this.isOwnedByDifferentTeamMember = !1, this.name = "", this.branchName = "", this.hasStartedVm = !1, this.repoUrl = "", this.isArchived = !1, this.nId = "", this.isKilled = !1, this.status = gt.UNSPECIFIED, this.workflowStatus = yt.UNSPECIFIED, this.isUnread = !1, this.source = wt.UNSPECIFIED, this.githubIssueId = "", this.slackChannelId = "", this.slackMessageTimestamp = "", this.slackTeamId = "", this.linearIssueId = "", this.linearOrgId = "", this.promptGroupId = "", this.prUrl = "", this.isPrMerged = !1, this.triggeredPrincipalType = "", this.triggeredPrincipalId = "", this.visibility = "", this.ensembleStatus = Ct.UNSPECIFIED, this.participantUserIds = [], this.repoUrls = [], this.initiatedEnvSetup = !1, this.startedAsNewProject = !1, this.hasPendingInteraction = !1, this.runsOnAnotherAgentsMachine = !1, this.storedPrs = [], this.readOnlyForViewer = !1, this.usesTrackedTasks = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ho().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ho().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ho().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ho, e, t);
        }
        static $() {
          return ["BackgroundComposer|1 bc_id 9|2 created_at_ms 1|20 updated_at_ms 1|3 workspace_root_path 9|4 is_owned_by_different_team_member 8|5 name 9|6 branch_name 9|7 has_started_vm 8|8 repo_url 9|9 is_archived 8|10 n_id 9|11 is_killed 8|12 status #0|77 workflow_status #1|13 is_unread 8|14 source #2|24 github_issue_id 9|15 slack_channel_id 9|16 slack_message_timestamp 9|17 slack_team_id 9|18 linear_issue_id 9|19 linear_org_id 9|21 prompt_group_id 9|22 pr_url 9|23 is_pr_merged 8|25 lines_added 5?|26 lines_removed 5?|27 files_changed 5?|28 model_details #3?|29 triggered_principal_type 9|30 triggered_principal_id 9|31 visibility 9|32 ensemble_status #4|33 workflow_id 9?|34 agent_session_id 9?|35 kickoff_message_id 9?|36 grind_phase 9?|37 commit_count 5?|38 latest_commit_sha 9?|39 latest_commit_message 9?|40 last_message_activity_at_ms 1?|41 owning_service_account 9?|42 owning_service_account_name 9?|43 pr_status #5?|57 external_source_metadata #6?|58 worker_id 9?|59 requested_model #7?|60 use_private_worker 8?|45 participant_user_ids 5*|61 cloud_subagent_parent #8?|62 repo_urls 9*|63 environment_name 9?|64 private_workspace_identifier #9?|65 private_worker_display_name 9?|66 workspace_binding #10?|67 use_experimental_model_opt_out 8?|68 side_chat_info #11?|69 manager_agent_id 9?|70 initiated_env_setup 8|71 started_as_new_project 8|72 project_metadata #12?|73 environment_public_id 9?|74 publish_button_hidden 8?|75 publish_button_reconnect 8?|76 has_pending_interaction 8|78 last_read_at_ms 3?|79 runs_on_another_agents_machine 8|80 stored_prs #13*|81 shared_project_root_bc_id 9?|82 read_only_for_viewer 8|83 uses_tracked_tasks 8", gt, yt, wt, s.Gm, Ct, Et, ai, ce.G4, pi, ci, li, Vs, Or, fc];
        }
      }
      class Ko extends ct {
        constructor(e) {
          super(), this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ko().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ko().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ko().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ko, e, t);
        }
        static $() {
          return ["BackgroundComposerParticipant|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
        }
      }
      class Vo extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vo, e, t);
        }
        static $() {
          return ["NamedAgentProfile|1 profile_picture_url 9?"];
        }
      }
      class Yo extends ct {
        constructor(e) {
          super(), this.namedAgentId = "", this.bcId = "", this.sessionKey = "", this.sessionKind = "", this.createdAtMs = 0, this.updatedAtMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yo, e, t);
        }
        static $() {
          return ["NamedAgentSession|1 named_agent_id 9|2 bc_id 9|3 session_key 9|4 session_kind 9|10 created_at_ms 1|11 updated_at_ms 1|12 last_awakened_at_ms 1?|13 slack_channel_id 9?|14 slack_channel_name 9?|15 slack_permalink 9?"];
        }
      }
      class Qo extends ct {
        constructor(e) {
          super(), this.namedAgentId = "", this.homeBcId = "", this.name = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.pinned = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qo, e, t);
        }
        static $() {
          return ["NamedAgent|1 named_agent_id 9|2 home_bc_id 9|3 name 9|4 creator #0?|5 created_at_ms 1|6 updated_at_ms 1|7 pinned 8|8 profile #1?", Ko, Vo];
        }
      }
      class Xo extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xo, e, t);
        }
        static $() {
          return ["ListNamedAgentsRequest"];
        }
      }
      class Zo extends ct {
        constructor(e) {
          super(), this.agents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zo, e, t);
        }
        static $() {
          return ["ListNamedAgentsResponse|1 agents #0*", Qo];
        }
      }
      class ei extends ct {
        constructor(e) {
          super(), this.namedAgentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ei().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ei().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ei().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ei, e, t);
        }
        static $() {
          return ["ListNamedAgentSessionsRequest|1 named_agent_id 9|2 page_size 5?|3 page_token 9?"];
        }
      }
      class ti extends ct {
        constructor(e) {
          super(), this.sessions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ti().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ti().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ti().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ti, e, t);
        }
        static $() {
          return ["ListNamedAgentSessionsResponse|1 sessions #0*|2 next_page_token 9?", Yo];
        }
      }
      class ri extends ct {
        constructor(e) {
          super(), this.subscriptionId = "", this.subscriptionType = "", this.subscriptionArgsJson = "", this.openTimeMs = 0, this.expiresAtMs = 0, this.deliveryCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ri().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ri().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ri().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ri, e, t);
        }
        static $() {
          return ["EventSubscription|1 subscription_id 9|2 subscription_type 9|3 subscription_args_json 9|4 subscription_metadata_json 9?|10 open_time_ms 1|11 expires_at_ms 1|12 last_delivered_at_ms 1?|13 delivery_count 5"];
        }
      }
      class ni extends ct {
        constructor(e) {
          super(), this.namedAgentId = "", this.bcId = "", this.conversationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ni().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ni().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ni().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ni, e, t);
        }
        static $() {
          return ["ListEventSubscriptionsRequest|1 named_agent_id 9|2 bc_id 9|3 conversation_id 9"];
        }
      }
      class si extends ct {
        constructor(e) {
          super(), this.subscriptions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new si().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new si().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new si().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(si, e, t);
        }
        static $() {
          return ["ListEventSubscriptionsResponse|1 subscriptions #0*", ri];
        }
      }
      class oi extends ct {
        constructor(e) {
          super(), this.namedAgentId = "", this.subscriptionId = "", this.bcId = "", this.conversationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oi, e, t);
        }
        static $() {
          return ["CloseEventSubscriptionRequest|1 named_agent_id 9|2 subscription_id 9|3 bc_id 9|4 conversation_id 9"];
        }
      }
      class ii extends ct {
        constructor(e) {
          super(), this.closed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ii().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ii().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ii().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ii, e, t);
        }
        static $() {
          return ["CloseEventSubscriptionResponse|1 closed 8"];
        }
      }
      class ai extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ai, e, t);
        }
        static $() {
          return ["ExternalSourceMetadata|1 slack #0?|2 linear #1?|3 github #2?|4 gitlab #3?", mi, hi, fi, gi];
        }
      }
      class ci extends ct {
        constructor(e) {
          super(), this.id = "", this.uri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ci().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ci().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ci().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ci, e, t);
        }
        static $() {
          return ["PrivateWorkspaceIdentifier|1 id 9|2 uri 9"];
        }
      }
      class li extends ct {
        constructor(e) {
          super(), this.id = "", this.displayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new li().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new li().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new li().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(li, e, t);
        }
        static $() {
          return ["AgentWorkspaceBinding|1 id 9|2 display_name 9|3 private_workspace_identifier #0?", ci];
        }
      }
      class ui extends ct {
        constructor(e) {
          super(), this.parentToolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ui().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ui().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ui().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ui, e, t);
        }
        static $() {
          return ["CloudSubagentTaskLineage|1 parent_tool_call_id 9"];
        }
      }
      class di extends ct {
        constructor(e) {
          super(), this.routeId = "", this.routeKind = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new di().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new di().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new di().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(di, e, t);
        }
        static $() {
          return ["CloudSubagentSubscriptionResourceLineage|1 route_id 9|2 route_kind 9"];
        }
      }
      class pi extends ct {
        constructor(e) {
          super(), this.parentAgentId = "", this.parentToolCallId = "", this.parentAgentType = It.UNSPECIFIED, this.lineage = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pi, e, t);
        }
        static $() {
          return ["CloudSubagentParentReference|1 parent_agent_id 9|2 parent_tool_call_id 9|3 parent_agent_type #0|5 subagent_type_name 9?|6 parent_spawn_kind #1?|7 parent_spawn_id 9?|8 task #2 lineage|9 subscription_resource #3 lineage", It, Tt, ui, di];
        }
      }
      class mi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mi, e, t);
        }
        static $() {
          return ["SlackSourceMetadata|1 channel_id 9?|2 channel_name 9?|3 team_id 9?|4 message_timestamp 9?|5 message_permalink 9?"];
        }
      }
      class hi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hi, e, t);
        }
        static $() {
          return ["LinearSourceMetadata|1 issue_id 9?|2 org_id 9?|3 issue_identifier 9?|4 issue_title 9?"];
        }
      }
      class fi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fi, e, t);
        }
        static $() {
          return ["GithubSourceMetadata|1 issue_id 9?|2 pr_number 5?|3 pr_title 9?|4 issue_title 9?|5 issue_url 9?"];
        }
      }
      class gi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gi, e, t);
        }
        static $() {
          return ["GitlabSourceMetadata|1 mr_iid 5?|2 mr_title 9?|3 mr_web_url 9?"];
        }
      }
      class yi extends ct {
        constructor(e) {
          super(), this.bcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yi, e, t);
        }
        static $() {
          return ["PinBackgroundComposersRequest|1 bc_ids 9*"];
        }
      }
      class wi extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wi, e, t);
        }
        static $() {
          return ["PinBackgroundComposersResponse"];
        }
      }
      class vi extends ct {
        constructor(e) {
          super(), this.bcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vi, e, t);
        }
        static $() {
          return ["UnpinBackgroundComposersRequest|1 bc_ids 9*"];
        }
      }
      class _i extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_i, e, t);
        }
        static $() {
          return ["UnpinBackgroundComposersResponse"];
        }
      }
      class bi extends ct {
        constructor(e) {
          super(), this.composers = [], this.didLoadStatus = !1, this.hasMore = !1, this.participants = [], this.pinnedBcIds = [], this.didLoadPinnedState = !1, this.canUseBackgroundAgents = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bi, e, t);
        }
        static $() {
          return ["ListBackgroundComposersResponse|1 composers #0*|2 did_load_status 8|3 has_more 8|4 next_page_offset 1?|5 participants #1*|6 pinned_bc_ids 9*|7 did_load_pinned_state 8|8 next_page_token 9?|10 can_use_background_agents 8", Ho, Ko];
        }
      }
      class Si extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.scmRepoNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Si().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Si().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Si().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Si, e, t);
        }
        static $() {
          return ["EnvironmentRepoEntry|1 repo_url 9|2 scm_repo_node_id 9|3 git_enterprise_uuid 9?"];
        }
      }
      class ki extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.path = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ki().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ki().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ki().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ki, e, t);
        }
        static $() {
          return ["EnvironmentJsonFileLocation|1 repo_url 9|2 path 9"];
        }
      }
      class xi extends ct {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xi, e, t);
        }
        static $() {
          return ["EnvironmentRepoConfig|1 repos #0*|2 environment_json_location #1?", Si, ki];
        }
      }
      class Ei extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.ref = "", this.baseRef = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ei().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ei().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ei().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ei, e, t);
        }
        static $() {
          return ["RepoStartingRef|1 repo_url 9|2 ref 9|3 base_ref 9"];
        }
      }
      class Ii extends ct {
        constructor(e) {
          super(), this.url = "", this.ref = "", this.userExtensions = [], this.cursorServerCommit = "", this.environmentJsonOverride = "", this.dontAllowReadingEnvironmentJsonFromDatabase = !1, this.skipBuildCaches = !1, this.startingRefs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ii().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ii().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ii().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ii, e, t);
        }
        static $() {
          return ["DevcontainerStartingPoint|1 url 9|2 ref 9|4 user_extensions 9*|5 cursor_server_commit 9|6 environment_json_override 9|8 git_diff_to_apply #0|9 dont_allow_reading_environment_json_from_database 8|10 skip_build_caches 8|11 repo_config #1?|12 environment_name 9?|13 environment_id 3?|15 environment_public_id 9?|14 starting_refs #2*|17 target_selection #3?|18 use_hidden_no_repo_environment 8?", s.o$, xi, Ei, Pt];
        }
      }
      class Ti extends ct {
        constructor(e) {
          super(), this.timeBudgetMs = n.protoInt64.zero, this.phase = Ci.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ti().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ti().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ti().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ti, e, t);
        }
        static $() {
          return ["GrindModeConfig|1 time_budget_ms 3|2 start_time_unix_ms 3?|3 phase #0|4 auto_proceed_after_planning 8?|5 time_budget_seconds 3?|6 grind_prompt_calibrate_effort 8?", Ci];
        }
      }
      var Ci = (0, i.QT)(n.proto3, at, "GrindModeConfig.Phase", [[0, "UNSPECIFIED"], [1, "PLANNING"], [2, "EXECUTING"], [3, "CONTROLLER"]], 1);
      class Pi extends ct {
        constructor(e) {
          super(), this.setupSessionId = "", this.resumedSession = !1, this.repoUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pi, e, t);
        }
        static $() {
          return ["EnvironmentSetupRunStartedMetadata|1 setup_session_id 9|2 surface 9?|3 entrypoint 9?|4 resumed_session 8|5 repo_url 9?|6 repo_urls 9*"];
        }
      }
      class Ai extends ct {
        constructor(e) {
          super(), this.rollout = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ai, e, t);
        }
        static $() {
          return ["CloudAgentEvalOverrides|1 rollout 8|2 snapshot 9?"];
        }
      }