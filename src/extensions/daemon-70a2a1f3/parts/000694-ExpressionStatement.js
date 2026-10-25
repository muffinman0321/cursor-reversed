ListAgentStoreTombstonesResponse = class _ListAgentStoreTombstonesResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.tombstones = [];
        this.nextPageToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListAgentStoreTombstonesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListAgentStoreTombstonesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListAgentStoreTombstonesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreTombstonesResponse, a, b2);
      }
      static $() {
        return ["ListAgentStoreTombstonesResponse|1 tombstones #0*|2 next_page_token 9", AgentStoreTombstone];
      }
    };
    SharedAgentStoreInfo = class _SharedAgentStoreInfo extends __protoMessage3141 {
      constructor(data) {
        super();
        this.shareId = "";
        this.pathPrefix = "";
        this.visibility = AgentStoreShareVisibility.UNSPECIFIED;
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedAgentStoreInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedAgentStoreInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedAgentStoreInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedAgentStoreInfo, a, b2);
      }
      static $() {
        return ["SharedAgentStoreInfo|1 share_id 9|2 path_prefix 9|3 visibility #0|4 created_at_ms 1|5 revoked_at_ms 1?", AgentStoreShareVisibility];
      }
    };
    ShareAgentStoreRequest = class _ShareAgentStoreRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.agentId = "";
        this.pathPrefix = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareAgentStoreRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareAgentStoreRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareAgentStoreRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareAgentStoreRequest, a, b2);
      }
      static $() {
        return ["ShareAgentStoreRequest|1 agent_id 9|2 path_prefix 9|4 store_id 9?|5 source #0", AgentStoreSourceRef];
      }
    };
    ShareAgentStoreResponse = class _ShareAgentStoreResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.shareId = "";
        this.shareUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareAgentStoreResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareAgentStoreResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareAgentStoreResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareAgentStoreResponse, a, b2);
      }
      static $() {
        return ["ShareAgentStoreResponse|1 share_id 9|2 share_url 9"];
      }
    };
    UnshareAgentStoreRequest = class _UnshareAgentStoreRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnshareAgentStoreRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnshareAgentStoreRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnshareAgentStoreRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareAgentStoreRequest, a, b2);
      }
      static $() {
        return ["UnshareAgentStoreRequest|1 share_id 9"];
      }
    };
    UnshareAgentStoreResponse = class _UnshareAgentStoreResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UnshareAgentStoreResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UnshareAgentStoreResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UnshareAgentStoreResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareAgentStoreResponse, a, b2);
      }
      static $() {
        return ["UnshareAgentStoreResponse"];
      }
    };
    ListSharedAgentStoresRequest = class _ListSharedAgentStoresRequest extends __protoMessage3141 {
      constructor(data) {
        super();
        this.limit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedAgentStoresRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedAgentStoresRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedAgentStoresRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedAgentStoresRequest, a, b2);
      }
      static $() {
        return ["ListSharedAgentStoresRequest|1 limit 5|2 created_before_ms 1?|3 owning_user_id 5?|4 search_query 9?|5 scope #0?|6 created_before_share_id 9?", ListSharedAgentStoresScope];
      }
    };
    SharedAgentStoreListing = class _SharedAgentStoreListing extends __protoMessage3141 {
      constructor(data) {
        super();
        this.shareId = "";
        this.agentId = "";
        this.storeId = "";
        this.pathPrefix = "";
        this.visibility = AgentStoreShareVisibility.UNSPECIFIED;
        this.createdAtMs = 0;
        this.ownerDisplayName = "";
        this.storeKind = "";
        this.kind = AgentStoreKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedAgentStoreListing().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedAgentStoreListing().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedAgentStoreListing().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedAgentStoreListing, a, b2);
      }
      static $() {
        return ["SharedAgentStoreListing|1 share_id 9|2 agent_id 9|3 store_id 9|4 path_prefix 9|5 visibility #0|6 created_at_ms 1|7 revoked_at_ms 1?|8 owning_user_id 5?|9 owning_team_id 5?|10 owner_display_name 9|11 store_kind 9|12 kind #1|13 source #2", AgentStoreShareVisibility, AgentStoreKind, AgentStoreSourceRef];
      }
    };
    ListSharedAgentStoresResponse = class _ListSharedAgentStoresResponse extends __protoMessage3141 {
      constructor(data) {
        super();
        this.listings = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedAgentStoresResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedAgentStoresResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedAgentStoresResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedAgentStoresResponse, a, b2);
      }
      static $() {
        return ["ListSharedAgentStoresResponse|1 listings #0*|2 has_more 8|3 next_created_before_ms 1?|4 next_created_before_share_id 9?", SharedAgentStoreListing];
      }
    };