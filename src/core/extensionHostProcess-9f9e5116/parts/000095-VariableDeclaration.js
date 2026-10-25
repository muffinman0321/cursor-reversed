var qX = t.makeEnum("aiserver.v1.AgentStoreKind", [{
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
  hdn = t.makeEnum("aiserver.v1.AgentStoreSourceKind", [{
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
  fdn = t.makeEnum("aiserver.v1.AgentStoreEntryKind", [{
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
  sw = t.makeEnum("aiserver.v1.AgentStoreDocumentVisibility", [{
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
  HX = t.makeEnum("aiserver.v1.AgentStoreTombstoneMode", [{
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
  Edn = t.makeEnum("aiserver.v1.AgentStoreDirectoryListingMode", [{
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
  Rdn = t.makeEnum("aiserver.v1.AgentStoreMultipartOperationFailureCode", [{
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
  Sdn = t.makeEnum("aiserver.v1.AgentStoreDeleteFileStatus", [{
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
  ydn = t.makeEnum("aiserver.v1.AgentStoreUndeleteFileStatus", [{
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
  VX = t.makeEnum("aiserver.v1.AgentStoreShareVisibility", [{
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
  Cdn = t.makeEnum("aiserver.v1.ListSharedAgentStoresScope", [{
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
  WX = t.makeMessageType("aiserver.v1.ListAgentStoresRequest", () => [{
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
  rg = t.makeMessageType("aiserver.v1.AgentStoreSourceRef", () => [{
    no: 1,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(hdn)
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }]),
  KX = t.makeMessageType("aiserver.v1.AgentStoreMount", () => [{
    no: 1,
    name: "mount_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "source",
    kind: "message",
    T: rg,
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
  Idn = t.makeMessageType("aiserver.v1.AgentStore", () => [{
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
    T: Xdn,
    repeated: !0
  }, {
    no: 10,
    name: "kind",
    kind: "enum",
    T: t.getEnumType(qX)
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
    T: rg
  }]),
  $X = t.makeMessageType("aiserver.v1.ListAgentStoresResponse", () => [{
    no: 1,
    name: "stores",
    kind: "message",
    T: Idn,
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
  zX = t.makeMessageType("aiserver.v1.ListAgentStoreEntriesRequest", () => [{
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
  Adn = t.makeMessageType("aiserver.v1.AgentStoreEntry", () => [{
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
    T: t.getEnumType(fdn)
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
  YX = t.makeMessageType("aiserver.v1.ListAgentStoreEntriesResponse", () => [{
    no: 1,
    name: "normalized_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "entries",
    kind: "message",
    T: Adn,
    repeated: !0
  }]),
  jX = t.makeMessageType("aiserver.v1.ReadAgentStoreFileRequest", () => [{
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
  XX = t.makeMessageType("aiserver.v1.ReadAgentStoreFileResponse", () => [{
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "document_owner_view",
    kind: "message",
    T: Ndn,
    opt: !0
  }]),
  Ndn = t.makeMessageType("aiserver.v1.AgentStoreDocumentOwnerView", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(sw)
  }, {
    no: 2,
    name: "can_share_to_team",
    kind: "scalar",
    T: 8
  }]),
  JX = t.makeMessageType("aiserver.v1.SetAgentStoreDocumentVisibilityRequest", () => [{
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
    T: t.getEnumType(sw)
  }]),
  QX = t.makeMessageType("aiserver.v1.SetAgentStoreDocumentVisibilityResponse", () => [{
    no: 1,
    name: "visibility",
    kind: "enum",
    T: t.getEnumType(sw)
  }, {
    no: 2,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  ZX = t.makeMessageType("aiserver.v1.WriteAgentStoreDocumentRequest", () => [{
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
  eJ = t.makeMessageType("aiserver.v1.WriteAgentStoreDocumentResponse", () => [{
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
  nJ = t.makeMessageType("aiserver.v1.MintAgentStoreTokenRequest", () => [{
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
    T: rg
  }]),
  aJ = t.makeMessageType("aiserver.v1.MintAgentStoreTokenResponse", () => [{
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
  tJ = t.makeMessageType("aiserver.v1.AgentStoreFileEntry", () => [{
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
  rJ = t.makeMessageType("aiserver.v1.ListAgentStoreFilesRequest", () => [{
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
    T: t.getEnumType(HX)
  }, {
    no: 5,
    name: "tombstones_since_ms",
    kind: "scalar",
    T: 3
  }]),
  sJ = t.makeMessageType("aiserver.v1.ListAgentStoreFilesResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: tJ,
    repeated: !0
  }, {
    no: 2,
    name: "tombstones",
    kind: "message",
    T: ow,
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
  ow = t.makeMessageType("aiserver.v1.AgentStoreTombstone", () => [{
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
  oJ = t.makeMessageType("aiserver.v1.ListAgentStoreDirectoryRequest", () => [{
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
    T: t.getEnumType(HX)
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
  iJ = t.makeMessageType("aiserver.v1.ListAgentStoreDirectoryResponse", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: tJ,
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
    T: t.getEnumType(Edn)
  }, {
    no: 5,
    name: "tombstones",
    kind: "message",
    T: ow,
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
  lJ = t.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest", () => [{
    no: 1,
    name: "entries",
    kind: "message",
    T: Mdn,
    repeated: !0
  }]),
  Mdn = t.makeMessageType("aiserver.v1.CheckAgentStoreVersionsRequest.Entry", () => [{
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
  mJ = t.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Pdn,
    repeated: !0
  }]),
  Odn = t.makeEnum("aiserver.v1.CheckAgentStoreVersionsResponse.Status", [{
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
  Pdn = t.makeMessageType("aiserver.v1.CheckAgentStoreVersionsResponse.Result", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Odn)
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
  bdn = t.makeMessageType("aiserver.v1.AgentStoreReadInstruction", () => [{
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
  cJ = t.makeMessageType("aiserver.v1.PresignAgentStoreReadsRequest", () => [{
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
  dJ = t.makeMessageType("aiserver.v1.PresignAgentStoreReadsResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: bdn,
    repeated: !0
  }]),
  Ddn = t.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartDescriptor", () => [{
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
  Udn = t.makeMessageType("aiserver.v1.AgentStoreWriteFileEntry", () => [{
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
    T: Ddn,
    repeated: !0
  }]),
  wdn = t.makeMessageType("aiserver.v1.AgentStoreConflictWriteInstruction", () => [{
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
    T: uJ,
    opt: !0
  }]),
  Ldn = t.makeMessageType("aiserver.v1.AgentStoreLockRedirect", () => [{
    no: 1,
    name: "holder",
    kind: "message",
    T: uy,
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
  Gdn = t.makeMessageType("aiserver.v1.AgentStoreWriteInstruction", () => [{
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
    T: wdn,
    opt: !0
  }, {
    no: 6,
    name: "lock_redirect",
    kind: "message",
    T: Ldn,
    opt: !0
  }, {
    no: 7,
    name: "multipart",
    kind: "message",
    T: uJ,
    opt: !0
  }, {
    no: 8,
    name: "primary_precondition_failed",
    kind: "scalar",
    T: 8
  }]),
  uJ = t.makeMessageType("aiserver.v1.AgentStoreMultipartWriteInstruction", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: iw
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: xdn,
    repeated: !0
  }, {
    no: 3,
    name: "part_urls_expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  xdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartUploadPartInstruction", () => [{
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
  iw = t.makeMessageType("aiserver.v1.AgentStoreMultipartUploadContext", () => [{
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
  pJ = t.makeMessageType("aiserver.v1.PresignAgentStoreWritesRequest", () => [{
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: Udn,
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
  _J = t.makeMessageType("aiserver.v1.PresignAgentStoreWritesResponse", () => [{
    no: 1,
    name: "instructions",
    kind: "message",
    T: Gdn,
    repeated: !0
  }]),
  Bdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartUploadedPart", () => [{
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
  Fdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartWriteCompletion", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: iw
  }, {
    no: 2,
    name: "parts",
    kind: "message",
    T: Bdn,
    repeated: !0
  }]),
  TJ = t.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "completions",
    kind: "message",
    T: Fdn,
    repeated: !0
  }]),
  qdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartWriteSuccess", () => [{
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
  }]),
  gJ = t.makeMessageType("aiserver.v1.AgentStoreMultipartOperationFailure", () => [{
    no: 1,
    name: "code",
    kind: "enum",
    T: t.getEnumType(Rdn)
  }]),
  Hdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartWriteResult", () => [{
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
    T: qdn,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: gJ,
    oneof: "outcome"
  }]),
  kJ = t.makeMessageType("aiserver.v1.CompleteAgentStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Hdn,
    repeated: !0
  }]),
  Vdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartWriteAbort", () => [{
    no: 1,
    name: "context",
    kind: "message",
    T: iw
  }]),
  vJ = t.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "uploads",
    kind: "message",
    T: Vdn,
    repeated: !0
  }]),
  Wdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartAbortSuccess", () => [{
    no: 1,
    name: "already_finished",
    kind: "scalar",
    T: 8
  }]),
  Kdn = t.makeMessageType("aiserver.v1.AgentStoreMultipartAbortResult", () => [{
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
    T: Wdn,
    oneof: "outcome"
  }, {
    no: 4,
    name: "failure",
    kind: "message",
    T: gJ,
    oneof: "outcome"
  }]),
  hJ = t.makeMessageType("aiserver.v1.AbortAgentStoreMultipartWritesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: Kdn,
    repeated: !0
  }]),
  uy = t.makeMessageType("aiserver.v1.AgentStoreFileLockHolder", () => [{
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
  fJ = t.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockRequest", () => [{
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
    T: uy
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
  EJ = t.makeMessageType("aiserver.v1.AcquireAgentStoreFileLockResponse", () => [{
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
    T: uy,
    opt: !0
  }, {
    no: 4,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  RJ = t.makeMessageType("aiserver.v1.RenewAgentStoreFileLockRequest", () => [{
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
  SJ = t.makeMessageType("aiserver.v1.RenewAgentStoreFileLockResponse", () => [{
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
  yJ = t.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockRequest", () => [{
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
  CJ = t.makeMessageType("aiserver.v1.ReleaseAgentStoreFileLockResponse", () => [{
    no: 1,
    name: "released",
    kind: "scalar",
    T: 8
  }]),
  IJ = t.makeMessageType("aiserver.v1.GetAgentStoreFileLockRequest", () => [{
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
  AJ = t.makeMessageType("aiserver.v1.GetAgentStoreFileLockResponse", () => [{
    no: 1,
    name: "held",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "holder",
    kind: "message",
    T: uy,
    opt: !0
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  $dn = t.makeMessageType("aiserver.v1.AgentStoreDeleteFileEntry", () => [{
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
  zdn = t.makeMessageType("aiserver.v1.AgentStoreDeleteFileResult", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Sdn)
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
  NJ = t.makeMessageType("aiserver.v1.DeleteAgentStoreFilesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: $dn,
    repeated: !0
  }]),
  MJ = t.makeMessageType("aiserver.v1.DeleteAgentStoreFilesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: zdn,
    repeated: !0
  }]),
  OJ = t.makeMessageType("aiserver.v1.RmdirAgentStoreRequest", () => [{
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
  PJ = t.makeMessageType("aiserver.v1.RmdirAgentStoreResponse", []),
  Ydn = t.makeMessageType("aiserver.v1.AgentStoreUndeleteFileEntry", () => [{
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
  jdn = t.makeMessageType("aiserver.v1.AgentStoreUndeleteFileResult", () => [{
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(ydn)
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
  bJ = t.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesRequest", () => [{
    no: 1,
    name: "store_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "files",
    kind: "message",
    T: Ydn,
    repeated: !0
  }]),
  DJ = t.makeMessageType("aiserver.v1.UndeleteAgentStoreFilesResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: jdn,
    repeated: !0
  }]),
  UJ = t.makeMessageType("aiserver.v1.ListAgentStoreTombstonesRequest", () => [{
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
  wJ = t.makeMessageType("aiserver.v1.ListAgentStoreTombstonesResponse", () => [{
    no: 1,
    name: "tombstones",
    kind: "message",
    T: ow,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]),
  Xdn = t.makeMessageType("aiserver.v1.SharedAgentStoreInfo", () => [{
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
    T: t.getEnumType(VX)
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
  LJ = t.makeMessageType("aiserver.v1.ShareAgentStoreRequest", () => [{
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
    T: rg
  }]),
  GJ = t.makeMessageType("aiserver.v1.ShareAgentStoreResponse", () => [{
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
  xJ = t.makeMessageType("aiserver.v1.UnshareAgentStoreRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  BJ = t.makeMessageType("aiserver.v1.UnshareAgentStoreResponse", []),
  FJ = t.makeMessageType("aiserver.v1.ListSharedAgentStoresRequest", () => [{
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
    T: t.getEnumType(Cdn),
    opt: !0
  }, {
    no: 6,
    name: "created_before_share_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Jdn = t.makeMessageType("aiserver.v1.SharedAgentStoreListing", () => [{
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
    T: t.getEnumType(VX)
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
    T: t.getEnumType(qX)
  }, {
    no: 13,
    name: "source",
    kind: "message",
    T: rg
  }]),
  qJ = t.makeMessageType("aiserver.v1.ListSharedAgentStoresResponse", () => [{
    no: 1,
    name: "listings",
    kind: "message",
    T: Jdn,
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
  Qdn = {
    typeName: "aiserver.v1.AgentStoreService",
    methods: {
      listAgentStores: {
        name: "ListAgentStores",
        I: WX,
        O: $X,
        kind: c.Unary
      },
      listAgentStoreEntries: {
        name: "ListAgentStoreEntries",
        I: zX,
        O: YX,
        kind: c.Unary
      },
      readAgentStoreFile: {
        name: "ReadAgentStoreFile",
        I: jX,
        O: XX,
        kind: c.Unary
      },
      writeAgentStoreDocument: {
        name: "WriteAgentStoreDocument",
        I: ZX,
        O: eJ,
        kind: c.Unary
      },
      setAgentStoreDocumentVisibility: {
        name: "SetAgentStoreDocumentVisibility",
        I: JX,
        O: QX,
        kind: c.Unary
      },
      mintAgentStoreToken: {
        name: "MintAgentStoreToken",
        I: nJ,
        O: aJ,
        kind: c.Unary
      },
      listAgentStoreFiles: {
        name: "ListAgentStoreFiles",
        I: rJ,
        O: sJ,
        kind: c.Unary
      },
      listAgentStoreDirectory: {
        name: "ListAgentStoreDirectory",
        I: oJ,
        O: iJ,
        kind: c.Unary
      },
      checkAgentStoreVersions: {
        name: "CheckAgentStoreVersions",
        I: lJ,
        O: mJ,
        kind: c.Unary
      },
      presignAgentStoreReads: {
        name: "PresignAgentStoreReads",
        I: cJ,
        O: dJ,
        kind: c.Unary
      },
      presignAgentStoreWrites: {
        name: "PresignAgentStoreWrites",
        I: pJ,
        O: _J,
        kind: c.Unary
      },
      completeAgentStoreMultipartWrites: {
        name: "CompleteAgentStoreMultipartWrites",
        I: TJ,
        O: kJ,
        kind: c.Unary
      },
      abortAgentStoreMultipartWrites: {
        name: "AbortAgentStoreMultipartWrites",
        I: vJ,
        O: hJ,
        kind: c.Unary
      },
      acquireAgentStoreFileLock: {
        name: "AcquireAgentStoreFileLock",
        I: fJ,
        O: EJ,
        kind: c.Unary
      },
      renewAgentStoreFileLock: {
        name: "RenewAgentStoreFileLock",
        I: RJ,
        O: SJ,
        kind: c.Unary
      },
      releaseAgentStoreFileLock: {
        name: "ReleaseAgentStoreFileLock",
        I: yJ,
        O: CJ,
        kind: c.Unary
      },
      getAgentStoreFileLock: {
        name: "GetAgentStoreFileLock",
        I: IJ,
        O: AJ,
        kind: c.Unary
      },
      deleteAgentStoreFiles: {
        name: "DeleteAgentStoreFiles",
        I: NJ,
        O: MJ,
        kind: c.Unary
      },
      rmdirAgentStore: {
        name: "RmdirAgentStore",
        I: OJ,
        O: PJ,
        kind: c.Unary
      },
      undeleteAgentStoreFiles: {
        name: "UndeleteAgentStoreFiles",
        I: bJ,
        O: DJ,
        kind: c.Unary
      },
      listAgentStoreTombstones: {
        name: "ListAgentStoreTombstones",
        I: UJ,
        O: wJ,
        kind: c.Unary
      },
      shareAgentStore: {
        name: "ShareAgentStore",
        I: LJ,
        O: GJ,
        kind: c.Unary
      },
      unshareAgentStore: {
        name: "UnshareAgentStore",
        I: xJ,
        O: BJ,
        kind: c.Unary
      },
      listSharedAgentStores: {
        name: "ListSharedAgentStores",
        I: FJ,
        O: qJ,
        kind: c.Unary
      }
    }
  };