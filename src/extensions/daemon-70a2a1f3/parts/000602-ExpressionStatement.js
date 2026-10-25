AgentHostSessionInteractionsState = class _AgentHostSessionInteractionsState extends __protoMessage3124 {
      constructor(data) {
        super();
        this.interactions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionInteractionsState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionInteractionsState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionInteractionsState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionInteractionsState, a, b2);
      }
      static $() {
        return ["AgentHostSessionInteractionsState|1 interactions #0*", AgentHostPendingInteraction];
      }
    };
    AgentHostBackgroundWork = class _AgentHostBackgroundWork extends __protoMessage3124 {
      constructor(data) {
        super();
        this.id = "";
        this.kind = AgentHostBackgroundWorkKind.UNSPECIFIED;
        this.state = AgentHostBackgroundWorkState.UNSPECIFIED;
        this.hasAbort = false;
        this.metadata = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostBackgroundWork().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostBackgroundWork().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostBackgroundWork().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostBackgroundWork, a, b2);
      }
      static $() {
        return ["AgentHostBackgroundWork|1 id 9|2 kind #0|3 state #1|4 owner_id 9?|5 has_abort 8|6 metadata 9,9", AgentHostBackgroundWorkKind, AgentHostBackgroundWorkState];
      }
    };
    WatchAgentHostSessionBackgroundWorkRequest = class _WatchAgentHostSessionBackgroundWorkRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionBackgroundWorkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionBackgroundWorkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionBackgroundWorkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionBackgroundWorkRequest, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionBackgroundWorkRequest|1 session_id 9|2 kind #0?|3 state #1?|4 owner_id 9?", AgentHostBackgroundWorkKind, AgentHostBackgroundWorkState];
      }
    };
    WatchAgentHostSessionBackgroundWorkEvent = class _WatchAgentHostSessionBackgroundWorkEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionBackgroundWorkEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionBackgroundWorkEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionBackgroundWorkEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionBackgroundWorkEvent, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionBackgroundWorkEvent|1 snapshot #0 event|2 state #1 event", AgentHostSessionBackgroundWorkSnapshot, AgentHostSessionBackgroundWorkState];
      }
    };
    WatchAgentHostSessionTurnLifecycleRequest = class _WatchAgentHostSessionTurnLifecycleRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionTurnLifecycleRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionTurnLifecycleRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionTurnLifecycleRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionTurnLifecycleRequest, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionTurnLifecycleRequest|1 session_id 9"];
      }
    };
    WatchAgentHostSessionTurnLifecycleEvent = class _WatchAgentHostSessionTurnLifecycleEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionTurnLifecycleEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionTurnLifecycleEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionTurnLifecycleEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionTurnLifecycleEvent, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionTurnLifecycleEvent|1 ready #0 event|2 lifecycle #1 event", AgentHostTurnLifecycleWatchReady, AgentHostTurnLifecycle];
      }
    };
    AgentHostTurnLifecycleWatchReady = class _AgentHostTurnLifecycleWatchReady extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnLifecycleWatchReady().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnLifecycleWatchReady().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnLifecycleWatchReady().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnLifecycleWatchReady, a, b2);
      }
      static $() {
        return ["AgentHostTurnLifecycleWatchReady"];
      }
    };
    AgentHostSessionBackgroundWorkSnapshot = class _AgentHostSessionBackgroundWorkSnapshot extends __protoMessage3124 {
      constructor(data) {
        super();
        this.work = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionBackgroundWorkSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionBackgroundWorkSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionBackgroundWorkSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionBackgroundWorkSnapshot, a, b2);
      }
      static $() {
        return ["AgentHostSessionBackgroundWorkSnapshot|1 work #0*", AgentHostBackgroundWork];
      }
    };
    AgentHostSessionBackgroundWorkState = class _AgentHostSessionBackgroundWorkState extends __protoMessage3124 {
      constructor(data) {
        super();
        this.work = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionBackgroundWorkState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionBackgroundWorkState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionBackgroundWorkState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionBackgroundWorkState, a, b2);
      }
      static $() {
        return ["AgentHostSessionBackgroundWorkState|1 work #0*", AgentHostBackgroundWork];
      }
    };
    WatchAgentHostTurnsRequest = class _WatchAgentHostTurnsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.clientInstanceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostTurnsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostTurnsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostTurnsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostTurnsRequest, a, b2);
      }
      static $() {
        return ["WatchAgentHostTurnsRequest|1 client_instance_id 9"];
      }
    };
    WatchAgentHostTurnsEvent = class _WatchAgentHostTurnsEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostTurnsEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostTurnsEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostTurnsEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostTurnsEvent, a, b2);
      }
      static $() {
        return ["WatchAgentHostTurnsEvent|1 ready #0 event|2 turn #1 event", AgentHostTurnsWatchReady, AgentHostTurnEvent];
      }
    };
    AgentHostTurnsWatchReady = class _AgentHostTurnsWatchReady extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnsWatchReady().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnsWatchReady().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnsWatchReady().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnsWatchReady, a, b2);
      }
      static $() {
        return ["AgentHostTurnsWatchReady"];
      }
    };
    AgentHostTurnEvent = class _AgentHostTurnEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostTurnEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostTurnEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostTurnEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostTurnEvent, a, b2);
      }
      static $() {
        return ["AgentHostTurnEvent|1 session_id 9|2 started #0 event|3 settled #1 event", AgentHostTurnStarted, AgentHostTurnSettled];
      }
    };
    AbortAgentHostBackgroundWorkRequest = class _AbortAgentHostBackgroundWorkRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.workId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortAgentHostBackgroundWorkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortAgentHostBackgroundWorkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortAgentHostBackgroundWorkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAgentHostBackgroundWorkRequest, a, b2);
      }
      static $() {
        return ["AbortAgentHostBackgroundWorkRequest|1 session_id 9|2 work_id 9"];
      }
    };
    AbortAgentHostBackgroundWorkResponse = class _AbortAgentHostBackgroundWorkResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.aborted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortAgentHostBackgroundWorkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortAgentHostBackgroundWorkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortAgentHostBackgroundWorkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAgentHostBackgroundWorkResponse, a, b2);
      }
      static $() {
        return ["AbortAgentHostBackgroundWorkResponse|1 aborted 8"];
      }
    };
    AbortAllAgentHostBackgroundWorkRequest = class _AbortAllAgentHostBackgroundWorkRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortAllAgentHostBackgroundWorkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortAllAgentHostBackgroundWorkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortAllAgentHostBackgroundWorkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAllAgentHostBackgroundWorkRequest, a, b2);
      }
      static $() {
        return ["AbortAllAgentHostBackgroundWorkRequest|1 session_id 9|2 kind #0?|3 state #1?|4 owner_id 9?", AgentHostBackgroundWorkKind, AgentHostBackgroundWorkState];
      }
    };
    AbortAllAgentHostBackgroundWorkResponse = class _AbortAllAgentHostBackgroundWorkResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.abortedCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortAllAgentHostBackgroundWorkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortAllAgentHostBackgroundWorkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortAllAgentHostBackgroundWorkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAllAgentHostBackgroundWorkResponse, a, b2);
      }
      static $() {
        return ["AbortAllAgentHostBackgroundWorkResponse|1 aborted_count 13"];
      }
    };
    WatchAgentHostSessionShellOutputRequest = class _WatchAgentHostSessionShellOutputRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.shellId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionShellOutputRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionShellOutputRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionShellOutputRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionShellOutputRequest, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionShellOutputRequest|1 session_id 9|2 shell_id 9|3 include_snapshot 8?|4 from_output_offset 4?"];
      }
    };
    WatchAgentHostSessionShellOutputEvent = class _WatchAgentHostSessionShellOutputEvent extends __protoMessage3124 {
      constructor(data) {
        super();
        this.event = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WatchAgentHostSessionShellOutputEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WatchAgentHostSessionShellOutputEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WatchAgentHostSessionShellOutputEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchAgentHostSessionShellOutputEvent, a, b2);
      }
      static $() {
        return ["WatchAgentHostSessionShellOutputEvent|1 snapshot #0 event|2 output #1 event|3 lifecycle #2 event", AgentHostShellOutputSnapshot, AgentHostShellOutputChunk, AgentHostShellLifecycle];
      }
    };
    AgentHostShellOutputSnapshot = class _AgentHostShellOutputSnapshot extends __protoMessage3124 {
      constructor(data) {
        super();
        this.shellId = "";
        this.command = "";
        this.cwd = "";
        this.state = AgentHostShellLifecycleState.UNSPECIFIED;
        this.bufferedOutput = new Uint8Array(0);
        this.nextOutputOffset = protoInt64.zero;
        this.adopted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostShellOutputSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostShellOutputSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostShellOutputSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostShellOutputSnapshot, a, b2);
      }
      static $() {
        return ["AgentHostShellOutputSnapshot|1 shell_id 9|2 command 9|3 cwd 9|4 state #0|5 buffered_output 12|6 next_output_offset 4|7 tool_call_id 9?|8 title 9?|9 adopted 8", AgentHostShellLifecycleState];
      }
    };
    AgentHostShellOutputChunk = class _AgentHostShellOutputChunk extends __protoMessage3124 {
      constructor(data) {
        super();
        this.shellId = "";
        this.outputOffset = protoInt64.zero;
        this.stream = {
          case: void 0
        };
        this.isBackpressured = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostShellOutputChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostShellOutputChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostShellOutputChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostShellOutputChunk, a, b2);
      }
      static $() {
        return ["AgentHostShellOutputChunk|1 shell_id 9|2 output_offset 4|3 stdout 12 stream|4 stderr 12 stream|5 is_backpressured 8"];
      }
    };
    AgentHostShellLifecycle = class _AgentHostShellLifecycle extends __protoMessage3124 {
      constructor(data) {
        super();
        this.shellId = "";
        this.state = AgentHostShellLifecycleState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostShellLifecycle().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostShellLifecycle().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostShellLifecycle().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostShellLifecycle, a, b2);
      }
      static $() {
        return ["AgentHostShellLifecycle|1 shell_id 9|2 state #0|3 exit_code 5?|4 abort_reason 9?", AgentHostShellLifecycleState];
      }
    };
    WriteAgentHostSessionShellInputRequest = class _WriteAgentHostSessionShellInputRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.shellId = "";
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteAgentHostSessionShellInputRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteAgentHostSessionShellInputRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteAgentHostSessionShellInputRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteAgentHostSessionShellInputRequest, a, b2);
      }
      static $() {
        return ["WriteAgentHostSessionShellInputRequest|1 session_id 9|2 shell_id 9|3 data 12"];
      }
    };
    WriteAgentHostSessionShellInputResponse = class _WriteAgentHostSessionShellInputResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.bytesAccepted = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteAgentHostSessionShellInputResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteAgentHostSessionShellInputResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteAgentHostSessionShellInputResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteAgentHostSessionShellInputResponse, a, b2);
      }
      static $() {
        return ["WriteAgentHostSessionShellInputResponse|1 bytes_accepted 4"];
      }
    };
    AttachAgentHostSessionRequest = class _AttachAgentHostSessionRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.clientInstanceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachAgentHostSessionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachAgentHostSessionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachAgentHostSessionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachAgentHostSessionRequest, a, b2);
      }
      static $() {
        return ["AttachAgentHostSessionRequest|1 session_id 9|2 last_event_id 4?|3 background_task_completions_only 8?|4 client_instance_id 9|5 turn_id 9?"];
      }
    };
    GetAgentHostSessionBlobsRequest = class _GetAgentHostSessionBlobsRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.sessionId = "";
        this.blobIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentHostSessionBlobsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentHostSessionBlobsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentHostSessionBlobsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentHostSessionBlobsRequest, a, b2);
      }
      static $() {
        return ["GetAgentHostSessionBlobsRequest|1 session_id 9|2 blob_ids 12*|3 max_response_bytes 4?"];
      }
    };
    AgentHostSessionBlob = class _AgentHostSessionBlob extends __protoMessage3124 {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostSessionBlob().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostSessionBlob().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostSessionBlob().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostSessionBlob, a, b2);
      }
      static $() {
        return ["AgentHostSessionBlob|1 blob_id 12|2 data 12"];
      }
    };
    GetAgentHostSessionBlobsResponse = class _GetAgentHostSessionBlobsResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.blobs = [];
        this.missingBlobIds = [];
        this.oversizeBlobIds = [];
        this.remainingBlobIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentHostSessionBlobsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentHostSessionBlobsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentHostSessionBlobsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentHostSessionBlobsResponse, a, b2);
      }
      static $() {
        return ["GetAgentHostSessionBlobsResponse|1 blobs #0*|2 missing_blob_ids 12*|4 oversize_blob_ids 12*|3 remaining_blob_ids 12*", AgentHostSessionBlob];
      }
    };
    ReadAgentHostFileRequest = class _ReadAgentHostFileRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.path = "";
        this.readOffset = protoInt64.zero;
        this.readLimit = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentHostFileRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentHostFileRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentHostFileRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentHostFileRequest, a, b2);
      }
      static $() {
        return ["ReadAgentHostFileRequest|1 path 9|2 read_offset 4|3 read_limit 4|4 cached_mtime_ms 3?"];
      }
    };
    ReadAgentHostFileResponse = class _ReadAgentHostFileResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.totalBytes = protoInt64.zero;
        this.mtimeMs = protoInt64.zero;
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentHostFileResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentHostFileResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentHostFileResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentHostFileResponse, a, b2);
      }
      static $() {
        return ["ReadAgentHostFileResponse|1 total_bytes 4|2 mtime_ms 3|3 chunk #0 result|4 not_modified #1 result|5 too_large #2 result", AgentHostFileChunk, AgentHostFileNotModified, AgentHostFileTooLarge];
      }
    };
    AgentHostFileChunk = class _AgentHostFileChunk extends __protoMessage3124 {
      constructor(data) {
        super();
        this.offset = protoInt64.zero;
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostFileChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostFileChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostFileChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostFileChunk, a, b2);
      }
      static $() {
        return ["AgentHostFileChunk|1 offset 4|2 data 12"];
      }
    };
    AgentHostFileNotModified = class _AgentHostFileNotModified extends __protoMessage3124 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostFileNotModified().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostFileNotModified().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostFileNotModified().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostFileNotModified, a, b2);
      }
      static $() {
        return ["AgentHostFileNotModified"];
      }
    };
    AgentHostFileTooLarge = class _AgentHostFileTooLarge extends __protoMessage3124 {
      constructor(data) {
        super();
        this.maxBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostFileTooLarge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostFileTooLarge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostFileTooLarge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostFileTooLarge, a, b2);
      }
      static $() {
        return ["AgentHostFileTooLarge|1 max_bytes 4"];
      }
    };
    GetAgentHostDaemonInfoRequest = class _GetAgentHostDaemonInfoRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.expectedApiSchemaRevision = "";
        this.desiredLocalLoopEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentHostDaemonInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentHostDaemonInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentHostDaemonInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentHostDaemonInfoRequest, a, b2);
      }
      static $() {
        return ["GetAgentHostDaemonInfoRequest|1 expected_api_schema_revision 9|2 desired_local_loop_enabled 8|3 allow_newer_schema 8?"];
      }
    };
    GetAgentHostDaemonInfoResponse = class _GetAgentHostDaemonInfoResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.daemonVersion = "";
        this.apiSchemaRevision = "";
        this.localLoopEnabled = false;
        this.listenAddress = "";
        this.processPid = 0;
        this.runningSessionCount = 0;
        this.buildIdentity = "";
        this.capabilities = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentHostDaemonInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentHostDaemonInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentHostDaemonInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentHostDaemonInfoResponse, a, b2);
      }
      static $() {
        return ["GetAgentHostDaemonInfoResponse|1 daemon_version 9|2 api_schema_revision 9|3 local_loop_enabled 8|4 listen_address 9|5 process_pid 13|6 running_session_count 13|7 build_identity 9|8 capabilities 9*"];
      }
    };
    ShutdownAgentHostDaemonRequest = class _ShutdownAgentHostDaemonRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.reason = "";
        this.onlyIfIdle = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShutdownAgentHostDaemonRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShutdownAgentHostDaemonRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShutdownAgentHostDaemonRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShutdownAgentHostDaemonRequest, a, b2);
      }
      static $() {
        return ["ShutdownAgentHostDaemonRequest|1 reason 9|2 only_if_idle 8"];
      }
    };
    ShutdownAgentHostDaemonResponse = class _ShutdownAgentHostDaemonResponse extends __protoMessage3124 {
      constructor(data) {
        super();
        this.shutdownScheduled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShutdownAgentHostDaemonResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShutdownAgentHostDaemonResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShutdownAgentHostDaemonResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShutdownAgentHostDaemonResponse, a, b2);
      }
      static $() {
        return ["ShutdownAgentHostDaemonResponse|1 shutdown_scheduled 8"];
      }
    };
    UpdateAgentHostDaemonAuthRequest = class _UpdateAgentHostDaemonAuthRequest extends __protoMessage3124 {
      constructor(data) {
        super();
        this.accessToken = "";
        this.issuedAtMs = protoInt64.zero;
        this.clientInstanceId = "";
        this.signedOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateAgentHostDaemonAuthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateAgentHostDaemonAuthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateAgentHostDaemonAuthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateAgentHostDaemonAuthRequest, a, b2);
      }
      static $() {
        return ["UpdateAgentHostDaemonAuthRequest|1 access_token 9|2 issued_at_ms 4|3 expires_at_ms 4?|4 client_instance_id 9|5 signed_out 8"];
      }
    };