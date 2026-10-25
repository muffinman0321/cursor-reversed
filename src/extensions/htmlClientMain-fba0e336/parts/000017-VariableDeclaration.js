var cv = E(Ca => {
  "use strict";

  Object.defineProperty(Ca, "__esModule", {
    value: !0
  });
  Ca.ProgressFeature = void 0;
  var av = ue(),
    bT = _d();
  function CT(n, e) {
    return n[e] === void 0 && (n[e] = Object.create(null)), n[e];
  }
  var Zf = class {
    _client;
    activeParts;
    constructor(e) {
      this._client = e, this.activeParts = new Set();
    }
    getState() {
      return {
        kind: "window",
        id: av.WorkDoneProgressCreateRequest.method,
        registrations: this.activeParts.size > 0
      };
    }
    fillClientCapabilities(e) {
      CT(e, "window").workDoneProgress = !0;
    }
    initialize() {
      let e = this._client,
        t = i => {
          this.activeParts.delete(i);
        },
        r = i => {
          this.activeParts.add(new bT.ProgressPart(this._client, i.token, t));
        };
      e.onRequest(av.WorkDoneProgressCreateRequest.type, r);
    }
    clear() {
      for (let e of this.activeParts) e.done();
      this.activeParts.clear();
    }
  };
  Ca.ProgressFeature = Zf;
});