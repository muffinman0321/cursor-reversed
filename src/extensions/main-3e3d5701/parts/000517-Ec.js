class Ec extends ct {
        constructor(e) {
          super(), this.podId = "", this.tenantId = "", this.networkToken = "", this.cluster = "", n.proto3.util.initPartial(e, this);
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
          return ["PodReference|1 pod_id 9|2 tenant_id 9|3 network_token 9|4 cluster 9|5 exec_daemon_auth_token 9?|6 pty_auth_token 9?"];
        }
      }
      class Ic extends ct {
        constructor(e) {
          super(), this.workerId = "", this.workspaceRootPath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ic().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ic().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ic().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ic, e, t);
        }
        static $() {
          return ["WorkerReference|1 worker_id 9|2 workspace_root_path 9|3 desktop #0?|4 cursor_server #1?", Cc, Tc];
        }
      }
      class Tc extends ct {
        constructor(e) {
          super(), this.available = !1, n.proto3.util.initPartial(e, this);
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
          return ["WorkerCursorServerCapability|1 available 8|2 unavailable_reason 9?"];
        }
      }
      class Cc extends ct {
        constructor(e) {
          super(), this.available = !1, this.controlAllowed = !1, n.proto3.util.initPartial(e, this);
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
          return ["WorkerDesktopCapability|1 available 8|2 ws_url 9?|3 session_id 9?|4 session_secret 9?|5 protocol 9?|6 display_kind 9?|7 auth_scheme 9?|8 control_allowed 8|9 unavailable_reason 9?"];
        }
      }
      class Pc extends ct {
        constructor(e) {
          super(), this.reference = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return ["MachineReference|1 pod #0 reference|2 worker #1 reference", Ec, Ic];
        }
      }
      class Ac extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetMachineResponse|1 machine #0", Pc];
        }
      }
      class Rc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["ListWorkspaceFilesRequest|1 bc_id 9"];
        }
      }
      class Mc extends ct {
        constructor(e) {
          super(), this.relativePaths = [], n.proto3.util.initPartial(e, this);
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
          return ["ListWorkspaceFilesResponse|1 relative_paths 9*"];
        }
      }
      class Jc extends ct {
        constructor(e) {
          super(), this.bcId = "", this.cursor = "", this.omitHistory = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetMachineResourceUsageRequest|1 bc_id 9|2 cursor 9|3 omit_history 8"];
        }
      }
      class Oc extends ct {
        constructor(e) {
          super(), this.bcId = "", this.action = Dt.UNSPECIFIED, this.surfaceId = "", n.proto3.util.initPartial(e, this);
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
          return ["BackgroundComposerDesktopLeaseRequest|1 bc_id 9|2 action #0|3 surface_id 9", Dt];
        }
      }
      class Bc extends ct {
        constructor(e) {
          super(), this.held = !1, n.proto3.util.initPartial(e, this);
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
          return ["BackgroundComposerDesktopLeaseResponse|1 held 8"];
        }
      }
      class Dc extends ct {
        constructor(e) {
          super(), this.mandatoryRepoUrls = [], this.optionalRepoUrls = [], n.proto3.util.initPartial(e, this);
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
          return ["GetGithubAccessTokenForReposRequest|1 mandatory_repo_urls 9*|2 optional_repo_urls 9*|3 skip_cache 8?"];
        }
      }
      class qc extends ct {
        constructor(e) {
          super(), this.repoUrlStatuses = [], this.errorType = qt.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["GetGithubAccessTokenForReposResponse|1 has_access 8?|2 error 9?|3 repo_url_statuses #0*|4 error_type #1|5 github_redirect_url 9?", Nc, qt];
        }
      }
      class Nc extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.hasAccess = !1, n.proto3.util.initPartial(e, this);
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
          return ["GetGithubAccessTokenForReposResponse.Status|1 repo_url 9|2 has_access 8|3 error 9?"];
        }
      }
      class Fc extends ct {
        constructor(e) {
          super(), this.method = "", this.path = "", this.githubUserToken = "", this.caller = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fc().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fc().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fc().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fc, e, t);
        }
        static $() {
          return ["MakeGithubRequestRequest|1 method 9|2 path 9|3 body_json 9?|4 github_user_token 9|5 caller 9|6 host 9?|7 path_template 9?|8 accept_header 9?"];
        }
      }
      class Uc extends ct {
        constructor(e) {
          super(), this.status = 0, this.statusText = "", this.headers = {}, this.body = "", n.proto3.util.initPartial(e, this);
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
          return ["MakeGithubRequestResponse|1 status 5|4 status_text 9|2 headers 9,9|3 body 9"];
        }
      }
      class Lc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerConversationRequest|1 bc_id 9|2 exchange_only 8?"];
        }
      }
      class $c extends ct {
        constructor(e) {
          super(), this.conversation = [], n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerConversationResponse|1 conversation #0*", ue.hS];
        }
      }
      class jc extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerPullRequestRequest|1 bc_id 9"];
        }
      }
      class Gc extends ct {
        constructor(e) {
          super(), this.prUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["GetBackgroundComposerPullRequestResponse|1 pr_url 9"];
        }
      }
      class zc extends ct {
        constructor(e) {
          super(), this.bcId = "", this.commitMessage = "", n.proto3.util.initPartial(e, this);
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
          return ["CommitBackgroundComposerRequest|1 bc_id 9|2 commit_message 9"];
        }
      }
      class Wc extends ct {
        constructor(e) {
          super(), this.commitHash = "", n.proto3.util.initPartial(e, this);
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
          return ["CommitBackgroundComposerResponse|1 commit_hash 9"];
        }
      }
      class Hc extends ct {
        constructor(e) {
          super(), this.outcome = Kc.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["LiveEgressReapplyResult|1 outcome #0", Kc];
        }
      }
      var Kc = (0, i.QT)(n.proto3, at, "LiveEgressReapplyResult.Outcome", [[0, "UNSPECIFIED"], [1, "APPLIED"], [2, "NOT_APPLICABLE"], [3, "STORED_NOT_APPLIED"], [4, "FAILED"]], 1);
      class Vc extends ct {
        constructor(e) {
          super(), this.environmentJson = "", this.repoUrl = "", this.writeSource = Nt.UNSPECIFIED, this.createOnly = !1, this.applyRename = !1, n.proto3.util.initPartial(e, this);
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
          return ["SetPersonalEnvironmentJsonRequest|1 environment_json 9|2 repo_url 9|3 write_source #0|4 source_bc_id 9?|5 environment_name 9?|6 repo_config #1?|7 environment_id 3?|8 environment_public_id 9?|9 create_only 8|10 apply_rename 8", Nt, xi];
        }
      }
      class Yc extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["SetPersonalEnvironmentJsonResponse|1 environment #0?|2 live_egress_reapply #1?|3 created 8?", hl, Hc];
        }
      }
      class Qc extends ct {
        constructor(e) {
          super(), this.repoUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPersonalEnvironmentJsonRequest|1 repo_url 9"];
        }
      }
      class Xc extends ct {
        constructor(e) {
          super(), this.environmentJson = "", this.repoUrl = "", n.proto3.util.initPartial(e, this);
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
          return ["GetPersonalEnvironmentJsonResponse|1 environment_json 9|2 repo_url 9"];
        }
      }
      class Zc extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.ref = "", n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentJsonCandidatesRequest|1 repo_url 9|2 ref 9"];
        }
      }
      class el extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentJsonCandidatesResponse|1 repo_environment_json 9?|2 personal_environment_json 9?|3 team_environment_json 9?"];
        }
      }
      class tl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListPersonalEnvironmentsRequest|1 limit 5?"];
        }
      }
      class rl extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.environmentJson = "", this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["PersonalEnvironment|1 repo_url 9|2 environment_json 9|3 created_at_ms 3|4 updated_at_ms 3|5 id 3|6 environment_public_id 9?"];
        }
      }
      class nl extends ct {
        constructor(e) {
          super(), this.environments = [], n.proto3.util.initPartial(e, this);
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
          return ["ListPersonalEnvironmentsResponse|1 environments #0*", rl];
        }
      }
      class sl extends ct {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["DeletePersonalEnvironmentJsonRequest|1 id 3|2 environment_public_id 9?|3 write_source #0?", Nt];
        }
      }
      class ol extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["DeletePersonalEnvironmentJsonResponse"];
        }
      }
      class il extends ct {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.environmentType = Ft.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return ["PublishEnvironmentRequest|1 id 3|2 environment_type #0", Ft];
        }
      }
      class al extends ct {
        constructor(e) {
          super(), this.success = !1, this.prUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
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
          return ["PublishEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
        }
      }
      class cl extends ct {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return ["PublishPersonalEnvironmentRequest|1 id 3"];
        }
      }
      class ll extends ct {
        constructor(e) {
          super(), this.success = !1, this.prUrl = "", this.branchName = "", n.proto3.util.initPartial(e, this);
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
          return ["PublishPersonalEnvironmentResponse|1 success 8|2 pr_url 9|3 branch_name 9|4 error 9?"];
        }
      }
      class ul extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["ListTeamEnvironmentsRequest|1 limit 5?|2 existence_only 8?"];
        }
      }
      class dl extends ct {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.teamId = 0, this.repoUrl = "", this.environmentJson = "", this.createdByUserId = 0, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.scmRepoNodeId = "", n.proto3.util.initPartial(e, this);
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
          return ["TeamEnvironment|1 id 3|2 team_id 5|3 repo_url 9|4 environment_json 9|5 created_by_user_id 5|6 created_at_ms 3|7 updated_at_ms 3|8 scm_repo_node_id 9|9 git_enterprise_uuid 9?|10 environment_public_id 9?"];
        }
      }
      class pl extends ct {
        constructor(e) {
          super(), this.environments = [], this.hasEnvironmentsHiddenByRepoAccess = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListTeamEnvironmentsResponse|1 environments #0*|2 has_environments_hidden_by_repo_access 8|3 has_any_team_environment 8?", dl];
        }
      }
      class ml extends ct {
        constructor(e) {
          super(), this.repositoryScopeRepoUrls = [], this.filterRepoUrls = [], n.proto3.util.initPartial(e, this);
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
          return ["ListEnvironmentsRequest|1 limit 5?|6 page_token 9?|7 search_query 9?|2 include_environment_json 8?|3 repository_scope_repo_urls 9*|4 include_repository_scope_environments 8?|5 include_environments_without_repo_access 8?|9 filter_repo_urls 9*"];
        }
      }
      class hl extends ct {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.publicId = "", this.name = "", this.scope = Ut.UNSPECIFIED, this.createdAtMs = n.protoInt64.zero, this.updatedAtMs = n.protoInt64.zero, this.ineligibleRepoUrls = [], n.proto3.util.initPartial(e, this);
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
          return ["LogicalEnvironment|1 id 3|2 public_id 9|3 name 9|4 scope #0|5 owning_team 5?|6 owning_user 5?|7 repo_config #1?|8 created_at_ms 3|9 updated_at_ms 3|10 environment_json 9?|11 latest_environment_version_public_id 9?|12 ineligibility_reason #2?|13 ineligible_repo_urls 9*", Ut, xi, Lt];
        }
      }
      class fl extends ct {
        constructor(e) {
          super(), this.environments = [], this.hasMore = !1, n.proto3.util.initPartial(e, this);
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
          return ["ListEnvironmentsResponse|1 environments #0*|2 dashboard_scope_id 9?|3 has_more 8|4 next_page_token 9?", hl];
        }
      }
      class gl extends ct {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentRequest|1 public_id 9|2 include_environment_json 8?"];
        }
      }
      class yl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["GetEnvironmentResponse|1 environment #0?", hl];
        }
      }
      class wl extends ct {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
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
          return ["RenameEnvironmentRequest|1 public_id 9|2 name 9?|3 write_source #0?", Nt];
        }
      }
      class vl extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return ["RenameEnvironmentResponse"];
        }
      }
      class _l extends ct {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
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
          return ["MigrateEnvironmentToOriginRequest|1 public_id 9"];
        }
      }
      class bl extends ct {
        constructor(e) {
          super(), this.newEnvironmentPublicId = "", this.repoUrls = [], this.copiedSecretCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["MigrateEnvironmentToOriginResponse|1 new_environment_public_id 9|2 repo_urls 9*|3 copied_secret_count 5"];
        }
      }
      class Sl extends ct {
        constructor(e) {
          super(), this.publicId = "", n.proto3.util.initPartial(e, this);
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
          return ["DuplicateEnvironmentRequest|1 public_id 9|2 name 9?"];
        }
      }
      class kl extends ct {
        constructor(e) {
          super(), this.newEnvironmentPublicId = "", this.name = "", this.copiedSecretCount = 0, n.proto3.util.initPartial(e, this);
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
          return ["DuplicateEnvironmentResponse|1 new_environment_public_id 9|2 name 9|3 copied_secret_count 5"];
        }
      }
      class xl extends ct {
        constructor(e) {
          super(), this.repoUrl = "", this.workspaceRootPath = "", this.commitHashHex = "", n.proto3.util.initPartial(e, this);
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
          return ["EnvironmentBuildRepoCommit|1 repo_url 9|2 workspace_root_path 9|3 commit_hash_hex 9"];
        }
      }