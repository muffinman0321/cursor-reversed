12544(e, t, r) {
      "use strict";

      r.d(t, {
        HJ: () => _,
        Hq: () => w,
        L5: () => y,
        N9: () => p,
        Pw: () => d,
        S3: () => S,
        TN: () => h,
        Y: () => v,
        a3: () => k,
        bE: () => g,
        jh: () => u,
        od: () => b,
        vS: () => m,
        zJ: () => f
      });
      var n = r(13342),
        s = r(86209),
        o = r(11491),
        i = r(89582),
        a = r(8592);
      const c = "agent.v1.";
      class l extends a.HL {
        static get runtime() {
          return (0, a.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return c;
        }
      }
      var u = (0, a.QT)(n.proto3, c, "ForceBackgroundSubagentStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"]], 1);
      class d extends l {
        constructor(e) {
          super(), this.toolCallId = "", this.subagentType = "", this.modelId = "", this.prompt = "", this.readonly = !1, this.credentials = {
            case: void 0
          }, this.mode = o.FL.UNSPECIFIED, this.environment = o.dU.UNSPECIFIED, this.modelParameters = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["SubagentArgs|1 tool_call_id 9|2 subagent_type 9|3 model_id 9|4 prompt 9|5 readonly 8|6 resume_agent_id 9?|7 run_in_background 8?|8 continuation_config #0|9 parent_conversation_id 9?|10 api_key_credentials #1 credentials|11 azure_credentials #2 credentials|12 bedrock_credentials #3 credentials|13 interrupt 8?|14 mode #4|15 fork_agent_id 9?|16 root_parent_conversation_id 9?|17 selected_context #5?|18 direct_meta_parent_child_subagent 8?|19 environment #6|20 cloud_base_branch 9?|21 model_parameters #7*", p, s.G0, s.ih, s.R4, o.FL, i.xv, o.dU, s.SR];
        }
      }
      class p extends l {
        constructor(e) {
          super(), this.idleThreshold = 0, this.maxLoops = 0, this.nudgeMessage = "", this.escapeMessageTemplate = "", this.collectBackgroundChildren = !1, this.childrenCompletedMessageTemplate = "", this.continuationRoundDelayMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["ClientContinuationConfig|1 idle_threshold 5|2 max_loops 5|3 nudge_message 9|4 escape_message_template 9|5 collect_background_children 8|6 children_completed_message_template 9|7 continuation_round_delay_ms 5"];
        }
      }
      class m extends l {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["SubagentResult|1 success #0 result|2 error #1 result", _, b];
        }
      }
      class h extends l {
        constructor(e) {
          super(), this.agentId = "", this.timeoutMs = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["SubagentAwaitArgs|1 agent_id 9|2 timeout_ms 13"];
        }
      }
      class f extends l {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["SubagentAwaitResult|1 complete #0 result|2 still_running #1 result|3 not_found #2 result|4 error #3 result", g, y, w, v];
        }
      }
      class g extends l {
        constructor(e) {
          super(), this.agentId = "", this.toolCallCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["SubagentAwaitComplete|1 agent_id 9|2 transcript_path 9?|3 tool_call_count 5|4 final_message 9?"];
        }
      }
      class y extends l {
        constructor(e) {
          super(), this.agentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["SubagentAwaitStillRunning|1 agent_id 9|2 transcript_path 9?"];
        }
      }
      class w extends l {
        constructor(e) {
          super(), this.agentId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["SubagentAwaitNotFound|1 agent_id 9"];
        }
      }
      class v extends l {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["SubagentAwaitError|1 agent_id 9?|2 error 9"];
        }
      }
      class _ extends l {
        constructor(e) {
          super(), this.agentId = "", this.toolCallCount = 0, this.backgroundReason = o.qL.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["SubagentSuccess|1 agent_id 9|2 final_message 9?|3 tool_call_count 5|4 background_reason #0|5 transcript_path 9?", o.qL];
        }
      }
      class b extends l {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["SubagentError|1 agent_id 9?|2 error 9"];
        }
      }
      class S extends l {
        constructor(e) {
          super(), this.toolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["ForceBackgroundSubagentArgs|1 tool_call_id 9"];
        }
      }
      class k extends l {
        constructor(e) {
          super(), this.status = u.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["ForceBackgroundSubagentResult|1 status #0", u];
        }
      }
    },
    11491(e, t, r) {
      "use strict";

      r.d(t, {
        $j: () => f,
        Bk: () => I,
        FL: () => d,
        IR: () => y,
        U6: () => u,
        _L: () => p,
        _x: () => h,
        aF: () => g,
        b$: () => a,
        cl: () => k,
        cr: () => w,
        dU: () => c,
        iq: () => _,
        l0: () => b,
        p_: () => m,
        qL: () => l,
        sx: () => S,
        zn: () => v,
        zz: () => x
      });
      var n = r(13342),
        s = r(8592);
      const o = "agent.v1.";
      class i extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return o;
        }
      }
      var a = (0, s.QT)(n.proto3, o, "CustomSubagentPermissionMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "READONLY"], [3, "AGENT_ONLY"]], 1),
        c = (0, s.QT)(n.proto3, o, "SubagentExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1),
        l = (0, s.QT)(n.proto3, o, "SubagentBackgroundReason", [[0, "UNSPECIFIED"], [1, "AGENT_REQUEST"], [2, "USER_REQUEST"], [3, "QUEUED_FOLLOW_UP"]], 1),
        u = (0, s.QT)(n.proto3, o, "BackgroundTaskCompletionReason", [[0, "UNSPECIFIED"], [1, "TASK_FINISHED"], [2, "TASK_PROGRESS"], [3, "WORKER_REPARENTED"], [4, "WORKER_MESSAGE"], [5, "WORKER_NEEDS_ATTENTION"]], 1),
        d = (0, s.QT)(n.proto3, o, "TaskMode", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "PLAN"]], 1);
      class p extends i {
        constructor(e) {
          super(), this.type = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["SubagentType|1 unspecified #0 type|2 computer_use #1 type|3 custom #2 type|4 explore #3 type|5 media_review #4 type|6 bash #5 type|7 browser_use #6 type|8 shell #7 type|9 vm_setup_helper #8 type|10 debug #9 type|11 cursor_guide #10 type|12 watch_video #11 type", m, h, I, f, g, y, v, w, _, b, S, k];
        }
      }
      class m extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["SubagentTypeUnspecified"];
        }
      }
      class h extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["SubagentTypeComputerUse"];
        }
      }
      class f extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["SubagentTypeExplore"];
        }
      }
      class g extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["SubagentTypeMediaReview"];
        }
      }
      class y extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["SubagentTypeBash"];
        }
      }
      class w extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["SubagentTypeShell"];
        }
      }
      class v extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["SubagentTypeBrowserUse"];
        }
      }
      class _ extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["SubagentTypeVmSetupHelper"];
        }
      }
      class b extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new b().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new b().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new b().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(b, e, t);
        }
        static $() {
          return ["SubagentTypeDebug"];
        }
      }
      class S extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["SubagentTypeCursorGuide"];
        }
      }
      class k extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["SubagentTypeWatchVideo"];
        }
      }
      class I extends i {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new I().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new I().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new I().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(I, e, t);
        }
        static $() {
          return ["SubagentTypeCustom|1 name 9"];
        }
      }
      class x extends i {
        constructor(e) {
          super(), this.fullPath = "", this.name = "", this.description = "", this.tools = [], this.model = "", this.prompt = "", this.permissionMode = a.UNSPECIFIED, this.isBackground = !1, this.forceDefaultModel = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new x().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new x().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new x().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(x, e, t);
        }
        static $() {
          return ["CustomSubagent|1 full_path 9|2 name 9|3 description 9|4 tools 9*|5 model 9|6 prompt 9|7 permission_mode #0|8 is_background 8|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 force_default_model 8|14 source 9?", a];
        }
      }
    },
    70682(e, t, r) {
      "use strict";

      r.d(t, {
        Bx: () => i,
        Ci: () => u,
        Cs: () => d,
        Nc: () => p,
        RO: () => c,
        eU: () => l,
        l$: () => a,
        q5: () => h,
        rA: () => f,
        w$: () => m
      });
      var n = r(13342),
        s = r(8592);
      class o extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class i extends o {
        constructor(e) {
          super(), this.targetModeId = "", this.toolCallId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
        static $() {
          return ["SwitchModeArgs|1 target_mode_id 9|2 explanation 9?|3 tool_call_id 9"];
        }
      }
      class a extends o {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new a().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new a().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new a().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(a, e, t);
        }
        static $() {
          return ["SwitchModeResult|1 success #0 result|2 error #1 result|3 rejected #2 result", c, l, u];
        }
      }
      class c extends o {
        constructor(e) {
          super(), this.fromModeId = "", this.toModeId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["SwitchModeSuccess|1 from_mode_id 9|2 to_mode_id 9"];
        }
      }
      class l extends o {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l, e, t);
        }
        static $() {
          return ["SwitchModeError|1 error 9"];
        }
      }
      class u extends o {
        constructor(e) {
          super(), this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["SwitchModeRejected|1 reason 9"];
        }
      }
      class d extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["SwitchModeToolCall|1 args #0|2 result #1", i, a];
        }
      }
      class p extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["SwitchModeRequestQuery|1 args #0", i];
        }
      }
      class m extends o {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["SwitchModeRequestResponse|1 approved #0 result|2 rejected #1 result", h, f];
        }
      }
      class h extends o {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["SwitchModeRequestResponse.Approved"];
        }
      }
      class f extends o {
        constructor(e) {
          super(), this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["SwitchModeRequestResponse.Rejected|1 reason 9"];
        }
      }
    },
    38427(e, t, r) {
      "use strict";

      r.d(t, {
        $: () => i
      });
      var n = r(13342),
        s = r(8592);
      class o extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "agent.v1.";
        }
      }
      class i extends o {
        constructor(e) {
          super(), this.spec = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(i, e, t);
        }
        static $() {
          return ["SystemPromptSpec|1 replace 9 spec|2 append 9 spec"];
        }
      }
    },
    76222(e, t, r) {
      "use strict";

      r.d(t, {
        AJ: () => h,
        Pf: () => y,
        Py: () => g,
        U5: () => w,
        Vj: () => a,
        bk: () => l,
        fr: () => m,
        kW: () => c,
        n_: () => f,
        q8: () => p,
        w9: () => d,
        wb: () => u
      });
      var n = r(13342),
        s = r(8592);
      const o = "agent.v1.";
      class i extends s.HL {
        static get runtime() {
          return (0, s.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return o;
        }
      }
      var a = (0, s.QT)(n.proto3, o, "TodoStatus", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "IN_PROGRESS"], [3, "COMPLETED"], [4, "CANCELLED"]], 1);
      class c extends i {
        constructor(e) {
          super(), this.id = "", this.content = "", this.status = a.UNSPECIFIED, this.createdAt = n.protoInt64.zero, this.updatedAt = n.protoInt64.zero, this.dependencies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["TodoItem|1 id 9|2 content 9|3 status #0|4 created_at 3|5 updated_at 3|6 dependencies 9*", a];
        }
      }
      class l extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new l().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new l().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new l().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(l, e, t);
        }
        static $() {
          return ["UpdateTodosToolCall|1 args #0|2 result #1", u, d];
        }
      }
      class u extends i {
        constructor(e) {
          super(), this.todos = [], this.merge = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new u().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new u().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new u().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["UpdateTodosArgs|1 todos #0*|2 merge 8", c];
        }
      }
      class d extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new d().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new d().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new d().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["UpdateTodosResult|1 success #0 result|2 error #1 result", p, m];
        }
      }
      class p extends i {
        constructor(e) {
          super(), this.todos = [], this.totalCount = 0, this.wasMerge = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new p().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new p().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new p().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["UpdateTodosSuccess|1 todos #0*|2 total_count 5|3 was_merge 8", c];
        }
      }
      class m extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new m().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new m().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new m().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(m, e, t);
        }
        static $() {
          return ["UpdateTodosError|1 error 9"];
        }
      }
      class h extends i {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new h().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new h().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new h().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(h, e, t);
        }
        static $() {
          return ["ReadTodosToolCall|1 args #0|2 result #1", f, g];
        }
      }
      class f extends i {
        constructor(e) {
          super(), this.statusFilter = [], this.idFilter = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new f().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new f().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new f().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(f, e, t);
        }
        static $() {
          return ["ReadTodosArgs|1 status_filter #0*|2 id_filter 9*", a];
        }
      }
      class g extends i {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["ReadTodosResult|1 success #0 result|2 error #1 result", y, w];
        }
      }
      class y extends i {
        constructor(e) {
          super(), this.todos = [], this.totalCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["ReadTodosSuccess|1 todos #0*|2 total_count 5", c];
        }
      }
      class w extends i {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["ReadTodosError|1 error 9"];
        }
      }
    }