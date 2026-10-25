class Tl extends H {
        constructor(e) {
          super(), this.pid = 0, this.ppid = 0, this.processName = "", this.processNameHash = "", this.sampleCpuTimeMs = n.protoInt64.zero, this.sampleAvgMemMb = 0, this.samplePeakMemMb = 0, this.sessionPeakMemMb = 0, this.memoryDuringSamplePeakMb = 0, this.cpuDuringSamplePeakPct = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tl, e, t);
        }
        static $() {
          return ["SandProcessMetricsRowRequest|1 pid 5|2 ppid 5|3 process_name 9|4 process_name_hash 9|5 sample_cpu_time_ms 3|6 sample_avg_mem_mb 1|7 sample_peak_mem_mb 1|8 session_peak_mem_mb 1|9 memory_during_sample_peak_mb 1|10 cpu_during_sample_peak_pct 1"];
        }
      }
      class Pl extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pl, e, t);
        }
        static $() {
          return ["ReportSandProcessMetricsResponse"];
        }
      }
      class Al extends H {
        constructor(e) {
          super(), this.metrics = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Al().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Al().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Al().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Al, e, t);
        }
        static $() {
          return ["ReportClientNumericMetricsRequest|1 metrics #0*", Jl];
        }
      }
      class Jl extends H {
        constructor(e) {
          super(), this.metric = "", this.value = 0, this.timestampMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jl, e, t);
        }
        static $() {
          return ["ClientNumericMetric|1 metric 9|2 value 1|3 session_id 9?|4 ff_hash 9?|5 timestamp_ms 3|6 client_version 9?|7 os 9?|8 enabled_extensions_hash 9?|9 ff_resolved 9?|10 extensions_resolved 9?|11 window_type 9?|12 module_version 9?|13 module_channel 9?|14 serving 9?"];
        }
      }
      class Rl extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rl, e, t);
        }
        static $() {
          return ["ReportClientNumericMetricsResponse"];
        }
      }
      class Bl extends H {
        constructor(e) {
          super(), this.requestId = "", this.conversation = [], this.composerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bl, e, t);
        }
        static $() {
          return ["PotentiallyGenerateMemoryRequest|1 request_id 9|2 conversation #0*|3 git_upstream_url 9?|4 composer_id 9", s.hS];
        }
      }
      class Ml extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ml().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ml().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ml().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ml, e, t);
        }
        static $() {
          return ["PotentiallyGenerateMemoryResponse|1 saved_memory 9?|2 knowledge_id 9?|3 title 9?"];
        }
      }
      class ql extends H {
        constructor(e) {
          super(), this.knowledge = "", this.title = "", this.gitOrigin = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ql().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ql().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ql().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ql, e, t);
        }
        static $() {
          return ["KnowledgeBaseAddRequest|1 knowledge 9|2 title 9|3 git_origin 9|4 composer_id 9?"];
        }
      }
      class Ol extends H {
        constructor(e) {
          super(), this.success = !1, this.id = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ol().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ol().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ol().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ol, e, t);
        }
        static $() {
          return ["KnowledgeBaseAddResponse|1 success 8|2 id 9"];
        }
      }
      class Dl extends H {
        constructor(e) {
          super(), this.id = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dl, e, t);
        }
        static $() {
          return ["KnowledgeBaseRemoveRequest|1 id 9"];
        }
      }
      class Nl extends H {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nl, e, t);
        }
        static $() {
          return ["KnowledgeBaseRemoveResponse|1 success 8"];
        }
      }
      class Ul extends H {
        constructor(e) {
          super(), this.id = "", this.knowledge = "", this.title = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ul().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ul().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ul().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ul, e, t);
        }
        static $() {
          return ["KnowledgeBaseUpdateRequest|1 id 9|2 knowledge 9|3 title 9"];
        }
      }
      class Fl extends H {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fl, e, t);
        }
        static $() {
          return ["KnowledgeBaseUpdateResponse|1 success 8"];
        }
      }
      class $l extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($l, e, t);
        }
        static $() {
          return ["KnowledgeBaseListRequest|1 limit 5?|2 git_origin 9?"];
        }
      }
      class Ll extends H {
        constructor(e) {
          super(), this.success = !1, this.allResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ll().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ll().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ll().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ll, e, t);
        }
        static $() {
          return ["KnowledgeBaseListResponse|1 success 8|2 all_results #0*", jl];
        }
      }
      class jl extends H {
        constructor(e) {
          super(), this.id = "", this.knowledge = "", this.title = "", this.createdAt = "", this.isGenerated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jl, e, t);
        }
        static $() {
          return ["KnowledgeBaseListResponse.Item|1 id 9|2 knowledge 9|3 title 9|4 created_at 9|5 is_generated 8"];
        }
      }
      class Gl extends H {
        constructor(e) {
          super(), this.requestId = "", this.conversation = [], this.taggedFilenames = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gl, e, t);
        }
        static $() {
          return ["FetchRelevantKnowledgeForConversationRequest|1 request_id 9|2 conversation #0*|3 git_origin 9?|4 limit 5?|5 tagged_filenames 9*", s.hS];
        }
      }
      class zl extends H {
        constructor(e) {
          super(), this.knowledgeItems = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zl, e, t);
        }
        static $() {
          return ["FetchRelevantKnowledgeForConversationResponse|1 knowledge_items #0*", s.jF];
        }
      }
      class Hl extends H {
        constructor(e) {
          super(), this.commands = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hl, e, t);
        }
        static $() {
          return ["InferBackgroundComposerScriptsRequest|1 commands #0*", Wl];
        }
      }
      class Wl extends H {
        constructor(e) {
          super(), this.command = "", this.timestamp = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wl, e, t);
        }
        static $() {
          return ["InferBackgroundComposerScriptsRequest.Command|1 command 9|2 timestamp 2|3 cwd 9?"];
        }
      }
      class Kl extends H {
        constructor(e) {
          super(), this.installScript = "", this.startScript = "", this.terminals = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kl, e, t);
        }
        static $() {
          return ["InferBackgroundComposerScriptsResponse|1 install_script 9|2 start_script 9|3 terminals #0*", Vl];
        }
      }
      class Vl extends H {
        constructor(e) {
          super(), this.name = "", this.command = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vl, e, t);
        }
        static $() {
          return ["InferBackgroundComposerScriptsResponse.Terminal|1 name 9|2 command 9"];
        }
      }
      class Yl extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yl, e, t);
        }
        static $() {
          return ["GetBackgroundComposerFeedbackLinkRequest"];
        }
      }
      class Zl extends H {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zl, e, t);
        }
        static $() {
          return ["GetBackgroundComposerFeedbackLinkResponse|1 url 9"];
        }
      }
      class Ql extends H {
        constructor(e) {
          super(), this.fileExtension = "", this.linesAdded = 0, this.linesDeleted = 0, this.changeHashes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ql().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ql().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ql().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ql, e, t);
        }
        static $() {
          return ["ScoredAiCodeMetadata|1 file_extension 9|2 lines_added 5|3 lines_deleted 5|5 change_hashes 9*|4 file_name 9?"];
        }
      }
      class Xl extends H {
        constructor(e) {
          super(), this.keyterms = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xl().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xl().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xl().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xl, e, t);
        }
        static $() {
          return ["SttConfig|1 language 9?|3 keyterms 9*"];
        }
      }
      class eu extends H {
        constructor(e) {
          super(), this.pcm16 = new Uint8Array(0), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new eu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new eu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new eu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(eu, e, t);
        }
        static $() {
          return ["SttAudioChunk|1 pcm16 12"];
        }
      }
      class tu extends H {
        constructor(e) {
          super(), this.type = ru.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tu, e, t);
        }
        static $() {
          return ["SttControl|1 type #0", ru];
        }
      }
      var ru = (0, v.QT)(n.proto3, z, "SttControl.Type", [[0, "UNSPECIFIED"], [1, "STOP"], [2, "CANCEL"]], 1);
      class nu extends H {
        constructor(e) {
          super(), this.payload = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nu, e, t);
        }
        static $() {
          return ["SttClientMessage|1 config #0 payload|2 audio #1 payload|3 control #2 payload", Xl, eu, tu];
        }
      }
      class su extends H {
        constructor(e) {
          super(), this.text = "", this.isFinal = !1, this.kind = ou.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new su().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new su().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new su().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(su, e, t);
        }
        static $() {
          return ["SttServerMessage|1 text 9|2 is_final 8|3 kind #0", ou];
        }
      }
      var ou = (0, v.QT)(n.proto3, z, "SttServerMessage.Kind", [[0, "UNSPECIFIED"], [1, "PARTIAL"], [2, "SEGMENT"], [3, "FINAL"]], 1);
      class iu extends H {
        constructor(e) {
          super(), this.audio = new Uint8Array(0), this.mimeType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iu, e, t);
        }
        static $() {
          return ["TranscribeAudioRequest|1 audio 12|2 mime_type 9|3 language 9?"];
        }
      }
      class au extends H {
        constructor(e) {
          super(), this.text = "", this.transcriptionTimeMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new au().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new au().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new au().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(au, e, t);
        }
        static $() {
          return ["TranscribeAudioResponse|1 text 9|2 transcription_time_ms 3"];
        }
      }
      class cu extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cu, e, t);
        }
        static $() {
          return ["TextToSpeechRequest|1 text 9|2 voice_id 9?|3 language 9?|4 speed 2?|5 with_timestamps 8?"];
        }
      }
      class lu extends H {
        constructor(e) {
          super(), this.audio = new Uint8Array(0), this.mimeType = "", this.synthesisTimeMs = n.protoInt64.zero, this.charStartMs = [], this.charEndMs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lu, e, t);
        }
        static $() {
          return ["TextToSpeechResponse|1 audio 12|2 mime_type 9|3 synthesis_time_ms 3|4 char_start_ms 5*|5 char_end_ms 5*"];
        }
      }
      class uu extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uu, e, t);
        }
        static $() {
          return ["MintRealtimeVoiceSecretRequest|1 language 9?|2 agent_id 9?"];
        }
      }
      class du extends H {
        constructor(e) {
          super(), this.clientSecret = "", this.model = "", this.websocketUrl = "", this.voiceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new du().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new du().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new du().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(du, e, t);
        }
        static $() {
          return ["MintRealtimeVoiceSecretResponse|1 client_secret 9|2 model 9|3 websocket_url 9|4 session_plan #0|5 voice_id 9|6 idle_seconds 5?", gu];
        }
      }
      class pu extends H {
        constructor(e) {
          super(), this.voiceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pu, e, t);
        }
        static $() {
          return ["SetRealtimeVoiceRequest|1 agent_id 9?|2 voice_id 9"];
        }
      }
      class mu extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mu, e, t);
        }
        static $() {
          return ["SetRealtimeVoiceResponse"];
        }
      }
      class hu extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hu, e, t);
        }
        static $() {
          return ["GetRealtimeVoiceRequest"];
        }
      }
      class fu extends H {
        constructor(e) {
          super(), this.voiceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fu, e, t);
        }
        static $() {
          return ["GetRealtimeVoiceResponse|1 voice_id 9"];
        }
      }
      class gu extends H {
        constructor(e) {
          super(), this.instructions = "", this.toolsJson = "", this.greetingInstructions = "", this.speeds = [], this.languages = [], this.defaultSpeed = 0, this.defaultLanguage = "", this.voiceOptions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gu, e, t);
        }
        static $() {
          return ["RealtimeVoiceSessionPlan|1 instructions 9|2 tools_json 9|3 greeting_instructions 9|4 under_way_receipt #0|5 queued_receipt #0|6 stay_silent_refusals #1|7 reply_lines #2|9 speeds #3*|10 languages #4*|12 default_speed 1|13 default_language 9|14 voice_options #4*", yu, wu, vu, bu, _u];
        }
      }
      class yu extends H {
        constructor(e) {
          super(), this.outputJson = "", this.instructions = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yu, e, t);
        }
        static $() {
          return ["RealtimeVoiceSessionPlan.Receipt|1 output_json 9|2 instructions 9"];
        }
      }
      class wu extends H {
        constructor(e) {
          super(), this.theyJustSpoke = "", this.receiptOwed = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wu, e, t);
        }
        static $() {
          return ["RealtimeVoiceSessionPlan.StaySilentRefusals|1 they_just_spoke 9|2 receipt_owed 9"];
        }
      }
      class vu extends H {
        constructor(e) {
          super(), this.unknownToolErrorTemplate = "", this.agentUnreachableAnswer = "", this.pauseLine = "", this.parkedRefusal = "", this.stoppedLine = "", this.errorLine = "", this.noReplyLine = "", this.unreadableLine = "", this.newsOwed = "", this.toolFailedError = "", this.sendTaskMissingRequestError = "", this.sendTaskRequestTooLongError = "", this.earlierUpdatesAreInTheChat = "", this.typedRequestFrameTemplate = "", this.ranAfterAnEarlierJobFrameTemplate = "", this.answersRequestFrameTemplate = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vu, e, t);
        }
        static $() {
          return ["RealtimeVoiceSessionPlan.ReplyLines|1 unknown_tool_error_template 9|2 agent_unreachable_answer 9|3 pause_line 9|4 parked_refusal 9|5 stopped_line 9|6 error_line 9|7 no_reply_line 9|8 unreadable_line 9|9 news_owed 9|10 tool_failed_error 9|11 send_task_missing_request_error 9|12 send_task_request_too_long_error 9|13 earlier_updates_are_in_the_chat 9|14 typed_request_frame_template 9|15 ran_after_an_earlier_job_frame_template 9|16 answers_request_frame_template 9"];
        }
      }
      class _u extends H {
        constructor(e) {
          super(), this.id = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_u, e, t);
        }
        static $() {
          return ["RealtimeVoiceSessionPlan.Option|1 id 9|2 label 9"];
        }
      }
      class bu extends H {
        constructor(e) {
          super(), this.value = 0, this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bu().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bu().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bu().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bu, e, t);
        }
        static $() {
          return ["RealtimeVoiceSessionPlan.SpeedOption|1 value 1|2 label 9"];
        }
      }