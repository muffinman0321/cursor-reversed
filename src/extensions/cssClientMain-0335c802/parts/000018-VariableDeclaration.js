var fv = T(Da => {
  "use strict";

  Object.defineProperty(Da, "__esModule", {
    value: !0
  });
  Da.ProgressFeature = void 0;
  var dv = oe(),
    pT = td();
  function gT(n, e) {
    return n[e] === void 0 && (n[e] = Object.create(null)), n[e];
  }
  var ih = class {
    _client;
    activeParts;
    constructor(e) {
      this._client = e, this.activeParts = new Set();
    }
    getState() {
      return {
        kind: "window",
        id: dv.WorkDoneProgressCreateRequest.method,
        registrations: this.activeParts.size > 0
      };
    }
    fillClientCapabilities(e) {
      gT(e, "window").workDoneProgress = !0;
    }
    initialize() {
      let e = this._client,
        t = i => {
          this.activeParts.delete(i);
        },
        r = i => {
          this.activeParts.add(new pT.ProgressPart(this._client, i.token, t));
        };
      e.onRequest(dv.WorkDoneProgressCreateRequest.type, r);
    }
    clear() {
      for (let e of this.activeParts) e.done();
      this.activeParts.clear();
    }
  };
  Da.ProgressFeature = ih;
});