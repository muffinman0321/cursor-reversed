U9,
  kot = g({
    "abuseService.js"() {
      "use strict";

      p(), ne(), U9 = Q("abuseService");
    }
  }),
  RE,
  Sot = g({
    "abuseService.js"() {
      "use strict";

      p(), gh(), rs(), RE = class {
        constructor(e) {
          this._telemetryService = e, this._getTrueMachineId().then(t => this._machineId = t).catch(() => {}), this._getTrueMacMachineId().then(t => this._macMachineId = t).catch(() => {});
        }
        async getMachineId() {
          return this._machineId ?? this._telemetryService.machineId;
        }
        async getMacMachineId() {
          return this._macMachineId ?? this._telemetryService.macMachineId;
        }
        async _getTrueMachineId() {
          let e;
          try {
            e = await OV(!0);
          } catch {
            return;
          }
          try {
            return (await import("crypto")).createHash("sha256").update(e, "utf8").digest("hex");
          } catch {
            return;
          }
        }
        async _getTrueMacMachineId() {
          return DV(() => {});
        }
      }, RE = W([w(0, $i)], RE);
    }
  }),
  gSe,
  x9,
  yot = g({
    "xaiIdentity.js"() {
      "use strict";

      p(), ne(), gSe = "xaiIdentity", x9 = Q("xaiIdentityService");
    }
  }),
  CE,
  fSe,
  wot = g({
    "xaiIdentityPolicy.js"() {
      "use strict";

      p(), CE = "XaiIdentityEnabled", fSe = {
        [CE]: {
          type: "boolean",
          defaultValue: !1
        }
      };
    }
  })