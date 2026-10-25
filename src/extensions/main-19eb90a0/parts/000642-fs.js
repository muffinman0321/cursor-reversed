class fs extends v {
        constructor(e) {
          super(), this.newPlan = "", this.finalTodos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fs, e, t);
        }
        static $() {
          return ["CreatePlanResult.Modified|1 new_plan 9|2 final_todos #0*", $n];
        }
      }
      class gs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gs, e, t);
        }
        static $() {
          return ["CreatePlanStream"];
        }
      }
      class ys extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ys, e, t);
        }
        static $() {
          return ["ReadProjectParams"];
        }
      }
      class ws extends v {
        constructor(e) {
          super(), this.plan = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ws, e, t);
        }
        static $() {
          return ["ReadProjectResult|1 plan 9"];
        }
      }
      class vs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vs, e, t);
        }
        static $() {
          return ["ReadProjectStream"];
        }
      }
      class _s extends v {
        constructor(e) {
          super(), this.oldString = "", this.newString = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_s, e, t);
        }
        static $() {
          return ["UpdateProjectStringReplacement|1 old_string 9|2 new_string 9"];
        }
      }
      class bs extends v {
        constructor(e) {
          super(), this.stringReplacements = [], this.summary = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bs, e, t);
        }
        static $() {
          return ["UpdateProjectParams|1 string_replacements #0*|2 summary 9", _s];
        }
      }
      class Ss extends v {
        constructor(e) {
          super(), this.success = !1, this.updatedPlan = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ss, e, t);
        }
        static $() {
          return ["UpdateProjectResult|1 success 8|2 updated_plan 9"];
        }
      }
      class ks extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ks, e, t);
        }
        static $() {
          return ["UpdateProjectStream"];
        }
      }
      class Is extends v {
        constructor(e) {
          super(), this.title = "", this.questions = [], this.runAsync = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Is, e, t);
        }
        static $() {
          return ["AskQuestionParams|1 title 9|2 questions #0*|3 run_async 8", xs];
        }
      }
      class xs extends v {
        constructor(e) {
          super(), this.id = "", this.prompt = "", this.options = [], this.allowMultiple = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xs, e, t);
        }
        static $() {
          return ["AskQuestionParams.Question|1 id 9|2 prompt 9|3 options #0*|4 allow_multiple 8", Es];
        }
      }
      class Es extends v {
        constructor(e) {
          super(), this.id = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Es, e, t);
        }
        static $() {
          return ["AskQuestionParams.Option|1 id 9|2 label 9"];
        }
      }
      class Cs extends v {
        constructor(e) {
          super(), this.answers = [], this.isAsync = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cs, e, t);
        }
        static $() {
          return ["AskQuestionResult|1 answers #0*|2 is_async 8", Ts];
        }
      }
      class Ts extends v {
        constructor(e) {
          super(), this.questionId = "", this.selectedOptionIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ts, e, t);
        }
        static $() {
          return ["AskQuestionResult.Answer|1 question_id 9|2 selected_option_ids 9*|3 freeform_text 9?"];
        }
      }
      class Ps extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ps, e, t);
        }
        static $() {
          return ["AskQuestionStream|1 params #0", Is];
        }
      }
      class As extends v {
        constructor(e) {
          super(), this.fromModeId = "", this.toModeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new As().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new As().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new As().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(As, e, t);
        }
        static $() {
          return ["SwitchModeParams|1 from_mode_id 9|2 to_mode_id 9|3 explanation 9?"];
        }
      }
      class Js extends v {
        constructor(e) {
          super(), this.fromModeId = "", this.toModeId = "", this.autoApproved = !1, this.userApproved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Js().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Js().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Js().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Js, e, t);
        }
        static $() {
          return ["SwitchModeResult|1 from_mode_id 9|2 to_mode_id 9|3 auto_approved 8|4 user_approved 8"];
        }
      }
      class Rs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rs, e, t);
        }
        static $() {
          return ["SwitchModeStream|1 params #0", As];
        }
      }
      class Bs extends v {
        constructor(e) {
          super(), this.actions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bs, e, t);
        }
        static $() {
          return ["ComputerUseParams|1 actions #0*", f.ho];
        }
      }
      class Ms extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ms, e, t);
        }
        static $() {
          return ["ComputerUseResult|1 success #0 result|2 error #1 result", f.Wd, f.Jb];
        }
      }
      class qs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qs, e, t);
        }
        static $() {
          return ["ComputerUseStream|1 params #0", Bs];
        }
      }
      class Os extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Os, e, t);
        }
        static $() {
          return ["WriteShellStdinStream|1 params #0", o.LL];
        }
      }
      class Ds extends v {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ds, e, t);
        }
        static $() {
          return ["WebFetchParams|1 url 9"];
        }
      }
      class Ns extends v {
        constructor(e) {
          super(), this.url = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ns, e, t);
        }
        static $() {
          return ["WebFetchResult|1 url 9|2 markdown 9?|3 error 9?"];
        }
      }
      class Us extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Us, e, t);
        }
        static $() {
          return ["WebFetchStream|1 params #0", Ds];
        }
      }
      class Fs extends v {
        constructor(e) {
          super(), this.summary = "", this.results = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fs, e, t);
        }
        static $() {
          return ["ReportBugfixResultsParams|1 summary 9|2 results #0*", g.Y6];
        }
      }
      class $s extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $s().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $s().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $s().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($s, e, t);
        }
        static $() {
          return ["ReportBugfixResultsResult|1 success #0 result|2 error #1 result", g.RH, g.q3];
        }
      }
      class Ls extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ls, e, t);
        }
        static $() {
          return ["ReportBugfixResultsStream|1 params #0", Fs];
        }
      }
      class js extends v {
        constructor(e) {
          super(), this.serverIdentifier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new js().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new js().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new js().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(js, e, t);
        }
        static $() {
          return ["McpAuthParams|1 server_identifier 9"];
        }
      }
      class Gs extends v {
        constructor(e) {
          super(), this.success = !1, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gs, e, t);
        }
        static $() {
          return ["McpAuthResult|1 success 8|2 message 9"];
        }
      }
      class zs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zs, e, t);
        }
        static $() {
          return ["McpAuthStream"];
        }
      }
      class Hs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hs, e, t);
        }
        static $() {
          return ["ConnectScmParams|1 github #0|2 provider 9?|3 provider_instance 9?|4 reconnect 8?|5 instance_host 9?", Ws];
        }
      }
      class Ws extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ws().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ws().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ws().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ws, e, t);
        }
        static $() {
          return ["ConnectScmGithub|1 repository #0|2 ghe_application 9?", Ks];
        }
      }
      class Ks extends v {
        constructor(e) {
          super(), this.owner = "", this.repo = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ks().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ks().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ks().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ks, e, t);
        }
        static $() {
          return ["ConnectScmGithubRepository|1 owner 9|2 repo 9"];
        }
      }
      class Vs extends v {
        constructor(e) {
          super(), this.success = !1, this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vs, e, t);
        }
        static $() {
          return ["ConnectScmResult|1 success 8|2 message 9"];
        }
      }
      class Ys extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ys().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ys().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ys().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ys, e, t);
        }
        static $() {
          return ["ConnectScmStream"];
        }
      }