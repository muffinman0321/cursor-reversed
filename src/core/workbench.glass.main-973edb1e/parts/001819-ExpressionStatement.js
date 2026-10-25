fa($Cf, {
  ISelectedContextService: () => TG
});
var TG,
  hle = L({
    "selectedContext.js"() {
      "use strict";

      E(), kt(), TG = Qn("selectedContextService");
    }
  }),
  EG,
  ple = L({
    "appLayoutService.js"() {
      "use strict";

      E(), kt(), EG = Qn("appLayoutService");
    }
  }),
  HCf,
  WCf,
  TXk = L({
    "sharedSearch.js"() {
      "use strict";

      E(), Xn(), fo(), Ve(), HCf = class extends at {
        constructor() {
          super(...arguments), this.current = this._register(new ei());
        }
        join(t, e, n) {
          let i = this.current.value;
          return (i?.key !== t || !i.reusable) && (this.clear(), i = new WCf(t, n), this.current.value = i), i.join(e);
        }
        clear() {
          this.current.clearAndLeak()?.release();
        }
      }, WCf = class extends at {
        constructor(t, e) {
          super(), this.key = t, this.cancellation = new Al(), this.idleCancel = this._register(new ei()), this.state = "running", this.callers = 0, this.released = !1, this._register(On(() => this.cancellation.dispose(!0))), this.result = e(this.cancellation.token), this.result.then(() => {
            this.state = "done";
          }, () => {
            this.state = "failed";
          });
        }
        get reusable() {
          return this.state === "done" || this.state === "running" && !this.cancellation.token.isCancellationRequested;
        }
        async join(t) {
          this.callers++, this.idleCancel.clear();
          try {
            return await QE(this.result, t);
          } finally {
            this.callers--, this.onCallerLeft();
          }
        }
        release() {
          this.released = !0, this.callers === 0 && this.dispose();
        }
        onCallerLeft() {
          this.callers > 0 || this._store.isDisposed || (this.released ? this.dispose() : this.state === "running" && (this.idleCancel.value = $l(() => this.cancellation.cancel())));
        }
      };
    }
  }),
  GCf = {};
fa(GCf, {
  AnythingQuickAccessProvider: () => RP
});
function Gcs(t) {
  const e = t;
  return !!e?.range && !!e.resource && !e.cppReportEvent;
}