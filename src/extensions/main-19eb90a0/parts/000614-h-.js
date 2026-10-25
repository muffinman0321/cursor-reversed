class h$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h$, e, t);
        }
        static $() {
          return ["GetCursorUserStateRequest"];
        }
      }
      class f$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f$, e, t);
        }
        static $() {
          return ["GetCursorUserStateResponse|1 state #0", n.Struct];
        }
      }
      class g$ extends T {
        constructor(e) {
          super(), this.jobRole = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g$, e, t);
        }
        static $() {
          return ["SetJobDataRequest|1 job_role 9|2 use_case 9?"];
        }
      }
      class y$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y$, e, t);
        }
        static $() {
          return ["SetJobDataResponse"];
        }
      }
      class w$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w$, e, t);
        }
        static $() {
          return ["GetJiraInstallUrlRequest"];
        }
      }
      class v$ extends T {
        constructor(e) {
          super(), this.installUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v$, e, t);
        }
        static $() {
          return ["GetJiraInstallUrlResponse|1 install_url 9"];
        }
      }
      class _$ extends T {
        constructor(e) {
          super(), this.installationId = "", this.teamId = 0, this.installToken = "", this.setupCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_$, e, t);
        }
        static $() {
          return ["LinkJiraInstallationRequest|1 installation_id 9|2 team_id 5|3 install_token 9|4 setup_code 9"];
        }
      }
      class b$ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b$, e, t);
        }
        static $() {
          return ["LinkJiraInstallationResponse|1 success 8"];
        }
      }
      class S$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S$, e, t);
        }
        static $() {
          return ["GetJiraStatusRequest|1 team_id 5"];
        }
      }
      class k$ extends T {
        constructor(e) {
          super(), this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k$, e, t);
        }
        static $() {
          return ["GetJiraStatusResponse|1 status 9|2 site_name 9?|3 base_url 9?"];
        }
      }
      class I$ extends T {
        constructor(e) {
          super(), this.installationId = "", this.cloudId = "", this.siteName = "", this.baseUrl = "", this.linkedUserCount = 0, this.activeTaskCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I$, e, t);
        }
        static $() {
          return ["JiraInstallation|1 installation_id 9|2 cloud_id 9|3 site_name 9|4 base_url 9|5 linked_user_count 13|6 active_task_count 13"];
        }
      }
      class x$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x$, e, t);
        }
        static $() {
          return ["ListJiraInstallationsRequest|1 team_id 5"];
        }
      }
      class E$ extends T {
        constructor(e) {
          super(), this.installations = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(E$, e, t);
        }
        static $() {
          return ["ListJiraInstallationsResponse|1 installations #0*", I$];
        }
      }
      class C$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(C$, e, t);
        }
        static $() {
          return ["GetBitbucketForgeStatusRequest|1 team_id 5"];
        }
      }
      class T$ extends T {
        constructor(e) {
          super(), this.status = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(T$, e, t);
        }
        static $() {
          return ["GetBitbucketForgeStatusResponse|1 status 9|2 workspace_name 9?|3 base_url 9?|4 workspace_settings_url 9?"];
        }
      }
      class P$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(P$, e, t);
        }
        static $() {
          return ["DisconnectJiraRequest|1 team_id 5|2 cloud_id 9?"];
        }
      }
      class A$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new A$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new A$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new A$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(A$, e, t);
        }
        static $() {
          return ["DisconnectJiraResponse"];
        }
      }
      class J$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new J$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new J$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new J$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(J$, e, t);
        }
        static $() {
          return ["DisconnectBitbucketForgeRequest|1 team_id 5"];
        }
      }
      class R$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new R$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new R$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new R$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(R$, e, t);
        }
        static $() {
          return ["DisconnectBitbucketForgeResponse"];
        }
      }
      class B$ extends T {
        constructor(e) {
          super(), this.id = "", this.key = "", this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new B$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new B$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new B$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(B$, e, t);
        }
        static $() {
          return ["JiraProject|1 id 9|2 key 9|3 name 9"];
        }
      }
      class M$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new M$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new M$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new M$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(M$, e, t);
        }
        static $() {
          return ["GetJiraProjectsRequest|1 team_id 5|2 cloud_id 9?"];
        }
      }
      class q$ extends T {
        constructor(e) {
          super(), this.projects = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new q$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new q$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new q$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(q$, e, t);
        }
        static $() {
          return ["GetJiraProjectsResponse|1 projects #0*|2 error 9?", B$];
        }
      }
      class O$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new O$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new O$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new O$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(O$, e, t);
        }
        static $() {
          return ["GetJiraTeamSettingsRequest|1 team_id 5|2 cloud_id 9?"];
        }
      }
      class D$ extends T {
        constructor(e) {
          super(), this.requireUserAuth = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new D$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new D$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new D$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(D$, e, t);
        }
        static $() {
          return ["GetJiraTeamSettingsResponse|1 require_user_auth 8"];
        }
      }
      class N$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new N$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new N$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new N$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(N$, e, t);
        }
        static $() {
          return ["UpdateJiraTeamSettingsRequest|1 team_id 5|2 require_user_auth 8?|7 cloud_id 9?"];
        }
      }
      class U$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new U$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new U$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new U$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(U$, e, t);
        }
        static $() {
          return ["UpdateJiraTeamSettingsResponse"];
        }
      }
      class F$ extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.repo = "", this.ruleText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new F$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new F$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new F$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(F$, e, t);
        }
        static $() {
          return ["JiraRoutingRule|1 id 3|2 repo 9|3 rule_text 9"];
        }
      }
      class $$ extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($$, e, t);
        }
        static $() {
          return ["GetJiraRoutingRulesRequest|1 team_id 5"];
        }
      }
      class L$ extends T {
        constructor(e) {
          super(), this.rules = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new L$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new L$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new L$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(L$, e, t);
        }
        static $() {
          return ["GetJiraRoutingRulesResponse|1 rules #0*", F$];
        }
      }
      class j$ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.repo = "", this.ruleText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new j$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new j$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new j$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(j$, e, t);
        }
        static $() {
          return ["CreateJiraRoutingRuleRequest|1 team_id 5|2 repo 9|3 rule_text 9"];
        }
      }
      class G$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new G$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new G$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new G$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(G$, e, t);
        }
        static $() {
          return ["CreateJiraRoutingRuleResponse|1 rule #0", F$];
        }
      }
      class z$ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = n.protoInt64.zero, this.repo = "", this.ruleText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new z$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new z$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new z$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(z$, e, t);
        }
        static $() {
          return ["UpdateJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3|3 repo 9|4 rule_text 9"];
        }
      }
      class H$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new H$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new H$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new H$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(H$, e, t);
        }
        static $() {
          return ["UpdateJiraRoutingRuleResponse|1 rule #0", F$];
        }
      }
      class W$ extends T {
        constructor(e) {
          super(), this.teamId = 0, this.ruleId = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new W$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new W$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new W$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(W$, e, t);
        }
        static $() {
          return ["DeleteJiraRoutingRuleRequest|1 team_id 5|2 rule_id 3"];
        }
      }
      class K$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(K$, e, t);
        }
        static $() {
          return ["DeleteJiraRoutingRuleResponse"];
        }
      }
      class V$ extends T {
        constructor(e) {
          super(), this.cloudId = "", this.jiraAccountId = "", this.linkToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(V$, e, t);
        }
        static $() {
          return ["LinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9|3 link_token 9"];
        }
      }
      class Y$ extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Y$, e, t);
        }
        static $() {
          return ["LinkJiraUserResponse|1 success 8"];
        }
      }
      class Z$ extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Z$, e, t);
        }
        static $() {
          return ["ListJiraUserLinksRequest"];
        }
      }
      class Q$ extends T {
        constructor(e) {
          super(), this.links = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Q$, e, t);
        }
        static $() {
          return ["ListJiraUserLinksResponse|1 links #0*", X$];
        }
      }
      class X$ extends T {
        constructor(e) {
          super(), this.cloudId = "", this.jiraAccountId = "", this.siteName = "", this.baseUrl = "", this.linkedAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X$().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X$().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X$().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(X$, e, t);
        }
        static $() {
          return ["JiraUserLink|1 cloud_id 9|2 jira_account_id 9|3 site_name 9|4 base_url 9|5 linked_at_ms 3"];
        }
      }
      class eL extends T {
        constructor(e) {
          super(), this.cloudId = "", this.jiraAccountId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eL, e, t);
        }
        static $() {
          return ["UnlinkJiraUserRequest|1 cloud_id 9|2 jira_account_id 9"];
        }
      }
      class tL extends T {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tL, e, t);
        }
        static $() {
          return ["UnlinkJiraUserResponse|1 success 8"];
        }
      }
      class rL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rL, e, t);
        }
        static $() {
          return ["ListFinancialConnectionsRequest"];
        }
      }
      class nL extends T {
        constructor(e) {
          super(), this.connectionId = "", this.provider = "", this.providerConnectionId = "", this.status = "", this.hasSynced = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nL, e, t);
        }
        static $() {
          return ["FinancialConnection|1 connection_id 9|2 provider 9|3 provider_connection_id 9|4 status 9|5 created_at #0|6 updated_at #0|7 has_synced 8|8 institution_id 9?|9 institution_name 9?|10 institution_logo 9?|11 institution_primary_color 9?|12 institution_icon_url 9?", n.Timestamp];
        }
      }
      class sL extends T {
        constructor(e) {
          super(), this.connections = [], this.pendingLinkSessions = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sL, e, t);
        }
        static $() {
          return ["ListFinancialConnectionsResponse|1 connections #0*|2 pending_link_sessions 13|3 connect_url 9?", nL];
        }
      }
      class oL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oL, e, t);
        }
        static $() {
          return ["ListFinancialAccountsRequest"];
        }
      }
      class iL extends T {
        constructor(e) {
          super(), this.accountId = "", this.connectionId = "", this.accountClass = "", this.connectionStatus = "", this.hasSynced = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iL, e, t);
        }
        static $() {
          return ["FinancialAccount|1 account_id 9|2 connection_id 9|3 account_class 9|4 name 9?|5 official_name 9?|6 mask 9?|7 type 9?|8 subtype 9?|9 current_balance 9?|10 available_balance 9?|11 currency 9?|12 institution_id 9?|13 institution_name 9?|14 connection_status 9|15 has_synced 8"];
        }
      }
      class aL extends T {
        constructor(e) {
          super(), this.accounts = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aL, e, t);
        }
        static $() {
          return ["ListFinancialAccountsResponse|1 accounts #0*", iL];
        }
      }
      class cL extends T {
        constructor(e) {
          super(), this.connectionId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cL, e, t);
        }
        static $() {
          return ["DeleteFinancialConnectionRequest|1 connection_id 9"];
        }
      }
      class lL extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lL, e, t);
        }
        static $() {
          return ["DeleteFinancialConnectionResponse"];
        }
      }
      class uL extends T {
        constructor(e) {
          super(), this.returnTo = "", this.repairLinkedBank = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uL, e, t);
        }
        static $() {
          return ["StartFinancialLinkRequest|1 return_to 9|2 repair_linked_bank 8"];
        }
      }
      class dL extends T {
        constructor(e) {
          super(), this.hostedLinkUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dL, e, t);
        }
        static $() {
          return ["StartFinancialLinkResponse|1 hosted_link_url 9|2 expires_at #0?", n.Timestamp];
        }
      }
      class pL extends T {
        constructor(e) {
          super(), this.tier = "", this.yearly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pL, e, t);
        }
        static $() {
          return ["StartUnifiedCheckoutRequest|1 tier 9|2 yearly 8"];
        }
      }
      class mL extends T {
        constructor(e) {
          super(), this.outcome = hL.UNSPECIFIED, this.checkoutUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mL, e, t);
        }
        static $() {
          return ["StartUnifiedCheckoutResponse|1 outcome #0|2 checkout_url 9", hL];
        }
      }
      var hL = (0, d.QT)(n.proto3, C, "StartUnifiedCheckoutResponse.Outcome", [[0, "UNSPECIFIED"], [1, "CHECKOUT"], [2, "UNIFY_REQUIRED"], [3, "ALREADY_SUBSCRIBED"], [4, "NOT_AVAILABLE"], [5, "UNAVAILABLE"]], 1);
      class fL extends T {
        constructor(e) {
          super(), this.code = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fL, e, t);
        }
        static $() {
          return ["ParkUnifyGrokOAuthForAppSheetRequest|1 code 9|2 state 9"];
        }
      }
      class gL extends T {
        constructor(e) {
          super(), this.handle = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gL, e, t);
        }
        static $() {
          return ["ParkUnifyGrokOAuthForAppSheetResponse|1 handle 9"];
        }
      }
      class yL extends T {
        constructor(e) {
          super(), this.handle = "", this.verifier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yL, e, t);
        }
        static $() {
          return ["CompleteUnifyGrokOAuthFromAppSheetRequest|1 handle 9|2 verifier 9"];
        }
      }
      class wL extends T {
        constructor(e) {
          super(), this.name = "", this.privacyModeForced = !1, this.tier = "", this.yearly = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wL().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wL().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wL().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wL, e, t);
        }
        static $() {
          return ["UnifiedTeamStartDraft|1 name 9|2 privacy_mode_forced 8|3 tier 9|4 yearly 8"];
        }
      }