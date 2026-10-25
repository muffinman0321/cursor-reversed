"use strict";

    init_esm2();
    init_compact();
    __protoPackage150 = "aiserver.v1.";
    __protoMessage3141 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage150;
      }
    };
    AgentStoreKind = enumType2(proto3, __protoPackage150, "AgentStoreKind", [[0, "UNSPECIFIED"], [1, "CLOUD"], [2, "LOCAL"], [3, "AUTOMATION"], [4, "USER"], [5, "TEAM"], [6, "NAMED_AGENT"], [7, "GROK_BOT"]], 1);
    AgentStoreSourceKind = enumType2(proto3, __protoPackage150, "AgentStoreSourceKind", [[0, "UNSPECIFIED"], [1, "CLOUD"], [2, "LOCAL"], [3, "AUTOMATION"], [4, "USER"], [5, "TEAM"], [6, "NAMED_AGENT"], [7, "GROK_BOT"]], 1);
    AgentStoreEntryKind = enumType2(proto3, __protoPackage150, "AgentStoreEntryKind", [[0, "UNSPECIFIED"], [1, "DIRECTORY"], [2, "FILE"]], 1);
    AgentStoreDocumentVisibility = enumType2(proto3, __protoPackage150, "AgentStoreDocumentVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM_VIEW"], [3, "PUBLIC"]], 1);
    AgentStoreTombstoneMode = enumType2(proto3, __protoPackage150, "AgentStoreTombstoneMode", [[0, "UNSPECIFIED"], [1, "INCLUDE"], [2, "OMIT"], [3, "SINCE"]], 1);
    AgentStoreDirectoryListingMode = enumType2(proto3, __protoPackage150, "AgentStoreDirectoryListingMode", [[0, "UNSPECIFIED"], [1, "DIRECTORY_PAGE"], [2, "COMPLETE_FLAT_STORE"], [3, "COMPLETE_FLAT_SUBTREE"]], 1);
    AgentStoreMultipartOperationFailureCode = enumType2(proto3, __protoPackage150, "AgentStoreMultipartOperationFailureCode", [[0, "UNSPECIFIED"], [1, "PRECONDITION_FAILED"], [2, "UPLOAD_NOT_FOUND"], [3, "INVALID_PARTS"], [4, "CHECKSUM_MISMATCH"], [5, "TRANSIENT"], [6, "INTERNAL"], [7, "RESTART_REQUIRED"]], 1);
    AgentStoreDeleteFileStatus = enumType2(proto3, __protoPackage150, "AgentStoreDeleteFileStatus", [[0, "UNSPECIFIED"], [1, "DELETED"], [2, "ALREADY_DELETED"], [3, "CONFLICT"]], 1);
    AgentStoreUndeleteFileStatus = enumType2(proto3, __protoPackage150, "AgentStoreUndeleteFileStatus", [[0, "UNSPECIFIED"], [1, "RESTORED"], [2, "NOT_DELETED"], [3, "CONFLICT"], [4, "UNRECOVERABLE"], [5, "TOO_LARGE"]], 1);
    AgentStoreShareVisibility = enumType2(proto3, __protoPackage150, "AgentStoreShareVisibility", [[0, "UNSPECIFIED"], [2, "TEAM"], [3, "PUBLIC"]], 1);
    ListSharedAgentStoresScope = enumType2(proto3, __protoPackage150, "ListSharedAgentStoresScope", [[0, "UNSPECIFIED"], [1, "MINE"], [2, "TEAM"]], 1);
    ListAgentStoresRequest = class _ListAgentStoresRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.n = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoresRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoresRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoresRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoresRequest, a, b2);
      }
      static $() {
        return ["ListAgentStoresRequest|1 n 5|5 page_token 9?"];
      }
    };
    AgentStoreSourceRef = class _AgentStoreSourceRef extends __protoMessage3141 {
      constructor(data) {
        super();
        this.kind = AgentStoreSourceKind.UNSPECIFIED;
        this.sourceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreSourceRef().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreSourceRef().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreSourceRef().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreSourceRef, a, b2);
      }
      static $() {
        return ["AgentStoreSourceRef|1 kind #0|2 source_id 9", AgentStoreSourceKind];
      }
    };
    AgentStoreMount = class _AgentStoreMount extends __protoMessage3141 {
      constructor(data) {
        super();
        this.target = {
          case: void 0
        };
        this.serverGenerated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMount, a, b2);
      }
      static $() {
        return ["AgentStoreMount|1 mount_name 9?|2 source #0 target|3 store_id 9 target|4 share_id 9 target|5 server_generated 8", AgentStoreSourceRef];
      }
    };
    AgentStore2 = class _AgentStore extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        this.repoUrls = [];
        this.shares = [];
        this.kind = AgentStoreKind.UNSPECIFIED;
        this.sourceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStore().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStore().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStore().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStore, a, b2);
      }
      static $() {
        return ["AgentStore|1 store_id 9|4 created_at_ms 1|5 updated_at_ms 1|8 repo_urls 9*|9 shares #0*|10 kind #1|11 last_file_write_at_ms 1?|12 source_id 9|13 source_display_name 9?|14 source #2", SharedAgentStoreInfo, AgentStoreKind, AgentStoreSourceRef];
      }
    };
    ListAgentStoresResponse = class _ListAgentStoresResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.stores = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoresResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoresResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoresResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoresResponse, a, b2);
      }
      static $() {
        return ["ListAgentStoresResponse|1 stores #0*|2 has_more 8|4 next_page_token 9?", AgentStore2];
      }
    };
    ListAgentStoreEntriesRequest = class _ListAgentStoreEntriesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreEntriesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreEntriesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreEntriesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreEntriesRequest, a, b2);
      }
      static $() {
        return ["ListAgentStoreEntriesRequest|1 store_id 9|2 relative_path 9|3 share_id 9?"];
      }
    };
    AgentStoreEntry = class _AgentStoreEntry extends __protoMessage3141 {
      constructor(data) {
        super();
        this.name = "";
        this.relativePath = "";
        this.kind = AgentStoreEntryKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreEntry, a, b2);
      }
      static $() {
        return ["AgentStoreEntry|1 name 9|2 relative_path 9|3 kind #0|4 size_bytes 3?|5 updated_at_ms 1?", AgentStoreEntryKind];
      }
    };
    ListAgentStoreEntriesResponse = class _ListAgentStoreEntriesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.normalizedRelativePath = "";
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreEntriesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreEntriesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreEntriesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreEntriesResponse, a, b2);
      }
      static $() {
        return ["ListAgentStoreEntriesResponse|1 normalized_relative_path 9|2 entries #0*", AgentStoreEntry];
      }
    };
    ReadAgentStoreFileRequest = class _ReadAgentStoreFileRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentStoreFileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentStoreFileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentStoreFileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentStoreFileRequest, a, b2);
      }
      static $() {
        return ["ReadAgentStoreFileRequest|1 store_id 9|2 relative_path 9|3 share_id 9?"];
      }
    };
    ReadAgentStoreFileResponse = class _ReadAgentStoreFileResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentStoreFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentStoreFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentStoreFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentStoreFileResponse, a, b2);
      }
      static $() {
        return ["ReadAgentStoreFileResponse|1 content 9|2 document_owner_view #0?", AgentStoreDocumentOwnerView];
      }
    };
    AgentStoreDocumentOwnerView = class _AgentStoreDocumentOwnerView extends __protoMessage3141 {
      constructor(data) {
        super();
        this.visibility = AgentStoreDocumentVisibility.UNSPECIFIED;
        this.canShareToTeam = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreDocumentOwnerView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreDocumentOwnerView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreDocumentOwnerView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreDocumentOwnerView, a, b2);
      }
      static $() {
        return ["AgentStoreDocumentOwnerView|1 visibility #0|2 can_share_to_team 8", AgentStoreDocumentVisibility];
      }
    };
    SetAgentStoreDocumentVisibilityRequest = class _SetAgentStoreDocumentVisibilityRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.documentId = "";
        this.visibility = AgentStoreDocumentVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetAgentStoreDocumentVisibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetAgentStoreDocumentVisibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetAgentStoreDocumentVisibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetAgentStoreDocumentVisibilityRequest, a, b2);
      }
      static $() {
        return ["SetAgentStoreDocumentVisibilityRequest|1 store_id 9|2 document_id 9|3 visibility #0", AgentStoreDocumentVisibility];
      }
    };
    SetAgentStoreDocumentVisibilityResponse = class _SetAgentStoreDocumentVisibilityResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.visibility = AgentStoreDocumentVisibility.UNSPECIFIED;
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetAgentStoreDocumentVisibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetAgentStoreDocumentVisibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetAgentStoreDocumentVisibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetAgentStoreDocumentVisibilityResponse, a, b2);
      }
      static $() {
        return ["SetAgentStoreDocumentVisibilityResponse|1 visibility #0|2 url 9", AgentStoreDocumentVisibility];
      }
    };
    WriteAgentStoreDocumentRequest = class _WriteAgentStoreDocumentRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.storeId = "";
        this.documentId = "";
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteAgentStoreDocumentRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteAgentStoreDocumentRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteAgentStoreDocumentRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteAgentStoreDocumentRequest, a, b2);
      }
      static $() {
        return ["WriteAgentStoreDocumentRequest|1 store_id 9|2 document_id 9|3 source 9"];
      }
    };
    WriteAgentStoreDocumentResponse = class _WriteAgentStoreDocumentResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.etag = "";
        this.title = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteAgentStoreDocumentResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteAgentStoreDocumentResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteAgentStoreDocumentResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteAgentStoreDocumentResponse, a, b2);
      }
      static $() {
        return ["WriteAgentStoreDocumentResponse|1 etag 9|3 title 9|4 url 9"];
      }
    };
    MintAgentStoreTokenRequest = class _MintAgentStoreTokenRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MintAgentStoreTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MintAgentStoreTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MintAgentStoreTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintAgentStoreTokenRequest, a, b2);
      }
      static $() {
        return ["MintAgentStoreTokenRequest|1 agent_id 9|2 share_id 9?|3 store_id 9?|4 source #0", AgentStoreSourceRef];
      }
    };
    MintAgentStoreTokenResponse = class _MintAgentStoreTokenResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.token = "";
        this.expiresAtMs = protoInt64.zero;
        this.agentIds = [];
        this.storeIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MintAgentStoreTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MintAgentStoreTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MintAgentStoreTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintAgentStoreTokenResponse, a, b2);
      }
      static $() {
        return ["MintAgentStoreTokenResponse|1 token 9|2 expires_at_ms 3|3 agent_ids 9*|4 store_ids 9*"];
      }
    };
    AgentStoreFileEntry = class _AgentStoreFileEntry extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.etag = "";
        this.sizeBytes = protoInt64.zero;
        this.lastModifiedMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreFileEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreFileEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreFileEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreFileEntry, a, b2);
      }
      static $() {
        return ["AgentStoreFileEntry|1 rel_path 9|2 etag 9|3 size_bytes 3|4 last_modified_ms 3"];
      }
    };
    ListAgentStoreFilesRequest = class _ListAgentStoreFilesRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.agentId = "";
        this.tombstoneMode = AgentStoreTombstoneMode.UNSPECIFIED;
        this.tombstonesSinceMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreFilesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreFilesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreFilesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreFilesRequest, a, b2);
      }
      static $() {
        return ["ListAgentStoreFilesRequest|1 agent_id 9|2 share_id 9?|3 store_id 9?|4 tombstone_mode #0|5 tombstones_since_ms 3", AgentStoreTombstoneMode];
      }
    };
    ListAgentStoreFilesResponse = class _ListAgentStoreFilesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.files = [];
        this.tombstones = [];
        this.listingComplete = false;
        this.tombstoneWatermarkMs = protoInt64.zero;
        this.tombstoneFloorMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreFilesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreFilesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreFilesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreFilesResponse, a, b2);
      }
      static $() {
        return ["ListAgentStoreFilesResponse|1 files #0*|2 tombstones #1*|3 listing_complete 8|4 tombstone_watermark_ms 3|5 tombstone_floor_ms 3", AgentStoreFileEntry, AgentStoreTombstone];
      }
    };
    AgentStoreTombstone = class _AgentStoreTombstone extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.tombstoneEtag = "";
        this.deletedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreTombstone().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreTombstone().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreTombstone().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreTombstone, a, b2);
      }
      static $() {
        return ["AgentStoreTombstone|1 rel_path 9|2 tombstone_etag 9|3 deleted_at_ms 3"];
      }
    };
    ListAgentStoreDirectoryRequest = class _ListAgentStoreDirectoryRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.pageSize = 0;
        this.pageToken = "";
        this.preferCompleteFlatStore = false;
        this.tombstoneMode = AgentStoreTombstoneMode.UNSPECIFIED;
        this.tombstonesSinceMs = protoInt64.zero;
        this.ifVersionEqual = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreDirectoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreDirectoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreDirectoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreDirectoryRequest, a, b2);
      }
      static $() {
        return ["ListAgentStoreDirectoryRequest|1 store_id 9?|2 share_id 9?|3 relative_path 9|4 page_size 5|5 page_token 9|6 prefer_complete_flat_store 8|7 tombstone_mode #0|8 tombstones_since_ms 3|9 if_version_equal 9", AgentStoreTombstoneMode];
      }
    };
    ListAgentStoreDirectoryResponse = class _ListAgentStoreDirectoryResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.files = [];
        this.subdirs = [];
        this.nextPageToken = "";
        this.mode = AgentStoreDirectoryListingMode.UNSPECIFIED;
        this.tombstones = [];
        this.removedSubdirs = [];
        this.listingComplete = false;
        this.tombstoneWatermarkMs = protoInt64.zero;
        this.tombstoneFloorMs = protoInt64.zero;
        this.version = "";
        this.notModified = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreDirectoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreDirectoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreDirectoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreDirectoryResponse, a, b2);
      }
      static $() {
        return ["ListAgentStoreDirectoryResponse|1 files #0*|2 subdirs 9*|3 next_page_token 9|4 mode #1|5 tombstones #2*|6 removed_subdirs 9*|7 listing_complete 8|8 tombstone_watermark_ms 3|9 tombstone_floor_ms 3|10 version 9|11 not_modified 8", AgentStoreFileEntry, AgentStoreDirectoryListingMode, AgentStoreTombstone];
      }
    };
    CheckAgentStoreVersionsRequest = class _CheckAgentStoreVersionsRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckAgentStoreVersionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckAgentStoreVersionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckAgentStoreVersionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckAgentStoreVersionsRequest, a, b2);
      }
      static $() {
        return ["CheckAgentStoreVersionsRequest|1 entries #0*", CheckAgentStoreVersionsRequest_Entry];
      }
    };
    CheckAgentStoreVersionsRequest_Entry = class _CheckAgentStoreVersionsRequest_Entry extends __protoMessage3141 {
      constructor(data) {
        super();
        this.requestId = "";
        this.token = "";
        this.version = "";
        this.preferCompleteFlatStore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckAgentStoreVersionsRequest_Entry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckAgentStoreVersionsRequest_Entry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckAgentStoreVersionsRequest_Entry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckAgentStoreVersionsRequest_Entry, a, b2);
      }
      static $() {
        return ["CheckAgentStoreVersionsRequest.Entry|1 request_id 9|2 store_id 9?|3 share_id 9?|4 token 9|5 version 9|6 prefer_complete_flat_store 8"];
      }
    };
    CheckAgentStoreVersionsResponse = class _CheckAgentStoreVersionsResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckAgentStoreVersionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckAgentStoreVersionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckAgentStoreVersionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckAgentStoreVersionsResponse, a, b2);
      }
      static $() {
        return ["CheckAgentStoreVersionsResponse|1 results #0*", CheckAgentStoreVersionsResponse_Result];
      }
    };
    CheckAgentStoreVersionsResponse_Status = enumType2(proto3, __protoPackage150, "CheckAgentStoreVersionsResponse.Status", [[0, "UNSPECIFIED"], [1, "UNCHANGED"], [2, "CHANGED"], [3, "UNAUTHORIZED"], [4, "ERROR"]], 1);
    CheckAgentStoreVersionsResponse_Result = class _CheckAgentStoreVersionsResponse_Result extends __protoMessage3141 {
      constructor(data) {
        super();
        this.requestId = "";
        this.status = CheckAgentStoreVersionsResponse_Status.UNSPECIFIED;
        this.version = "";
        this.tombstoneWatermarkMs = protoInt64.zero;
        this.tombstoneFloorMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CheckAgentStoreVersionsResponse_Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CheckAgentStoreVersionsResponse_Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CheckAgentStoreVersionsResponse_Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckAgentStoreVersionsResponse_Result, a, b2);
      }
      static $() {
        return ["CheckAgentStoreVersionsResponse.Result|1 request_id 9|2 status #0|3 version 9|4 tombstone_watermark_ms 3|5 tombstone_floor_ms 3", CheckAgentStoreVersionsResponse_Status];
      }
    };
    AgentStoreReadInstruction = class _AgentStoreReadInstruction extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.url = "";
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreReadInstruction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreReadInstruction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreReadInstruction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreReadInstruction, a, b2);
      }
      static $() {
        return ["AgentStoreReadInstruction|1 rel_path 9|2 url 9|3 expires_at_ms 3"];
      }
    };
    PresignAgentStoreReadsRequest = class _PresignAgentStoreReadsRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.agentId = "";
        this.relPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignAgentStoreReadsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignAgentStoreReadsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignAgentStoreReadsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreReadsRequest, a, b2);
      }
      static $() {
        return ["PresignAgentStoreReadsRequest|1 agent_id 9|2 rel_paths 9*|3 share_id 9?|4 store_id 9?"];
      }
    };
    PresignAgentStoreReadsResponse = class _PresignAgentStoreReadsResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.instructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignAgentStoreReadsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignAgentStoreReadsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignAgentStoreReadsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreReadsResponse, a, b2);
      }
      static $() {
        return ["PresignAgentStoreReadsResponse|1 instructions #0*", AgentStoreReadInstruction];
      }
    };
    AgentStoreMultipartUploadPartDescriptor = class _AgentStoreMultipartUploadPartDescriptor extends __protoMessage3141 {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.offsetBytes = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        this.checksumSha256 = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreMultipartUploadPartDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreMultipartUploadPartDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreMultipartUploadPartDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadPartDescriptor, a, b2);
      }
      static $() {
        return ["AgentStoreMultipartUploadPartDescriptor|1 part_number 13|2 offset_bytes 3|3 size_bytes 3|4 checksum_sha256 12"];
      }
    };
    AgentStoreWriteFileEntry = class _AgentStoreWriteFileEntry extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.sizeBytes = protoInt64.zero;
        this.sha = "";
        this.precondition = {
          case: void 0
        };
        this.multipartParts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreWriteFileEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreWriteFileEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreWriteFileEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreWriteFileEntry, a, b2);
      }
      static $() {
        return ["AgentStoreWriteFileEntry|1 rel_path 9|2 size_bytes 3|3 sha 9|4 base_etag 9 precondition|5 expect_absent 8 precondition|6 multipart_parts #0*", AgentStoreMultipartUploadPartDescriptor];
      }
    };
    AgentStoreConflictWriteInstruction = class _AgentStoreConflictWriteInstruction extends __protoMessage3141 {
      constructor(data) {
        super();
        this.relPath = "";
        this.url = "";
        this.headers = {};
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictWriteInstruction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictWriteInstruction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictWriteInstruction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictWriteInstruction, a, b2);
      }
      static $() {
        return ["AgentStoreConflictWriteInstruction|1 rel_path 9|2 url 9|3 headers 9,9|4 expires_at_ms 3|5 multipart #0?", AgentStoreMultipartWriteInstruction];
      }
    };
    AgentStoreLockRedirect = class _AgentStoreLockRedirect extends __protoMessage3141 {
      constructor(data) {
        super();
        this.conflictRelPath = "";
        this.lockExpiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreLockRedirect().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreLockRedirect().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreLockRedirect().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreLockRedirect, a, b2);
      }
      static $() {
        return ["AgentStoreLockRedirect|1 holder #0?|2 conflict_rel_path 9|3 lock_expires_at_ms 3", AgentStoreFileLockHolder];
      }
    };