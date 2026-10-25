FXx = 16,
  BXx = Rro.maxEntries * Rro.maxArgChars,
  UXx = 15e3,
  jXx = class {
    constructor(t, e, n) {
      this.resolve = t, this.reject = e, this.onSettle = n, this.settled = !1, this.timer = $l(() => {
        this.fail(new Error("Isolated eval timed out"));
      }, UXx);
    }
    succeed(t) {
      this.finish(() => this.resolve(t));
    }
    fail(t) {
      this.finish(() => this.reject(t));
    }
    dispose() {
      this.timer.dispose(), this.settled || (this.settled = !0, this.reject(new Error("Browser view disposed")));
    }
    finish(t) {
      this.settled || (this.settled = !0, this.timer.dispose(), this.onSettle(), t());
    }
  }