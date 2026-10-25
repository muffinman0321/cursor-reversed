r0 = ws.makeMessageType("aiserver.v1.AgentStoreDeleteFileEntry", () => [{
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "base_etag",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "mutation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "delete_current",
        kind: "scalar",
        T: 8
      }]),
      i0 = ws.makeMessageType("aiserver.v1.AgentStoreDeleteFileResult", () => [{
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(YZ)
      }, {
        no: 3,
        name: "tombstone_etag",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "current_etag",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      m0 = ws.makeMessageType("aiserver.v1.DeleteAgentStoreFilesRequest", () => [{
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: r0,
        repeated: !0
      }]),
      d0 = ws.makeMessageType("aiserver.v1.DeleteAgentStoreFilesResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: i0,
        repeated: !0
      }]),
      l0 = ws.makeMessageType("aiserver.v1.RmdirAgentStoreRequest", () => [{
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "share_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "rel_path",
        kind: "scalar",
        T: 9
      }]),
      p0 = ws.makeMessageType("aiserver.v1.RmdirAgentStoreResponse", []),
      c0 = ws.makeMessageType("aiserver.v1.AgentStoreUndeleteFileEntry", () => [{
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tombstone_etag",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "mutation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      u0 = ws.makeMessageType("aiserver.v1.AgentStoreUndeleteFileResult", () => [{
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "enum",
        T: ws.getEnumType(JZ)
      }, {
        no: 3,
        name: "restored_etag",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "current_etag",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      T0 = ws.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesRequest", () => [{
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: c0,
        repeated: !0
      }]),
      _0 = ws.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesResponse", () => [{
        no: 1,
        name: "results",
        kind: "message",
        T: u0,
        repeated: !0
      }]),
      g0 = ws.makeMessageType("aiserver.v1.ListAgentStoreTombstonesRequest", () => [{
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "page_size",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "page_token",
        kind: "scalar",
        T: 9
      }]),
      k0 = ws.makeMessageType("aiserver.v1.ListAgentStoreTombstonesResponse", () => [{
        no: 1,
        name: "tombstones",
        kind: "message",
        T: h1,
        repeated: !0
      }, {
        no: 2,
        name: "next_page_token",
        kind: "scalar",
        T: 9
      }]),
      h0 = ws.makeMessageType("aiserver.v1.SharedAgentStoreInfo", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path_prefix",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(zZ)
      }, {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 5,
        name: "revoked_at_ms",
        kind: "scalar",
        T: 1,
        opt: !0
      }]),
      f0 = ws.makeMessageType("aiserver.v1.ShareAgentStoreRequest", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path_prefix",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "store_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "source",
        kind: "message",
        T: ZZ
      }]),
      v0 = ws.makeMessageType("aiserver.v1.ShareAgentStoreResponse", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "share_url",
        kind: "scalar",
        T: 9
      }]),
      E0 = ws.makeMessageType("aiserver.v1.UnshareAgentStoreRequest", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }]),
      y0 = ws.makeMessageType("aiserver.v1.UnshareAgentStoreResponse", []),
      S0 = ws.makeMessageType("aiserver.v1.ListSharedAgentStoresRequest", () => [{
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "created_before_ms",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 3,
        name: "owning_user_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "search_query",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "scope",
        kind: "enum",
        T: ws.getEnumType(XZ),
        opt: !0
      }, {
        no: 6,
        name: "created_before_share_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      R0 = ws.makeMessageType("aiserver.v1.SharedAgentStoreListing", () => [{
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "store_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "path_prefix",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "visibility",
        kind: "enum",
        T: ws.getEnumType(zZ)
      }, {
        no: 6,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
      }, {
        no: 7,
        name: "revoked_at_ms",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 8,
        name: "owning_user_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 9,
        name: "owning_team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 10,
        name: "owner_display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 11,
        name: "store_kind",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(qZ)
      }, {
        no: 13,
        name: "source",
        kind: "message",
        T: ZZ
      }]),
      N0 = ws.makeMessageType("aiserver.v1.ListSharedAgentStoresResponse", () => [{
        no: 1,
        name: "listings",
        kind: "message",
        T: R0,
        repeated: !0
      }, {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "next_created_before_ms",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 4,
        name: "next_created_before_share_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      C0 = ws.makeEnum("aiserver.v1.WaterfallLogLevel", [{
        no: 0,
        name: "WATERFALL_LOG_LEVEL_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_LOG_LEVEL_DEBUG",
        localName: "DEBUG"
      }, {
        no: 2,
        name: "WATERFALL_LOG_LEVEL_INFO",
        localName: "INFO"
      }, {
        no: 3,
        name: "WATERFALL_LOG_LEVEL_WARN",
        localName: "WARN"
      }, {
        no: 4,
        name: "WATERFALL_LOG_LEVEL_ERROR",
        localName: "ERROR"
      }]),
      I0 = ws.makeEnum("aiserver.v1.WaterfallSpanStatusType", [{
        no: 0,
        name: "WATERFALL_SPAN_STATUS_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_SPAN_STATUS_TYPE_MESSAGE",
        localName: "MESSAGE"
      }, {
        no: 2,
        name: "WATERFALL_SPAN_STATUS_TYPE_WARN",
        localName: "WARN"
      }, {
        no: 3,
        name: "WATERFALL_SPAN_STATUS_TYPE_ERROR",
        localName: "ERROR"
      }]),
      b0 = ws.makeEnum("aiserver.v1.WaterfallSpanEndStatus", [{
        no: 0,
        name: "WATERFALL_SPAN_END_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_SPAN_END_STATUS_SUCCESS",
        localName: "SUCCESS"
      }, {
        no: 2,
        name: "WATERFALL_SPAN_END_STATUS_FAILURE",
        localName: "FAILURE"
      }, {
        no: 3,
        name: "WATERFALL_SPAN_END_STATUS_SKIPPED",
        localName: "SKIPPED"
      }]),
      w0 = ws.makeEnum("aiserver.v1.WaterfallPhaseType", [{
        no: 0,
        name: "WATERFALL_PHASE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_PHASE_TYPE_ENVIRONMENT",
        localName: "ENVIRONMENT"
      }, {
        no: 2,
        name: "WATERFALL_PHASE_TYPE_CREATE_CLOUD_WORKSPACE",
        localName: "CREATE_CLOUD_WORKSPACE"
      }, {
        no: 3,
        name: "WATERFALL_PHASE_TYPE_PROVISION_SANDBOX",
        localName: "PROVISION_SANDBOX"
      }, {
        no: 4,
        name: "WATERFALL_PHASE_TYPE_RESTORE_WORKSPACE_FILES",
        localName: "RESTORE_WORKSPACE_FILES"
      }, {
        no: 5,
        name: "WATERFALL_PHASE_TYPE_DOCKER_BUILD",
        localName: "DOCKER_BUILD"
      }, {
        no: 6,
        name: "WATERFALL_PHASE_TYPE_SETUP_REPOSITORY",
        localName: "SETUP_REPOSITORY"
      }, {
        no: 7,
        name: "WATERFALL_PHASE_TYPE_INSTALL_DEPENDENCIES",
        localName: "INSTALL_DEPENDENCIES"
      }, {
        no: 8,
        name: "WATERFALL_PHASE_TYPE_RUN_WORKSPACE_SETUP",
        localName: "RUN_WORKSPACE_SETUP"
      }, {
        no: 9,
        name: "WATERFALL_PHASE_TYPE_START_AGENT_SERVICES",
        localName: "START_AGENT_SERVICES"
      }, {
        no: 10,
        name: "WATERFALL_PHASE_TYPE_INSTALL_EXTENSIONS",
        localName: "INSTALL_EXTENSIONS"
      }, {
        no: 11,
        name: "WATERFALL_PHASE_TYPE_COMPLETE",
        localName: "COMPLETE"
      }, {
        no: 12,
        name: "WATERFALL_PHASE_TYPE_ACQUIRE_POD",
        localName: "ACQUIRE_POD"
      }, {
        no: 13,
        name: "WATERFALL_PHASE_TYPE_HYDRATE",
        localName: "HYDRATE"
      }]),
      A0 = ws.makeMessageType("aiserver.v1.WaterfallUpdate", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: ir
      }, {
        no: 2,
        name: "span_start",
        kind: "message",
        T: M0,
        oneof: "update"
      }, {
        no: 3,
        name: "span_end",
        kind: "message",
        T: D0,
        oneof: "update"
      }, {
        no: 4,
        name: "span_log",
        kind: "message",
        T: U0,
        oneof: "update"
      }, {
        no: 5,
        name: "span_status_update",
        kind: "message",
        T: F0,
        oneof: "update"
      }, {
        no: 6,
        name: "span_update",
        kind: "message",
        T: P0,
        oneof: "update"
      }, {
        no: 8,
        name: "sentinel",
        kind: "message",
        T: O0,
        oneof: "update"
      }]),
      O0 = ws.makeMessageType("aiserver.v1.SetupWaterfallSentinel", []),
      M0 = ws.makeMessageType("aiserver.v1.SpanStart", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parent_span_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "phase_type",
        kind: "enum",
        T: ws.getEnumType(w0)
      }, {
        no: 6,
        name: "fallback_phase_label",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "git_repos_setup",
        kind: "message",
        T: G0,
        oneof: "span_details"
      }, {
        no: 4,
        name: "git_repo_setup",
        kind: "message",
        T: B0,
        oneof: "span_details"
      }]),
      P0 = ws.makeMessageType("aiserver.v1.SpanUpdate", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "generic_log",
        kind: "message",
        T: q0,
        oneof: "span_update"
      }]),
      D0 = ws.makeMessageType("aiserver.v1.SpanEnd", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "end_status",
        kind: "enum",
        T: ws.getEnumType(b0)
      }]),
      U0 = ws.makeMessageType("aiserver.v1.SpanLog", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timestamp",
        kind: "message",
        T: ir
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "level",
        kind: "enum",
        T: ws.getEnumType(C0)
      }]),
      F0 = ws.makeMessageType("aiserver.v1.SpanStatusUpdate", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timestamp",
        kind: "message",
        T: ir
      }, {
        no: 3,
        name: "status_type",
        kind: "enum",
        T: ws.getEnumType(I0)
      }, {
        no: 4,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "call_to_action",
        kind: "message",
        T: L0,
        opt: !0
      }]),
      L0 = ws.makeMessageType("aiserver.v1.CallToAction", () => [{
        no: 1,
        name: "open_url",
        kind: "message",
        T: x0,
        oneof: "call_to_action"
      }]),
      x0 = ws.makeMessageType("aiserver.v1.OpenUrlCallToAction", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "button_text",
        kind: "scalar",
        T: 9
      }]),
      G0 = ws.makeMessageType("aiserver.v1.GitReposSetupSpanDetails", []),
      B0 = ws.makeMessageType("aiserver.v1.GitRepoSetupSpanDetails", () => [{
        no: 1,
        name: "repo_display_name",
        kind: "scalar",
        T: 9
      }]),
      q0 = ws.makeMessageType("aiserver.v1.GenericLogSpanUpdate", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: ir
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "level",
        kind: "enum",
        T: ws.getEnumType(C0)
      }]),
      V0 = ws.makeEnum("internapi.v1.BlobType", [{
        no: 0,
        name: "BLOB_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BLOB_TYPE_IMAGE",
        localName: "IMAGE"
      }, {
        no: 2,
        name: "BLOB_TYPE_INVOCATION_CONTEXT",
        localName: "INVOCATION_CONTEXT"
      }, {
        no: 3,
        name: "BLOB_TYPE_EXTRA_CONTEXT",
        localName: "EXTRA_CONTEXT"
      }, {
        no: 4,
        name: "BLOB_TYPE_GIT_PR_DIFF_SELECTION",
        localName: "GIT_PR_DIFF_SELECTION"
      }, {
        no: 5,
        name: "BLOB_TYPE_SELECTED_PULL_REQUEST",
        localName: "SELECTED_PULL_REQUEST"
      }, {
        no: 6,
        name: "BLOB_TYPE_TEXT",
        localName: "TEXT"
      }, {
        no: 7,
        name: "BLOB_TYPE_RICH_TEXT",
        localName: "RICH_TEXT"
      }, {
        no: 8,
        name: "BLOB_TYPE_EXTERNAL_LINK_PDF",
        localName: "EXTERNAL_LINK_PDF"
      }, {
        no: 9,
        name: "BLOB_TYPE_DOCUMENT",
        localName: "DOCUMENT"
      }, {
        no: 10,
        name: "BLOB_TYPE_VIDEO",
        localName: "VIDEO"
      }]),
      W0 = ws.makeMessageType("internapi.v1.ImageBlobData", () => [{
        no: 1,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]),
      H0 = ws.makeMessageType("internapi.v1.BlobData", () => [{
        no: 1,
        name: "blob_type",
        kind: "enum",
        T: ws.getEnumType(V0)
      }, {
        no: 2,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 3,
        name: "index",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "image_data",
        kind: "message",
        T: W0,
        oneof: "type_specific_data"
      }]),
      $0 = ws.makeMessageType("internapi.v1.BlobDataPerMessage", () => [{
        no: 1,
        name: "blob_data",
        kind: "message",
        T: H0,
        repeated: !0
      }])