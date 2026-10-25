class zZ extends Pz {
      constructor(t) {
        super(), this.accessKey = "", this.secretKey = "", this.region = "", this.modelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zZ, t, r);
      }
      static $() {
        return ["TestBedrockCredentialsRequest|1 access_key 9|2 secret_key 9|3 region 9|4 model_name 9"];
      }
    }
    class KZ extends Pz {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KZ, t, r);
      }
      static $() {
        return ["TestBedrockCredentialsResponse|1 success 8|2 error 9?"];
      }
    }
    class jZ extends Pz {
      constructor(t) {
        super(), this.start = 0, this.end = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jZ, t, r);
      }
      static $() {
        return ["CommitLineRange|1 start 5|2 end 5|3 absolute_start 5?|4 absolute_end 5?"];
      }
    }
    class VZ extends Pz {
      constructor(t) {
        super(), this.operationType = "", this.ranges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VZ, t, r);
      }
      static $() {
        return ["RangeGroup|1 conversation_id 9?|2 model 9?|3 operation_type 9|4 ranges #0*|5 request_id 9?", jZ];
      }
    }
    class HZ extends Pz {
      constructor(t) {
        super(), this.filePath = "", this.groups = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HZ, t, r);
      }
      static $() {
        return ["FileRangeAnnotations|1 file_path 9|2 groups #0*", VZ];
      }
    }
    class WZ extends Pz {
      constructor(t) {
        super(), this.commitHash = "", this.totalLinesAdded = 0, this.totalLinesDeleted = 0, this.tabLinesAdded = 0, this.tabLinesDeleted = 0, this.composerLinesAdded = 0, this.composerLinesDeleted = 0, this.nonAiLinesAdded = 0, this.nonAiLinesDeleted = 0, this.changeIds = [], this.rangeAnnotations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WZ, t, r);
      }
      static $() {
        return ["ReportCommitAiAnalyticsRequest|1 commit_hash 9|2 total_lines_added 5|3 total_lines_deleted 5|4 tab_lines_added 5|5 tab_lines_deleted 5|6 composer_lines_added 5|7 composer_lines_deleted 5|8 branch_name 9?|9 is_primary_branch 8?|10 repo_name 9?|11 non_ai_lines_added 5|12 non_ai_lines_deleted 5|13 change_ids 9*|14 message 9?|15 commit_ts 3?|16 range_annotations #0*|17 commit_source 9?", HZ];
      }
    }
    class QZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QZ, t, r);
      }
      static $() {
        return ["ReportCommitAiAnalyticsResponse"];
      }
    }
    class YZ extends Pz {
      constructor(t) {
        super(), this.changes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YZ, t, r);
      }
      static $() {
        return ["ReportAiCodeChangeMetricsRequest|1 changes #0*", XZ];
      }
    }
    class XZ extends Pz {
      constructor(t) {
        super(), this.changeId = "", this.source = "", this.metadata = [], this.totalLinesAdded = 0, this.totalLinesDeleted = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XZ, t, r);
      }
      static $() {
        return ["AiCodeChange|1 change_id 9|2 source 9|3 metadata #0*|4 model 9?|5 total_lines_added 5|6 total_lines_deleted 5", E3];
      }
    }
    class ZZ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZZ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZZ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZZ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZZ, t, r);
      }
      static $() {
        return ["ReportAiCodeChangeMetricsResponse"];
      }
    }
    class t3 extends Pz {
      constructor(t) {
        super(), this.sampleStart = a.protoInt64.zero, this.sampleEnd = a.protoInt64.zero, this.numSubsamples = 0, this.windowSeq = a.protoInt64.zero, this.sessionId = "", this.rows = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t3, t, r);
      }
      static $() {
        return ["ReportProcessMetricsRequest|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 window_seq 3|5 session_id 9|6 rows #0*|7 os 9?|8 os_version 9?|9 arch 9?|10 client_version 9?|11 client_id 9?", r3];
      }
    }
    class r3 extends Pz {
      constructor(t) {
        super(), this.pid = 0, this.ppid = 0, this.name = "", this.extensionId = "", this.cpuTimeMsSample = a.protoInt64.zero, this.sampleAvgMemMb = 0, this.samplePeakMemMb = 0, this.sessionPeakMemMb = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r3, t, r);
      }
      static $() {
        return ["ProcessMetricsRowRequest|1 pid 5|2 ppid 5|3 name 9|4 extension_id 9|5 cpu_time_ms_sample 3|6 sample_avg_mem_mb 1|7 sample_peak_mem_mb 1|8 session_peak_mem_mb 1|9 process_name_hash 9?"];
      }
    }
    class e3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e3, t, r);
      }
      static $() {
        return ["ReportProcessMetricsResponse"];
      }
    }
    class n3 extends Pz {
      constructor(t) {
        super(), this.sampleStart = a.protoInt64.zero, this.sampleEnd = a.protoInt64.zero, this.numSubsamples = 0, this.sessionId = "", this.rows = [], this.os = "", this.arch = "", this.clientVersion = "", this.origin = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n3, t, r);
      }
      static $() {
        return ["ReportProcessMetricsV2Request|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 session_id 9|5 rows #0*|6 os 9|7 arch 9|8 client_version 9|9 origin 9", s3];
      }
    }
    class s3 extends Pz {
      constructor(t) {
        super(), this.pid = 0, this.ppid = 0, this.processName = "", this.extensionId = "", this.processNameHash = "", this.sampleCpuTimeMs = a.protoInt64.zero, this.sampleAvgMemMb = 0, this.samplePeakMemMb = 0, this.sessionPeakMemMb = 0, this.memoryDuringSamplePeakMb = 0, this.cpuDuringSamplePeakPct = 0, this.argv = [], this.ownerAgentId = "", this.requestId = "", this.rendererRole = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s3, t, r);
      }
      static $() {
        return ["ProcessMetricsV2RowRequest|1 pid 5|2 ppid 5|3 process_name 9|4 extension_id 9|5 process_name_hash 9|6 sample_cpu_time_ms 3|7 sample_avg_mem_mb 1|8 sample_peak_mem_mb 1|9 session_peak_mem_mb 1|10 memory_during_sample_peak_mb 1|11 cpu_during_sample_peak_pct 1|12 argv 9*|13 owner_agent_id 9|14 request_id 9|15 renderer_role 9"];
      }
    }
    class i3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i3, t, r);
      }
      static $() {
        return ["ReportProcessMetricsV2Response"];
      }
    }
    class o3 extends Pz {
      constructor(t) {
        super(), this.sampleStart = a.protoInt64.zero, this.sampleEnd = a.protoInt64.zero, this.numSubsamples = 0, this.sampleSeqno = a.protoInt64.zero, this.sessionId = "", this.rows = [], this.os = "", this.osVersion = "", this.arch = "", this.clientVersion = "", this.clientId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o3, t, r);
      }
      static $() {
        return ["ReportSandProcessMetricsRequest|1 sample_start 3|2 sample_end 3|3 num_subsamples 5|4 sample_seqno 3|5 session_id 9|6 rows #0*|7 os 9|8 os_version 9|9 arch 9|10 client_version 9|11 client_id 9", a3];
      }
    }
    class a3 extends Pz {
      constructor(t) {
        super(), this.pid = 0, this.ppid = 0, this.processName = "", this.processNameHash = "", this.sampleCpuTimeMs = a.protoInt64.zero, this.sampleAvgMemMb = 0, this.samplePeakMemMb = 0, this.sessionPeakMemMb = 0, this.memoryDuringSamplePeakMb = 0, this.cpuDuringSamplePeakPct = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a3, t, r);
      }
      static $() {
        return ["SandProcessMetricsRowRequest|1 pid 5|2 ppid 5|3 process_name 9|4 process_name_hash 9|5 sample_cpu_time_ms 3|6 sample_avg_mem_mb 1|7 sample_peak_mem_mb 1|8 session_peak_mem_mb 1|9 memory_during_sample_peak_mb 1|10 cpu_during_sample_peak_pct 1"];
      }
    }
    class u3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u3, t, r);
      }
      static $() {
        return ["ReportSandProcessMetricsResponse"];
      }
    }
    class c3 extends Pz {
      constructor(t) {
        super(), this.metrics = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c3, t, r);
      }
      static $() {
        return ["ReportClientNumericMetricsRequest|1 metrics #0*", l3];
      }
    }
    class l3 extends Pz {
      constructor(t) {
        super(), this.metric = "", this.value = 0, this.timestampMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l3, t, r);
      }
      static $() {
        return ["ClientNumericMetric|1 metric 9|2 value 1|3 session_id 9?|4 ff_hash 9?|5 timestamp_ms 3|6 client_version 9?|7 os 9?|8 enabled_extensions_hash 9?|9 ff_resolved 9?|10 extensions_resolved 9?|11 window_type 9?|12 module_version 9?|13 module_channel 9?|14 serving 9?"];
      }
    }
    class m3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m3, t, r);
      }
      static $() {
        return ["ReportClientNumericMetricsResponse"];
      }
    }
    class d3 extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.conversation = [], this.composerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d3, t, r);
      }
      static $() {
        return ["PotentiallyGenerateMemoryRequest|1 request_id 9|2 conversation #0*|3 git_upstream_url 9?|4 composer_id 9", iN];
      }
    }
    class f3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f3, t, r);
      }
      static $() {
        return ["PotentiallyGenerateMemoryResponse|1 saved_memory 9?|2 knowledge_id 9?|3 title 9?"];
      }
    }
    class p3 extends Pz {
      constructor(t) {
        super(), this.knowledge = "", this.title = "", this.gitOrigin = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p3, t, r);
      }
      static $() {
        return ["KnowledgeBaseAddRequest|1 knowledge 9|2 title 9|3 git_origin 9|4 composer_id 9?"];
      }
    }
    class h3 extends Pz {
      constructor(t) {
        super(), this.success = !1, this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h3, t, r);
      }
      static $() {
        return ["KnowledgeBaseAddResponse|1 success 8|2 id 9"];
      }
    }
    class g3 extends Pz {
      constructor(t) {
        super(), this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g3, t, r);
      }
      static $() {
        return ["KnowledgeBaseRemoveRequest|1 id 9"];
      }
    }
    class _3 extends Pz {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_3, t, r);
      }
      static $() {
        return ["KnowledgeBaseRemoveResponse|1 success 8"];
      }
    }
    class y3 extends Pz {
      constructor(t) {
        super(), this.id = "", this.knowledge = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y3, t, r);
      }
      static $() {
        return ["KnowledgeBaseUpdateRequest|1 id 9|2 knowledge 9|3 title 9"];
      }
    }
    class w3 extends Pz {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w3, t, r);
      }
      static $() {
        return ["KnowledgeBaseUpdateResponse|1 success 8"];
      }
    }
    class J3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J3, t, r);
      }
      static $() {
        return ["KnowledgeBaseListRequest|1 limit 5?|2 git_origin 9?"];
      }
    }
    class S3 extends Pz {
      constructor(t) {
        super(), this.success = !1, this.allResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S3, t, r);
      }
      static $() {
        return ["KnowledgeBaseListResponse|1 success 8|2 all_results #0*", B3];
      }
    }
    class B3 extends Pz {
      constructor(t) {
        super(), this.id = "", this.knowledge = "", this.title = "", this.createdAt = "", this.isGenerated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B3, t, r);
      }
      static $() {
        return ["KnowledgeBaseListResponse.Item|1 id 9|2 knowledge 9|3 title 9|4 created_at 9|5 is_generated 8"];
      }
    }
    class q3 extends Pz {
      constructor(t) {
        super(), this.requestId = "", this.conversation = [], this.taggedFilenames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q3, t, r);
      }
      static $() {
        return ["FetchRelevantKnowledgeForConversationRequest|1 request_id 9|2 conversation #0*|3 git_origin 9?|4 limit 5?|5 tagged_filenames 9*", iN];
      }
    }
    class b3 extends Pz {
      constructor(t) {
        super(), this.knowledgeItems = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b3, t, r);
      }
      static $() {
        return ["FetchRelevantKnowledgeForConversationResponse|1 knowledge_items #0*", kN];
      }
    }
    class v3 extends Pz {
      constructor(t) {
        super(), this.commands = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v3, t, r);
      }
      static $() {
        return ["InferBackgroundComposerScriptsRequest|1 commands #0*", k3];
      }
    }
    class k3 extends Pz {
      constructor(t) {
        super(), this.command = "", this.timestamp = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k3, t, r);
      }
      static $() {
        return ["InferBackgroundComposerScriptsRequest.Command|1 command 9|2 timestamp 2|3 cwd 9?"];
      }
    }
    class P3 extends Pz {
      constructor(t) {
        super(), this.installScript = "", this.startScript = "", this.terminals = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P3, t, r);
      }
      static $() {
        return ["InferBackgroundComposerScriptsResponse|1 install_script 9|2 start_script 9|3 terminals #0*", I3];
      }
    }
    class I3 extends Pz {
      constructor(t) {
        super(), this.name = "", this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I3, t, r);
      }
      static $() {
        return ["InferBackgroundComposerScriptsResponse.Terminal|1 name 9|2 command 9"];
      }
    }
    class T3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T3, t, r);
      }
      static $() {
        return ["GetBackgroundComposerFeedbackLinkRequest"];
      }
    }
    class x3 extends Pz {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x3, t, r);
      }
      static $() {
        return ["GetBackgroundComposerFeedbackLinkResponse|1 url 9"];
      }
    }
    class E3 extends Pz {
      constructor(t) {
        super(), this.fileExtension = "", this.linesAdded = 0, this.linesDeleted = 0, this.changeHashes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E3, t, r);
      }
      static $() {
        return ["ScoredAiCodeMetadata|1 file_extension 9|2 lines_added 5|3 lines_deleted 5|5 change_hashes 9*|4 file_name 9?"];
      }
    }
    class R3 extends Pz {
      constructor(t) {
        super(), this.keyterms = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R3, t, r);
      }
      static $() {
        return ["SttConfig|1 language 9?|3 keyterms 9*"];
      }
    }
    class C3 extends Pz {
      constructor(t) {
        super(), this.pcm16 = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C3, t, r);
      }
      static $() {
        return ["SttAudioChunk|1 pcm16 12"];
      }
    }
    class U3 extends Pz {
      constructor(t) {
        super(), this.type = A3.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U3, t, r);
      }
      static $() {
        return ["SttControl|1 type #0", A3];
      }
    }
    var A3 = (0, u.QT)(a.proto3, kz, "SttControl.Type", [[0, "UNSPECIFIED"], [1, "STOP"], [2, "CANCEL"]], 1);
    class O3 extends Pz {
      constructor(t) {
        super(), this.payload = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O3, t, r);
      }
      static $() {
        return ["SttClientMessage|1 config #0 payload|2 audio #1 payload|3 control #2 payload", R3, C3, U3];
      }
    }
    class N3 extends Pz {
      constructor(t) {
        super(), this.text = "", this.isFinal = !1, this.kind = M3.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N3, t, r);
      }
      static $() {
        return ["SttServerMessage|1 text 9|2 is_final 8|3 kind #0", M3];
      }
    }
    var M3 = (0, u.QT)(a.proto3, kz, "SttServerMessage.Kind", [[0, "UNSPECIFIED"], [1, "PARTIAL"], [2, "SEGMENT"], [3, "FINAL"]], 1);
    class $3 extends Pz {
      constructor(t) {
        super(), this.audio = new Uint8Array(0), this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($3, t, r);
      }
      static $() {
        return ["TranscribeAudioRequest|1 audio 12|2 mime_type 9|3 language 9?"];
      }
    }
    class D3 extends Pz {
      constructor(t) {
        super(), this.text = "", this.transcriptionTimeMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D3, t, r);
      }
      static $() {
        return ["TranscribeAudioResponse|1 text 9|2 transcription_time_ms 3"];
      }
    }
    class F3 extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F3, t, r);
      }
      static $() {
        return ["TextToSpeechRequest|1 text 9|2 voice_id 9?|3 language 9?|4 speed 2?|5 with_timestamps 8?"];
      }
    }
    class L3 extends Pz {
      constructor(t) {
        super(), this.audio = new Uint8Array(0), this.mimeType = "", this.synthesisTimeMs = a.protoInt64.zero, this.charStartMs = [], this.charEndMs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L3, t, r);
      }
      static $() {
        return ["TextToSpeechResponse|1 audio 12|2 mime_type 9|3 synthesis_time_ms 3|4 char_start_ms 5*|5 char_end_ms 5*"];
      }
    }
    class G3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G3, t, r);
      }
      static $() {
        return ["MintRealtimeVoiceSecretRequest|1 language 9?|2 agent_id 9?"];
      }
    }
    class z3 extends Pz {
      constructor(t) {
        super(), this.clientSecret = "", this.model = "", this.websocketUrl = "", this.voiceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z3, t, r);
      }
      static $() {
        return ["MintRealtimeVoiceSecretResponse|1 client_secret 9|2 model 9|3 websocket_url 9|4 session_plan #0|5 voice_id 9|6 idle_seconds 5?", W3];
      }
    }
    class K3 extends Pz {
      constructor(t) {
        super(), this.voiceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K3, t, r);
      }
      static $() {
        return ["SetRealtimeVoiceRequest|1 agent_id 9?|2 voice_id 9"];
      }
    }
    class j3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j3, t, r);
      }
      static $() {
        return ["SetRealtimeVoiceResponse"];
      }
    }
    class V3 extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V3().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V3().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V3().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V3, t, r);
      }
      static $() {
        return ["GetRealtimeVoiceRequest"];
      }
    }