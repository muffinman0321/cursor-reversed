class POt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new POt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new POt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new POt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(POt, t, r);
      }
      static $() {
        return ["SetJobDataResponse"];
      }
    }
    class IOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IOt, t, r);
      }
      static $() {
        return ["GetJiraInstallUrlRequest"];
      }
    }
    class TOt extends $2 {
      constructor(t) {
        super(), this.installUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TOt, t, r);
      }
      static $() {
        return ["GetJiraInstallUrlResponse|1 install_url 9"];
      }
    }
    class xOt extends $2 {
      constructor(t) {
        super(), this.installationId = "", this.teamId = 0, this.installToken = "", this.setupCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xOt, t, r);
      }
      static $() {
        return ["LinkJiraInstallationRequest|1 installation_id 9|2 team_id 5|3 install_token 9|4 setup_code 9"];
      }
    }
    class EOt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EOt, t, r);
      }
      static $() {
        return ["LinkJiraInstallationResponse|1 success 8"];
      }
    }
    class ROt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ROt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ROt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ROt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ROt, t, r);
      }
      static $() {
        return ["GetJiraStatusRequest|1 team_id 5"];
      }
    }
    class COt extends $2 {
      constructor(t) {
        super(), this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new COt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new COt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new COt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(COt, t, r);
      }
      static $() {
        return ["GetJiraStatusResponse|1 status 9|2 site_name 9?|3 base_url 9?"];
      }
    }
    class UOt extends $2 {
      constructor(t) {
        super(), this.installationId = "", this.cloudId = "", this.siteName = "", this.baseUrl = "", this.linkedUserCount = 0, this.activeTaskCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UOt, t, r);
      }
      static $() {
        return ["JiraInstallation|1 installation_id 9|2 cloud_id 9|3 site_name 9|4 base_url 9|5 linked_user_count 13|6 active_task_count 13"];
      }
    }
    class AOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AOt, t, r);
      }
      static $() {
        return ["ListJiraInstallationsRequest|1 team_id 5"];
      }
    }
    class OOt extends $2 {
      constructor(t) {
        super(), this.installations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OOt, t, r);
      }
      static $() {
        return ["ListJiraInstallationsResponse|1 installations #0*", UOt];
      }
    }
    class NOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NOt, t, r);
      }
      static $() {
        return ["GetBitbucketForgeStatusRequest|1 team_id 5"];
      }
    }
    class MOt extends $2 {
      constructor(t) {
        super(), this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MOt, t, r);
      }
      static $() {
        return ["GetBitbucketForgeStatusResponse|1 status 9|2 workspace_name 9?|3 base_url 9?|4 workspace_settings_url 9?"];
      }
    }
    class $Ot extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Ot().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Ot().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Ot().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Ot, t, r);
      }
      static $() {
        return ["DisconnectJiraRequest|1 team_id 5|2 cloud_id 9?"];
      }
    }
    class DOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DOt, t, r);
      }
      static $() {
        return ["DisconnectJiraResponse"];
      }
    }
    class FOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FOt, t, r);
      }
      static $() {
        return ["DisconnectBitbucketForgeRequest|1 team_id 5"];
      }
    }
    class LOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LOt, t, r);
      }
      static $() {
        return ["DisconnectBitbucketForgeResponse"];
      }
    }
    class GOt extends $2 {
      constructor(t) {
        super(), this.id = "", this.key = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GOt, t, r);
      }
      static $() {
        return ["JiraProject|1 id 9|2 key 9|3 name 9"];
      }
    }
    class zOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zOt, t, r);
      }
      static $() {
        return ["GetJiraProjectsRequest|1 team_id 5|2 cloud_id 9?"];
      }
    }
    class KOt extends $2 {
      constructor(t) {
        super(), this.projects = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KOt, t, r);
      }
      static $() {
        return ["GetJiraProjectsResponse|1 projects #0*|2 error 9?", GOt];
      }
    }
    class jOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jOt, t, r);
      }
      static $() {
        return ["GetJiraTeamSettingsRequest|1 team_id 5|2 cloud_id 9?"];
      }
    }
    class VOt extends $2 {
      constructor(t) {
        super(), this.requireUserAuth = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VOt, t, r);
      }
      static $() {
        return ["GetJiraTeamSettingsResponse|1 require_user_auth 8"];
      }
    }
    class HOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HOt, t, r);
      }
      static $() {
        return ["UpdateJiraTeamSettingsRequest|1 team_id 5|2 require_user_auth 8?|7 cloud_id 9?"];
      }
    }
    class WOt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WOt, t, r);
      }
      static $() {
        return ["UpdateJiraTeamSettingsResponse"];
      }
    }
    class QOt extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.repo = "", this.ruleText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QOt, t, r);
      }
      static $() {
        return ["JiraRoutingRule|1 id 3|2 repo 9|3 rule_text 9"];
      }
    }
    class YOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YOt, t, r);
      }
      static $() {
        return ["GetJiraRoutingRulesRequest|1 team_id 5"];
      }
    }
    class XOt extends $2 {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XOt, t, r);
      }
      static $() {
        return ["GetJiraRoutingRulesResponse|1 rules #0*", QOt];
      }
    }
    class ZOt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.repo = "", this.ruleText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZOt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZOt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZOt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZOt, t, r);
      }
      static $() {
        return ["CreateJiraRoutingRuleRequest|1 team_id 5|2 repo 9|3 rule_text 9"];
      }
    }
    class tNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tNt, t, r);
      }
      static $() {
        return ["CreateJiraRoutingRuleResponse|1 rule #0", QOt];
      }
    }
    class rNt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.ruleId = a.protoInt64.zero, this.repo = "", this.ruleText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rNt, t, r);
      }
      static $() {
        return ["UpdateJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3|3 repo 9|4 rule_text 9"];
      }
    }
    class eNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eNt, t, r);
      }
      static $() {
        return ["UpdateJiraRoutingRuleResponse|1 rule #0", QOt];
      }
    }
    class nNt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.ruleId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nNt, t, r);
      }
      static $() {
        return ["DeleteJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3"];
      }
    }
    class sNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sNt, t, r);
      }
      static $() {
        return ["DeleteJiraRoutingRuleResponse"];
      }
    }
    class iNt extends $2 {
      constructor(t) {
        super(), this.cloudId = "", this.jiraAccountId = "", this.linkToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iNt, t, r);
      }
      static $() {
        return ["LinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9|3 link_token 9"];
      }
    }
    class oNt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oNt, t, r);
      }
      static $() {
        return ["LinkJiraUserResponse|1 success 8"];
      }
    }
    class aNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aNt, t, r);
      }
      static $() {
        return ["ListJiraUserLinksRequest"];
      }
    }
    class uNt extends $2 {
      constructor(t) {
        super(), this.links = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uNt, t, r);
      }
      static $() {
        return ["ListJiraUserLinksResponse|1 links #0*", cNt];
      }
    }
    class cNt extends $2 {
      constructor(t) {
        super(), this.cloudId = "", this.jiraAccountId = "", this.siteName = "", this.baseUrl = "", this.linkedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cNt, t, r);
      }
      static $() {
        return ["JiraUserLink|1 cloud_id 9|2 jira_account_id 9|3 site_name 9|4 base_url 9|5 linked_at_ms 3"];
      }
    }
    class lNt extends $2 {
      constructor(t) {
        super(), this.cloudId = "", this.jiraAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lNt, t, r);
      }
      static $() {
        return ["UnlinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9"];
      }
    }
    class mNt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mNt, t, r);
      }
      static $() {
        return ["UnlinkJiraUserResponse|1 success 8"];
      }
    }
    class dNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dNt, t, r);
      }
      static $() {
        return ["ListFinancialConnectionsRequest"];
      }
    }
    class fNt extends $2 {
      constructor(t) {
        super(), this.connectionId = "", this.provider = "", this.providerConnectionId = "", this.status = "", this.hasSynced = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fNt, t, r);
      }
      static $() {
        return ["FinancialConnection|1 connection_id 9|2 provider 9|3 provider_connection_id 9|4 status 9|5 created_at #0|6 updated_at #0|7 has_synced 8|8 institution_id 9?|9 institution_name 9?|10 institution_logo 9?|11 institution_primary_color 9?|12 institution_icon_url 9?", a.Timestamp];
      }
    }
    class pNt extends $2 {
      constructor(t) {
        super(), this.connections = [], this.pendingLinkSessions = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pNt, t, r);
      }
      static $() {
        return ["ListFinancialConnectionsResponse|1 connections #0*|2 pending_link_sessions 13|3 connect_url 9?", fNt];
      }
    }
    class hNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hNt, t, r);
      }
      static $() {
        return ["ListFinancialAccountsRequest"];
      }
    }
    class gNt extends $2 {
      constructor(t) {
        super(), this.accountId = "", this.connectionId = "", this.accountClass = "", this.connectionStatus = "", this.hasSynced = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gNt, t, r);
      }
      static $() {
        return ["FinancialAccount|1 account_id 9|2 connection_id 9|3 account_class 9|4 name 9?|5 official_name 9?|6 mask 9?|7 type 9?|8 subtype 9?|9 current_balance 9?|10 available_balance 9?|11 currency 9?|12 institution_id 9?|13 institution_name 9?|14 connection_status 9|15 has_synced 8"];
      }
    }
    class _Nt extends $2 {
      constructor(t) {
        super(), this.accounts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Nt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Nt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Nt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Nt, t, r);
      }
      static $() {
        return ["ListFinancialAccountsResponse|1 accounts #0*", gNt];
      }
    }
    class yNt extends $2 {
      constructor(t) {
        super(), this.connectionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yNt, t, r);
      }
      static $() {
        return ["DeleteFinancialConnectionRequest|1 connection_id 9"];
      }
    }
    class wNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wNt, t, r);
      }
      static $() {
        return ["DeleteFinancialConnectionResponse"];
      }
    }
    class JNt extends $2 {
      constructor(t) {
        super(), this.returnTo = "", this.repairLinkedBank = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JNt, t, r);
      }
      static $() {
        return ["StartFinancialLinkRequest|1 return_to 9|2 repair_linked_bank 8"];
      }
    }
    class SNt extends $2 {
      constructor(t) {
        super(), this.hostedLinkUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SNt, t, r);
      }
      static $() {
        return ["StartFinancialLinkResponse|1 hosted_link_url 9|2 expires_at #0?", a.Timestamp];
      }
    }
    class BNt extends $2 {
      constructor(t) {
        super(), this.tier = "", this.yearly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BNt, t, r);
      }
      static $() {
        return ["StartUnifiedCheckoutRequest|1 tier 9|2 yearly 8"];
      }
    }
    class qNt extends $2 {
      constructor(t) {
        super(), this.outcome = bNt.UNSPECIFIED, this.checkoutUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qNt, t, r);
      }
      static $() {
        return ["StartUnifiedCheckoutResponse|1 outcome #0|2 checkout_url 9", bNt];
      }
    }
    var bNt = (0, u.QT)(a.proto3, M2, "StartUnifiedCheckoutResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "UNIFY_REQUIRED"], [3, "ALREADY_SUBSCRIBED"], [4, "NOT_AVAILABLE"], [5, "UNAVAILABLE"]], 1);
    class vNt extends $2 {
      constructor(t) {
        super(), this.code = "", this.state = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vNt, t, r);
      }
      static $() {
        return ["ParkUnifyGrokOAuthForAppSheetRequest|1 code 9|2 state 9"];
      }
    }
    class kNt extends $2 {
      constructor(t) {
        super(), this.handle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kNt, t, r);
      }
      static $() {
        return ["ParkUnifyGrokOAuthForAppSheetResponse|1 handle 9"];
      }
    }
    class PNt extends $2 {
      constructor(t) {
        super(), this.handle = "", this.verifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PNt, t, r);
      }
      static $() {
        return ["CompleteUnifyGrokOAuthFromAppSheetRequest|1 handle 9|2 verifier 9"];
      }
    }
    class INt extends $2 {
      constructor(t) {
        super(), this.name = "", this.privacyModeForced = !1, this.tier = "", this.yearly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new INt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new INt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new INt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(INt, t, r);
      }
      static $() {
        return ["UnifiedTeamStartDraft|1 name 9|2 privacy_mode_forced 8|3 tier 9|4 yearly 8"];
      }
    }
    class TNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TNt, t, r);
      }
      static $() {
        return ["ResolveUnifiedTeamStartRequest"];
      }
    }
    class xNt extends $2 {
      constructor(t) {
        super(), this.state = ENt.UNSPECIFIED, this.message = "", this.tiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xNt, t, r);
      }
      static $() {
        return ["ResolveUnifiedTeamStartResponse|1 state #0|2 team_id 5?|3 draft #1|4 message 9|5 tiers 9*", ENt, INt];
      }
    }
    var ENt = (0, u.QT)(a.proto3, M2, "ResolveUnifiedTeamStartResponse.State", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "TEAM_READY"], [3, "ALREADY_ON_TEAM"], [4, "NAME_TEAM"], [5, "CHECKOUT"], [6, "AWAITING_PAYMENT"], [7, "CREATING_TEAM"], [8, "UNIFY_REQUIRED"], [9, "ALREADY_ON_PLAN"], [10, "NOT_AVAILABLE"], [11, "UNAVAILABLE"], [12, "CREATE_FAILED"]], 1);
    class RNt extends $2 {
      constructor(t) {
        super(), this.tier = "", this.yearly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RNt, t, r);
      }
      static $() {
        return ["StartUnifiedTeamCheckoutRequest|1 tier 9|2 yearly 8|3 team #0", Xmt];
      }
    }
    class CNt extends $2 {
      constructor(t) {
        super(), this.state = ENt.UNSPECIFIED, this.checkoutUrl = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CNt, t, r);
      }
      static $() {
        return ["StartUnifiedTeamCheckoutResponse|1 state #0|2 team_id 5?|3 checkout_url 9|4 message 9", ENt];
      }
    }
    class UNt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UNt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UNt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UNt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UNt, t, r);
      }
      static $() {
        return ["CreateGrokSignInLinkRequest|1 return_to 9?|2 cursor_return_path 9?"];
      }
    }
    class ANt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ANt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ANt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ANt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ANt, t, r);
      }
      static $() {
        return ["CreateGrokSignInLinkResponse|1 sign_in_url 9?"];
      }
    }