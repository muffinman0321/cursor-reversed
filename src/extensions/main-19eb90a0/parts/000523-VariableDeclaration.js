var ae = (0, i.QT)(n.proto3, "aiserver.v1.", "CloudAgentSourceCategory", [[0, "UNSPECIFIED"], [1, "DESKTOP"], [2, "WEB"], [3, "MOBILE"], [4, "SLACK"], [5, "LINEAR"], [6, "SCM"], [7, "CLI"], [8, "SETUP"], [9, "SDK"], [10, "AUTOMATIONS"], [11, "API"], [12, "BUGBOT_AUTOFIX"], [13, "QABOT_FRONTEND"], [14, "LOCAL"], [15, "INTERNAL"], [16, "SAND"]], 1),
        ce = r(86209),
        le = r(69584),
        ue = r(50464),
        de = r(58072),
        pe = r(83133),
        me = r(11491),
        he = r(85932),
        fe = r(38427);
      const ge = "aiserver.v1.";
      class ye extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return ge;
        }
      }
      var we = (0, i.QT)(n.proto3, ge, "WaterfallLogLevel", [[0, "UNSPECIFIED"], [1, "DEBUG"], [2, "INFO"], [3, "WARN"], [4, "ERROR"]], 1),
        ve = (0, i.QT)(n.proto3, ge, "WaterfallSpanStatusType", [[0, "UNSPECIFIED"], [1, "MESSAGE"], [2, "WARN"], [3, "ERROR"]], 1),
        _e = (0, i.QT)(n.proto3, ge, "WaterfallSpanEndStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "SKIPPED"]], 1),
        be = (0, i.QT)(n.proto3, ge, "WaterfallPhaseType", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT"], [2, "CREATE_CLOUD_WORKSPACE"], [3, "PROVISION_SANDBOX"], [4, "RESTORE_WORKSPACE_FILES"], [5, "DOCKER_BUILD"], [6, "SETUP_REPOSITORY"], [7, "INSTALL_DEPENDENCIES"], [8, "RUN_WORKSPACE_SETUP"], [9, "START_AGENT_SERVICES"], [10, "INSTALL_EXTENSIONS"], [11, "COMPLETE"], [12, "ACQUIRE_POD"], [13, "HYDRATE"]], 1);
      class Se extends ye {
        constructor(e) {
          super(), this.update = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Se, e, t);
        }
        static $() {
          return ["WaterfallUpdate|1 timestamp #0|2 span_start #1 update|3 span_end #2 update|4 span_log #3 update|5 span_status_update #4 update|6 span_update #5 update|8 sentinel #6 update", n.Timestamp, Ie, Ee, Ce, Te, xe, ke];
        }
      }
      class ke extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ke, e, t);
        }
        static $() {
          return ["SetupWaterfallSentinel"];
        }
      }
      class Ie extends ye {
        constructor(e) {
          super(), this.spanId = "", this.phaseType = be.UNSPECIFIED, this.spanDetails = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ie, e, t);
        }
        static $() {
          return ["SpanStart|1 span_id 9|2 parent_span_id 9?|5 phase_type #0|6 fallback_phase_label 9?|3 git_repos_setup #1 span_details|4 git_repo_setup #2 span_details", be, Je, Re];
        }
      }
      class xe extends ye {
        constructor(e) {
          super(), this.spanId = "", this.spanUpdate = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xe, e, t);
        }
        static $() {
          return ["SpanUpdate|1 span_id 9|2 generic_log #0 span_update", Be];
        }
      }
      class Ee extends ye {
        constructor(e) {
          super(), this.spanId = "", this.endStatus = _e.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ee, e, t);
        }
        static $() {
          return ["SpanEnd|1 span_id 9|2 end_status #0", _e];
        }
      }
      class Ce extends ye {
        constructor(e) {
          super(), this.spanId = "", this.message = "", this.level = we.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ce, e, t);
        }
        static $() {
          return ["SpanLog|1 span_id 9|2 timestamp #0|3 message 9|4 level #1", n.Timestamp, we];
        }
      }
      class Te extends ye {
        constructor(e) {
          super(), this.spanId = "", this.statusType = ve.UNSPECIFIED, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Te, e, t);
        }
        static $() {
          return ["SpanStatusUpdate|1 span_id 9|2 timestamp #0|3 status_type #1|4 message 9|5 call_to_action #2?", n.Timestamp, ve, Pe];
        }
      }
      class Pe extends ye {
        constructor(e) {
          super(), this.callToAction = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pe, e, t);
        }
        static $() {
          return ["CallToAction|1 open_url #0 call_to_action", Ae];
        }
      }
      class Ae extends ye {
        constructor(e) {
          super(), this.url = "", this.buttonText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ae, e, t);
        }
        static $() {
          return ["OpenUrlCallToAction|1 url 9|2 button_text 9"];
        }
      }
      class Je extends ye {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Je().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Je().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Je().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Je, e, t);
        }
        static $() {
          return ["GitReposSetupSpanDetails"];
        }
      }
      class Re extends ye {
        constructor(e) {
          super(), this.repoDisplayName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Re, e, t);
        }
        static $() {
          return ["GitRepoSetupSpanDetails|1 repo_display_name 9"];
        }
      }
      class Be extends ye {
        constructor(e) {
          super(), this.message = "", this.level = we.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Be().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Be().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Be().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Be, e, t);
        }
        static $() {
          return ["GenericLogSpanUpdate|1 timestamp #0|2 message 9|3 level #1", n.Timestamp, we];
        }
      }
      var Me = r(68892),
        qe = r(77620),
        Oe = r(81563);
      const De = "internapi.v1.";
      class Ne extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return De;
        }
      }
      var Ue = (0, i.QT)(n.proto3, De, "BlobType", [[0, "UNSPECIFIED"], [1, "IMAGE"], [2, "INVOCATION_CONTEXT"], [3, "EXTRA_CONTEXT"], [4, "GIT_PR_DIFF_SELECTION"], [5, "SELECTED_PULL_REQUEST"], [6, "TEXT"], [7, "RICH_TEXT"], [8, "EXTERNAL_LINK_PDF"], [9, "DOCUMENT"], [10, "VIDEO"]], 1);
      class Fe extends Ne {
        constructor(e) {
          super(), this.mimeType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fe, e, t);
        }
        static $() {
          return ["ImageBlobData|1 mime_type 9"];
        }
      }
      class $e extends Ne {
        constructor(e) {
          super(), this.blobType = Ue.UNSPECIFIED, this.blobId = new Uint8Array(0), this.index = 0, this.typeSpecificData = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $e().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $e().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $e().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($e, e, t);
        }
        static $() {
          return ["BlobData|1 blob_type #0|2 blob_id 12|3 index 5|4 image_data #1 type_specific_data", Ue, Fe];
        }
      }
      class Le extends Ne {
        constructor(e) {
          super(), this.blobData = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Le, e, t);
        }
        static $() {
          return ["BlobDataPerMessage|1 blob_data #0*", $e];
        }
      }
      var je = r(89582),
        Ge = r(95961),
        ze = r(33122);
      class He extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class We extends He {
        constructor(e) {
          super(), this.creationTimestampMs = n.protoInt64.zero, this.payload = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new We().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new We().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new We().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(We, e, t);
        }
        static $() {
          return ["AgentStartupTraceEvent|1 creation_timestamp_ms 4|2 span_started #0 payload|3 span_ended #1 payload|4 user_action #2 payload|5 turn_close #3 payload|6 context_link #4 payload", Ve, Ye, Ze, Qe, Ke];
        }
      }
      class Ke extends He {
        constructor(e) {
          super(), this.name = "", this.href = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ke().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ke().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ke().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ke, e, t);
        }
        static $() {
          return ["AgentStartupTraceEvent.ContextLink|1 name 9|2 href 9"];
        }
      }
      class Ve extends He {
        constructor(e) {
          super(), this.spanId = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ve().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ve().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ve().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ve, e, t);
        }
        static $() {
          return ["AgentStartupTraceEvent.SpanStarted|1 span_id 9|2 name 9|3 parent_span_id 9?|4 href 9?|5 temporal_run_id 9?|6 temporal_activity_id 9?"];
        }
      }
      class Ye extends He {
        constructor(e) {
          super(), this.spanId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ye().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ye().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ye().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ye, e, t);
        }
        static $() {
          return ["AgentStartupTraceEvent.SpanEnded|1 span_id 9"];
        }
      }
      class Ze extends He {
        constructor(e) {
          super(), this.turnIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ze().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ze().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ze().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ze, e, t);
        }
        static $() {
          return ["AgentStartupTraceEvent.UserAction|1 turn_index 13"];
        }
      }
      class Qe extends He {
        constructor(e) {
          super(), this.turnIndex = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qe, e, t);
        }
        static $() {
          return ["AgentStartupTraceEvent.TurnClose|1 turn_index 13"];
        }
      }
      const Xe = "aiserver.v1.";
      class et extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return Xe;
        }
      }
      var tt = (0, i.QT)(n.proto3, Xe, "ManagerSpawnKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "ADOPTED"], [3, "CREATED_SAME_VM"]], 1),
        rt = (0, i.QT)(n.proto3, Xe, "ProjectNotJoinableReason", [[0, "UNSPECIFIED"], [1, "CALLER_IS_OWNER"], [2, "CALLER_NOT_A_PERSON"], [3, "NOT_PERSON_OWNED"], [4, "NO_FOLLOWUP_ACCESS"], [5, "OWNER_GATE_OFF"], [6, "ARCHIVED"], [7, "SELF_HOSTED"], [8, "PRIVACY_MODE"], [9, "UNSUPPORTED_REPOSITORY"], [10, "FULL"], [11, "CHECK_FAILED"]], 1),
        nt = (0, i.QT)(n.proto3, Xe, "BackgroundComposerUpdateKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "STATUS_CHANGED"], [3, "ARCHIVED"], [4, "UNARCHIVED"], [5, "METADATA_CHANGED"], [6, "MEMBERSHIP_CHANGED"], [7, "VISIBILITY_CHANGED"], [8, "DELETED"], [9, "SUBSCRIPTIONS_CHANGED"], [10, "APPROVAL_CHANGED"], [11, "MACHINE_PRESSURE_CHANGED"], [12, "READ_CURSOR_ADVANCED"], [13, "UNREAD_CHANGED"], [14, "TRACKED_TASKS_CHANGED"]], 1),
        st = (0, i.QT)(n.proto3, Xe, "BackgroundComposerMachinePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1),
        ot = (0, i.QT)(n.proto3, Xe, "BackgroundComposerApprovalState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "APPROVED"], [3, "DENIED"], [4, "EXPIRED"], [5, "CANCELLED"]], 1),
        it = (0, i.QT)(n.proto3, Xe, "BackgroundComposerApprovalKind", [[0, "UNSPECIFIED"], [1, "ORIGIN_CONTENTS_WRITE"], [2, "MCP_TOOL"]], 1),
        at = (0, i.QT)(n.proto3, Xe, "WakeBackgroundComposerReason", [[0, "UNSPECIFIED"], [1, "FOLLOWUP_COMPOSE"]], 1),
        ct = (0, i.QT)(n.proto3, Xe, "BackgroundComposerStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "FINISHED"], [3, "ERROR"], [4, "CREATING"], [5, "EXPIRED"]], 1),
        lt = (0, i.QT)(n.proto3, Xe, "CloudAgentWorkflowStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "IDLE"], [3, "ERROR"], [4, "ARCHIVED"], [5, "EXPIRED"], [6, "NOT_YET_STARTED"], [7, "WAITING_FOR_BACKGROUND_WORK"]], 1),
        ut = (0, i.QT)(n.proto3, Xe, "BackgroundComposerSource", [[0, "UNSPECIFIED"], [1, "EDITOR"], [2, "SLACK"], [3, "WEBSITE"], [4, "LINEAR"], [5, "IOS_APP"], [6, "API"], [7, "GITHUB"], [8, "CLI"], [9, "GITHUB_CI_AUTOFIX"], [10, "GITLAB"], [11, "ENVIRONMENT_SETUP_WEB"], [12, "GRIND_WEB"], [13, "BUGBOT_AUTOFIX"], [14, "AUTOMATIONS"], [15, "GRAPHITE_CHAT_WEB"], [16, "GLASS"], [17, "GRAPHITE_FULL_SELF_DRIVING"], [18, "TEAMS"], [19, "LOCAL"], [20, "JIRA"], [21, "SDK"], [22, "FULL_SELF_DRIVING"], [23, "QABOT_FRONTEND"], [24, "AS_SUBAGENT_FROM_LOCAL"], [25, "ENVIRONMENT_SETUP_GLASS"], [26, "SAND_CODING_SUBAGENT"], [27, "BITBUCKET"], [28, "CLOUD_META_AGENT"], [29, "AS_SUBAGENT_FROM_CLOUD"], [30, "ENVIRONMENT_SETUP_ONBOARDING_AUTO"], [31, "ORIGIN"], [32, "AS_SIDE_CHAT_FROM_CLOUD"], [33, "GROK_BOT"], [34, "CLOUD_ONBOARDING_WEB"], [35, "CHANGE_MONITOR_ONBOARDING_WEB"], [36, "MAIN_BOT"]], 1),
        dt = (0, i.QT)(n.proto3, Xe, "OwnerType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "SERVICE_ACCOUNT"]], 1),
        pt = (0, i.QT)(n.proto3, Xe, "CloudAgentDashboardRunStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "FINISHED"], [3, "ERROR"], [4, "INSTALL_FAILED"]], 1),
        mt = (0, i.QT)(n.proto3, Xe, "CloudAgentDashboardRunSortField", [[0, "UNSPECIFIED"], [1, "CREATED_AT"]], 1),
        ht = (0, i.QT)(n.proto3, Xe, "CloudAgentDashboardRunSortDirection", [[0, "UNSPECIFIED"], [1, "DESC"], [2, "ASC"]], 1),
        ft = (0, i.QT)(n.proto3, Xe, "CloudAgentRunEventCategory", [[0, "UNSPECIFIED"], [1, "BUILD"], [2, "AGENT_SETUP"], [3, "AGENT_RUN"]], 1),
        gt = (0, i.QT)(n.proto3, Xe, "CloudAgentRunEventLogLevel", [[0, "UNSPECIFIED"], [1, "INFO"], [2, "WARN"], [3, "ERROR"]], 1),
        yt = (0, i.QT)(n.proto3, Xe, "PRStatus", [[0, "PR_STATUS_UNSPECIFIED"], [1, "PR_STATUS_OPEN"], [2, "PR_STATUS_DRAFT"], [3, "PR_STATUS_MERGED"], [4, "PR_STATUS_CLOSED"]]),
        wt = (0, i.QT)(n.proto3, Xe, "CloudSubagentParentAgentType", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1),
        vt = (0, i.QT)(n.proto3, Xe, "CloudSubagentParentSpawnKind", [[0, "UNSPECIFIED"], [1, "TASK"], [2, "EVENT_SUBSCRIPTION"], [3, "ADOPTED"]], 1),
        _t = (0, i.QT)(n.proto3, Xe, "EnsembleStatus", [[0, "UNSPECIFIED"], [1, "PARENT"], [2, "CHILD"]], 1),
        bt = (0, i.QT)(n.proto3, Xe, "StartTargetSelection", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT"], [2, "REPOS"], [3, "EXISTING_AGENT"]], 1),
        St = (0, i.QT)(n.proto3, Xe, "MainBotImplementation", [[0, "UNSPECIFIED"], [1, "BOT_HARNESS"], [2, "PROJECT_HARNESS"]], 1),
        kt = (0, i.QT)(n.proto3, Xe, "ForkBackgroundComposerMode", [[0, "UNSPECIFIED"], [1, "CONVERSATION"], [2, "POD"]], 1),
        It = (0, i.QT)(n.proto3, Xe, "StreamConversationPurpose", [[0, "UNSPECIFIED"], [1, "LIVE"], [2, "PREWARM"]], 1),
        xt = (0, i.QT)(n.proto3, Xe, "StreamConversationView", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "HEADER_ONLY"]], 1),
        Et = (0, i.QT)(n.proto3, Xe, "PlanFollowupType", [[0, "UNSPECIFIED"], [1, "PLAN"], [2, "EXECUTE"]], 1),
        Ct = (0, i.QT)(n.proto3, Xe, "CloudAgentTimingEventType", [[0, "UNSPECIFIED"], [1, "REQUEST_RECEIVED"], [2, "PREWARMED_POD_RECEIVED"], [3, "POD_REQUESTED"], [4, "POD_READY"], [5, "FIRST_TOKEN"], [6, "STALE_SNAPSHOT_USED"]], 1),
        Tt = (0, i.QT)(n.proto3, Xe, "BackgroundComposerDesktopLeaseAction", [[0, "UNSPECIFIED"], [1, "ACQUIRE"], [2, "RELEASE"]], 1),
        Pt = (n.proto3, (0, i.QT)(n.proto3, Xe, "GithubAccessErrorType", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "NO_AUTH_TOKEN"], [3, "APP_NOT_INSTALLED"], [4, "USER_NO_ACCESS"], [5, "APP_INSUFFICIENT_PERMS"], [6, "PUBLIC_REPO"]], 1)),
        At = (0, i.QT)(n.proto3, Xe, "EnvironmentWriteSource", [[0, "UNSPECIFIED"], [1, "DASHBOARD"], [2, "SETUP_FLOW"], [3, "SDK_V1"], [4, "RESTORE"], [5, "PUBLIC_API"]], 1),
        Jt = (0, i.QT)(n.proto3, Xe, "EnvironmentType", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1),
        Rt = (0, i.QT)(n.proto3, Xe, "LogicalEnvironmentScope", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"], [3, "REPOSITORY"]], 1),
        Bt = (0, i.QT)(n.proto3, Xe, "EnvironmentIneligibilityReason", [[0, "UNSPECIFIED"], [1, "GITHUB_REPO_REVERSE_MIRRORED"]], 1),
        Mt = (0, i.QT)(n.proto3, Xe, "EnvironmentBuildRowStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "CANCELLED"], [5, "SKIPPED"]], 1),
        qt = (0, i.QT)(n.proto3, Xe, "EnvironmentBuildRowTriggerType", [[0, "UNSPECIFIED"], [1, "MANUAL"], [2, "RECURRING"], [3, "CONFIG_CHANGE"]], 1),
        Ot = (0, i.QT)(n.proto3, Xe, "EnvironmentBuildRowSource", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WEBSITE"], [3, "API"], [4, "AGENT"]], 1),
        Dt = (0, i.QT)(n.proto3, Xe, "EnvironmentBuildRowFailureType", [[0, "UNSPECIFIED"], [1, "INSTALL_FAILED"], [2, "TERMINAL_FAILURE"]], 1),
        Nt = (0, i.QT)(n.proto3, Xe, "EnvironmentBuildSnapshotReapState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "REAP_REQUESTED"], [3, "DELETED"]], 1),
        Ut = (0, i.QT)(n.proto3, Xe, "MultiRepoEnvironmentReusePolicy", [[0, "UNSPECIFIED"], [1, "SAME_SCOPE_ONLY"], [2, "ALLOW_TEAM_NAMED_FOR_PERSONAL"]], 1),
        Ft = (0, i.QT)(n.proto3, Xe, "EnvironmentVersionSourceKind", [[0, "UNSPECIFIED"], [1, "REPO_FILE"], [2, "DATABASE_USER"], [3, "DATABASE_TEAM"], [4, "REQUEST_OVERRIDE"]], 1),
        $t = (0, i.QT)(n.proto3, Xe, "EnvironmentUpdateEventKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "UPDATED"], [3, "DELETED"], [4, "FORWARD_FILLED"]], 1),
        Lt = (0, i.QT)(n.proto3, Xe, "AutoCreatePrSetting", [[0, "UNSPECIFIED"], [1, "ALWAYS"], [2, "SINGLE"], [3, "NEVER"]], 1),
        jt = (0, i.QT)(n.proto3, Xe, "BackgroundComposerQuickActionExecutionMode", [[0, "UNSPECIFIED"], [1, "SUBAGENT"], [2, "PARENT_AGENT"]], 1),
        Gt = (0, i.QT)(n.proto3, Xe, "BackgroundComposerQuickActionSubagentTemplateScope", [[0, "UNSPECIFIED"], [1, "BUILTIN"], [2, "USER"], [3, "TEAM"]], 1),
        zt = (0, i.QT)(n.proto3, Xe, "BackgroundComposerQuickActionSubagentTemplateOperation", [[0, "UNSPECIFIED"], [1, "CREATE"], [2, "UPDATE"], [3, "DELETE"]], 1),
        Ht = (0, i.QT)(n.proto3, Xe, "PRDeploymentState", [[0, "PR_DEPLOYMENT_STATE_UNSPECIFIED"], [1, "PR_DEPLOYMENT_STATE_UNKNOWN"], [2, "PR_DEPLOYMENT_STATE_PENDING"], [3, "PR_DEPLOYMENT_STATE_QUEUED"], [4, "PR_DEPLOYMENT_STATE_IN_PROGRESS"], [5, "PR_DEPLOYMENT_STATE_SUCCESS"], [6, "PR_DEPLOYMENT_STATE_FAILURE"], [7, "PR_DEPLOYMENT_STATE_ERROR"], [8, "PR_DEPLOYMENT_STATE_INACTIVE"], [9, "PR_DEPLOYMENT_STATE_WAITING"], [10, "PR_DEPLOYMENT_STATE_ACTIVE"], [11, "PR_DEPLOYMENT_STATE_ABANDONED"], [12, "PR_DEPLOYMENT_STATE_DESTROYED"], [13, "PR_DEPLOYMENT_STATE_BLOCKED"], [14, "PR_DEPLOYMENT_STATE_CANCELED"]]),
        Wt = (0, i.QT)(n.proto3, Xe, "PRDeploymentStatusState", [[0, "PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED"], [1, "PR_DEPLOYMENT_STATUS_STATE_UNKNOWN"], [2, "PR_DEPLOYMENT_STATUS_STATE_PENDING"], [3, "PR_DEPLOYMENT_STATUS_STATE_QUEUED"], [4, "PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS"], [5, "PR_DEPLOYMENT_STATUS_STATE_SUCCESS"], [6, "PR_DEPLOYMENT_STATUS_STATE_FAILURE"], [7, "PR_DEPLOYMENT_STATUS_STATE_ERROR"], [8, "PR_DEPLOYMENT_STATUS_STATE_INACTIVE"], [9, "PR_DEPLOYMENT_STATUS_STATE_WAITING"], [10, "PR_DEPLOYMENT_STATUS_STATE_BLOCKED"], [11, "PR_DEPLOYMENT_STATUS_STATE_CANCELED"]]),
        Kt = (0, i.QT)(n.proto3, Xe, "PushPlatform", [[0, "UNSPECIFIED"], [1, "IOS"], [2, "ANDROID"], [3, "WEB"]], 1),
        Vt = (0, i.QT)(n.proto3, Xe, "OriginAgentApprovalResolution", [[0, "UNSPECIFIED"], [1, "APPROVED"], [2, "DENIED"]], 1),
        Yt = (0, i.QT)(n.proto3, Xe, "BackgroundComposerAccessDenialReason", [[0, "UNSPECIFIED"], [1, "OTHER_OWNER"], [2, "TEAM_POLICY"]], 1),
        Zt = (0, i.QT)(n.proto3, Xe, "StartingMessageType", [[0, "UNSPECIFIED"], [1, "USER_MESSAGE"], [2, "PLAN_START"], [3, "PLAN_EXECUTE"]], 1),
        Qt = (0, i.QT)(n.proto3, Xe, "CarriedRequestContextSource", [[0, "UNSPECIFIED"], [1, "TURN_PERSIST"], [2, "POST_JOIN_RECOMPUTE"], [3, "POST_TURN_RECOMPUTE"], [4, "STEP0_LIVE"], [5, "STEP0_BAKE_OVERLAY"], [6, "TURN_DONE_RECOMPUTE"], [7, "STEP0_CARRIED_STALE_MCP"]], 1),
        Xt = (n.proto3, n.proto3, n.proto3, n.proto3, (0, i.QT)(n.proto3, Xe, "OpenInteractionState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "ANSWERED"], [3, "SKIPPED"], [4, "RETRACTED"], [5, "SUPERSEDED"], [6, "EXPIRED"]], 1)),
        er = (0, i.QT)(n.proto3, Xe, "CloudAgentStartupWarningType", [[0, "UNSPECIFIED"], [1, "SNAPSHOT_EXPIRED"], [2, "SNAPSHOT_INVALID"], [3, "SNAPSHOT_NOT_FOUND_OR_NO_ACCESS"], [4, "SNAPSHOT_COPY_FAILED"], [5, "POD_CREATE_FAILED_AFTER_TURN"]], 1),
        tr = (0, i.QT)(n.proto3, Xe, "ModelRoutingLoadTestCancelOutcome", [[0, "UNSPECIFIED"], [1, "CANCEL_REQUESTED"], [2, "NOT_FOUND"], [3, "ALREADY_CLOSED"]], 1),
        rr = (0, i.QT)(n.proto3, Xe, "CloudAgentMemoryDbLogSource", [[0, "UNSPECIFIED"], [1, "DOCKER_BUILD"], [2, "SETUP"]], 1),
        nr = (0, i.QT)(n.proto3, Xe, "PrivateWorkerListScope", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "TEAM_POOL"], [3, "PERSONAL"]], 1),
        sr = (0, i.QT)(n.proto3, Xe, "AdminKillBackgroundComposerSignalOutcome", [[0, "UNSPECIFIED"], [1, "DELIVERED"], [2, "NOT_RUNNING"], [3, "FAILED"]], 1),
        or = (0, i.QT)(n.proto3, Xe, "AdminActiveBackgroundComposerExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "CURSOR_CLOUD"], [2, "SELF_HOSTED_PRIVATE_WORKER"]], 1),
        ir = (0, i.QT)(n.proto3, Xe, "PendingPrivateWorkerRequestEventType", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "CLAIMED"], [3, "EXPIRED"], [4, "HEARTBEAT"], [5, "CLAIMED_OFFLINE"]], 1),
        ar = (0, i.QT)(n.proto3, Xe, "PrivateWorkerPoolScope", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"]], 1),
        cr = (0, i.QT)(n.proto3, Xe, "PrivateWorkerStatusFilter", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "IN_USE"], [3, "IDLE"]], 1),
        lr = (0, i.QT)(n.proto3, Xe, "WriteCanvasFailReason", [[0, "UNSPECIFIED"], [1, "TYPECHECK_FAILED"], [2, "COMPILE_FAILED"], [3, "TOO_LARGE"], [4, "UNAVAILABLE"], [5, "NOT_FOUND"], [6, "REFUSED"], [7, "CONFLICT"]], 1),
        ur = (0, i.QT)(n.proto3, Xe, "ReadCanvasFailReason", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "UNAVAILABLE"], [3, "REFUSED"]], 1),
        dr = (0, i.QT)(n.proto3, Xe, "PromptUploadCompletionStatus", [[0, "UNSPECIFIED"], [1, "COMPLETED"], [2, "NOT_FOUND"], [3, "NO_PARTS"], [5, "INVALID_PARTS"], [4, "SIZE_MISMATCH"]], 1),
        pr = (0, i.QT)(n.proto3, Xe, "KeyringScope", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1),
        mr = (0, i.QT)(n.proto3, Xe, "KeyringListMode", [[0, "UNSPECIFIED"], [1, "MANAGE"], [2, "ATTACH"], [3, "ANY_ACCESS"]], 1),
        hr = (0, i.QT)(n.proto3, Xe, "KeyringPrincipalType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"], [3, "GROUP"]], 1),
        fr = (0, i.QT)(n.proto3, Xe, "KeyringAccessLevel", [[0, "UNSPECIFIED"], [1, "ATTACH"], [2, "MANAGE"]], 1);
      class gr extends et {
        constructor(e) {
          super(), this.bcId = "", this.replace = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gr, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerEnvironmentRequest|1 bc_id 9|2 replace 8"];
        }
      }
      class yr extends et {
        constructor(e) {
          super(), this.applied = 0, this.removed = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yr, e, t);
        }
        static $() {
          return ["UpdateBackgroundComposerEnvironmentResponse|1 applied 13|2 removed 13"];
        }
      }
      class wr extends et {
        constructor(e) {
          super(), this.bcId = "", this.excludeBeforeAfterDiffs = !1, this.committedOnly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wr, e, t);
        }
        static $() {
          return ["GetOptimizedDiffDetailsRequest|1 bc_id 9|2 exclude_before_after_diffs 8|3 committed_only 8|4 branch_name 9?|5 repo_url 9?"];
        }
      }
      class vr extends et {
        constructor(e) {
          super(), this.submoduleDiffs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vr, e, t);
        }
        static $() {
          return ["GetOptimizedDiffDetailsResponse|1 diff #0|2 submodule_diffs #1*", s.o$, _r];
        }
      }
      class _r extends et {
        constructor(e) {
          super(), this.relativePath = "", this.errored = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_r, e, t);
        }
        static $() {
          return ["GetOptimizedDiffDetailsResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", s.o$];
        }
      }
      class br extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new br().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new br().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new br().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(br, e, t);
        }
        static $() {
          return ["NotifyBackgroundComposerShownRequest|1 bc_id 9"];
        }
      }
      class Sr extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sr, e, t);
        }
        static $() {
          return ["NotifyBackgroundComposerShownResponse"];
        }
      }
      class kr extends et {
        constructor(e) {
          super(), this.bcId = "", this.newName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kr, e, t);
        }
        static $() {
          return ["RenameBackgroundComposerRequest|1 bc_id 9|2 new_name 9"];
        }
      }
      class Ir extends et {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ir, e, t);
        }
        static $() {
          return ["RenameBackgroundComposerResponse|1 name 9"];
        }
      }
      class xr extends et {
        constructor(e) {
          super(), this.icon = "", this.colorId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xr, e, t);
        }
        static $() {
          return ["ProjectAppearance|1 icon 9|2 color_id 9"];
        }
      }
      class Er extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Er, e, t);
        }
        static $() {
          return ["ProjectMetadata|1 appearance #0?", xr];
        }
      }
      class Cr extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cr, e, t);
        }
        static $() {
          return ["UpdateProjectAppearanceRequest|1 bc_id 9|2 appearance #0", xr];
        }
      }