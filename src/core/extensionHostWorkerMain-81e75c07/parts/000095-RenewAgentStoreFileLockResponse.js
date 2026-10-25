RenewAgentStoreFileLockResponse = proto3.makeMessageType("aiserver.v1.RenewAgentStoreFileLockResponse", () => [{
    no: 1,
    name: "renewed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  ReleaseAgentStoreFileLockRequest = proto3.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockRequest", () => [{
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
  }]),
  ReleaseAgentStoreFileLockResponse = proto3.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockResponse", () => [{
    no: 1,
    name: "released",
    kind: "scalar",
    T: 8
  }]),
  GetAgentStoreFileLockRequest = proto3.makeMessageType("aiserver.v1.GetAgentStoreFileLockRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }]),
  GetAgentStoreFileLockResponse = proto3.makeMessageType("aiserver.v1.GetAgentStoreFileLockResponse", () => [{
    no: 1,
    name: "held",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "holder",
    kind: "message",
    T: AgentStoreFileLockHolder,
    opt: !0
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  AgentStoreDeleteFileEntry = proto3.makeMessageType("aiserver.v1.AgentStoreDeleteFileEntry", () => [{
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
  AgentStoreDeleteFileResult = proto3.makeMessageType("aiserver.v1.AgentStoreDeleteFileResult", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreDeleteFileStatus)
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
  DeleteAgentStoreFilesRequest = proto3.makeMessageType("aiserver.v1.DeleteAgentStoreFilesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: AgentStoreDeleteFileEntry,
    repeated: !0
  }]),
  DeleteAgentStoreFilesResponse = proto3.makeMessageType("aiserver.v1.DeleteAgentStoreFilesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: AgentStoreDeleteFileResult,
    repeated: !0
  }]),
  RmdirAgentStoreRequest = proto3.makeMessageType("aiserver.v1.RmdirAgentStoreRequest", () => [{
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
  RmdirAgentStoreResponse = proto3.makeMessageType("aiserver.v1.RmdirAgentStoreResponse", []),
  AgentStoreUndeleteFileEntry = proto3.makeMessageType("aiserver.v1.AgentStoreUndeleteFileEntry", () => [{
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
  AgentStoreUndeleteFileResult = proto3.makeMessageType("aiserver.v1.AgentStoreUndeleteFileResult", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(AgentStoreUndeleteFileStatus)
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
  UndeleteAgentStoreFilesRequest = proto3.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: AgentStoreUndeleteFileEntry,
    repeated: !0
  }]),
  UndeleteAgentStoreFilesResponse = proto3.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: AgentStoreUndeleteFileResult,
    repeated: !0
  }]),
  ListAgentStoreTombstonesRequest = proto3.makeMessageType("aiserver.v1.ListAgentStoreTombstonesRequest", () => [{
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
  ListAgentStoreTombstonesResponse = proto3.makeMessageType("aiserver.v1.ListAgentStoreTombstonesResponse", () => [{
    no: 1,
    name: "tombstones",
    kind: "message",
    T: AgentStoreTombstone,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  SharedAgentStoreInfo = proto3.makeMessageType("aiserver.v1.SharedAgentStoreInfo", () => [{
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
    T: proto3.getEnumType(AgentStoreShareVisibility)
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
  ShareAgentStoreRequest = proto3.makeMessageType("aiserver.v1.ShareAgentStoreRequest", () => [{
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
    T: AgentStoreSourceRef
  }]),
  ShareAgentStoreResponse = proto3.makeMessageType("aiserver.v1.ShareAgentStoreResponse", () => [{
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
  UnshareAgentStoreRequest = proto3.makeMessageType("aiserver.v1.UnshareAgentStoreRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  UnshareAgentStoreResponse = proto3.makeMessageType("aiserver.v1.UnshareAgentStoreResponse", []),
  ListSharedAgentStoresRequest = proto3.makeMessageType("aiserver.v1.ListSharedAgentStoresRequest", () => [{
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
    T: proto3.getEnumType(ListSharedAgentStoresScope),
    opt: !0
  }, {
    no: 6,
    name: "created_before_share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SharedAgentStoreListing = proto3.makeMessageType("aiserver.v1.SharedAgentStoreListing", () => [{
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
    T: proto3.getEnumType(AgentStoreShareVisibility)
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
    T: proto3.getEnumType(AgentStoreKind)
  }, {
    no: 13,
    name: "source",
    kind: "message",
    T: AgentStoreSourceRef
  }]),
  ListSharedAgentStoresResponse = proto3.makeMessageType("aiserver.v1.ListSharedAgentStoresResponse", () => [{
    no: 1,
    name: "listings",
    kind: "message",
    T: SharedAgentStoreListing,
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
  AgentStoreService = {
    typeName: "aiserver.v1.AgentStoreService",
    methods: {
      listAgentStores: {
        name: "ListAgentStores",
        I: ListAgentStoresRequest,
        O: ListAgentStoresResponse,
        kind: MethodKind.Unary
      },
      listAgentStoreEntries: {
        name: "ListAgentStoreEntries",
        I: ListAgentStoreEntriesRequest,
        O: ListAgentStoreEntriesResponse,
        kind: MethodKind.Unary
      },
      readAgentStoreFile: {
        name: "ReadAgentStoreFile",
        I: ReadAgentStoreFileRequest,
        O: ReadAgentStoreFileResponse,
        kind: MethodKind.Unary
      },
      writeAgentStoreDocument: {
        name: "WriteAgentStoreDocument",
        I: WriteAgentStoreDocumentRequest,
        O: WriteAgentStoreDocumentResponse,
        kind: MethodKind.Unary
      },
      setAgentStoreDocumentVisibility: {
        name: "SetAgentStoreDocumentVisibility",
        I: SetAgentStoreDocumentVisibilityRequest,
        O: SetAgentStoreDocumentVisibilityResponse,
        kind: MethodKind.Unary
      },
      mintAgentStoreToken: {
        name: "MintAgentStoreToken",
        I: MintAgentStoreTokenRequest,
        O: MintAgentStoreTokenResponse,
        kind: MethodKind.Unary
      },
      listAgentStoreFiles: {
        name: "ListAgentStoreFiles",
        I: ListAgentStoreFilesRequest,
        O: ListAgentStoreFilesResponse,
        kind: MethodKind.Unary
      },
      listAgentStoreDirectory: {
        name: "ListAgentStoreDirectory",
        I: ListAgentStoreDirectoryRequest,
        O: ListAgentStoreDirectoryResponse,
        kind: MethodKind.Unary
      },
      checkAgentStoreVersions: {
        name: "CheckAgentStoreVersions",
        I: CheckAgentStoreVersionsRequest,
        O: CheckAgentStoreVersionsResponse,
        kind: MethodKind.Unary
      },
      presignAgentStoreReads: {
        name: "PresignAgentStoreReads",
        I: PresignAgentStoreReadsRequest,
        O: PresignAgentStoreReadsResponse,
        kind: MethodKind.Unary
      },
      presignAgentStoreWrites: {
        name: "PresignAgentStoreWrites",
        I: PresignAgentStoreWritesRequest,
        O: PresignAgentStoreWritesResponse,
        kind: MethodKind.Unary
      },
      completeAgentStoreMultipartWrites: {
        name: "CompleteAgentStoreMultipartWrites",
        I: CompleteAgentStoreMultipartWritesRequest,
        O: CompleteAgentStoreMultipartWritesResponse,
        kind: MethodKind.Unary
      },
      abortAgentStoreMultipartWrites: {
        name: "AbortAgentStoreMultipartWrites",
        I: AbortAgentStoreMultipartWritesRequest,
        O: AbortAgentStoreMultipartWritesResponse,
        kind: MethodKind.Unary
      },
      acquireAgentStoreFileLock: {
        name: "AcquireAgentStoreFileLock",
        I: AcquireAgentStoreFileLockRequest,
        O: AcquireAgentStoreFileLockResponse,
        kind: MethodKind.Unary
      },
      renewAgentStoreFileLock: {
        name: "RenewAgentStoreFileLock",
        I: RenewAgentStoreFileLockRequest,
        O: RenewAgentStoreFileLockResponse,
        kind: MethodKind.Unary
      },
      releaseAgentStoreFileLock: {
        name: "ReleaseAgentStoreFileLock",
        I: ReleaseAgentStoreFileLockRequest,
        O: ReleaseAgentStoreFileLockResponse,
        kind: MethodKind.Unary
      },
      getAgentStoreFileLock: {
        name: "GetAgentStoreFileLock",
        I: GetAgentStoreFileLockRequest,
        O: GetAgentStoreFileLockResponse,
        kind: MethodKind.Unary
      },
      deleteAgentStoreFiles: {
        name: "DeleteAgentStoreFiles",
        I: DeleteAgentStoreFilesRequest,
        O: DeleteAgentStoreFilesResponse,
        kind: MethodKind.Unary
      },
      rmdirAgentStore: {
        name: "RmdirAgentStore",
        I: RmdirAgentStoreRequest,
        O: RmdirAgentStoreResponse,
        kind: MethodKind.Unary
      },
      undeleteAgentStoreFiles: {
        name: "UndeleteAgentStoreFiles",
        I: UndeleteAgentStoreFilesRequest,
        O: UndeleteAgentStoreFilesResponse,
        kind: MethodKind.Unary
      },
      listAgentStoreTombstones: {
        name: "ListAgentStoreTombstones",
        I: ListAgentStoreTombstonesRequest,
        O: ListAgentStoreTombstonesResponse,
        kind: MethodKind.Unary
      },
      shareAgentStore: {
        name: "ShareAgentStore",
        I: ShareAgentStoreRequest,
        O: ShareAgentStoreResponse,
        kind: MethodKind.Unary
      },
      unshareAgentStore: {
        name: "UnshareAgentStore",
        I: UnshareAgentStoreRequest,
        O: UnshareAgentStoreResponse,
        kind: MethodKind.Unary
      },
      listSharedAgentStores: {
        name: "ListSharedAgentStores",
        I: ListSharedAgentStoresRequest,
        O: ListSharedAgentStoresResponse,
        kind: MethodKind.Unary
      }
    }
  },
  RepositoryService = {
    typeName: "aiserver.v1.RepositoryService",
    methods: {
      fastRepoInitHandshake: {
        name: "FastRepoInitHandshake",
        I: FastRepoInitHandshakeRequest,
        O: FastRepoInitHandshakeResponse,
        kind: MethodKind.Unary
      },
      syncMerkleSubtree: {
        name: "SyncMerkleSubtree",
        I: SyncMerkleSubtreeRequest,
        O: SyncMerkleSubtreeResponse,
        kind: MethodKind.Unary
      },
      fastUpdateFile: {
        name: "FastUpdateFile",
        I: FastUpdateFileRequest,
        O: FastUpdateFileResponse,
        kind: MethodKind.Unary
      },
      searchRepositoryV2: {
        name: "SearchRepositoryV2",
        I: SearchRepositoryRequest,
        O: SearchRepositoryResponse,
        kind: MethodKind.Unary
      },
      removeRepositoryV2: {
        name: "RemoveRepositoryV2",
        I: RemoveRepositoryRequest,
        O: RemoveRepositoryResponse,
        kind: MethodKind.Unary
      },
      fastRepoInitHandshakeV2: {
        name: "FastRepoInitHandshakeV2",
        I: FastRepoInitHandshakeV2Request,
        O: FastRepoInitHandshakeV2Response,
        kind: MethodKind.Unary
      },
      syncMerkleSubtreeV2: {
        name: "SyncMerkleSubtreeV2",
        I: SyncMerkleSubtreeV2Request,
        O: SyncMerkleSubtreeV2Response,
        kind: MethodKind.Unary
      },
      fastUpdateFileV2: {
        name: "FastUpdateFileV2",
        I: FastUpdateFileV2Request,
        O: FastUpdateFileV2Response,
        kind: MethodKind.Unary
      },
      fastRepoSyncComplete: {
        name: "FastRepoSyncComplete",
        I: FastRepoSyncCompleteRequest,
        O: FastRepoSyncCompleteResponse,
        kind: MethodKind.Unary
      },
      semSearchFast: {
        name: "SemSearchFast",
        I: SemSearchRequest,
        O: SemSearchResponse,
        kind: MethodKind.ServerStreaming
      },
      semSearch: {
        name: "SemSearch",
        I: SemSearchRequest,
        O: SemSearchResponse,
        kind: MethodKind.ServerStreaming
      },
      ensureIndexCreated: {
        name: "EnsureIndexCreated",
        I: EnsureIndexCreatedRequest,
        O: EnsureIndexCreatedResponse,
        kind: MethodKind.Unary
      },
      getHighLevelFolderDescription: {
        name: "GetHighLevelFolderDescription",
        I: GetHighLevelFolderDescriptionRequest,
        O: GetHighLevelFolderDescriptionResponse,
        kind: MethodKind.Unary
      },
      getEmbeddings: {
        name: "GetEmbeddings",
        I: GetEmbeddingsRequest,
        O: GetEmbeddingsResponse,
        kind: MethodKind.Unary
      },
      getUploadLimits: {
        name: "GetUploadLimits",
        I: GetUploadLimitsRequest,
        O: GetUploadLimitsResponse,
        kind: MethodKind.Unary
      },
      getNumFilesToSend: {
        name: "GetNumFilesToSend",
        I: GetNumFilesToSendRequest,
        O: GetNumFilesToSendResponse,
        kind: MethodKind.Unary
      },
      getAvailableChunkingStrategies: {
        name: "GetAvailableChunkingStrategies",
        I: GetAvailableChunkingStrategiesRequest,
        O: GetAvailableChunkingStrategiesResponse,
        kind: MethodKind.Unary
      },
      getLineNumberClassifications: {
        name: "GetLineNumberClassifications",
        I: GetLineNumberClassificationsRequest,
        O: GetLineNumberClassificationsResponse,
        kind: MethodKind.ServerStreaming
      },
      getCopyStatus: {
        name: "GetCopyStatus",
        I: GetCopyStatusRequest,
        O: GetCopyStatusResponse,
        kind: MethodKind.Unary
      }
    }
  },
  GitIndexService = {
    typeName: "aiserver.v1.GitIndexService",
    methods: {
      repoHistoryInitHandshake: {
        name: "RepoHistoryInitHandshake",
        I: RepoHistoryInitHandshakeRequest,
        O: RepoHistoryInitHandshakeResponse,
        kind: MethodKind.Unary
      },
      repoHistorySyncOne: {
        name: "RepoHistorySyncOne",
        I: RepoHistorySyncOneRequest,
        O: RepoHistorySyncOneResponse,
        kind: MethodKind.Unary
      },
      repoHistorySyncComplete: {
        name: "RepoHistorySyncComplete",
        I: RepoHistorySyncCompleteRequest,
        O: RepoHistorySyncCompleteResponse,
        kind: MethodKind.Unary
      },
      removeRepoHistory: {
        name: "RemoveRepoHistory",
        I: RemoveRepoHistoryRequest,
        O: RemoveRepoHistoryResponse,
        kind: MethodKind.Unary
      },
      searchPRHistory: {
        name: "SearchPRHistory",
        I: SearchPRHistoryRequest,
        O: SearchPRHistoryResponse,
        kind: MethodKind.Unary
      },
      getPRIndexingStatus: {
        name: "GetPRIndexingStatus",
        I: GetPRIndexingStatusRequest,
        O: GetPRIndexingStatusResponse,
        kind: MethodKind.Unary
      }
    }
  },
  AiProjectStepType = proto3.makeEnum("aiserver.v1.AiProjectStepType", [{
    no: 0,
    name: "AI_PROJECT_STEP_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AI_PROJECT_STEP_TYPE_READ_WRITE_FILE",
    localName: "READ_WRITE_FILE"
  }, {
    no: 2,
    name: "AI_PROJECT_STEP_TYPE_RUN_TERM",
    localName: "RUN_TERM"
  }, {
    no: 3,
    name: "AI_PROJECT_STEP_TYPE_CREATE_RM_FILES",
    localName: "CREATE_RM_FILES"
  }]),
  AiProjectAgentInitRequest = proto3.makeMessageType("aiserver.v1.AiProjectAgentInitRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  MessagePayload = proto3.makeMessageType("aiserver.v1.MessagePayload", () => [{
    no: 1,
    name: "full_user_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "full_bot_message",
    kind: "scalar",
    T: 9
  }]),
  AiProjectClarification = proto3.makeMessageType("aiserver.v1.AiProjectClarification", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: MessagePayload,
    oneof: "response"
  }]),
  AiProjectClarificationRequest = proto3.makeMessageType("aiserver.v1.AiProjectClarificationRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "clarification_response",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: PureMessage,
    repeated: !0
  }]),
  AiProjectClarificationResponse = proto3.makeMessageType("aiserver.v1.AiProjectClarificationResponse", () => [{
    no: 1,
    name: "clarification",
    kind: "message",
    T: AiProjectClarification,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_clarification",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  AiProjectAgentPlanRequest = proto3.makeMessageType("aiserver.v1.AiProjectAgentPlanRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: PureMessage,
    repeated: !0
  }]),
  AiProjectAgentPlanResponse = proto3.makeMessageType("aiserver.v1.AiProjectAgentPlanResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: MessagePayload,
    oneof: "response"
  }]),
  AiProjectPlanFeedbackRequest = proto3.makeMessageType("aiserver.v1.AiProjectPlanFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: PureMessage,
    repeated: !0
  }, {
    no: 3,
    name: "feedback_or_progress",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }]),
  AiProjectPlanFeedbackResponse = proto3.makeMessageType("aiserver.v1.AiProjectPlanFeedbackResponse", () => [{
    no: 1,
    name: "revised_plan",
    kind: "message",
    T: AiProjectAgentPlanResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  AiProjectBreakdownRequest = proto3.makeMessageType("aiserver.v1.AiProjectBreakdownRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spec",
    kind: "scalar",
    T: 9
  }]),
  AiProjectBreakdownResponse = proto3.makeMessageType("aiserver.v1.AiProjectBreakdownResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "step",
    kind: "message",
    T: AiProjectBreakdownResponse_Step,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: MessagePayload,
    oneof: "response"
  }]),
  AiProjectBreakdownResponse_Step = proto3.makeMessageType("aiserver.v1.AiProjectBreakdownResponse.Step", () => [{
    no: 1,
    name: "step_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "step_type",
    kind: "enum",
    T: proto3.getEnumType(AiProjectStepType)
  }], {
    localName: "AiProjectBreakdownResponse_Step"
  }),
  AiProjectBreakdownFeedbackRequest = proto3.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: PureMessage,
    repeated: !0
  }, {
    no: 3,
    name: "feedback_or_progress",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }]),
  AiProjectBreakdownFeedbackResponse = proto3.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackResponse", () => [{
    no: 1,
    name: "revised_breakdown",
    kind: "message",
    T: AiProjectBreakdownResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  AiProjectStepRequest = proto3.makeMessageType("aiserver.v1.AiProjectStepRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_breakdown",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "step_type",
    kind: "enum",
    T: proto3.getEnumType(AiProjectStepType)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: proto3.getEnumType(ShellType)
  }]),
  AiProjectStepResponse = proto3.makeMessageType("aiserver.v1.AiProjectStepResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: MessagePayload,
    oneof: "response"
  }, {
    no: 5,
    name: "step_payload",
    kind: "message",
    T: AiProjectStepResponse_StepPayload,
    oneof: "response"
  }, {
    no: 4,
    name: "step_type",
    kind: "enum",
    T: proto3.getEnumType(AiProjectStepType)
  }]),
  AiProjectStepResponse_WriteCode = proto3.makeMessageType("aiserver.v1.AiProjectStepResponse.WriteCode", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_WriteCode"
  }),
  AiProjectStepResponse_ReviseCode = proto3.makeMessageType("aiserver.v1.AiProjectStepResponse.ReviseCode", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_ReviseCode"
  }),
  AiProjectStepResponse_RunTerm = proto3.makeMessageType("aiserver.v1.AiProjectStepResponse.RunTerm", () => [{
    no: 1,
    name: "command_batch_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "response",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_RunTerm"
  }),
  AiProjectStepResponse_CreatingFiles = proto3.makeMessageType("aiserver.v1.AiProjectStepResponse.CreatingFiles", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9,
    oneof: "payload"
  }, {
    no: 2,
    name: "directory",
    kind: "scalar",
    T: 9,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_CreatingFiles"
  }),
  AiProjectStepResponse_StepPayload = proto3.makeMessageType("aiserver.v1.AiProjectStepResponse.StepPayload", () => [{
    no: 5,
    name: "write_code",
    kind: "message",
    T: AiProjectStepResponse_WriteCode,
    oneof: "payload"
  }, {
    no: 6,
    name: "run_term",
    kind: "message",
    T: AiProjectStepResponse_RunTerm,
    oneof: "payload"
  }, {
    no: 7,
    name: "creating_files",
    kind: "message",
    T: AiProjectStepResponse_CreatingFiles,
    oneof: "payload"
  }, {
    no: 8,
    name: "revise_code",
    kind: "message",
    T: AiProjectStepResponse_ReviseCode,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_StepPayload"
  }),
  AiProjectStepResponseWrapped = proto3.makeMessageType("aiserver.v1.AiProjectStepResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: AiProjectStepResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  AiProjectStepFeedbackRequest = proto3.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: ModelDetails
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_breakdown",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "step_type",
    kind: "enum",
    T: proto3.getEnumType(AiProjectStepType)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: proto3.getEnumType(ShellType)
  }, {
    no: 7,
    name: "previous_feedback_messages",
    kind: "message",
    T: PureMessage,
    repeated: !0
  }, {
    no: 8,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "modify_code_payload",
    kind: "message",
    T: AiProjectStepFeedbackRequest_ModifyCodePayload,
    oneof: "feedback_payload"
  }]),
  AiProjectStepFeedbackRequest_ModifyCodePayload = proto3.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest.ModifyCodePayload", () => [{
    no: 1,
    name: "files_to_modify",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "feedback_text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepFeedbackRequest_ModifyCodePayload"
  }),
  AiProjectStepFeedbackResponse = proto3.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponse", () => [{
    no: 1,
    name: "response_from_feedback",
    kind: "message",
    T: AiProjectStepResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  AiProjectStepFeedbackResponseWrapped = proto3.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: AiProjectStepFeedbackResponse,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  AiProjectService = {
    typeName: "aiserver.v1.AiProjectService",
    methods: {
      aiProjectAgentInit: {
        name: "AiProjectAgentInit",
        I: AiProjectAgentInitRequest,
        O: AiProjectClarificationResponse,
        kind: MethodKind.ServerStreaming
      },
      aiProjectClarification: {
        name: "AiProjectClarification",
        I: AiProjectClarificationRequest,
        O: AiProjectClarificationResponse,
        kind: MethodKind.ServerStreaming
      },
      aiProjectPlan: {
        name: "AiProjectPlan",
        I: AiProjectAgentPlanRequest,
        O: AiProjectAgentPlanResponse,
        kind: MethodKind.ServerStreaming
      },
      aiProjectPlanFeedback: {
        name: "AiProjectPlanFeedback",
        I: AiProjectPlanFeedbackRequest,
        O: AiProjectPlanFeedbackResponse,
        kind: MethodKind.ServerStreaming
      },
      aiProjectBreakdown: {
        name: "AiProjectBreakdown",
        I: AiProjectBreakdownRequest,
        O: AiProjectBreakdownResponse,
        kind: MethodKind.ServerStreaming
      },
      aiProjectBreakdownFeedback: {
        name: "AiProjectBreakdownFeedback",
        I: AiProjectBreakdownFeedbackRequest,
        O: AiProjectBreakdownFeedbackResponse,
        kind: MethodKind.ServerStreaming
      },
      aiProjectStep: {
        name: "AiProjectStep",
        I: AiProjectStepRequest,
        O: AiProjectStepResponseWrapped,
        kind: MethodKind.ServerStreaming
      },
      aiProjectStepFeedback: {
        name: "AiProjectStepFeedback",
        I: AiProjectStepFeedbackRequest,
        O: AiProjectStepFeedbackResponseWrapped,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  ReportModeSelectionRequest = proto3.makeMessageType("aiserver.v1.ReportModeSelectionRequest", () => [{
    no: 1,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "debug_info",
    kind: "message",
    T: CmdKDebugInfo
  }]),
  ReportModeSelectionResponse = proto3.makeMessageType("aiserver.v1.ReportModeSelectionResponse", []),
  RecordAcceptedPatchRequest = proto3.makeMessageType("aiserver.v1.RecordAcceptedPatchRequest", () => [{
    no: 1,
    name: "patch_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "patch_string",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reflection",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "debug_info",
    kind: "message",
    T: CmdKDebugInfo
  }]),
  RecordAcceptedPatchResponse = proto3.makeMessageType("aiserver.v1.RecordAcceptedPatchResponse", []),
  OpusChainGetFilePathsRequest = proto3.makeMessageType("aiserver.v1.OpusChainGetFilePathsRequest", () => [{
    no: 1,
    name: "ans",
    kind: "scalar",
    T: 9
  }]),
  OpusChainGetFilePathsResponse = proto3.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "message",
    T: OpusChainGetFilePathsResponse_Path,
    repeated: !0
  }]),
  OpusChainGetFilePathsResponse_Path = proto3.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse.Path", () => [{
    no: 1,
    name: "raw_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "interesting_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }], {
    localName: "OpusChainGetFilePathsResponse_Path"
  }),
  OpusChainReflectRequest = proto3.makeMessageType("aiserver.v1.OpusChainReflectRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "old_file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "new_file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "patch_string",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "override_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "override_token_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "lints",
    kind: "message",
    T: GetLintsForChangeResponse
  }]),
  OpusChainReflectResponse = proto3.makeMessageType("aiserver.v1.OpusChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: OpusChainReflectResponse_Decision
  }]),
  OpusChainReflectResponse_AcceptDecision = proto3.makeMessageType("aiserver.v1.OpusChainReflectResponse.AcceptDecision", [], {
    localName: "OpusChainReflectResponse_AcceptDecision"
  }),
  OpusChainReflectResponse_RetryWithoutMoreInformationDecision = proto3.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "OpusChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  OpusChainReflectResponse_RetryWithCodebaseQuestionDecision = proto3.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "OpusChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  OpusChainReflectResponse_Decision = proto3.makeMessageType("aiserver.v1.OpusChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: OpusChainReflectResponse_AcceptDecision,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: OpusChainReflectResponse_RetryWithoutMoreInformationDecision,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: OpusChainReflectResponse_RetryWithCodebaseQuestionDecision,
    oneof: "decision"
  }], {
    localName: "OpusChainReflectResponse_Decision"
  }),
  OpusChainGetFileInstructionRequest = proto3.makeMessageType("aiserver.v1.OpusChainGetFileInstructionRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }]),
  OpusChainGetFileInstructionResponse = proto3.makeMessageType("aiserver.v1.OpusChainGetFileInstructionResponse", () => [{
    no: 1,
    name: "file_instruction",
    kind: "scalar",
    T: 9
  }])