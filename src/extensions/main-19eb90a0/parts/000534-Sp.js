class Sp extends et {
        constructor(e) {
          super(), this.toolAllowlist = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sp, e, t);
        }
        static $() {
          return ["EnvironmentMcpServerAllowlist.Entry|1 server_url 9?|2 command 9?|3 tool_allowlist 9*"];
        }
      }
      class kp extends et {
        constructor(e) {
          super(), this.state = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kp, e, t);
        }
        static $() {
          return ["OptimizedDiffState|1 pending #0 state|2 diff_blob_id 12 state|3 branch_name 9?|4 base_branch 9?|5 repo_url 9?", n.Empty];
        }
      }
      class Ip extends et {
        constructor(e) {
          super(), this.workerIndex = 0, this.createdAtUnixMs = n.protoInt64.zero, this.numCompletedTurns = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ip().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ip().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ip().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ip, e, t);
        }
        static $() {
          return ["WorkerCreation|1 worker_index 13|2 created_at_unix_ms 3|3 num_completed_turns 13"];
        }
      }
      class xp extends et {
        constructor(e) {
          super(), this.additionalModelNames = [], this.originalUserPromptBlobId = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xp, e, t);
        }
        static $() {
          return ["SynthesisSubagentConfig|1 additional_model_names 9*|2 original_user_prompt_blob_id 12"];
        }
      }
      class Ep extends et {
        constructor(e) {
          super(), this.errorMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ep().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ep().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ep().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ep, e, t);
        }
        static $() {
          return ["TransientError|1 error_message 9"];
        }
      }
      class Cp extends et {
        constructor(e) {
          super(), this.interactionId = "", this.skippedQuestionIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cp, e, t);
        }
        static $() {
          return ["OpenInteractionSettlement|1 interaction_id 9|2 answered #0?|3 skipped_question_ids 9*", Me.tz];
        }
      }
      class Tp extends et {
        constructor(e) {
          super(), this.errorMessage = "", this.errorCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tp, e, t);
        }
        static $() {
          return ["CloudAgentErrorDetails|1 error_message 9|2 error_code 9|3 dev_only_message 9?|4 error_details #0?", s.vj];
        }
      }
      class Pp extends et {
        constructor(e) {
          super(), this.warningType = er.UNSPECIFIED, this.userFacingMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pp, e, t);
        }
        static $() {
          return ["CloudAgentStartupWarning|1 warning_type #0|2 user_facing_message 9", er];
        }
      }
      class Ap extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ap().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ap().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ap().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ap, e, t);
        }
        static $() {
          return ["GetBackgroundComposerVmUsageRequest|1 bc_id 9"];
        }
      }
      class Jp extends et {
        constructor(e) {
          super(), this.totalDurationMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jp, e, t);
        }
        static $() {
          return ["GetBackgroundComposerVmUsageResponse|1 total_duration_ms 3"];
        }
      }
      class Rp extends et {
        constructor(e) {
          super(), this.sha = "", this.message = "", this.authorName = "", this.authorEmail = "", this.timestamp = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rp, e, t);
        }
        static $() {
          return ["BackgroundComposerCommit|1 sha 9|2 message 9|3 author_name 9|4 author_email 9|5 timestamp 9"];
        }
      }
      class Bp extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bp, e, t);
        }
        static $() {
          return ["GetCloudAgentDebugDetailsRequest|1 bc_id 9|2 agent_blob_id 12?|3 blob_id 12?"];
        }
      }
      class Mp extends et {
        constructor(e) {
          super(), this.entries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mp, e, t);
        }
        static $() {
          return ["CloudAgentVmHistory|1 entries #0*", qp];
        }
      }
      class qp extends et {
        constructor(e) {
          super(), this.workerIndex = 0, this.isCurrentWorker = !1, this.info = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qp, e, t);
        }
        static $() {
          return ["CloudAgentVmHistoryEntry|1 worker_index 5|2 is_current_worker 8|3 environment_version_id 3?|4 replaced_at_unix_ms 3?|5 anyrun #0 info|6 anyrun_pending_docker_build #1 info", Op, Dp];
        }
      }
      class Op extends et {
        constructor(e) {
          super(), this.tenantId = "", this.podId = "", this.anyrunCluster = "", this.workspaceRootPath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Op().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Op().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Op().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Op, e, t);
        }
        static $() {
          return ["CloudAgentAnyrunVmInfo|1 tenant_id 9|2 pod_id 9|3 anyrun_cluster 9|4 workspace_root_path 9|5 docker_build_events_redis_stream_key 9?|6 setup_events_redis_stream_key 9?|7 prewarm_workflow_id 9?|8 environment_build_boot_info #0?", F];
        }
      }
      class Dp extends et {
        constructor(e) {
          super(), this.anyrunCluster = "", this.dockerBuildEventsRedisStreamKey = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dp, e, t);
        }
        static $() {
          return ["CloudAgentAnyrunPendingDockerBuildVmInfo|1 anyrun_cluster 9|2 docker_build_events_redis_stream_key 9"];
        }
      }
      class Np extends et {
        constructor(e) {
          super(), this.cloudAgentStateBlobId = new Uint8Array(0), this.streamMessages = [], this.preFetchedBlobs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Np().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Np().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Np().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Np, e, t);
        }
        static $() {
          return ["GetCloudAgentDebugDetailsResponse|1 cloud_agent_state_blob_id 12|2 cloud_agent_state #0|3 stream_messages #1*|4 pre_fetched_blobs #2*|5 vm_history #3", vp, Ki, Wi, Mp];
        }
      }
      class Up extends et {
        constructor(e) {
          super(), this.teamId = 0, this.count = 0, this.namePrefix = "", this.poolName = "", this.createdBy = "", this.provisionOriginRepos = !1, this.originNamespace = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Up().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Up().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Up().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Up, e, t);
        }
        static $() {
          return ["ProvisionSyntheticsServiceAccountsRequest|1 team_id 5|2 count 5|3 name_prefix 9|4 pool_name 9|5 created_by 9|6 provision_origin_repos 8|7 origin_namespace 9"];
        }
      }
      class Fp extends et {
        constructor(e) {
          super(), this.identityId = "", this.serviceAccountId = "", this.serviceAccountName = "", this.maskedApiKey = "", this.repoUrl = "", this.repoRef = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fp, e, t);
        }
        static $() {
          return ["ProvisionedSyntheticsIdentity|1 identity_id 9|2 service_account_id 9|3 service_account_name 9|4 masked_api_key 9|5 repo_url 9|6 repo_ref 9"];
        }
      }
      class $p extends et {
        constructor(e) {
          super(), this.identities = [], this.poolId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($p, e, t);
        }
        static $() {
          return ["ProvisionSyntheticsServiceAccountsResponse|1 identities #0*|2 pool_id 9", Fp];
        }
      }
      class Lp extends et {
        constructor(e) {
          super(), this.name = "", this.prompt = "", this.model = "", this.repoUrl = "", this.repoRef = "", this.canary = !1, this.maxDurationSec = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lp, e, t);
        }
        static $() {
          return ["CloudAgentSyntheticsScenarioInput|1 name 9|2 prompt 9|3 model 9|4 repo_url 9|5 repo_ref 9|6 canary 8|7 max_duration_sec 13"];
        }
      }
      class jp extends et {
        constructor(e) {
          super(), this.scenarioName = "", this.poolId = "", this.count = 0, this.perIdentityCreatePerMin = 0, this.rampUpSec = 0, this.createdBy = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jp, e, t);
        }
        static $() {
          return ["StartCloudAgentLoadTestRequest|1 scenario_name 9|2 custom_scenario #0|3 pool_id 9|4 count 13|5 per_identity_create_per_min 13|6 ramp_up_sec 13|7 created_by 9", Lp];
        }
      }
      class Gp extends et {
        constructor(e) {
          super(), this.temporalWorkflowId = "", this.temporalRunId = "", this.loadTestRunId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gp, e, t);
        }
        static $() {
          return ["StartCloudAgentLoadTestResponse|1 temporal_workflow_id 9|2 temporal_run_id 9|3 load_test_run_id 9"];
        }
      }
      class zp extends et {
        constructor(e) {
          super(), this.runId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zp, e, t);
        }
        static $() {
          return ["EnsureModelRoutingLoadTestStartedRequest|1 run_id 9"];
        }
      }
      class Hp extends et {
        constructor(e) {
          super(), this.temporalRunId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hp, e, t);
        }
        static $() {
          return ["EnsureModelRoutingLoadTestStartedResponse|1 temporal_run_id 9"];
        }
      }
      class Wp extends et {
        constructor(e) {
          super(), this.runId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wp, e, t);
        }
        static $() {
          return ["CancelModelRoutingLoadTestRequest|1 run_id 9"];
        }
      }
      class Kp extends et {
        constructor(e) {
          super(), this.outcome = tr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kp, e, t);
        }
        static $() {
          return ["CancelModelRoutingLoadTestResponse|1 outcome #0", tr];
        }
      }
      class Vp extends et {
        constructor(e) {
          super(), this.teamId = 0, this.allowedHosts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vp, e, t);
        }
        static $() {
          return ["MintCustomerPrivatelinkProxyTokenRequest|1 team_id 5|2 allowed_hosts 9*"];
        }
      }
      class Yp extends et {
        constructor(e) {
          super(), this.proxyUsername = "", this.token = "", this.allowedHosts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yp, e, t);
        }
        static $() {
          return ["MintCustomerPrivatelinkProxyTokenResponse|1 proxy_username 9|2 token 9|3 allowed_hosts 9*"];
        }
      }
      class Zp extends et {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zp, e, t);
        }
        static $() {
          return ["ListCustomerPrivatelinkAllowedHostsRequest|1 team_id 5"];
        }
      }
      class Qp extends et {
        constructor(e) {
          super(), this.destinations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qp, e, t);
        }
        static $() {
          return ["ListCustomerPrivatelinkAllowedHostsResponse|1 destinations 9*"];
        }
      }
      class Xp extends et {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xp().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xp().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xp().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xp, e, t);
        }
        static $() {
          return ["AdminListTeamNamedAgentsRequest|1 team_id 5"];
        }
      }
      class em extends et {
        constructor(e) {
          super(), this.bcId = "", this.sessionKey = "", this.sessionKind = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new em().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new em().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new em().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(em, e, t);
        }
        static $() {
          return ["AdminNamedAgentSession|1 bc_id 9|2 session_key 9|3 session_kind 9"];
        }
      }
      class tm extends et {
        constructor(e) {
          super(), this.namedAgentId = "", this.createdAt = "", this.updatedAt = "", this.sessions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tm, e, t);
        }
        static $() {
          return ["AdminNamedAgent|1 named_agent_id 9|2 name 9?|3 profile_picture_url 9?|4 owning_user 5?|5 owning_team 5?|6 created_at 9|7 updated_at 9|8 sessions #0*", em];
        }
      }
      class rm extends et {
        constructor(e) {
          super(), this.namedAgents = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rm, e, t);
        }
        static $() {
          return ["AdminListTeamNamedAgentsResponse|1 named_agents #0*", tm];
        }
      }
      class nm extends et {
        constructor(e) {
          super(), this.namedAgentId = "", this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nm, e, t);
        }
        static $() {
          return ["AdminDeleteNamedAgentRequest|1 named_agent_id 9|2 team_id 5"];
        }
      }
      class sm extends et {
        constructor(e) {
          super(), this.deletedBcIds = [], this.failedBcIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sm, e, t);
        }
        static $() {
          return ["AdminDeleteNamedAgentResponse|1 deleted_bc_ids 9*|2 failed_bc_ids 9*"];
        }
      }
      class om extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new om().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new om().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new om().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(om, e, t);
        }
        static $() {
          return ["GetCloudAgentMemoryDbLogsRequest|1 bc_id 9|2 worker_index 13?|3 limit 5?"];
        }
      }
      class im extends et {
        constructor(e) {
          super(), this.entries = [], this.truncated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new im().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new im().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new im().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(im, e, t);
        }
        static $() {
          return ["GetCloudAgentMemoryDbLogsResponse|1 entries #0*|2 truncated 8", am];
        }
      }
      class am extends et {
        constructor(e) {
          super(), this.source = rr.UNSPECIFIED, this.log = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new am().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new am().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new am().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(am, e, t);
        }
        static $() {
          return ["CloudAgentMemoryDbLogEntry|2 source #0|3 worker_index 13?|4 event #1 log|5 waterfall_update #2 log", rr, h, Se];
        }
      }
      class cm extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cm, e, t);
        }
        static $() {
          return ["CreateAgentShareRequest|1 bc_id 9"];
        }
      }
      class lm extends et {
        constructor(e) {
          super(), this.shareId = "", this.shareUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lm, e, t);
        }
        static $() {
          return ["CreateAgentShareResponse|1 share_id 9|2 share_url 9"];
        }
      }
      class um extends et {
        constructor(e) {
          super(), this.shareId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new um().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new um().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new um().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(um, e, t);
        }
        static $() {
          return ["GetAgentSharePreviewRequest|1 share_id 9|2 include_preview_image 8?"];
        }
      }
      class dm extends et {
        constructor(e) {
          super(), this.shareId = "", this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dm, e, t);
        }
        static $() {
          return ["GetAgentSharePreviewResponse|1 share_id 9|2 bc_id 9|3 name 9?|4 summary 9?|5 status 9?|6 error_message 9?|7 repo_url 9?|8 branch_name 9?|9 artifact_image_url 9?|10 preview_image_png 12?"];
        }
      }
      class pm extends et {
        constructor(e) {
          super(), this.statusFilter = cr.UNSPECIFIED, this.pageSize = 0, this.listScope = nr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pm, e, t);
        }
        static $() {
          return ["ListPrivateWorkersRequest|1 status_filter #0|2 page_size 5|3 page_token 9?|4 list_scope #1", cr, nr];
        }
      }
      class mm extends et {
        constructor(e) {
          super(), this.workers = [], this.nextPageToken = "", this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mm, e, t);
        }
        static $() {
          return ["ListPrivateWorkersResponse|1 workers #0*|2 next_page_token 9|3 total_count 5", $m];
        }
      }
      class hm extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hm, e, t);
        }
        static $() {
          return ["AdminListUserPrivateWorkersRequest|1 auth_id 9?|2 user_id 5?|3 email 9?"];
        }
      }
      class fm extends et {
        constructor(e) {
          super(), this.userId = 0, this.authId = "", this.email = "", this.teamIds = [], this.privateWorkers = [], this.remoteControlEnabled = !1, this.teamRemoteControlAllowed = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fm, e, t);
        }
        static $() {
          return ["AdminListUserPrivateWorkersResponse|1 user_id 5|2 auth_id 9|3 email 9|4 team_ids 5*|5 private_workers #0*|7 remote_control_enabled 8|8 team_remote_control_allowed 8", $m];
        }
      }
      class gm extends et {
        constructor(e) {
          super(), this.bcId = "", this.expectedOwningUserId = 0, this.operatorEmail = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gm, e, t);
        }
        static $() {
          return ["AdminKillBackgroundComposerRequest|1 bc_id 9|2 expected_owning_user_id 5|3 operator_email 9"];
        }
      }
      class ym extends et {
        constructor(e) {
          super(), this.signalOutcome = sr.UNSPECIFIED, this.workerReleaseSucceeded = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ym().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ym().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ym().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ym, e, t);
        }
        static $() {
          return ["AdminKillBackgroundComposerResponse|1 signal_outcome #0|2 worker_release_succeeded 8", sr];
        }
      }
      class wm extends et {
        constructor(e) {
          super(), this.bcId = "", this.interactionId = "", this.state = Xt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wm, e, t);
        }
        static $() {
          return ["AdminSettleInteractionRequest|1 bc_id 9|2 interaction_id 9|3 state #0", Xt];
        }
      }
      class vm extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vm, e, t);
        }
        static $() {
          return ["AdminSettleInteractionResponse"];
        }
      }
      class _m extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_m, e, t);
        }
        static $() {
          return ["AdminUnparkFollowupsRequest|1 bc_id 9"];
        }
      }
      class bm extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bm().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bm().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bm().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bm, e, t);
        }
        static $() {
          return ["AdminUnparkFollowupsResponse"];
        }
      }