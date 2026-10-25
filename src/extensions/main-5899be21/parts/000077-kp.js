class kp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Pp extends kp {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pp, t, r);
      }
      static $() {
        return ["StartGrindPlanningArgs|1 explanation 9?|2 tool_call_id 9"];
      }
    }
    class Ip extends kp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ip().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ip().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ip().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ip, t, r);
      }
      static $() {
        return ["StartGrindPlanningResult|1 success #0 result|2 error #1 result", Tp, xp];
      }
    }
    class Tp extends kp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tp, t, r);
      }
      static $() {
        return ["StartGrindPlanningSuccess"];
      }
    }
    class xp extends kp {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xp, t, r);
      }
      static $() {
        return ["StartGrindPlanningError|1 error 9"];
      }
    }
    class Ep extends kp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ep().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ep().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ep().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ep, t, r);
      }
      static $() {
        return ["StartGrindPlanningToolCall|1 args #0|2 result #1", Pp, Ip];
      }
    }
    class Rp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Cp extends Rp {
      constructor(t) {
        super(), this.url = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cp, t, r);
      }
      static $() {
        return ["WebFetchArgs|1 url 9|2 tool_call_id 9"];
      }
    }
    class Up extends Rp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Up().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Up().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Up().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Up, t, r);
      }
      static $() {
        return ["WebFetchResult|1 success #0 result|2 error #1 result|3 rejected #2 result", Ap, Op, Np];
      }
    }
    class Ap extends Rp {
      constructor(t) {
        super(), this.url = "", this.markdown = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ap().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ap().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ap().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ap, t, r);
      }
      static $() {
        return ["WebFetchSuccess|1 url 9|2 markdown 9|3 output_location #0?", Mn];
      }
    }
    class Op extends Rp {
      constructor(t) {
        super(), this.url = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Op().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Op().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Op().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Op, t, r);
      }
      static $() {
        return ["WebFetchError|1 url 9|2 error 9"];
      }
    }
    class Np extends Rp {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Np().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Np().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Np().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Np, t, r);
      }
      static $() {
        return ["WebFetchRejected|1 reason 9"];
      }
    }
    class Mp extends Rp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mp, t, r);
      }
      static $() {
        return ["WebFetchToolCall|1 args #0|2 result #1", Cp, Up];
      }
    }
    class $p extends Rp {
      constructor(t) {
        super(), this.skipApproval = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $p().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $p().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $p().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($p, t, r);
      }
      static $() {
        return ["WebFetchRequestQuery|1 args #0|2 skip_approval 8|3 smart_mode_approval #1", Cp, $n];
      }
    }
    class Dp extends Rp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dp, t, r);
      }
      static $() {
        return ["WebFetchRequestResponse|1 approved #0 result|2 rejected #1 result", Fp, Lp];
      }
    }
    class Fp extends Rp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fp, t, r);
      }
      static $() {
        return ["WebFetchRequestResponse.Approved"];
      }
    }
    class Lp extends Rp {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Lp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Lp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Lp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Lp, t, r);
      }
      static $() {
        return ["WebFetchRequestResponse.Rejected|1 reason 9"];
      }
    }
    const Gp = "agent.v1.";
    class zp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Gp;
      }
    }
    var Kp = (0, u.QT)(a.proto3, Gp, "BugfixVerdict", [[0, "UNSPECIFIED"], [1, "FIXED"], [2, "FALSE_POSITIVE"], [3, "COULD_NOT_FIX"], [4, "RESOLVED_BY_OTHER_FIX"]], 1);
    class jp extends zp {
      constructor(t) {
        super(), this.bugId = "", this.bugTitle = "", this.verdict = Kp.UNSPECIFIED, this.explanation = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jp, t, r);
      }
      static $() {
        return ["BugfixResultItem|1 bug_id 9|2 bug_title 9|3 verdict #0|4 explanation 9|5 severity 9?", Kp];
      }
    }
    class Vp extends zp {
      constructor(t) {
        super(), this.summary = "", this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vp, t, r);
      }
      static $() {
        return ["ReportBugfixResultsArgs|1 summary 9|2 results #0*", jp];
      }
    }
    class Hp extends zp {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hp, t, r);
      }
      static $() {
        return ["ReportBugfixResultsSuccess|1 results #0*", jp];
      }
    }
    class Wp extends zp {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wp, t, r);
      }
      static $() {
        return ["ReportBugfixResultsError|1 error 9"];
      }
    }
    class Qp extends zp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qp, t, r);
      }
      static $() {
        return ["ReportBugfixResultsResult|1 success #0 result|2 error #1 result", Hp, Wp];
      }
    }
    class Yp extends zp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yp, t, r);
      }
      static $() {
        return ["ReportBugfixResultsToolCall|1 args #0|2 result #1", Vp, Qp];
      }
    }
    class Xp extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Zp extends Xp {
      constructor(t) {
        super(), this.filePaths = [], this.commitHashes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zp().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zp().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zp().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zp, t, r);
      }
      static $() {
        return ["AiAttributionArgs|5 file_paths 9*|2 start_line 5?|3 end_line 5?|6 commit_hashes 9*|7 output_mode 9?|9 max_commits 5?|10 include_line_ranges 8?"];
      }
    }
    class th extends Xp {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new th().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new th().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new th().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(th, t, r);
      }
      static $() {
        return ["AiAttributionResult|1 success #0 result|2 error #1 result", rh, eh];
      }
    }
    class rh extends Xp {
      constructor(t) {
        super(), this.attributionText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rh, t, r);
      }
      static $() {
        return ["AiAttributionSuccess|1 attribution_text 9|2 output_location #0?", Mn];
      }
    }
    class eh extends Xp {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eh, t, r);
      }
      static $() {
        return ["AiAttributionError|1 error 9"];
      }
    }
    class nh extends Xp {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nh, t, r);
      }
      static $() {
        return ["AiAttributionToolCall|1 args #0|2 result #1", Zp, th];
      }
    }
    const sh = "agent.v1.";
    class ih extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return sh;
      }
    }
    var oh = (0, u.QT)(a.proto3, sh, "MergePrMode", [[0, "UNSPECIFIED"], [1, "MERGE"], [2, "AUTO"], [3, "DISABLE_AUTO"]], 1),
      ah = (0, u.QT)(a.proto3, sh, "MergePrMethod", [[0, "UNSPECIFIED"], [1, "MERGE"], [2, "SQUASH"]], 1),
      uh = (0, u.QT)(a.proto3, sh, "PullRequestStatus", [[0, "UNSPECIFIED"], [1, "OPEN"], [2, "CLOSED"]], 1);
    class ch extends ih {
      constructor(t) {
        super(), this.toolCallId = "", this.action = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ch().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ch().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ch().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ch, t, r);
      }
      static $() {
        return ["PrManagementArgs|1 tool_call_id 9|2 create_pr #0 action|3 update_pr #1 action|4 post_comment #2 action|5 resolve_comment #3 action|6 get_ci_status #4 action|7 set_pr_status #5 action|8 merge_pr #6 action", lh, mh, dh, fh, ph, hh, gh];
      }
    }
    class lh extends ih {
      constructor(t) {
        super(), this.title = "", this.body = "", this.branchName = "", this.addLabels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lh, t, r);
      }
      static $() {
        return ["CreatePrAction|1 title 9|2 body 9|3 base_branch 9?|4 draft 8?|5 branch_name 9|6 add_labels 9*|7 repo_url 9?|8 skip_branch_prefix_check 8?|9 stack_on_pr_number 3?"];
      }
    }
    class mh extends ih {
      constructor(t) {
        super(), this.addLabels = [], this.removeLabels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mh, t, r);
      }
      static $() {
        return ["UpdatePrAction|1 pr_url 9?|2 title 9?|3 body 9?|4 base_branch 9?|5 branch_name 9?|6 add_labels 9*|7 remove_labels 9*|8 repo_url 9?|9 stack_on_pr_number 3?|10 clear_stack 8?|11 draft 8?"];
      }
    }
    class dh extends ih {
      constructor(t) {
        super(), this.body = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dh, t, r);
      }
      static $() {
        return ["PostCommentAction|1 pr_url 9?|2 branch_name 9?|3 body 9|4 repo_url 9?|5 in_reply_to 3?|6 path 9?|7 line 5?|8 start_line 5?|9 side 9?|10 reply_to_reference 9?"];
      }
    }
    class fh extends ih {
      constructor(t) {
        super(), this.commentId = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fh, t, r);
      }
      static $() {
        return ["ResolveCommentAction|1 pr_url 9?|2 branch_name 9?|3 comment_id 3|4 repo_url 9?|5 comment_reference 9?"];
      }
    }
    class ph extends ih {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ph().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ph().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ph().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ph, t, r);
      }
      static $() {
        return ["GetCiStatusAction|1 pr_url 9?|2 branch_name 9?|3 repo_url 9?"];
      }
    }
    class hh extends ih {
      constructor(t) {
        super(), this.status = uh.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hh, t, r);
      }
      static $() {
        return ["SetPrStatusAction|1 pr_url 9?|2 branch_name 9?|3 repo_url 9?|4 status #0", uh];
      }
    }
    class gh extends ih {
      constructor(t) {
        super(), this.mode = oh.UNSPECIFIED, this.method = ah.UNSPECIFIED, this.expectedMemberHeadShas = {}, this.downstack = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gh, t, r);
      }
      static $() {
        return ["MergePrAction|1 pr_url 9?|2 branch_name 9?|3 repo_url 9?|4 mode #0|5 method #1|6 expected_head_sha 9?|7 expected_member_head_shas 9,9|8 downstack 8", oh, ah];
      }
    }
    class _h extends ih {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _h().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _h().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _h().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_h, t, r);
      }
      static $() {
        return ["PrManagementResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 registered #3 result|5 needs_confirmation #4 result", yh, wh, Jh, Sh, Bh];
      }
    }
    class yh extends ih {
      constructor(t) {
        super(), this.prUrl = "", this.prNumber = 0, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yh, t, r);
      }
      static $() {
        return ["PrManagementSuccess|1 pr_url 9|2 pr_number 5|3 message 9"];
      }
    }
    class wh extends ih {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wh, t, r);
      }
      static $() {
        return ["PrManagementError|1 error 9"];
      }
    }
    class Jh extends ih {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jh, t, r);
      }
      static $() {
        return ["PrManagementRejected|1 reason 9"];
      }
    }
    class Sh extends ih {
      constructor(t) {
        super(), this.message = "", this.title = "", this.body = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sh, t, r);
      }
      static $() {
        return ["PrManagementRegistered|1 message 9|2 title 9|3 body 9|4 base_branch 9?|5 draft 8?|6 branch_name 9"];
      }
    }
    class Bh extends ih {
      constructor(t) {
        super(), this.message = "", this.discoveredPrUrl = "", this.discoveredPrNumber = 0, this.discoveredPrTitle = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bh, t, r);
      }
      static $() {
        return ["PrManagementNeedsConfirmation|1 message 9|2 discovered_pr_url 9|3 discovered_pr_number 5|4 discovered_pr_title 9|5 branch_name 9"];
      }
    }
    class qh extends ih {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qh, t, r);
      }
      static $() {
        return ["PrManagementToolCall|1 args #0|2 result #1", ch, _h];
      }
    }
    class bh extends ih {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bh, t, r);
      }
      static $() {
        return ["PrManagementRequestQuery|1 args #0", ch];
      }
    }
    class vh extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class kh extends vh {
      constructor(t) {
        super(), this.serverIdentifier = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kh, t, r);
      }
      static $() {
        return ["McpAuthArgs|1 server_identifier 9|2 tool_call_id 9"];
      }
    }
    class Ph extends vh {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ph().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ph().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ph().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ph, t, r);
      }
      static $() {
        return ["McpAuthResult|1 success #0 result|2 error #1 result|3 rejected #2 result", Ih, Th, xh];
      }
    }
    class Ih extends vh {
      constructor(t) {
        super(), this.serverIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ih().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ih().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ih().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ih, t, r);
      }
      static $() {
        return ["McpAuthSuccess|1 server_identifier 9"];
      }
    }
    class Th extends vh {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Th().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Th().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Th().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Th, t, r);
      }
      static $() {
        return ["McpAuthError|1 error 9"];
      }
    }
    class xh extends vh {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xh, t, r);
      }
      static $() {
        return ["McpAuthRejected|1 reason 9"];
      }
    }
    class Eh extends vh {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eh, t, r);
      }
      static $() {
        return ["McpAuthToolCall|1 args #0|2 result #1", kh, Ph];
      }
    }
    class Rh extends vh {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rh, t, r);
      }
      static $() {
        return ["McpAuthRequestQuery|1 args #0", kh];
      }
    }
    class Ch extends vh {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ch().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ch().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ch().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ch, t, r);
      }
      static $() {
        return ["McpAuthRequestResponse|1 approved #0 result|2 rejected #1 result", Uh, Ah];
      }
    }
    class Uh extends vh {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uh, t, r);
      }
      static $() {
        return ["McpAuthRequestResponse.Approved"];
      }
    }
    class Ah extends vh {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ah().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ah().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ah().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ah, t, r);
      }
      static $() {
        return ["McpAuthRequestResponse.Rejected|1 reason 9"];
      }
    }
    class Oh extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Nh extends Oh {
      constructor(t) {
        super(), this.taskId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Nh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Nh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Nh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Nh, t, r);
      }
      static $() {
        return ["AwaitArgs|1 task_id 9|2 block_until_ms 13?|3 regex 9?"];
      }
    }
    class Mh extends Oh {
      constructor(t) {
        super(), this.taskId = "", this.runtimeMs = a.protoInt64.zero, this.outputFilePath = "", this.outputLength = a.protoInt64.zero, this.regexRequested = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mh, t, r);
      }
      static $() {
        return ["AwaitTaskComplete|1 task_id 9|2 runtime_ms 4|3 output_file_path 9|4 output_length 4|5 regex_requested 8|6 regex_match 9?|7 exit_code 17?|8 wake_reason 9?"];
      }
    }
    class $h extends Oh {
      constructor(t) {
        super(), this.taskId = "", this.runtimeMs = a.protoInt64.zero, this.outputFilePath = "", this.outputLength = a.protoInt64.zero, this.regexRequested = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $h().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $h().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $h().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($h, t, r);
      }
      static $() {
        return ["AwaitTaskStillRunning|1 task_id 9|2 runtime_ms 4|3 output_file_path 9|4 output_length 4|5 regex_requested 8|6 regex_match 9?|7 wake_reason 9?"];
      }
    }
    class Dh extends Oh {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dh, t, r);
      }
      static $() {
        return ["AwaitError|1 error 9"];
      }
    }
    class Fh extends Oh {
      constructor(t) {
        super(), this.awaitResult = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fh().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fh().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fh().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fh, t, r);
      }
      static $() {
        return ["AwaitSuccess|1 complete #0 await_result|2 still_running #1 await_result", Mh, $h];
      }
    }