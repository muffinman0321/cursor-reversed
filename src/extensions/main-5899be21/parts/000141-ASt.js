class ASt extends $2 {
      constructor(t) {
        super(), this.manualTriggerOnly = !1, this.runOnlyOnce = !1, this.suppressNoBugsComments = !1, this.bugbotAutofixMode = L4.UNSPECIFIED, this.enableVmRun = !1, this.failGithubActionOnBugbotFindings = !1, this.bugbotAutofixSeverityFilter = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ASt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ASt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ASt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ASt, t, r);
      }
      static $() {
        return ["UpdateBugbotUserSettingsRequest|1 manual_trigger_only 8|2 run_only_once 8|3 suppress_no_bugs_comments 8|4 enable_draft 8?|5 is_pr_summary_enabled 8?|6 bugbot_autofix_mode #0|7 enable_vm_run 8|8 fail_github_action_on_bugbot_findings 8|9 bugbot_autofix_severity_filter 9*|10 is_incremental_review_enabled 8?|11 is_pr_risk_score_enabled 8?", L4];
      }
    }
    class OSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OSt, t, r);
      }
      static $() {
        return ["UpdateBugbotUserSettingsResponse"];
      }
    }
    class NSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NSt, t, r);
      }
      static $() {
        return ["GetFullSelfDrivingUserSettingsRequest"];
      }
    }
    class MSt extends $2 {
      constructor(t) {
        super(), this.defaultMode = O2.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, this.slackNotificationsEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MSt, t, r);
      }
      static $() {
        return ["GetFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", O2];
      }
    }
    class $St extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $St().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $St().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $St().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($St, t, r);
      }
      static $() {
        return ["UpdateFullSelfDrivingUserSettingsRequest|1 default_mode #0?|2 only_cloud_agent_prs 8?|3 globally_disabled 8?|4 auto_create_on_first_pr_push 8?|5 slack_notifications_enabled 8?|6 fsd_slack_channel_id 9?|7 default_model 9?", O2];
      }
    }
    class DSt extends $2 {
      constructor(t) {
        super(), this.defaultMode = O2.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, this.slackNotificationsEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DSt, t, r);
      }
      static $() {
        return ["UpdateFullSelfDrivingUserSettingsResponse|1 default_mode #0|2 only_cloud_agent_prs 8|3 globally_disabled 8|4 auto_create_on_first_pr_push 8|5 slack_notifications_enabled 8|6 fsd_slack_channel_id 9?|7 default_model 9?", O2];
      }
    }
    class FSt extends $2 {
      constructor(t) {
        super(), this.scmProvider = e4.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FSt, t, r);
      }
      static $() {
        return ["FullSelfDrivingRepoSetting|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", e4];
      }
    }
    class LSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LSt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingRepoSettingsRequest"];
      }
    }
    class GSt extends $2 {
      constructor(t) {
        super(), this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GSt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingRepoSettingsResponse|1 repos #0*", FSt];
      }
    }
    class zSt extends $2 {
      constructor(t) {
        super(), this.scmProvider = e4.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zSt, t, r);
      }
      static $() {
        return ["SetFullSelfDrivingRepoEnabledRequest|1 scm_provider #0|2 git_enterprise_uuid 9?|3 scm_repo_node_id 9|4 repo_url 9|5 enabled 8", e4];
      }
    }
    class KSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KSt, t, r);
      }
      static $() {
        return ["SetFullSelfDrivingRepoEnabledResponse|1 repo #0", FSt];
      }
    }
    class jSt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.defaultMode = O2.UNSPECIFIED, this.onlyCloudAgentPrs = !1, this.globallyDisabled = !1, this.autoCreateOnFirstPrPush = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jSt, t, r);
      }
      static $() {
        return ["FullSelfDrivingTeamSettings|1 team_id 5|2 default_mode #0|3 only_cloud_agent_prs 8|4 globally_disabled 8|5 auto_create_on_first_pr_push 8", O2];
      }
    }
    class VSt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VSt, t, r);
      }
      static $() {
        return ["GetFullSelfDrivingTeamSettingsRequest|1 team_id 5"];
      }
    }
    class HSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HSt, t, r);
      }
      static $() {
        return ["GetFullSelfDrivingTeamSettingsResponse|1 settings #0", jSt];
      }
    }
    class WSt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WSt, t, r);
      }
      static $() {
        return ["UpdateFullSelfDrivingTeamSettingsRequest|1 team_id 5|2 default_mode #0?|3 only_cloud_agent_prs 8?|4 globally_disabled 8?|5 auto_create_on_first_pr_push 8?", O2];
      }
    }
    class QSt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QSt, t, r);
      }
      static $() {
        return ["UpdateFullSelfDrivingTeamSettingsResponse|1 settings #0", jSt];
      }
    }
    class YSt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.scmProvider = e4.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YSt, t, r);
      }
      static $() {
        return ["FullSelfDrivingTeamRepoSetting|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", e4];
      }
    }
    class XSt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XSt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingTeamRepoSettingsRequest|1 team_id 5"];
      }
    }
    class ZSt extends $2 {
      constructor(t) {
        super(), this.repos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZSt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZSt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZSt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZSt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingTeamRepoSettingsResponse|1 repos #0*", YSt];
      }
    }
    class tBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.scmProvider = e4.UNSPECIFIED, this.scmRepoNodeId = "", this.repoUrl = "", this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tBt, t, r);
      }
      static $() {
        return ["SetFullSelfDrivingTeamRepoEnabledRequest|1 team_id 5|2 scm_provider #0|3 git_enterprise_uuid 9?|4 scm_repo_node_id 9|5 repo_url 9|6 enabled 8", e4];
      }
    }
    class rBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rBt, t, r);
      }
      static $() {
        return ["SetFullSelfDrivingTeamRepoEnabledResponse|1 repo #0", YSt];
      }
    }
    class eBt extends $2 {
      constructor(t) {
        super(), this.prUrl = "", this.repoUrl = "", this.pullNumber = 0, this.bcId = "", this.enabled = !1, this.mode = O2.UNSPECIFIED, this.ownerUserId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eBt, t, r);
      }
      static $() {
        return ["FullSelfDrivingActiveAgent|1 pr_url 9|2 repo_url 9|3 pull_number 5|4 bc_id 9|5 enabled 8|6 mode #0|7 owner_user_id 5|8 owner_display_name 9?|9 owner_email 9?|10 mergeable_state 9?|11 is_mergeable 8?|12 visible_findings_count 5?|13 latest_status_update #1?|14 pr_title 9?", O2, nBt];
      }
    }
    class nBt extends $2 {
      constructor(t) {
        super(), this.state = "", this.status = "", this.loadingMessages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nBt, t, r);
      }
      static $() {
        return ["FullSelfDrivingStatusUpdate|1 state 9|2 status 9|3 loading_messages 9*|4 updated_at #0", a.Timestamp];
      }
    }
    class sBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sBt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingActiveAgentsRequest|1 search_query 9?|2 page 5?|3 page_size 5?|4 archived 8?|5 status_visual 9?"];
      }
    }
    class iBt extends $2 {
      constructor(t) {
        super(), this.agents = [], this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iBt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingActiveAgentsResponse|1 agents #0*|2 total_count 5", eBt];
      }
    }
    class oBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oBt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingTeamActiveAgentsRequest|1 team_id 5|2 search_query 9?|3 page 5?|4 page_size 5?|5 archived 8?"];
      }
    }
    class aBt extends $2 {
      constructor(t) {
        super(), this.agents = [], this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aBt, t, r);
      }
      static $() {
        return ["ListFullSelfDrivingTeamActiveAgentsResponse|1 agents #0*|2 total_count 5", eBt];
      }
    }
    class uBt extends $2 {
      constructor(t) {
        super(), this.prUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uBt, t, r);
      }
      static $() {
        return ["UpdateFullSelfDrivingPrConfigRequest|1 pr_url 9|2 enabled 8?|3 mode #0?|4 team_id 5?", O2];
      }
    }
    class cBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cBt, t, r);
      }
      static $() {
        return ["UpdateFullSelfDrivingPrConfigResponse|1 agent #0", eBt];
      }
    }
    class lBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lBt, t, r);
      }
      static $() {
        return ["GetBugBotProUserSettingsRequest"];
      }
    }
    class mBt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, this.bugbotWasEnabledInThisBillingCycle = !1, this.bugbotUsageTier = z4.UNSPECIFIED, this.bugbotBillingMode = K4.UNSPECIFIED, this.canMigrateToUsageBased = !1, this.seatLicenseCount = 0, this.bugbotUsageBasedOnEnable = !1, this.bugbotMigrationCreditAlreadyGranted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mBt, t, r);
      }
      static $() {
        return ["GetBugBotProUserSettingsResponse|1 enabled 8|2 bugbot_was_enabled_in_this_billing_cycle 8|3 bugbot_usage_tier #0|4 bugbot_billing_mode #1|5 can_migrate_to_usage_based 8|6 seat_license_count 5|7 bugbot_usage_based_on_enable 8|8 bugbot_migration_credit_already_granted 8", z4, K4];
      }
    }
    class dBt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dBt, t, r);
      }
      static $() {
        return ["UpdateBugBotProUserSettingsRequest|1 enabled 8"];
      }
    }
    class fBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fBt, t, r);
      }
      static $() {
        return ["UpdateBugBotProUserSettingsResponse"];
      }
    }
    class pBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pBt, t, r);
      }
      static $() {
        return ["MigrateBugBotProUserToUsageBasedBillingRequest|1 keep_high_effort_default 8?"];
      }
    }
    class hBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hBt, t, r);
      }
      static $() {
        return ["MigrateBugBotProUserToUsageBasedBillingResponse"];
      }
    }
    class gBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gBt, t, r);
      }
      static $() {
        return ["GetGlassEarlyPreviewEnrollmentRequest"];
      }
    }
    class _Bt extends $2 {
      constructor(t) {
        super(), this.enabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Bt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Bt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Bt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Bt, t, r);
      }
      static $() {
        return ["GetGlassEarlyPreviewEnrollmentResponse|1 enabled 8|2 enterprise_glass_self_enroll_eligible 8?|3 glass_access_granted 8?"];
      }
    }
    class yBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yBt, t, r);
      }
      static $() {
        return ["EnrollInGlassEarlyPreviewRequest"];
      }
    }
    class wBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wBt, t, r);
      }
      static $() {
        return ["EnrollInGlassEarlyPreviewResponse"];
      }
    }
    class JBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JBt, t, r);
      }
      static $() {
        return ["UnenrollFromGlassEarlyPreviewRequest"];
      }
    }
    class SBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SBt, t, r);
      }
      static $() {
        return ["UnenrollFromGlassEarlyPreviewResponse"];
      }
    }
    class BBt extends $2 {
      constructor(t) {
        super(), this.bugId = "", this.event = qBt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BBt, t, r);
      }
      static $() {
        return ["RecordBugbotDeeplinkEventRequest|1 bug_id 9|2 event #0|3 comment_id 9?", qBt];
      }
    }
    var qBt = (0, u.QT)(a.proto3, M2, "RecordBugbotDeeplinkEventRequest.BugbotDeeplinkEvent", [[0, "UNSPECIFIED"], [1, "CLICKED"], [2, "HANDLED_DIALOG_SHOWN"], [3, "HANDLED_CHAT_CREATED"], [4, "ERROR"], [5, "HANDLED_FIX_IN_WEB"]], 1);
    class bBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bBt, t, r);
      }
      static $() {
        return ["RecordBugbotDeeplinkEventResponse"];
      }
    }
    class vBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vBt, t, r);
      }
      static $() {
        return ["GetFilteredUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?|5 model_id 9?|6 page 5?|7 page_size 5?|8 service_account_id 9?|9 cloud_agent_id 9?|10 automation_id 9?|11 automation_managed_type 9?|12 client_type 9?"];
      }
    }
    class kBt extends $2 {
      constructor(t) {
        super(), this.usageEvents = [], this.totalUsageEventsCount = 0, this.usageEventsDisplay = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kBt, t, r);
      }
      static $() {
        return ["GetFilteredUsageEventsResponse|1 usage_events #0*|2 total_usage_events_count 5|3 usage_events_display #1*", yz, wz];
      }
    }
    class PBt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PBt, t, r);
      }
      static $() {
        return ["GetAggregatedUsageEventsRequest|1 team_id 5|2 start_date 3?|3 end_date 3?|4 user_id 5?"];
      }
    }
    class IBt extends $2 {
      constructor(t) {
        super(), this.aggregations = [], this.totalInputTokens = a.protoInt64.zero, this.totalOutputTokens = a.protoInt64.zero, this.totalCacheWriteTokens = a.protoInt64.zero, this.totalCacheReadTokens = a.protoInt64.zero, this.totalCostCents = 0, this.percentOfBurstUsed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IBt, t, r);
      }
      static $() {
        return ["GetAggregatedUsageEventsResponse|1 aggregations #0*|2 total_input_tokens 3|3 total_output_tokens 3|4 total_cache_write_tokens 3|5 total_cache_read_tokens 3|6 total_cost_cents 1|7 percent_of_burst_used 1|8 total_request_cost 1?", TBt];
      }
    }
    class TBt extends $2 {
      constructor(t) {
        super(), this.modelIntent = "", this.inputTokens = a.protoInt64.zero, this.outputTokens = a.protoInt64.zero, this.cacheWriteTokens = a.protoInt64.zero, this.cacheReadTokens = a.protoInt64.zero, this.totalCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TBt, t, r);
      }
      static $() {
        return ["GetAggregatedUsageEventsResponse.ModelUsageAggregation|1 model_intent 9|2 input_tokens 3|3 output_tokens 3|4 cache_write_tokens 3|5 cache_read_tokens 3|6 total_cents 1|7 request_cost 1?|8 tier 5?"];
      }
    }
    class xBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xBt, t, r);
      }
      static $() {
        return ["GetAuditLogsRequest|1 team_id 5?|2 start_date 3?|3 end_date 3?|4 event_type 9?|5 search 9?|6 page 5?|7 page_size 5?|8 application_type 9?"];
      }
    }
    class EBt extends $2 {
      constructor(t) {
        super(), this.events = [], this.totalCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EBt, t, r);
      }
      static $() {
        return ["GetAuditLogsResponse|1 events #0*|2 total_count 5", $Bt];
      }
    }
    class RBt extends $2 {
      constructor(t) {
        super(), this.taskHandle = "", this.createdAtMs = a.protoInt64.zero, this.sizeBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RBt, t, r);
      }
      static $() {
        return ["TeamDataExportArchive|1 task_handle 9|2 created_at_ms 3|3 size_bytes 3"];
      }
    }
    class CBt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CBt, t, r);
      }
      static $() {
        return ["ListTeamDataExportsRequest|1 team_id 5?"];
      }
    }
    class UBt extends $2 {
      constructor(t) {
        super(), this.archives = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UBt, t, r);
      }
      static $() {
        return ["ListTeamDataExportsResponse|1 archives #0*", RBt];
      }
    }
    class ABt extends $2 {
      constructor(t) {
        super(), this.taskHandle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ABt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ABt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ABt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ABt, t, r);
      }
      static $() {
        return ["CreateTeamDataExportDownloadUrlRequest|1 team_id 5?|2 task_handle 9"];
      }
    }
    class OBt extends $2 {
      constructor(t) {
        super(), this.url = "", this.expiresAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OBt, t, r);
      }
      static $() {
        return ["CreateTeamDataExportDownloadUrlResponse|1 url 9|2 expires_at_ms 3"];
      }
    }
    class NBt extends $2 {
      constructor(t) {
        super(), this.organizationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NBt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NBt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NBt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NBt, t, r);
      }
      static $() {
        return ["GetOrganizationAuditLogsRequest|1 organization_id 9|2 team_id 5?|3 start_date 3?|4 end_date 3?|5 event_type 9?|6 search 9?|7 page 5?|8 page_size 5?|9 application_type 9?"];
      }
    }