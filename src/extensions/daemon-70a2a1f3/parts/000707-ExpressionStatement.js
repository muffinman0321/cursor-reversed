PullRequestPathCodeowners = class _PullRequestPathCodeowners extends __protoMessage3144 {
      constructor(data) {
        super();
        this.path = "";
        this.owners = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestPathCodeowners().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestPathCodeowners().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestPathCodeowners().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestPathCodeowners, a, b2);
      }
      static $() {
        return ["PullRequestPathCodeowners|1 path 9|2 owners 9*"];
      }
    };
    GetPullRequestCodeownersResponse = class _GetPullRequestCodeownersResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestCodeownersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestCodeownersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestCodeownersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCodeownersResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestCodeownersResponse|1 entries #0*", PullRequestPathCodeowners];
      }
    };
    StreamPullRequestUpdatesRequest = class _StreamPullRequestUpdatesRequest extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamPullRequestUpdatesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamPullRequestUpdatesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamPullRequestUpdatesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestUpdatesRequest, a, b2);
      }
      static $() {
        return ["StreamPullRequestUpdatesRequest|1 pr_urls 9*"];
      }
    };
    PullRequestUpdatedNotification = class _PullRequestUpdatedNotification extends __protoMessage3144 {
      constructor(data) {
        super();
        this.prUrl = "";
        this.metadataChanged = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestUpdatedNotification().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestUpdatedNotification().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestUpdatedNotification().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestUpdatedNotification, a, b2);
      }
      static $() {
        return ["PullRequestUpdatedNotification|1 pr_url 9|2 metadata_changed 8"];
      }
    };
    PullRequestUpdatesHeartbeat = class _PullRequestUpdatesHeartbeat extends __protoMessage3144 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestUpdatesHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestUpdatesHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestUpdatesHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestUpdatesHeartbeat, a, b2);
      }
      static $() {
        return ["PullRequestUpdatesHeartbeat"];
      }
    };
    PullRequestUpdatedEvent = class _PullRequestUpdatedEvent extends __protoMessage3144 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestUpdatedEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestUpdatedEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestUpdatedEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestUpdatedEvent, a, b2);
      }
      static $() {
        return ["PullRequestUpdatedEvent|1 updated #0 event|2 heartbeat #1 event", PullRequestUpdatedNotification, PullRequestUpdatesHeartbeat];
      }
    };
    GetPullRequestCheckLogExcerptResponse = class _GetPullRequestCheckLogExcerptResponse extends __protoMessage3144 {
      constructor(data) {
        super();
        this.status = CheckLogExcerptStatus.UNSPECIFIED;
        this.excerpt = "";
        this.totalBytes = protoInt64.zero;
        this.truncated = false;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPullRequestCheckLogExcerptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPullRequestCheckLogExcerptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPullRequestCheckLogExcerptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCheckLogExcerptResponse, a, b2);
      }
      static $() {
        return ["GetPullRequestCheckLogExcerptResponse|1 status #0|2 excerpt 9|3 total_bytes 4|4 truncated 8|5 message 9", CheckLogExcerptStatus];
      }
    };