var __protoPackage121, __protoMessage3117, UnifyEligibilityReason, UnifyPendingMergeState, IndividualUnifyEligibilitySubject, GetUnifyEligibilityRequest, GetUnifyEligibilityResponse, UnifyPendingMerge;
var init_unify_eligibility_pb = __esm({
  "../proto/dist/generated/aiserver/v1/unify_eligibility_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage121 = "aiserver.v1.";
    __protoMessage3117 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage121;
      }
    };
    UnifyEligibilityReason = enumType2(proto3, __protoPackage121, "UnifyEligibilityReason", [[0, "UNSPECIFIED"], [1, "BLOCKLISTED"], [2, "ENTERPRISE"], [3, "REQUEST_BASED_PRICING"], [4, "OUTSTANDING_INVOICE"], [5, "STRIPE_CREDIT_BALANCE"], [7, "UNSAFE_SUBSCRIPTION_STATUS"], [8, "ALIPAY_PAYMENT_METHOD"]], 1);
    UnifyPendingMergeState = enumType2(proto3, __protoPackage121, "UnifyPendingMergeState", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "DELAYED"]], 1);
    IndividualUnifyEligibilitySubject = class _IndividualUnifyEligibilitySubject extends __protoMessage3117 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IndividualUnifyEligibilitySubject().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IndividualUnifyEligibilitySubject().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IndividualUnifyEligibilitySubject().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IndividualUnifyEligibilitySubject, a, b2);
      }
      static $() {
        return ["IndividualUnifyEligibilitySubject"];
      }
    };
    GetUnifyEligibilityRequest = class _GetUnifyEligibilityRequest extends __protoMessage3117 {
      constructor(data) {
        super();
        this.subject = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnifyEligibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnifyEligibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnifyEligibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnifyEligibilityRequest, a, b2);
      }
      static $() {
        return ["GetUnifyEligibilityRequest|1 individual #0 subject|2 cursor_team_id 5 subject", IndividualUnifyEligibilitySubject];
      }
    };
    GetUnifyEligibilityResponse = class _GetUnifyEligibilityResponse extends __protoMessage3117 {
      constructor(data) {
        super();
        this.eligible = false;
        this.reason = UnifyEligibilityReason.UNSPECIFIED;
        this.userFacingMessage = "";
        this.reasons = [];
        this.canOptInToNewPricing = false;
        this.outstandingInvoiceUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetUnifyEligibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetUnifyEligibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetUnifyEligibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUnifyEligibilityResponse, a, b2);
      }
      static $() {
        return ["GetUnifyEligibilityResponse|1 eligible 8|2 reason #0|3 user_facing_message 9|4 reasons #0*|5 can_opt_in_to_new_pricing 8|7 outstanding_invoice_url 9|8 pending_merge #1?", UnifyEligibilityReason, UnifyPendingMerge];
      }
    };
    UnifyPendingMerge = class _UnifyPendingMerge extends __protoMessage3117 {
      constructor(data) {
        super();
        this.state = UnifyPendingMergeState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnifyPendingMerge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnifyPendingMerge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnifyPendingMerge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnifyPendingMerge, a, b2);
      }
      static $() {
        return ["UnifyPendingMerge|1 state #0", UnifyPendingMergeState];
      }
    };
  }
});
var __protoPackage122, __protoMessage3118, SubjectScore, ProjectionScoreSet, GetProjectionSnapshotRequest, GetProjectionSnapshotResponse;
var init_usage_signals_pb = __esm({
  "../proto/dist/generated/aiserver/v1/usage_signals_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage122 = "aiserver.v1.";
    __protoMessage3118 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage122;
      }
    };
    SubjectScore = class _SubjectScore extends __protoMessage3118 {
      constructor(data) {
        super();
        this.subjectKey = "";
        this.score = 0;
        this.sampleCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubjectScore().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubjectScore().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubjectScore().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubjectScore, a, b2);
      }
      static $() {
        return ["SubjectScore|1 subject_key 9|2 score 1|3 sample_count 1"];
      }
    };
    ProjectionScoreSet = class _ProjectionScoreSet extends __protoMessage3118 {
      constructor(data) {
        super();
        this.sourceWatermarkMs = protoInt64.zero;
        this.generatedAtMs = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.scores = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectionScoreSet().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectionScoreSet().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectionScoreSet().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectionScoreSet, a, b2);
      }
      static $() {
        return ["ProjectionScoreSet|1 source_watermark_ms 3|2 generated_at_ms 3|3 expires_at_ms 3|4 scores #0*", SubjectScore];
      }
    };
    GetProjectionSnapshotRequest = class _GetProjectionSnapshotRequest extends __protoMessage3118 {
      constructor(data) {
        super();
        this.policyId = "";
        this.knownSnapshotVersion = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectionSnapshotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectionSnapshotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectionSnapshotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectionSnapshotRequest, a, b2);
      }
      static $() {
        return ["GetProjectionSnapshotRequest|1 policy_id 9|2 known_snapshot_version 4"];
      }
    };
    GetProjectionSnapshotResponse = class _GetProjectionSnapshotResponse extends __protoMessage3118 {
      constructor(data) {
        super();
        this.policyId = "";
        this.policyVersion = 0;
        this.snapshotVersion = protoInt64.zero;
        this.notModified = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectionSnapshotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectionSnapshotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectionSnapshotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectionSnapshotResponse, a, b2);
      }
      static $() {
        return ["GetProjectionSnapshotResponse|1 policy_id 9|2 policy_version 13|3 snapshot_version 4|4 team #0|5 not_modified 8", ProjectionScoreSet];
      }
    };
  }
});
var __protoPackage123, __protoMessage3119, ListRepoLearnedRulesRequest, ListRepoLearnedRulesResponse, RepoLearnedRule, RemoveRepoLearnedRuleRequest, RemoveRepoLearnedRuleResponse;
var init_learned_rules_pb = __esm({
  "../proto/dist/generated/aiserver/v1/learned_rules_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage123 = "aiserver.v1.";
    __protoMessage3119 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage123;
      }
    };
    ListRepoLearnedRulesRequest = class _ListRepoLearnedRulesRequest extends __protoMessage3119 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListRepoLearnedRulesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListRepoLearnedRulesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListRepoLearnedRulesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListRepoLearnedRulesRequest, a, b2);
      }
      static $() {
        return ["ListRepoLearnedRulesRequest|1 team_id 5"];
      }
    };
    ListRepoLearnedRulesResponse = class _ListRepoLearnedRulesResponse extends __protoMessage3119 {
      constructor(data) {
        super();
        this.enabled = false;
        this.items = [];
        this.truncated = false;
        this.hiddenCount = 0;
        this.live = false;
        this.canEdit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListRepoLearnedRulesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListRepoLearnedRulesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListRepoLearnedRulesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListRepoLearnedRulesResponse, a, b2);
      }
      static $() {
        return ["ListRepoLearnedRulesResponse|1 enabled 8|2 items #0*|3 truncated 8|4 hidden_count 5|5 live 8|6 can_edit 8", RepoLearnedRule];
      }
    };
    RepoLearnedRule = class _RepoLearnedRule extends __protoMessage3119 {
      constructor(data) {
        super();
        this.id = "";
        this.repoId = "";
        this.gitRemoteOrigin = "";
        this.title = "";
        this.appliesWhen = "";
        this.content = "";
        this.kind = "";
        this.scopedPaths = [];
        this.status = "";
        this.importance = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepoLearnedRule().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepoLearnedRule().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepoLearnedRule().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoLearnedRule, a, b2);
      }
      static $() {
        return ["RepoLearnedRule|1 id 9|2 repo_id 9|3 git_remote_origin 9|4 title 9|5 applies_when 9|6 content 9|7 kind 9|8 item_class 9?|9 scoped_paths 9*|10 status 9|11 importance 5|12 would_promote_at #0|13 archived_at #0|14 archived_reason 9?|15 created_at #0|16 updated_at #0|17 source 9?", Timestamp];
      }
    };
    RemoveRepoLearnedRuleRequest = class _RemoveRepoLearnedRuleRequest extends __protoMessage3119 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepoLearnedRuleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepoLearnedRuleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepoLearnedRuleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepoLearnedRuleRequest, a, b2);
      }
      static $() {
        return ["RemoveRepoLearnedRuleRequest|1 team_id 5|2 id 9"];
      }
    };
    RemoveRepoLearnedRuleResponse = class _RemoveRepoLearnedRuleResponse extends __protoMessage3119 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveRepoLearnedRuleResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveRepoLearnedRuleResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveRepoLearnedRuleResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveRepoLearnedRuleResponse, a, b2);
      }
      static $() {
        return ["RemoveRepoLearnedRuleResponse"];
      }
    };
  }
});
var __protoPackage124, __protoMessage3120, SuspendTeamServiceAccountRequest, SuspendTeamServiceAccountResponse, ResumeTeamServiceAccountRequest, ResumeTeamServiceAccountResponse;
var init_service_account_suspension_pb = __esm({
  "../proto/dist/generated/aiserver/v1/service_account_suspension_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage124 = "aiserver.v1.";
    __protoMessage3120 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage124;
      }
    };
    SuspendTeamServiceAccountRequest = class _SuspendTeamServiceAccountRequest extends __protoMessage3120 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuspendTeamServiceAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuspendTeamServiceAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuspendTeamServiceAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuspendTeamServiceAccountRequest, a, b2);
      }
      static $() {
        return ["SuspendTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    };
    SuspendTeamServiceAccountResponse = class _SuspendTeamServiceAccountResponse extends __protoMessage3120 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuspendTeamServiceAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuspendTeamServiceAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuspendTeamServiceAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuspendTeamServiceAccountResponse, a, b2);
      }
      static $() {
        return ["SuspendTeamServiceAccountResponse"];
      }
    };
    ResumeTeamServiceAccountRequest = class _ResumeTeamServiceAccountRequest extends __protoMessage3120 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.serviceAccountId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeTeamServiceAccountRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeTeamServiceAccountRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeTeamServiceAccountRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeTeamServiceAccountRequest, a, b2);
      }
      static $() {
        return ["ResumeTeamServiceAccountRequest|1 team_id 5|2 service_account_id 9"];
      }
    };
    ResumeTeamServiceAccountResponse = class _ResumeTeamServiceAccountResponse extends __protoMessage3120 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResumeTeamServiceAccountResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResumeTeamServiceAccountResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResumeTeamServiceAccountResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeTeamServiceAccountResponse, a, b2);
      }
      static $() {
        return ["ResumeTeamServiceAccountResponse"];
      }
    };
  }
});
var DashboardService;