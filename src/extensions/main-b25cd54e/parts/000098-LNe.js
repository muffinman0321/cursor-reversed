LNe = require("vscode"),
    GNe = require("node:child_process"),
    wNe = require("node:fs"),
    FNe = require("node:os"),
    BNe = require("node:path"),
    qNe = $e.makeEnum("aiserver.v1.UnifyEligibilityReason", [{
      no: 0,
      name: "UNIFY_ELIGIBILITY_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "UNIFY_ELIGIBILITY_REASON_BLOCKLISTED",
      localName: "BLOCKLISTED"
    }, {
      no: 2,
      name: "UNIFY_ELIGIBILITY_REASON_ENTERPRISE",
      localName: "ENTERPRISE"
    }, {
      no: 3,
      name: "UNIFY_ELIGIBILITY_REASON_REQUEST_BASED_PRICING",
      localName: "REQUEST_BASED_PRICING"
    }, {
      no: 4,
      name: "UNIFY_ELIGIBILITY_REASON_OUTSTANDING_INVOICE",
      localName: "OUTSTANDING_INVOICE"
    }, {
      no: 5,
      name: "UNIFY_ELIGIBILITY_REASON_STRIPE_CREDIT_BALANCE",
      localName: "STRIPE_CREDIT_BALANCE"
    }, {
      no: 7,
      name: "UNIFY_ELIGIBILITY_REASON_UNSAFE_SUBSCRIPTION_STATUS",
      localName: "UNSAFE_SUBSCRIPTION_STATUS"
    }, {
      no: 8,
      name: "UNIFY_ELIGIBILITY_REASON_ALIPAY_PAYMENT_METHOD",
      localName: "ALIPAY_PAYMENT_METHOD"
    }]),
    xNe = $e.makeEnum("aiserver.v1.UnifyPendingMergeState", [{
      no: 0,
      name: "UNIFY_PENDING_MERGE_STATE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "UNIFY_PENDING_MERGE_STATE_IN_PROGRESS",
      localName: "IN_PROGRESS"
    }, {
      no: 2,
      name: "UNIFY_PENDING_MERGE_STATE_DELAYED",
      localName: "DELAYED"
    }]),
    VNe = $e.makeMessageType("aiserver.v1.IndividualUnifyEligibilitySubject", []),
    KNe = $e.makeMessageType("aiserver.v1.GetUnifyEligibilityRequest", () => [{
      no: 1,
      name: "individual",
      kind: "message",
      T: VNe,
      oneof: "subject"
    }, {
      no: 2,
      name: "cursor_team_id",
      kind: "scalar",
      T: 5,
      oneof: "subject"
    }]),
    YNe = $e.makeMessageType("aiserver.v1.GetUnifyEligibilityResponse", () => [{
      no: 1,
      name: "eligible",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "reason",
      kind: "enum",
      T: $e.getEnumType(qNe)
    }, {
      no: 3,
      name: "user_facing_message",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "reasons",
      kind: "enum",
      T: $e.getEnumType(qNe),
      repeated: !0
    }, {
      no: 5,
      name: "can_opt_in_to_new_pricing",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "outstanding_invoice_url",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "pending_merge",
      kind: "message",
      T: jNe,
      opt: !0
    }]),
    jNe = $e.makeMessageType("aiserver.v1.UnifyPendingMerge", () => [{
      no: 1,
      name: "state",
      kind: "enum",
      T: $e.getEnumType(xNe)
    }]),
    WNe = $e.makeMessageType("aiserver.v1.SubjectScore", () => [{
      no: 1,
      name: "subject_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "sample_count",
      kind: "scalar",
      T: 1
    }]),
    HNe = $e.makeMessageType("aiserver.v1.ProjectionScoreSet", () => [{
      no: 1,
      name: "source_watermark_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "generated_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "scores",
      kind: "message",
      T: WNe,
      repeated: !0
    }]),
    JNe = $e.makeMessageType("aiserver.v1.GetProjectionSnapshotRequest", () => [{
      no: 1,
      name: "policy_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "known_snapshot_version",
      kind: "scalar",
      T: 4
    }]),
    zNe = $e.makeMessageType("aiserver.v1.GetProjectionSnapshotResponse", () => [{
      no: 1,
      name: "policy_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "policy_version",
      kind: "scalar",
      T: 13
    }, {
      no: 3,
      name: "snapshot_version",
      kind: "scalar",
      T: 4
    }, {
      no: 4,
      name: "team",
      kind: "message",
      T: HNe
    }, {
      no: 5,
      name: "not_modified",
      kind: "scalar",
      T: 8
    }]),
    XNe = $e.makeMessageType("aiserver.v1.ListRepoLearnedRulesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }]),
    $Ne = $e.makeMessageType("aiserver.v1.ListRepoLearnedRulesResponse", () => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "items",
      kind: "message",
      T: QNe,
      repeated: !0
    }, {
      no: 3,
      name: "truncated",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "hidden_count",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "live",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "can_edit",
      kind: "scalar",
      T: 8
    }]),
    QNe = $e.makeMessageType("aiserver.v1.RepoLearnedRule", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "git_remote_origin",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "applies_when",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "item_class",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 9,
      name: "scoped_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 10,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "importance",
      kind: "scalar",
      T: 5
    }, {
      no: 12,
      name: "would_promote_at",
      kind: "message",
      T: Mn
    }, {
      no: 13,
      name: "archived_at",
      kind: "message",
      T: Mn
    }, {
      no: 14,
      name: "archived_reason",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 15,
      name: "created_at",
      kind: "message",
      T: Mn
    }, {
      no: 16,
      name: "updated_at",
      kind: "message",
      T: Mn
    }, {
      no: 17,
      name: "source",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    ZNe = $e.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9
    }]),
    efe = $e.makeMessageType("aiserver.v1.RemoveRepoLearnedRuleResponse", []),
    afe = $e.makeMessageType("aiserver.v1.SuspendTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }]),
    nfe = $e.makeMessageType("aiserver.v1.SuspendTeamServiceAccountResponse", []),
    sfe = $e.makeMessageType("aiserver.v1.ResumeTeamServiceAccountRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "service_account_id",
      kind: "scalar",
      T: 9
    }]),
    ofe = $e.makeMessageType("aiserver.v1.ResumeTeamServiceAccountResponse", [])