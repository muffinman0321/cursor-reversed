"use strict";

      r.d(t, {
        _: () => f
      });
      var n = r(32876),
        s = r(13342),
        o = (r(67918), r(8592));
      const i = "agent.v1.";
      class a extends o.HL {
        static get runtime() {
          return (0, o.kU)(this, "runtime", s.proto3);
        }
        static $p() {
          return i;
        }
      }
      s.proto3, s.proto3, s.proto3, s.proto3, s.proto3, s.proto3, s.proto3, s.proto3, s.proto3, s.proto3;
      var c = (0, o.QT)(s.proto3, i, "ResourceScope", [[0, "UNSPECIFIED"], [1, "POD_VM"], [2, "CONTAINER"], [3, "HOST"]], 1),
        l = (0, o.QT)(s.proto3, i, "ResourcePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1);
      class u extends a {
        constructor(e) {
          super(), this.scope = c.UNSPECIFIED, this.memoryLimitBytes = s.protoInt64.zero, this.cpuLimitMcores = 0, this.diskLimitBytes = s.protoInt64.zero, this.workspacePath = "", s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(u, e, t);
        }
        static $() {
          return ["ResourceLimits|1 scope #0|2 memory_limit_bytes 4|3 cpu_limit_mcores 13|4 disk_limit_bytes 4|5 workspace_path 9|6 display_label 9?", c];
        }
      }
      class d extends a {
        constructor(e) {
          super(), this.sampledAtMs = s.protoInt64.zero, this.memoryUsedBytes = s.protoInt64.zero, this.memoryAvailableBytes = s.protoInt64.zero, this.cpuUsedMcores = 0, this.diskUsedBytes = s.protoInt64.zero, this.pressure = l.UNSPECIFIED, s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(d, e, t);
        }
        static $() {
          return ["ResourceSample|1 sampled_at_ms 3|2 memory_used_bytes 4|3 memory_available_bytes 4|4 cpu_used_mcores 13|5 disk_used_bytes 4|6 pressure #0", l];
        }
      }
      class p extends a {
        constructor(e) {
          super(), this.history = [], this.nextCursor = "", s.proto3.util.initPartial(e, this);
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
          return s.proto3.util.equals(p, e, t);
        }
        static $() {
          return ["GetResourceUsageResponse|1 limits #0|2 current #1|3 history #1*|4 next_cursor 9", u, d];
        }
      }
      var m = r(95961),
        h = r(85932);