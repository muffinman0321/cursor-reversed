var Lo = T(un => {
  "use strict";

  Object.defineProperty(un, "__esModule", {
    value: !0
  });
  un.Semaphore = un.Delayer = void 0;
  un.setTestMode = bw;
  un.clearTestMode = Cw;
  un.map = ww;
  un.mapAsync = Dw;
  un.forEach = Sw;
  var ys = oe(),
    ql = class {
      defaultDelay;
      timeout;
      completionPromise;
      onSuccess;
      task;
      constructor(e) {
        this.defaultDelay = e, this.timeout = void 0, this.completionPromise = void 0, this.onSuccess = void 0, this.task = void 0;
      }
      trigger(e, t = this.defaultDelay) {
        return this.task = e, t >= 0 && this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise(r => {
          this.onSuccess = r;
        }).then(() => {
          this.completionPromise = void 0, this.onSuccess = void 0;
          let r = this.task();
          return this.task = void 0, r;
        })), (t >= 0 || this.timeout === void 0) && (this.timeout = (0, ys.RAL)().timer.setTimeout(() => {
          this.timeout = void 0, this.onSuccess(void 0);
        }, t >= 0 ? t : this.defaultDelay)), this.completionPromise;
      }
      forceDelivery() {
        if (!this.completionPromise) return;
        this.cancelTimeout();
        let e = this.task();
        return this.completionPromise = void 0, this.onSuccess = void 0, this.task = void 0, e;
      }
      isTriggered() {
        return this.timeout !== void 0;
      }
      cancel() {
        this.cancelTimeout(), this.completionPromise = void 0;
      }
      cancelTimeout() {
        this.timeout !== void 0 && (this.timeout.dispose(), this.timeout = void 0);
      }
    };
  un.Delayer = ql;
  var xl = class {
    _capacity;
    _active;
    _waiting;
    constructor(e = 1) {
      if (e <= 0) throw new Error("Capacity must be greater than 0");
      this._capacity = e, this._active = 0, this._waiting = [];
    }
    lock(e) {
      return new Promise((t, r) => {
        this._waiting.push({
          thunk: e,
          resolve: t,
          reject: r
        }), this.runNext();
      });
    }
    get active() {
      return this._active;
    }
    runNext() {
      this._waiting.length === 0 || this._active === this._capacity || (0, ys.RAL)().timer.setImmediate(() => this.doRunNext());
    }
    doRunNext() {
      if (this._waiting.length === 0 || this._active === this._capacity) return;
      let e = this._waiting.shift();
      if (this._active++, this._active > this._capacity) throw new Error("To many thunks active");
      try {
        let t = e.thunk();
        t instanceof Promise ? t.then(r => {
          this._active--, e.resolve(r), this.runNext();
        }, r => {
          this._active--, e.reject(r), this.runNext();
        }) : (this._active--, e.resolve(t), this.runNext());
      } catch (t) {
        this._active--, e.reject(t), this.runNext();
      }
    }
  };
  un.Semaphore = xl;
  var Ml = !1;
  function bw() {
    Ml = !0;
  }
  function Cw() {
    Ml = !1;
  }
  var C_ = 15,
    _s = class {
      yieldAfter;
      startTime;
      counter;
      total;
      counterInterval;
      constructor(e = C_) {
        this.yieldAfter = Ml === !0 ? Math.max(e, 2) : Math.max(e, C_), this.startTime = Date.now(), this.counter = 0, this.total = 0, this.counterInterval = 1;
      }
      start() {
        this.counter = 0, this.total = 0, this.counterInterval = 1, this.startTime = Date.now();
      }
      shouldYield() {
        if (++this.counter >= this.counterInterval) {
          let e = Date.now() - this.startTime,
            t = Math.max(0, this.yieldAfter - e);
          if (this.total += this.counter, this.counter = 0, e >= this.yieldAfter || t <= 1) return this.counterInterval = 1, this.total = 0, !0;
          switch (e) {
            case 0:
            case 1:
              this.counterInterval = this.total * 2;
              break;
          }
        }
        return !1;
      }
    };
  async function ww(n, e, t, r) {
    if (n.length === 0) return [];
    let i = new Array(n.length),
      s = new _s(r?.yieldAfter);
    function o(u) {
      s.start();
      for (let l = u; l < n.length; l++) if (i[l] = e(n[l]), s.shouldYield()) return r?.yieldCallback && r.yieldCallback(), l + 1;
      return -1;
    }
    let a = o(0);
    for (; a !== -1 && !(t !== void 0 && t.isCancellationRequested);) a = await new Promise(u => {
      (0, ys.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? u(-1) : u(o(a));
      });
    });
    return i;
  }
  async function Dw(n, e, t, r) {
    if (n.length === 0) return [];
    let i = new Array(n.length),
      s = new _s(r?.yieldAfter);
    async function o(u) {
      s.start();
      for (let l = u; l < n.length; l++) if (i[l] = await e(n[l], t), s.shouldYield()) return r?.yieldCallback && r.yieldCallback(), l + 1;
      return -1;
    }
    let a = await o(0);
    for (; a !== -1 && !(t !== void 0 && t.isCancellationRequested);) a = await new Promise(u => {
      (0, ys.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? u(-1) : u(o(a));
      });
    });
    return i;
  }
  async function Sw(n, e, t, r) {
    if (n.length === 0) return;
    let i = new _s(r?.yieldAfter);
    function s(a) {
      i.start();
      for (let u = a; u < n.length; u++) if (e(n[u]), i.shouldYield()) return r?.yieldCallback && r.yieldCallback(), u + 1;
      return -1;
    }
    let o = s(0);
    for (; o !== -1 && !(t !== void 0 && t.isCancellationRequested);) o = await new Promise(a => {
      (0, ys.RAL)().timer.setImmediate(() => {
        t !== void 0 && t.isCancellationRequested ? a(-1) : a(s(o));
      });
    });
  }
});
var Nl = T(Zn => {
  "use strict";

  var Pw = Zn && Zn.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Rw = Zn && Zn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Tw = Zn && Zn.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Pw(t, e, r[i]);
        return Rw(t, e), t;
      };
    })();
  Object.defineProperty(Zn, "__esModule", {
    value: !0
  });
  var Ow = Tw(require("vscode")),
    Il = class extends Ow.CompletionItem {
      data;
      fromEdit;
      documentationFormat;
      originalItemKind;
      deprecated;
      insertTextMode;
      constructor(e) {
        super(e);
      }
    };
  Zn.default = Il;
});
var Fl = T(er => {
  "use strict";

  var Ew = er && er.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    qw = er && er.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    xw = er && er.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Ew(t, e, r[i]);
        return qw(t, e), t;
      };
    })();
  Object.defineProperty(er, "__esModule", {
    value: !0
  });
  var Mw = xw(require("vscode")),
    jl = class extends Mw.CodeLens {
      data;
      constructor(e) {
        super(e);
      }
    };
  er.default = jl;
});
var Al = T(tr => {
  "use strict";

  var Iw = tr && tr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Nw = tr && tr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    jw = tr && tr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Iw(t, e, r[i]);
        return Nw(t, e), t;
      };
    })();
  Object.defineProperty(tr, "__esModule", {
    value: !0
  });
  var Fw = jw(require("vscode")),
    Ll = class extends Fw.DocumentLink {
      data;
      constructor(e, t) {
        super(e, t);
      }
    };
  tr.default = Ll;
});
var $l = T(nr => {
  "use strict";

  var Lw = nr && nr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Aw = nr && nr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    kw = nr && nr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Lw(t, e, r[i]);
        return Aw(t, e), t;
      };
    })();
  Object.defineProperty(nr, "__esModule", {
    value: !0
  });
  var $w = kw(require("vscode")),
    kl = class extends $w.CodeAction {
      data;
      constructor(e, t) {
        super(e), this.data = t;
      }
    };
  nr.default = kl;
});
var Wl = T(tn => {
  "use strict";

  var Hw = tn && tn.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Uw = tn && tn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    D_ = tn && tn.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Hw(t, e, r[i]);
        return Uw(t, e), t;
      };
    })();
  Object.defineProperty(tn, "__esModule", {
    value: !0
  });
  tn.ProtocolDiagnostic = tn.DiagnosticCode = void 0;
  var Ww = D_(require("vscode")),
    Hl = D_(Zt()),
    w_;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && (Hl.number(r.value) || Hl.string(r.value)) && Hl.string(r.target);
    }
    n.is = e;
  })(w_ || (tn.DiagnosticCode = w_ = {}));
  var Ul = class extends Ww.Diagnostic {
    data;
    hasDiagnosticCode;
    constructor(e, t, r, i) {
      super(e, t, r), this.data = i, this.hasDiagnosticCode = !1;
    }
  };
  tn.ProtocolDiagnostic = Ul;
});
var Kl = T(rr => {
  "use strict";

  var zw = rr && rr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Kw = rr && rr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Bw = rr && rr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && zw(t, e, r[i]);
        return Kw(t, e), t;
      };
    })();
  Object.defineProperty(rr, "__esModule", {
    value: !0
  });
  var Vw = Bw(require("vscode")),
    zl = class extends Vw.CallHierarchyItem {
      data;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s, o), a !== void 0 && (this.data = a);
      }
    };
  rr.default = zl;
});
var Vl = T(ir => {
  "use strict";

  var Gw = ir && ir.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Xw = ir && ir.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Jw = ir && ir.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Gw(t, e, r[i]);
        return Xw(t, e), t;
      };
    })();
  Object.defineProperty(ir, "__esModule", {
    value: !0
  });
  var Qw = Jw(require("vscode")),
    Bl = class extends Qw.TypeHierarchyItem {
      data;
      constructor(e, t, r, i, s, o, a) {
        super(e, t, r, i, s, o), a !== void 0 && (this.data = a);
      }
    };
  ir.default = Bl;
});
var Xl = T(sr => {
  "use strict";

  var Yw = sr && sr.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    Zw = sr && sr.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    eD = sr && sr.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Yw(t, e, r[i]);
        return Zw(t, e), t;
      };
    })();
  Object.defineProperty(sr, "__esModule", {
    value: !0
  });
  var Ao = eD(require("vscode")),
    Gl = class extends Ao.SymbolInformation {
      data;
      hasRange;
      constructor(e, t, r, i, s) {
        let o = !(i instanceof Ao.Uri);
        super(e, t, r, o ? i : new Ao.Location(i, new Ao.Range(0, 0, 0, 0))), this.hasRange = o, s !== void 0 && (this.data = s);
      }
    };
  sr.default = Gl;
});
var Ql = T(or => {
  "use strict";

  var tD = or && or.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    nD = or && or.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    rD = or && or.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && tD(t, e, r[i]);
        return nD(t, e), t;
      };
    })();
  Object.defineProperty(or, "__esModule", {
    value: !0
  });
  var iD = rD(require("vscode")),
    Jl = class extends iD.InlayHint {
      data;
      constructor(e, t, r) {
        super(e, t, r);
      }
    };
  or.default = Jl;
});