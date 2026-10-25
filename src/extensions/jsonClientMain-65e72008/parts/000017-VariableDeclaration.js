var mv = I(Pa => {
  "use strict";

  Object.defineProperty(Pa, "__esModule", {
    value: !0
  });
  Pa.ProgressFeature = void 0;
  var gv = ae(),
    ET = Pd();
  function xT(n, e) {
    return n[e] === void 0 && (n[e] = Object.create(null)), n[e];
  }
  var oh = class {
    _client;
    activeParts;
    constructor(e) {
      this._client = e, this.activeParts = new Set();
    }
    getState() {
      return {
        kind: "window",
        id: gv.WorkDoneProgressCreateRequest.method,
        registrations: this.activeParts.size > 0
      };
    }
    fillClientCapabilities(e) {
      xT(e, "window").workDoneProgress = !0;
    }
    initialize() {
      let e = this._client,
        t = i => {
          this.activeParts.delete(i);
        },
        r = i => {
          this.activeParts.add(new ET.ProgressPart(this._client, i.token, t));
        };
      e.onRequest(gv.WorkDoneProgressCreateRequest.type, r);
    }
    clear() {
      for (let e of this.activeParts) e.done();
      this.activeParts.clear();
    }
  };
  Pa.ProgressFeature = oh;
});