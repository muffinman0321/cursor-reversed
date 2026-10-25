const yR = Uu.makeMessageType("agent.v1.AskQuestionAsync", () => [{
        no: 1,
        name: "interaction_id",
        kind: "scalar",
        T: 9
      }]),
      ER = Uu.makeMessageType("agent.v1.AskQuestionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: SR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: IR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: RR,
        oneof: "result"
      }, {
        no: 4,
        name: "async",
        kind: "message",
        T: yR,
        oneof: "result"
      }]),
      SR = Uu.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
        no: 1,
        name: "answers",
        kind: "message",
        T: NR,
        repeated: !0
      }]),
      NR = Uu.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
        no: 1,
        name: "question_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "selected_option_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "freeform_text",
        kind: "scalar",
        T: 9
      }], {
        localName: "AskQuestionSuccess_Answer"
      }),
      IR = Uu.makeMessageType("agent.v1.AskQuestionError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]),
      RR = Uu.makeMessageType("agent.v1.AskQuestionRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      wR = Uu.makeMessageType("agent.v1.FetchArgs", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]),
      bR = Uu.makeMessageType("agent.v1.FetchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: CR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: OR,
        oneof: "result"
      }]),
      CR = Uu.makeMessageType("agent.v1.FetchSuccess", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status_code",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "content_type",
        kind: "scalar",
        T: 9
      }]),
      OR = Uu.makeMessageType("agent.v1.FetchError", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    const MR = Uu.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: PR,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: AR,
        oneof: "result"
      }]),
      PR = Uu.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
        localName: "SwitchModeRequestResponse_Approved"
      }),
      AR = Uu.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "SwitchModeRequestResponse_Rejected"
      });
    const DR = Uu.makeMessageType("agent.v1.SetupVmEnvironmentResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xR,
        oneof: "result"
      }]),
      xR = Uu.makeMessageType("agent.v1.SetupVmEnvironmentSuccess", []);
    const UR = Uu.makeMessageType("agent.v1.WebFetchRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: FR,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: LR,
        oneof: "result"
      }]),
      FR = Uu.makeMessageType("agent.v1.WebFetchRequestResponse.Approved", [], {
        localName: "WebFetchRequestResponse_Approved"
      }),
      LR = Uu.makeMessageType("agent.v1.WebFetchRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "WebFetchRequestResponse_Rejected"
      });
    const BR = Uu.makeMessageType("agent.v1.PrManagementResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: GR,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qR,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: jR,
        oneof: "result"
      }, {
        no: 4,
        name: "registered",
        kind: "message",
        T: $R,
        oneof: "result"
      }, {
        no: 5,
        name: "needs_confirmation",
        kind: "message",
        T: YR,
        oneof: "result"
      }]),
      GR = Uu.makeMessageType("agent.v1.PrManagementSuccess", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pr_number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }]),
      qR = Uu.makeMessageType("agent.v1.PrManagementError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      jR = Uu.makeMessageType("agent.v1.PrManagementRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      $R = Uu.makeMessageType("agent.v1.PrManagementRegistered", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "body",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "draft",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }]),
      YR = Uu.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "discovered_pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "discovered_pr_number",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "discovered_pr_title",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }]);
    const VR = Uu.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: JR,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: KR,
        oneof: "result"
      }]),
      JR = Uu.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
        localName: "McpAuthRequestResponse_Approved"
      }),
      KR = Uu.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "McpAuthRequestResponse_Rejected"
      });
    const WR = Uu.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
        no: 1,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]),
      HR = Uu.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "setup_logs",
        kind: "scalar",
        T: 9
      }]),
      zR = Uu.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: WR,
        oneof: "result"
      }, {
        no: 2,
        name: "failure",
        kind: "message",
        T: HR,
        oneof: "result"
      }]);
    const ZR = Uu.makeMessageType("agent.v1.PiTruncation", () => [{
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
    }]);
    const XR = Uu.makeMessageType("agent.v1.PiEditReplacement", () => [{
      no: 1,
      name: "old_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "new_text",
      kind: "scalar",
      T: 9
    }]);
    const QR = Uu.makeMessageType("agent.v1.ConnectScmArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "github",
        kind: "message",
        T: tw,
        oneof: "target"
      }, {
        no: 3,
        name: "gitlab",
        kind: "message",
        T: ew,
        oneof: "target"
      }, {
        no: 4,
        name: "bitbucket",
        kind: "message",
        T: nw,
        oneof: "target"
      }, {
        no: 5,
        name: "azure_devops",
        kind: "message",
        T: aw,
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
      ew = Uu.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      nw = Uu.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      aw = Uu.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
      tw = Uu.makeMessageType("agent.v1.ConnectScmGithub", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: sw
      }, {
        no: 2,
        name: "ghe_application",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      sw = Uu.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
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
      ow = Uu.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: rw,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: iw,
        oneof: "result"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: mw,
        oneof: "result"
      }]),
      rw = Uu.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
        no: 1,
        name: "scm_target",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Approved"
      }),
      iw = Uu.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "recorded_args",
        kind: "message",
        T: QR,
        opt: !0
      }], {
        localName: "ConnectScmRequestResponse_Rejected"
      }),
      mw = Uu.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }], {
        localName: "ConnectScmRequestResponse_Failed"
      }),
      lw = Uu.makeEnum("agent.v1.ConversationSearchSource", [{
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
      cw = Uu.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
      dw = Uu.makeMessageType("agent.v1.ConversationSearchResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: uw,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Tw,
        oneof: "result"
      }]),
      uw = Uu.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
        no: 1,
        name: "hits",
        kind: "message",
        T: pw,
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
      pw = Uu.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
        T: Uu.getEnumType(lw)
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
      Tw = Uu.makeMessageType("agent.v1.ConversationSearchError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    const _w = Uu.makeEnum("agent.v1.PackageType", [{
        no: 0,
        name: "PACKAGE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PACKAGE_TYPE_CURSOR_PROJECT",
        localName: "CURSOR_PROJECT"
      }, {
        no: 2,
        name: "PACKAGE_TYPE_CURSOR_PERSONAL",
        localName: "CURSOR_PERSONAL"
      }, {
        no: 3,
        name: "PACKAGE_TYPE_CLAUDE_SKILL",
        localName: "CLAUDE_SKILL"
      }, {
        no: 4,
        name: "PACKAGE_TYPE_CLAUDE_PLUGIN",
        localName: "CLAUDE_PLUGIN"
      }]),
      gw = Uu.makeMessageType("agent.v1.RepositoryIndexingInfo", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "remote_urls",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "remote_names",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "is_tracked",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "is_local",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "orthogonal_transform_seed",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 9,
        name: "workspace_uri",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
      }]);
    const kw = Uu.makeMessageType("agent.v1.AgentSkill", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "disabled_environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 7,
        name: "git_remote_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "disable_model_invocation",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "scoped_to",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 15,
        name: "argument_hint",
        kind: "scalar",
        T: 9
      }, {
        no: 16,
        name: "disable_user_invocation",
        kind: "scalar",
        T: 8
      }]),
      fw = Uu.makeMessageType("agent.v1.SystemPromptSpec", () => [{
        no: 1,
        name: "replace",
        kind: "scalar",
        T: 9,
        oneof: "spec"
      }, {
        no: 2,
        name: "append",
        kind: "scalar",
        T: 9,
        oneof: "spec"
      }]);