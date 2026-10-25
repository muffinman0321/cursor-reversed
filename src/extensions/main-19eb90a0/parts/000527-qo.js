class qo extends et {
        constructor(e) {
          super(), this.prUrl = "", this.prNumber = 0, this.branchName = "", this.baseBranch = "", this.success = !1, n.proto3.util.initPartial(e, this);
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
          return ["OpenPRBackgroundComposerResponse|1 pr_url 9|2 pr_number 5|3 branch_name 9|4 base_branch 9|5 success 8|6 error 9?"];
        }
      }
      class Oo extends et {
        constructor(e) {
          super(), this.n = 0, this.includeTeamWide = !1, this.additionalRepoUrls = [], this.includeStatus = !1, this.includeSources = [], this.includeHiddenSources = [], this.includeBackgroundAgentAccessAggregate = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListBackgroundComposersRequest|1 n 5|2 include_team_wide 8|3 bc_id 9?|4 preferred_repo_url 9?|5 additional_repo_urls 9*|6 include_status 8|7 include_sources #0*|8 owner_filter #1?|9 last_message_activity_at_ms_offset 1?|10 include_archived 8?|11 should_include_collaborators 8?|12 team_id 5?|13 include_hidden_sources #0*|14 preferred_workspace_binding_id 9?|15 include_pinned_state 8?|16 include_workers 8?|17 include_subagents 8?|18 use_page_tokens 8?|19 page_token 9?|21 include_background_agent_access_aggregate 8|22 inbox_section_runs_only 8?|23 project_filter #2?|24 archived_filter #3?|25 include_stored_prs 8?", ut, Ws, Do, No];
        }
      }
      var Do = (0, i.QT)(n.proto3, Xe, "ListBackgroundComposersRequest.ProjectFilter", [[0, "UNSPECIFIED"], [1, "PROJECTS_ONLY"], [2, "EXCLUDE_PROJECTS"]], 1),
        No = (0, i.QT)(n.proto3, Xe, "ListBackgroundComposersRequest.ArchivedFilter", [[0, "UNSPECIFIED"], [1, "EXCLUDE_ARCHIVED"], [2, "ARCHIVED_ONLY"]], 1);
      class Uo extends et {
        constructor(e) {
          super(), this.bcId = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.workspaceRootPath = "", this.isOwnedByDifferentTeamMember = !1, this.name = "", this.branchName = "", this.hasStartedVm = !1, this.repoUrl = "", this.isArchived = !1, this.nId = "", this.isKilled = !1, this.status = ct.UNSPECIFIED, this.workflowStatus = lt.UNSPECIFIED, this.isUnread = !1, this.source = ut.UNSPECIFIED, this.githubIssueId = "", this.slackChannelId = "", this.slackMessageTimestamp = "", this.slackTeamId = "", this.linearIssueId = "", this.linearOrgId = "", this.promptGroupId = "", this.prUrl = "", this.isPrMerged = !1, this.triggeredPrincipalType = "", this.triggeredPrincipalId = "", this.visibility = "", this.ensembleStatus = _t.UNSPECIFIED, this.participantUserIds = [], this.repoUrls = [], this.initiatedEnvSetup = !1, this.startedAsNewProject = !1, this.hasPendingInteraction = !1, this.runsOnAnotherAgentsMachine = !1, this.storedPrs = [], this.readOnlyForViewer = !1, this.usesTrackedTasks = !1, n.proto3.util.initPartial(e, this);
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
          return ["BackgroundComposer|1 bc_id 9|2 created_at_ms 1|20 updated_at_ms 1|3 workspace_root_path 9|4 is_owned_by_different_team_member 8|5 name 9|6 branch_name 9|7 has_started_vm 8|8 repo_url 9|9 is_archived 8|10 n_id 9|11 is_killed 8|12 status #0|77 workflow_status #1|13 is_unread 8|14 source #2|24 github_issue_id 9|15 slack_channel_id 9|16 slack_message_timestamp 9|17 slack_team_id 9|18 linear_issue_id 9|19 linear_org_id 9|21 prompt_group_id 9|22 pr_url 9|23 is_pr_merged 8|25 lines_added 5?|26 lines_removed 5?|27 files_changed 5?|28 model_details #3?|29 triggered_principal_type 9|30 triggered_principal_id 9|31 visibility 9|32 ensemble_status #4|33 workflow_id 9?|34 agent_session_id 9?|35 kickoff_message_id 9?|36 grind_phase 9?|37 commit_count 5?|38 latest_commit_sha 9?|39 latest_commit_message 9?|40 last_message_activity_at_ms 1?|41 owning_service_account 9?|42 owning_service_account_name 9?|43 pr_status #5?|57 external_source_metadata #6?|58 worker_id 9?|59 requested_model #7?|60 use_private_worker 8?|45 participant_user_ids 5*|61 cloud_subagent_parent #8?|62 repo_urls 9*|63 environment_name 9?|64 private_workspace_identifier #9?|65 private_worker_display_name 9?|66 workspace_binding #10?|67 use_experimental_model_opt_out 8?|68 side_chat_info #11?|69 manager_agent_id 9?|70 initiated_env_setup 8|71 started_as_new_project 8|72 project_metadata #12?|73 environment_public_id 9?|74 publish_button_hidden 8?|75 publish_button_reconnect 8?|76 has_pending_interaction 8|78 last_read_at_ms 3?|79 runs_on_another_agents_machine 8|80 stored_prs #13*|81 shared_project_root_bc_id 9?|82 read_only_for_viewer 8|83 uses_tracked_tasks 8", ct, lt, ut, s.Gm, _t, yt, Xo, ce.G4, si, ei, ti, $s, Er, ac];
        }
      }
      class Fo extends et {
        constructor(e) {
          super(), this.userId = 0, n.proto3.util.initPartial(e, this);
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
          return ["BackgroundComposerParticipant|1 user_id 5|2 display_name 9?|3 email 9?|4 profile_picture_url 9?"];
        }
      }
      class $o extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["NamedAgentProfile|1 profile_picture_url 9?"];
        }
      }
      class Lo extends et {
        constructor(e) {
          super(), this.namedAgentId = "", this.bcId = "", this.sessionKey = "", this.sessionKind = "", this.createdAtMs = 0, this.updatedAtMs = 0, n.proto3.util.initPartial(e, this);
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
          return ["NamedAgentSession|1 named_agent_id 9|2 bc_id 9|3 session_key 9|4 session_kind 9|10 created_at_ms 1|11 updated_at_ms 1|12 last_awakened_at_ms 1?|13 slack_channel_id 9?|14 slack_channel_name 9?|15 slack_permalink 9?"];
        }
      }
      class jo extends et {
        constructor(e) {
          super(), this.namedAgentId = "", this.homeBcId = "", this.name = "", this.createdAtMs = 0, this.updatedAtMs = 0, this.pinned = !1, n.proto3.util.initPartial(e, this);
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
          return ["NamedAgent|1 named_agent_id 9|2 home_bc_id 9|3 name 9|4 creator #0?|5 created_at_ms 1|6 updated_at_ms 1|7 pinned 8|8 profile #1?", Fo, $o];
        }
      }
      class Go extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListNamedAgentsRequest"];
        }
      }
      class zo extends et {
        constructor(e) {
          super(), this.agents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zo, e, t);
        }
        static $() {
          return ["ListNamedAgentsResponse|1 agents #0*", jo];
        }
      }
      class Ho extends et {
        constructor(e) {
          super(), this.namedAgentId = "", n.proto3.util.initPartial(e, this);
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
          return ["ListNamedAgentSessionsRequest|1 named_agent_id 9|2 page_size 5?|3 page_token 9?"];
        }
      }
      class Wo extends et {
        constructor(e) {
          super(), this.sessions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wo, e, t);
        }
        static $() {
          return ["ListNamedAgentSessionsResponse|1 sessions #0*|2 next_page_token 9?", Lo];
        }
      }
      class Ko extends et {
        constructor(e) {
          super(), this.subscriptionId = "", this.subscriptionType = "", this.subscriptionArgsJson = "", this.openTimeMs = 0, this.expiresAtMs = 0, this.deliveryCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["EventSubscription|1 subscription_id 9|2 subscription_type 9|3 subscription_args_json 9|4 subscription_metadata_json 9?|10 open_time_ms 1|11 expires_at_ms 1|12 last_delivered_at_ms 1?|13 delivery_count 5"];
        }
      }
      class Vo extends et {
        constructor(e) {
          super(), this.namedAgentId = "", this.bcId = "", this.conversationId = "", n.proto3.util.initPartial(e, this);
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
          return ["ListEventSubscriptionsRequest|1 named_agent_id 9|2 bc_id 9|3 conversation_id 9"];
        }
      }
      class Yo extends et {
        constructor(e) {
          super(), this.subscriptions = [], n.proto3.util.initPartial(e, this);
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
          return ["ListEventSubscriptionsResponse|1 subscriptions #0*", Ko];
        }
      }
      class Zo extends et {
        constructor(e) {
          super(), this.namedAgentId = "", this.subscriptionId = "", this.bcId = "", this.conversationId = "", n.proto3.util.initPartial(e, this);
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
          return ["CloseEventSubscriptionRequest|1 named_agent_id 9|2 subscription_id 9|3 bc_id 9|4 conversation_id 9"];
        }
      }
      class Qo extends et {
        constructor(e) {
          super(), this.closed = !1, n.proto3.util.initPartial(e, this);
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
          return ["CloseEventSubscriptionResponse|1 closed 8"];
        }
      }
      class Xo extends et {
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
          return ["ExternalSourceMetadata|1 slack #0?|2 linear #1?|3 github #2?|4 gitlab #3?", oi, ii, ai, ci];
        }
      }
      class ei extends et {
        constructor(e) {
          super(), this.id = "", this.uri = "", n.proto3.util.initPartial(e, this);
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
          return ["PrivateWorkspaceIdentifier|1 id 9|2 uri 9"];
        }
      }
      class ti extends et {
        constructor(e) {
          super(), this.id = "", this.displayName = "", n.proto3.util.initPartial(e, this);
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
          return ["AgentWorkspaceBinding|1 id 9|2 display_name 9|3 private_workspace_identifier #0?", ei];
        }
      }
      class ri extends et {
        constructor(e) {
          super(), this.parentToolCallId = "", n.proto3.util.initPartial(e, this);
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
          return ["CloudSubagentTaskLineage|1 parent_tool_call_id 9"];
        }
      }
      class ni extends et {
        constructor(e) {
          super(), this.routeId = "", this.routeKind = "", n.proto3.util.initPartial(e, this);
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
          return ["CloudSubagentSubscriptionResourceLineage|1 route_id 9|2 route_kind 9"];
        }
      }
      class si extends et {
        constructor(e) {
          super(), this.parentAgentId = "", this.parentToolCallId = "", this.parentAgentType = wt.UNSPECIFIED, this.lineage = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["CloudSubagentParentReference|1 parent_agent_id 9|2 parent_tool_call_id 9|3 parent_agent_type #0|5 subagent_type_name 9?|6 parent_spawn_kind #1?|7 parent_spawn_id 9?|8 task #2 lineage|9 subscription_resource #3 lineage", wt, vt, ri, ni];
        }
      }
      class oi extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SlackSourceMetadata|1 channel_id 9?|2 channel_name 9?|3 team_id 9?|4 message_timestamp 9?|5 message_permalink 9?"];
        }
      }
      class ii extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["LinearSourceMetadata|1 issue_id 9?|2 org_id 9?|3 issue_identifier 9?|4 issue_title 9?"];
        }
      }
      class ai extends et {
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
          return ["GithubSourceMetadata|1 issue_id 9?|2 pr_number 5?|3 pr_title 9?|4 issue_title 9?|5 issue_url 9?"];
        }
      }
      class ci extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GitlabSourceMetadata|1 mr_iid 5?|2 mr_title 9?|3 mr_web_url 9?"];
        }
      }
      class li extends et {
        constructor(e) {
          super(), this.bcIds = [], n.proto3.util.initPartial(e, this);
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
          return ["PinBackgroundComposersRequest|1 bc_ids 9*"];
        }
      }
      class ui extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["PinBackgroundComposersResponse"];
        }
      }
      class di extends et {
        constructor(e) {
          super(), this.bcIds = [], n.proto3.util.initPartial(e, this);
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
          return ["UnpinBackgroundComposersRequest|1 bc_ids 9*"];
        }
      }
      class pi extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["UnpinBackgroundComposersResponse"];
        }
      }
      class mi extends et {
        constructor(e) {
          super(), this.composers = [], this.didLoadStatus = !1, this.hasMore = !1, this.participants = [], this.pinnedBcIds = [], this.didLoadPinnedState = !1, this.canUseBackgroundAgents = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListBackgroundComposersResponse|1 composers #0*|2 did_load_status 8|3 has_more 8|4 next_page_offset 1?|5 participants #1*|6 pinned_bc_ids 9*|7 did_load_pinned_state 8|8 next_page_token 9?|10 can_use_background_agents 8", Uo, Fo];
        }
      }
      class hi extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.scmRepoNodeId = "", n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentRepoEntry|1 repo_url 9|2 scm_repo_node_id 9|3 git_enterprise_uuid 9?"];
        }
      }
      class fi extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.path = "", n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentJsonFileLocation|1 repo_url 9|2 path 9"];
        }
      }
      class gi extends et {
        constructor(e) {
          super(), this.repos = [], n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentRepoConfig|1 repos #0*|2 environment_json_location #1?", hi, fi];
        }
      }
      class yi extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.ref = "", this.baseRef = "", n.proto3.util.initPartial(e, this);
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
          return ["RepoStartingRef|1 repo_url 9|2 ref 9|3 base_ref 9"];
        }
      }
      class wi extends et {
        constructor(e) {
          super(), this.url = "", this.ref = "", this.userExtensions = [], this.cursorServerCommit = "", this.environmentJsonOverride = "", this.dontAllowReadingEnvironmentJsonFromDatabase = !1, this.skipBuildCaches = !1, this.startingRefs = [], n.proto3.util.initPartial(e, this);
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
          return ["DevcontainerStartingPoint|1 url 9|2 ref 9|4 user_extensions 9*|5 cursor_server_commit 9|6 environment_json_override 9|8 git_diff_to_apply #0|9 dont_allow_reading_environment_json_from_database 8|10 skip_build_caches 8|11 repo_config #1?|12 environment_name 9?|13 environment_id 3?|15 environment_public_id 9?|14 starting_refs #2*|17 target_selection #3?|18 use_hidden_no_repo_environment 8?", s.o$, gi, yi, bt];
        }
      }
      class vi extends et {
        constructor(e) {
          super(), this.timeBudgetMs = n.protoInt64.zero, this.phase = _i.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GrindModeConfig|1 time_budget_ms 3|2 start_time_unix_ms 3?|3 phase #0|4 auto_proceed_after_planning 8?|5 time_budget_seconds 3?|6 grind_prompt_calibrate_effort 8?", _i];
        }
      }
      var _i = (0, i.QT)(n.proto3, Xe, "GrindModeConfig.Phase", [[0, "UNSPECIFIED"], [1, "PLANNING"], [2, "EXECUTING"], [3, "CONTROLLER"]], 1);
      class bi extends et {
        constructor(e) {
          super(), this.setupSessionId = "", this.resumedSession = !1, this.repoUrls = [], n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentSetupRunStartedMetadata|1 setup_session_id 9|2 surface 9?|3 entrypoint 9?|4 resumed_session 8|5 repo_url 9?|6 repo_urls 9*"];
        }
      }
      class Si extends et {
        constructor(e) {
          super(), this.rollout = !1, n.proto3.util.initPartial(e, this);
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
          return ["CloudAgentEvalOverrides|1 rollout 8|2 snapshot 9?"];
        }
      }
      class ki extends et {
        constructor(e) {
          super(), this.snapshotNameOrId = "", this.prompt = "", this.richPrompt = "", this.files = [], this.additionalModelDetails = [], this.requestedModels = [], this.snapshotWorkspaceRootPath = "", this.startForAuthIdOnTeam = "", this.autoBranch = !1, this.returnImmediately = !1, this.images = [], this.conversationHistory = [], this.documentationIdentifiers = [], this.externalLinks = [], this.bcId = "", this.preFetchedBlobs = [], this.labels = [], this.skills = [], this.customSubagents = [], this.requestedAdditionalStoreIds = [], this.storeMounts = [], this.runEnvVars = {}, this.externalMetadata = {}, this.teamMcpServerNames = [], n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotRequest|1 snapshot_name_or_id 9|11 devcontainer_starting_point #0|2 prompt 9|17 rich_prompt 9|3 files #1*|4 model_details #2|16 additional_model_details #2*|58 requested_models #3*|5 repository_info #4|6 snapshot_workspace_root_path 9|8 start_for_auth_id_on_team 9|9 auto_branch 8|10 return_immediately 8|12 force_vm_backend 9?|15 force_cluster 9?|29 force_machine_template 9?|13 images #5*|14 repo_url 9?|18 conversation_history #6*|23 source #7?|19 documentation_identifiers 9*|20 use_web 8?|21 external_links #8*|22 bc_id 9|24 slack_channel_id 9?|25 slack_message_timestamp 9?|27 slack_team_id 9?|28 linear_issue_id 9?|40 github_issue_id 9?|26 add_initial_message_to_responses 8?|30 linear_org_id 9?|33 linear_issue_identifier 9?|94 external_source_metadata #9?|31 base_branch 9?|38 custom_branch_name 9?|32 client_ip 9?|34 prompt_group_id 9?|53 should_synthesize 8?|35 pod_id 9?|36 wait_on_branch_name 8?|37 auto_create_pr 8?|39 webhook_config #10?|41 starting_message_type #11?|42 open_as_cursor_github_app 8?|43 skip_reviewer_request 8?|44 conversation_action #12?|45 test_mode_enabled 8?|60 skip_user_install_commands_and_cloud_testing 8?|46 agent_session_id 9?|47 conversation_state #13?|48 pre_fetched_blobs #14*|49 kickoff_message_id 9?|50 name 9?|51 enable_setup_vm_environment_tool 8?|52 grind_mode_config #15?|73 automation_id 9?|55 use_private_worker 8?|59 labels #16*|97 private_worker_owner_filter #17?|100 private_workspace_identifier #18?|110 workspace_binding #19?|56 force_non_chargeable 8?|57 pr_url 9?|75 effort_mode #20?|76 auto_proceed_after_planning 8?|77 time_budget_seconds 3?|78 time_budget_ms 3?|79 init_empty_repo 8?|80 skills #21*|81 cloud_plugin_manifest_json 9?|82 cloud_plugin_snapshot_token 9?|95 mcp_config_json 9?|96 custom_subagents #22*|98 team_id 5?|99 cloud_subagent_parent #23?|101 requested_additional_store_ids 9*|108 store_mounts #24*|104 is_slack_v2 8?|113 is_slack_v1_5 8?|105 named_agent_id 9?|106 named_agent_session_key 9?|107 named_agent_session_kind 9?|109 named_agent_profile #25?|111 run_env_vars 9,9|112 selected_private_worker_id 9?|114 use_experimental_model_opt_out 8?|115 forked_from_bc_id 9?|116 requested_environment_build_id 9?|137 resolved_environment_build_id 9?|117 external_metadata 9,9|118 environment_setup_run_started_metadata #26?|119 project_details #27?|120 disable_pr_management_tool 8?|121 system_prompt_spec #28?|122 project_metadata #29?|123 new_project_seeded_empty_root 8?|124 manager_spawn_kind #30?|125 grok_bot_handoff_lineage #31?|126 same_vm_machine_owner_bc_id 9?|127 manager_bc_id 9?|128 manager_tool_call_id 9?|129 expected_scope #32|130 pr_agent_view #33|131 placement_grant_id 9?|132 agent_store_owner_bc_id 9?|133 staged_project_id 9?|135 eval_overrides #34?|136 slack_code_channels_admitted 8?|138 create_tracked_task_list 8?|139 team_mcp_server_names 9*", wi, Ii, s.Gm, ce.G4, ba, s.UR, ue.hS, ut, s.ot, Xo, xi, Zt, le.QFf, le.Y9z, Wi, vi, Lm, lh, ei, ti, de.K$, pe.N, me.zz, si, he.Yn, $o, bi, le.umU, fe.$, Er, tt, Ei, ie.Y, Ks, Si];
        }
      }
      class Ii extends et {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.contents = "", n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotRequest.File|1 relative_workspace_path 9|2 contents 9"];
        }
      }
      class xi extends et {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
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
          return ["StartBackgroundComposerFromSnapshotRequest.WebhookConfig|1 url 9|2 secret 9?"];
        }
      }
      class Ei extends et {
        constructor(e) {
          super(), this.grokBotAgentId = "", this.launchingRequestId = "", this.launchingRootRequestId = "", this.launchingToolCallId = "", n.proto3.util.initPartial(e, this);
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
          return ["GrokBotHandoffLineage|1 grok_bot_agent_id 9|2 launching_request_id 9|3 launching_root_request_id 9|4 launching_tool_call_id 9"];
        }
      }