class sA extends UT {
      constructor(t) {
        super(), this.success = !1, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sA, t, r);
      }
      static $() {
        return ["McpAuthResult|1 success 8|2 message 9"];
      }
    }
    class iA extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iA, t, r);
      }
      static $() {
        return ["McpAuthStream"];
      }
    }
    class oA extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oA, t, r);
      }
      static $() {
        return ["ConnectScmParams|1 github #0|2 provider 9?|3 provider_instance 9?|4 reconnect 8?|5 instance_host 9?", aA];
      }
    }
    class aA extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aA, t, r);
      }
      static $() {
        return ["ConnectScmGithub|1 repository #0|2 ghe_application 9?", uA];
      }
    }
    class uA extends UT {
      constructor(t) {
        super(), this.owner = "", this.repo = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uA, t, r);
      }
      static $() {
        return ["ConnectScmGithubRepository|1 owner 9|2 repo 9"];
      }
    }
    class cA extends UT {
      constructor(t) {
        super(), this.success = !1, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cA, t, r);
      }
      static $() {
        return ["ConnectScmResult|1 success 8|2 message 9"];
      }
    }
    class lA extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lA, t, r);
      }
      static $() {
        return ["ConnectScmStream"];
      }
    }
    const mA = "aiserver.v1.";
    class dA extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return mA;
      }
    }
    class fA extends dA {
      constructor(t) {
        super(), this.prefixUrl = "", this.docName = "", this.isDifferentPrefixOrigin = !1, this.truePrefixUrl = "", this.public = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fA, t, r);
      }
      static $() {
        return ["DocumentationMetadata|1 prefix_url 9|2 doc_name 9|3 is_different_prefix_origin 8|4 true_prefix_url 9|5 public 8|6 team_id 5?"];
      }
    }
    class pA extends dA {
      constructor(t) {
        super(), this.docName = "", this.pageUrl = "", this.documentationChunk = "", this.score = 0, this.pageTitle = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pA, t, r);
      }
      static $() {
        return ["DocumentationChunk|1 doc_name 9|2 page_url 9|3 documentation_chunk 9|4 score 2|5 page_title 9"];
      }
    }
    class hA extends dA {
      constructor(t) {
        super(), this.docIdentifier = "", this.query = "", this.topK = 0, this.rerankResults = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hA, t, r);
      }
      static $() {
        return ["DocumentationQueryRequest|1 doc_identifier 9|2 query 9|3 top_k 13|4 rerank_results 8"];
      }
    }
    class gA extends dA {
      constructor(t) {
        super(), this.docIdentifier = "", this.docName = "", this.docChunks = [], this.status = _A.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gA, t, r);
      }
      static $() {
        return ["DocumentationQueryResponse|1 doc_identifier 9|2 doc_name 9|3 doc_chunks #0*|4 status #1", pA, _A];
      }
    }
    var _A = (0, u.QT)(a.proto3, mA, "DocumentationQueryResponse.Status", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "SUCCESS"], [3, "FAILURE"]], 1);
    const yA = "aiserver.v1.";
    class wA extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return yA;
      }
    }
    class JA extends wA {
      constructor(t) {
        super(), this.type = SA.UNSPECIFIED, this.data = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest|1 type #0|2 loop_on_lints #1 data|3 loop_on_tests #2 data|4 mega_planner #3 data|5 loop_on_command #4 data|6 tool_call #5 data|7 diff_review #6 data|8 context_picking #7 data|9 edit_trail #8 data|10 auto_context #9 data|11 context_planner #10 data|12 remember_this #11 data|13 decomposer #12 data|14 cursor_rules #13 data", SA, vA, kA, PA, IA, TA, xA, UA, AA, OA, NA, MA, CA, $A];
      }
    }
    var SA = (0, u.QT)(a.proto3, yA, "ComposerCapabilityRequest.ComposerCapabilityType", [[0, "UNSPECIFIED"], [1, "LOOP_ON_LINTS"], [2, "LOOP_ON_TESTS"], [3, "MEGA_PLANNER"], [4, "LOOP_ON_COMMAND"], [5, "TOOL_CALL"], [6, "DIFF_REVIEW"], [7, "CONTEXT_PICKING"], [8, "EDIT_TRAIL"], [9, "AUTO_CONTEXT"], [10, "CONTEXT_PLANNER"], [11, "DIFF_HISTORY"], [12, "REMEMBER_THIS"], [13, "DECOMPOSER"], [14, "USES_CODEBASE"], [15, "TOOL_FORMER"], [16, "CURSOR_RULES"], [17, "TOKEN_COUNTER"], [18, "USAGE_DATA"], [19, "CHIMES"], [20, "CODE_DECAY_TRACKER"], [21, "BACKGROUND_COMPOSER"], [22, "SUMMARIZATION"], [23, "AI_CODE_TRACKING"], [24, "QUEUING"], [25, "MEMORIES"], [26, "RCP_LOGS"], [27, "KNOWLEDGE_FETCH"], [28, "SLACK_INTEGRATION"], [29, "SUB_COMPOSER"], [30, "THINKING"], [31, "CONTEXT_WINDOW"], [32, "ONLINE_METRICS"], [33, "NOTIFICATIONS"], [34, "SPEC"], [35, "BROWSER_AGENT"]], 1),
      BA = (0, u.QT)(a.proto3, yA, "ComposerCapabilityRequest.ToolType", [[0, "UNSPECIFIED"], [1, "ADD_FILE_TO_CONTEXT"], [3, "ITERATE"], [4, "REMOVE_FILE_FROM_CONTEXT"], [5, "SEMANTIC_SEARCH_CODEBASE"]], 1);
    class qA extends wA {
      constructor(t) {
        super(), this.type = BA.UNSPECIFIED, this.name = "", this.properties = {}, this.required = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.ToolSchema|1 type #0|2 name 9|3 properties 9,#1|4 required 9*", BA, bA];
      }
    }
    class bA extends wA {
      constructor(t) {
        super(), this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.SchemaProperty|1 type 9|2 description 9?"];
      }
    }
    class vA extends wA {
      constructor(t) {
        super(), this.linterErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.LoopOnLintsCapability|1 linter_errors #0*|2 custom_instructions 9?", gu];
      }
    }
    class kA extends wA {
      constructor(t) {
        super(), this.testNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.LoopOnTestsCapability|1 test_names 9*|2 custom_instructions 9?"];
      }
    }
    class PA extends wA {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.MegaPlannerCapability|1 custom_instructions 9?"];
      }
    }
    class IA extends wA {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.LoopOnCommandCapability|1 command 9|2 custom_instructions 9?|3 output 9?|4 exit_code 5?"];
      }
    }
    class TA extends wA {
      constructor(t) {
        super(), this.toolSchemas = [], this.relevantFiles = [], this.filesInContext = [], this.semanticSearchFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.ToolCallCapability|1 custom_instructions 9?|2 tool_schemas #0*|3 relevant_files 9*|4 files_in_context 9*|5 semantic_search_files 9*", qA];
      }
    }
    class xA extends wA {
      constructor(t) {
        super(), this.diffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.DiffReviewCapability|1 custom_instructions 9?|2 diffs #0*", EA];
      }
    }
    class EA extends wA {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.chunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff|1 relative_workspace_path 9|3 chunks #0*", RA];
      }
    }
    class RA extends wA {
      constructor(t) {
        super(), this.oldLines = [], this.newLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk|1 old_lines 9*|2 new_lines 9*|3 old_range #0|4 new_range #0", ja];
      }
    }
    class CA extends wA {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.DecomposerCapability|1 custom_instructions 9?"];
      }
    }
    class UA extends wA {
      constructor(t) {
        super(), this.potentialContextFiles = [], this.potentialContextCodeChunks = [], this.filesInContext = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.ContextPickingCapability|1 custom_instructions 9?|2 potential_context_files 9*|3 potential_context_code_chunks #0*|4 files_in_context 9*", Yu];
      }
    }
    class AA extends wA {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.EditTrailCapability|1 custom_instructions 9?"];
      }
    }
    class OA extends wA {
      constructor(t) {
        super(), this.additionalFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.AutoContextCapability|1 custom_instructions 9?|2 additional_files 9*"];
      }
    }
    class NA extends wA {
      constructor(t) {
        super(), this.attachedCodeChunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.ContextPlannerCapability|1 custom_instructions 9?|2 attached_code_chunks #0*", Yu];
      }
    }
    class MA extends wA {
      constructor(t) {
        super(), this.memory = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MA, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.RememberThisCapability|1 custom_instructions 9?|2 memory 9"];
      }
    }
    class $A extends wA {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $A().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $A().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $A().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($A, t, r);
      }
      static $() {
        return ["ComposerCapabilityRequest.CursorRulesCapability|1 custom_instructions 9?"];
      }
    }
    class DA extends wA {
      constructor(t) {
        super(), this.data = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext|27 slack_integration #0 data|28 github_pr #1 data|29 microsoft_teams_integration #2 data", FA, GA, LA];
      }
    }
    class FA extends wA {
      constructor(t) {
        super(), this.thread = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.SlackIntegrationContext|1 thread 9|2 channel_name 9?|3 channel_purpose 9?|4 channel_topic 9?|5 sender_name 9?|6 sender_id 9?|7 sender_type 9?|8 is_directly_addressed 8?"];
      }
    }
    class LA extends wA {
      constructor(t) {
        super(), this.thread = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.MicrosoftTeamsIntegrationContext|1 thread 9|2 channel_name 9?|3 team_name 9?|4 channel_description 9?|5 team_description 9?"];
      }
    }
    class GA extends wA {
      constructor(t) {
        super(), this.title = "", this.description = "", this.comments = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.GithubPRContext|1 title 9|2 description 9|3 comments 9|4 ci_failures 9?|5 code_tour_context #0|6 conflict_resolution #1", zA, KA];
      }
    }
    class zA extends wA {
      constructor(t) {
        super(), this.changeId = "", this.headSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.GithubPRContext.CodeTourContext|1 change_id 9|2 head_sha 9|3 current_revision_id 9?|4 visible_section_id 9?|5 visible_step_id 9?|6 path_scope_prefix 9?"];
      }
    }
    class KA extends wA {
      constructor(t) {
        super(), this.conflictedPaths = [], this.hunks = [], this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext|1 head_sha 9?|2 base_sha 9?|3 base_ref 9?|4 conflicted_paths 9*|5 gate_reason 9?|6 hunks #0*|7 files #1*", jA, VA];
      }
    }
    class jA extends wA {
      constructor(t) {
        super(), this.path = "", this.startLine = 0, this.outcome = "", this.needsPerson = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.HunkReport|1 path 9|2 start_line 13|3 outcome 9|4 kind 9?|5 needs_person 8"];
      }
    }
    class VA extends wA {
      constructor(t) {
        super(), this.path = "", this.content = "", this.fullyResolved = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VA, t, r);
      }
      static $() {
        return ["ComposerCapabilityContext.GithubPRContext.ConflictResolutionContext.ResolvedFile|1 path 9|2 content 9|3 fully_resolved 8"];
      }
    }
    class HA extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class WA extends HA {
      constructor(t) {
        super(), this.lints = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WA, t, r);
      }
      static $() {
        return ["GetLintsForChangeResponse|1 lints #0*", QA];
      }
    }
    class QA extends HA {
      constructor(t) {
        super(), this.message = "", this.severity = "", this.relativeWorkspacePath = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, this.quickFixes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QA, t, r);
      }
      static $() {
        return ["GetLintsForChangeResponse.Lint|1 message 9|2 severity 9|3 relative_workspace_path 9|4 start_line_number_one_indexed 5|5 start_column_one_indexed 5|6 end_line_number_inclusive_one_indexed 5|7 end_column_one_indexed 5|9 quick_fixes #0*", YA];
      }
    }
    class YA extends HA {
      constructor(t) {
        super(), this.message = "", this.kind = "", this.isPreferred = !1, this.edits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YA, t, r);
      }
      static $() {
        return ["GetLintsForChangeResponse.Lint.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", XA];
      }
    }
    class XA extends HA {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.text = "", this.startLineNumberOneIndexed = 0, this.startColumnOneIndexed = 0, this.endLineNumberInclusiveOneIndexed = 0, this.endColumnOneIndexed = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XA, t, r);
      }
      static $() {
        return ["GetLintsForChangeResponse.Lint.QuickFix.Edit|1 relative_workspace_path 9|2 text 9|3 start_line_number_one_indexed 5|4 start_column_one_indexed 5|5 end_line_number_inclusive_one_indexed 5|6 end_column_one_indexed 5"];
      }
    }
    const ZA = "aiserver.v1.";
    class tO extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return ZA;
      }
    }
    var rO = (0, u.QT)(a.proto3, ZA, "ChunkType", [[0, "UNSPECIFIED"], [1, "CODEBASE"], [2, "LONG_FILE"], [3, "DOCS"]], 1),
      eO = (0, u.QT)(a.proto3, ZA, "SubagentType", [[0, "UNSPECIFIED"], [1, "DEEP_SEARCH"], [2, "FIX_LINTS"], [3, "TASK"], [4, "SPEC"]], 1);
    class nO extends tO {
      constructor(t) {
        super(), this.requestId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nO, t, r);
      }
      static $() {
        return ["StreamReplayChatRequest|1 request_id 9|3 tokens_per_second 1?"];
      }
    }
    class sO extends tO {
      constructor(t) {
        super(), this.request = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequestWithTools|1 stream_unified_chat_request #0 request|2 client_side_tool_v2_result #1 request", TO, HT];
      }
    }
    class iO extends tO {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iO, t, r);
      }
      static $() {
        return ["UserRules|1 rules #0*", kN];
      }
    }
    class oO extends tO {
      constructor(t) {
        super(), this.padding = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oO, t, r);
      }
      static $() {
        return ["StreamStart|1 padding 9"];
      }
    }
    class aO extends tO {
      constructor(t) {
        super(), this.traceId = "", this.spanId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aO, t, r);
      }
      static $() {
        return ["SpanContext|1 trace_id 9|2 span_id 9|3 trace_flags 13?|4 trace_state 9?"];
      }
    }
    class uO extends tO {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, this.eventId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponseWithTools|1 client_side_tool_v2_call #0 response|2 stream_unified_chat_response #1 response|3 conversation_summary #2 response|4 user_rules #3 response|5 stream_start #4 response|6 tracing_context #5?|7 event_id 9", VT, FO, dO, iO, oO, aO];
      }
    }
    class cO extends tO {
      constructor(t) {
        super(), this.request = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequestWithToolsIdempotent|1 client_chunk #0 request|2 abort #1 request|3 close #1 request|4 idempotency_key 9?|5 seqno 13?", sO, a.Empty];
      }
    }
    class lO extends tO {
      constructor(t) {
        super(), this.message = "", this.isDegradedMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lO, t, r);
      }
      static $() {
        return ["WelcomeMessage|1 message 9|2 is_degraded_mode 8"];
      }
    }
    class mO extends tO {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponseWithToolsIdempotent|1 server_chunk #0 response|3 welcome_message #1 response|4 seqno_ack 13 response", uO, lO];
      }
    }
    class dO extends tO {
      constructor(t) {
        super(), this.summary = "", this.truncationLastBubbleIdInclusive = "", this.clientShouldStartSendingFromInclusiveBubbleId = "", this.previousConversationSummaryBubbleId = "", this.includesToolResults = !1, this.strategy = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dO, t, r);
      }
      static $() {
        return ["ConversationSummary|1 summary 9|2 truncation_last_bubble_id_inclusive 9|3 client_should_start_sending_from_inclusive_bubble_id 9|4 previous_conversation_summary_bubble_id 9|5 includes_tool_results 8|6 strategy 9"];
      }
    }
    class fO extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fO, t, r);
      }
      static $() {
        return ["ContextToRank|1 relative_workspace_path 9|2 contents 9|3 line_range #0?|4 code_block #1?", ja, Wa];
      }
    }