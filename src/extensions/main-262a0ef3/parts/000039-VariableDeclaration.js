const wk = Da.makeMessageType("agent.v1.PrManagementResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Fk,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Lk,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Uk,
      oneof: "result"
    }, {
      no: 4,
      name: "registered",
      kind: "message",
      T: xk,
      oneof: "result"
    }, {
      no: 5,
      name: "needs_confirmation",
      kind: "message",
      T: Bk,
      oneof: "result"
    }]),
    Fk = Da.makeMessageType("agent.v1.PrManagementSuccess", () => [{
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
    Lk = Da.makeMessageType("agent.v1.PrManagementError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Uk = Da.makeMessageType("agent.v1.PrManagementRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    xk = Da.makeMessageType("agent.v1.PrManagementRegistered", () => [{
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
    Bk = Da.makeMessageType("agent.v1.PrManagementNeedsConfirmation", () => [{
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
  const Gk = Da.makeMessageType("agent.v1.McpAuthRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: qk,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Yk,
      oneof: "result"
    }]),
    qk = Da.makeMessageType("agent.v1.McpAuthRequestResponse.Approved", [], {
      localName: "McpAuthRequestResponse_Approved"
    }),
    Yk = Da.makeMessageType("agent.v1.McpAuthRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "McpAuthRequestResponse_Rejected"
    });
  const Vk = Da.makeMessageType("agent.v1.ReplaceEnvSuccess", () => [{
      no: 1,
      name: "setup_logs",
      kind: "scalar",
      T: 9
    }]),
    Jk = Da.makeMessageType("agent.v1.ReplaceEnvFailure", () => [{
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
    Kk = Da.makeMessageType("agent.v1.ReplaceEnvResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Vk,
      oneof: "result"
    }, {
      no: 2,
      name: "failure",
      kind: "message",
      T: Jk,
      oneof: "result"
    }]);
  const jk = Da.makeMessageType("agent.v1.PiTruncation", () => [{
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
  const Hk = Da.makeMessageType("agent.v1.PiEditReplacement", () => [{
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
  const Wk = Da.makeMessageType("agent.v1.ConnectScmArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "github",
      kind: "message",
      T: Qk,
      oneof: "target"
    }, {
      no: 3,
      name: "gitlab",
      kind: "message",
      T: Xk,
      oneof: "target"
    }, {
      no: 4,
      name: "bitbucket",
      kind: "message",
      T: $k,
      oneof: "target"
    }, {
      no: 5,
      name: "azure_devops",
      kind: "message",
      T: zk,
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
    Xk = Da.makeMessageType("agent.v1.ConnectScmGitlab", () => [{
      no: 1,
      name: "instance_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $k = Da.makeMessageType("agent.v1.ConnectScmBitbucket", () => [{
      no: 1,
      name: "instance_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    zk = Da.makeMessageType("agent.v1.ConnectScmAzureDevops", []),
    Qk = Da.makeMessageType("agent.v1.ConnectScmGithub", () => [{
      no: 1,
      name: "repository",
      kind: "message",
      T: Zk
    }, {
      no: 2,
      name: "ghe_application",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Zk = Da.makeMessageType("agent.v1.ConnectScmGithubRepository", () => [{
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
    eg = Da.makeMessageType("agent.v1.ConnectScmRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: ng,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: ag,
      oneof: "result"
    }, {
      no: 3,
      name: "failed",
      kind: "message",
      T: sg,
      oneof: "result"
    }]),
    ng = Da.makeMessageType("agent.v1.ConnectScmRequestResponse.Approved", () => [{
      no: 1,
      name: "scm_target",
      kind: "scalar",
      T: 9,
      opt: !0
    }], {
      localName: "ConnectScmRequestResponse_Approved"
    }),
    ag = Da.makeMessageType("agent.v1.ConnectScmRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "recorded_args",
      kind: "message",
      T: Wk,
      opt: !0
    }], {
      localName: "ConnectScmRequestResponse_Rejected"
    }),
    sg = Da.makeMessageType("agent.v1.ConnectScmRequestResponse.Failed", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }], {
      localName: "ConnectScmRequestResponse_Failed"
    }),
    og = Da.makeEnum("agent.v1.ConversationSearchSource", [{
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
    tg = Da.makeMessageType("agent.v1.ConversationSearchArgs", () => [{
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
    rg = Da.makeMessageType("agent.v1.ConversationSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ig,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: lg,
      oneof: "result"
    }]),
    ig = Da.makeMessageType("agent.v1.ConversationSearchSuccess", () => [{
      no: 1,
      name: "hits",
      kind: "message",
      T: mg,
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
    mg = Da.makeMessageType("agent.v1.ConversationSearchHit", () => [{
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
      T: Da.getEnumType(og)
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
    lg = Da.makeMessageType("agent.v1.ConversationSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]);
  const dg = Da.makeEnum("agent.v1.PackageType", [{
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
    cg = Da.makeMessageType("agent.v1.RepositoryIndexingInfo", () => [{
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
  const Tg = Da.makeMessageType("agent.v1.AgentSkill", () => [{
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
    pg = Da.makeMessageType("agent.v1.SystemPromptSpec", () => [{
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