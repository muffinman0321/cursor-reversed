class Xvt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xvt, t, r);
      }
      static $() {
        return ["LinearLabel|1 id 9|2 name 9|3 color 9?"];
      }
    }
    class Zvt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zvt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zvt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zvt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zvt, t, r);
      }
      static $() {
        return ["GetLinearLabelsRequest|1 team_id 5?"];
      }
    }
    class tkt extends $2 {
      constructor(t) {
        super(), this.labels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tkt, t, r);
      }
      static $() {
        return ["GetLinearLabelsResponse|1 labels #0*|2 error 9?", Xvt];
      }
    }
    class rkt extends $2 {
      constructor(t) {
        super(), this.orderBy = s8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rkt, t, r);
      }
      static $() {
        return ["GetLinearIssuesRequest|1 team_id 5?|2 linear_team_id 9?|3 search_query 9?|4 include_completed 8?|5 include_archived 8?|6 first 5?|7 after 9?|8 order_by #0|9 assigned_to_me_only 8?", s8];
      }
    }
    class ekt extends $2 {
      constructor(t) {
        super(), this.issues = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ekt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ekt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ekt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ekt, t, r);
      }
      static $() {
        return ["GetLinearIssuesResponse|1 issues #0*|2 next_cursor 9?|3 has_more 8|4 error 9?", nkt];
      }
    }
    class nkt extends $2 {
      constructor(t) {
        super(), this.id = "", this.identifier = "", this.title = "", this.labelIds = [], this.archived = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nkt, t, r);
      }
      static $() {
        return ["LinearIssue|1 id 9|2 identifier 9|3 title 9|4 description 9?|5 state_id 9?|6 state_name 9?|7 state_type 9?|8 team_id 9?|9 project_id 9?|10 project_name 9?|11 assignee_id 9?|12 assignee_name 9?|13 label_ids 9*|14 priority 5?|15 archived 8|16 created_at 3?|17 updated_at 3?|18 url 9?|19 due_date 9?"];
      }
    }
    class skt extends $2 {
      constructor(t) {
        super(), this.workspaceUrlKey = "", this.identifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new skt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new skt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new skt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(skt, t, r);
      }
      static $() {
        return ["BatchGetLinearIssueSummariesRequest|1 workspace_url_key 9|2 identifiers 9*|3 team_id 5?"];
      }
    }
    class ikt extends $2 {
      constructor(t) {
        super(), this.identifier = "", this.title = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ikt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ikt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ikt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ikt, t, r);
      }
      static $() {
        return ["LinearIssueSummary|1 identifier 9|2 title 9|3 url 9|4 state_name 9?|5 state_type 9?|6 state_color 9?|7 assignee_name 9?|8 assignee_avatar_url 9?|9 project_name 9?|10 team_name 9?|11 priority 5?|12 priority_label 9?|13 updated_at 3?"];
      }
    }
    class okt extends $2 {
      constructor(t) {
        super(), this.issues = [], this.missingIdentifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new okt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new okt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new okt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(okt, t, r);
      }
      static $() {
        return ["BatchGetLinearIssueSummariesResponse|1 issues #0*|2 missing_identifiers 9*|3 unavailable_reason #1?|4 retry_after_ms 3?", ikt, i8];
      }
    }
    class akt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new akt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new akt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new akt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(akt, t, r);
      }
      static $() {
        return ["GetPagerDutyAuthUrlRequest"];
      }
    }
    class ukt extends $2 {
      constructor(t) {
        super(), this.authUrl = "", this.csrfToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ukt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ukt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ukt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ukt, t, r);
      }
      static $() {
        return ["GetPagerDutyAuthUrlResponse|1 auth_url 9|2 csrf_token 9"];
      }
    }
    class ckt extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ckt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ckt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ckt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ckt, t, r);
      }
      static $() {
        return ["ConnectPagerDutyCallbackRequest|1 code 9|2 state 9"];
      }
    }
    class lkt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lkt, t, r);
      }
      static $() {
        return ["ConnectPagerDutyCallbackResponse|1 success 8"];
      }
    }
    class mkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mkt, t, r);
      }
      static $() {
        return ["GetPagerDutyStatusRequest"];
      }
    }
    class dkt extends $2 {
      constructor(t) {
        super(), this.isConnected = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dkt, t, r);
      }
      static $() {
        return ["GetPagerDutyStatusResponse|1 is_connected 8|2 account_name 9?|3 subdomain 9?"];
      }
    }
    class fkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fkt, t, r);
      }
      static $() {
        return ["GetPagerDutyServicesRequest"];
      }
    }
    class pkt extends $2 {
      constructor(t) {
        super(), this.services = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pkt, t, r);
      }
      static $() {
        return ["GetPagerDutyServicesResponse|1 services #0*", hkt];
      }
    }
    class hkt extends $2 {
      constructor(t) {
        super(), this.id = "", this.name = "", this.description = "", this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hkt, t, r);
      }
      static $() {
        return ["PagerDutyServiceInfo|1 id 9|2 name 9|3 description 9|4 status 9"];
      }
    }
    class gkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gkt, t, r);
      }
      static $() {
        return ["DisconnectPagerDutyRequest"];
      }
    }
    class _kt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _kt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _kt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _kt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_kt, t, r);
      }
      static $() {
        return ["DisconnectPagerDutyResponse|1 success 8"];
      }
    }
    class ykt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ykt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ykt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ykt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ykt, t, r);
      }
      static $() {
        return ["GetSlackUserSettingsRequest|1 team_id 5"];
      }
    }
    class wkt extends $2 {
      constructor(t) {
        super(), this.hasSlackAuth = !1, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.canShow = !1, this.openPrByDefault = !1, this.ciFailureFollowupEnabled = !1, this.branchPrefix = "", this.slackCursorTeamLocked = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wkt, t, r);
      }
      static $() {
        return ["GetSlackUserSettingsResponse|1 has_slack_auth 8|2 default_repo 9|3 default_branch 9|4 default_model 9|5 can_show 8|6 open_pr_by_default 8|7 use_github_app_for_auto_draft_prs 8?|8 ci_failure_followup_enabled 8|9 branch_prefix 9|10 default_model_selection #0?|11 slack_cursor_team_id 5?|12 slack_effective_cursor_team_id 5?|13 slack_cursor_team_locked 8|14 default_environment_public_id 9?", lu];
      }
    }
    class Jkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jkt, t, r);
      }
      static $() {
        return ["UnlinkSlackAccessRequest"];
      }
    }
    class Skt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Skt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Skt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Skt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Skt, t, r);
      }
      static $() {
        return ["UnlinkSlackAccessResponse|1 success 8"];
      }
    }
    class Bkt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.defaultRepo = "", this.defaultBranch = "", this.defaultModel = "", this.openPrByDefault = !1, this.ciFailureFollowupEnabled = !1, this.branchPrefix = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bkt, t, r);
      }
      static $() {
        return ["UpdateSlackUserSettingsRequest|1 team_id 5|2 default_repo 9|3 default_branch 9|4 default_model 9|5 open_pr_by_default 8|6 use_github_app_for_auto_draft_prs 8?|7 ci_failure_followup_enabled 8|8 branch_prefix 9|9 default_model_selection #0?|10 default_environment_public_id 9?", lu];
      }
    }
    class qkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qkt, t, r);
      }
      static $() {
        return ["UpdateSlackUserSettingsResponse"];
      }
    }
    class bkt extends $2 {
      constructor(t) {
        super(), this.id = 0, this.pattern = "", this.repo = "", this.isTeamRule = !1, this.targetType = o8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bkt, t, r);
      }
      static $() {
        return ["SlackRepoRoutingRule|1 id 5|2 pattern 9|3 repo 9|4 is_team_rule 8|5 target_type #0|6 environment_public_id 9?", o8];
      }
    }
    class vkt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vkt, t, r);
      }
      static $() {
        return ["GetSlackRepoRoutingRulesRequest|1 team_id 5"];
      }
    }
    class kkt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kkt, t, r);
      }
      static $() {
        return ["GetSlackRepoRoutingRulesResponse|1 rules #0*", bkt];
      }
    }
    class Pkt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.pattern = "", this.repo = "", this.targetType = o8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pkt, t, r);
      }
      static $() {
        return ["CreateSlackRepoRoutingRuleRequest|1 team_id 5|2 pattern 9|3 repo 9|4 target_type #0|5 environment_public_id 9?", o8];
      }
    }
    class Ikt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ikt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ikt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ikt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ikt, t, r);
      }
      static $() {
        return ["CreateSlackRepoRoutingRuleResponse|1 rule #0", bkt];
      }
    }
    class Tkt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.ruleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tkt, t, r);
      }
      static $() {
        return ["DeleteSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9"];
      }
    }
    class xkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xkt, t, r);
      }
      static $() {
        return ["DeleteSlackRepoRoutingRuleResponse"];
      }
    }
    class Ekt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.ruleId = "", this.pattern = "", this.repo = "", this.targetType = o8.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ekt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ekt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ekt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ekt, t, r);
      }
      static $() {
        return ["UpdateSlackRepoRoutingRuleRequest|1 team_id 5|2 rule_id 9|3 pattern 9|4 repo 9|5 target_type #0|6 environment_public_id 9?", o8];
      }
    }
    class Rkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rkt, t, r);
      }
      static $() {
        return ["UpdateSlackRepoRoutingRuleResponse|1 rule #0", bkt];
      }
    }
    class Ckt extends $2 {
      constructor(t) {
        super(), this.id = 0, this.repo = "", this.workerName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ckt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ckt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ckt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ckt, t, r);
      }
      static $() {
        return ["SlackDefaultWorkerRule|1 id 5|2 repo 9|3 worker_name 9"];
      }
    }
    class Ukt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ukt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ukt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ukt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ukt, t, r);
      }
      static $() {
        return ["GetSlackDefaultWorkerRulesRequest"];
      }
    }
    class Akt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Akt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Akt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Akt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Akt, t, r);
      }
      static $() {
        return ["GetSlackDefaultWorkerRulesResponse|1 rules #0*", Ckt];
      }
    }
    class Okt extends $2 {
      constructor(t) {
        super(), this.repo = "", this.workerName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Okt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Okt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Okt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Okt, t, r);
      }
      static $() {
        return ["SetSlackDefaultWorkerRuleRequest|1 repo 9|2 worker_name 9"];
      }
    }
    class Nkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nkt, t, r);
      }
      static $() {
        return ["SetSlackDefaultWorkerRuleResponse|1 rule #0", Ckt];
      }
    }
    class Mkt extends $2 {
      constructor(t) {
        super(), this.repo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mkt, t, r);
      }
      static $() {
        return ["DeleteSlackDefaultWorkerRuleRequest|1 repo 9"];
      }
    }
    class $kt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $kt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $kt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $kt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($kt, t, r);
      }
      static $() {
        return ["DeleteSlackDefaultWorkerRuleResponse"];
      }
    }
    class Dkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dkt, t, r);
      }
      static $() {
        return ["IsOnNewPricingRequest"];
      }
    }
    class Fkt extends $2 {
      constructor(t) {
        super(), this.isOnNewPricing = !1, this.isOptedOut = !1, this.hasAutoSpillover = !1, this.hasTieredSelfServeTeamSpillover = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fkt, t, r);
      }
      static $() {
        return ["IsOnNewPricingResponse|1 is_on_new_pricing 8|2 is_opted_out 8|3 has_auto_spillover 8|4 dashboard_user_id 5?|5 has_tiered_self_serve_team_spillover 8"];
      }
    }
    class Lkt extends $2 {
      constructor(t) {
        super(), this.checkpoints = {}, this.isTeamAdmin = !1, this.isLoading = !1, this.isPrivacyModeLoading = !1, this.isGithubLoading = !1, this.isUsagePricingLoading = !1, this.triggeredByGithubConnect = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lkt, t, r);
      }
      static $() {
        return ["LogSlackbotAuthConversionFunnelRequest|1 checkpoints 9,8|2 privacy_mode #0?|3 is_team_admin 8|4 is_loading 8|5 is_privacy_mode_loading 8|6 is_github_loading 8|7 is_usage_pricing_loading 8|8 triggered_by_github_connect 8|9 scm_provider 9?", Ye];
      }
    }
    class Gkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gkt, t, r);
      }
      static $() {
        return ["LogSlackbotAuthConversionFunnelResponse"];
      }
    }
    class zkt extends $2 {
      constructor(t) {
        super(), this.origin = Kkt.UNSPECIFIED, this.skipSetupFlow = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zkt, t, r);
      }
      static $() {
        return ["LogClickedConnectSlackRequest|1 origin #0|2 skip_setup_flow 8", Kkt];
      }
    }
    var Kkt = (0, u.QT)(a.proto3, M2, "LogClickedConnectSlackRequest.Origin", [[0, "UNSPECIFIED"], [1, "APP"], [2, "WEBSITE"], [3, "SLACK"], [4, "PUBLIC_URL"]], 1);
    class jkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jkt, t, r);
      }
      static $() {
        return ["LogClickedConnectSlackResponse"];
      }
    }
    class Vkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vkt, t, r);
      }
      static $() {
        return ["CheckUserApiKeyAccessRequest"];
      }
    }
    class Hkt extends $2 {
      constructor(t) {
        super(), this.hasAccess = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hkt, t, r);
      }
      static $() {
        return ["CheckUserApiKeyAccessResponse|1 has_access 8"];
      }
    }
    class Wkt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wkt, t, r);
      }
      static $() {
        return ["IsAllowedFreeTrialUsageRequest"];
      }
    }
    class Qkt extends $2 {
      constructor(t) {
        super(), this.isAllowed = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qkt, t, r);
      }
      static $() {
        return ["IsAllowedFreeTrialUsageResponse|1 is_allowed 8"];
      }
    }
    class Ykt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ykt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ykt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ykt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ykt, t, r);
      }
      static $() {
        return ["IsNextSetupRunFreeRequest|1 bc_id 9?"];
      }
    }
    class Xkt extends $2 {
      constructor(t) {
        super(), this.isFree = !1, this.remainingRuns = 0, this.isPromotionEnabled = !1, this.areFollowupsFree = !1, this.remainingFollowups = 0, this.isCurrentRunFree = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xkt, t, r);
      }
      static $() {
        return ["IsNextSetupRunFreeResponse|1 is_free 8|2 remaining_runs 13|3 is_promotion_enabled 8|4 are_followups_free 8|5 remaining_followups 13|6 is_current_run_free 8"];
      }
    }
    class Zkt extends $2 {
      constructor(t) {
        super(), this.name = "", this.id = 0, this.memberCount = 0, this.hardLimitPerUserDollars = 0, this.externalId = "", this.perUserMonthlyLimitDollars = 0, this.canonicalGroupPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zkt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zkt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zkt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zkt, t, r);
      }
      static $() {
        return ["DirectoryGroup|1 name 9|2 id 5|3 member_count 5|4 hard_limit_per_user_dollars 5|5 auto_run_controls #0|6 external_id 9|7 per_user_monthly_limit_dollars 5|8 allowed_mcp_configuration #1|9 canonical_group_public_id 9", Oft, Dft];
      }
    }
    class tPt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.unmigratedOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tPt, t, r);
      }
      static $() {
        return ["GetDirectoryGroupsRequest|1 team_id 5|2 unmigrated_only 8"];
      }
    }
    class rPt extends $2 {
      constructor(t) {
        super(), this.directoryGroups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rPt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rPt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rPt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rPt, t, r);
      }
      static $() {
        return ["GetDirectoryGroupsResponse|1 directory_groups #0*", Zkt];
      }
    }
    class ePt extends $2 {
      constructor(t) {
        super(), this.directoryGroupId = 0, this.perUserMonthlyLimitDollars = 0, this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ePt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ePt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ePt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ePt, t, r);
      }
      static $() {
        return ["UpdateDirectoryGroupSettingsRequest|1 directory_group_id 5|2 hard_limit_per_user_dollars 5?|4 per_user_monthly_limit_dollars 5|3 auto_run_controls #0|5 team_id 5|6 allowed_mcp_configuration #1?", Oft, Dft];
      }
    }