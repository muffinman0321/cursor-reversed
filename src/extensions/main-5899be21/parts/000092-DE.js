class DE extends UT {
      constructor(t) {
        super(), this.query = "", this.regex = !1, this.includePattern = "", this.excludePattern = "", this.filenameSearch = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DE, t, r);
      }
      static $() {
        return ["SearchParams|1 query 9|2 regex 8|3 include_pattern 9|4 exclude_pattern 9|5 filename_search 8"];
      }
    }
    class FE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.numMatches = 0, this.potentiallyRelevantLines = [], this.cropped = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FE, t, r);
      }
      static $() {
        return ["SearchToolFileSearchResult|1 relative_workspace_path 9|2 num_matches 5|3 potentially_relevant_lines #0*|4 cropped 8", LE];
      }
    }
    class LE extends UT {
      constructor(t) {
        super(), this.lineNumber = 0, this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LE, t, r);
      }
      static $() {
        return ["SearchToolFileSearchResult.Line|1 line_number 5|2 text 9"];
      }
    }
    class GE extends UT {
      constructor(t) {
        super(), this.fileResults = [], this.numTotalMatches = 0, this.numTotalMatchedFiles = 0, this.numTotalMayBeIncomplete = !1, this.filesOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GE, t, r);
      }
      static $() {
        return ["SearchResult|1 file_results #0*|2 num_total_matches 5|3 num_total_matched_files 5|4 num_total_may_be_incomplete 8|5 files_only 8", FE];
      }
    }
    class zE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zE, t, r);
      }
      static $() {
        return ["ReadChunkParams|1 relative_workspace_path 9|2 start_line_number 5|3 num_lines 5?"];
      }
    }
    class KE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.totalNumLines = 0, this.cropped = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KE, t, r);
      }
      static $() {
        return ["ReadChunkResult|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 total_num_lines 5|5 cropped 8"];
      }
    }
    class jE extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jE, t, r);
      }
      static $() {
        return ["UndoEditParams"];
      }
    }
    class VE extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VE, t, r);
      }
      static $() {
        return ["EndParams"];
      }
    }
    class HE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.fileTotalLines = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HE, t, r);
      }
      static $() {
        return ["NewFileResult|1 relative_workspace_path 9|2 file_total_lines 5"];
      }
    }
    class WE extends UT {
      constructor(t) {
        super(), this.feedback = [], this.relativeWorkspacePath = "", this.contextStartLineNumber = 0, this.contextLines = [], this.contextTotalNumLines = 0, this.fileTotalLines = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WE, t, r);
      }
      static $() {
        return ["UndoEditResult|1 feedback 9*|4 relative_workspace_path 9|2 context_start_line_number 5|3 context_lines 9*|5 context_total_num_lines 5|6 file_total_lines 5"];
      }
    }
    class QE extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QE, t, r);
      }
      static $() {
        return ["EndResult"];
      }
    }
    class YE extends UT {
      constructor(t) {
        super(), this.toolId = "", this.params = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YE, t, r);
      }
      static $() {
        return ["CustomToolCall|1 tool_id 9|2 params 9"];
      }
    }
    class XE extends UT {
      constructor(t) {
        super(), this.toolId = "", this.result = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XE, t, r);
      }
      static $() {
        return ["CustomToolResult|1 tool_id 9|2 result 9"];
      }
    }
    class ZE extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.symbol = "", this.startLine = 0, this.endLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZE().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZE().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZE().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZE, t, r);
      }
      static $() {
        return ["GotodefParams|1 relative_workspace_path 9|2 symbol 9|3 start_line 5|4 end_line 5"];
      }
    }
    class tR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLine = 0, this.endLine = 0, this.codeContextLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tR, t, r);
      }
      static $() {
        return ["GotodefDefinition|1 relative_workspace_path 9|2 fully_qualified_name 9?|3 symbol_kind 9?|4 start_line 5|5 end_line 5|6 code_context_lines 9*"];
      }
    }
    class rR extends UT {
      constructor(t) {
        super(), this.definitions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rR, t, r);
      }
      static $() {
        return ["GotodefResult|1 definitions #0*", tR];
      }
    }
    class eR extends UT {
      constructor(t) {
        super(), this.errorMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eR, t, r);
      }
      static $() {
        return ["ErrorToolResult|1 error_message 9"];
      }
    }
    class nR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.text = "", this.editId = "", this.firstEdit = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nR, t, r);
      }
      static $() {
        return ["NewEditParams|1 relative_workspace_path 9|2 start_line_number 5?|3 end_line_number 5?|4 text 9|5 edit_id 9|6 first_edit 8"];
      }
    }
    class sR extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sR, t, r);
      }
      static $() {
        return ["NewEditResult"];
      }
    }
    class iR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.replaceNumLines = 0, this.newLines = [], this.editId = "", this.frontendEditType = oR.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iR, t, r);
      }
      static $() {
        return ["EditParams|1 relative_workspace_path 9|2 line_number 5?|3 replace_num_lines 5|4 new_lines 9*|7 replace_whole_file 8?|5 edit_id 9|6 frontend_edit_type #0|8 auto_fix_all_linter_errors_in_file 8?", oR];
      }
    }
    var oR = (0, u.QT)(a.proto3, CT, "EditParams.FrontendEditType", [[0, "UNSPECIFIED"], [1, "INLINE_DIFFS"], [2, "SIMPLE"]], 1);
    class aR extends UT {
      constructor(t) {
        super(), this.feedback = [], this.contextStartLineNumber = 0, this.contextLines = [], this.file = "", this.fileTotalLines = 0, this.structuredFeedback = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aR, t, r);
      }
      static $() {
        return ["EditResult|1 feedback 9*|2 context_start_line_number 5|3 context_lines 9*|4 file 9|5 file_total_lines 5|6 structured_feedback #0*", cR];
      }
    }
    class uR extends UT {
      constructor(t) {
        super(), this.message = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uR, t, r);
      }
      static $() {
        return ["EditResult.RelatedInformation|1 message 9|2 start_line_number 5|3 end_line_number 5|4 relative_workspace_path 9"];
      }
    }
    class cR extends UT {
      constructor(t) {
        super(), this.message = "", this.severity = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relatedInformation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cR, t, r);
      }
      static $() {
        return ["EditResult.Feedback|1 message 9|2 severity 9|3 start_line_number 5|4 end_line_number 5|5 related_information #0*", uR];
      }
    }
    class lR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.testName = "", this.testCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lR, t, r);
      }
      static $() {
        return ["AddTestParams|1 relative_workspace_path 9|2 test_name 9|3 test_code 9"];
      }
    }
    class mR extends UT {
      constructor(t) {
        super(), this.feedback = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mR, t, r);
      }
      static $() {
        return ["AddTestResult|1 feedback #0*", fR];
      }
    }
    class dR extends UT {
      constructor(t) {
        super(), this.message = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dR, t, r);
      }
      static $() {
        return ["AddTestResult.RelatedInformation|1 message 9|2 start_line_number 5|3 end_line_number 5|4 relative_workspace_path 9"];
      }
    }
    class fR extends UT {
      constructor(t) {
        super(), this.message = "", this.severity = "", this.startLineNumber = 0, this.endLineNumber = 0, this.relatedInformation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fR, t, r);
      }
      static $() {
        return ["AddTestResult.Feedback|1 message 9|2 severity 9|3 start_line_number 5|4 end_line_number 5|5 related_information #0*", dR];
      }
    }
    class pR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pR, t, r);
      }
      static $() {
        return ["RunTestParams|1 relative_workspace_path 9|2 test_name 9?"];
      }
    }
    class hR extends UT {
      constructor(t) {
        super(), this.result = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hR, t, r);
      }
      static $() {
        return ["RunTestResult|1 result 9"];
      }
    }
    class gR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gR, t, r);
      }
      static $() {
        return ["GetTestsParams|1 relative_workspace_path 9"];
      }
    }
    class _R extends UT {
      constructor(t) {
        super(), this.tests = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _R().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _R().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _R().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_R, t, r);
      }
      static $() {
        return ["GetTestsResult|1 tests #0*", yR];
      }
    }
    class yR extends UT {
      constructor(t) {
        super(), this.name = "", this.lines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yR, t, r);
      }
      static $() {
        return ["GetTestsResult.Test|1 name 9|2 lines 9*"];
      }
    }
    class wR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wR, t, r);
      }
      static $() {
        return ["DeleteTestParams|1 relative_workspace_path 9|2 test_name 9?"];
      }
    }
    class JR extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JR, t, r);
      }
      static $() {
        return ["DeleteTestResult"];
      }
    }
    class SR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SR, t, r);
      }
      static $() {
        return ["SaveFileParams|1 relative_workspace_path 9"];
      }
    }
    class BR extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BR, t, r);
      }
      static $() {
        return ["SaveFileResult"];
      }
    }
    class qR extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.includeChildren = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qR, t, r);
      }
      static $() {
        return ["GetSymbolsParams|1 relative_workspace_path 9|2 line_range #0?|3 include_children 8", bR];
      }
    }
    class bR extends UT {
      constructor(t) {
        super(), this.startLineNumber = 0, this.endLineNumberInclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bR, t, r);
      }
      static $() {
        return ["GetSymbolsParams.LineRange|1 start_line_number 5|2 end_line_number_inclusive 5"];
      }
    }
    class vR extends UT {
      constructor(t) {
        super(), this.symbols = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vR, t, r);
      }
      static $() {
        return ["GetSymbolsResult|1 symbols #0*", Su];
      }
    }
    class kR extends UT {
      constructor(t) {
        super(), this.parsingFailed = !1, this.executableCommands = [], this.hasRedirects = !1, this.hasCommandSubstitution = !1, this.redirects = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kR, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult|1 parsing_failed 8|2 executable_commands #0*|3 has_redirects 8|4 has_command_substitution 8|5 all_redirects_are_dev_null 8?|6 redirects #1*", IR, TR];
      }
    }
    class PR extends UT {
      constructor(t) {
        super(), this.type = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PR, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommandArg|1 type 9|2 value 9"];
      }
    }
    class IR extends UT {
      constructor(t) {
        super(), this.name = "", this.args = [], this.fullText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IR, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult.ExecutableCommand|1 name 9|2 args #0*|3 full_text 9", PR];
      }
    }
    class TR extends UT {
      constructor(t) {
        super(), this.operator = "", this.destinationFds = [], this.targetNodeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TR, t, r);
      }
      static $() {
        return ["ShellCommandParsingResult.Redirect|1 operator 9|2 destination_fds 13*|3 target_node_type 9|4 target_text 9?"];
      }
    }
    class xR extends UT {
      constructor(t) {
        super(), this.command = "", this.isBackground = !1, this.requireUserApproval = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xR, t, r);
      }
      static $() {
        return ["RunTerminalCommandV2Params|1 command 9|2 cwd 9?|3 new_session 8?|4 options #0?|5 is_background 8|6 require_user_approval 8|7 parsing_result #1?|8 idle_timeout_seconds 5?|9 requested_sandbox_policy #2?|10 file_output_threshold_bytes 3?|11 command_description 9?|12 classifier_result #3?", ER, kR, Rn, Xn];
      }
    }
    class ER extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ER().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ER().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ER().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ER, t, r);
      }
      static $() {
        return ["RunTerminalCommandV2Params.ExecutionOptions|1 timeout 5?|2 skip_ai_check 8?|3 command_run_timeout_ms 5?|4 command_change_check_interval_ms 5?|5 ai_finish_check_max_attempts 5?|6 ai_finish_check_interval_ms 5?|7 delayer_interval_ms 5?|8 ai_check_for_hangs 8?"];
      }
    }
    class RR extends UT {
      constructor(t) {
        super(), this.filePath = "", this.sizeBytes = a.protoInt64.zero, this.lineCount = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RR, t, r);
      }
      static $() {
        return ["OutputLocation|1 file_path 9|2 size_bytes 3|3 line_count 3"];
      }
    }
    class CR extends UT {
      constructor(t) {
        super(), this.output = "", this.exitCode = 0, this.poppedOutIntoBackground = !1, this.isRunningInBackground = !1, this.notInterrupted = !1, this.resultingWorkingDirectory = "", this.didUserChange = !1, this.endedReason = NT.UNSPECIFIED, this.outputRaw = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CR, t, r);
      }
      static $() {
        return ["RunTerminalCommandV2Result|1 output 9|2 exit_code 5|3 rejected 8?|4 popped_out_into_background 8|5 is_running_in_background 8|6 not_interrupted 8|7 resulting_working_directory 9|8 did_user_change 8|9 ended_reason #0|10 exit_code_v2 5?|11 updated_command 9?|12 output_raw 9|13 human_review_v2 #1?|14 effective_sandbox_policy #2?|15 terminal_instance_id 5?|16 output_location #3?|17 terminal_instance_path 9?|18 background_shell_id 13?", NT, gx, Rn, RR];
      }
    }
    class UR extends UT {
      constructor(t) {
        super(), this.command = "", this.isBackground = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UR, t, r);
      }
      static $() {
        return ["RunTerminalCommandV2Stream|1 command 9|2 is_background 8|7 parsing_result #0?|8 idle_timeout_seconds 5?|9 requested_sandbox_policy #1?", kR, Rn];
      }
    }
    class AR extends UT {
      constructor(t) {
        super(), this.ruleNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AR, t, r);
      }
      static $() {
        return ["FetchRulesStream|1 rule_names 9*"];
      }
    }
    class OR extends UT {
      constructor(t) {
        super(), this.searchTerm = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OR, t, r);
      }
      static $() {
        return ["WebSearchParams|1 search_term 9"];
      }
    }
    class NR extends UT {
      constructor(t) {
        super(), this.references = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NR, t, r);
      }
      static $() {
        return ["WebSearchResult|1 references #0*|2 is_final 8?|3 rejected 8?", MR];
      }
    }
    class MR extends UT {
      constructor(t) {
        super(), this.title = "", this.url = "", this.chunk = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MR, t, r);
      }
      static $() {
        return ["WebSearchResult.WebReference|1 title 9|2 url 9|3 chunk 9"];
      }
    }
    class $R extends UT {
      constructor(t) {
        super(), this.searchTerm = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $R().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $R().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $R().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($R, t, r);
      }
      static $() {
        return ["WebSearchStream|1 search_term 9"];
      }
    }
    class DR extends UT {
      constructor(t) {
        super(), this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DR, t, r);
      }
      static $() {
        return ["MCPParams|1 tools #0*|2 file_output_threshold_bytes 3?", FR];
      }
    }
    class FR extends UT {
      constructor(t) {
        super(), this.name = "", this.description = "", this.parameters = "", this.serverName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FR, t, r);
      }
      static $() {
        return ["MCPParams.Tool|1 name 9|2 description 9|3 parameters 9|4 server_name 9|5 transcript_display #0?", LR];
      }
    }
    class LR extends UT {
      constructor(t) {
        super(), this.loading = "", this.success = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LR, t, r);
      }
      static $() {
        return ["MCPParams.TranscriptDisplay|1 loading 9|2 success 9|3 error 9"];
      }
    }
    class GR extends UT {
      constructor(t) {
        super(), this.selectedTool = "", this.result = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GR, t, r);
      }
      static $() {
        return ["MCPResult|1 selected_tool 9|2 result 9"];
      }
    }