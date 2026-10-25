PtyInfo = proto3.makeMessageType("agent.v1.PtyInfo", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "shell",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cwd",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "cols",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "rows",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "pid",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "process_args",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  TerminatePtyRequest = proto3.makeMessageType("agent.v1.TerminatePtyRequest", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }]),
  TerminatePtyResponse = proto3.makeMessageType("agent.v1.TerminatePtyResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  PtyHostService = {
    typeName: "agent.v1.PtyHostService",
    methods: {
      spawnPty: {
        name: "SpawnPty",
        I: SpawnPtyRequest,
        O: SpawnPtyResponse,
        kind: MethodKind.Unary
      },
      attachPty: {
        name: "AttachPty",
        I: AttachPtyRequest,
        O: PtyEvent,
        kind: MethodKind.ServerStreaming
      },
      sendInput: {
        name: "SendInput",
        I: SendInputRequest,
        O: SendInputResponse,
        kind: MethodKind.Unary
      },
      resizePty: {
        name: "ResizePty",
        I: ResizePtyRequest,
        O: ResizePtyResponse,
        kind: MethodKind.Unary
      },
      listPtys: {
        name: "ListPtys",
        I: ListPtysRequest,
        O: ListPtysResponse,
        kind: MethodKind.Unary
      },
      terminatePty: {
        name: "TerminatePty",
        I: TerminatePtyRequest,
        O: TerminatePtyResponse,
        kind: MethodKind.Unary
      }
    }
  },
  TmuxSessionKind = proto3.makeEnum("agent.v1.TmuxSessionKind", [{
    no: 0,
    name: "TMUX_SESSION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "TMUX_SESSION_KIND_USER_MANUAL",
    localName: "USER_MANUAL"
  }, {
    no: 2,
    name: "TMUX_SESSION_KIND_AGENT_BACKGROUND",
    localName: "AGENT_BACKGROUND"
  }, {
    no: 3,
    name: "TMUX_SESSION_KIND_AGENT_INTERACTIVE",
    localName: "AGENT_INTERACTIVE"
  }]),
  TmuxSession = proto3.makeMessageType("agent.v1.TmuxSession", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(TmuxSessionKind)
  }, {
    no: 5,
    name: "cwd",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "shell",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "process_args",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "created_at_unix_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "attached_client_count",
    kind: "scalar",
    T: 13
  }]),
  CreateTmuxSessionRequest = proto3.makeMessageType("agent.v1.CreateTmuxSessionRequest", () => [{
    no: 1,
    name: "session_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(TmuxSessionKind)
  }, {
    no: 4,
    name: "process",
    kind: "message",
    T: Process,
    opt: !0
  }, {
    no: 5,
    name: "cwd",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "env",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  CreateTmuxSessionResponse = proto3.makeMessageType("agent.v1.CreateTmuxSessionResponse", () => [{
    no: 1,
    name: "session",
    kind: "message",
    T: TmuxSession
  }]),
  ListTmuxSessionsRequest = proto3.makeMessageType("agent.v1.ListTmuxSessionsRequest", []),
  ListTmuxSessionsResponse = proto3.makeMessageType("agent.v1.ListTmuxSessionsResponse", () => [{
    no: 1,
    name: "sessions",
    kind: "message",
    T: TmuxSession,
    repeated: !0
  }]),
  KillTmuxSessionRequest = proto3.makeMessageType("agent.v1.KillTmuxSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  KillTmuxSessionResponse = proto3.makeMessageType("agent.v1.KillTmuxSessionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  AttachTmuxSessionRequest = proto3.makeMessageType("agent.v1.AttachTmuxSessionRequest", () => [{
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cols",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "rows",
    kind: "scalar",
    T: 13
  }]),
  AttachTmuxSessionResponse = proto3.makeMessageType("agent.v1.AttachTmuxSessionResponse", () => [{
    no: 1,
    name: "pty_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "session",
    kind: "message",
    T: TmuxSession
  }]),
  TmuxSessionService = {
    typeName: "agent.v1.TmuxSessionService",
    methods: {
      createSession: {
        name: "CreateSession",
        I: CreateTmuxSessionRequest,
        O: CreateTmuxSessionResponse,
        kind: MethodKind.Unary
      },
      listSessions: {
        name: "ListSessions",
        I: ListTmuxSessionsRequest,
        O: ListTmuxSessionsResponse,
        kind: MethodKind.Unary
      },
      killSession: {
        name: "KillSession",
        I: KillTmuxSessionRequest,
        O: KillTmuxSessionResponse,
        kind: MethodKind.Unary
      },
      attachSession: {
        name: "AttachSession",
        I: AttachTmuxSessionRequest,
        O: AttachTmuxSessionResponse,
        kind: MethodKind.Unary
      }
    }
  },
  SERVICE_NAME_MAP_AGENT_V1 = {
    "agent.v1.AgentHostService": AgentHostService,
    "agent.v1.AgentService": AgentService,
    "agent.v1.ControlService": ControlService,
    "agent.v1.ExecService": ExecService,
    "agent.v1.PrivateWorkerApiService": PrivateWorkerApiService,
    "agent.v1.PrivateWorkerBridgeExternalService": PrivateWorkerBridgeExternalService,
    "agent.v1.LifecycleService": LifecycleService,
    "agent.v1.PtyHostService": PtyHostService,
    "agent.v1.TmuxSessionService": TmuxSessionService
  },
  AgentStoreKind = proto3.makeEnum("aiserver.v1.AgentStoreKind", [{
    no: 0,
    name: "AGENT_STORE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_KIND_CLOUD",
    localName: "CLOUD"
  }, {
    no: 2,
    name: "AGENT_STORE_KIND_LOCAL",
    localName: "LOCAL"
  }, {
    no: 3,
    name: "AGENT_STORE_KIND_AUTOMATION",
    localName: "AUTOMATION"
  }, {
    no: 4,
    name: "AGENT_STORE_KIND_USER",
    localName: "USER"
  }, {
    no: 5,
    name: "AGENT_STORE_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 6,
    name: "AGENT_STORE_KIND_NAMED_AGENT",
    localName: "NAMED_AGENT"
  }, {
    no: 7,
    name: "AGENT_STORE_KIND_GROK_BOT",
    localName: "GROK_BOT"
  }]),
  AgentStoreSourceKind = proto3.makeEnum("aiserver.v1.AgentStoreSourceKind", [{
    no: 0,
    name: "AGENT_STORE_SOURCE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_SOURCE_KIND_CLOUD",
    localName: "CLOUD"
  }, {
    no: 2,
    name: "AGENT_STORE_SOURCE_KIND_LOCAL",
    localName: "LOCAL"
  }, {
    no: 3,
    name: "AGENT_STORE_SOURCE_KIND_AUTOMATION",
    localName: "AUTOMATION"
  }, {
    no: 4,
    name: "AGENT_STORE_SOURCE_KIND_USER",
    localName: "USER"
  }, {
    no: 5,
    name: "AGENT_STORE_SOURCE_KIND_TEAM",
    localName: "TEAM"
  }, {
    no: 6,
    name: "AGENT_STORE_SOURCE_KIND_NAMED_AGENT",
    localName: "NAMED_AGENT"
  }, {
    no: 7,
    name: "AGENT_STORE_SOURCE_KIND_GROK_BOT",
    localName: "GROK_BOT"
  }]),
  AgentStoreEntryKind = proto3.makeEnum("aiserver.v1.AgentStoreEntryKind", [{
    no: 0,
    name: "AGENT_STORE_ENTRY_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_ENTRY_KIND_DIRECTORY",
    localName: "DIRECTORY"
  }, {
    no: 2,
    name: "AGENT_STORE_ENTRY_KIND_FILE",
    localName: "FILE"
  }]),
  AgentStoreDocumentVisibility = proto3.makeEnum("aiserver.v1.AgentStoreDocumentVisibility", [{
    no: 0,
    name: "AGENT_STORE_DOCUMENT_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_DOCUMENT_VISIBILITY_PRIVATE",
    localName: "PRIVATE"
  }, {
    no: 2,
    name: "AGENT_STORE_DOCUMENT_VISIBILITY_TEAM_VIEW",
    localName: "TEAM_VIEW"
  }, {
    no: 3,
    name: "AGENT_STORE_DOCUMENT_VISIBILITY_PUBLIC",
    localName: "PUBLIC"
  }]),
  AgentStoreTombstoneMode = proto3.makeEnum("aiserver.v1.AgentStoreTombstoneMode", [{
    no: 0,
    name: "AGENT_STORE_TOMBSTONE_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_TOMBSTONE_MODE_INCLUDE",
    localName: "INCLUDE"
  }, {
    no: 2,
    name: "AGENT_STORE_TOMBSTONE_MODE_OMIT",
    localName: "OMIT"
  }, {
    no: 3,
    name: "AGENT_STORE_TOMBSTONE_MODE_SINCE",
    localName: "SINCE"
  }]),
  AgentStoreDirectoryListingMode = proto3.makeEnum("aiserver.v1.AgentStoreDirectoryListingMode", [{
    no: 0,
    name: "AGENT_STORE_DIRECTORY_LISTING_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_DIRECTORY_LISTING_MODE_DIRECTORY_PAGE",
    localName: "DIRECTORY_PAGE"
  }, {
    no: 2,
    name: "AGENT_STORE_DIRECTORY_LISTING_MODE_COMPLETE_FLAT_STORE",
    localName: "COMPLETE_FLAT_STORE"
  }, {
    no: 3,
    name: "AGENT_STORE_DIRECTORY_LISTING_MODE_COMPLETE_FLAT_SUBTREE",
    localName: "COMPLETE_FLAT_SUBTREE"
  }]),
  AgentStoreMultipartOperationFailureCode = proto3.makeEnum("aiserver.v1.AgentStoreMultipartOperationFailureCode", [{
    no: 0,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_PRECONDITION_FAILED",
    localName: "PRECONDITION_FAILED"
  }, {
    no: 2,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_UPLOAD_NOT_FOUND",
    localName: "UPLOAD_NOT_FOUND"
  }, {
    no: 3,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_INVALID_PARTS",
    localName: "INVALID_PARTS"
  }, {
    no: 4,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_CHECKSUM_MISMATCH",
    localName: "CHECKSUM_MISMATCH"
  }, {
    no: 5,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_TRANSIENT",
    localName: "TRANSIENT"
  }, {
    no: 6,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_INTERNAL",
    localName: "INTERNAL"
  }, {
    no: 7,
    name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_RESTART_REQUIRED",
    localName: "RESTART_REQUIRED"
  }]),
  AgentStoreDeleteFileStatus = proto3.makeEnum("aiserver.v1.AgentStoreDeleteFileStatus", [{
    no: 0,
    name: "AGENT_STORE_DELETE_FILE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_DELETE_FILE_STATUS_DELETED",
    localName: "DELETED"
  }, {
    no: 2,
    name: "AGENT_STORE_DELETE_FILE_STATUS_ALREADY_DELETED",
    localName: "ALREADY_DELETED"
  }, {
    no: 3,
    name: "AGENT_STORE_DELETE_FILE_STATUS_CONFLICT",
    localName: "CONFLICT"
  }]),
  AgentStoreUndeleteFileStatus = proto3.makeEnum("aiserver.v1.AgentStoreUndeleteFileStatus", [{
    no: 0,
    name: "AGENT_STORE_UNDELETE_FILE_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AGENT_STORE_UNDELETE_FILE_STATUS_RESTORED",
    localName: "RESTORED"
  }, {
    no: 2,
    name: "AGENT_STORE_UNDELETE_FILE_STATUS_NOT_DELETED",
    localName: "NOT_DELETED"
  }, {
    no: 3,
    name: "AGENT_STORE_UNDELETE_FILE_STATUS_CONFLICT",
    localName: "CONFLICT"
  }, {
    no: 4,
    name: "AGENT_STORE_UNDELETE_FILE_STATUS_UNRECOVERABLE",
    localName: "UNRECOVERABLE"
  }, {
    no: 5,
    name: "AGENT_STORE_UNDELETE_FILE_STATUS_TOO_LARGE",
    localName: "TOO_LARGE"
  }]),
  AgentStoreShareVisibility = proto3.makeEnum("aiserver.v1.AgentStoreShareVisibility", [{
    no: 0,
    name: "AGENT_STORE_SHARE_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 2,
    name: "AGENT_STORE_SHARE_VISIBILITY_TEAM",
    localName: "TEAM"
  }, {
    no: 3,
    name: "AGENT_STORE_SHARE_VISIBILITY_PUBLIC",
    localName: "PUBLIC"
  }]),
  ListSharedAgentStoresScope = proto3.makeEnum("aiserver.v1.ListSharedAgentStoresScope", [{
    no: 0,
    name: "LIST_SHARED_AGENT_STORES_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "LIST_SHARED_AGENT_STORES_SCOPE_MINE",
    localName: "MINE"
  }, {
    no: 2,
    name: "LIST_SHARED_AGENT_STORES_SCOPE_TEAM",
    localName: "TEAM"
  }]),
  ListAgentStoresRequest = proto3.makeMessageType("aiserver.v1.ListAgentStoresRequest", () => [{
    no: 1,
    name: "n",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  AgentStoreSourceRef = proto3.makeMessageType("aiserver.v1.AgentStoreSourceRef", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreSourceKind)
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }]),
  AgentStoreMount = proto3.makeMessageType("aiserver.v1.AgentStoreMount", () => [{
    no: 1,
    name: "mount_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "source",
    kind: "message",
    T: AgentStoreSourceRef,
    oneof: "target"
  }, {
    no: 3,
    name: "store_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 4,
    name: "share_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 5,
    name: "server_generated",
    kind: "scalar",
    T: 8
  }]),
  AgentStore = proto3.makeMessageType("aiserver.v1.AgentStore", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 8,
    name: "repo_urls",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "shares",
    kind: "message",
    T: SharedAgentStoreInfo,
    repeated: !0
  }, {
    no: 10,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreKind)
  }, {
    no: 11,
    name: "last_file_write_at_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 12,
    name: "source_id",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "source_display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "source",
    kind: "message",
    T: AgentStoreSourceRef
  }]),
  ListAgentStoresResponse = proto3.makeMessageType("aiserver.v1.ListAgentStoresResponse", () => [{
    no: 1,
    name: "stores",
    kind: "message",
    T: AgentStore,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "next_page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListAgentStoreEntriesRequest = proto3.makeMessageType("aiserver.v1.ListAgentStoreEntriesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  AgentStoreEntry = proto3.makeMessageType("aiserver.v1.AgentStoreEntry", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreEntryKind)
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "updated_at_ms",
    kind: "scalar",
    T: 1,
    opt: !0
  }]),
  ListAgentStoreEntriesResponse = proto3.makeMessageType("aiserver.v1.ListAgentStoreEntriesResponse", () => [{
    no: 1,
    name: "normalized_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: AgentStoreEntry,
    repeated: !0
  }]),
  ReadAgentStoreFileRequest = proto3.makeMessageType("aiserver.v1.ReadAgentStoreFileRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReadAgentStoreFileResponse = proto3.makeMessageType("aiserver.v1.ReadAgentStoreFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "document_owner_view",
    kind: "message",
    T: AgentStoreDocumentOwnerView,
    opt: !0
  }]),
  AgentStoreDocumentOwnerView = proto3.makeMessageType("aiserver.v1.AgentStoreDocumentOwnerView", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreDocumentVisibility)
  }, {
    no: 2,
    name: "can_share_to_team",
    kind: "scalar",
    T: 8
  }]),
  SetAgentStoreDocumentVisibilityRequest = proto3.makeMessageType("aiserver.v1.SetAgentStoreDocumentVisibilityRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "document_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreDocumentVisibility)
  }]),
  SetAgentStoreDocumentVisibilityResponse = proto3.makeMessageType("aiserver.v1.SetAgentStoreDocumentVisibilityResponse", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreDocumentVisibility)
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  WriteAgentStoreDocumentRequest = proto3.makeMessageType("aiserver.v1.WriteAgentStoreDocumentRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "document_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "scalar",
    T: 9
  }]),
  WriteAgentStoreDocumentResponse = proto3.makeMessageType("aiserver.v1.WriteAgentStoreDocumentResponse", () => [{
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  MintAgentStoreTokenRequest = proto3.makeMessageType("aiserver.v1.MintAgentStoreTokenRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "source",
    kind: "message",
    T: AgentStoreSourceRef
  }]),
  MintAgentStoreTokenResponse = proto3.makeMessageType("aiserver.v1.MintAgentStoreTokenResponse", () => [{
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "agent_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "store_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  AgentStoreFileEntry = proto3.makeMessageType("aiserver.v1.AgentStoreFileEntry", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "last_modified_ms",
    kind: "scalar",
    T: 3
  }]),
  ListAgentStoreFilesRequest = proto3.makeMessageType("aiserver.v1.ListAgentStoreFilesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "tombstone_mode",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreTombstoneMode)
  }, {
    no: 5,
    name: "tombstones_since_ms",
    kind: "scalar",
    T: 3
  }]),
  ListAgentStoreFilesResponse = proto3.makeMessageType("aiserver.v1.ListAgentStoreFilesResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: AgentStoreFileEntry,
    repeated: !0
  }, {
    no: 2,
    name: "tombstones",
    kind: "message",
    T: AgentStoreTombstone,
    repeated: !0
  }, {
    no: 3,
    name: "listing_complete",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "tombstone_watermark_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "tombstone_floor_ms",
    kind: "scalar",
    T: 3
  }]),
  AgentStoreTombstone = proto3.makeMessageType("aiserver.v1.AgentStoreTombstone", () => [{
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
    name: "deleted_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ListAgentStoreDirectoryRequest = proto3.makeMessageType("aiserver.v1.ListAgentStoreDirectoryRequest", () => [{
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
    name: "relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "prefer_complete_flat_store",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "tombstone_mode",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreTombstoneMode)
  }, {
    no: 8,
    name: "tombstones_since_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "if_version_equal",
    kind: "scalar",
    T: 9
  }]),
  ListAgentStoreDirectoryResponse = proto3.makeMessageType("aiserver.v1.ListAgentStoreDirectoryResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: AgentStoreFileEntry,
    repeated: !0
  }, {
    no: 2,
    name: "subdirs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreDirectoryListingMode)
  }, {
    no: 5,
    name: "tombstones",
    kind: "message",
    T: AgentStoreTombstone,
    repeated: !0
  }, {
    no: 6,
    name: "removed_subdirs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "listing_complete",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "tombstone_watermark_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 9,
    name: "tombstone_floor_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 10,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "not_modified",
    kind: "scalar",
    T: 8
  }]),
  CheckAgentStoreVersionsRequest = proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: CheckAgentStoreVersionsRequest_Entry,
    repeated: !0
  }]),
  CheckAgentStoreVersionsRequest_Entry = proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest.Entry", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "token",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "prefer_complete_flat_store",
    kind: "scalar",
    T: 8
  }], {
    localName: "CheckAgentStoreVersionsRequest_Entry"
  }),
  CheckAgentStoreVersionsResponse = proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: CheckAgentStoreVersionsResponse_Result,
    repeated: !0
  }]),
  CheckAgentStoreVersionsResponse_Status = proto3.makeEnum("aiserver.v1.CheckAgentStoreVersionsResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_UNCHANGED",
    localName: "UNCHANGED"
  }, {
    no: 2,
    name: "STATUS_CHANGED",
    localName: "CHANGED"
  }, {
    no: 3,
    name: "STATUS_UNAUTHORIZED",
    localName: "UNAUTHORIZED"
  }, {
    no: 4,
    name: "STATUS_ERROR",
    localName: "ERROR"
  }]),
  CheckAgentStoreVersionsResponse_Result = proto3.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse.Result", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(CheckAgentStoreVersionsResponse_Status)
  }, {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "tombstone_watermark_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "tombstone_floor_ms",
    kind: "scalar",
    T: 3
  }], {
    localName: "CheckAgentStoreVersionsResponse_Result"
  }),
  AgentStoreReadInstruction = proto3.makeMessageType("aiserver.v1.AgentStoreReadInstruction", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  PresignAgentStoreReadsRequest = proto3.makeMessageType("aiserver.v1.PresignAgentStoreReadsRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rel_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PresignAgentStoreReadsResponse = proto3.makeMessageType("aiserver.v1.PresignAgentStoreReadsResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: AgentStoreReadInstruction,
    repeated: !0
  }]),
  AgentStoreMultipartUploadPartDescriptor = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartDescriptor", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "offset_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 4,
    name: "checksum_sha256",
    kind: "scalar",
    T: 12
  }]),
  AgentStoreWriteFileEntry = proto3.makeMessageType("aiserver.v1.AgentStoreWriteFileEntry", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "base_etag",
    kind: "scalar",
    T: 9,
    oneof: "precondition"
  }, {
    no: 5,
    name: "expect_absent",
    kind: "scalar",
    T: 8,
    oneof: "precondition"
  }, {
    no: 6,
    name: "multipart_parts",
    kind: "message",
    T: AgentStoreMultipartUploadPartDescriptor,
    repeated: !0
  }]),
  AgentStoreConflictWriteInstruction = proto3.makeMessageType("aiserver.v1.AgentStoreConflictWriteInstruction", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "multipart",
    kind: "message",
    T: AgentStoreMultipartWriteInstruction,
    opt: !0
  }]),
  AgentStoreLockRedirect = proto3.makeMessageType("aiserver.v1.AgentStoreLockRedirect", () => [{
    no: 1,
    name: "holder",
    kind: "message",
    T: AgentStoreFileLockHolder,
    opt: !0
  }, {
    no: 2,
    name: "conflict_rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "lock_expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  AgentStoreWriteInstruction = proto3.makeMessageType("aiserver.v1.AgentStoreWriteInstruction", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "conflict",
    kind: "message",
    T: AgentStoreConflictWriteInstruction,
    opt: !0
  }, {
    no: 6,
    name: "lock_redirect",
    kind: "message",
    T: AgentStoreLockRedirect,
    opt: !0
  }, {
    no: 7,
    name: "multipart",
    kind: "message",
    T: AgentStoreMultipartWriteInstruction,
    opt: !0
  }, {
    no: 8,
    name: "primary_precondition_failed",
    kind: "scalar",
    T: 8
  }]),
  AgentStoreMultipartWriteInstruction = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteInstruction", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: AgentStoreMultipartUploadContext
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: AgentStoreMultipartUploadPartInstruction,
    repeated: !0
  }, {
    no: 3,
    name: "part_urls_expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  AgentStoreMultipartUploadPartInstruction = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartInstruction", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "headers",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 4,
    name: "offset_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }]),
  AgentStoreMultipartUploadContext = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadContext", () => [{
    no: 1,
    name: "upload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "size_bytes",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "expected_part_count",
    kind: "scalar",
    T: 13
  }, {
    no: 7,
    name: "base_etag",
    kind: "scalar",
    T: 9,
    oneof: "precondition"
  }, {
    no: 8,
    name: "expect_absent",
    kind: "scalar",
    T: 8,
    oneof: "precondition"
  }, {
    no: 9,
    name: "session_id",
    kind: "scalar",
    T: 9
  }]),
  PresignAgentStoreWritesRequest = proto3.makeMessageType("aiserver.v1.PresignAgentStoreWritesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: AgentStoreWriteFileEntry,
    repeated: !0
  }, {
    no: 3,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "lock_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "lock_client_uuid",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "supports_signed_content_length",
    kind: "scalar",
    T: 8
  }]),
  PresignAgentStoreWritesResponse = proto3.makeMessageType("aiserver.v1.PresignAgentStoreWritesResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: AgentStoreWriteInstruction,
    repeated: !0
  }]),
  AgentStoreMultipartUploadedPart = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartUploadedPart", () => [{
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "etag",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "checksum_sha256",
    kind: "scalar",
    T: 12
  }]),
  AgentStoreMultipartWriteCompletion = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteCompletion", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: AgentStoreMultipartUploadContext
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: AgentStoreMultipartUploadedPart,
    repeated: !0
  }]),
  CompleteAgentStoreMultipartWritesRequest = proto3.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "completions",
    kind: "message",
    T: AgentStoreMultipartWriteCompletion,
    repeated: !0
  }]),
  AgentStoreMultipartWriteSuccess = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteSuccess", () => [{
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  AgentStoreMultipartOperationFailure = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartOperationFailure", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreMultipartOperationFailureCode)
  }]),
  AgentStoreMultipartWriteResult = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteResult", () => [{
    no: 1,
    name: "input_index",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "success",
    kind: "message",
    T: AgentStoreMultipartWriteSuccess,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: AgentStoreMultipartOperationFailure,
    oneof: "outcome"
  }]),
  CompleteAgentStoreMultipartWritesResponse = proto3.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: AgentStoreMultipartWriteResult,
    repeated: !0
  }]),
  AgentStoreMultipartWriteAbort = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartWriteAbort", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: AgentStoreMultipartUploadContext
  }]),
  AbortAgentStoreMultipartWritesRequest = proto3.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uploads",
    kind: "message",
    T: AgentStoreMultipartWriteAbort,
    repeated: !0
  }]),
  AgentStoreMultipartAbortSuccess = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartAbortSuccess", () => [{
    no: 1,
    name: "already_finished",
    kind: "scalar",
    T: 8
  }]),
  AgentStoreMultipartAbortResult = proto3.makeMessageType("aiserver.v1.AgentStoreMultipartAbortResult", () => [{
    no: 1,
    name: "input_index",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "success",
    kind: "message",
    T: AgentStoreMultipartAbortSuccess,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: AgentStoreMultipartOperationFailure,
    oneof: "outcome"
  }]),
  AbortAgentStoreMultipartWritesResponse = proto3.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: AgentStoreMultipartAbortResult,
    repeated: !0
  }]),
  AgentStoreFileLockHolder = proto3.makeMessageType("aiserver.v1.AgentStoreFileLockHolder", () => [{
    no: 1,
    name: "client_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pid",
    kind: "scalar",
    T: 13
  }]),
  AcquireAgentStoreFileLockRequest = proto3.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "holder",
    kind: "message",
    T: AgentStoreFileLockHolder
  }, {
    no: 4,
    name: "acquisition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "ttl_seconds",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  AcquireAgentStoreFileLockResponse = proto3.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockResponse", () => [{
    no: 1,
    name: "acquired",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "lock_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "current_holder",
    kind: "message",
    T: AgentStoreFileLockHolder,
    opt: !0
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  RenewAgentStoreFileLockRequest = proto3.makeMessageType("aiserver.v1.RenewAgentStoreFileLockRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "lock_token",
    kind: "scalar",
    T: 9
  }])