ReportAiCodeChangeMetricsRequest = class _ReportAiCodeChangeMetricsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.changes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAiCodeChangeMetricsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAiCodeChangeMetricsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAiCodeChangeMetricsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAiCodeChangeMetricsRequest, a, b2);
      }
      static $() {
        return ["ReportAiCodeChangeMetricsRequest|1 changes #0*", AiCodeChange];
      }
    };
    AiCodeChange = class _AiCodeChange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.changeId = "";
        this.source = "";
        this.metadata = [];
        this.totalLinesAdded = 0;
        this.totalLinesDeleted = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiCodeChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiCodeChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiCodeChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiCodeChange, a, b2);
      }
      static $() {
        return ["AiCodeChange|1 change_id 9|2 source 9|3 metadata #0*|4 model 9?|5 total_lines_added 5|6 total_lines_deleted 5", ScoredAiCodeMetadata];
      }
    };
    ReportAiCodeChangeMetricsResponse = class _ReportAiCodeChangeMetricsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportAiCodeChangeMetricsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportAiCodeChangeMetricsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportAiCodeChangeMetricsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAiCodeChangeMetricsResponse, a, b2);
      }
      static $() {
        return ["ReportAiCodeChangeMetricsResponse"];
      }
    };
    ReportProcessMetricsRequest = class _ReportProcessMetricsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.sampleStart = protoInt64.zero;
        this.sampleEnd = protoInt64.zero;
        this.numSubsamples = 0;
        this.windowSeq = protoInt64.zero;
        this.sessionId = "";
        this.rows = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportProcessMetricsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportProcessMetricsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportProcessMetricsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsRequest, a, b2);
      }
      static $() {
        return ["ReportProcessMetricsRequest|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 window_seq 3|5 session_id 9|6 rows #0*|7 os 9?|8 os_version 9?|9 arch 9?|10 client_version 9?|11 client_id 9?", ProcessMetricsRowRequest];
      }
    };
    ProcessMetricsRowRequest = class _ProcessMetricsRowRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pid = 0;
        this.ppid = 0;
        this.name = "";
        this.extensionId = "";
        this.cpuTimeMsSample = protoInt64.zero;
        this.sampleAvgMemMb = 0;
        this.samplePeakMemMb = 0;
        this.sessionPeakMemMb = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProcessMetricsRowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProcessMetricsRowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProcessMetricsRowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessMetricsRowRequest, a, b2);
      }
      static $() {
        return ["ProcessMetricsRowRequest|1 pid 5|2 ppid 5|3 name 9|4 extension_id 9|5 cpu_time_ms_sample 3|6 sample_avg_mem_mb 1|7 sample_peak_mem_mb 1|8 session_peak_mem_mb 1|9 process_name_hash 9?"];
      }
    };
    ReportProcessMetricsResponse = class _ReportProcessMetricsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportProcessMetricsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportProcessMetricsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportProcessMetricsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsResponse, a, b2);
      }
      static $() {
        return ["ReportProcessMetricsResponse"];
      }
    };
    ReportProcessMetricsV2Request = class _ReportProcessMetricsV2Request extends __protoMessage3140 {
      constructor(data) {
        super();
        this.sampleStart = protoInt64.zero;
        this.sampleEnd = protoInt64.zero;
        this.numSubsamples = 0;
        this.sessionId = "";
        this.rows = [];
        this.os = "";
        this.arch = "";
        this.clientVersion = "";
        this.origin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportProcessMetricsV2Request().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportProcessMetricsV2Request().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportProcessMetricsV2Request().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsV2Request, a, b2);
      }
      static $() {
        return ["ReportProcessMetricsV2Request|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 session_id 9|5 rows #0*|6 os 9|7 arch 9|8 client_version 9|9 origin 9", ProcessMetricsV2RowRequest];
      }
    };
    ProcessMetricsV2RowRequest = class _ProcessMetricsV2RowRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pid = 0;
        this.ppid = 0;
        this.processName = "";
        this.extensionId = "";
        this.processNameHash = "";
        this.sampleCpuTimeMs = protoInt64.zero;
        this.sampleAvgMemMb = 0;
        this.samplePeakMemMb = 0;
        this.sessionPeakMemMb = 0;
        this.memoryDuringSamplePeakMb = 0;
        this.cpuDuringSamplePeakPct = 0;
        this.argv = [];
        this.ownerAgentId = "";
        this.requestId = "";
        this.rendererRole = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProcessMetricsV2RowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProcessMetricsV2RowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProcessMetricsV2RowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessMetricsV2RowRequest, a, b2);
      }
      static $() {
        return ["ProcessMetricsV2RowRequest|1 pid 5|2 ppid 5|3 process_name 9|4 extension_id 9|5 process_name_hash 9|6 sample_cpu_time_ms 3|7 sample_avg_mem_mb 1|8 sample_peak_mem_mb 1|9 session_peak_mem_mb 1|10 memory_during_sample_peak_mb 1|11 cpu_during_sample_peak_pct 1|12 argv 9*|13 owner_agent_id 9|14 request_id 9|15 renderer_role 9"];
      }
    };
    ReportProcessMetricsV2Response = class _ReportProcessMetricsV2Response extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportProcessMetricsV2Response().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportProcessMetricsV2Response().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportProcessMetricsV2Response().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsV2Response, a, b2);
      }
      static $() {
        return ["ReportProcessMetricsV2Response"];
      }
    };
    ReportSandProcessMetricsRequest = class _ReportSandProcessMetricsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.sampleStart = protoInt64.zero;
        this.sampleEnd = protoInt64.zero;
        this.numSubsamples = 0;
        this.sampleSeqno = protoInt64.zero;
        this.sessionId = "";
        this.rows = [];
        this.os = "";
        this.osVersion = "";
        this.arch = "";
        this.clientVersion = "";
        this.clientId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportSandProcessMetricsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportSandProcessMetricsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportSandProcessMetricsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportSandProcessMetricsRequest, a, b2);
      }
      static $() {
        return ["ReportSandProcessMetricsRequest|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 sample_seqno 3|5 session_id 9|6 rows #0*|7 os 9|8 os_version 9|9 arch 9|10 client_version 9|11 client_id 9", SandProcessMetricsRowRequest];
      }
    };
    SandProcessMetricsRowRequest = class _SandProcessMetricsRowRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pid = 0;
        this.ppid = 0;
        this.processName = "";
        this.processNameHash = "";
        this.sampleCpuTimeMs = protoInt64.zero;
        this.sampleAvgMemMb = 0;
        this.samplePeakMemMb = 0;
        this.sessionPeakMemMb = 0;
        this.memoryDuringSamplePeakMb = 0;
        this.cpuDuringSamplePeakPct = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandProcessMetricsRowRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandProcessMetricsRowRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandProcessMetricsRowRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandProcessMetricsRowRequest, a, b2);
      }
      static $() {
        return ["SandProcessMetricsRowRequest|1 pid 5|2 ppid 5|3 process_name 9|4 process_name_hash 9|5 sample_cpu_time_ms 3|6 sample_avg_mem_mb 1|7 sample_peak_mem_mb 1|8 session_peak_mem_mb 1|9 memory_during_sample_peak_mb 1|10 cpu_during_sample_peak_pct 1"];
      }
    };
    ReportSandProcessMetricsResponse = class _ReportSandProcessMetricsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportSandProcessMetricsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportSandProcessMetricsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportSandProcessMetricsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportSandProcessMetricsResponse, a, b2);
      }
      static $() {
        return ["ReportSandProcessMetricsResponse"];
      }
    };
    ReportClientNumericMetricsRequest = class _ReportClientNumericMetricsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.metrics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportClientNumericMetricsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportClientNumericMetricsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportClientNumericMetricsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportClientNumericMetricsRequest, a, b2);
      }
      static $() {
        return ["ReportClientNumericMetricsRequest|1 metrics #0*", ClientNumericMetric];
      }
    };
    ClientNumericMetric = class _ClientNumericMetric extends __protoMessage3140 {
      constructor(data) {
        super();
        this.metric = "";
        this.value = 0;
        this.timestampMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientNumericMetric().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientNumericMetric().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientNumericMetric().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientNumericMetric, a, b2);
      }
      static $() {
        return ["ClientNumericMetric|1 metric 9|2 value 1|3 session_id 9?|4 ff_hash 9?|5 timestamp_ms 3|6 client_version 9?|7 os 9?|8 enabled_extensions_hash 9?|9 ff_resolved 9?|10 extensions_resolved 9?|11 window_type 9?|12 module_version 9?|13 module_channel 9?|14 serving 9?"];
      }
    };
    ReportClientNumericMetricsResponse = class _ReportClientNumericMetricsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportClientNumericMetricsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportClientNumericMetricsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportClientNumericMetricsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportClientNumericMetricsResponse, a, b2);
      }
      static $() {
        return ["ReportClientNumericMetricsResponse"];
      }
    };
    PotentiallyGenerateMemoryRequest = class _PotentiallyGenerateMemoryRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.conversation = [];
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentiallyGenerateMemoryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentiallyGenerateMemoryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentiallyGenerateMemoryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentiallyGenerateMemoryRequest, a, b2);
      }
      static $() {
        return ["PotentiallyGenerateMemoryRequest|1 request_id 9|2 conversation #0*|3 git_upstream_url 9?|4 composer_id 9", ConversationMessage];
      }
    };
    PotentiallyGenerateMemoryResponse = class _PotentiallyGenerateMemoryResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PotentiallyGenerateMemoryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PotentiallyGenerateMemoryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PotentiallyGenerateMemoryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentiallyGenerateMemoryResponse, a, b2);
      }
      static $() {
        return ["PotentiallyGenerateMemoryResponse|1 saved_memory 9?|2 knowledge_id 9?|3 title 9?"];
      }
    };
    KnowledgeBaseAddRequest = class _KnowledgeBaseAddRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.knowledge = "";
        this.title = "";
        this.gitOrigin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseAddRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseAddRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseAddRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseAddRequest, a, b2);
      }
      static $() {
        return ["KnowledgeBaseAddRequest|1 knowledge 9|2 title 9|3 git_origin 9|4 composer_id 9?"];
      }
    };
    KnowledgeBaseAddResponse = class _KnowledgeBaseAddResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.success = false;
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseAddResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseAddResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseAddResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseAddResponse, a, b2);
      }
      static $() {
        return ["KnowledgeBaseAddResponse|1 success 8|2 id 9"];
      }
    };
    KnowledgeBaseRemoveRequest = class _KnowledgeBaseRemoveRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseRemoveRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseRemoveRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseRemoveRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseRemoveRequest, a, b2);
      }
      static $() {
        return ["KnowledgeBaseRemoveRequest|1 id 9"];
      }
    };
    KnowledgeBaseRemoveResponse = class _KnowledgeBaseRemoveResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseRemoveResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseRemoveResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseRemoveResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseRemoveResponse, a, b2);
      }
      static $() {
        return ["KnowledgeBaseRemoveResponse|1 success 8"];
      }
    };
    KnowledgeBaseUpdateRequest = class _KnowledgeBaseUpdateRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.knowledge = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseUpdateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseUpdateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseUpdateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseUpdateRequest, a, b2);
      }
      static $() {
        return ["KnowledgeBaseUpdateRequest|1 id 9|2 knowledge 9|3 title 9"];
      }
    };
    KnowledgeBaseUpdateResponse = class _KnowledgeBaseUpdateResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseUpdateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseUpdateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseUpdateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseUpdateResponse, a, b2);
      }
      static $() {
        return ["KnowledgeBaseUpdateResponse|1 success 8"];
      }
    };
    KnowledgeBaseListRequest = class _KnowledgeBaseListRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseListRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseListRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseListRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseListRequest, a, b2);
      }
      static $() {
        return ["KnowledgeBaseListRequest|1 limit 5?|2 git_origin 9?"];
      }
    };
    KnowledgeBaseListResponse = class _KnowledgeBaseListResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.success = false;
        this.allResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseListResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseListResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseListResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseListResponse, a, b2);
      }
      static $() {
        return ["KnowledgeBaseListResponse|1 success 8|2 all_results #0*", KnowledgeBaseListResponse_Item];
      }
    };
    KnowledgeBaseListResponse_Item = class _KnowledgeBaseListResponse_Item extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.knowledge = "";
        this.title = "";
        this.createdAt = "";
        this.isGenerated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseListResponse_Item().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseListResponse_Item().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseListResponse_Item().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseListResponse_Item, a, b2);
      }
      static $() {
        return ["KnowledgeBaseListResponse.Item|1 id 9|2 knowledge 9|3 title 9|4 created_at 9|5 is_generated 8"];
      }
    };
    FetchRelevantKnowledgeForConversationRequest = class _FetchRelevantKnowledgeForConversationRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.conversation = [];
        this.taggedFilenames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRelevantKnowledgeForConversationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRelevantKnowledgeForConversationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRelevantKnowledgeForConversationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRelevantKnowledgeForConversationRequest, a, b2);
      }
      static $() {
        return ["FetchRelevantKnowledgeForConversationRequest|1 request_id 9|2 conversation #0*|3 git_origin 9?|4 limit 5?|5 tagged_filenames 9*", ConversationMessage];
      }
    };
    FetchRelevantKnowledgeForConversationResponse = class _FetchRelevantKnowledgeForConversationResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.knowledgeItems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRelevantKnowledgeForConversationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRelevantKnowledgeForConversationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRelevantKnowledgeForConversationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRelevantKnowledgeForConversationResponse, a, b2);
      }
      static $() {
        return ["FetchRelevantKnowledgeForConversationResponse|1 knowledge_items #0*", ConversationMessage_KnowledgeItem];
      }
    };
    InferBackgroundComposerScriptsRequest = class _InferBackgroundComposerScriptsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferBackgroundComposerScriptsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferBackgroundComposerScriptsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferBackgroundComposerScriptsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsRequest, a, b2);
      }
      static $() {
        return ["InferBackgroundComposerScriptsRequest|1 commands #0*", InferBackgroundComposerScriptsRequest_Command];
      }
    };
    InferBackgroundComposerScriptsRequest_Command = class _InferBackgroundComposerScriptsRequest_Command extends __protoMessage3140 {
      constructor(data) {
        super();
        this.command = "";
        this.timestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferBackgroundComposerScriptsRequest_Command().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferBackgroundComposerScriptsRequest_Command().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferBackgroundComposerScriptsRequest_Command().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsRequest_Command, a, b2);
      }
      static $() {
        return ["InferBackgroundComposerScriptsRequest.Command|1 command 9|2 timestamp 2|3 cwd 9?"];
      }
    };
    InferBackgroundComposerScriptsResponse = class _InferBackgroundComposerScriptsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.installScript = "";
        this.startScript = "";
        this.terminals = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferBackgroundComposerScriptsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferBackgroundComposerScriptsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferBackgroundComposerScriptsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsResponse, a, b2);
      }
      static $() {
        return ["InferBackgroundComposerScriptsResponse|1 install_script 9|2 start_script 9|3 terminals #0*", InferBackgroundComposerScriptsResponse_Terminal];
      }
    };
    InferBackgroundComposerScriptsResponse_Terminal = class _InferBackgroundComposerScriptsResponse_Terminal extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferBackgroundComposerScriptsResponse_Terminal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferBackgroundComposerScriptsResponse_Terminal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferBackgroundComposerScriptsResponse_Terminal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsResponse_Terminal, a, b2);
      }
      static $() {
        return ["InferBackgroundComposerScriptsResponse.Terminal|1 name 9|2 command 9"];
      }
    };
    GetBackgroundComposerFeedbackLinkRequest = class _GetBackgroundComposerFeedbackLinkRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerFeedbackLinkRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerFeedbackLinkRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerFeedbackLinkRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerFeedbackLinkRequest, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerFeedbackLinkRequest"];
      }
    };
    GetBackgroundComposerFeedbackLinkResponse = class _GetBackgroundComposerFeedbackLinkResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBackgroundComposerFeedbackLinkResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBackgroundComposerFeedbackLinkResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBackgroundComposerFeedbackLinkResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerFeedbackLinkResponse, a, b2);
      }
      static $() {
        return ["GetBackgroundComposerFeedbackLinkResponse|1 url 9"];
      }
    };
    ScoredAiCodeMetadata = class _ScoredAiCodeMetadata extends __protoMessage3140 {
      constructor(data) {
        super();
        this.fileExtension = "";
        this.linesAdded = 0;
        this.linesDeleted = 0;
        this.changeHashes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScoredAiCodeMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScoredAiCodeMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScoredAiCodeMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScoredAiCodeMetadata, a, b2);
      }
      static $() {
        return ["ScoredAiCodeMetadata|1 file_extension 9|2 lines_added 5|3 lines_deleted 5|5 change_hashes 9*|4 file_name 9?"];
      }
    };
    SttConfig = class _SttConfig extends __protoMessage3140 {
      constructor(data) {
        super();
        this.keyterms = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SttConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SttConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SttConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttConfig, a, b2);
      }
      static $() {
        return ["SttConfig|1 language 9?|3 keyterms 9*"];
      }
    };
    SttAudioChunk = class _SttAudioChunk extends __protoMessage3140 {
      constructor(data) {
        super();
        this.pcm16 = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SttAudioChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SttAudioChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SttAudioChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttAudioChunk, a, b2);
      }
      static $() {
        return ["SttAudioChunk|1 pcm16 12"];
      }
    };
    SttControl = class _SttControl extends __protoMessage3140 {
      constructor(data) {
        super();
        this.type = SttControl_Type.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SttControl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SttControl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SttControl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttControl, a, b2);
      }
      static $() {
        return ["SttControl|1 type #0", SttControl_Type];
      }
    };