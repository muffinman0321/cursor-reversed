"use strict";

      r.d(t, {
        I: () => A
      });
      var n = r(95961),
        s = r(13342),
        o = r(8592);
      const i = "aiserver.v1.";
      class a extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", s.proto3);
        }
        static $p() {
          return i;
        }
      }
      var c = (0, o.QT)(s.proto3, i, "UnifyEligibilityReason", [[0, "UNSPECIFIED"], [1, "BLOCKLISTED"], [2, "ENTERPRISE"], [3, "REQUEST_BASED_PRICING"], [4, "OUTSTANDING_INVOICE"], [5, "STRIPE_CREDIT_BALANCE"], [7, "UNSAFE_SUBSCRIPTION_STATUS"], [8, "ALIPAY_PAYMENT_METHOD"]], 1),
        l = (0, o.QT)(s.proto3, i, "UnifyPendingMergeState", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "DELAYED"]], 1);
      class u extends a {
        constructor(e) {
          super(), s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["IndividualUnifyEligibilitySubject"];
        }
      }
      class d extends a {
        constructor(e) {
          super(), this.subject = {
            case: void 0
          }, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["GetUnifyEligibilityRequest|1 individual #0 subject|2 cursor_team_id 5 subject", u];
        }
      }
      class p extends a {
        constructor(e) {
          super(), this.eligible = !1, this.reason = c.UNSPECIFIED, this.userFacingMessage = "", this.reasons = [], this.canOptInToNewPricing = !1, this.outstandingInvoiceUrl = "", s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["GetUnifyEligibilityResponse|1 eligible 8|2 reason #0|3 user_facing_message 9|4 reasons #0*|5 can_opt_in_to_new_pricing 8|7 outstanding_invoice_url 9|8 pending_merge #1?", c, m];
        }
      }
      class m extends a {
        constructor(e) {
          super(), this.state = l.UNSPECIFIED, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["UnifyPendingMerge|1 state #0", l];
        }
      }
      class h extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", s.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class f extends h {
        constructor(e) {
          super(), this.subjectKey = "", this.score = 0, this.sampleCount = 0, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["SubjectScore|1 subject_key 9|2 score 1|3 sample_count 1"];
        }
      }
      class g extends h {
        constructor(e) {
          super(), this.sourceWatermarkMs = s.protoInt64.zero, this.generatedAtMs = s.protoInt64.zero, this.expiresAtMs = s.protoInt64.zero, this.scores = [], s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["ProjectionScoreSet|1 source_watermark_ms 3|2 generated_at_ms 3|3 expires_at_ms 3|4 scores #0*", f];
        }
      }
      class y extends h {
        constructor(e) {
          super(), this.policyId = "", this.knownSnapshotVersion = s.protoInt64.zero, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["GetProjectionSnapshotRequest|1 policy_id 9|2 known_snapshot_version 4"];
        }
      }
      class w extends h {
        constructor(e) {
          super(), this.policyId = "", this.policyVersion = 0, this.snapshotVersion = s.protoInt64.zero, this.notModified = !1, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["GetProjectionSnapshotResponse|1 policy_id 9|2 policy_version 13|3 snapshot_version 4|4 team #0|5 not_modified 8", g];
        }
      }
      class v extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", s.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class _ extends v {
        constructor(e) {
          super(), this.teamId = 0, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["ListRepoLearnedRulesRequest|1 team_id 5"];
        }
      }
      class b extends v {
        constructor(e) {
          super(), this.enabled = !1, this.items = [], this.truncated = !1, this.hiddenCount = 0, this.live = !1, this.canEdit = !1, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["ListRepoLearnedRulesResponse|1 enabled 8|2 items #0*|3 truncated 8|4 hidden_count 5|5 live 8|6 can_edit 8", S];
        }
      }
      class S extends v {
        constructor(e) {
          super(), this.id = "", this.repoId = "", this.gitRemoteOrigin = "", this.title = "", this.appliesWhen = "", this.content = "", this.kind = "", this.scopedPaths = [], this.status = "", this.importance = 0, s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["RepoLearnedRule|1 id 9|2 repo_id 9|3 git_remote_origin 9|4 title 9|5 applies_when 9|6 content 9|7 kind 9|8 item_class 9?|9 scoped_paths 9*|10 status 9|11 importance 5|12 would_promote_at #0|13 archived_at #0|14 archived_reason 9?|15 created_at #0|16 updated_at #0|17 source 9?", s.Timestamp];
        }
      }
      class k extends v {
        constructor(e) {
          super(), this.teamId = 0, this.id = "", s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["RemoveRepoLearnedRuleRequest|1 team_id 5|2 id 9"];
        }
      }
      class I extends v {
        constructor(e) {
          super(), s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["RemoveRepoLearnedRuleResponse"];
        }
      }
      class x extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", s.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class E extends x {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new E().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new E().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new E().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(E, e, t);
        }
        static $() {
          return ["SuspendTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
        }
      }
      class C extends x {
        constructor(e) {
          super(), s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new C().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new C().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new C().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(C, e, t);
        }
        static $() {
          return ["SuspendTeamServiceAccountResponse"];
        }
      }
      class T extends x {
        constructor(e) {
          super(), this.teamId = 0, this.serviceAccountId = "", s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new T().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new T().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new T().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(T, e, t);
        }
        static $() {
          return ["ResumeTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
        }
      }
      class P extends x {
        constructor(e) {
          super(), s.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new P().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new P().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new P().fromJsonString(e, t);
        }
        static equals(e, t) {
          return s.proto3.util.equals(P, e, t);
        }
        static $() {
          return ["ResumeTeamServiceAccountResponse"];
        }
      }