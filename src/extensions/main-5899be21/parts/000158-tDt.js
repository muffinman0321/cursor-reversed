class tDt extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tDt, t, r);
      }
      static $() {
        return ["SCMReopenPullRequestResponse|1 success 8|2 error 9"];
      }
    }
    class rDt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.mergeMethod = MMt.SCM_MERGE_METHOD_UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rDt, t, r);
      }
      static $() {
        return ["SCMEnablePullRequestAutoMergeRequest|1 pr_url 9|2 merge_method #0", MMt];
      }
    }
    class eDt extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eDt, t, r);
      }
      static $() {
        return ["SCMEnablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    }
    class nDt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nDt, t, r);
      }
      static $() {
        return ["SCMDisablePullRequestAutoMergeRequest|1 pr_url 9"];
      }
    }
    class sDt extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sDt, t, r);
      }
      static $() {
        return ["SCMDisablePullRequestAutoMergeResponse|1 success 8|2 error 9|3 pr_node_id 9?"];
      }
    }
    class iDt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iDt, t, r);
      }
      static $() {
        return ["SCMRemovePullRequestFromMergeQueueRequest|1 pr_url 9"];
      }
    }
    class oDt extends CMt {
      constructor(t) {
        super(), this.success = !1, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oDt, t, r);
      }
      static $() {
        return ["SCMRemovePullRequestFromMergeQueueResponse|1 success 8|2 error 9|3 merge_queue #0?", c$t];
      }
    }
    class aDt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.provider = "", this.providerCheckId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aDt, t, r);
      }
      static $() {
        return ["GetPullRequestCheckLogExcerptRequest|1 pr_url 9|2 provider 9|3 provider_check_id 9|4 max_bytes 13?"];
      }
    }
    class uDt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.paths = [], this.skipCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uDt, t, r);
      }
      static $() {
        return ["GetPullRequestCodeownersRequest|1 pr_url 9|2 paths 9*|3 skip_cache 8"];
      }
    }
    class cDt extends CMt {
      constructor(t) {
        super(), this.path = "", this.owners = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cDt, t, r);
      }
      static $() {
        return ["PullRequestPathCodeowners|1 path 9|2 owners 9*"];
      }
    }
    class lDt extends CMt {
      constructor(t) {
        super(), this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lDt, t, r);
      }
      static $() {
        return ["GetPullRequestCodeownersResponse|1 entries #0*", cDt];
      }
    }
    class mDt extends CMt {
      constructor(t) {
        super(), this.prUrls = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mDt, t, r);
      }
      static $() {
        return ["StreamPullRequestUpdatesRequest|1 pr_urls 9*"];
      }
    }
    class dDt extends CMt {
      constructor(t) {
        super(), this.prUrl = "", this.metadataChanged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dDt, t, r);
      }
      static $() {
        return ["PullRequestUpdatedNotification|1 pr_url 9|2 metadata_changed 8"];
      }
    }
    class fDt extends CMt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fDt, t, r);
      }
      static $() {
        return ["PullRequestUpdatesHeartbeat"];
      }
    }
    class pDt extends CMt {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pDt, t, r);
      }
      static $() {
        return ["PullRequestUpdatedEvent|1 updated #0 event|2 heartbeat #1 event", dDt, fDt];
      }
    }
    class hDt extends CMt {
      constructor(t) {
        super(), this.status = GMt.UNSPECIFIED, this.excerpt = "", this.totalBytes = a.protoInt64.zero, this.truncated = !1, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hDt, t, r);
      }
      static $() {
        return ["GetPullRequestCheckLogExcerptResponse|1 status #0|2 excerpt 9|3 total_bytes 4|4 truncated 8|5 message 9", GMt];
      }
    }
    class gDt extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class _Dt extends gDt {
      constructor(t) {
        super(), this.creationTimestampMs = a.protoInt64.zero, this.payload = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Dt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Dt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Dt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Dt, t, r);
      }
      static $() {
        return ["AgentStartupTraceEvent|1 creation_timestamp_ms 4|2 span_started #0 payload|3 span_ended #1 payload|4 user_action #2 payload|5 turn_close #3 payload|6 context_link #4 payload", wDt, JDt, SDt, BDt, yDt];
      }
    }
    class yDt extends gDt {
      constructor(t) {
        super(), this.name = "", this.href = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yDt, t, r);
      }
      static $() {
        return ["AgentStartupTraceEvent.ContextLink|1 name 9|2 href 9"];
      }
    }
    class wDt extends gDt {
      constructor(t) {
        super(), this.spanId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wDt, t, r);
      }
      static $() {
        return ["AgentStartupTraceEvent.SpanStarted|1 span_id 9|2 name 9|3 parent_span_id 9?|4 href 9?|5 temporal_run_id 9?|6 temporal_activity_id 9?"];
      }
    }
    class JDt extends gDt {
      constructor(t) {
        super(), this.spanId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JDt, t, r);
      }
      static $() {
        return ["AgentStartupTraceEvent.SpanEnded|1 span_id 9"];
      }
    }
    class SDt extends gDt {
      constructor(t) {
        super(), this.turnIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SDt, t, r);
      }
      static $() {
        return ["AgentStartupTraceEvent.UserAction|1 turn_index 13"];
      }
    }
    class BDt extends gDt {
      constructor(t) {
        super(), this.turnIndex = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BDt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BDt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BDt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BDt, t, r);
      }
      static $() {
        return ["AgentStartupTraceEvent.TurnClose|1 turn_index 13"];
      }
    }
    const qDt = "aiserver.v1.";
    class bDt extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return qDt;
      }
    }
    var vDt = (0, u.QT)(a.proto3, qDt, "ManagerSpawnKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "ADOPTED"], [3, "CREATED_SAME_VM"]], 1),
      kDt = (0, u.QT)(a.proto3, qDt, "ProjectNotJoinableReason", [[0, "UNSPECIFIED"], [1, "CALLER_IS_OWNER"], [2, "CALLER_NOT_A_PERSON"], [3, "NOT_PERSON_OWNED"], [4, "NO_FOLLOWUP_ACCESS"], [5, "OWNER_GATE_OFF"], [6, "ARCHIVED"], [7, "SELF_HOSTED"], [8, "PRIVACY_MODE"], [9, "UNSUPPORTED_REPOSITORY"], [10, "FULL"], [11, "CHECK_FAILED"]], 1),
      PDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerUpdateKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "STATUS_CHANGED"], [3, "ARCHIVED"], [4, "UNARCHIVED"], [5, "METADATA_CHANGED"], [6, "MEMBERSHIP_CHANGED"], [7, "VISIBILITY_CHANGED"], [8, "DELETED"], [9, "SUBSCRIPTIONS_CHANGED"], [10, "APPROVAL_CHANGED"], [11, "MACHINE_PRESSURE_CHANGED"], [12, "READ_CURSOR_ADVANCED"], [13, "UNREAD_CHANGED"], [14, "TRACKED_TASKS_CHANGED"]], 1),
      IDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerMachinePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1),
      TDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerApprovalState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "APPROVED"], [3, "DENIED"], [4, "EXPIRED"], [5, "CANCELLED"]], 1),
      xDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerApprovalKind", [[0, "UNSPECIFIED"], [1, "ORIGIN_CONTENTS_WRITE"], [2, "MCP_TOOL"]], 1),
      EDt = (0, u.QT)(a.proto3, qDt, "WakeBackgroundComposerReason", [[0, "UNSPECIFIED"], [1, "FOLLOWUP_COMPOSE"]], 1),
      RDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "FINISHED"], [3, "ERROR"], [4, "CREATING"], [5, "EXPIRED"]], 1),
      CDt = (0, u.QT)(a.proto3, qDt, "CloudAgentWorkflowStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "IDLE"], [3, "ERROR"], [4, "ARCHIVED"], [5, "EXPIRED"], [6, "NOT_YET_STARTED"], [7, "WAITING_FOR_BACKGROUND_WORK"]], 1),
      UDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerSource", [[0, "UNSPECIFIED"], [1, "EDITOR"], [2, "SLACK"], [3, "WEBSITE"], [4, "LINEAR"], [5, "IOS_APP"], [6, "API"], [7, "GITHUB"], [8, "CLI"], [9, "GITHUB_CI_AUTOFIX"], [10, "GITLAB"], [11, "ENVIRONMENT_SETUP_WEB"], [12, "GRIND_WEB"], [13, "BUGBOT_AUTOFIX"], [14, "AUTOMATIONS"], [15, "GRAPHITE_CHAT_WEB"], [16, "GLASS"], [17, "GRAPHITE_FULL_SELF_DRIVING"], [18, "TEAMS"], [19, "LOCAL"], [20, "JIRA"], [21, "SDK"], [22, "FULL_SELF_DRIVING"], [23, "QABOT_FRONTEND"], [24, "AS_SUBAGENT_FROM_LOCAL"], [25, "ENVIRONMENT_SETUP_GLASS"], [26, "SAND_CODING_SUBAGENT"], [27, "BITBUCKET"], [28, "CLOUD_META_AGENT"], [29, "AS_SUBAGENT_FROM_CLOUD"], [30, "ENVIRONMENT_SETUP_ONBOARDING_AUTO"], [31, "ORIGIN"], [32, "AS_SIDE_CHAT_FROM_CLOUD"], [33, "GROK_BOT"], [34, "CLOUD_ONBOARDING_WEB"], [35, "CHANGE_MONITOR_ONBOARDING_WEB"], [36, "MAIN_BOT"]], 1),
      ADt = (0, u.QT)(a.proto3, qDt, "OwnerType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "SERVICE_ACCOUNT"]], 1),
      ODt = (0, u.QT)(a.proto3, qDt, "CloudAgentDashboardRunStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "FINISHED"], [3, "ERROR"], [4, "INSTALL_FAILED"]], 1),
      NDt = (0, u.QT)(a.proto3, qDt, "CloudAgentDashboardRunSortField", [[0, "UNSPECIFIED"], [1, "CREATED_AT"]], 1),
      MDt = (0, u.QT)(a.proto3, qDt, "CloudAgentDashboardRunSortDirection", [[0, "UNSPECIFIED"], [1, "DESC"], [2, "ASC"]], 1),
      $Dt = (0, u.QT)(a.proto3, qDt, "CloudAgentRunEventCategory", [[0, "UNSPECIFIED"], [1, "BUILD"], [2, "AGENT_SETUP"], [3, "AGENT_RUN"]], 1),
      DDt = (0, u.QT)(a.proto3, qDt, "CloudAgentRunEventLogLevel", [[0, "UNSPECIFIED"], [1, "INFO"], [2, "WARN"], [3, "ERROR"]], 1),
      FDt = (0, u.QT)(a.proto3, qDt, "PRStatus", [[0, "PR_STATUS_UNSPECIFIED"], [1, "PR_STATUS_OPEN"], [2, "PR_STATUS_DRAFT"], [3, "PR_STATUS_MERGED"], [4, "PR_STATUS_CLOSED"]]),
      LDt = (0, u.QT)(a.proto3, qDt, "CloudSubagentParentAgentType", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1),
      GDt = (0, u.QT)(a.proto3, qDt, "CloudSubagentParentSpawnKind", [[0, "UNSPECIFIED"], [1, "TASK"], [2, "EVENT_SUBSCRIPTION"], [3, "ADOPTED"]], 1),
      zDt = (0, u.QT)(a.proto3, qDt, "EnsembleStatus", [[0, "UNSPECIFIED"], [1, "PARENT"], [2, "CHILD"]], 1),
      KDt = (0, u.QT)(a.proto3, qDt, "StartTargetSelection", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT"], [2, "REPOS"], [3, "EXISTING_AGENT"]], 1),
      jDt = (0, u.QT)(a.proto3, qDt, "MainBotImplementation", [[0, "UNSPECIFIED"], [1, "BOT_HARNESS"], [2, "PROJECT_HARNESS"]], 1),
      VDt = (0, u.QT)(a.proto3, qDt, "ForkBackgroundComposerMode", [[0, "UNSPECIFIED"], [1, "CONVERSATION"], [2, "POD"]], 1),
      HDt = (0, u.QT)(a.proto3, qDt, "StreamConversationPurpose", [[0, "UNSPECIFIED"], [1, "LIVE"], [2, "PREWARM"]], 1),
      WDt = (0, u.QT)(a.proto3, qDt, "StreamConversationView", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "HEADER_ONLY"]], 1),
      QDt = (0, u.QT)(a.proto3, qDt, "PlanFollowupType", [[0, "UNSPECIFIED"], [1, "PLAN"], [2, "EXECUTE"]], 1),
      YDt = (0, u.QT)(a.proto3, qDt, "CloudAgentTimingEventType", [[0, "UNSPECIFIED"], [1, "REQUEST_RECEIVED"], [2, "PREWARMED_POD_RECEIVED"], [3, "POD_REQUESTED"], [4, "POD_READY"], [5, "FIRST_TOKEN"], [6, "STALE_SNAPSHOT_USED"]], 1),
      XDt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerDesktopLeaseAction", [[0, "UNSPECIFIED"], [1, "ACQUIRE"], [2, "RELEASE"]], 1),
      ZDt = (a.proto3, (0, u.QT)(a.proto3, qDt, "GithubAccessErrorType", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "NO_AUTH_TOKEN"], [3, "APP_NOT_INSTALLED"], [4, "USER_NO_ACCESS"], [5, "APP_INSUFFICIENT_PERMS"], [6, "PUBLIC_REPO"]], 1)),
      tFt = (0, u.QT)(a.proto3, qDt, "EnvironmentWriteSource", [[0, "UNSPECIFIED"], [1, "DASHBOARD"], [2, "SETUP_FLOW"], [3, "SDK_V1"], [4, "RESTORE"], [5, "PUBLIC_API"]], 1),
      rFt = (0, u.QT)(a.proto3, qDt, "EnvironmentType", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1),
      eFt = (0, u.QT)(a.proto3, qDt, "LogicalEnvironmentScope", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"], [3, "REPOSITORY"]], 1),
      nFt = (0, u.QT)(a.proto3, qDt, "EnvironmentIneligibilityReason", [[0, "UNSPECIFIED"], [1, "GITHUB_REPO_REVERSE_MIRRORED"]], 1),
      sFt = (0, u.QT)(a.proto3, qDt, "EnvironmentBuildRowStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "CANCELLED"], [5, "SKIPPED"]], 1),
      iFt = (0, u.QT)(a.proto3, qDt, "EnvironmentBuildRowTriggerType", [[0, "UNSPECIFIED"], [1, "MANUAL"], [2, "RECURRING"], [3, "CONFIG_CHANGE"]], 1),
      oFt = (0, u.QT)(a.proto3, qDt, "EnvironmentBuildRowSource", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WEBSITE"], [3, "API"], [4, "AGENT"]], 1),
      aFt = (0, u.QT)(a.proto3, qDt, "EnvironmentBuildRowFailureType", [[0, "UNSPECIFIED"], [1, "INSTALL_FAILED"], [2, "TERMINAL_FAILURE"]], 1),
      uFt = (0, u.QT)(a.proto3, qDt, "EnvironmentBuildSnapshotReapState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "REAP_REQUESTED"], [3, "DELETED"]], 1),
      cFt = (0, u.QT)(a.proto3, qDt, "MultiRepoEnvironmentReusePolicy", [[0, "UNSPECIFIED"], [1, "SAME_SCOPE_ONLY"], [2, "ALLOW_TEAM_NAMED_FOR_PERSONAL"]], 1),
      lFt = (0, u.QT)(a.proto3, qDt, "EnvironmentVersionSourceKind", [[0, "UNSPECIFIED"], [1, "REPO_FILE"], [2, "DATABASE_USER"], [3, "DATABASE_TEAM"], [4, "REQUEST_OVERRIDE"]], 1),
      mFt = (0, u.QT)(a.proto3, qDt, "EnvironmentUpdateEventKind", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "UPDATED"], [3, "DELETED"], [4, "FORWARD_FILLED"]], 1),
      dFt = (0, u.QT)(a.proto3, qDt, "AutoCreatePrSetting", [[0, "UNSPECIFIED"], [1, "ALWAYS"], [2, "SINGLE"], [3, "NEVER"]], 1),
      fFt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerQuickActionExecutionMode", [[0, "UNSPECIFIED"], [1, "SUBAGENT"], [2, "PARENT_AGENT"]], 1),
      pFt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerQuickActionSubagentTemplateScope", [[0, "UNSPECIFIED"], [1, "BUILTIN"], [2, "USER"], [3, "TEAM"]], 1),
      hFt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerQuickActionSubagentTemplateOperation", [[0, "UNSPECIFIED"], [1, "CREATE"], [2, "UPDATE"], [3, "DELETE"]], 1),
      gFt = (0, u.QT)(a.proto3, qDt, "PRDeploymentState", [[0, "PR_DEPLOYMENT_STATE_UNSPECIFIED"], [1, "PR_DEPLOYMENT_STATE_UNKNOWN"], [2, "PR_DEPLOYMENT_STATE_PENDING"], [3, "PR_DEPLOYMENT_STATE_QUEUED"], [4, "PR_DEPLOYMENT_STATE_IN_PROGRESS"], [5, "PR_DEPLOYMENT_STATE_SUCCESS"], [6, "PR_DEPLOYMENT_STATE_FAILURE"], [7, "PR_DEPLOYMENT_STATE_ERROR"], [8, "PR_DEPLOYMENT_STATE_INACTIVE"], [9, "PR_DEPLOYMENT_STATE_WAITING"], [10, "PR_DEPLOYMENT_STATE_ACTIVE"], [11, "PR_DEPLOYMENT_STATE_ABANDONED"], [12, "PR_DEPLOYMENT_STATE_DESTROYED"], [13, "PR_DEPLOYMENT_STATE_BLOCKED"], [14, "PR_DEPLOYMENT_STATE_CANCELED"]]),
      _Ft = (0, u.QT)(a.proto3, qDt, "PRDeploymentStatusState", [[0, "PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED"], [1, "PR_DEPLOYMENT_STATUS_STATE_UNKNOWN"], [2, "PR_DEPLOYMENT_STATUS_STATE_PENDING"], [3, "PR_DEPLOYMENT_STATUS_STATE_QUEUED"], [4, "PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS"], [5, "PR_DEPLOYMENT_STATUS_STATE_SUCCESS"], [6, "PR_DEPLOYMENT_STATUS_STATE_FAILURE"], [7, "PR_DEPLOYMENT_STATUS_STATE_ERROR"], [8, "PR_DEPLOYMENT_STATUS_STATE_INACTIVE"], [9, "PR_DEPLOYMENT_STATUS_STATE_WAITING"], [10, "PR_DEPLOYMENT_STATUS_STATE_BLOCKED"], [11, "PR_DEPLOYMENT_STATUS_STATE_CANCELED"]]),
      yFt = (0, u.QT)(a.proto3, qDt, "PushPlatform", [[0, "UNSPECIFIED"], [1, "IOS"], [2, "ANDROID"], [3, "WEB"]], 1),
      wFt = (0, u.QT)(a.proto3, qDt, "OriginAgentApprovalResolution", [[0, "UNSPECIFIED"], [1, "APPROVED"], [2, "DENIED"]], 1),
      JFt = (0, u.QT)(a.proto3, qDt, "BackgroundComposerAccessDenialReason", [[0, "UNSPECIFIED"], [1, "OTHER_OWNER"], [2, "TEAM_POLICY"]], 1),
      SFt = (0, u.QT)(a.proto3, qDt, "StartingMessageType", [[0, "UNSPECIFIED"], [1, "USER_MESSAGE"], [2, "PLAN_START"], [3, "PLAN_EXECUTE"]], 1),
      BFt = (0, u.QT)(a.proto3, qDt, "CarriedRequestContextSource", [[0, "UNSPECIFIED"], [1, "TURN_PERSIST"], [2, "POST_JOIN_RECOMPUTE"], [3, "POST_TURN_RECOMPUTE"], [4, "STEP0_LIVE"], [5, "STEP0_BAKE_OVERLAY"], [6, "TURN_DONE_RECOMPUTE"], [7, "STEP0_CARRIED_STALE_MCP"]], 1),
      qFt = (a.proto3, a.proto3, a.proto3, a.proto3, (0, u.QT)(a.proto3, qDt, "OpenInteractionState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "ANSWERED"], [3, "SKIPPED"], [4, "RETRACTED"], [5, "SUPERSEDED"], [6, "EXPIRED"]], 1)),
      bFt = (0, u.QT)(a.proto3, qDt, "CloudAgentStartupWarningType", [[0, "UNSPECIFIED"], [1, "SNAPSHOT_EXPIRED"], [2, "SNAPSHOT_INVALID"], [3, "SNAPSHOT_NOT_FOUND_OR_NO_ACCESS"], [4, "SNAPSHOT_COPY_FAILED"], [5, "POD_CREATE_FAILED_AFTER_TURN"]], 1),
      vFt = (0, u.QT)(a.proto3, qDt, "ModelRoutingLoadTestCancelOutcome", [[0, "UNSPECIFIED"], [1, "CANCEL_REQUESTED"], [2, "NOT_FOUND"], [3, "ALREADY_CLOSED"]], 1),
      kFt = (0, u.QT)(a.proto3, qDt, "CloudAgentMemoryDbLogSource", [[0, "UNSPECIFIED"], [1, "DOCKER_BUILD"], [2, "SETUP"]], 1),
      PFt = (0, u.QT)(a.proto3, qDt, "PrivateWorkerListScope", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "TEAM_POOL"], [3, "PERSONAL"]], 1),
      IFt = (0, u.QT)(a.proto3, qDt, "AdminKillBackgroundComposerSignalOutcome", [[0, "UNSPECIFIED"], [1, "DELIVERED"], [2, "NOT_RUNNING"], [3, "FAILED"]], 1),
      TFt = (0, u.QT)(a.proto3, qDt, "AdminActiveBackgroundComposerExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "CURSOR_CLOUD"], [2, "SELF_HOSTED_PRIVATE_WORKER"]], 1),
      xFt = (0, u.QT)(a.proto3, qDt, "PendingPrivateWorkerRequestEventType", [[0, "UNSPECIFIED"], [1, "CREATED"], [2, "CLAIMED"], [3, "EXPIRED"], [4, "HEARTBEAT"], [5, "CLAIMED_OFFLINE"]], 1),
      EFt = (0, u.QT)(a.proto3, qDt, "PrivateWorkerPoolScope", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"]], 1),
      RFt = (0, u.QT)(a.proto3, qDt, "PrivateWorkerStatusFilter", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "IN_USE"], [3, "IDLE"]], 1),
      CFt = (0, u.QT)(a.proto3, qDt, "WriteCanvasFailReason", [[0, "UNSPECIFIED"], [1, "TYPECHECK_FAILED"], [2, "COMPILE_FAILED"], [3, "TOO_LARGE"], [4, "UNAVAILABLE"], [5, "NOT_FOUND"], [6, "REFUSED"], [7, "CONFLICT"]], 1),
      UFt = (0, u.QT)(a.proto3, qDt, "ReadCanvasFailReason", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "UNAVAILABLE"], [3, "REFUSED"]], 1),
      AFt = (0, u.QT)(a.proto3, qDt, "PromptUploadCompletionStatus", [[0, "UNSPECIFIED"], [1, "COMPLETED"], [2, "NOT_FOUND"], [3, "NO_PARTS"], [5, "INVALID_PARTS"], [4, "SIZE_MISMATCH"]], 1),
      OFt = (0, u.QT)(a.proto3, qDt, "KeyringScope", [[0, "UNSPECIFIED"], [1, "PERSONAL"], [2, "TEAM"]], 1),
      NFt = (0, u.QT)(a.proto3, qDt, "KeyringListMode", [[0, "UNSPECIFIED"], [1, "MANAGE"], [2, "ATTACH"], [3, "ANY_ACCESS"]], 1),
      MFt = (0, u.QT)(a.proto3, qDt, "KeyringPrincipalType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"], [3, "GROUP"]], 1),
      $Ft = (0, u.QT)(a.proto3, qDt, "KeyringAccessLevel", [[0, "UNSPECIFIED"], [1, "ATTACH"], [2, "MANAGE"]], 1);
    class DFt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.replace = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DFt, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerEnvironmentRequest|1 bc_id 9|2 replace 8"];
      }
    }
    class FFt extends bDt {
      constructor(t) {
        super(), this.applied = 0, this.removed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FFt, t, r);
      }
      static $() {
        return ["UpdateBackgroundComposerEnvironmentResponse|1 applied 13|2 removed 13"];
      }
    }
    class LFt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.excludeBeforeAfterDiffs = !1, this.committedOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LFt, t, r);
      }
      static $() {
        return ["GetOptimizedDiffDetailsRequest|1 bc_id 9|2 exclude_before_after_diffs 8|3 committed_only 8|4 branch_name 9?|5 repo_url 9?"];
      }
    }
    class GFt extends bDt {
      constructor(t) {
        super(), this.submoduleDiffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GFt, t, r);
      }
      static $() {
        return ["GetOptimizedDiffDetailsResponse|1 diff #0|2 submodule_diffs #1*", Oa, zFt];
      }
    }
    class zFt extends bDt {
      constructor(t) {
        super(), this.relativePath = "", this.errored = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zFt, t, r);
      }
      static $() {
        return ["GetOptimizedDiffDetailsResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", Oa];
      }
    }
    class KFt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KFt, t, r);
      }
      static $() {
        return ["NotifyBackgroundComposerShownRequest|1 bc_id 9"];
      }
    }
    class jFt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jFt, t, r);
      }
      static $() {
        return ["NotifyBackgroundComposerShownResponse"];
      }
    }
    class VFt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.newName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VFt, t, r);
      }
      static $() {
        return ["RenameBackgroundComposerRequest|1 bc_id 9|2 new_name 9"];
      }
    }
    class HFt extends bDt {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HFt, t, r);
      }
      static $() {
        return ["RenameBackgroundComposerResponse|1 name 9"];
      }
    }
    class WFt extends bDt {
      constructor(t) {
        super(), this.icon = "", this.colorId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WFt, t, r);
      }
      static $() {
        return ["ProjectAppearance|1 icon 9|2 color_id 9"];
      }
    }
    class QFt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QFt, t, r);
      }
      static $() {
        return ["ProjectMetadata|1 appearance #0?", WFt];
      }
    }
    class YFt extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YFt, t, r);
      }
      static $() {
        return ["UpdateProjectAppearanceRequest|1 bc_id 9|2 appearance #0", WFt];
      }
    }
    class XFt extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XFt, t, r);
      }
      static $() {
        return ["UpdateProjectAppearanceResponse|1 project_metadata #0", QFt];
      }
    }
    class ZFt extends bDt {
      constructor(t) {
        super(), this.bcId = "", this.name = "", this.description = "", this.repoUrl = "", this.createdAtMs = a.protoInt64.zero, this.instantCreateEligible = !1, this.instantCreateIneligibleReason = tLt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZFt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZFt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZFt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZFt, t, r);
      }
      static $() {
        return ["StagedProject|1 bc_id 9|2 name 9|3 description 9|4 appearance #0|5 repo_url 9|6 environment_public_id 9?|7 environment_name 9?|8 created_at_ms 3|9 instant_create_eligible 8|10 instant_create_ineligible_reason #1", WFt, tLt];
      }
    }
    var tLt = (0, u.QT)(a.proto3, qDt, "StagedProject.InstantCreateIneligibleReason", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT_NOT_USABLE"], [2, "REPO_NOT_IN_ENVIRONMENT"], [3, "ACCOUNT_CANNOT_START"], [4, "REPO_ACCESS_UNVERIFIED"], [5, "REPO_PROTECTED_SCOPE"]], 1);
    class rLt extends bDt {
      constructor(t) {
        super(), this.alias = "", this.title = "", this.branch = "", this.repoUrl = "", this.createdAtMs = a.protoInt64.zero, this.lastActiveAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rLt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rLt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rLt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rLt, t, r);
      }
      static $() {
        return ["LocalChatEvidence|1 alias 9|2 title 9|3 branch 9|4 repo_url 9|5 created_at_ms 3|6 last_active_at_ms 3|7 pr_url 9?|8 local_conversation_id 9?|9 cloud_lineage_bc_id 9?"];
      }
    }