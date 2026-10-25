class i1t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return s1t;
      }
    }
    var o1t = (0, u.QT)(a.proto3, s1t, "UnifyEligibilityReason", [[0, "UNSPECIFIED"], [1, "BLOCKLISTED"], [2, "ENTERPRISE"], [3, "REQUEST_BASED_PRICING"], [4, "OUTSTANDING_INVOICE"], [5, "STRIPE_CREDIT_BALANCE"], [7, "UNSAFE_SUBSCRIPTION_STATUS"], [8, "ALIPAY_PAYMENT_METHOD"]], 1),
      a1t = (0, u.QT)(a.proto3, s1t, "UnifyPendingMergeState", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "DELAYED"]], 1);
    class u1t extends i1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u1t, t, r);
      }
      static $() {
        return ["IndividualUnifyEligibilitySubject"];
      }
    }
    class c1t extends i1t {
      constructor(t) {
        super(), this.subject = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c1t, t, r);
      }
      static $() {
        return ["GetUnifyEligibilityRequest|1 individual #0 subject|2 cursor_team_id 5 subject", u1t];
      }
    }
    class l1t extends i1t {
      constructor(t) {
        super(), this.eligible = !1, this.reason = o1t.UNSPECIFIED, this.userFacingMessage = "", this.reasons = [], this.canOptInToNewPricing = !1, this.outstandingInvoiceUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l1t, t, r);
      }
      static $() {
        return ["GetUnifyEligibilityResponse|1 eligible 8|2 reason #0|3 user_facing_message 9|4 reasons #0*|5 can_opt_in_to_new_pricing 8|7 outstanding_invoice_url 9|8 pending_merge #1?", o1t, m1t];
      }
    }
    class m1t extends i1t {
      constructor(t) {
        super(), this.state = a1t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m1t, t, r);
      }
      static $() {
        return ["UnifyPendingMerge|1 state #0", a1t];
      }
    }
    class d1t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class f1t extends d1t {
      constructor(t) {
        super(), this.subjectKey = "", this.score = 0, this.sampleCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f1t, t, r);
      }
      static $() {
        return ["SubjectScore|1 subject_key 9|2 score 1|3 sample_count 1"];
      }
    }
    class p1t extends d1t {
      constructor(t) {
        super(), this.sourceWatermarkMs = a.protoInt64.zero, this.generatedAtMs = a.protoInt64.zero, this.expiresAtMs = a.protoInt64.zero, this.scores = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p1t, t, r);
      }
      static $() {
        return ["ProjectionScoreSet|1 source_watermark_ms 3|2 generated_at_ms 3|3 expires_at_ms 3|4 scores #0*", f1t];
      }
    }
    class h1t extends d1t {
      constructor(t) {
        super(), this.policyId = "", this.knownSnapshotVersion = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h1t, t, r);
      }
      static $() {
        return ["GetProjectionSnapshotRequest|1 policy_id 9|2 known_snapshot_version 4"];
      }
    }
    class g1t extends d1t {
      constructor(t) {
        super(), this.policyId = "", this.policyVersion = 0, this.snapshotVersion = a.protoInt64.zero, this.notModified = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g1t, t, r);
      }
      static $() {
        return ["GetProjectionSnapshotResponse|1 policy_id 9|2 policy_version 13|3 snapshot_version 4|4 team #0|5 not_modified 8", p1t];
      }
    }
    class _1t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class y1t extends _1t {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y1t, t, r);
      }
      static $() {
        return ["ListRepoLearnedRulesRequest|1 team_id 5"];
      }
    }
    class w1t extends _1t {
      constructor(t) {
        super(), this.enabled = !1, this.items = [], this.truncated = !1, this.hiddenCount = 0, this.live = !1, this.canEdit = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w1t, t, r);
      }
      static $() {
        return ["ListRepoLearnedRulesResponse|1 enabled 8|2 items #0*|3 truncated 8|4 hidden_count 5|5 live 8|6 can_edit 8", J1t];
      }
    }
    class J1t extends _1t {
      constructor(t) {
        super(), this.id = "", this.repoId = "", this.gitRemoteOrigin = "", this.title = "", this.appliesWhen = "", this.content = "", this.kind = "", this.scopedPaths = [], this.status = "", this.importance = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J1t, t, r);
      }
      static $() {
        return ["RepoLearnedRule|1 id 9|2 repo_id 9|3 git_remote_origin 9|4 title 9|5 applies_when 9|6 content 9|7 kind 9|8 item_class 9?|9 scoped_paths 9*|10 status 9|11 importance 5|12 would_promote_at #0|13 archived_at #0|14 archived_reason 9?|15 created_at #0|16 updated_at #0|17 source 9?", a.Timestamp];
      }
    }
    class S1t extends _1t {
      constructor(t) {
        super(), this.teamId = 0, this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S1t, t, r);
      }
      static $() {
        return ["RemoveRepoLearnedRuleRequest|1 team_id 5|2 id 9"];
      }
    }
    class B1t extends _1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B1t, t, r);
      }
      static $() {
        return ["RemoveRepoLearnedRuleResponse"];
      }
    }
    class q1t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class b1t extends q1t {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b1t, t, r);
      }
      static $() {
        return ["SuspendTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    }
    class v1t extends q1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v1t, t, r);
      }
      static $() {
        return ["SuspendTeamServiceAccountResponse"];
      }
    }
    class k1t extends q1t {
      constructor(t) {
        super(), this.teamId = 0, this.serviceAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k1t, t, r);
      }
      static $() {
        return ["ResumeTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    }
    class P1t extends q1t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P1t, t, r);
      }
      static $() {
        return ["ResumeTeamServiceAccountResponse"];
      }
    }