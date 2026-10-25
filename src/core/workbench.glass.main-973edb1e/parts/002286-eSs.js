eSs = L({
    "scm_connectweb.js"() {
      "use strict";

      E(), BJr(), hr(), j3i = {
        typeName: "aiserver.v1.SCMService",
        methods: {
          getPullRequest: {
            name: "GetPullRequest",
            I: iVa,
            O: rVa,
            kind: Se.Unary
          },
          getPrAgentContext: {
            name: "GetPrAgentContext",
            I: $Om,
            O: qOm,
            kind: Se.Unary
          },
          getPullRequestStack: {
            name: "GetPullRequestStack",
            I: zOm,
            O: VOm,
            kind: Se.Unary
          },
          batchGetPullRequests: {
            name: "BatchGetPullRequests",
            I: QOm,
            O: ZOm,
            kind: Se.Unary
          },
          batchGetPullRequestStatus: {
            name: "BatchGetPullRequestStatus",
            I: JOm,
            O: e6m,
            kind: Se.Unary
          },
          getPullRequestDiff: {
            name: "GetPullRequestDiff",
            I: LJr,
            O: dVa,
            kind: Se.Unary
          },
          streamPullRequestDiff: {
            name: "StreamPullRequestDiff",
            I: LJr,
            O: m6m,
            kind: Se.ServerStreaming
          },
          getPullRequestFileContents: {
            name: "GetPullRequestFileContents",
            I: s6m,
            O: o6m,
            kind: Se.Unary
          },
          getPullRequestChecks: {
            name: "GetPullRequestChecks",
            I: aVa,
            O: lVa,
            kind: Se.Unary
          },
          getSCMPullRequestCommits: {
            name: "GetSCMPullRequestCommits",
            I: cVa,
            O: uVa,
            kind: Se.Unary
          },
          getSCMPullRequestTimelineEvents: {
            name: "GetSCMPullRequestTimelineEvents",
            I: u6m,
            O: d6m,
            kind: Se.Unary
          },
          internalGetPullRequest: {
            name: "InternalGetPullRequest",
            I: iVa,
            O: rVa,
            kind: Se.Unary
          },
          internalGetPullRequestDiff: {
            name: "InternalGetPullRequestDiff",
            I: LJr,
            O: dVa,
            kind: Se.Unary
          },
          internalGetPullRequestChecks: {
            name: "InternalGetPullRequestChecks",
            I: aVa,
            O: lVa,
            kind: Se.Unary
          },
          internalGetSCMPullRequestCommits: {
            name: "InternalGetSCMPullRequestCommits",
            I: cVa,
            O: uVa,
            kind: Se.Unary
          },
          getPullRequestCheckLogExcerpt: {
            name: "GetPullRequestCheckLogExcerpt",
            I: W6m,
            O: Q6m,
            kind: Se.Unary
          },
          getBranchComparison: {
            name: "GetBranchComparison",
            I: b6m,
            O: y6m,
            kind: Se.Unary
          },
          getPullRequestForBranch: {
            name: "GetPullRequestForBranch",
            I: S6m,
            O: k6m,
            kind: Se.Unary
          },
          batchGetPullRequestForBranch: {
            name: "BatchGetPullRequestForBranch",
            I: C6m,
            O: E6m,
            kind: Se.Unary
          },
          mergePullRequest: {
            name: "MergePullRequest",
            I: I6m,
            O: x6m,
            kind: Se.Unary
          },
          updatePullRequestTitle: {
            name: "UpdatePullRequestTitle",
            I: A6m,
            O: R6m,
            kind: Se.Unary
          },
          makePullRequestReady: {
            name: "MakePullRequestReady",
            I: P6m,
            O: M6m,
            kind: Se.Unary
          },
          closePullRequest: {
            name: "ClosePullRequest",
            I: D6m,
            O: N6m,
            kind: Se.Unary
          },
          reopenPullRequest: {
            name: "ReopenPullRequest",
            I: L6m,
            O: O6m,
            kind: Se.Unary
          },
          enablePullRequestAutoMerge: {
            name: "EnablePullRequestAutoMerge",
            I: F6m,
            O: B6m,
            kind: Se.Unary
          },
          disablePullRequestAutoMerge: {
            name: "DisablePullRequestAutoMerge",
            I: U6m,
            O: j6m,
            kind: Se.Unary
          },
          removePullRequestFromMergeQueue: {
            name: "RemovePullRequestFromMergeQueue",
            I: $6m,
            O: H6m,
            kind: Se.Unary
          },
          getPullRequestCodeowners: {
            name: "GetPullRequestCodeowners",
            I: G6m,
            O: z6m,
            kind: Se.Unary
          },
          streamPullRequestUpdates: {
            name: "StreamPullRequestUpdates",
            I: V6m,
            O: X6m,
            kind: Se.ServerStreaming
          }
        }
      };
    }
  }),
  sQt