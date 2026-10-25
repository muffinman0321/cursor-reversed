Kgw = 16,
  Ygw = UDr.maxEntries * UDr.maxArgChars,
  Xgw = 15e3,
  Zgw = class {
    constructor(e, t, n) {
      this.resolve = e, this.reject = t, this.onSettle = n, this.settled = !1, this.timer = nl(() => {
        this.fail(new Error("Isolated eval timed out"));
      }, Xgw);
    }
    succeed(e) {
      this.finish(() => this.resolve(e));
    }
    fail(e) {
      this.finish(() => this.reject(e));
    }
    dispose() {
      this.timer.dispose(), this.settled || (this.settled = !0, this.reject(new Error("Browser view disposed")));
    }
    finish(e) {
      this.settled || (this.settled = !0, this.timer.dispose(), this.onSettle(), e());
    }
  }