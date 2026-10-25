class dKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dKt, t, r);
      }
      static $() {
        return ["ListNamedAgentsRequest"];
      }
    }
    class fKt extends bDt {
      constructor(t) {
        super(), this.agents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fKt, t, r);
      }
      static $() {
        return ["ListNamedAgentsResponse|1 agents #0*", mKt];
      }
    }
    class pKt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pKt, t, r);
      }
      static $() {
        return ["ListNamedAgentSessionsRequest|1 named_agent_id 9|2 page_size 5?|3 page_token 9?"];
      }
    }
    class hKt extends bDt {
      constructor(t) {
        super(), this.sessions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hKt, t, r);
      }
      static $() {
        return ["ListNamedAgentSessionsResponse|1 sessions #0*|2 next_page_token 9?", lKt];
      }
    }
    class gKt extends bDt {
      constructor(t) {
        super(), this.subscriptionId = "", this.subscriptionType = "", this.subscriptionArgsJson = "", this.openTimeMs = 0, this.expiresAtMs = 0, this.deliveryCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gKt, t, r);
      }
      static $() {
        return ["EventSubscription|1 subscription_id 9|2 subscription_type 9|3 subscription_args_json 9|4 subscription_metadata_json 9?|10 open_time_ms 1|11 expires_at_ms 1|12 last_delivered_at_ms 1?|13 delivery_count 5"];
      }
    }
    class _Kt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", this.bcId = "", this.conversationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Kt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Kt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Kt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Kt, t, r);
      }
      static $() {
        return ["ListEventSubscriptionsRequest|1 named_agent_id 9|2 bc_id 9|3 conversation_id 9"];
      }
    }
    class yKt extends bDt {
      constructor(t) {
        super(), this.subscriptions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yKt, t, r);
      }
      static $() {
        return ["ListEventSubscriptionsResponse|1 subscriptions #0*", gKt];
      }
    }
    class wKt extends bDt {
      constructor(t) {
        super(), this.namedAgentId = "", this.subscriptionId = "", this.bcId = "", this.conversationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wKt, t, r);
      }
      static $() {
        return ["CloseEventSubscriptionRequest|1 named_agent_id 9|2 subscription_id 9|3 bc_id 9|4 conversation_id 9"];
      }
    }
    class JKt extends bDt {
      constructor(t) {
        super(), this.closed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JKt, t, r);
      }
      static $() {
        return ["CloseEventSubscriptionResponse|1 closed 8"];
      }
    }
    class SKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SKt, t, r);
      }
      static $() {
        return ["ExternalSourceMetadata|1 slack #0?|2 linear #1?|3 github #2?|4 gitlab #3?", PKt, IKt, TKt, xKt];
      }
    }
    class BKt extends bDt {
      constructor(t) {
        super(), this.id = "", this.uri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BKt, t, r);
      }
      static $() {
        return ["PrivateWorkspaceIdentifier|1 id 9|2 uri 9"];
      }
    }
    class qKt extends bDt {
      constructor(t) {
        super(), this.id = "", this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qKt, t, r);
      }
      static $() {
        return ["AgentWorkspaceBinding|1 id 9|2 display_name 9|3 private_workspace_identifier #0?", BKt];
      }
    }
    class bKt extends bDt {
      constructor(t) {
        super(), this.parentToolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bKt, t, r);
      }
      static $() {
        return ["CloudSubagentTaskLineage|1 parent_tool_call_id 9"];
      }
    }
    class vKt extends bDt {
      constructor(t) {
        super(), this.routeId = "", this.routeKind = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vKt, t, r);
      }
      static $() {
        return ["CloudSubagentSubscriptionResourceLineage|1 route_id 9|2 route_kind 9"];
      }
    }
    class kKt extends bDt {
      constructor(t) {
        super(), this.parentAgentId = "", this.parentToolCallId = "", this.parentAgentType = LDt.UNSPECIFIED, this.lineage = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kKt, t, r);
      }
      static $() {
        return ["CloudSubagentParentReference|1 parent_agent_id 9|2 parent_tool_call_id 9|3 parent_agent_type #0|5 subagent_type_name 9?|6 parent_spawn_kind #1?|7 parent_spawn_id 9?|8 task #2 lineage|9 subscription_resource #3 lineage", LDt, GDt, bKt, vKt];
      }
    }
    class PKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PKt, t, r);
      }
      static $() {
        return ["SlackSourceMetadata|1 channel_id 9?|2 channel_name 9?|3 team_id 9?|4 message_timestamp 9?|5 message_permalink 9?"];
      }
    }
    class IKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IKt, t, r);
      }
      static $() {
        return ["LinearSourceMetadata|1 issue_id 9?|2 org_id 9?|3 issue_identifier 9?|4 issue_title 9?"];
      }
    }
    class TKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TKt, t, r);
      }
      static $() {
        return ["GithubSourceMetadata|1 issue_id 9?|2 pr_number 5?|3 pr_title 9?|4 issue_title 9?|5 issue_url 9?"];
      }
    }
    class xKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xKt, t, r);
      }
      static $() {
        return ["GitlabSourceMetadata|1 mr_iid 5?|2 mr_title 9?|3 mr_web_url 9?"];
      }
    }
    class EKt extends bDt {
      constructor(t) {
        super(), this.bcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EKt, t, r);
      }
      static $() {
        return ["PinBackgroundComposersRequest|1 bc_ids 9*"];
      }
    }
    class RKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RKt, t, r);
      }
      static $() {
        return ["PinBackgroundComposersResponse"];
      }
    }
    class CKt extends bDt {
      constructor(t) {
        super(), this.bcIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CKt, t, r);
      }
      static $() {
        return ["UnpinBackgroundComposersRequest|1 bc_ids 9*"];
      }
    }
    class UKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UKt, t, r);
      }
      static $() {
        return ["UnpinBackgroundComposersResponse"];
      }
    }
    class AKt extends bDt {
      constructor(t) {
        super(), this.composers = [], this.didLoadStatus = !1, this.hasMore = !1, this.participants = [], this.pinnedBcIds = [], this.didLoadPinnedState = !1, this.canUseBackgroundAgents = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AKt, t, r);
      }
      static $() {
        return ["ListBackgroundComposersResponse|1 composers #0*|2 did_load_status 8|3 has_more 8|4 next_page_offset 1?|5 participants #1*|6 pinned_bc_ids 9*|7 did_load_pinned_state 8|8 next_page_token 9?|10 can_use_background_agents 8", aKt, uKt];
      }
    }
    class OKt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.scmRepoNodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OKt, t, r);
      }
      static $() {
        return ["EnvironmentRepoEntry|1 repo_url 9|2 scm_repo_node_id 9|3 git_enterprise_uuid 9?"];
      }
    }
    class NKt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NKt, t, r);
      }
      static $() {
        return ["EnvironmentJsonFileLocation|1 repo_url 9|2 path 9"];
      }
    }
    class MKt extends bDt {
      constructor(t) {
        super(), this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MKt, t, r);
      }
      static $() {
        return ["EnvironmentRepoConfig|1 repos #0*|2 environment_json_location #1?", OKt, NKt];
      }
    }
    class $Kt extends bDt {
      constructor(t) {
        super(), this.repoUrl = "", this.ref = "", this.baseRef = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Kt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Kt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Kt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Kt, t, r);
      }
      static $() {
        return ["RepoStartingRef|1 repo_url 9|2 ref 9|3 base_ref 9"];
      }
    }
    class DKt extends bDt {
      constructor(t) {
        super(), this.url = "", this.ref = "", this.userExtensions = [], this.cursorServerCommit = "", this.environmentJsonOverride = "", this.dontAllowReadingEnvironmentJsonFromDatabase = !1, this.skipBuildCaches = !1, this.startingRefs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DKt, t, r);
      }
      static $() {
        return ["DevcontainerStartingPoint|1 url 9|2 ref 9|4 user_extensions 9*|5 cursor_server_commit 9|6 environment_json_override 9|8 git_diff_to_apply #0|9 dont_allow_reading_environment_json_from_database 8|10 skip_build_caches 8|11 repo_config #1?|12 environment_name 9?|13 environment_id 3?|15 environment_public_id 9?|14 starting_refs #2*|17 target_selection #3?|18 use_hidden_no_repo_environment 8?", Oa, MKt, $Kt, KDt];
      }
    }
    class FKt extends bDt {
      constructor(t) {
        super(), this.timeBudgetMs = a.protoInt64.zero, this.phase = LKt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FKt, t, r);
      }
      static $() {
        return ["GrindModeConfig|1 time_budget_ms 3|2 start_time_unix_ms 3?|3 phase #0|4 auto_proceed_after_planning 8?|5 time_budget_seconds 3?|6 grind_prompt_calibrate_effort 8?", LKt];
      }
    }
    var LKt = (0, u.QT)(a.proto3, qDt, "GrindModeConfig.Phase", [[0, "UNSPECIFIED"], [1, "PLANNING"], [2, "EXECUTING"], [3, "CONTROLLER"]], 1);
    class GKt extends bDt {
      constructor(t) {
        super(), this.setupSessionId = "", this.resumedSession = !1, this.repoUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GKt, t, r);
      }
      static $() {
        return ["EnvironmentSetupRunStartedMetadata|1 setup_session_id 9|2 surface 9?|3 entrypoint 9?|4 resumed_session 8|5 repo_url 9?|6 repo_urls 9*"];
      }
    }
    class zKt extends bDt {
      constructor(t) {
        super(), this.rollout = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zKt, t, r);
      }
      static $() {
        return ["CloudAgentEvalOverrides|1 rollout 8|2 snapshot 9?"];
      }
    }
    class KKt extends bDt {
      constructor(t) {
        super(), this.snapshotNameOrId = "", this.prompt = "", this.richPrompt = "", this.files = [], this.additionalModelDetails = [], this.requestedModels = [], this.snapshotWorkspaceRootPath = "", this.startForAuthIdOnTeam = "", this.autoBranch = !1, this.returnImmediately = !1, this.images = [], this.conversationHistory = [], this.documentationIdentifiers = [], this.externalLinks = [], this.bcId = "", this.preFetchedBlobs = [], this.labels = [], this.skills = [], this.customSubagents = [], this.requestedAdditionalStoreIds = [], this.storeMounts = [], this.runEnvVars = {}, this.externalMetadata = {}, this.teamMcpServerNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KKt, t, r);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotRequest|1 snapshot_name_or_id 9|11 devcontainer_starting_point #0|2 prompt 9|17 rich_prompt 9|3 files #1*|4 model_details #2|16 additional_model_details #2*|58 requested_models #3*|5 repository_info #4|6 snapshot_workspace_root_path 9|8 start_for_auth_id_on_team 9|9 auto_branch 8|10 return_immediately 8|12 force_vm_backend 9?|15 force_cluster 9?|29 force_machine_template 9?|13 images #5*|14 repo_url 9?|18 conversation_history #6*|23 source #7?|19 documentation_identifiers 9*|20 use_web 8?|21 external_links #8*|22 bc_id 9|24 slack_channel_id 9?|25 slack_message_timestamp 9?|27 slack_team_id 9?|28 linear_issue_id 9?|40 github_issue_id 9?|26 add_initial_message_to_responses 8?|30 linear_org_id 9?|33 linear_issue_identifier 9?|94 external_source_metadata #9?|31 base_branch 9?|38 custom_branch_name 9?|32 client_ip 9?|34 prompt_group_id 9?|53 should_synthesize 8?|35 pod_id 9?|36 wait_on_branch_name 8?|37 auto_create_pr 8?|39 webhook_config #10?|41 starting_message_type #11?|42 open_as_cursor_github_app 8?|43 skip_reviewer_request 8?|44 conversation_action #12?|45 test_mode_enabled 8?|60 skip_user_install_commands_and_cloud_testing 8?|46 agent_session_id 9?|47 conversation_state #13?|48 pre_fetched_blobs #14*|49 kickoff_message_id 9?|50 name 9?|51 enable_setup_vm_environment_tool 8?|52 grind_mode_config #15?|73 automation_id 9?|55 use_private_worker 8?|59 labels #16*|97 private_worker_owner_filter #17?|100 private_workspace_identifier #18?|110 workspace_binding #19?|56 force_non_chargeable 8?|57 pr_url 9?|75 effort_mode #20?|76 auto_proceed_after_planning 8?|77 time_budget_seconds 3?|78 time_budget_ms 3?|79 init_empty_repo 8?|80 skills #21*|81 cloud_plugin_manifest_json 9?|82 cloud_plugin_snapshot_token 9?|95 mcp_config_json 9?|96 custom_subagents #22*|98 team_id 5?|99 cloud_subagent_parent #23?|101 requested_additional_store_ids 9*|108 store_mounts #24*|104 is_slack_v2 8?|113 is_slack_v1_5 8?|105 named_agent_id 9?|106 named_agent_session_key 9?|107 named_agent_session_kind 9?|109 named_agent_profile #25?|111 run_env_vars 9,9|112 selected_private_worker_id 9?|114 use_experimental_model_opt_out 8?|115 forked_from_bc_id 9?|116 requested_environment_build_id 9?|137 resolved_environment_build_id 9?|117 external_metadata 9,9|118 environment_setup_run_started_metadata #26?|119 project_details #27?|120 disable_pr_management_tool 8?|121 system_prompt_spec #28?|122 project_metadata #29?|123 new_project_seeded_empty_root 8?|124 manager_spawn_kind #30?|125 grok_bot_handoff_lineage #31?|126 same_vm_machine_owner_bc_id 9?|127 manager_bc_id 9?|128 manager_tool_call_id 9?|129 expected_scope #32|130 pr_agent_view #33|131 placement_grant_id 9?|132 agent_store_owner_bc_id 9?|133 staged_project_id 9?|135 eval_overrides #34?|136 slack_code_channels_admitted 8?|138 create_tracked_task_list 8?|139 team_mcp_server_names 9*", DKt, jKt, cu, NB, Gjt, Lu, iN, UDt, ju, SKt, VKt, SFt, qq, Hb, hjt, FKt, lZt, EZt, BKt, qKt, Ez, nS, kn, kKt, v0, cKt, GKt, Jb, iS, QFt, vDt, HKt, EG, _zt, zKt];
      }
    }
    class jKt extends bDt {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jKt, t, r);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotRequest.File|1 relative_workspace_path 9|2 contents 9"];
      }
    }
    class VKt extends bDt {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VKt, t, r);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotRequest.WebhookConfig|1 url 9|2 secret 9?"];
      }
    }
    class HKt extends bDt {
      constructor(t) {
        super(), this.grokBotAgentId = "", this.launchingRequestId = "", this.launchingRootRequestId = "", this.launchingToolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HKt, t, r);
      }
      static $() {
        return ["GrokBotHandoffLineage|1 grok_bot_agent_id 9|2 launching_request_id 9|3 launching_root_request_id 9|4 launching_tool_call_id 9"];
      }
    }
    class WKt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.repoUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WKt, t, r);
      }
      static $() {
        return ["CloudOnboardingAutoEnvSetupAcceptResult|1 bc_id 9|2 repo_url 9"];
      }
    }
    class QKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QKt, t, r);
      }
      static $() {
        return ["StartBackgroundComposerFromSnapshotResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?|4 auto_env_setup #1?|5 owner 9?", aKt, WKt];
      }
    }
    class YKt extends bDt {
      constructor(t) {
        super(), this.scmProvider = "", this.startFromScratch = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YKt, t, r);
      }
      static $() {
        return ["StartCloudOnboardingRequest|1 start_request #0|2 scm_provider 9|3 start_from_scratch 8", KKt];
      }
    }
    class XKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XKt, t, r);
      }
      static $() {
        return ["StartChangeMonitorOnboardingRequest|1 start_request #0", KKt];
      }
    }
    class ZKt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZKt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZKt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZKt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZKt, t, r);
      }
      static $() {
        return ["EnsureMainBotRequest"];
      }
    }
    class tjt extends bDt {
      constructor(t) {
        super(), this.implementation = jDt.UNSPECIFIED, this.created = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tjt, t, r);
      }
      static $() {
        return ["EnsureMainBotResponse|1 implementation #0|2 bc_id 9?|3 created 8", jDt];
      }
    }
    class rjt extends bDt {
      constructor(t) {
        super(), this.scmProvider = "", this.excludedRepositoryKeys = [], this.excludedRepositoryNodeIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rjt, t, r);
      }
      static $() {
        return ["StartCloudOnboardingHeuristicEnvSetupRequest|1 scm_provider 9|2 excluded_repository_keys 9*|3 excluded_repository_node_ids 9*|4 max_results 5?"];
      }
    }
    class ejt extends bDt {
      constructor(t) {
        super(), this.admitted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ejt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ejt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ejt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ejt, t, r);
      }
      static $() {
        return ["StartCloudOnboardingHeuristicEnvSetupResponse|1 admitted 8"];
      }
    }
    class njt extends bDt {
      constructor(t) {
        super(), this.sourceBcId = "", this.mode = VDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new njt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new njt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new njt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(njt, t, r);
      }
      static $() {
        return ["ForkBackgroundComposerRequest|1 source_bc_id 9|2 mode #0|3 name 9?|4 turn_count 13?", VDt];
      }
    }
    class sjt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.sourceBcId = "", this.mode = VDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sjt, t, r);
      }
      static $() {
        return ["ForkBackgroundComposerResponse|1 composer #0|2 bc_id 9|3 source_bc_id 9|4 mode #1|5 initial_run_id 9?", aKt, VDt];
      }
    }
    class ijt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ijt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ijt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ijt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ijt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerLogsRequest|1 bc_id 9|2 last_event_id 9?|3 worker_index 13?|4 last_docker_build_event_id 9?|5 last_setup_event_id 9?|6 associated_pod_key 9?|7 expected_scope #0", EG];
      }
    }
    class ojt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ojt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ojt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ojt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ojt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerLogsResponse|1 event #0|2 updated_status #1|3 start_error #2", ajt, Y1, Pu];
      }
    }
    class ajt extends bDt {
      constructor(t) {
        super(), this.eventId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ajt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ajt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ajt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ajt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerLogsResponse.Event|1 event_id 9|2 event #0|3 waterfall_update #1", y1, n2];
      }
    }
    class ujt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ujt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ujt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ujt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ujt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerRequest|1 bc_id 9|2 starting_index 5?"];
      }
    }
    class cjt extends bDt {
      constructor(t) {
        super(), this.startingCommit = "", this.baseBranch = "", this.statusUpdate = RDt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cjt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cjt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cjt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cjt, t, r);
      }
      static $() {
        return ["AttachBackgroundComposerResponse|1 headless_agentic_composer_response #0|2 prompt #1|4 starting_commit 9|5 base_branch 9|6 status_update #2|3 diff_since_start #3", Njt, zjt, RDt, Oa];
      }
    }