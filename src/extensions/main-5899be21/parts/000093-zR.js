class zR extends UT {
      constructor(t) {
        super(), this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zR, t, r);
      }
      static $() {
        return ["MCPStream|1 tools #0*", FR];
      }
    }
    class KR extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KR, t, r);
      }
      static $() {
        return ["ListMcpResourcesParams|1 server 9?"];
      }
    }
    class jR extends UT {
      constructor(t) {
        super(), this.resources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jR, t, r);
      }
      static $() {
        return ["ListMcpResourcesResult|1 resources #0*", VR];
      }
    }
    class VR extends UT {
      constructor(t) {
        super(), this.uri = "", this.server = "", this.annotations = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VR, t, r);
      }
      static $() {
        return ["ListMcpResourcesResult.MCPResource|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 server 9|6 annotations 9,9"];
      }
    }
    class HR extends UT {
      constructor(t) {
        super(), this.server = "", this.uri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HR, t, r);
      }
      static $() {
        return ["ReadMcpResourceParams|1 server 9|2 uri 9|3 download_path 9?"];
      }
    }
    class WR extends UT {
      constructor(t) {
        super(), this.uri = "", this.content = {
          case: void 0
        }, this.annotations = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WR, t, r);
      }
      static $() {
        return ["ReadMcpResourceResult|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 text 9 content|6 blob 12 content|7 annotations 9,9"];
      }
    }
    class QR extends UT {
      constructor(t) {
        super(), this.server = "", this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QR, t, r);
      }
      static $() {
        return ["CallMcpToolParams|1 server 9|2 tool_name 9|3 tool_args #0", a.Struct];
      }
    }
    class YR extends UT {
      constructor(t) {
        super(), this.server = "", this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YR, t, r);
      }
      static $() {
        return ["CallMcpToolResult|1 server 9|2 tool_name 9|3 result #0", a.Struct];
      }
    }
    class XR extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XR, t, r);
      }
      static $() {
        return ["GetMcpToolsParams|1 server 9?|2 tool_name 9?|3 pattern 9?"];
      }
    }
    class ZR extends UT {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZR().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZR().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZR().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZR, t, r);
      }
      static $() {
        return ["GetMcpToolsResult|1 content 9|2 output_file_path 9?"];
      }
    }
    class tC extends UT {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tC, t, r);
      }
      static $() {
        return ["SearchSymbolsParams|1 query 9"];
      }
    }
    class rC extends UT {
      constructor(t) {
        super(), this.matches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rC, t, r);
      }
      static $() {
        return ["SearchSymbolsResult|1 matches #0*|2 rejected 8?", eC];
      }
    }
    class eC extends UT {
      constructor(t) {
        super(), this.name = "", this.uri = "", this.secondaryText = "", this.labelMatches = [], this.descriptionMatches = [], this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eC, t, r);
      }
      static $() {
        return ["SearchSymbolsResult.SymbolMatch|1 name 9|2 uri 9|3 range #0|4 secondary_text 9|5 label_matches #1*|6 description_matches #1*|7 score 1", OE, NE];
      }
    }
    class nC extends UT {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nC, t, r);
      }
      static $() {
        return ["SearchSymbolsStream|1 query 9"];
      }
    }
    class sC extends UT {
      constructor(t) {
        super(), this.proposedFollowup = "", this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sC, t, r);
      }
      static $() {
        return ["BackgroundComposerFollowupParams|1 proposed_followup 9|2 bc_id 9"];
      }
    }
    class iC extends UT {
      constructor(t) {
        super(), this.proposedFollowup = "", this.isSent = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iC, t, r);
      }
      static $() {
        return ["BackgroundComposerFollowupResult|1 proposed_followup 9|2 is_sent 8"];
      }
    }
    class oC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oC, t, r);
      }
      static $() {
        return ["BackgroundComposerFollowupStream"];
      }
    }
    class aC extends UT {
      constructor(t) {
        super(), this.knowledgeToStore = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aC, t, r);
      }
      static $() {
        return ["KnowledgeBaseParams|1 knowledge_to_store 9|2 title 9|3 existing_knowledge_id 9?|4 action 9?"];
      }
    }
    class uC extends UT {
      constructor(t) {
        super(), this.success = !1, this.confirmationMessage = "", this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uC, t, r);
      }
      static $() {
        return ["KnowledgeBaseResult|1 success 8|2 confirmation_message 9|3 id 9"];
      }
    }
    class cC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cC, t, r);
      }
      static $() {
        return ["KnowledgeBaseStream"];
      }
    }
    class lC extends UT {
      constructor(t) {
        super(), this.pullNumberOrCommitHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lC, t, r);
      }
      static $() {
        return ["FetchPullRequestParams|1 pull_number_or_commit_hash 9|2 repo 9?|3 is_github 8?"];
      }
    }
    class mC extends UT {
      constructor(t) {
        super(), this.content = "", this.prNumber = 0, this.title = "", this.body = "", this.author = "", this.date = "", this.diff = "", this.comments = [], this.labels = [], this.assignees = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mC, t, r);
      }
      static $() {
        return ["FetchPullRequestResult|1 content 9|2 pr_number 13|3 title 9|4 body 9|5 author 9|6 date 9|7 diff 9|8 sha 9?|9 external_link 9?|10 url 9?|11 comments #0*|12 labels 9*|13 assignees 9*|14 is_issue 8?|15 state 9?|16 prompt_connect_github 8?", dC];
      }
    }
    class dC extends UT {
      constructor(t) {
        super(), this.id = 0, this.body = "", this.createdAt = "", this.updatedAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dC, t, r);
      }
      static $() {
        return ["IssueComment|1 id 13|2 body 9|3 author 9?|4 created_at 9|5 updated_at 9|6 author_association 9?"];
      }
    }
    class fC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fC, t, r);
      }
      static $() {
        return ["FetchPullRequestStream"];
      }
    }
    class pC extends UT {
      constructor(t) {
        super(), this.sha = "", this.score = 0, this.changedFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pC, t, r);
      }
      static $() {
        return ["PullRequestReference|1 sha 9|2 score 2|3 title 9?|4 summary 9?|5 pr_number 13?|6 author 9?|7 date 9?|8 changed_files 9*"];
      }
    }
    class hC extends UT {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hC, t, r);
      }
      static $() {
        return ["DeepSearchParams|1 query 9"];
      }
    }
    class gC extends UT {
      constructor(t) {
        super(), this.success = !1, this.result = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gC, t, r);
      }
      static $() {
        return ["DeepSearchResult|1 success 8|2 result 9"];
      }
    }
    class _C extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _C().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _C().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _C().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_C, t, r);
      }
      static $() {
        return ["DeepSearchStream"];
      }
    }
    class yC extends UT {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yC, t, r);
      }
      static $() {
        return ["CreateDiagramParams|1 content 9"];
      }
    }
    class wC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wC, t, r);
      }
      static $() {
        return ["CreateDiagramResult|1 error 9?"];
      }
    }
    class JC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JC, t, r);
      }
      static $() {
        return ["CreateDiagramStream"];
      }
    }
    class SC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SC, t, r);
      }
      static $() {
        return ["FixLintsParams"];
      }
    }
    class BC extends UT {
      constructor(t) {
        super(), this.fileResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BC, t, r);
      }
      static $() {
        return ["FixLintsResult|1 file_results #0*", qC];
      }
    }
    class qC extends UT {
      constructor(t) {
        super(), this.filePath = "", this.isApplied = !1, this.applyFailed = !1, this.linterErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qC, t, r);
      }
      static $() {
        return ["FixLintsResult.FileResult|1 file_path 9|2 diff #0|3 is_applied 8|4 apply_failed 8|5 error 9?|6 linter_errors #1*", cx, hu];
      }
    }
    class bC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bC, t, r);
      }
      static $() {
        return ["FixLintsStream"];
      }
    }
    class vC extends UT {
      constructor(t) {
        super(), this.path = "", this.paths = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vC, t, r);
      }
      static $() {
        return ["ReadLintsParams|1 path 9|2 paths 9*"];
      }
    }
    class kC extends UT {
      constructor(t) {
        super(), this.path = "", this.linterErrors = [], this.linterErrorsByFile = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kC, t, r);
      }
      static $() {
        return ["ReadLintsResult|1 path 9|2 linter_errors #0*|3 linter_errors_by_file #1*", hu, gu];
      }
    }
    class PC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PC, t, r);
      }
      static $() {
        return ["ReadLintsStream"];
      }
    }
    class IC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IC, t, r);
      }
      static $() {
        return ["GotodefStream"];
      }
    }
    class TC extends UT {
      constructor(t) {
        super(), this.taskDescription = "", this.taskTitle = "", this.allowedWriteDirectories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TC, t, r);
      }
      static $() {
        return ["TaskParams|1 task_description 9|4 task_title 9|2 async 8?|3 allowed_write_directories 9*|5 model_override 9?|6 max_mode_override 8?|7 default_expanded_while_running 8?"];
      }
    }
    class xC extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xC, t, r);
      }
      static $() {
        return ["TaskResult|1 completed_task_result #0 result|2 async_task_result #1 result", EC, RC];
      }
    }
    class EC extends UT {
      constructor(t) {
        super(), this.summary = "", this.fileResults = [], this.userAborted = !1, this.subagentErrored = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EC, t, r);
      }
      static $() {
        return ["TaskResult.CompletedTaskResult|1 summary 9|2 file_results #0*|3 user_aborted 8|4 subagent_errored 8", qC];
      }
    }
    class RC extends UT {
      constructor(t) {
        super(), this.taskId = "", this.userAborted = !1, this.subagentErrored = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RC, t, r);
      }
      static $() {
        return ["TaskResult.AsyncTaskResult|1 task_id 9|2 user_aborted 8|3 subagent_errored 8"];
      }
    }
    class CC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CC, t, r);
      }
      static $() {
        return ["TaskStream"];
      }
    }
    class UC extends UT {
      constructor(t) {
        super(), this.description = "", this.prompt = "", this.subagentType = "", this.name = "", this.mode = dn.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UC, t, r);
      }
      static $() {
        return ["TaskV2Params|1 description 9|2 prompt 9|3 subagent_type 9|4 model 9?|5 name 9|6 mode #0", dn];
      }
    }
    class AC extends UT {
      constructor(t) {
        super(), this.isBackground = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AC, t, r);
      }
      static $() {
        return ["TaskV2Result|1 agent_id 9?|2 is_background 8|3 cloud_agent_bc_id 9?"];
      }
    }
    class OC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OC, t, r);
      }
      static $() {
        return ["TaskV2Stream"];
      }
    }
    class NC extends UT {
      constructor(t) {
        super(), this.pattern = "", this.ignoreGlobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchParams|1 pattern 9|2 path 9?|3 glob 9?|4 output_mode 9?|5 context_before 5?|6 context_after 5?|7 context 5?|8 case_insensitive 8?|9 type 9?|10 head_limit 5?|11 multiline 8?|12 sort 9?|13 sort_ascending 8?|14 ignore_globs 9*|15 offset 5?"];
      }
    }
    class MC extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchResult|1 success #0 result|2 error #1 result", DC, $C];
      }
    }
    class $C extends UT {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $C().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $C().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $C().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($C, t, r);
      }
      static $() {
        return ["RipgrepRawSearchError|1 error 9"];
      }
    }
    class DC extends UT {
      constructor(t) {
        super(), this.pattern = "", this.path = "", this.outputMode = "", this.workspaceResults = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchSuccess|1 pattern 9|2 path 9|3 output_mode 9|4 workspace_results 9,#0|5 active_editor_result #0?", FC];
      }
    }
    class FC extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchUnionResult|1 count #0 result|2 files #1 result|3 content #2 result", LC, zC, jC];
      }
    }
    class LC extends UT {
      constructor(t) {
        super(), this.counts = [], this.totalFiles = 0, this.totalMatches = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchCountResult|1 counts #0*|2 total_files 5|3 total_matches 5|4 client_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?|5 ripgrep_truncated 8", GC];
      }
    }
    class GC extends UT {
      constructor(t) {
        super(), this.file = "", this.count = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchFileCount|1 file 9|2 count 5|3 is_dirty 8?|4 is_out_of_workspace 8?|5 absolute_path 9?"];
      }
    }
    class zC extends UT {
      constructor(t) {
        super(), this.files = [], this.totalFiles = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, this.filesWithMeta = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchFilesResult|1 files 9*|2 total_files 5|3 client_truncated 8|4 ripgrep_truncated 8|5 files_with_meta #0*|6 head_limit_applied 5?|7 offset_applied 5?", KC];
      }
    }
    class KC extends UT {
      constructor(t) {
        super(), this.file = "", this.isDirty = !1, this.isOutOfWorkspace = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchFilesResult.FileEntry|1 file 9|2 is_dirty 8|3 is_out_of_workspace 8|4 absolute_path 9?"];
      }
    }
    class jC extends UT {
      constructor(t) {
        super(), this.matches = [], this.totalLines = 0, this.totalMatchedLines = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchContentResult|1 matches #0*|2 total_lines 5|3 total_matched_lines 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", VC];
      }
    }
    class VC extends UT {
      constructor(t) {
        super(), this.file = "", this.matches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchFileMatch|1 file 9|2 matches #0*|3 is_dirty 8?|4 is_out_of_workspace 8?|5 absolute_path 9?", HC];
      }
    }
    class HC extends UT {
      constructor(t) {
        super(), this.lineNumber = 0, this.content = "", this.contentTruncated = !1, this.isContextLine = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchContentMatch|1 line_number 5|2 content 9|3 content_truncated 8|4 is_context_line 8"];
      }
    }
    class WC extends UT {
      constructor(t) {
        super(), this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WC, t, r);
      }
      static $() {
        return ["RipgrepRawSearchStream|1 pattern 9"];
      }
    }