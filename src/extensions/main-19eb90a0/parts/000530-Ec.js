class Ec extends et {
        constructor(e) {
          super(), this.bcId = "", this.action = Tt.UNSPECIFIED, this.surfaceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ec().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ec().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ec().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ec, e, t);
        }
        static $() {
          return ["BackgroundComposerDesktopLeaseRequest|1 bc_id 9|2 action #0|3 surface_id 9", Tt];
        }
      }
      class Cc extends et {
        constructor(e) {
          super(), this.held = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cc, e, t);
        }
        static $() {
          return ["BackgroundComposerDesktopLeaseResponse|1 held 8"];
        }
      }
      class Tc extends et {
        constructor(e) {
          super(), this.mandatoryRepoUrls = [], this.optionalRepoUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tc, e, t);
        }
        static $() {
          return ["GetGithubAccessTokenForReposRequest|1 mandatory_repo_urls 9*|2 optional_repo_urls 9*|3 skip_cache 8?"];
        }
      }
      class Pc extends et {
        constructor(e) {
          super(), this.repoUrlStatuses = [], this.errorType = Pt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pc, e, t);
        }
        static $() {
          return ["GetGithubAccessTokenForReposResponse|1 has_access 8?|2 error 9?|3 repo_url_statuses #0*|4 error_type #1|5 github_redirect_url 9?", Ac, Pt];
        }
      }
      class Ac extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.hasAccess = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ac().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ac().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ac().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ac, e, t);
        }
        static $() {
          return ["GetGithubAccessTokenForReposResponse.Status|1 repo_url 9|2 has_access 8|3 error 9?"];
        }
      }
      class Jc extends et {
        constructor(e) {
          super(), this.method = "", this.path = "", this.githubUserToken = "", this.caller = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jc, e, t);
        }
        static $() {
          return ["MakeGithubRequestRequest|1 method 9|2 path 9|3 body_json 9?|4 github_user_token 9|5 caller 9|6 host 9?|7 path_template 9?|8 accept_header 9?"];
        }
      }
      class Rc extends et {
        constructor(e) {
          super(), this.status = 0, this.statusText = "", this.headers = {}, this.body = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rc, e, t);
        }
        static $() {
          return ["MakeGithubRequestResponse|1 status 5|4 status_text 9|2 headers 9,9|3 body 9"];
        }
      }
      class Bc extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bc, e, t);
        }
        static $() {
          return ["GetBackgroundComposerConversationRequest|1 bc_id 9|2 exchange_only 8?"];
        }
      }
      class Mc extends et {
        constructor(e) {
          super(), this.conversation = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mc, e, t);
        }
        static $() {
          return ["GetBackgroundComposerConversationResponse|1 conversation #0*", ue.hS];
        }
      }
      class qc extends et {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qc, e, t);
        }
        static $() {
          return ["GetBackgroundComposerPullRequestRequest|1 bc_id 9"];
        }
      }
      class Oc extends et {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oc, e, t);
        }
        static $() {
          return ["GetBackgroundComposerPullRequestResponse|1 pr_url 9"];
        }
      }
      class Dc extends et {
        constructor(e) {
          super(), this.bcId = "", this.commitMessage = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dc, e, t);
        }
        static $() {
          return ["CommitBackgroundComposerRequest|1 bc_id 9|2 commit_message 9"];
        }
      }
      class Nc extends et {
        constructor(e) {
          super(), this.commitHash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nc, e, t);
        }
        static $() {
          return ["CommitBackgroundComposerResponse|1 commit_hash 9"];
        }
      }
      class Uc extends et {
        constructor(e) {
          super(), this.outcome = Fc.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uc, e, t);
        }
        static $() {
          return ["LiveEgressReapplyResult|1 outcome #0", Fc];
        }
      }
      var Fc = (0, i.QT)(n.proto3, Xe, "LiveEgressReapplyResult.Outcome", [[0, "UNSPECIFIED"], [1, "APPLIED"], [2, "NOT_APPLICABLE"], [3, "STORED_NOT_APPLIED"], [4, "FAILED"]], 1);
      class $c extends et {
        constructor(e) {
          super(), this.environmentJson = "", this.repoUrl = "", this.writeSource = At.UNSPECIFIED, this.createOnly = !1, this.applyRename = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($c, e, t);
        }
        static $() {
          return ["SetPersonalEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 write_source #0|4 source_bc_id 9?|5 environment_name 9?|6 repo_config #1?|7 environment_id 3?|8 environment_public_id 9?|9 create_only 8|10 apply_rename 8", At, gi];
        }
      }
      class Lc extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lc, e, t);
        }
        static $() {
          return ["SetPersonalEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", il, Uc];
        }
      }
      class jc extends et {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jc, e, t);
        }
        static $() {
          return ["GetPersonalEnvironmentJsonRequest|1 repo_url 9"];
        }
      }
      class Gc extends et {
        constructor(e) {
          super(), this.environmentJson = "", this.repoUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gc, e, t);
        }
        static $() {
          return ["GetPersonalEnvironmentJsonResponse|1 environment_json 9|2 repo_url 9"];
        }
      }
      class zc extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.ref = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zc, e, t);
        }
        static $() {
          return ["GetEnvironmentJsonCandidatesRequest|1 repo_url 9|2 ref 9"];
        }
      }
      class Hc extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hc, e, t);
        }
        static $() {
          return ["GetEnvironmentJsonCandidatesResponse|1 repo_environment_json 9?|2 personal_environment_json 9?|3 team_environment_json 9?"];
        }
      }
      class Wc extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wc, e, t);
        }
        static $() {
          return ["ListPersonalEnvironmentsRequest|1 limit 5?"];
        }
      }
      class Kc extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.environmentJson = "", this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kc, e, t);
        }
        static $() {
          return ["PersonalEnvironment|1 repo_url 9|2 environment_json 9|3 created_at_ms 3|4 updated_at_ms 3|5 id 3|6 environment_public_id 9?"];
        }
      }
      class Vc extends et {
        constructor(e) {
          super(), this.environments = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vc, e, t);
        }
        static $() {
          return ["ListPersonalEnvironmentsResponse|1 environments #0*", Kc];
        }
      }
      class Yc extends et {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yc, e, t);
        }
        static $() {
          return ["DeletePersonalEnvironmentJsonRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", At];
        }
      }
      class Zc extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zc, e, t);
        }
        static $() {
          return ["DeletePersonalEnvironmentJsonResponse"];
        }
      }
      class Qc extends et {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.environmentType = Jt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qc, e, t);
        }
        static $() {
          return ["PublishEnvironmentRequest|1 id 3|2 environment_type #0", Jt];
        }
      }
      class Xc extends et {
        constructor(e) {
          super(), this.success = !1, this.prUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xc, e, t);
        }
        static $() {
          return ["PublishEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
        }
      }
      class el extends et {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new el().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new el().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new el().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(el, e, t);
        }
        static $() {
          return ["PublishPersonalEnvironmentRequest|1 id 3"];
        }
      }
      class tl extends et {
        constructor(e) {
          super(), this.success = !1, this.prUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tl, e, t);
        }
        static $() {
          return ["PublishPersonalEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
        }
      }
      class rl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rl, e, t);
        }
        static $() {
          return ["ListTeamEnvironmentsRequest|1 limit 5?|2 existence_only 8?"];
        }
      }
      class nl extends et {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.teamId = 0, this.repoUrl = "", this.environmentJson = "", this.createdByUserId = 0, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.scmRepoNodeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nl, e, t);
        }
        static $() {
          return ["TeamEnvironment|1 id 3|2 team_id 5|3 repo_url 9|4 environment_json 9|5 created_by_user_id 5|6 created_at_ms 3|7 updated_at_ms 3|8 scm_repo_node_id 9|9 git_enterprise_uuid 9?|10 environment_public_id 9?"];
        }
      }
      class sl extends et {
        constructor(e) {
          super(), this.environments = [], this.hasEnvironmentsHiddenByRepoAccess = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sl, e, t);
        }
        static $() {
          return ["ListTeamEnvironmentsResponse|1 environments #0*|2 has_environments_hidden_by_repo_access 8|3 has_any_team_environment 8?", nl];
        }
      }
      class ol extends et {
        constructor(e) {
          super(), this.repositoryScopeRepoUrls = [], this.filterRepoUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ol().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ol().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ol().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ol, e, t);
        }
        static $() {
          return ["ListEnvironmentsRequest|1 limit 5?|6 page_token 9?|7 search_query 9?|2 include_environment_json 8?|3 repository_scope_repo_urls 9*|4 include_repository_scope_environments 8?|5 include_environments_without_repo_access 8?|9 filter_repo_urls 9*"];
        }
      }
      class il extends et {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.publicId = "", this.name = "", this.scope = Rt.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.ineligibleRepoUrls = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new il().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new il().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new il().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(il, e, t);
        }
        static $() {
          return ["LogicalEnvironment|1 id 3|2 public_id 9|3 name 9|4 scope #0|5 owning_team 5?|6 owning_user 5?|7 repo_config #1?|8 created_at_ms 3|9 updated_at_ms 3|10 environment_json 9?|11 latest_environment_version_public_id 9?|12 ineligibility_reason #2?|13 ineligible_repo_urls 9*", Rt, gi, Bt];
        }
      }
      class al extends et {
        constructor(e) {
          super(), this.environments = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new al().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new al().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new al().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(al, e, t);
        }
        static $() {
          return ["ListEnvironmentsResponse|1 environments #0*|2 dashboard_scope_id 9?|3 has_more 8|4 next_page_token 9?", il];
        }
      }
      class cl extends et {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cl, e, t);
        }
        static $() {
          return ["GetEnvironmentRequest|1 public_id 9|2 include_environment_json 8?"];
        }
      }
      class ll extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ll().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ll().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ll().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ll, e, t);
        }
        static $() {
          return ["GetEnvironmentResponse|1 environment #0?", il];
        }
      }
      class ul extends et {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ul().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ul().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ul().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ul, e, t);
        }
        static $() {
          return ["RenameEnvironmentRequest|1 public_id 9|2 name 9?|3 write_source #0?", At];
        }
      }
      class dl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dl, e, t);
        }
        static $() {
          return ["RenameEnvironmentResponse"];
        }
      }
      class pl extends et {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pl, e, t);
        }
        static $() {
          return ["MigrateEnvironmentToOriginRequest|1 public_id 9"];
        }
      }
      class ml extends et {
        constructor(e) {
          super(), this.newEnvironmentPublicId = "", this.repoUrls = [], this.copiedSecretCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ml().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ml().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ml().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ml, e, t);
        }
        static $() {
          return ["MigrateEnvironmentToOriginResponse|1 new_environment_public_id 9|2 repo_urls 9*|3 copied_secret_count 5"];
        }
      }
      class hl extends et {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hl, e, t);
        }
        static $() {
          return ["DuplicateEnvironmentRequest|1 public_id 9|2 name 9?"];
        }
      }
      class fl extends et {
        constructor(e) {
          super(), this.newEnvironmentPublicId = "", this.name = "", this.copiedSecretCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fl, e, t);
        }
        static $() {
          return ["DuplicateEnvironmentResponse|1 new_environment_public_id 9|2 name 9|3 copied_secret_count 5"];
        }
      }
      class gl extends et {
        constructor(e) {
          super(), this.repoUrl = "", this.workspaceRootPath = "", this.commitHashHex = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gl, e, t);
        }
        static $() {
          return ["EnvironmentBuildRepoCommit|1 repo_url 9|2 workspace_root_path 9|3 commit_hash_hex 9"];
        }
      }
      class yl extends et {
        constructor(e) {
          super(), this.buildId = "", this.environmentPublicId = "", this.status = Mt.UNSPECIFIED, this.triggerType = qt.UNSPECIFIED, this.source = Ot.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.isDraft = !1, this.hasRefOverrides = !1, this.requestedRefs = [], this.repoCommits = [], this.willAdoptEnvironmentSettingsOnActivate = !1, this.snapshotReapState = Nt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yl, e, t);
        }
        static $() {
          return ["EnvironmentBuildRow|1 build_id 9|2 environment_public_id 9|3 status #0|4 trigger_type #1|5 source #2|6 failure_type #3?|7 environment_version_id 3?|8 user_facing_snapshot_id 9?|9 created_at_ms 3|10 updated_at_ms 3|11 completed_at_ms 3?|12 is_draft 8|13 has_ref_overrides 8|14 requested_refs #4*|15 repo_commits #5*|16 created_by_display 9?|17 will_adopt_environment_settings_on_activate 8|18 source_bc_id 9?|19 failure_code 9?|20 snapshot_reap_state #6", Mt, qt, Ot, Dt, yi, gl, Nt];
        }
      }
      class wl extends et {
        constructor(e) {
          super(), this.createdAtMs = n.protoInt64.zero, this.buildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wl, e, t);
        }
        static $() {
          return ["EnvironmentBuildsCursor|1 created_at_ms 3|2 build_id 9"];
        }
      }
      class vl extends et {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vl, e, t);
        }
        static $() {
          return ["ListEnvironmentBuildsRequest|1 environment_public_id 9|2 cursor #0?", wl];
        }
      }
      class _l extends et {
        constructor(e) {
          super(), this.rows = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_l, e, t);
        }
        static $() {
          return ["ListEnvironmentBuildsResponse|1 rows #0*|2 has_more 8|3 next_cursor #1?|4 latest_boot_build_id 9?", yl, wl];
        }
      }
      class bl extends et {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bl, e, t);
        }
        static $() {
          return ["GetEnvironmentActiveBuildRequest|1 environment_public_id 9"];
        }
      }
      class Sl extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sl, e, t);
        }
        static $() {
          return ["GetEnvironmentActiveBuildResponse|1 row #0?", yl];
        }
      }
      class kl extends et {
        constructor(e) {
          super(), this.environmentPublicId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kl, e, t);
        }
        static $() {
          return ["GetEnvironmentPersistentRecurringBuildFailuresRequest|1 environment_public_id 9"];
        }
      }
      class Il extends et {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Il().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Il().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Il().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Il, e, t);
        }
        static $() {
          return ["GetEnvironmentPersistentRecurringBuildFailuresResponse|1 failure #0?", xl];
        }
      }
      class xl extends et {
        constructor(e) {
          super(), this.consecutiveFailedCount = 0, this.firstFailedAtMs = n.protoInt64.zero, this.lastFailedAtMs = n.protoInt64.zero, this.latestFailedBuildId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xl, e, t);
        }
        static $() {
          return ["PersistentRecurringBuildFailure|1 consecutive_failed_count 13|2 first_failed_at_ms 3|3 last_failed_at_ms 3|4 latest_failed_build_id 9"];
        }
      }