class LL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LL, t, r);
      }
      static $() {
        return ["ContextIntent.CmdKCurrentFile"];
      }
    }
    class GL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GL, t, r);
      }
      static $() {
        return ["ContextIntent.CmdKQueryEtc"];
      }
    }
    class zL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zL, t, r);
      }
      static $() {
        return ["ContextIntent.CustomInstructions"];
      }
    }
    class KL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KL, t, r);
      }
      static $() {
        return ["ContextIntent.CmdKDefinitions"];
      }
    }
    class jL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jL, t, r);
      }
      static $() {
        return ["ContextIntent.ChatHistory"];
      }
    }
    class VL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VL, t, r);
      }
      static $() {
        return ["ContextIntent.DiffHistory"];
      }
    }
    class HL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HL, t, r);
      }
      static $() {
        return ["ContextIntent.TerminalCmdKDefaults"];
      }
    }
    class WL extends XF {
      constructor(t) {
        super(), this.instanceId = 0, this.activeForCmdK = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WL, t, r);
      }
      static $() {
        return ["ContextIntent.TerminalHistory|1 instance_id 5|2 active_for_cmd_k 8|3 use_active_instance_as_fallback 8?"];
      }
    }
    class QL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QL, t, r);
      }
      static $() {
        return ["ContextIntent.LspSubgraph"];
      }
    }
    class YL extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class XL extends YL {
      constructor(t) {
        super(), this.contextItems = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XL, t, r);
      }
      static $() {
        return ["RerankCmdKContextRequest|1 context_items #0*|3 legacy_context #1|2 cmd_k_options #2", ZF, dG, nG];
      }
    }
    class ZL extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZL, t, r);
      }
      static $() {
        return ["RerankCmdKContextResponse|1 context_status_update #0 response|2 missing_context_items #1 response|3 did_call 8?", tL, rL];
      }
    }
    class tG extends YL {
      constructor(t) {
        super(), this.contextItems = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tG, t, r);
      }
      static $() {
        return ["RerankTerminalCmdKContextRequest|1 context_items #0*|2 cmd_k_options #1", ZF, eG];
      }
    }
    class rG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rG, t, r);
      }
      static $() {
        return ["RerankTerminalCmdKContextResponse|1 context_status_update #0 response|2 missing_context_items #1 response", tL, rL];
      }
    }
    class eG extends YL {
      constructor(t) {
        super(), this.chatMode = !1, this.adaCmdKContext = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eG, t, r);
      }
      static $() {
        return ["TerminalCmdKOptions|3 model_details #0|1 chat_mode 8|2 ada_cmd_k_context 8|4 use_web 8?", cu];
      }
    }
    class nG extends YL {
      constructor(t) {
        super(), this.chatMode = !1, this.adaCmdKContext = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nG, t, r);
      }
      static $() {
        return ["CmdKOptions|3 model_details #0|1 chat_mode 8|2 ada_cmd_k_context 8|4 use_reranker 8?|5 use_web 8?|6 request_is_for_caching 8?", cu];
      }
    }
    class sG extends YL {
      constructor(t) {
        super(), this.originalLines = [], this.relativePath = "", this.extraContextAbove = [], this.extraContextBelow = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sG, t, r);
      }
      static $() {
        return ["CmdKUpcomingEdit|1 original_lines 9*|3 relative_path 9|4 extra_context_above 9*|5 extra_context_below 9*"];
      }
    }
    class iG extends YL {
      constructor(t) {
        super(), this.originalLines = [], this.newLines = [], this.relativePath = "", this.extraContextAbove = [], this.extraContextBelow = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iG, t, r);
      }
      static $() {
        return ["CmdKPreviousEdit|1 original_lines 9*|2 new_lines 9*|3 relative_path 9|4 extra_context_above 9*|5 extra_context_below 9*"];
      }
    }
    class oG extends YL {
      constructor(t) {
        super(), this.contextItems = [], this.sessionId = "", this.previousEdits = [], this.upcomingEdits = [], this.images = [], this.links = [], this.diffHistory = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oG, t, r);
      }
      static $() {
        return ["StreamHypermodeRequest|1 context_items #0*|2 cmd_k_options #1|4 cmd_k_debug_info #2|6 session_id 9|5 legacy_context #3|7 previous_edit #4?|8 previous_edits #4*|12 upcoming_edits #5*|9 use_big_cmdk_for_multi_file_edit 8?|10 images #6*|11 links #7*|13 diff_history #8*|14 hyper_model 9?|15 timing_info #9?", ZF, nG, Fa, dG, iG, sG, Lu, Vu, x$, lG];
      }
    }
    class aG extends YL {
      constructor(t) {
        super(), this.contextItems = [], this.sessionId = "", this.previousEdits = [], this.upcomingEdits = [], this.images = [], this.links = [], this.diffHistory = [], this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aG, t, r);
      }
      static $() {
        return ["StreamCmdKRequest|1 context_items #0*|2 cmd_k_options #1|4 cmd_k_debug_info #2|6 session_id 9|5 legacy_context #3|7 previous_edit #4?|8 previous_edits #4*|12 upcoming_edits #5*|9 use_big_cmdk_for_multi_file_edit 8?|10 images #6*|11 links #7*|13 diff_history #8*|14 diff_to_base_branch #9?|15 timing_info #10?|16 rules #11*", ZF, nG, Fa, dG, iG, sG, Lu, Vu, x$, uG, lG, yu];
      }
    }
    class uG extends YL {
      constructor(t) {
        super(), this.fileDiffs = [], this.commits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uG, t, r);
      }
      static $() {
        return ["StreamCmdKRequest.BranchDiff|1 file_diffs #0*|2 commits #1*", cG, DN];
      }
    }
    class cG extends YL {
      constructor(t) {
        super(), this.fileName = "", this.diff = "", this.tooBig = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cG, t, r);
      }
      static $() {
        return ["StreamCmdKRequest.BranchDiff.FileDiff|1 file_name 9|2 diff 9|3 too_big 8"];
      }
    }
    class lG extends YL {
      constructor(t) {
        super(), this.userInputTime = 0, this.streamCmdkTime = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lG, t, r);
      }
      static $() {
        return ["TimingInfo|1 user_input_time 1|2 stream_cmdk_time 1"];
      }
    }
    class mG extends YL {
      constructor(t) {
        super(), this.contextItems = [], this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mG, t, r);
      }
      static $() {
        return ["StreamTerminalCmdKRequest|1 context_items #0*|2 cmd_k_options #1|6 session_id 9|5 legacy_context #2", ZF, eG, dG];
      }
    }
    class dG extends YL {
      constructor(t) {
        super(), this.promptCodeBlocks = [], this.documentationIdentifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dG, t, r);
      }
      static $() {
        return ["CmdKLegacyContext|4 explicit_context #0|12 prompt_code_blocks #1*|10 documentation_identifiers 9*", wu, Wa];
      }
    }
    class fG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fG, t, r);
      }
      static $() {
        return ["StreamCmdKResponseContextWrapped|1 real_response #0 response|2 context_status_update #1 response|3 missing_context_items #2 response", wG, tL, rL];
      }
    }
    class pG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pG, t, r);
      }
      static $() {
        return ["StreamTerminalCmdKResponseContextWrapped|1 real_response #0 response|2 context_status_update #1 response|3 missing_context_items #2 response", hG, tL, rL];
      }
    }
    class hG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hG, t, r);
      }
      static $() {
        return ["StreamTerminalCmdKResponse|1 terminal_command #0 response|4 chat #1 response|5 status_update #2 response", gG, _G, yG];
      }
    }
    class gG extends YL {
      constructor(t) {
        super(), this.partialCommand = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gG, t, r);
      }
      static $() {
        return ["StreamTerminalCmdKResponse.TerminalCommand|1 partial_command 9"];
      }
    }
    class _G extends YL {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _G().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _G().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _G().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_G, t, r);
      }
      static $() {
        return ["StreamTerminalCmdKResponse.Chat|1 text 9"];
      }
    }
    class yG extends YL {
      constructor(t) {
        super(), this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yG, t, r);
      }
      static $() {
        return ["StreamTerminalCmdKResponse.StatusUpdate|1 messages 9*"];
      }
    }
    class wG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wG, t, r);
      }
      static $() {
        return ["StreamCmdKResponse|1 edit_start #0 response|2 edit_stream #1 response|3 edit_end #2 response|4 chat #3 response|5 status_update #4 response", JG, SG, BG, qG, bG];
      }
    }
    class JG extends YL {
      constructor(t) {
        super(), this.startLineNumber = 0, this.editId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JG, t, r);
      }
      static $() {
        return ["StreamCmdKResponse.EditStart|1 start_line_number 5|2 edit_id 5|3 max_end_line_number_exclusive 5?|4 file_path 9?"];
      }
    }
    class SG extends YL {
      constructor(t) {
        super(), this.text = "", this.editId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SG, t, r);
      }
      static $() {
        return ["StreamCmdKResponse.EditStream|1 text 9|2 edit_id 5|3 file_path 9?"];
      }
    }
    class BG extends YL {
      constructor(t) {
        super(), this.endLineNumberExclusive = 0, this.editId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BG, t, r);
      }
      static $() {
        return ["StreamCmdKResponse.EditEnd|1 end_line_number_exclusive 5|2 edit_id 5|3 file_path 9?"];
      }
    }
    class qG extends YL {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qG, t, r);
      }
      static $() {
        return ["StreamCmdKResponse.Chat|1 text 9"];
      }
    }
    class bG extends YL {
      constructor(t) {
        super(), this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bG, t, r);
      }
      static $() {
        return ["StreamCmdKResponse.StatusUpdate|1 messages 9*"];
      }
    }
    class vG extends YL {
      constructor(t) {
        super(), this.codeBlocks = [], this.contextItems = [], this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vG, t, r);
      }
      static $() {
        return ["GetRelevantChunksRequest|1 code_blocks #0*|2 cmd_k_options #1|3 context_items #2*|4 session_id 9|5 legacy_context #3", Wa, nG, ZF, dG];
      }
    }
    class kG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kG, t, r);
      }
      static $() {
        return ["StreamGetRelevantChunksResponseContextWrapped|1 real_response #0 response", PG];
      }
    }
    class PG extends YL {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PG, t, r);
      }
      static $() {
        return ["GetRelevantChunksResponse|1 code_blocks #0 response|2 chain_of_thought_stream #1 response", TG, IG];
      }
    }
    class IG extends YL {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IG, t, r);
      }
      static $() {
        return ["GetRelevantChunksResponse.ChainOfThoughtStream|1 text 9"];
      }
    }
    class TG extends YL {
      constructor(t) {
        super(), this.codeBlocks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TG, t, r);
      }
      static $() {
        return ["GetRelevantChunksResponse.CodeBlocks|1 code_blocks #0*", Wa];
      }
    }
    class xG extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class EG extends xG {
      constructor(t) {
        super(), this.scope = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EG, t, r);
      }
      static $() {
        return ["CloudAgentRequestScope|1 personal #0 scope|2 team_id 5 scope", RG];
      }
    }
    class RG extends xG {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RG, t, r);
      }
      static $() {
        return ["CloudAgentPersonalScope"];
      }
    }
    const CG = "aiserver.v1.";
    u.HL;
    a.proto3;
    var UG = (0, u.QT)(a.proto3, CG, "FastApplySource", [[0, "UNSPECIFIED"], [1, "COMPOSER"], [2, "CLICKED_APPLY"], [3, "CACHED_APPLY"], [4, "COMPOSER_AGENT"]], 1);
    const AG = "aiserver.v1.";
    class OG extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return AG;
      }
    }
    var NG = (0, u.QT)(a.proto3, AG, "LintDiscriminator", [[0, "UNSPECIFIED"], [1, "SPECIFIC_RULES"], [2, "COMPILE_ERRORS"], [3, "CHANGE_BEHAVIOR"], [5, "RELEVANCE"], [6, "USER_AWARENESS"], [7, "CORRECTNESS"], [8, "CHUNKING"], [9, "TYPO"], [10, "CONFIDENCE"], [11, "DISMISSED_BUGS"]], 1),
      MG = (0, u.QT)(a.proto3, AG, "LintGenerator", [[0, "UNSPECIFIED"], [1, "NAIVE"], [2, "COMMENT_PIPELINE"], [3, "SIMPLE_BUG"], [4, "SIMPLE_LINT_RULES"]], 1);
    class $G extends OG {
      constructor(t) {
        super(), this.discriminator = NG.UNSPECIFIED, this.allow = !1, this.reasoning = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $G().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $G().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $G().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($G, t, r);
      }
      static $() {
        return ["LintDiscriminatorResult|1 discriminator #0|2 allow 8|3 reasoning 9", NG];
      }
    }
    class DG extends OG {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.uuid = "", this.message = "", this.replaceText = "", this.replaceInitialText = "", this.reevaluateInitialText = "", this.generator = MG.UNSPECIFIED, this.discriminatorResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DG, t, r);
      }
      static $() {
        return ["AiLintBug|1 relative_workspace_path 9|8 uuid 9|2 message 9|3 replace_range #0|4 replace_text 9|5 replace_initial_text 9|6 reevaluate_range #0|7 reevaluate_initial_text 9|9 generator #1|10 discriminator_results #2*|11 logprobs_payload #3", Da, MG, $G, FG];
      }
    }
    class FG extends OG {
      constructor(t) {
        super(), this.chunk = "", this.problematicLine = "", this.startCol = 0, this.endCol = 0, this.mostLikelyReplace = "", this.lineChunkIndexZeroBased = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FG, t, r);
      }
      static $() {
        return ["LogprobsLintPayload|1 chunk 9|2 problematic_line 9|3 start_col 5|4 end_col 5|5 most_likely_replace 9|6 line_chunk_index_zero_based 5"];
      }
    }
    class LG extends OG {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LG, t, r);
      }
      static $() {
        return ["AiLintRule|1 text 9"];
      }
    }
    class GG extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class zG extends GG {
      constructor(t) {
        super(), this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zG, t, r);
      }
      static $() {
        return ["ContextAST|1 files #0*", KG];
      }
    }
    class KG extends GG {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.nodes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KG, t, r);
      }
      static $() {
        return ["ContainerTree|1 relative_workspace_path 9|2 nodes #0*", jG];
      }
    }
    class jG extends GG {
      constructor(t) {
        super(), this.node = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jG, t, r);
      }
      static $() {
        return ["ContainerTreeNode|1 container #0 node|2 blob #1 node|3 symbol #2 node", HG, WG, VG];
      }
    }
    class VG extends GG {
      constructor(t) {
        super(), this.docString = "", this.value = "", this.references = [], this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VG, t, r);
      }
      static $() {
        return ["ContainerTreeNode.Symbol|1 doc_string 9|2 value 9|6 references #0*|7 score 1", QG];
      }
    }
    class HG extends GG {
      constructor(t) {
        super(), this.docString = "", this.header = "", this.trailer = "", this.children = [], this.references = [], this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HG, t, r);
      }
      static $() {
        return ["ContainerTreeNode.Container|1 doc_string 9|2 header 9|3 trailer 9|5 children #0*|6 references #1*|7 score 1", jG, QG];
      }
    }
    class WG extends GG {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WG, t, r);
      }
      static $() {
        return ["ContainerTreeNode.Blob|1 value 9?"];
      }
    }
    class QG extends GG {
      constructor(t) {
        super(), this.value = "", this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QG().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QG().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QG().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QG, t, r);
      }
      static $() {
        return ["ContainerTreeNode.Reference|1 value 9|2 relative_workspace_path 9"];
      }
    }
    const YG = "aiserver.v1.";
    class XG extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return YG;
      }
    }
    var ZG = (0, u.QT)(a.proto3, YG, "UsageEventKind", [[0, "UNSPECIFIED"], [1, "USAGE_BASED"], [2, "USER_API_KEY"], [3, "INCLUDED_IN_PRO"], [4, "INCLUDED_IN_BUSINESS"], [5, "ERRORED_NOT_CHARGED"], [6, "ABORTED_NOT_CHARGED"], [7, "CUSTOM_SUBSCRIPTION"], [8, "INCLUDED_IN_PRO_PLUS"], [9, "INCLUDED_IN_ULTRA"], [10, "FREE_CREDIT"]], 1);
    class tz extends XG {
      constructor(t) {
        super(), this.modelId = "", this.maxMode = !1, this.parameters = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tz().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tz().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tz().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tz, t, r);
      }
      static $() {
        return ["ModelSelectionSnapshot|1 model_id 9|2 max_mode 8|3 parameters #0*", rz];
      }
    }