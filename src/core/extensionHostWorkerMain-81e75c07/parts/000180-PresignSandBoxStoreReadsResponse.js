PresignSandBoxStoreReadsResponse = proto3.makeMessageType("aiserver.v1.PresignSandBoxStoreReadsResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: SandBoxStoreReadInstruction,
    repeated: !0
  }]),
  StatSandBoxStoreObjectRequest = proto3.makeMessageType("aiserver.v1.StatSandBoxStoreObjectRequest", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }]),
  StatSandBoxStoreObjectResponse = proto3.makeMessageType("aiserver.v1.StatSandBoxStoreObjectResponse", () => [{
    no: 1,
    name: "exists",
    kind: "scalar",
    T: 8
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
  ListSandBoxStoreObjectsRequest = proto3.makeMessageType("aiserver.v1.ListSandBoxStoreObjectsRequest", () => [{
    no: 1,
    name: "prefix",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "max_entries",
    kind: "scalar",
    T: 5
  }]),
  SandBoxStoreObjectEntry = proto3.makeMessageType("aiserver.v1.SandBoxStoreObjectEntry", () => [{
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
  ListSandBoxStoreObjectsResponse = proto3.makeMessageType("aiserver.v1.ListSandBoxStoreObjectsResponse", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: SandBoxStoreObjectEntry,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
  }]),
  MintSandVoiceCallSecretRequest = proto3.makeMessageType("aiserver.v1.MintSandVoiceCallSecretRequest", () => [{
    no: 1,
    name: "model",
    kind: "scalar",
    T: 9
  }]),
  MintSandVoiceCallSecretResponse = proto3.makeMessageType("aiserver.v1.MintSandVoiceCallSecretResponse", () => [{
    no: 1,
    name: "client_secret",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expires_at_unix_seconds",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "websocket_url",
    kind: "scalar",
    T: 9
  }]),
  SandBoxService = {
    typeName: "aiserver.v1.SandBoxService",
    methods: {
      ensureSandBox: {
        name: "EnsureSandBox",
        I: EnsureSandBoxRequest,
        O: EnsureSandBoxResponse,
        kind: MethodKind.Unary
      },
      ensureSandBoxWindow: {
        name: "EnsureSandBoxWindow",
        I: EnsureSandBoxWindowRequest,
        O: EnsureSandBoxResponse,
        kind: MethodKind.Unary
      },
      recreateSandBox: {
        name: "RecreateSandBox",
        I: RecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      forceRecreateSandBox: {
        name: "ForceRecreateSandBox",
        I: ForceRecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminRecreateSandBox: {
        name: "AdminRecreateSandBox",
        I: AdminRecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminForceRecreateSandBox: {
        name: "AdminForceRecreateSandBox",
        I: AdminForceRecreateSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminBreakGlassDeleteSandBoxPod: {
        name: "AdminBreakGlassDeleteSandBoxPod",
        I: AdminBreakGlassDeleteSandBoxPodRequest,
        O: AdminBreakGlassDeleteSandBoxPodResponse,
        kind: MethodKind.Unary
      },
      presignSandBoxStoreWrites: {
        name: "PresignSandBoxStoreWrites",
        I: PresignSandBoxStoreWritesRequest,
        O: PresignSandBoxStoreWritesResponse,
        kind: MethodKind.Unary
      },
      completeSandBoxStoreMultipartWrites: {
        name: "CompleteSandBoxStoreMultipartWrites",
        I: CompleteSandBoxStoreMultipartWritesRequest,
        O: CompleteSandBoxStoreMultipartWritesResponse,
        kind: MethodKind.Unary
      },
      commitSandBoxStoreManifest: {
        name: "CommitSandBoxStoreManifest",
        I: CommitSandBoxStoreManifestRequest,
        O: CommitSandBoxStoreManifestResponse,
        kind: MethodKind.Unary
      },
      abortSandBoxStoreMultipartWrites: {
        name: "AbortSandBoxStoreMultipartWrites",
        I: AbortSandBoxStoreMultipartWritesRequest,
        O: AbortSandBoxStoreMultipartWritesResponse,
        kind: MethodKind.Unary
      },
      presignSandBoxStoreReads: {
        name: "PresignSandBoxStoreReads",
        I: PresignSandBoxStoreReadsRequest,
        O: PresignSandBoxStoreReadsResponse,
        kind: MethodKind.Unary
      },
      statSandBoxStoreObject: {
        name: "StatSandBoxStoreObject",
        I: StatSandBoxStoreObjectRequest,
        O: StatSandBoxStoreObjectResponse,
        kind: MethodKind.Unary
      },
      listSandBoxStoreObjects: {
        name: "ListSandBoxStoreObjects",
        I: ListSandBoxStoreObjectsRequest,
        O: ListSandBoxStoreObjectsResponse,
        kind: MethodKind.Unary
      },
      adminGetSandBoxStoreStatus: {
        name: "AdminGetSandBoxStoreStatus",
        I: AdminSandBoxStoreStatusRequest,
        O: AdminSandBoxStoreStatusResponse,
        kind: MethodKind.Unary
      },
      adminUpdateSandBoxHost: {
        name: "AdminUpdateSandBoxHost",
        I: AdminUpdateSandBoxHostRequest,
        O: AdminUpdateSandBoxHostResponse,
        kind: MethodKind.Unary
      },
      adminGetSandBoxHostStatus: {
        name: "AdminGetSandBoxHostStatus",
        I: AdminSandBoxHostStatusRequest,
        O: AdminSandBoxHostStatusResponse,
        kind: MethodKind.Unary
      },
      adminSnapshotSandBoxStore: {
        name: "AdminSnapshotSandBoxStore",
        I: AdminSnapshotSandBoxStoreRequest,
        O: AdminSnapshotSandBoxStoreResponse,
        kind: MethodKind.Unary
      },
      adminListSandBoxStoreManifestVersions: {
        name: "AdminListSandBoxStoreManifestVersions",
        I: AdminListSandBoxStoreManifestVersionsRequest,
        O: AdminListSandBoxStoreManifestVersionsResponse,
        kind: MethodKind.Unary
      },
      adminStatSandBoxStoreObject: {
        name: "AdminStatSandBoxStoreObject",
        I: AdminStatSandBoxStoreObjectRequest,
        O: AdminStatSandBoxStoreObjectResponse,
        kind: MethodKind.Unary
      },
      adminRestoreSandBoxStoreSnapshot: {
        name: "AdminRestoreSandBoxStoreSnapshot",
        I: AdminRestoreSandBoxStoreSnapshotRequest,
        O: AdminRestoreSandBoxStoreSnapshotResponse,
        kind: MethodKind.Unary
      },
      adminHibernateSandBox: {
        name: "AdminHibernateSandBox",
        I: AdminHibernateSandBoxRequest,
        O: AdminHibernateSandBoxResponse,
        kind: MethodKind.Unary
      },
      adminRefreshSandBoxEgress: {
        name: "AdminRefreshSandBoxEgress",
        I: AdminRefreshSandBoxEgressRequest,
        O: AdminRefreshSandBoxEgressResponse,
        kind: MethodKind.Unary
      },
      adminListSandAgents: {
        name: "AdminListSandAgents",
        I: AdminListSandAgentsRequest,
        O: AdminListSandAgentsResponse,
        kind: MethodKind.Unary
      },
      adminGetSandAgentTranscriptPage: {
        name: "AdminGetSandAgentTranscriptPage",
        I: AdminGetSandAgentTranscriptPageRequest,
        O: AdminGetSandAgentTranscriptPageResponse,
        kind: MethodKind.Unary
      },
      watchSandBoxMigration: {
        name: "WatchSandBoxMigration",
        I: WatchSandBoxMigrationRequest,
        O: SandBoxMigrationEvent,
        kind: MethodKind.ServerStreaming
      },
      adminWatchSandBoxMigration: {
        name: "AdminWatchSandBoxMigration",
        I: AdminWatchSandBoxMigrationRequest,
        O: SandBoxMigrationEvent,
        kind: MethodKind.ServerStreaming
      },
      getSandBoxRunState: {
        name: "GetSandBoxRunState",
        I: GetSandBoxRunStateRequest,
        O: GetSandBoxRunStateResponse,
        kind: MethodKind.Unary
      },
      getSandBoxUpgradeSchedule: {
        name: "GetSandBoxUpgradeSchedule",
        I: GetSandBoxUpgradeScheduleRequest,
        O: GetSandBoxUpgradeScheduleResponse,
        kind: MethodKind.Unary
      },
      scheduleSandBoxUpgrade: {
        name: "ScheduleSandBoxUpgrade",
        I: ScheduleSandBoxUpgradeRequest,
        O: ScheduleSandBoxUpgradeResponse,
        kind: MethodKind.Unary
      },
      cancelSandBoxUpgrade: {
        name: "CancelSandBoxUpgrade",
        I: CancelSandBoxUpgradeRequest,
        O: CancelSandBoxUpgradeResponse,
        kind: MethodKind.Unary
      },
      rescheduleSandBoxUpgrade: {
        name: "RescheduleSandBoxUpgrade",
        I: RescheduleSandBoxUpgradeRequest,
        O: RescheduleSandBoxUpgradeResponse,
        kind: MethodKind.Unary
      },
      listSandBoxes: {
        name: "ListSandBoxes",
        I: ListSandBoxesRequest,
        O: ListSandBoxesResponse,
        kind: MethodKind.Unary
      },
      notifySandAgentTurnFinished: {
        name: "NotifySandAgentTurnFinished",
        I: NotifySandAgentTurnFinishedRequest,
        O: NotifySandAgentTurnFinishedResponse,
        kind: MethodKind.Unary
      },
      listSandSetupManifests: {
        name: "ListSandSetupManifests",
        I: ListSandSetupManifestsRequest,
        O: ListSandSetupManifestsResponse,
        kind: MethodKind.Unary
      },
      listTeamSandSetupManifests: {
        name: "ListTeamSandSetupManifests",
        I: ListTeamSandSetupManifestsRequest,
        O: ListTeamSandSetupManifestsResponse,
        kind: MethodKind.Unary
      },
      saveTeamSandSetupManifest: {
        name: "SaveTeamSandSetupManifest",
        I: SaveTeamSandSetupManifestRequest,
        O: SaveTeamSandSetupManifestResponse,
        kind: MethodKind.Unary
      },
      deleteTeamSandSetupManifest: {
        name: "DeleteTeamSandSetupManifest",
        I: DeleteTeamSandSetupManifestRequest,
        O: DeleteTeamSandSetupManifestResponse,
        kind: MethodKind.Unary
      },
      listTeamMemberSandBoxes: {
        name: "ListTeamMemberSandBoxes",
        I: ListTeamMemberSandBoxesRequest,
        O: ListTeamMemberSandBoxesResponse,
        kind: MethodKind.Unary
      },
      killTeamMemberSandBox: {
        name: "KillTeamMemberSandBox",
        I: KillTeamMemberSandBoxRequest,
        O: KillTeamMemberSandBoxResponse,
        kind: MethodKind.Unary
      },
      recreateTeamMemberSandBox: {
        name: "RecreateTeamMemberSandBox",
        I: RecreateTeamMemberSandBoxRequest,
        O: RecreateSandBoxResponse,
        kind: MethodKind.Unary
      },
      getTeamMemberSandBoxMigrationStatus: {
        name: "GetTeamMemberSandBoxMigrationStatus",
        I: GetTeamMemberSandBoxMigrationStatusRequest,
        O: GetTeamMemberSandBoxMigrationStatusResponse,
        kind: MethodKind.Unary
      },
      startBulkTeamMemberSandBoxOperation: {
        name: "StartBulkTeamMemberSandBoxOperation",
        I: StartBulkTeamMemberSandBoxOperationRequest,
        O: StartBulkTeamMemberSandBoxOperationResponse,
        kind: MethodKind.Unary
      },
      getBulkTeamMemberSandBoxOperationStatus: {
        name: "GetBulkTeamMemberSandBoxOperationStatus",
        I: GetBulkTeamMemberSandBoxOperationStatusRequest,
        O: GetBulkTeamMemberSandBoxOperationStatusResponse,
        kind: MethodKind.Unary
      },
      mintSandVoiceCallSecret: {
        name: "MintSandVoiceCallSecret",
        I: MintSandVoiceCallSecretRequest,
        O: MintSandVoiceCallSecretResponse,
        kind: MethodKind.Unary
      },
      beginOnePasswordConnection: {
        name: "BeginOnePasswordConnection",
        I: BeginOnePasswordConnectionRequest,
        O: BeginOnePasswordConnectionResponse,
        kind: MethodKind.Unary
      },
      completeOnePasswordConnection: {
        name: "CompleteOnePasswordConnection",
        I: CompleteOnePasswordConnectionRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      getOnePasswordState: {
        name: "GetOnePasswordState",
        I: GetOnePasswordStateRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      syncOnePasswordConnections: {
        name: "SyncOnePasswordConnections",
        I: SyncOnePasswordConnectionsRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      deleteOnePasswordConnection: {
        name: "DeleteOnePasswordConnection",
        I: DeleteOnePasswordConnectionRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      startOnePasswordOAuth: {
        name: "StartOnePasswordOAuth",
        I: StartOnePasswordOAuthRequest,
        O: StartOnePasswordOAuthResponse,
        kind: MethodKind.Unary
      },
      storeOnePasswordIntegrationKey: {
        name: "StoreOnePasswordIntegrationKey",
        I: StoreOnePasswordIntegrationKeyRequest,
        O: StoreOnePasswordIntegrationKeyResponse,
        kind: MethodKind.Unary
      },
      completeOnePasswordOAuth: {
        name: "CompleteOnePasswordOAuth",
        I: CompleteOnePasswordOAuthRequest,
        O: OnePasswordState,
        kind: MethodKind.Unary
      },
      approveOnePasswordCredentialRequest: {
        name: "ApproveOnePasswordCredentialRequest",
        I: ApproveOnePasswordCredentialRequestRequest,
        O: OnePasswordCredentialDecisionResponse,
        kind: MethodKind.Unary
      },
      denyOnePasswordCredentialRequest: {
        name: "DenyOnePasswordCredentialRequest",
        I: DenyOnePasswordCredentialRequestRequest,
        O: OnePasswordCredentialDecisionResponse,
        kind: MethodKind.Unary
      }
    }
  },
  GrokBotChangelogStatus = proto3.makeEnum("aiserver.v1.GrokBotChangelogStatus", [{
    no: 0,
    name: "GROK_BOT_CHANGELOG_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CHANGELOG_STATUS_DRAFT",
    localName: "DRAFT"
  }, {
    no: 2,
    name: "GROK_BOT_CHANGELOG_STATUS_PUBLISHED",
    localName: "PUBLISHED"
  }, {
    no: 3,
    name: "GROK_BOT_CHANGELOG_STATUS_PAUSED",
    localName: "PAUSED"
  }, {
    no: 4,
    name: "GROK_BOT_CHANGELOG_STATUS_ARCHIVED",
    localName: "ARCHIVED"
  }]),
  GrokBotChangelogDeliveryWindow = proto3.makeEnum("aiserver.v1.GrokBotChangelogDeliveryWindow", [{
    no: 0,
    name: "GROK_BOT_CHANGELOG_DELIVERY_WINDOW_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CHANGELOG_DELIVERY_WINDOW_NEXT_WORKING_WINDOW",
    localName: "NEXT_WORKING_WINDOW"
  }, {
    no: 2,
    name: "GROK_BOT_CHANGELOG_DELIVERY_WINDOW_MORNING",
    localName: "MORNING"
  }]),
  GrokBotSessionBoxPodState = proto3.makeEnum("aiserver.v1.GrokBotSessionBoxPodState", [{
    no: 0,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_ABSENT",
    localName: "ABSENT"
  }, {
    no: 2,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_REACHABLE",
    localName: "REACHABLE"
  }, {
    no: 3,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_HIBERNATED",
    localName: "HIBERNATED"
  }, {
    no: 4,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_STARTING",
    localName: "STARTING"
  }, {
    no: 5,
    name: "GROK_BOT_SESSION_BOX_POD_STATE_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  GrokBotSessionBoxCredentialState = proto3.makeEnum("aiserver.v1.GrokBotSessionBoxCredentialState", [{
    no: 0,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_ABSENT",
    localName: "ABSENT"
  }, {
    no: 2,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_PRESENT",
    localName: "PRESENT"
  }, {
    no: 3,
    name: "GROK_BOT_SESSION_BOX_CREDENTIAL_STATE_REVOKED",
    localName: "REVOKED"
  }]),
  GrokBotMarketplaceListingStatus = proto3.makeEnum("aiserver.v1.GrokBotMarketplaceListingStatus", [{
    no: 0,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_PENDING_REVIEW",
    localName: "PENDING_REVIEW"
  }, {
    no: 2,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_LISTED",
    localName: "LISTED"
  }, {
    no: 3,
    name: "GROK_BOT_MARKETPLACE_LISTING_STATUS_DELISTED",
    localName: "DELISTED"
  }]),
  GrokBotMarketplaceImageKind = proto3.makeEnum("aiserver.v1.GrokBotMarketplaceImageKind", [{
    no: 0,
    name: "GROK_BOT_MARKETPLACE_IMAGE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_MARKETPLACE_IMAGE_KIND_BOT",
    localName: "BOT"
  }, {
    no: 2,
    name: "GROK_BOT_MARKETPLACE_IMAGE_KIND_CREATOR",
    localName: "CREATOR"
  }]),
  GrokBotAgentSessionKind = proto3.makeEnum("aiserver.v1.GrokBotAgentSessionKind", [{
    no: 0,
    name: "GROK_BOT_AGENT_SESSION_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_SESSION_KIND_MAIN",
    localName: "MAIN"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_SESSION_KIND_SLACK_DM",
    localName: "SLACK_DM"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_SESSION_KIND_SLACK_THREAD",
    localName: "SLACK_THREAD"
  }, {
    no: 4,
    name: "GROK_BOT_AGENT_SESSION_KIND_DM",
    localName: "DM"
  }, {
    no: 5,
    name: "GROK_BOT_AGENT_SESSION_KIND_GROUP",
    localName: "GROUP"
  }, {
    no: 6,
    name: "GROK_BOT_AGENT_SESSION_KIND_TEAMS_DM",
    localName: "TEAMS_DM"
  }, {
    no: 7,
    name: "GROK_BOT_AGENT_SESSION_KIND_TEAMS_THREAD",
    localName: "TEAMS_THREAD"
  }, {
    no: 8,
    name: "GROK_BOT_AGENT_SESSION_KIND_TEAMS_GROUP_CHAT",
    localName: "TEAMS_GROUP_CHAT"
  }]),
  GrokBotAttachmentReadOutcome = proto3.makeEnum("aiserver.v1.GrokBotAttachmentReadOutcome", [{
    no: 0,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_STORE",
    localName: "STORE"
  }, {
    no: 2,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_NOT_IN_STORE",
    localName: "NOT_IN_STORE"
  }, {
    no: 3,
    name: "GROK_BOT_ATTACHMENT_READ_OUTCOME_NO_STORAGE",
    localName: "NO_STORAGE"
  }]),
  GrokBotAttachmentUploadMode = proto3.makeEnum("aiserver.v1.GrokBotAttachmentUploadMode", [{
    no: 0,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_USE_BOX",
    localName: "USE_BOX"
  }, {
    no: 2,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_SINGLE_PUT",
    localName: "SINGLE_PUT"
  }, {
    no: 3,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_MULTIPART",
    localName: "MULTIPART"
  }, {
    no: 4,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_MODE_REFUSED",
    localName: "REFUSED"
  }]),
  GrokBotAttachmentUploadRefusal = proto3.makeEnum("aiserver.v1.GrokBotAttachmentUploadRefusal", [{
    no: 0,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_TOO_LARGE",
    localName: "TOO_LARGE"
  }, {
    no: 2,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_AGENT_FULL",
    localName: "AGENT_FULL"
  }, {
    no: 3,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_EXPIRED",
    localName: "EXPIRED"
  }, {
    no: 4,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_INCOMPLETE",
    localName: "INCOMPLETE"
  }, {
    no: 5,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_SIZE_MISMATCH",
    localName: "SIZE_MISMATCH"
  }, {
    no: 6,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_NOT_AN_IMAGE",
    localName: "NOT_AN_IMAGE"
  }, {
    no: 7,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_TARGET_CHANGED",
    localName: "TARGET_CHANGED"
  }, {
    no: 8,
    name: "GROK_BOT_ATTACHMENT_UPLOAD_REFUSAL_UNSUPPORTED_TYPE",
    localName: "UNSUPPORTED_TYPE"
  }]),
  GrokBotTurnFailureCode = proto3.makeEnum("aiserver.v1.GrokBotTurnFailureCode", [{
    no: 0,
    name: "GROK_BOT_TURN_FAILURE_CODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TURN_FAILURE_CODE_INTERNAL",
    localName: "INTERNAL"
  }, {
    no: 2,
    name: "GROK_BOT_TURN_FAILURE_CODE_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 3,
    name: "GROK_BOT_TURN_FAILURE_CODE_USAGE_LIMIT",
    localName: "USAGE_LIMIT"
  }, {
    no: 4,
    name: "GROK_BOT_TURN_FAILURE_CODE_RATE_LIMIT",
    localName: "RATE_LIMIT"
  }, {
    no: 5,
    name: "GROK_BOT_TURN_FAILURE_CODE_TEAM_POLICY_UNAVAILABLE",
    localName: "TEAM_POLICY_UNAVAILABLE"
  }, {
    no: 6,
    name: "GROK_BOT_TURN_FAILURE_CODE_UNPAID_INVOICE",
    localName: "UNPAID_INVOICE"
  }]),
  GrokBotTurnFailureAccount = proto3.makeEnum("aiserver.v1.GrokBotTurnFailureAccount", [{
    no: 0,
    name: "GROK_BOT_TURN_FAILURE_ACCOUNT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TURN_FAILURE_ACCOUNT_OWNER",
    localName: "OWNER"
  }, {
    no: 2,
    name: "GROK_BOT_TURN_FAILURE_ACCOUNT_ACTING_USER",
    localName: "ACTING_USER"
  }]),
  GrokBotRosterChangeKind = proto3.makeEnum("aiserver.v1.GrokBotRosterChangeKind", [{
    no: 0,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_CREATED",
    localName: "AGENT_CREATED"
  }, {
    no: 2,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_UPDATED",
    localName: "AGENT_UPDATED"
  }, {
    no: 3,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_DELETED",
    localName: "AGENT_DELETED"
  }, {
    no: 4,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_AGENT_VISIBILITY_CHANGED",
    localName: "AGENT_VISIBILITY_CHANGED"
  }, {
    no: 5,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_ROOM_MEMBERS_CHANGED",
    localName: "ROOM_MEMBERS_CHANGED"
  }, {
    no: 6,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_SIDEBAR_VISIBILITY_CHANGED",
    localName: "SIDEBAR_VISIBILITY_CHANGED"
  }, {
    no: 7,
    name: "GROK_BOT_ROSTER_CHANGE_KIND_USER_SETTINGS_CHANGED",
    localName: "USER_SETTINGS_CHANGED"
  }]),
  GrokBotUserSettingsField = proto3.makeEnum("aiserver.v1.GrokBotUserSettingsField", [{
    no: 0,
    name: "GROK_BOT_USER_SETTINGS_FIELD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_USER_SETTINGS_FIELD_MCP_SERVERS",
    localName: "MCP_SERVERS"
  }, {
    no: 2,
    name: "GROK_BOT_USER_SETTINGS_FIELD_TIME_ZONE",
    localName: "TIME_ZONE"
  }, {
    no: 3,
    name: "GROK_BOT_USER_SETTINGS_FIELD_AUTO_REVIEW",
    localName: "AUTO_REVIEW"
  }, {
    no: 4,
    name: "GROK_BOT_USER_SETTINGS_FIELD_PINNED_AGENTS",
    localName: "PINNED_AGENTS"
  }, {
    no: 5,
    name: "GROK_BOT_USER_SETTINGS_FIELD_SIDEBAR_SECTIONS",
    localName: "SIDEBAR_SECTIONS"
  }, {
    no: 6,
    name: "GROK_BOT_USER_SETTINGS_FIELD_HAS_SEEN_ONBOARDING",
    localName: "HAS_SEEN_ONBOARDING"
  }, {
    no: 7,
    name: "GROK_BOT_USER_SETTINGS_FIELD_MAIN_AGENT",
    localName: "MAIN_AGENT"
  }, {
    no: 8,
    name: "GROK_BOT_USER_SETTINGS_FIELD_X_TOOL_ACCESS",
    localName: "X_TOOL_ACCESS"
  }]),
  GrokBotClientPresenceTrigger = proto3.makeEnum("aiserver.v1.GrokBotClientPresenceTrigger", [{
    no: 0,
    name: "GROK_BOT_CLIENT_PRESENCE_TRIGGER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_CLIENT_PRESENCE_TRIGGER_TYPING",
    localName: "TYPING"
  }]),
  GrokBotBoxIntent = proto3.makeEnum("aiserver.v1.GrokBotBoxIntent", [{
    no: 0,
    name: "GROK_BOT_BOX_INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_BOX_INTENT_APP_FOREGROUND",
    localName: "APP_FOREGROUND"
  }, {
    no: 2,
    name: "GROK_BOT_BOX_INTENT_APP_BACKGROUND",
    localName: "APP_BACKGROUND"
  }, {
    no: 3,
    name: "GROK_BOT_BOX_INTENT_CHAT_OPEN",
    localName: "CHAT_OPEN"
  }, {
    no: 4,
    name: "GROK_BOT_BOX_INTENT_COMPOSER_FOCUS",
    localName: "COMPOSER_FOCUS"
  }, {
    no: 5,
    name: "GROK_BOT_BOX_INTENT_TYPING",
    localName: "TYPING"
  }, {
    no: 6,
    name: "GROK_BOT_BOX_INTENT_UPLOAD_START",
    localName: "UPLOAD_START"
  }, {
    no: 7,
    name: "GROK_BOT_BOX_INTENT_FILE_OPEN",
    localName: "FILE_OPEN"
  }, {
    no: 8,
    name: "GROK_BOT_BOX_INTENT_COMPUTER_OPEN",
    localName: "COMPUTER_OPEN"
  }]),
  GrokBotBoxIntentAction = proto3.makeEnum("aiserver.v1.GrokBotBoxIntentAction", [{
    no: 0,
    name: "GROK_BOT_BOX_INTENT_ACTION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_BOX_INTENT_ACTION_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "GROK_BOT_BOX_INTENT_ACTION_IN_FLIGHT",
    localName: "IN_FLIGHT"
  }, {
    no: 3,
    name: "GROK_BOT_BOX_INTENT_ACTION_PRETHAW",
    localName: "PRETHAW"
  }, {
    no: 4,
    name: "GROK_BOT_BOX_INTENT_ACTION_REFUSED",
    localName: "REFUSED"
  }]),
  GrokBotNotificationPlatform = proto3.makeEnum("aiserver.v1.GrokBotNotificationPlatform", [{
    no: 0,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_MACOS",
    localName: "MACOS"
  }, {
    no: 2,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_WINDOWS",
    localName: "WINDOWS"
  }, {
    no: 3,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_LINUX",
    localName: "LINUX"
  }, {
    no: 4,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_IOS",
    localName: "IOS"
  }, {
    no: 5,
    name: "GROK_BOT_NOTIFICATION_PLATFORM_ANDROID",
    localName: "ANDROID"
  }]),
  GrokBotNotificationOsPermission = proto3.makeEnum("aiserver.v1.GrokBotNotificationOsPermission", [{
    no: 0,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_GRANTED",
    localName: "GRANTED"
  }, {
    no: 2,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_DENIED",
    localName: "DENIED"
  }, {
    no: 3,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_UNDETERMINED",
    localName: "UNDETERMINED"
  }, {
    no: 4,
    name: "GROK_BOT_NOTIFICATION_OS_PERMISSION_UNKNOWN",
    localName: "UNKNOWN"
  }]),
  GrokBotBoxDiskPressureLevel = proto3.makeEnum("aiserver.v1.GrokBotBoxDiskPressureLevel", [{
    no: 0,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_NONE",
    localName: "NONE"
  }, {
    no: 2,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_SOFT",
    localName: "SOFT"
  }, {
    no: 3,
    name: "GROK_BOT_BOX_DISK_PRESSURE_LEVEL_HARD",
    localName: "HARD"
  }]),
  GrokBotTaskState = proto3.makeEnum("aiserver.v1.GrokBotTaskState", [{
    no: 0,
    name: "GROK_BOT_TASK_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TASK_STATE_WORKING",
    localName: "WORKING"
  }, {
    no: 2,
    name: "GROK_BOT_TASK_STATE_NEEDS_INPUT",
    localName: "NEEDS_INPUT"
  }, {
    no: 3,
    name: "GROK_BOT_TASK_STATE_DONE",
    localName: "DONE"
  }]),
  GrokBotTaskListTurnEnd = proto3.makeEnum("aiserver.v1.GrokBotTaskListTurnEnd", [{
    no: 0,
    name: "GROK_BOT_TASK_LIST_TURN_END_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TASK_LIST_TURN_END_FINISHED",
    localName: "FINISHED"
  }, {
    no: 2,
    name: "GROK_BOT_TASK_LIST_TURN_END_STOPPED",
    localName: "STOPPED"
  }, {
    no: 3,
    name: "GROK_BOT_TASK_LIST_TURN_END_SUPERSEDED",
    localName: "SUPERSEDED"
  }]),
  GrokBotXToolAccess = proto3.makeEnum("aiserver.v1.GrokBotXToolAccess", [{
    no: 0,
    name: "GROK_BOT_X_TOOL_ACCESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_X_TOOL_ACCESS_OWN",
    localName: "OWN"
  }, {
    no: 2,
    name: "GROK_BOT_X_TOOL_ACCESS_SHARED",
    localName: "SHARED"
  }]),
  GrokBotEmailProvider = proto3.makeEnum("aiserver.v1.GrokBotEmailProvider", [{
    no: 0,
    name: "GROK_BOT_EMAIL_PROVIDER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_PROVIDER_GOOGLE",
    localName: "GOOGLE"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_PROVIDER_MICROSOFT",
    localName: "MICROSOFT"
  }]),
  GrokBotToolPermission = proto3.makeEnum("aiserver.v1.GrokBotToolPermission", [{
    no: 0,
    name: "GROK_BOT_TOOL_PERMISSION_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_TOOL_PERMISSION_ALWAYS_ALLOW",
    localName: "ALWAYS_ALLOW"
  }, {
    no: 2,
    name: "GROK_BOT_TOOL_PERMISSION_NEEDS_APPROVAL",
    localName: "NEEDS_APPROVAL"
  }, {
    no: 3,
    name: "GROK_BOT_TOOL_PERMISSION_BLOCKED",
    localName: "BLOCKED"
  }]),
  GrokBotAgentKind = proto3.makeEnum("aiserver.v1.GrokBotAgentKind", [{
    no: 0,
    name: "GROK_BOT_AGENT_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_KIND_AGENT",
    localName: "AGENT"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_KIND_ROOM",
    localName: "ROOM"
  }]),
  GrokBotPullRequestChatBlockReason = proto3.makeEnum("aiserver.v1.GrokBotPullRequestChatBlockReason", [{
    no: 0,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_AUTHOR_IS_USER",
    localName: "AUTHOR_IS_USER"
  }, {
    no: 2,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_AUTHOR_IS_APP",
    localName: "AUTHOR_IS_APP"
  }, {
    no: 3,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_AUTHOR_SERVICE_ACCOUNT_NOT_GROK_BOT",
    localName: "AUTHOR_SERVICE_ACCOUNT_NOT_GROK_BOT"
  }, {
    no: 4,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_BOT_NOT_FOUND",
    localName: "BOT_NOT_FOUND"
  }, {
    no: 5,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_BOT_HARNESS_UNSUPPORTED",
    localName: "BOT_HARNESS_UNSUPPORTED"
  }, {
    no: 7,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_OWNER_GATE_OFF",
    localName: "OWNER_GATE_OFF"
  }, {
    no: 8,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_ROOM_UNAVAILABLE",
    localName: "ROOM_UNAVAILABLE"
  }, {
    no: 9,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_VIEWER_GATE_OFF",
    localName: "VIEWER_GATE_OFF"
  }, {
    no: 10,
    name: "GROK_BOT_PULL_REQUEST_CHAT_BLOCK_REASON_ROOM_CLOSED",
    localName: "ROOM_CLOSED"
  }]),
  GrokBotAgentHarnessKind = proto3.makeEnum("aiserver.v1.GrokBotAgentHarnessKind", [{
    no: 0,
    name: "GROK_BOT_AGENT_HARNESS_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_HARNESS_KIND_BOX",
    localName: "BOX"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_HARNESS_KIND_TEMPORAL",
    localName: "TEMPORAL"
  }]),
  GrokBotAgentCreateIntent = proto3.makeEnum("aiserver.v1.GrokBotAgentCreateIntent", [{
    no: 0,
    name: "GROK_BOT_AGENT_CREATE_INTENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_CREATE_INTENT_FRESH",
    localName: "FRESH"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_CREATE_INTENT_REGISTER_EXISTING_LOCAL",
    localName: "REGISTER_EXISTING_LOCAL"
  }]),
  GrokBotAgentCreateCaller = proto3.makeEnum("aiserver.v1.GrokBotAgentCreateCaller", [{
    no: 0,
    name: "GROK_BOT_AGENT_CREATE_CALLER_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_CREATE_CALLER_ROOM_MEMBERS",
    localName: "ROOM_MEMBERS"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_CREATE_CALLER_ENSURE_SERVER_BACKED",
    localName: "ENSURE_SERVER_BACKED"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_CREATE_CALLER_MINT",
    localName: "MINT"
  }, {
    no: 4,
    name: "GROK_BOT_AGENT_CREATE_CALLER_BACKFILL",
    localName: "BACKFILL"
  }, {
    no: 5,
    name: "GROK_BOT_AGENT_CREATE_CALLER_PRODUCT_CREATE",
    localName: "PRODUCT_CREATE"
  }]),
  GrokBotAgentVisibility = proto3.makeEnum("aiserver.v1.GrokBotAgentVisibility", [{
    no: 0,
    name: "GROK_BOT_AGENT_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_VISIBILITY_OWNER",
    localName: "OWNER"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_VISIBILITY_TEAM",
    localName: "TEAM"
  }]),
  SetGrokBotAgentVisibilityOutcome = proto3.makeEnum("aiserver.v1.SetGrokBotAgentVisibilityOutcome", [{
    no: 0,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_UPDATED",
    localName: "UPDATED"
  }, {
    no: 2,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_UNSUPPORTED_HARNESS",
    localName: "UNSUPPORTED_HARNESS"
  }, {
    no: 3,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_NO_TEAM",
    localName: "NO_TEAM"
  }, {
    no: 4,
    name: "SET_GROK_BOT_AGENT_VISIBILITY_OUTCOME_BUSY",
    localName: "BUSY"
  }]),
  CloneGrokBotAgentToTeamOutcome = proto3.makeEnum("aiserver.v1.CloneGrokBotAgentToTeamOutcome", [{
    no: 0,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_CLONED",
    localName: "CLONED"
  }, {
    no: 2,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_UNSUPPORTED",
    localName: "UNSUPPORTED"
  }, {
    no: 3,
    name: "CLONE_GROK_BOT_AGENT_TO_TEAM_OUTCOME_NO_TEAM",
    localName: "NO_TEAM"
  }]),
  PublishGrokBotAgentOutcome = proto3.makeEnum("aiserver.v1.PublishGrokBotAgentOutcome", [{
    no: 0,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_PUBLISHED",
    localName: "PUBLISHED"
  }, {
    no: 2,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_ALREADY_PUBLISHED",
    localName: "ALREADY_PUBLISHED"
  }, {
    no: 3,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_NOT_SHARED",
    localName: "NOT_SHARED"
  }, {
    no: 4,
    name: "PUBLISH_GROK_BOT_AGENT_OUTCOME_UNSUPPORTED_HARNESS",
    localName: "UNSUPPORTED_HARNESS"
  }]),
  UnpublishGrokBotAgentOutcome = proto3.makeEnum("aiserver.v1.UnpublishGrokBotAgentOutcome", [{
    no: 0,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_UNPUBLISHED",
    localName: "UNPUBLISHED"
  }, {
    no: 2,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_NOT_PUBLISHED",
    localName: "NOT_PUBLISHED"
  }, {
    no: 3,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_NOT_SHARED",
    localName: "NOT_SHARED"
  }, {
    no: 4,
    name: "UNPUBLISH_GROK_BOT_AGENT_OUTCOME_UNSUPPORTED_HARNESS",
    localName: "UNSUPPORTED_HARNESS"
  }]),
  GrokBotMeetingsVisibility = proto3.makeEnum("aiserver.v1.GrokBotMeetingsVisibility", [{
    no: 0,
    name: "GROK_BOT_MEETINGS_VISIBILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_MEETINGS_VISIBILITY_MANAGERS",
    localName: "MANAGERS"
  }, {
    no: 2,
    name: "GROK_BOT_MEETINGS_VISIBILITY_EVERYONE",
    localName: "EVERYONE"
  }]),
  GrokBotAgentAccessPrincipalType = proto3.makeEnum("aiserver.v1.GrokBotAgentAccessPrincipalType", [{
    no: 0,
    name: "GROK_BOT_AGENT_ACCESS_PRINCIPAL_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_ACCESS_PRINCIPAL_TYPE_USER",
    localName: "USER"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_ACCESS_PRINCIPAL_TYPE_GROUP",
    localName: "GROUP"
  }]),
  GrokBotAgentLinkAccess = proto3.makeEnum("aiserver.v1.GrokBotAgentLinkAccess", [{
    no: 0,
    name: "GROK_BOT_AGENT_LINK_ACCESS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_AGENT_LINK_ACCESS_ALLOWED",
    localName: "ALLOWED"
  }, {
    no: 2,
    name: "GROK_BOT_AGENT_LINK_ACCESS_NO_ACCESS",
    localName: "NO_ACCESS"
  }, {
    no: 3,
    name: "GROK_BOT_AGENT_LINK_ACCESS_NOT_FOUND",
    localName: "NOT_FOUND"
  }]),
  GrokBotEmailAddressAvailability = proto3.makeEnum("aiserver.v1.GrokBotEmailAddressAvailability", [{
    no: 0,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_AVAILABLE",
    localName: "AVAILABLE"
  }, {
    no: 2,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_YOURS",
    localName: "YOURS"
  }, {
    no: 3,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_TAKEN",
    localName: "TAKEN"
  }, {
    no: 4,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_INVALID",
    localName: "INVALID"
  }, {
    no: 5,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_RESERVED",
    localName: "RESERVED"
  }, {
    no: 6,
    name: "GROK_BOT_EMAIL_ADDRESS_AVAILABILITY_NOT_CONFIGURED",
    localName: "NOT_CONFIGURED"
  }])