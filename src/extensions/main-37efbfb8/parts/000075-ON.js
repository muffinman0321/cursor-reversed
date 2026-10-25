ON = ws.makeMessageType("agent.v1.FetchCloudAgentDataArgs", () => [{
        no: 4,
        name: "bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "sources",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 7,
        name: "statuses",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 8,
        name: "include_team_wide",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "include_archived",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 12,
        name: "include_transcript",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "active_since",
        kind: "scalar",
        T: 9
      }]),
      MN = ws.makeMessageType("agent.v1.FetchCloudAgentDataResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: PN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: DN,
        oneof: "result"
      }]),
      PN = ws.makeMessageType("agent.v1.FetchCloudAgentDataSuccess", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "agent_count",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "written_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "unavailable_bc_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      DN = ws.makeMessageType("agent.v1.FetchCloudAgentDataError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      UN = ws.makeMessageType("agent.v1.FetchCloudAgentDataToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ON
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: MN
      }]),
      FN = ws.makeMessageType("agent.v1.SendToUserArgs", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      LN = ws.makeMessageType("agent.v1.SendToUserSuccess", []),
      xN = ws.makeMessageType("agent.v1.SendToUserError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      GN = ws.makeMessageType("agent.v1.SendToUserResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: LN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: xN,
        oneof: "result"
      }]),
      BN = ws.makeMessageType("agent.v1.SendToUserToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: FN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: GN
      }]),
      qN = ws.makeMessageType("agent.v1.PiTruncation", () => [{
        no: 1,
        name: "truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "truncated_by",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "total_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "output_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "output_bytes",
        kind: "scalar",
        T: 13
      }, {
        no: 6,
        name: "max_lines",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 7,
        name: "max_bytes",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 8,
        name: "first_line_exceeds_limit",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "last_line_partial",
        kind: "scalar",
        T: 8
      }]),
      VN = ws.makeMessageType("agent.v1.PiReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: WN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: HN
      }]),
      WN = ws.makeMessageType("agent.v1.PiReadToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      HN = ws.makeMessageType("agent.v1.PiReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: $N,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: KN,
        oneof: "result"
      }]),
      $N = ws.makeMessageType("agent.v1.PiReadToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }]),
      KN = ws.makeMessageType("agent.v1.PiReadToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      jN = ws.makeMessageType("agent.v1.PiBashToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: YN
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: JN
      }]),
      YN = ws.makeMessageType("agent.v1.PiBashToolArgs", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timeout",
        kind: "scalar",
        T: 1,
        opt: !0
      }]),
      JN = ws.makeMessageType("agent.v1.PiBashToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: zN,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: XN,
        oneof: "result"
      }]),
      zN = ws.makeMessageType("agent.v1.PiBashToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      XN = ws.makeMessageType("agent.v1.PiBashToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "full_output_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      QN = ws.makeMessageType("agent.v1.PiEditReplacement", () => [{
        no: 1,
        name: "old_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_text",
        kind: "scalar",
        T: 9
      }]),
      ZN = ws.makeMessageType("agent.v1.PiEditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: eC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: aC
      }]),
      eC = ws.makeMessageType("agent.v1.PiEditToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edits",
        kind: "message",
        T: QN,
        repeated: !0
      }]),
      aC = ws.makeMessageType("agent.v1.PiEditToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tC,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: sC,
        oneof: "result"
      }]),
      nC = ws.makeMessageType("agent.v1.PiEditToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "patch",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "first_changed_line",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      tC = ws.makeMessageType("agent.v1.PiEditToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      sC = ws.makeMessageType("agent.v1.PiEditToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      oC = ws.makeMessageType("agent.v1.PiWriteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: rC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: iC
      }]),
      rC = ws.makeMessageType("agent.v1.PiWriteToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]),
      iC = ws.makeMessageType("agent.v1.PiWriteToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: mC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: dC,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: lC,
        oneof: "result"
      }]),
      mC = ws.makeMessageType("agent.v1.PiWriteToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }]),
      dC = ws.makeMessageType("agent.v1.PiWriteToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      lC = ws.makeMessageType("agent.v1.PiWriteToolRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      pC = ws.makeMessageType("agent.v1.PiGrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: cC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: uC
      }]),
      cC = ws.makeMessageType("agent.v1.PiGrepToolArgs", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "glob",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "ignore_case",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "literal",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "context",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      uC = ws.makeMessageType("agent.v1.PiGrepToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: TC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: _C,
        oneof: "result"
      }]),
      TC = ws.makeMessageType("agent.v1.PiGrepToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "match_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 4,
        name: "lines_truncated",
        kind: "scalar",
        T: 8
      }]),
      _C = ws.makeMessageType("agent.v1.PiGrepToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      gC = ws.makeMessageType("agent.v1.PiFindToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: kC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: hC
      }]),
      kC = ws.makeMessageType("agent.v1.PiFindToolArgs", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      hC = ws.makeMessageType("agent.v1.PiFindToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: vC,
        oneof: "result"
      }]),
      fC = ws.makeMessageType("agent.v1.PiFindToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "result_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      vC = ws.makeMessageType("agent.v1.PiFindToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      EC = ws.makeMessageType("agent.v1.PiLsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: yC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: SC
      }]),
      yC = ws.makeMessageType("agent.v1.PiLsToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      SC = ws.makeMessageType("agent.v1.PiLsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: RC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: NC,
        oneof: "result"
      }]),
      RC = ws.makeMessageType("agent.v1.PiLsToolSuccess", () => [{
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "truncation",
        kind: "message",
        T: qN,
        opt: !0
      }, {
        no: 3,
        name: "entry_limit_reached",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      NC = ws.makeMessageType("agent.v1.PiLsToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      CC = ws.makeMessageType("agent.v1.ConnectScmArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "github",
        kind: "message",
        T: AC,
        oneof: "target"
      }, {
        no: 3,
        name: "gitlab",
        kind: "message",
        T: IC,
        oneof: "target"
      }, {
        no: 4,
        name: "bitbucket",
        kind: "message",
        T: bC,
        oneof: "target"
      }, {
        no: 5,
        name: "azure_devops",
        kind: "message",
        T: wC,
        oneof: "target"
      }, {
        no: 6,
        name: "reconnect",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 7,
        name: "repo_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "instance_host",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      IC = ws.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bC = ws.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      wC = ws.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
      AC = ws.makeMessageType("agent.v1.ConnectScmGithub", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: OC
      }, {
        no: 2,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      OC = ws.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
      }]),
      MC = ws.makeMessageType("agent.v1.ConnectScmResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: PC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: DC,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: UC,
        oneof: "result"
      }, {
        no: 4,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      PC = ws.makeMessageType("agent.v1.ConnectScmSuccess", []),
      DC = ws.makeMessageType("agent.v1.ConnectScmError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      UC = ws.makeMessageType("agent.v1.ConnectScmRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      FC = ws.makeMessageType("agent.v1.ConnectScmToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: CC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: MC
      }]),
      LC = ws.makeMessageType("agent.v1.ConnectScmRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: CC
      }]),
      xC = ws.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: GC,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: BC,
        oneof: "result"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: qC,
        oneof: "result"
      }]),
      GC = ws.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
        no: 1,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Approved"
      }),
      BC = ws.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "recorded_args",
        kind: "message",
        T: CC,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Rejected"
      }),
      qC = ws.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }], {
        localName: "ConnectScmRequestResponse_Failed"
      }),
      VC = ws.makeEnum("agent.v1.ConversationSearchSource", [{
        no: 0,
        name: "CONVERSATION_SEARCH_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CONVERSATION_SEARCH_SOURCE_LOCAL",
        localName: "LOCAL"
      }, {
        no: 2,
        name: "CONVERSATION_SEARCH_SOURCE_CLOUD_CACHE",
        localName: "CLOUD_CACHE"
      }]),
      WC = ws.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      HC = ws.makeMessageType("agent.v1.ConversationSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: $C,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: jC,
        oneof: "result"
      }]),
      $C = ws.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
        no: 1,
        name: "hits",
        kind: "message",
        T: KC,
        repeated: !0
      }, {
        no: 2,
        name: "truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "partial",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "rebuilding",
        kind: "scalar",
        T: 8
      }]),
      KC = ws.makeMessageType("agent.v1.ConversationSearchHit", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "source",
        kind: "enum",
        T: ws.getEnumType(VC)
      }, {
        no: 4,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "snippet",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      jC = ws.makeMessageType("agent.v1.ConversationSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      YC = ws.makeMessageType("agent.v1.SearchConversationsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: WC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: HC
      }]),
      JC = ws.makeEnum("agent.v1.GoalStatus", [{
        no: 0,
        name: "GOAL_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "GOAL_STATUS_ACTIVE",
        localName: "ACTIVE"
      }, {
        no: 2,
        name: "GOAL_STATUS_PAUSED",
        localName: "PAUSED"
      }, {
        no: 3,
        name: "GOAL_STATUS_COMPLETE",
        localName: "COMPLETE"
      }, {
        no: 4,
        name: "GOAL_STATUS_CLEARED",
        localName: "CLEARED"
      }]),
      zC = ws.makeMessageType("agent.v1.CreateGoalArgs", () => [{
        no: 1,
        name: "objective",
        kind: "scalar",
        T: 9
      }]),
      XC = ws.makeMessageType("agent.v1.CreateGoalSuccess", []),
      QC = ws.makeMessageType("agent.v1.GoalError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      ZC = ws.makeMessageType("agent.v1.CreateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: XC,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: QC,
        oneof: "result"
      }]),
      eI = ws.makeMessageType("agent.v1.CreateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: zC
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ZC
      }]),
      aI = ws.makeMessageType("agent.v1.UpdateGoalArgs", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(JC)
      }]),
      nI = ws.makeMessageType("agent.v1.UpdateGoalSuccess", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(JC)
      }]),
      tI = ws.makeMessageType("agent.v1.UpdateGoalResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: nI,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: QC,
        oneof: "result"
      }]),
      sI = ws.makeMessageType("agent.v1.UpdateGoalToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: aI
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: tI
      }])