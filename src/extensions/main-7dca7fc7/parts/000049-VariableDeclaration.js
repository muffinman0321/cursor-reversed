const eA = $e.makeEnum("aiserver.v1.CloudAgentEffortMode", [{
      no: 0,
      name: "CLOUD_AGENT_EFFORT_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CLOUD_AGENT_EFFORT_MODE_STANDARD",
      localName: "STANDARD"
    }, {
      no: 2,
      name: "CLOUD_AGENT_EFFORT_MODE_GRIND",
      localName: "GRIND"
    }]),
    aA = $e.makeEnum("aiserver.v1.AgentStoreKind", [{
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
    nA = $e.makeEnum("aiserver.v1.AgentStoreSourceKind", [{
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
    oA = $e.makeEnum("aiserver.v1.AgentStoreEntryKind", [{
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
    sA = $e.makeEnum("aiserver.v1.AgentStoreDocumentVisibility", [{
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
    tA = $e.makeEnum("aiserver.v1.AgentStoreTombstoneMode", [{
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
    rA = $e.makeEnum("aiserver.v1.AgentStoreDirectoryListingMode", [{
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
    iA = $e.makeEnum("aiserver.v1.AgentStoreMultipartOperationFailureCode", [{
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
    mA = $e.makeEnum("aiserver.v1.AgentStoreDeleteFileStatus", [{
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
    lA = $e.makeEnum("aiserver.v1.AgentStoreUndeleteFileStatus", [{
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
    dA = $e.makeEnum("aiserver.v1.AgentStoreShareVisibility", [{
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
    cA = $e.makeEnum("aiserver.v1.ListSharedAgentStoresScope", [{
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
    TA = $e.makeMessageType("aiserver.v1.ListAgentStoresRequest", () => [{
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
    _A = $e.makeMessageType("aiserver.v1.AgentStoreSourceRef", () => [{
      no: 1,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(nA)
    }, {
      no: 2,
      name: "source_id",
      kind: "scalar",
      T: 9
    }]),
    pA = $e.makeMessageType("aiserver.v1.AgentStoreMount", () => [{
      no: 1,
      name: "mount_name",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "source",
      kind: "message",
      T: _A,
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
    kA = $e.makeMessageType("aiserver.v1.AgentStore", () => [{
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
      T: DC,
      repeated: !0
    }, {
      no: 10,
      name: "kind",
      kind: "enum",
      T: $e.getEnumType(aA)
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
      T: _A
    }]),
    uA = $e.makeMessageType("aiserver.v1.ListAgentStoresResponse", () => [{
      no: 1,
      name: "stores",
      kind: "message",
      T: kA,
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
    gA = $e.makeMessageType("aiserver.v1.ListAgentStoreEntriesRequest", () => [{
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
    EA = $e.makeMessageType("aiserver.v1.AgentStoreEntry", () => [{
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
      T: $e.getEnumType(oA)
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
    vA = $e.makeMessageType("aiserver.v1.ListAgentStoreEntriesResponse", () => [{
      no: 1,
      name: "normalized_relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "entries",
      kind: "message",
      T: EA,
      repeated: !0
    }]),
    NA = $e.makeMessageType("aiserver.v1.ReadAgentStoreFileRequest", () => [{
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
    fA = $e.makeMessageType("aiserver.v1.ReadAgentStoreFileResponse", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "document_owner_view",
      kind: "message",
      T: yA,
      opt: !0
    }]),
    yA = $e.makeMessageType("aiserver.v1.AgentStoreDocumentOwnerView", () => [{
      no: 1,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(sA)
    }, {
      no: 2,
      name: "can_share_to_team",
      kind: "scalar",
      T: 8
    }]),
    SA = $e.makeMessageType("aiserver.v1.SetAgentStoreDocumentVisibilityRequest", () => [{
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
      T: $e.getEnumType(sA)
    }]),
    RA = $e.makeMessageType("aiserver.v1.SetAgentStoreDocumentVisibilityResponse", () => [{
      no: 1,
      name: "visibility",
      kind: "enum",
      T: $e.getEnumType(sA)
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9
    }]),
    IA = $e.makeMessageType("aiserver.v1.WriteAgentStoreDocumentRequest", () => [{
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
    OA = $e.makeMessageType("aiserver.v1.WriteAgentStoreDocumentResponse", () => [{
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
    AA = $e.makeMessageType("aiserver.v1.MintAgentStoreTokenRequest", () => [{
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
      T: _A
    }]),
    CA = $e.makeMessageType("aiserver.v1.MintAgentStoreTokenResponse", () => [{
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
    hA = $e.makeMessageType("aiserver.v1.AgentStoreFileEntry", () => [{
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
    MA = $e.makeMessageType("aiserver.v1.ListAgentStoreFilesRequest", () => [{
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
      T: $e.getEnumType(tA)
    }, {
      no: 5,
      name: "tombstones_since_ms",
      kind: "scalar",
      T: 3
    }]),
    PA = $e.makeMessageType("aiserver.v1.ListAgentStoreFilesResponse", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: hA,
      repeated: !0
    }, {
      no: 2,
      name: "tombstones",
      kind: "message",
      T: DA,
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
    DA = $e.makeMessageType("aiserver.v1.AgentStoreTombstone", () => [{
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
    bA = $e.makeMessageType("aiserver.v1.ListAgentStoreDirectoryRequest", () => [{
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
      T: $e.getEnumType(tA)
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
    UA = $e.makeMessageType("aiserver.v1.ListAgentStoreDirectoryResponse", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: hA,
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
      T: $e.getEnumType(rA)
    }, {
      no: 5,
      name: "tombstones",
      kind: "message",
      T: DA,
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
    LA = $e.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest", () => [{
      no: 1,
      name: "entries",
      kind: "message",
      T: FA,
      repeated: !0
    }]),
    FA = $e.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest.Entry", () => [{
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
    wA = $e.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: GA,
      repeated: !0
    }]),
    BA = $e.makeEnum("aiserver.v1.CheckAgentStoreVersionsResponse.Status", [{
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
    GA = $e.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse.Result", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(BA)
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
    xA = $e.makeMessageType("aiserver.v1.AgentStoreReadInstruction", () => [{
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
    VA = $e.makeMessageType("aiserver.v1.PresignAgentStoreReadsRequest", () => [{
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
    qA = $e.makeMessageType("aiserver.v1.PresignAgentStoreReadsResponse", () => [{
      no: 1,
      name: "instructions",
      kind: "message",
      T: xA,
      repeated: !0
    }]),
    YA = $e.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartDescriptor", () => [{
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
    JA = $e.makeMessageType("aiserver.v1.AgentStoreWriteFileEntry", () => [{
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
      T: YA,
      repeated: !0
    }]),
    KA = $e.makeMessageType("aiserver.v1.AgentStoreConflictWriteInstruction", () => [{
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
      T: HA,
      opt: !0
    }]),
    WA = $e.makeMessageType("aiserver.v1.AgentStoreLockRedirect", () => [{
      no: 1,
      name: "holder",
      kind: "message",
      T: cC,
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
    jA = $e.makeMessageType("aiserver.v1.AgentStoreWriteInstruction", () => [{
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
      T: KA,
      opt: !0
    }, {
      no: 6,
      name: "lock_redirect",
      kind: "message",
      T: WA,
      opt: !0
    }, {
      no: 7,
      name: "multipart",
      kind: "message",
      T: HA,
      opt: !0
    }, {
      no: 8,
      name: "primary_precondition_failed",
      kind: "scalar",
      T: 8
    }]),
    HA = $e.makeMessageType("aiserver.v1.AgentStoreMultipartWriteInstruction", () => [{
      no: 1,
      name: "context",
      kind: "message",
      T: $A
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: XA,
      repeated: !0
    }, {
      no: 3,
      name: "part_urls_expires_at_ms",
      kind: "scalar",
      T: 3
    }]),
    XA = $e.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartInstruction", () => [{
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
    $A = $e.makeMessageType("aiserver.v1.AgentStoreMultipartUploadContext", () => [{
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
    QA = $e.makeMessageType("aiserver.v1.PresignAgentStoreWritesRequest", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: JA,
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
    zA = $e.makeMessageType("aiserver.v1.PresignAgentStoreWritesResponse", () => [{
      no: 1,
      name: "instructions",
      kind: "message",
      T: jA,
      repeated: !0
    }]),
    ZA = $e.makeMessageType("aiserver.v1.AgentStoreMultipartUploadedPart", () => [{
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
    eC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartWriteCompletion", () => [{
      no: 1,
      name: "context",
      kind: "message",
      T: $A
    }, {
      no: 2,
      name: "parts",
      kind: "message",
      T: ZA,
      repeated: !0
    }]),
    aC = $e.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "completions",
      kind: "message",
      T: eC,
      repeated: !0
    }]),
    nC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartWriteSuccess", () => [{
      no: 1,
      name: "etag",
      kind: "scalar",
      T: 9
    }]),
    oC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartOperationFailure", () => [{
      no: 1,
      name: "code",
      kind: "enum",
      T: $e.getEnumType(iA)
    }]),
    sC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartWriteResult", () => [{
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
      T: nC,
      oneof: "outcome"
    }, {
      no: 4,
      name: "failure",
      kind: "message",
      T: oC,
      oneof: "outcome"
    }]),
    tC = $e.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: sC,
      repeated: !0
    }]),
    rC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartWriteAbort", () => [{
      no: 1,
      name: "context",
      kind: "message",
      T: $A
    }]),
    iC = $e.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "uploads",
      kind: "message",
      T: rC,
      repeated: !0
    }]),
    mC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartAbortSuccess", () => [{
      no: 1,
      name: "already_finished",
      kind: "scalar",
      T: 8
    }]),
    lC = $e.makeMessageType("aiserver.v1.AgentStoreMultipartAbortResult", () => [{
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
      T: mC,
      oneof: "outcome"
    }, {
      no: 4,
      name: "failure",
      kind: "message",
      T: oC,
      oneof: "outcome"
    }]),
    dC = $e.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: lC,
      repeated: !0
    }]),
    cC = $e.makeMessageType("aiserver.v1.AgentStoreFileLockHolder", () => [{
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
    TC = $e.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockRequest", () => [{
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
      T: cC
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
    _C = $e.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockResponse", () => [{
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
      T: cC,
      opt: !0
    }, {
      no: 4,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }]),
    pC = $e.makeMessageType("aiserver.v1.RenewAgentStoreFileLockRequest", () => [{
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
    kC = $e.makeMessageType("aiserver.v1.RenewAgentStoreFileLockResponse", () => [{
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
    uC = $e.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockRequest", () => [{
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
    gC = $e.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockResponse", () => [{
      no: 1,
      name: "released",
      kind: "scalar",
      T: 8
    }]),
    EC = $e.makeMessageType("aiserver.v1.GetAgentStoreFileLockRequest", () => [{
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
    vC = $e.makeMessageType("aiserver.v1.GetAgentStoreFileLockResponse", () => [{
      no: 1,
      name: "held",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "holder",
      kind: "message",
      T: cC,
      opt: !0
    }, {
      no: 3,
      name: "expires_at_ms",
      kind: "scalar",
      T: 3
    }]),
    NC = $e.makeMessageType("aiserver.v1.AgentStoreDeleteFileEntry", () => [{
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
    fC = $e.makeMessageType("aiserver.v1.AgentStoreDeleteFileResult", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(mA)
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
    yC = $e.makeMessageType("aiserver.v1.DeleteAgentStoreFilesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: NC,
      repeated: !0
    }]),
    SC = $e.makeMessageType("aiserver.v1.DeleteAgentStoreFilesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: fC,
      repeated: !0
    }]),
    RC = $e.makeMessageType("aiserver.v1.RmdirAgentStoreRequest", () => [{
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
    IC = $e.makeMessageType("aiserver.v1.RmdirAgentStoreResponse", []),
    OC = $e.makeMessageType("aiserver.v1.AgentStoreUndeleteFileEntry", () => [{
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
    AC = $e.makeMessageType("aiserver.v1.AgentStoreUndeleteFileResult", () => [{
      no: 1,
      name: "rel_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "status",
      kind: "enum",
      T: $e.getEnumType(lA)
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
    CC = $e.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesRequest", () => [{
      no: 1,
      name: "store_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: OC,
      repeated: !0
    }]),
    hC = $e.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesResponse", () => [{
      no: 1,
      name: "results",
      kind: "message",
      T: AC,
      repeated: !0
    }]),
    MC = $e.makeMessageType("aiserver.v1.ListAgentStoreTombstonesRequest", () => [{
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
    PC = $e.makeMessageType("aiserver.v1.ListAgentStoreTombstonesResponse", () => [{
      no: 1,
      name: "tombstones",
      kind: "message",
      T: DA,
      repeated: !0
    }, {
      no: 2,
      name: "next_page_token",
      kind: "scalar",
      T: 9
    }]),
    DC = $e.makeMessageType("aiserver.v1.SharedAgentStoreInfo", () => [{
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
      T: $e.getEnumType(dA)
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
    bC = $e.makeMessageType("aiserver.v1.ShareAgentStoreRequest", () => [{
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
      T: _A
    }]),
    UC = $e.makeMessageType("aiserver.v1.ShareAgentStoreResponse", () => [{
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
    LC = $e.makeMessageType("aiserver.v1.UnshareAgentStoreRequest", () => [{
      no: 1,
      name: "share_id",
      kind: "scalar",
      T: 9
    }]),
    FC = $e.makeMessageType("aiserver.v1.UnshareAgentStoreResponse", []),
    wC = $e.makeMessageType("aiserver.v1.ListSharedAgentStoresRequest", () => [{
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
      T: $e.getEnumType(cA),
      opt: !0
    }, {
      no: 6,
      name: "created_before_share_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    BC = $e.makeMessageType("aiserver.v1.SharedAgentStoreListing", () => [{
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
      T: $e.getEnumType(dA)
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
      T: $e.getEnumType(aA)
    }, {
      no: 13,
      name: "source",
      kind: "message",
      T: _A
    }]),
    GC = $e.makeMessageType("aiserver.v1.ListSharedAgentStoresResponse", () => [{
      no: 1,
      name: "listings",
      kind: "message",
      T: BC,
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
    xC = $e.makeEnum("aiserver.v1.WaterfallLogLevel", [{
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
    VC = $e.makeEnum("aiserver.v1.WaterfallSpanStatusType", [{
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
    qC = $e.makeEnum("aiserver.v1.WaterfallSpanEndStatus", [{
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
    YC = $e.makeEnum("aiserver.v1.WaterfallPhaseType", [{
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
    JC = $e.makeMessageType("aiserver.v1.WaterfallUpdate", () => [{
      no: 1,
      name: "timestamp",
      kind: "message",
      T: Cn
    }, {
      no: 2,
      name: "span_start",
      kind: "message",
      T: WC,
      oneof: "update"
    }, {
      no: 3,
      name: "span_end",
      kind: "message",
      T: HC,
      oneof: "update"
    }, {
      no: 4,
      name: "span_log",
      kind: "message",
      T: XC,
      oneof: "update"
    }, {
      no: 5,
      name: "span_status_update",
      kind: "message",
      T: $C,
      oneof: "update"
    }, {
      no: 6,
      name: "span_update",
      kind: "message",
      T: jC,
      oneof: "update"
    }, {
      no: 8,
      name: "sentinel",
      kind: "message",
      T: KC,
      oneof: "update"
    }]),
    KC = $e.makeMessageType("aiserver.v1.SetupWaterfallSentinel", []),
    WC = $e.makeMessageType("aiserver.v1.SpanStart", () => [{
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
      T: $e.getEnumType(YC)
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
      T: ZC,
      oneof: "span_details"
    }, {
      no: 4,
      name: "git_repo_setup",
      kind: "message",
      T: eh,
      oneof: "span_details"
    }]),
    jC = $e.makeMessageType("aiserver.v1.SpanUpdate", () => [{
      no: 1,
      name: "span_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "generic_log",
      kind: "message",
      T: ah,
      oneof: "span_update"
    }]),
    HC = $e.makeMessageType("aiserver.v1.SpanEnd", () => [{
      no: 1,
      name: "span_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "end_status",
      kind: "enum",
      T: $e.getEnumType(qC)
    }]),
    XC = $e.makeMessageType("aiserver.v1.SpanLog", () => [{
      no: 1,
      name: "span_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "timestamp",
      kind: "message",
      T: Cn
    }, {
      no: 3,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(xC)
    }]),
    $C = $e.makeMessageType("aiserver.v1.SpanStatusUpdate", () => [{
      no: 1,
      name: "span_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "timestamp",
      kind: "message",
      T: Cn
    }, {
      no: 3,
      name: "status_type",
      kind: "enum",
      T: $e.getEnumType(VC)
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "call_to_action",
      kind: "message",
      T: QC,
      opt: !0
    }]),
    QC = $e.makeMessageType("aiserver.v1.CallToAction", () => [{
      no: 1,
      name: "open_url",
      kind: "message",
      T: zC,
      oneof: "call_to_action"
    }]),
    zC = $e.makeMessageType("aiserver.v1.OpenUrlCallToAction", () => [{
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
    ZC = $e.makeMessageType("aiserver.v1.GitReposSetupSpanDetails", []),
    eh = $e.makeMessageType("aiserver.v1.GitRepoSetupSpanDetails", () => [{
      no: 1,
      name: "repo_display_name",
      kind: "scalar",
      T: 9
    }]),
    ah = $e.makeMessageType("aiserver.v1.GenericLogSpanUpdate", () => [{
      no: 1,
      name: "timestamp",
      kind: "message",
      T: Cn
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "level",
      kind: "enum",
      T: $e.getEnumType(xC)
    }]),
    nh = $e.makeEnum("internapi.v1.BlobType", [{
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
    oh = $e.makeMessageType("internapi.v1.ImageBlobData", () => [{
      no: 1,
      name: "mime_type",
      kind: "scalar",
      T: 9
    }]),
    sh = $e.makeMessageType("internapi.v1.BlobData", () => [{
      no: 1,
      name: "blob_type",
      kind: "enum",
      T: $e.getEnumType(nh)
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
      T: oh,
      oneof: "type_specific_data"
    }]),
    th = $e.makeMessageType("internapi.v1.BlobDataPerMessage", () => [{
      no: 1,
      name: "blob_data",
      kind: "message",
      T: sh,
      repeated: !0
    }]);