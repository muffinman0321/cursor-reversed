class gc extends ic {
      constructor(t) {
        super(), this.message = "", this.statusCode = 0, this.request = {
          case: void 0
        }, this.reqUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gc, t, r);
      }
      static $() {
        return ["ListenExperimentalIndexResponse.ErrorItem|1 message 9|2 status_code 5|3 register #0 request|4 choose #1 request|5 summarize #2 request|6 req_uuid 9", _c, qc, Ec];
      }
    }
    class _c extends ic {
      constructor(t) {
        super(), this.indexId = "", this.workspaceRelativePath = "", this.content = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _c().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _c().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _c().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_c, t, r);
      }
      static $() {
        return ["RegisterFileToIndexRequest|1 index_id 9|2 workspace_relative_path 9|3 root_context_node #0|4 content 9*", $c];
      }
    }
    class yc extends ic {
      constructor(t) {
        super(), this.fileId = "", this.rootContextNodeId = "", this.dependencyResolutionAttempts = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yc, t, r);
      }
      static $() {
        return ["RegisterFileToIndexResponse|1 file_id 9|2 root_context_node_id 9|3 dependency_resolution_attempts #0*|4 file_data #1", Dc, Nc];
      }
    }
    class wc extends ic {
      constructor(t) {
        super(), this.indexId = "", this.fileId = "", this.dependencyResolutionResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wc, t, r);
      }
      static $() {
        return ["SetupIndexDependenciesRequest|1 index_id 9|3 file_id 9|2 dependency_resolution_results #0*", Fc];
      }
    }
    class Jc extends ic {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jc, t, r);
      }
      static $() {
        return ["SetupIndexDependenciesResponse"];
      }
    }
    class Sc extends ic {
      constructor(t) {
        super(), this.indexId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sc, t, r);
      }
      static $() {
        return ["ComputeIndexTopoSortRequest|1 index_id 9"];
      }
    }
    class Bc extends ic {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bc, t, r);
      }
      static $() {
        return ["ComputeIndexTopoSortResponse"];
      }
    }
    class qc extends ic {
      constructor(t) {
        super(), this.indexId = "", this.request = {
          case: void 0
        }, this.recompute = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qc, t, r);
      }
      static $() {
        return ["ChooseCodeReferencesRequest|1 index_id 9|2 file #0 request|3 node #1 request|4 recompute 8", bc, vc];
      }
    }
    class bc extends ic {
      constructor(t) {
        super(), this.fileId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bc, t, r);
      }
      static $() {
        return ["ChooseCodeReferencesRequest.FileRequest|1 file_id 9"];
      }
    }
    class vc extends ic {
      constructor(t) {
        super(), this.nodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vc, t, r);
      }
      static $() {
        return ["ChooseCodeReferencesRequest.NodeRequest|1 node_id 9"];
      }
    }
    class kc extends ic {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kc, t, r);
      }
      static $() {
        return ["ChooseCodeReferencesResponse|1 file #0 response|2 node #1 response", Ic, Pc];
      }
    }
    class Pc extends ic {
      constructor(t) {
        super(), this.nodeId = "", this.actions = [], this.skipped = !1, this.dependencies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pc, t, r);
      }
      static $() {
        return ["ChooseCodeReferencesResponse.NodeResponse|1 node_id 9|2 actions #0*|3 skipped 8|4 dependencies 9*", Hc];
      }
    }
    class Ic extends ic {
      constructor(t) {
        super(), this.fileId = "", this.nodeResponses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ic().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ic().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ic().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ic, t, r);
      }
      static $() {
        return ["ChooseCodeReferencesResponse.FileResponse|1 file_id 9|2 node_responses #0*", Pc];
      }
    }
    class Tc extends ic {
      constructor(t) {
        super(), this.nodeId = "", this.references = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tc, t, r);
      }
      static $() {
        return ["RegisterCodeReferencesRequest|1 node_id 9|2 references #0*", zc];
      }
    }
    class xc extends ic {
      constructor(t) {
        super(), this.dependencies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xc, t, r);
      }
      static $() {
        return ["RegisterCodeReferencesResponse|1 dependencies 9*"];
      }
    }
    class Ec extends ic {
      constructor(t) {
        super(), this.indexId = "", this.nodeId = "", this.recompute = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ec().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ec().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ec().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ec, t, r);
      }
      static $() {
        return ["SummarizeWithReferencesRequest|1 index_id 9|2 node_id 9|3 recompute 8"];
      }
    }
    class Rc extends ic {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, this.nodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rc, t, r);
      }
      static $() {
        return ["SummarizeWithReferencesResponse|1 success #0 response|2 dependency #1 response|3 node_id 9", Cc, Uc];
      }
    }
    class Cc extends ic {
      constructor(t) {
        super(), this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cc, t, r);
      }
      static $() {
        return ["SummarizeWithReferencesResponse.Success|1 summary 9"];
      }
    }
    class Uc extends ic {
      constructor(t) {
        super(), this.nodes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uc, t, r);
      }
      static $() {
        return ["SummarizeWithReferencesResponse.Dependency|2 nodes 9*"];
      }
    }
    class Ac extends ic {
      constructor(t) {
        super(), this.reqUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ac().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ac().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ac().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ac, t, r);
      }
      static $() {
        return ["RequestReceivedResponse|1 req_uuid 9"];
      }
    }
    class Oc extends ic {
      constructor(t) {
        super(), this.indexId = "", this.id = "", this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oc, t, r);
      }
      static $() {
        return ["ReflectionData|1 index_id 9|2 id 9|3 summary 9"];
      }
    }
    class Nc extends ic {
      constructor(t) {
        super(), this.indexId = "", this.workspaceRelativePath = "", this.stage = "", this.order = 0, this.nodes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nc, t, r);
      }
      static $() {
        return ["IndexFileData|1 index_id 9|2 workspace_relative_path 9|3 stage 9|4 order 5|5 nodes #0*", Mc];
      }
    }
    class Mc extends ic {
      constructor(t) {
        super(), this.nodeId = "", this.stage = "", this.content = "", this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mc, t, r);
      }
      static $() {
        return ["IndexFileData.NodeData|1 node_id 9|2 stage 9|3 content 9|4 summary 9"];
      }
    }
    class $c extends ic {
      constructor(t) {
        super(), this.workspaceRelativePath = "", this.startLineNumber = 0, this.endLineNumber = 0, this.children = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $c().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $c().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $c().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($c, t, r);
      }
      static $() {
        return ["SerializedContextNode|1 workspace_relative_path 9|2 start_line_number 5|3 end_line_number 5|4 children #0*|5 node_snippets #1", $c, jc];
      }
    }
    class Dc extends ic {
      constructor(t) {
        super(), this.workspaceRelativePath = "", this.nodeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dc, t, r);
      }
      static $() {
        return ["URIResolutionAttempt|1 workspace_relative_path 9|2 node_id 9|3 symbol #0", Hc];
      }
    }
    class Fc extends ic {
      constructor(t) {
        super(), this.resolvedPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fc, t, r);
      }
      static $() {
        return ["URIResolutionResult|1 request #0|2 resolved_paths 9*", Dc];
      }
    }
    class Lc extends ic {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lc, t, r);
      }
      static $() {
        return ["ExtractPathsRequest|1 file_code_snippets #0", jc];
      }
    }
    class Gc extends ic {
      constructor(t) {
        super(), this.paths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gc, t, r);
      }
      static $() {
        return ["ExtractPathsResponse|1 paths #0*", Hc];
      }
    }
    class zc extends ic {
      constructor(t) {
        super(), this.references = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zc, t, r);
      }
      static $() {
        return ["SymbolActionResults|1 action #0|2 references #1*", Hc, Kc];
      }
    }
    class Kc extends ic {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kc, t, r);
      }
      static $() {
        return ["SymbolActionResultReference|1 range #0|2 reference #1", Da, jc];
      }
    }
    class jc extends ic {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.totalLines = 0, this.snippets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jc, t, r);
      }
      static $() {
        return ["FileCodeSnippets|1 relative_workspace_path 9|2 total_lines 5|3 snippets #0*", Vc];
      }
    }
    class Vc extends ic {
      constructor(t) {
        super(), this.startLineNumber = 0, this.endLineNumber = 0, this.lines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vc, t, r);
      }
      static $() {
        return ["CodeSnippet|1 start_line_number 5|2 end_line_number 5|3 lines 9*"];
      }
    }
    class Hc extends ic {
      constructor(t) {
        super(), this.workspaceRelativePath = "", this.lineNumber = 0, this.symbolStartColumn = 0, this.symbolEndColumn = 0, this.action = Wc.UNSPECIFIED, this.symbol = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hc().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hc().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hc().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hc, t, r);
      }
      static $() {
        return ["CodeSymbolWithAction|1 workspace_relative_path 9|2 line_number 5|3 symbol_start_column 5|4 symbol_end_column 5|5 action #0|6 symbol 9", Wc];
      }
    }
    var Wc = (0, u.QT)(a.proto3, sc, "CodeSymbolWithAction.CodeSymbolAction", [[0, "UNSPECIFIED"], [1, "GO_TO_DEFINITION"], [2, "GO_TO_IMPLEMENTATION"], [3, "REFERENCES"]], 1);
    const Qc = "aiserver.v1.";
    class Yc extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Qc;
      }
    }
    var Xc = (0, u.QT)(a.proto3, Qc, "ChunkingStrategy", [[0, "UNSPECIFIED"], [1, "DEFAULT"]], 1),
      Zc = (0, u.QT)(a.proto3, Qc, "SimilarityMetricType", [[0, "UNSPECIFIED"], [1, "SIMHASH"]], 1),
      tl = (0, u.QT)(a.proto3, Qc, "PathKeyHashType", [[0, "UNSPECIFIED"], [1, "SHA256"]], 1),
      rl = (0, u.QT)(a.proto3, Qc, "RerankerAlgorithm", [[0, "UNSPECIFIED"], [1, "LULEA"], [2, "UMEA"], [3, "NONE"], [4, "LLAMA"], [5, "STARCODER_V1"], [6, "GPT_3_5_LOGPROBS"], [7, "LULEA_HAIKU"], [8, "COHERE"], [9, "VOYAGE"], [10, "VOYAGE_EMBEDS"], [11, "IDENTITY"], [12, "ADA_EMBEDS"]], 1),
      el = (0, u.QT)(a.proto3, Qc, "DatabaseProvider", [[0, "UNSPECIFIED"], [1, "AURORA"], [2, "PLANETSCALE"]], 1),
      nl = (0, u.QT)(a.proto3, Qc, "RechunkerChoice", [[0, "RECHUNKER_CHOICE_UNSPECIFIED"], [1, "RECHUNKER_CHOICE_IDENTITY"], [2, "RECHUNKER_CHOICE_600_TOKS"], [3, "RECHUNKER_CHOICE_2400_TOKS"], [4, "RECHUNKER_CHOICE_4000_TOKS"]]);
    class sl extends Yc {
      constructor(t) {
        super(), this.readmes = [], this.topLevelRelativeWorkspacePaths = [], this.workspaceRootPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sl, t, r);
      }
      static $() {
        return ["GetHighLevelFolderDescriptionRequest|1 readmes #0*|2 top_level_relative_workspace_paths 9*|4 workspace_root_path 9", il];
      }
    }
    class il extends Yc {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new il().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new il().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new il().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(il, t, r);
      }
      static $() {
        return ["GetHighLevelFolderDescriptionRequest.Readme|1 relative_workspace_path 9|2 contents 9"];
      }
    }
    class ol extends Yc {
      constructor(t) {
        super(), this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ol().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ol().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ol().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ol, t, r);
      }
      static $() {
        return ["GetHighLevelFolderDescriptionResponse|1 description 9"];
      }
    }
    class al extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new al().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new al().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new al().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(al, t, r);
      }
      static $() {
        return ["EnsureIndexCreatedRequest|1 repository #0", mm];
      }
    }
    class ul extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ul().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ul().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ul().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ul, t, r);
      }
      static $() {
        return ["EnsureIndexCreatedResponse"];
      }
    }
    class cl extends Yc {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.hashOfNode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cl, t, r);
      }
      static $() {
        return ["PartialPathItem|1 relative_workspace_path 9|2 hash_of_node 9"];
      }
    }
    class ll extends Yc {
      constructor(t) {
        super(), this.rootHash = "", this.potentialLegacyRepoName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ll().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ll().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ll().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ll, t, r);
      }
      static $() {
        return ["FastRepoInitHandshakeRequest|1 repository #0|2 root_hash 9|3 potential_legacy_repo_name 9", mm];
      }
    }
    class ml extends Yc {
      constructor(t) {
        super(), this.status = dl.UNSPECIFIED, this.repoName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ml().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ml().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ml().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ml, t, r);
      }
      static $() {
        return ["FastRepoInitHandshakeResponse|1 status #0|2 repo_name 9", dl];
      }
    }
    var dl = (0, u.QT)(a.proto3, Qc, "FastRepoInitHandshakeResponse.Status", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "FAILURE"], [4, "EMPTY"]], 1);
    class fl extends Yc {
      constructor(t) {
        super(), this.encryptedRelativePath = "", this.hash = "", this.children = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fl, t, r);
      }
      static $() {
        return ["LocalCodebaseFileInfo|1 encrypted_relative_path 9|2 hash 9|3 children #0*|4 separator 9?", fl];
      }
    }
    class pl extends Yc {
      constructor(t) {
        super(), this.rootHash = "", this.similarityMetricType = Zc.UNSPECIFIED, this.similarityMetric = [], this.pathKeyHash = "", this.pathKeyHashType = tl.UNSPECIFIED, this.doCopy = !1, this.pathKey = "", this.returnAfterBackgroundCopyStarted = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pl, t, r);
      }
      static $() {
        return ["FastRepoInitHandshakeV2Request|1 repository #0|2 root_hash 9|3 similarity_metric_type #1|4 similarity_metric 2*|5 path_key_hash 9|6 path_key_hash_type #2|7 do_copy 8|8 path_key 9|9 local_codebase_root_info #3|10 return_after_background_copy_started 8", mm, Zc, tl, fl];
      }
    }
    class hl extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hl, t, r);
      }
      static $() {
        return ["QueryOnlyRepositoryInfo|1 repository #0|2 query_only_repo_access #1", mm, em];
      }
    }
    class gl extends Yc {
      constructor(t) {
        super(), this.codebaseId = "", this.status = _l.UNSPECIFIED, this.copyTaskHandle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gl, t, r);
      }
      static $() {
        return ["RepositoryCodebaseInfo|1 codebase_id 9|2 status #0|3 query_only_similar_repo #1|4 copy_task_handle 9", _l, hl];
      }
    }
    var _l = (0, u.QT)(a.proto3, Qc, "RepositoryCodebaseInfo.Status", [[0, "UNSPECIFIED"], [1, "UP_TO_DATE"], [2, "OUT_OF_SYNC"], [3, "EMPTY"], [4, "EMPTY_WITH_COPY_AVAILABLE"], [5, "COPY_IN_PROGRESS"]], 1);
    class yl extends Yc {
      constructor(t) {
        super(), this.status = wl.UNSPECIFIED, this.codebases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yl, t, r);
      }
      static $() {
        return ["FastRepoInitHandshakeV2Response|1 status #0|2 codebases #1*", wl, gl];
      }
    }
    var wl = (0, u.QT)(a.proto3, Qc, "FastRepoInitHandshakeV2Response.Status", [[0, "UNSPECIFIED"], [1, "FAILURE"], [2, "SUCCESS"]], 1);
    class Jl extends Yc {
      constructor(t) {
        super(), this.codebaseId = "", this.status = Sl.UNSPECIFIED, this.similarityMetricType = Zc.UNSPECIFIED, this.similarityMetric = [], this.pathKeyHash = "", this.pathKeyHashType = tl.UNSPECIFIED, this.failedUploadCount = 0, this.failedDeleteCount = 0, this.totalUploadCount = 0, this.totalDeleteCount = 0, this.failedSubtreeCount = 0, this.totalSubtreeCount = 0, this.hitIterationLimit = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jl, t, r);
      }
      static $() {
        return ["RepositoryCodebaseSyncStatus|1 codebase_id 9|2 status #0|3 similarity_metric_type #1|4 similarity_metric 2*|5 path_key_hash 9|6 path_key_hash_type #2|7 failed_upload_count 5|8 failed_delete_count 5|9 total_upload_count 5|10 total_delete_count 5|11 failed_subtree_count 5|12 total_subtree_count 5|13 hit_iteration_limit 8", Sl, Zc, tl];
      }
    }
    var Sl = (0, u.QT)(a.proto3, Qc, "RepositoryCodebaseSyncStatus.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"]], 1);
    class Bl extends Yc {
      constructor(t) {
        super(), this.codebases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bl, t, r);
      }
      static $() {
        return ["FastRepoSyncCompleteRequest|1 codebases #0*", Jl];
      }
    }
    class ql extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ql().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ql().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ql().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ql, t, r);
      }
      static $() {
        return ["FastRepoSyncCompleteResponse"];
      }
    }
    class bl extends Yc {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bl, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeRequest|1 repository #0|2 local_partial_path #1", mm, cl];
      }
    }
    class vl extends Yc {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vl, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeResponse|1 match 8 result|2 mismatch #0 result", kl];
      }
    }
    class kl extends Yc {
      constructor(t) {
        super(), this.children = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kl, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeResponse.Mismatch|1 children #0*", cl];
      }
    }
    class Pl extends Yc {
      constructor(t) {
        super(), this.orthogonalTransformSeed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pl, t, r);
      }
      static $() {
        return ["ClientRepositoryInfo|1 orthogonal_transform_seed 1"];
      }
    }
    class Il extends Yc {
      constructor(t) {
        super(), this.codebaseId = "", this.localPartialPaths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Il().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Il().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Il().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Il, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Request|1 client_repository_info #0|2 codebase_id 9|3 local_partial_path #1|4 local_partial_paths #1*", Pl, cl];
      }
    }
    class Tl extends Yc {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tl().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tl().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tl().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tl, t, r);
      }
      static $() {
        return ["SyncMerkleSubtreeV2Response|1 match 8 result|2 mismatch #0 result|3 results #1*", xl, El];
      }
    }