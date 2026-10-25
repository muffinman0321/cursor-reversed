class By extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Sy;
      }
    }
    var qy = (0, u.QT)(a.proto3, Sy, "ConversationSearchSource", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD_CACHE"]], 1);
    class by extends By {
      constructor(t) {
        super(), this.query = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new by().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new by().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new by().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(by, t, r);
      }
      static $() {
        return ["ConversationSearchArgs|1 query 9|2 tool_call_id 9|3 limit 5?"];
      }
    }
    class vy extends By {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vy, t, r);
      }
      static $() {
        return ["ConversationSearchResult|1 success #0 result|2 error #1 result", ky, Iy];
      }
    }
    class ky extends By {
      constructor(t) {
        super(), this.hits = [], this.truncated = !1, this.partial = !1, this.rebuilding = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ky().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ky().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ky().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ky, t, r);
      }
      static $() {
        return ["ConversationSearchSuccess|1 hits #0*|2 truncated 8|3 partial 8|4 rebuilding 8", Py];
      }
    }
    class Py extends By {
      constructor(t) {
        super(), this.conversationId = "", this.title = "", this.source = qy.UNSPECIFIED, this.updatedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Py().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Py().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Py().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Py, t, r);
      }
      static $() {
        return ["ConversationSearchHit|1 conversation_id 9|2 title 9|3 source #0|4 updated_at_ms 3|5 snippet 9?", qy];
      }
    }
    class Iy extends By {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iy, t, r);
      }
      static $() {
        return ["ConversationSearchError|1 error 9"];
      }
    }
    class Ty extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class xy extends Ty {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xy, t, r);
      }
      static $() {
        return ["SearchConversationsToolCall|1 args #0|2 result #1", by, vy];
      }
    }
    const Ey = "agent.v1.";
    class Ry extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Ey;
      }
    }
    var Cy = (0, u.QT)(a.proto3, Ey, "GoalStatus", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PAUSED"], [3, "COMPLETE"], [4, "CLEARED"]], 1);
    class Uy extends Ry {
      constructor(t) {
        super(), this.objective = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uy, t, r);
      }
      static $() {
        return ["CreateGoalArgs|1 objective 9"];
      }
    }
    class Ay extends Ry {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ay().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ay().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ay().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ay, t, r);
      }
      static $() {
        return ["CreateGoalSuccess"];
      }
    }
    class Oy extends Ry {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oy, t, r);
      }
      static $() {
        return ["GoalError|1 error 9"];
      }
    }
    class Ny extends Ry {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ny().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ny().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ny().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ny, t, r);
      }
      static $() {
        return ["CreateGoalResult|1 success #0 result|2 error #1 result", Ay, Oy];
      }
    }
    class My extends Ry {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new My().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new My().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new My().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(My, t, r);
      }
      static $() {
        return ["CreateGoalToolCall|1 args #0|2 result #1", Uy, Ny];
      }
    }
    class $y extends Ry {
      constructor(t) {
        super(), this.status = Cy.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $y().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $y().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $y().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($y, t, r);
      }
      static $() {
        return ["UpdateGoalArgs|1 status #0", Cy];
      }
    }
    class Dy extends Ry {
      constructor(t) {
        super(), this.status = Cy.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Dy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Dy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Dy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Dy, t, r);
      }
      static $() {
        return ["UpdateGoalSuccess|1 status #0", Cy];
      }
    }
    class Fy extends Ry {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fy, t, r);
      }
      static $() {
        return ["UpdateGoalResult|1 success #0 result|2 error #1 result", Dy, Oy];
      }
    }
    class Ly extends Ry {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ly().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ly().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ly().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ly, t, r);
      }
      static $() {
        return ["UpdateGoalToolCall|1 args #0|2 result #1", $y, Fy];
      }
    }
    const Gy = "agent.v1.";
    class zy extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Gy;
      }
    }
    var Ky = (0, u.QT)(a.proto3, Gy, "CreateAgentPlacementApprovalState", [[0, "UNSPECIFIED"], [1, "REQUIRED"], [2, "DENIED"]], 1);
    class jy extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.agentIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jy, t, r);
      }
      static $() {
        return ["GetAgentStatusArgs|1 tool_call_id 9|2 agent_ids 9*"];
      }
    }
    class Vy extends zy {
      constructor(t) {
        super(), this.bcId = "", this.name = "", this.lifecycle = "", this.turnInFlight = !1, this.lastTerminalTurnStatus = "", this.prUrl = "", this.lastActivityAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vy, t, r);
      }
      static $() {
        return ["GetAgentStatusWorker|1 bc_id 9|2 name 9|3 lifecycle 9|4 turn_in_flight 8|5 last_terminal_turn_status 9|6 pr_url 9|7 last_activity_at_ms 4"];
      }
    }
    class Hy extends zy {
      constructor(t) {
        super(), this.workers = [], this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hy, t, r);
      }
      static $() {
        return ["GetAgentStatusSuccess|1 workers #0*|2 message 9", Vy];
      }
    }
    class Wy extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wy, t, r);
      }
      static $() {
        return ["GetAgentStatusError|1 error 9"];
      }
    }
    class Qy extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qy, t, r);
      }
      static $() {
        return ["GetAgentStatusResult|1 success #0 result|2 error #1 result", Hy, Wy];
      }
    }
    class Yy extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Yy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Yy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Yy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Yy, t, r);
      }
      static $() {
        return ["GetAgentStatusToolCall|1 args #0|2 result #1", jy, Qy];
      }
    }
    class Xy extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.agentId = "", this.message = "", this.delivery = "", this.title = "", this.trackedTaskKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xy, t, r);
      }
      static $() {
        return ["SendToAgentArgs|1 tool_call_id 9|2 agent_id 9|3 message 9|4 delivery 9|5 title 9|6 model 9?|7 tracked_task_keys 9*"];
      }
    }
    class Zy extends zy {
      constructor(t) {
        super(), this.workerBcId = "", this.deliveredAs = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zy().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zy().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zy().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zy, t, r);
      }
      static $() {
        return ["SendToAgentSuccess|1 worker_bc_id 9|2 delivered_as 9|3 message 9|4 recipient #0?", tw];
      }
    }
    class tw extends zy {
      constructor(t) {
        super(), this.kind = rw.UNSPECIFIED, this.id = "", this.displayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tw, t, r);
      }
      static $() {
        return ["SendToAgentRecipient|1 kind #0|2 id 9|3 display_name 9", rw];
      }
    }
    var rw = (0, u.QT)(a.proto3, Gy, "SendToAgentRecipient.Kind", [[0, "UNSPECIFIED"], [1, "MAIN_BOT"]], 1);
    class ew extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ew().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ew().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ew().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ew, t, r);
      }
      static $() {
        return ["SendToAgentError|1 error 9"];
      }
    }
    class nw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nw, t, r);
      }
      static $() {
        return ["SendToAgentResult|1 success #0 result|2 error #1 result", Zy, ew];
      }
    }
    class sw extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sw, t, r);
      }
      static $() {
        return ["SendToAgentToolCall|1 args #0|2 result #1", Xy, nw];
      }
    }
    class iw extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.agentId = "", this.mode = "", this.maxTurns = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iw, t, r);
      }
      static $() {
        return ["ReadAgentTranscriptArgs|1 tool_call_id 9|2 agent_id 9|3 mode 9|4 max_turns 13"];
      }
    }
    class ow extends zy {
      constructor(t) {
        super(), this.transcript = "", this.truncated = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ow().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ow().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ow().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ow, t, r);
      }
      static $() {
        return ["ReadAgentTranscriptSuccess|1 transcript 9|2 truncated 8"];
      }
    }
    class aw extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aw, t, r);
      }
      static $() {
        return ["ReadAgentTranscriptError|1 error 9"];
      }
    }
    class uw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uw, t, r);
      }
      static $() {
        return ["ReadAgentTranscriptResult|1 success #0 result|2 error #1 result", ow, aw];
      }
    }
    class cw extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cw, t, r);
      }
      static $() {
        return ["ReadAgentTranscriptToolCall|1 args #0|2 result #1", iw, uw];
      }
    }
    class lw extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.prompt = "", this.labels = {}, this.trackedTaskKeys = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lw, t, r);
      }
      static $() {
        return ["CreateAgentArgs|1 tool_call_id 9|2 prompt 9|3 name 9?|4 model 9?|5 base_branch 9?|6 machine_type 9?|7 worker_id 9?|8 pool 9?|9 labels 9,9|10 environment_build_id 9?|11 environment_id 9?|12 repo_url 9?|13 tracked_task_keys 9*"];
      }
    }
    class mw extends zy {
      constructor(t) {
        super(), this.agentId = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mw, t, r);
      }
      static $() {
        return ["CreateAgentSuccess|1 agent_id 9|2 message 9"];
      }
    }
    class dw extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dw, t, r);
      }
      static $() {
        return ["CreateAgentError|1 error 9|2 placement_approval_state #0?", Ky];
      }
    }
    class fw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fw, t, r);
      }
      static $() {
        return ["CreateAgentResult|1 success #0 result|2 error #1 result", mw, dw];
      }
    }
    class pw extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pw, t, r);
      }
      static $() {
        return ["CreateAgentToolCall|1 args #0|2 result #1", lw, fw];
      }
    }
    class hw extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hw, t, r);
      }
      static $() {
        return ["StopAgentArgs|1 tool_call_id 9|2 agent_id 9"];
      }
    }
    class gw extends zy {
      constructor(t) {
        super(), this.workerBcId = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gw, t, r);
      }
      static $() {
        return ["StopAgentSuccess|1 worker_bc_id 9|2 message 9"];
      }
    }
    class _w extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _w().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _w().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _w().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_w, t, r);
      }
      static $() {
        return ["StopAgentError|1 error 9"];
      }
    }
    class yw extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yw, t, r);
      }
      static $() {
        return ["StopAgentResult|1 success #0 result|2 error #1 result", gw, _w];
      }
    }
    class ww extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ww().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ww().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ww().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ww, t, r);
      }
      static $() {
        return ["StopAgentToolCall|1 args #0|2 result #1", hw, yw];
      }
    }
    class Jw extends zy {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jw, t, r);
      }
      static $() {
        return ["TrackedTaskDocumentInput|1 path 9|2 label 9?"];
      }
    }
    class Sw extends zy {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sw, t, r);
      }
      static $() {
        return ["TrackedTaskUrlInput|1 url 9|2 label 9?"];
      }
    }
    class Bw extends zy {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bw, t, r);
      }
      static $() {
        return ["TrackedTaskLinkInput|1 agent_id 9 target|2 pr_url 9 target|3 document #0 target|4 url #1 target", Jw, Sw];
      }
    }
    class qw extends zy {
      constructor(t) {
        super(), this.url = "", this.openedByAgentId = "", this.countsForCompletion = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qw, t, r);
      }
      static $() {
        return ["TrackedTaskPrLinkView|1 url 9|2 opened_by_agent_id 9|3 counts_for_completion 8"];
      }
    }
    class bw extends zy {
      constructor(t) {
        super(), this.target = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bw, t, r);
      }
      static $() {
        return ["TrackedTaskLinkView|1 agent_id 9 target|2 pr #0 target|3 document #1 target|4 url #2 target", qw, Jw, Sw];
      }
    }
    class vw extends zy {
      constructor(t) {
        super(), this.key = "", this.title = "", this.statusId = "", this.statusLabel = "", this.owner = "", this.parentKey = "", this.links = [], this.updatedAtMs = a.protoInt64.zero, this.ownerSessionId = "", this.version = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vw, t, r);
      }
      static $() {
        return ["TrackedTaskView|1 key 9|2 title 9|3 status_id 9|4 status_label 9|5 owner 9|6 parent_key 9|7 links #0*|8 updated_at_ms 4|9 owner_session_id 9|10 version 4", bw];
      }
    }
    class kw extends zy {
      constructor(t) {
        super(), this.id = "", this.label = "", this.category = "", this.taskCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kw, t, r);
      }
      static $() {
        return ["TrackedTaskStatusView|1 id 9|2 label 9|3 category 9|4 task_count 13"];
      }
    }
    class Pw extends zy {
      constructor(t) {
        super(), this.name = "", this.sessionId = "", this.isYou = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pw, t, r);
      }
      static $() {
        return ["TrackedTaskMemberView|1 name 9|2 session_id 9|3 is_you 8"];
      }
    }
    class Iw extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.keys = [], this.statusCategories = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iw, t, r);
      }
      static $() {
        return ["ListTrackedTasksArgs|1 tool_call_id 9|2 keys 9*|3 status_categories 9*|4 owner 9?|5 linked_agent_id 9?"];
      }
    }
    class Tw extends zy {
      constructor(t) {
        super(), this.tasks = [], this.statuses = [], this.members = [], this.olderClosedCount = 0, this.truncated = !1, this.matchingCount = 0, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tw, t, r);
      }
      static $() {
        return ["ListTrackedTasksSuccess|1 tasks #0*|2 statuses #1*|3 members #2*|4 older_closed_count 13|5 truncated 8|6 matching_count 13|7 message 9", vw, kw, Pw];
      }
    }
    class xw extends zy {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xw, t, r);
      }
      static $() {
        return ["ListTrackedTasksError|1 error 9"];
      }
    }
    class Ew extends zy {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ew().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ew().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ew().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ew, t, r);
      }
      static $() {
        return ["ListTrackedTasksResult|1 success #0 result|2 error #1 result", Tw, xw];
      }
    }
    class Rw extends zy {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rw, t, r);
      }
      static $() {
        return ["ListTrackedTasksToolCall|1 args #0|2 result #1", Iw, Ew];
      }
    }
    class Cw extends zy {
      constructor(t) {
        super(), this.title = "", this.links = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cw, t, r);
      }
      static $() {
        return ["NewTrackedTask|1 client_ref 9?|2 title 9|3 status 9?|4 owner 9?|5 parent 9?|6 links #0*", Bw];
      }
    }
    class Uw extends zy {
      constructor(t) {
        super(), this.toolCallId = "", this.tasks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uw, t, r);
      }
      static $() {
        return ["CreateTrackedTasksArgs|1 tool_call_id 9|2 tasks #0*", Cw];
      }
    }
    class Aw extends zy {
      constructor(t) {
        super(), this.clientRef = "", this.key = "", this.version = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aw().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aw().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aw().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aw, t, r);
      }
      static $() {
        return ["TrackedTaskCreated|1 client_ref 9|2 key 9|3 version 4"];
      }
    }