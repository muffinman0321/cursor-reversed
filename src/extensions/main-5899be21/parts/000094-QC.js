class QC extends UT {
      constructor(t) {
        super(), this.ids = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QC, t, r);
      }
      static $() {
        return ["AwaitTaskParams|1 ids 9*"];
      }
    }
    class YC extends UT {
      constructor(t) {
        super(), this.taskResults = [], this.missingTaskIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YC, t, r);
      }
      static $() {
        return ["AwaitTaskResult|1 task_results #0*|2 missing_task_ids 9*", XC];
      }
    }
    class XC extends UT {
      constructor(t) {
        super(), this.taskId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XC, t, r);
      }
      static $() {
        return ["AwaitTaskResult.TaskResultItem|1 task_id 9|2 result #0", EC];
      }
    }
    class ZC extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZC().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZC().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZC().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZC, t, r);
      }
      static $() {
        return ["AwaitTaskStream"];
      }
    }
    class tU extends UT {
      constructor(t) {
        super(), this.read = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tU, t, r);
      }
      static $() {
        return ["TodoReadParams|1 read 8"];
      }
    }
    class rU extends UT {
      constructor(t) {
        super(), this.content = "", this.status = "", this.id = "", this.dependencies = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rU, t, r);
      }
      static $() {
        return ["TodoItem|1 content 9|2 status 9|3 id 9|4 dependencies 9*"];
      }
    }
    class eU extends UT {
      constructor(t) {
        super(), this.todos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eU, t, r);
      }
      static $() {
        return ["TodoReadResult|1 todos #0*", rU];
      }
    }
    class nU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nU, t, r);
      }
      static $() {
        return ["TodoReadStream"];
      }
    }
    class sU extends UT {
      constructor(t) {
        super(), this.todos = [], this.merge = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sU, t, r);
      }
      static $() {
        return ["TodoWriteParams|1 todos #0*|2 merge 8", rU];
      }
    }
    class iU extends UT {
      constructor(t) {
        super(), this.success = !1, this.readyTaskIds = [], this.needsInProgressTodos = !1, this.finalTodos = [], this.initialTodos = [], this.wasMerge = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iU, t, r);
      }
      static $() {
        return ["TodoWriteResult|1 success 8|2 ready_task_ids 9*|3 needs_in_progress_todos 8|4 final_todos #0*|5 initial_todos #0*|6 was_merge 8", rU];
      }
    }
    class oU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oU, t, r);
      }
      static $() {
        return ["TodoWriteStream"];
      }
    }
    class aU extends UT {
      constructor(t) {
        super(), this.targetDirectory = "", this.ignoreGlobs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aU, t, r);
      }
      static $() {
        return ["ListDirV2Params|1 target_directory 9|2 ignore_globs 9*|3 should_enrich_terminal_metadata 8?"];
      }
    }
    class uU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uU, t, r);
      }
      static $() {
        return ["ListDirV2Result|1 directory_tree_root #0", cU];
      }
    }
    class cU extends UT {
      constructor(t) {
        super(), this.absPath = "", this.childrenDirs = [], this.childrenFiles = [], this.childrenWereProcessed = !1, this.fullSubtreeExtensionCounts = {}, this.numFiles = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cU, t, r);
      }
      static $() {
        return ["ListDirV2Result.DirectoryTreeNode|1 abs_path 9|2 children_dirs #0*|3 children_files #1*|4 children_were_processed 8|5 full_subtree_extension_counts 9,5|6 num_files 5", cU, lU];
      }
    }
    class lU extends UT {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lU, t, r);
      }
      static $() {
        return ["ListDirV2Result.DirectoryTreeNode.File|1 name 9|2 terminal_metadata #0?", no];
      }
    }
    class mU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mU, t, r);
      }
      static $() {
        return ["ListDirV2Stream"];
      }
    }
    class dU extends UT {
      constructor(t) {
        super(), this.targetFile = "", this.charsLimit = 0, this.effectiveUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dU, t, r);
      }
      static $() {
        return ["ReadFileV2Params|1 target_file 9|2 offset 5?|3 limit 5?|4 chars_limit 5|5 effective_uri 9|6 enable_line_numbers 8?"];
      }
    }
    class fU extends UT {
      constructor(t) {
        super(), this.numCharactersInRequestedRange = 0, this.matchingCursorRules = [], this.images = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fU, t, r);
      }
      static $() {
        return ["ReadFileV2Result|1 contents 9?|2 num_characters_in_requested_range 5|3 offset_is_bigger_than_number_of_lines_in_file 8?|4 total_lines_in_file 5?|5 matching_cursor_rules #0*|6 images #1*", yu, Lu];
      }
    }
    class pU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pU, t, r);
      }
      static $() {
        return ["ReadFileV2Stream|1 params #0?", dU];
      }
    }
    class hU extends UT {
      constructor(t) {
        super(), this.targetDirectory = "", this.globPattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hU, t, r);
      }
      static $() {
        return ["GlobFileSearchParams|1 target_directory 9|2 glob_pattern 9"];
      }
    }
    class gU extends UT {
      constructor(t) {
        super(), this.directories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gU, t, r);
      }
      static $() {
        return ["GlobFileSearchResult|1 directories #0*", yU];
      }
    }
    class _U extends UT {
      constructor(t) {
        super(), this.relPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _U().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _U().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _U().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_U, t, r);
      }
      static $() {
        return ["GlobFileSearchResult.File|1 rel_path 9"];
      }
    }
    class yU extends UT {
      constructor(t) {
        super(), this.absPath = "", this.files = [], this.totalFiles = 0, this.ripgrepTruncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yU, t, r);
      }
      static $() {
        return ["GlobFileSearchResult.Directory|1 abs_path 9|2 files #0*|3 total_files 5|4 ripgrep_truncated 8", _U];
      }
    }
    class wU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wU, t, r);
      }
      static $() {
        return ["GlobFileSearchStream"];
      }
    }
    class JU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JU, t, r);
      }
      static $() {
        return ["ListMcpResourcesStream"];
      }
    }
    class SU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SU, t, r);
      }
      static $() {
        return ["CallMcpToolStream"];
      }
    }
    class BU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BU, t, r);
      }
      static $() {
        return ["ReadMcpResourceStream"];
      }
    }
    class qU extends UT {
      constructor(t) {
        super(), this.id = "", this.title = "", this.description = "", this.instructions = "", this.prerequisites = [], this.subComposerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qU, t, r);
      }
      static $() {
        return ["Step|1 id 9|2 title 9|3 description 9|4 instructions 9|5 prerequisites 9*|6 sub_composer_id 9"];
      }
    }
    class bU extends UT {
      constructor(t) {
        super(), this.name = "", this.todos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bU, t, r);
      }
      static $() {
        return ["PlanPhase|1 name 9|2 todos #0*", rU];
      }
    }
    class vU extends UT {
      constructor(t) {
        super(), this.plan = "", this.title = "", this.summary = "", this.steps = [], this.oldStr = "", this.newStr = "", this.name = "", this.todos = [], this.overview = "", this.isSpec = !1, this.isProject = !1, this.phases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vU, t, r);
      }
      static $() {
        return ["CreatePlanParams|1 plan 9|2 title 9|3 summary 9|4 steps #0*|5 old_str 9|6 new_str 9|7 name 9|8 todos #1*|9 overview 9|10 is_spec 8|11 is_project 8|12 phases #2*", qU, rU, bU];
      }
    }
    class kU extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, this.planUri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kU, t, r);
      }
      static $() {
        return ["CreatePlanResult|1 accepted #0 result|2 rejected #1 result|3 modified #2 result|4 plan_uri 9", PU, IU, TU];
      }
    }
    class PU extends UT {
      constructor(t) {
        super(), this.finalTodos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PU, t, r);
      }
      static $() {
        return ["CreatePlanResult.Accepted|1 final_todos #0*", rU];
      }
    }
    class IU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IU, t, r);
      }
      static $() {
        return ["CreatePlanResult.Rejected"];
      }
    }
    class TU extends UT {
      constructor(t) {
        super(), this.newPlan = "", this.finalTodos = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TU, t, r);
      }
      static $() {
        return ["CreatePlanResult.Modified|1 new_plan 9|2 final_todos #0*", rU];
      }
    }
    class xU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xU, t, r);
      }
      static $() {
        return ["CreatePlanStream"];
      }
    }
    class EU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EU, t, r);
      }
      static $() {
        return ["ReadProjectParams"];
      }
    }
    class RU extends UT {
      constructor(t) {
        super(), this.plan = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RU, t, r);
      }
      static $() {
        return ["ReadProjectResult|1 plan 9"];
      }
    }
    class CU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CU, t, r);
      }
      static $() {
        return ["ReadProjectStream"];
      }
    }
    class UU extends UT {
      constructor(t) {
        super(), this.oldString = "", this.newString = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UU, t, r);
      }
      static $() {
        return ["UpdateProjectStringReplacement|1 old_string 9|2 new_string 9"];
      }
    }
    class AU extends UT {
      constructor(t) {
        super(), this.stringReplacements = [], this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AU, t, r);
      }
      static $() {
        return ["UpdateProjectParams|1 string_replacements #0*|2 summary 9", UU];
      }
    }
    class OU extends UT {
      constructor(t) {
        super(), this.success = !1, this.updatedPlan = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OU, t, r);
      }
      static $() {
        return ["UpdateProjectResult|1 success 8|2 updated_plan 9"];
      }
    }
    class NU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NU, t, r);
      }
      static $() {
        return ["UpdateProjectStream"];
      }
    }
    class MU extends UT {
      constructor(t) {
        super(), this.title = "", this.questions = [], this.runAsync = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MU, t, r);
      }
      static $() {
        return ["AskQuestionParams|1 title 9|2 questions #0*|3 run_async 8", $U];
      }
    }
    class $U extends UT {
      constructor(t) {
        super(), this.id = "", this.prompt = "", this.options = [], this.allowMultiple = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $U().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $U().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $U().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($U, t, r);
      }
      static $() {
        return ["AskQuestionParams.Question|1 id 9|2 prompt 9|3 options #0*|4 allow_multiple 8", DU];
      }
    }
    class DU extends UT {
      constructor(t) {
        super(), this.id = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DU, t, r);
      }
      static $() {
        return ["AskQuestionParams.Option|1 id 9|2 label 9"];
      }
    }
    class FU extends UT {
      constructor(t) {
        super(), this.answers = [], this.isAsync = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FU, t, r);
      }
      static $() {
        return ["AskQuestionResult|1 answers #0*|2 is_async 8", LU];
      }
    }
    class LU extends UT {
      constructor(t) {
        super(), this.questionId = "", this.selectedOptionIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LU, t, r);
      }
      static $() {
        return ["AskQuestionResult.Answer|1 question_id 9|2 selected_option_ids 9*|3 freeform_text 9?"];
      }
    }
    class GU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GU, t, r);
      }
      static $() {
        return ["AskQuestionStream|1 params #0", MU];
      }
    }
    class zU extends UT {
      constructor(t) {
        super(), this.fromModeId = "", this.toModeId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zU, t, r);
      }
      static $() {
        return ["SwitchModeParams|1 from_mode_id 9|2 to_mode_id 9|3 explanation 9?"];
      }
    }
    class KU extends UT {
      constructor(t) {
        super(), this.fromModeId = "", this.toModeId = "", this.autoApproved = !1, this.userApproved = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KU, t, r);
      }
      static $() {
        return ["SwitchModeResult|1 from_mode_id 9|2 to_mode_id 9|3 auto_approved 8|4 user_approved 8"];
      }
    }
    class jU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jU, t, r);
      }
      static $() {
        return ["SwitchModeStream|1 params #0", zU];
      }
    }
    class VU extends UT {
      constructor(t) {
        super(), this.actions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VU, t, r);
      }
      static $() {
        return ["ComputerUseParams|1 actions #0*", Of];
      }
    }
    class HU extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HU, t, r);
      }
      static $() {
        return ["ComputerUseResult|1 success #0 result|2 error #1 result", Wf, Qf];
      }
    }
    class WU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WU, t, r);
      }
      static $() {
        return ["ComputerUseStream|1 params #0", VU];
      }
    }
    class QU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QU, t, r);
      }
      static $() {
        return ["WriteShellStdinStream|1 params #0", np];
      }
    }
    class YU extends UT {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YU, t, r);
      }
      static $() {
        return ["WebFetchParams|1 url 9"];
      }
    }
    class XU extends UT {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XU, t, r);
      }
      static $() {
        return ["WebFetchResult|1 url 9|2 markdown 9?|3 error 9?"];
      }
    }
    class ZU extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZU().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZU().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZU().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZU, t, r);
      }
      static $() {
        return ["WebFetchStream|1 params #0", YU];
      }
    }
    class tA extends UT {
      constructor(t) {
        super(), this.summary = "", this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tA, t, r);
      }
      static $() {
        return ["ReportBugfixResultsParams|1 summary 9|2 results #0*", jp];
      }
    }
    class rA extends UT {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rA, t, r);
      }
      static $() {
        return ["ReportBugfixResultsResult|1 success #0 result|2 error #1 result", Hp, Wp];
      }
    }
    class eA extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eA, t, r);
      }
      static $() {
        return ["ReportBugfixResultsStream|1 params #0", tA];
      }
    }
    class nA extends UT {
      constructor(t) {
        super(), this.serverIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nA().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nA().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nA().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nA, t, r);
      }
      static $() {
        return ["McpAuthParams|1 server_identifier 9"];
      }
    }