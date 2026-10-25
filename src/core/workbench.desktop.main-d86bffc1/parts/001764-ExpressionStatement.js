rc(WRh, {
  ISelectedContextService: () => OZ
});
var OZ,
  rae = W({
    "selectedContext.js"() {
      "use strict";

      I(), nt(), OZ = vn("selectedContextService");
    }
  }),
  d9,
  uz = W({
    "appLayoutService.js"() {
      "use strict";

      I(), nt(), d9 = vn("appLayoutService");
    }
  }),
  GRh,
  jRh,
  Q1_ = W({
    "sharedSearch.js"() {
      "use strict";

      I(), gn(), Lr(), we(), GRh = class extends Ee {
        constructor() {
          super(...arguments), this.current = this._register(new on());
        }
        join(e, t, n) {
          let i = this.current.value;
          return (i?.key !== e || !i.reusable) && (this.clear(), i = new jRh(e, n), this.current.value = i), i.join(t);
        }
        clear() {
          this.current.clearAndLeak()?.release();
        }
      }, jRh = class extends Ee {
        constructor(e, t) {
          super(), this.key = e, this.cancellation = new So(), this.idleCancel = this._register(new on()), this.state = "running", this.callers = 0, this.released = !1, this._register(en(() => this.cancellation.dispose(!0))), this.result = t(this.cancellation.token), this.result.then(() => {
            this.state = "done";
          }, () => {
            this.state = "failed";
          });
        }
        get reusable() {
          return this.state === "done" || this.state === "running" && !this.cancellation.token.isCancellationRequested;
        }
        async join(e) {
          this.callers++, this.idleCancel.clear();
          try {
            return await Pk(this.result, e);
          } finally {
            this.callers--, this.onCallerLeft();
          }
        }
        release() {
          this.released = !0, this.callers === 0 && this.dispose();
        }
        onCallerLeft() {
          this.callers > 0 || this._store.isDisposed || (this.released ? this.dispose() : this.state === "running" && (this.idleCancel.value = nl(() => this.cancellation.cancel())));
        }
      };
    }
  }),
  VRh = {};
rc(VRh, {
  AnythingQuickAccessProvider: () => JE
});
function unr(e) {
  const t = e;
  return !!t?.range && !!t.resource && !t.cppReportEvent;
}