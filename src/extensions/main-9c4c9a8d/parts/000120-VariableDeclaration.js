const SelectedAgenticGitActionPullLocallyParams = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitActionPullLocallyParams", () => [{
      no: 1,
      name: "remote_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message agent.v1.SelectedAgenticGitAction
     */
    const SelectedAgenticGitAction = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedAgenticGitAction", () => [{
      no: 2,
      name: "commit_params",
      kind: "message",
      T: SelectedAgenticGitActionCommitParams,
      oneof: "params"
    }, {
      no: 6,
      name: "commit_and_push_params",
      kind: "message",
      T: SelectedAgenticGitActionCommitParams,
      oneof: "params"
    }, {
      no: 3,
      name: "push_params",
      kind: "message",
      T: SelectedAgenticGitActionPushParams,
      oneof: "params"
    }, {
      no: 7,
      name: "create_pr_params",
      kind: "message",
      T: SelectedAgenticGitActionPushParams,
      oneof: "params"
    }, {
      no: 8,
      name: "create_pr_with_changes_params",
      kind: "message",
      T: SelectedAgenticGitActionCommitParams,
      oneof: "params"
    }, {
      no: 4,
      name: "fix_merge_conflicts_params",
      kind: "message",
      T: SelectedAgenticGitActionFixMergeConflictsParams,
      oneof: "params"
    }, {
      no: 11,
      name: "babysit_pr_in_cloud_params",
      kind: "message",
      T: SelectedAgenticGitActionBabysitPrInCloudParams,
      oneof: "params"
    }, {
      no: 14,
      name: "apply_locally_params",
      kind: "message",
      T: SelectedAgenticGitActionPullLocallyParams,
      oneof: "params"
    }, {
      no: 15,
      name: "checkout_branch_params",
      kind: "message",
      T: SelectedAgenticGitActionPullLocallyParams,
      oneof: "params"
    }, {
      no: 12,
      name: "create_branch_and_commit_params",
      kind: "message",
      T: SelectedAgenticGitActionCommitParams,
      oneof: "params"
    }, {
      no: 13,
      name: "create_branch_commit_and_push_params",
      kind: "message",
      T: SelectedAgenticGitActionCommitParams,
      oneof: "params"
    }, {
      no: 16,
      name: "update_branch_params",
      kind: "message",
      T: SelectedAgenticGitActionUpdateBranchParams,
      oneof: "params"
    }, {
      no: 17,
      name: "create_branch_params",
      kind: "message",
      T: SelectedAgenticGitActionCreateBranchParams,
      oneof: "params"
    }, {
      no: 5,
      name: "branch_context",
      kind: "message",
      T: SelectedGitBranchContext,
      opt: true
    }, {
      no: 9,
      name: "path_to_template_file",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "path_to_template_dir",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message agent.v1.SelectedGitBranchContext
     */
    const SelectedGitBranchContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedGitBranchContext", () => [{
      no: 1,
      name: "current_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 2,
      name: "base_branch",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "agent_branch_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Container for selected context from the UI
     *
     * @generated from message agent.v1.SelectedContext
     */
    const SelectedContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.SelectedContext", () => [{
      no: 1,
      name: "selected_images",
      kind: "message",
      T: SelectedImage,
      repeated: true
    }, {
      no: 2,
      name: "invocation_context",
      kind: "message",
      T: InvocationContext,
      opt: true
    }, {
      no: 3,
      name: "extra_context",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 16,
      name: "extra_context_entries",
      kind: "message",
      T: ExtraContextEntry,
      repeated: true
    }, {
      no: 4,
      name: "files",
      kind: "message",
      T: SelectedFile,
      repeated: true
    }, {
      no: 5,
      name: "code_selections",
      kind: "message",
      T: SelectedCodeSelection,
      repeated: true
    }, {
      no: 6,
      name: "terminals",
      kind: "message",
      T: SelectedTerminal,
      repeated: true
    }, {
      no: 7,
      name: "terminal_selections",
      kind: "message",
      T: SelectedTerminalSelection,
      repeated: true
    }, {
      no: 8,
      name: "folders",
      kind: "message",
      T: SelectedFolder,
      repeated: true
    }, {
      no: 9,
      name: "external_links",
      kind: "message",
      T: SelectedExternalLink,
      repeated: true
    }, {
      no: 10,
      name: "cursor_rules",
      kind: "message",
      T: SelectedCursorRule,
      repeated: true
    }, {
      no: 18,
      name: "git_diff",
      kind: "message",
      T: SelectedGitDiff,
      opt: true
    }, {
      no: 11,
      name: "git_diff_from_branch_to_main",
      kind: "message",
      T: SelectedGitDiffFromBranchToMain,
      opt: true
    }, {
      no: 12,
      name: "cursor_commands",
      kind: "message",
      T: SelectedCursorCommand,
      repeated: true
    }, {
      no: 13,
      name: "documentations",
      kind: "message",
      T: SelectedDocumentation,
      repeated: true
    }, {
      no: 14,
      name: "ui_elements",
      kind: "message",
      T: SelectedUIElement,
      repeated: true
    }, {
      no: 15,
      name: "console_logs",
      kind: "message",
      T: SelectedConsoleLog,
      repeated: true
    }, {
      no: 17,
      name: "git_commits",
      kind: "message",
      T: SelectedGitCommit,
      repeated: true
    }, {
      no: 19,
      name: "past_chats",
      kind: "message",
      T: SelectedPastChat,
      repeated: true
    }, {
      no: 20,
      name: "git_pr_diff_selections",
      kind: "message",
      T: SelectedGitPRDiffSelection,
      repeated: true
    }, {
      no: 21,
      name: "selected_pull_requests",
      kind: "message",
      T: SelectedPullRequest,
      repeated: true
    }, {
      no: 22,
      name: "selected_subagents",
      kind: "message",
      T: SelectedSubagent,
      repeated: true
    }, {
      no: 23,
      name: "selected_videos",
      kind: "message",
      T: SelectedVideo,
      repeated: true
    }, {
      no: 24,
      name: "selected_browsers",
      kind: "message",
      T: SelectedBrowser,
      repeated: true
    }, {
      no: 25,
      name: "selected_documents",
      kind: "message",
      T: SelectedDocument,
      repeated: true
    }, {
      no: 26,
      name: "selected_skills",
      kind: "message",
      T: _agent_skills_pb_js__WEBPACK_IMPORTED_MODULE_4__.AgentSkill,
      repeated: true
    }, {
      no: 27,
      name: "recent_agents_context",
      kind: "message",
      T: RecentAgentsContext,
      opt: true
    }, {
      no: 34,
      name: "selected_agentic_git_action",
      kind: "message",
      T: SelectedAgenticGitAction,
      opt: true
    }]);

    /**
     * InvocationContext represents the context from the external app/integration that triggered this agent request.
     *
     * @generated from message agent.v1.InvocationContext
     */
    const InvocationContext = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext", () => [{
      no: 1,
      name: "slack_thread",
      kind: "message",
      T: InvocationContext_SlackThread,
      oneof: "data"
    }, {
      no: 2,
      name: "github_pr",
      kind: "message",
      T: InvocationContext_GithubPR,
      oneof: "data"
    }, {
      no: 3,
      name: "ide_state",
      kind: "message",
      T: InvocationContext_IdeState,
      oneof: "data"
    }, {
      no: 4,
      name: "microsoft_teams_thread",
      kind: "message",
      T: InvocationContext_MicrosoftTeamsThread,
      oneof: "data"
    }, {
      no: 10,
      name: "blob_id",
      kind: "scalar",
      T: 12 /* ScalarType.BYTES */,
      oneof: "data"
    }]);

    /**
     * @generated from message agent.v1.InvocationContext.SlackThread
     */
    const InvocationContext_SlackThread = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.SlackThread", () => [{
      no: 1,
      name: "thread",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "channel_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "channel_purpose",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "channel_topic",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "sender_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "sender_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "sender_type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "is_directly_addressed",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }], {
      localName: "InvocationContext_SlackThread"
    });

    /**
     * @generated from message agent.v1.InvocationContext.MicrosoftTeamsThread
     */
    const InvocationContext_MicrosoftTeamsThread = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.MicrosoftTeamsThread", () => [{
      no: 1,
      name: "thread",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "channel_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "team_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "channel_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "team_description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "InvocationContext_MicrosoftTeamsThread"
    });

    /**
     * @generated from message agent.v1.InvocationContext.GithubPR
     */
    const InvocationContext_GithubPR = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.GithubPR", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "comments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "ci_failures",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "code_tour_view",
      kind: "message",
      T: InvocationContext_GithubPR_CodeTourView,
      opt: true
    }], {
      localName: "InvocationContext_GithubPR"
    });

    /**
     * The PR page code tour view a message was sent from.
     *
     * @generated from message agent.v1.InvocationContext.GithubPR.CodeTourView
     */
    const InvocationContext_GithubPR_CodeTourView = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.GithubPR.CodeTourView", () => [{
      no: 1,
      name: "head_sha",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "current_revision_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "visible_section_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "visible_step_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "path_scope_prefix",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "InvocationContext_GithubPR_CodeTourView"
    });

    /**
     * @generated from message agent.v1.InvocationContext.IdeState
     */
    const InvocationContext_IdeState = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.IdeState", () => [{
      no: 1,
      name: "visible_files",
      kind: "message",
      T: InvocationContext_IdeState_File,
      repeated: true
    }, {
      no: 2,
      name: "recently_viewed_files",
      kind: "message",
      T: InvocationContext_IdeState_File,
      repeated: true
    }, {
      no: 3,
      name: "currently_viewed_prs",
      kind: "message",
      T: InvocationContext_IdeState_ViewedPullRequest,
      repeated: true
    }], {
      localName: "InvocationContext_IdeState"
    });

    /**
     * @generated from message agent.v1.InvocationContext.IdeState.File
     */
    const InvocationContext_IdeState_File = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.IdeState.File", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "cursor_position",
      kind: "message",
      T: InvocationContext_IdeState_File_CursorPosition,
      opt: true
    }, {
      no: 4,
      name: "total_lines",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 5,
      name: "active_command",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "InvocationContext_IdeState_File"
    });

    /**
     * @generated from message agent.v1.InvocationContext.IdeState.File.CursorPosition
     */
    const InvocationContext_IdeState_File_CursorPosition = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.IdeState.File.CursorPosition", () => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }], {
      localName: "InvocationContext_IdeState_File_CursorPosition"
    });

    /**
     * Information about a PR currently being viewed in a review editor
     *
     * @generated from message agent.v1.InvocationContext.IdeState.ViewedPullRequest
     */
    const InvocationContext_IdeState_ViewedPullRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("agent.v1.InvocationContext.IdeState.ViewedPullRequest", () => [{
      no: 1,
      name: "number",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "folder_path",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "summary_json",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }], {
      localName: "InvocationContext_IdeState_ViewedPullRequest"
    });