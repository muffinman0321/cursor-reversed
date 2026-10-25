Oc = ws.makeMessageType("aiserver.v1.RepoHistorySyncCompleteRequest.SyncedHistory", () => [{
        no: 1,
        name: "history_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(Ac)
      }, {
        no: 3,
        name: "last_indexed_commit",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "last_indexed_commit_secret",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "last_indexed_commit_generation",
        kind: "scalar",
        T: 13,
        opt: !0
      }], {
        localName: "RepoHistorySyncCompleteRequest_SyncedHistory"
      }),
      Mc = ws.makeMessageType("aiserver.v1.RepoHistorySyncCompleteResponse", []),
      Pc = ws.makeMessageType("aiserver.v1.SearchPRHistoryRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }, {
        no: 2,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "top_k",
        kind: "scalar",
        T: 5
      }]),
      Dc = ws.makeMessageType("aiserver.v1.PRDiffChunkPointer", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line_number_zero_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line_number_zero_indexed_exclusive",
        kind: "scalar",
        T: 5
      }]),
      Uc = ws.makeMessageType("aiserver.v1.SearchPRHistoryResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: Fc,
        repeated: !0
      }, {
        no: 2,
        name: "git_height",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      Fc = ws.makeMessageType("aiserver.v1.SearchPRHistoryResponse.PRSearchResult", () => [{
        no: 1,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
      }, {
        no: 3,
        name: "diff_chunks",
        kind: "message",
        T: Dc,
        repeated: !0
      }, {
        no: 4,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "pr_number",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 7,
        name: "author",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "date",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "changed_files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "SearchPRHistoryResponse_PRSearchResult"
      }),
      Lc = ws.makeMessageType("aiserver.v1.RemoveRepoHistoryRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }]),
      xc = ws.makeMessageType("aiserver.v1.RemoveRepoHistoryResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(Gc)
      }]),
      Gc = ws.makeEnum("aiserver.v1.RemoveRepoHistoryResponse.Status", [{
        no: 0,
        name: "STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "STATUS_NOT_FOUND",
        localName: "NOT_FOUND"
      }, {
        no: 2,
        name: "STATUS_NOT_AUTHORIZED",
        localName: "NOT_AUTHORIZED"
      }, {
        no: 3,
        name: "STATUS_PARTIAL_SUCCESS",
        localName: "PARTIAL_SUCCESS"
      }, {
        no: 4,
        name: "STATUS_SUCCESS",
        localName: "SUCCESS"
      }]),
      Bc = ws.makeMessageType("aiserver.v1.GetPRIndexingStatusRequest", () => [{
        no: 1,
        name: "repository",
        kind: "message",
        T: lc
      }]),
      qc = ws.makeMessageType("aiserver.v1.GetPRIndexingStatusResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(Vc)
      }, {
        no: 2,
        name: "sync_percentage",
        kind: "scalar",
        T: 2
      }, {
        no: 3,
        name: "last_indexed_commit",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "last_indexed_generation",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 5,
        name: "total_commits",
        kind: "scalar",
        T: 13,
        opt: !0
      }, {
        no: 6,
        name: "indexing_rate",
        kind: "scalar",
        T: 2,
        opt: !0
      }, {
        no: 7,
        name: "last_updated_timestamp",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 8,
        name: "index_version",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      Vc = ws.makeEnum("aiserver.v1.GetPRIndexingStatusResponse.Status", [{
        no: 0,
        name: "STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "STATUS_EMPTY",
        localName: "EMPTY"
      }, {
        no: 2,
        name: "STATUS_SYNCING",
        localName: "SYNCING"
      }, {
        no: 3,
        name: "STATUS_SYNCED",
        localName: "SYNCED"
      }, {
        no: 4,
        name: "STATUS_PARTIAL",
        localName: "PARTIAL"
      }]),
      Wc = ws.makeEnum("agent.v1.CustomSubagentPermissionMode", [{
        no: 0,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_DEFAULT",
        localName: "DEFAULT"
      }, {
        no: 2,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_READONLY",
        localName: "READONLY"
      }, {
        no: 3,
        name: "CUSTOM_SUBAGENT_PERMISSION_MODE_AGENT_ONLY",
        localName: "AGENT_ONLY"
      }]),
      Hc = ws.makeEnum("agent.v1.SubagentExecutionEnvironment", [{
        no: 0,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_LOCAL",
        localName: "LOCAL"
      }, {
        no: 2,
        name: "SUBAGENT_EXECUTION_ENVIRONMENT_CLOUD",
        localName: "CLOUD"
      }]),
      $c = ws.makeEnum("agent.v1.SubagentBackgroundReason", [{
        no: 0,
        name: "SUBAGENT_BACKGROUND_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SUBAGENT_BACKGROUND_REASON_AGENT_REQUEST",
        localName: "AGENT_REQUEST"
      }, {
        no: 2,
        name: "SUBAGENT_BACKGROUND_REASON_USER_REQUEST",
        localName: "USER_REQUEST"
      }, {
        no: 3,
        name: "SUBAGENT_BACKGROUND_REASON_QUEUED_FOLLOW_UP",
        localName: "QUEUED_FOLLOW_UP"
      }]),
      Kc = ws.makeEnum("agent.v1.BackgroundTaskCompletionReason", [{
        no: 0,
        name: "BACKGROUND_TASK_COMPLETION_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BACKGROUND_TASK_COMPLETION_REASON_TASK_FINISHED",
        localName: "TASK_FINISHED"
      }, {
        no: 2,
        name: "BACKGROUND_TASK_COMPLETION_REASON_TASK_PROGRESS",
        localName: "TASK_PROGRESS"
      }, {
        no: 3,
        name: "BACKGROUND_TASK_COMPLETION_REASON_WORKER_REPARENTED",
        localName: "WORKER_REPARENTED"
      }, {
        no: 4,
        name: "BACKGROUND_TASK_COMPLETION_REASON_WORKER_MESSAGE",
        localName: "WORKER_MESSAGE"
      }, {
        no: 5,
        name: "BACKGROUND_TASK_COMPLETION_REASON_WORKER_NEEDS_ATTENTION",
        localName: "WORKER_NEEDS_ATTENTION"
      }]),
      jc = ws.makeEnum("agent.v1.TaskMode", [{
        no: 0,
        name: "TASK_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TASK_MODE_AGENT",
        localName: "AGENT"
      }, {
        no: 2,
        name: "TASK_MODE_PLAN",
        localName: "PLAN"
      }]),
      Yc = ws.makeMessageType("agent.v1.SubagentType", () => [{
        no: 1,
        name: "unspecified",
        kind: "message",
        T: Jc,
        oneof: "type"
      }, {
        no: 2,
        name: "computer_use",
        kind: "message",
        T: zc,
        oneof: "type"
      }, {
        no: 3,
        name: "custom",
        kind: "message",
        T: ru,
        oneof: "type"
      }, {
        no: 4,
        name: "explore",
        kind: "message",
        T: Xc,
        oneof: "type"
      }, {
        no: 5,
        name: "media_review",
        kind: "message",
        T: Qc,
        oneof: "type"
      }, {
        no: 6,
        name: "bash",
        kind: "message",
        T: Zc,
        oneof: "type"
      }, {
        no: 7,
        name: "browser_use",
        kind: "message",
        T: au,
        oneof: "type"
      }, {
        no: 8,
        name: "shell",
        kind: "message",
        T: eu,
        oneof: "type"
      }, {
        no: 9,
        name: "vm_setup_helper",
        kind: "message",
        T: nu,
        oneof: "type"
      }, {
        no: 10,
        name: "debug",
        kind: "message",
        T: tu,
        oneof: "type"
      }, {
        no: 11,
        name: "cursor_guide",
        kind: "message",
        T: su,
        oneof: "type"
      }, {
        no: 12,
        name: "watch_video",
        kind: "message",
        T: ou,
        oneof: "type"
      }]),
      Jc = ws.makeMessageType("agent.v1.SubagentTypeUnspecified", []),
      zc = ws.makeMessageType("agent.v1.SubagentTypeComputerUse", []),
      Xc = ws.makeMessageType("agent.v1.SubagentTypeExplore", []),
      Qc = ws.makeMessageType("agent.v1.SubagentTypeMediaReview", []),
      Zc = ws.makeMessageType("agent.v1.SubagentTypeBash", []),
      eu = ws.makeMessageType("agent.v1.SubagentTypeShell", []),
      au = ws.makeMessageType("agent.v1.SubagentTypeBrowserUse", []),
      nu = ws.makeMessageType("agent.v1.SubagentTypeVmSetupHelper", []),
      tu = ws.makeMessageType("agent.v1.SubagentTypeDebug", []),
      su = ws.makeMessageType("agent.v1.SubagentTypeCursorGuide", []),
      ou = ws.makeMessageType("agent.v1.SubagentTypeWatchVideo", []),
      ru = ws.makeMessageType("agent.v1.SubagentTypeCustom", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]),
      iu = ws.makeMessageType("agent.v1.CustomSubagent", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "tools",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "model",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "prompt",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "permission_mode",
        kind: "enum",
        T: ws.getEnumType(Wc)
      }, {
        no: 8,
        name: "is_background",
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
        name: "force_default_model",
        kind: "scalar",
        T: 8
      }, {
        no: 14,
        name: "source",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      mu = ws.makeMessageType("agent.v1.LsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ignore",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "sandbox_policy",
        kind: "message",
        T: Fm,
        opt: !0
      }, {
        no: 5,
        name: "timeout_ms",
        kind: "scalar",
        T: 13,
        opt: !0
      }]),
      du = ws.makeMessageType("agent.v1.LsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: lu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: uu,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: Tu,
        oneof: "result"
      }, {
        no: 4,
        name: "timeout",
        kind: "message",
        T: _u,
        oneof: "result"
      }]),
      lu = ws.makeMessageType("agent.v1.LsSuccess", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: pu
      }]),
      pu = ws.makeMessageType("agent.v1.LsDirectoryTreeNode", () => [{
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "children_dirs",
        kind: "message",
        T: pu,
        repeated: !0
      }, {
        no: 3,
        name: "children_files",
        kind: "message",
        T: cu,
        repeated: !0
      }, {
        no: 4,
        name: "children_were_processed",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "full_subtree_extension_counts",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 5
        }
      }, {
        no: 6,
        name: "num_files",
        kind: "scalar",
        T: 5
      }]),
      cu = ws.makeMessageType("agent.v1.LsDirectoryTreeNode.File", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "terminal_metadata",
        kind: "message",
        T: gu,
        opt: !0
      }], {
        localName: "LsDirectoryTreeNode_File"
      }),
      uu = ws.makeMessageType("agent.v1.LsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Tu = ws.makeMessageType("agent.v1.LsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]),
      _u = ws.makeMessageType("agent.v1.LsTimeout", () => [{
        no: 1,
        name: "directory_tree_root",
        kind: "message",
        T: pu
      }]),
      gu = ws.makeMessageType("agent.v1.TerminalMetadata", () => [{
        no: 1,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "last_commands",
        kind: "message",
        T: ku,
        repeated: !0
      }, {
        no: 3,
        name: "last_modified_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "current_command",
        kind: "message",
        T: ku,
        opt: !0
      }]),
      ku = ws.makeMessageType("agent.v1.TerminalMetadata.Command", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "timestamp_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "duration_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }], {
        localName: "TerminalMetadata_Command"
      }),
      hu = ws.makeEnum("agent.v1.MouseButton", [{
        no: 0,
        name: "MOUSE_BUTTON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "MOUSE_BUTTON_LEFT",
        localName: "LEFT"
      }, {
        no: 2,
        name: "MOUSE_BUTTON_RIGHT",
        localName: "RIGHT"
      }, {
        no: 3,
        name: "MOUSE_BUTTON_MIDDLE",
        localName: "MIDDLE"
      }, {
        no: 4,
        name: "MOUSE_BUTTON_BACK",
        localName: "BACK"
      }, {
        no: 5,
        name: "MOUSE_BUTTON_FORWARD",
        localName: "FORWARD"
      }]),
      fu = ws.makeEnum("agent.v1.ScrollDirection", [{
        no: 0,
        name: "SCROLL_DIRECTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SCROLL_DIRECTION_UP",
        localName: "UP"
      }, {
        no: 2,
        name: "SCROLL_DIRECTION_DOWN",
        localName: "DOWN"
      }, {
        no: 3,
        name: "SCROLL_DIRECTION_LEFT",
        localName: "LEFT"
      }, {
        no: 4,
        name: "SCROLL_DIRECTION_RIGHT",
        localName: "RIGHT"
      }]),
      vu = ws.makeEnum("agent.v1.KeyStroke", [{
        no: 0,
        name: "KEY_STROKE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KEY_STROKE_TAP",
        localName: "TAP"
      }, {
        no: 2,
        name: "KEY_STROKE_DOWN",
        localName: "DOWN"
      }, {
        no: 3,
        name: "KEY_STROKE_UP",
        localName: "UP"
      }]),
      Eu = ws.makeEnum("agent.v1.ComputerUseDriver", [{
        no: 0,
        name: "COMPUTER_USE_DRIVER_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "COMPUTER_USE_DRIVER_XDOTOOL",
        localName: "XDOTOOL"
      }, {
        no: 2,
        name: "COMPUTER_USE_DRIVER_NATIVE_X11",
        localName: "NATIVE_X11"
      }]),
      yu = ws.makeMessageType("agent.v1.Coordinate", () => [{
        no: 1,
        name: "x",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "y",
        kind: "scalar",
        T: 5
      }]),
      Su = ws.makeMessageType("agent.v1.ComputerUseArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: Nu,
        repeated: !0
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "bind_unmapped_characters",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "desktop_lease_actor_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "screenshot_settle_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 10,
        name: "native_x11_driver",
        kind: "message",
        T: Ru,
        opt: !0
      }]),
      Ru = ws.makeMessageType("agent.v1.NativeX11Driver", () => [{
        no: 1,
        name: "typing_delay_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "allow_fallback",
        kind: "scalar",
        T: 8,
        opt: !0
      }]),
      Nu = ws.makeMessageType("agent.v1.ComputerUseAction", () => [{
        no: 1,
        name: "mouse_move",
        kind: "message",
        T: Cu,
        oneof: "action"
      }, {
        no: 2,
        name: "click",
        kind: "message",
        T: Iu,
        oneof: "action"
      }, {
        no: 3,
        name: "mouse_down",
        kind: "message",
        T: bu,
        oneof: "action"
      }, {
        no: 4,
        name: "mouse_up",
        kind: "message",
        T: wu,
        oneof: "action"
      }, {
        no: 5,
        name: "drag",
        kind: "message",
        T: Au,
        oneof: "action"
      }, {
        no: 6,
        name: "scroll",
        kind: "message",
        T: Ou,
        oneof: "action"
      }, {
        no: 7,
        name: "type",
        kind: "message",
        T: Mu,
        oneof: "action"
      }, {
        no: 8,
        name: "key",
        kind: "message",
        T: Pu,
        oneof: "action"
      }, {
        no: 9,
        name: "wait",
        kind: "message",
        T: Du,
        oneof: "action"
      }, {
        no: 10,
        name: "screenshot",
        kind: "message",
        T: Uu,
        oneof: "action"
      }, {
        no: 11,
        name: "cursor_position",
        kind: "message",
        T: Fu,
        oneof: "action"
      }]),
      Cu = ws.makeMessageType("agent.v1.MouseMoveAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: yu
      }]),
      Iu = ws.makeMessageType("agent.v1.ClickAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: yu,
        opt: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: ws.getEnumType(hu)
      }, {
        no: 3,
        name: "count",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bu = ws.makeMessageType("agent.v1.MouseDownAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: ws.getEnumType(hu)
      }]),
      wu = ws.makeMessageType("agent.v1.MouseUpAction", () => [{
        no: 1,
        name: "button",
        kind: "enum",
        T: ws.getEnumType(hu)
      }]),
      Au = ws.makeMessageType("agent.v1.DragAction", () => [{
        no: 1,
        name: "path",
        kind: "message",
        T: yu,
        repeated: !0
      }, {
        no: 2,
        name: "button",
        kind: "enum",
        T: ws.getEnumType(hu)
      }, {
        no: 3,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Ou = ws.makeMessageType("agent.v1.ScrollAction", () => [{
        no: 1,
        name: "coordinate",
        kind: "message",
        T: yu,
        opt: !0
      }, {
        no: 2,
        name: "direction",
        kind: "enum",
        T: ws.getEnumType(fu)
      }, {
        no: 3,
        name: "amount",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "modifier_keys",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Mu = ws.makeMessageType("agent.v1.TypeAction", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]),
      Pu = ws.makeMessageType("agent.v1.KeyAction", () => [{
        no: 1,
        name: "key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "hold_duration_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "stroke",
        kind: "enum",
        T: ws.getEnumType(vu)
      }]),
      Du = ws.makeMessageType("agent.v1.WaitAction", () => [{
        no: 1,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }]),
      Uu = ws.makeMessageType("agent.v1.ScreenshotAction", []),
      Fu = ws.makeMessageType("agent.v1.CursorPositionAction", []),
      Lu = ws.makeMessageType("agent.v1.ComputerUseResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: xu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: Gu,
        oneof: "result"
      }]),
      xu = ws.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
        no: 1,
        name: "action_count",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "screenshot",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "log",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "screenshot_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "cursor_position",
        kind: "message",
        T: yu,
        opt: !0
      }, {
        no: 7,
        name: "settle_ms",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 9,
        name: "driver",
        kind: "enum",
        T: ws.getEnumType(Eu),
        opt: !0
      }]),
      Gu = ws.makeMessageType("agent.v1.ComputerUseError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "action_count",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "duration_ms",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "log",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "screenshot",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "screenshot_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "driver",
        kind: "enum",
        T: ws.getEnumType(Eu),
        opt: !0
      }]),
      Bu = ws.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Su
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Lu
      }]),
      qu = ws.makeEnum("agent.v1.BugfixVerdict", [{
        no: 0,
        name: "BUGFIX_VERDICT_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGFIX_VERDICT_FIXED",
        localName: "FIXED"
      }, {
        no: 2,
        name: "BUGFIX_VERDICT_FALSE_POSITIVE",
        localName: "FALSE_POSITIVE"
      }, {
        no: 3,
        name: "BUGFIX_VERDICT_COULD_NOT_FIX",
        localName: "COULD_NOT_FIX"
      }, {
        no: 4,
        name: "BUGFIX_VERDICT_RESOLVED_BY_OTHER_FIX",
        localName: "RESOLVED_BY_OTHER_FIX"
      }]),
      Vu = ws.makeMessageType("agent.v1.BugfixResultItem", () => [{
        no: 1,
        name: "bug_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bug_title",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "verdict",
        kind: "enum",
        T: ws.getEnumType(qu)
      }, {
        no: 4,
        name: "explanation",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "severity",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Wu = ws.makeMessageType("agent.v1.ReportBugfixResultsArgs", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "results",
        kind: "message",
        T: Vu,
        repeated: !0
      }]),
      Hu = ws.makeMessageType("agent.v1.ReportBugfixResultsSuccess", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: Vu,
        repeated: !0
      }]),
      $u = ws.makeMessageType("agent.v1.ReportBugfixResultsError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]),
      Ku = ws.makeMessageType("agent.v1.ReportBugfixResultsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Hu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: $u,
        oneof: "result"
      }]),
      ju = ws.makeMessageType("agent.v1.ReportBugfixResultsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Wu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Ku
      }])