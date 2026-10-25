var Jb = Object.create;
var Js = Object.defineProperty;
var Qb = Object.getOwnPropertyDescriptor;
var Yb = Object.getOwnPropertyNames;
var Zb = Object.getPrototypeOf,
  eC = Object.prototype.hasOwnProperty;
var Qh = (n, e) => () => (n && (e = n(n = 0)), e);
var E = (n, e) => () => (e || n((e = {
    exports: {}
  }).exports, e), e.exports),
  Ua = (n, e) => {
    for (var t in e) Js(n, t, {
      get: e[t],
      enumerable: !0
    });
  },
  Yh = (n, e, t, r) => {
    if (e && typeof e == "object" || typeof e == "function") for (let i of Yb(e)) !eC.call(n, i) && i !== t && Js(n, i, {
      get: () => e[i],
      enumerable: !(r = Qb(e, i)) || r.enumerable
    });
    return n;
  };
var Ji = (n, e, t) => (t = n != null ? Jb(Zb(n)) : {}, Yh(e || !n || !n.__esModule ? Js(t, "default", {
    value: n,
    enumerable: !0
  }) : t, n)),
  Qi = n => Yh(Js({}, "__esModule", {
    value: !0
  }), n);
var fi = E(Gn => {
  "use strict";

  Object.defineProperty(Gn, "__esModule", {
    value: !0
  });
  Gn.boolean = tC;
  Gn.string = Zh;
  Gn.number = nC;
  Gn.error = rC;
  Gn.func = iC;
  Gn.array = ep;
  Gn.stringArray = sC;
  function tC(n) {
    return n === !0 || n === !1;
  }
  function Zh(n) {
    return typeof n == "string" || n instanceof String;
  }
  function nC(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function rC(n) {
    return n instanceof Error;
  }
  function iC(n) {
    return typeof n == "function";
  }
  function ep(n) {
    return Array.isArray(n);
  }
  function sC(n) {
    return ep(n) && n.every(e => Zh(e));
  }
});
var hc = E(Z => {
  "use strict";

  var oC = Z && Z.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    aC = Z && Z.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    cC = Z && Z.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && oC(t, e, r[i]);
        return aC(t, e), t;
      };
    })();
  Object.defineProperty(Z, "__esModule", {
    value: !0
  });
  Z.Message = Z.NotificationType9 = Z.NotificationType8 = Z.NotificationType7 = Z.NotificationType6 = Z.NotificationType5 = Z.NotificationType4 = Z.NotificationType3 = Z.NotificationType2 = Z.NotificationType1 = Z.NotificationType0 = Z.NotificationType = Z.RequestType9 = Z.RequestType8 = Z.RequestType7 = Z.RequestType6 = Z.RequestType5 = Z.RequestType4 = Z.RequestType3 = Z.RequestType2 = Z.RequestType1 = Z.RequestType = Z.RequestType0 = Z.AbstractMessageSignature = Z.ParameterStructures = Z.ResponseError = Z.ErrorCodes = void 0;
  var zr = cC(fi()),
    Wa;
  (function (n) {
    n.ParseError = -32700, n.InvalidRequest = -32600, n.MethodNotFound = -32601, n.InvalidParams = -32602, n.InternalError = -32603, n.jsonrpcReservedErrorRangeStart = -32099, n.serverErrorStart = -32099, n.MessageWriteError = -32099, n.MessageReadError = -32098, n.PendingResponseRejected = -32097, n.ConnectionInactive = -32096, n.ServerNotInitialized = -32002, n.UnknownErrorCode = -32001, n.jsonrpcReservedErrorRangeEnd = -32e3, n.serverErrorEnd = -32e3;
  })(Wa || (Z.ErrorCodes = Wa = {}));
  var za = class n extends Error {
    code;
    data;
    constructor(e, t, r) {
      super(t), this.code = zr.number(e) ? e : Wa.UnknownErrorCode, this.data = r, Object.setPrototypeOf(this, n.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (e.data = this.data), e;
    }
  };
  Z.ResponseError = za;
  var Dr = class n {
    kind;
    static auto = new n("auto");
    static byPosition = new n("byPosition");
    static byName = new n("byName");
    constructor(e) {
      this.kind = e;
    }
    static is(e) {
      return e === n.auto || e === n.byName || e === n.byPosition;
    }
    toString() {
      return this.kind;
    }
  };
  Z.ParameterStructures = Dr;
  var Fe = class {
    method;
    numberOfParams;
    constructor(e, t) {
      this.method = e, this.numberOfParams = t;
    }
    get parameterStructures() {
      return Dr.auto;
    }
  };
  Z.AbstractMessageSignature = Fe;
  var Ka = class extends Fe {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  Z.RequestType0 = Ka;
  var Ba = class extends Fe {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.RequestType = Ba;
  var Va = class extends Fe {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.RequestType1 = Va;
  var Ga = class extends Fe {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  Z.RequestType2 = Ga;
  var Xa = class extends Fe {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  Z.RequestType3 = Xa;
  var Ja = class extends Fe {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  Z.RequestType4 = Ja;
  var Qa = class extends Fe {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  Z.RequestType5 = Qa;
  var Ya = class extends Fe {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  Z.RequestType6 = Ya;
  var Za = class extends Fe {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  Z.RequestType7 = Za;
  var ec = class extends Fe {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  Z.RequestType8 = ec;
  var tc = class extends Fe {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  Z.RequestType9 = tc;
  var nc = class extends Fe {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.NotificationType = nc;
  var rc = class extends Fe {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  Z.NotificationType0 = rc;
  var ic = class extends Fe {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.NotificationType1 = ic;
  var sc = class extends Fe {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  Z.NotificationType2 = sc;
  var oc = class extends Fe {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  Z.NotificationType3 = oc;
  var ac = class extends Fe {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  Z.NotificationType4 = ac;
  var cc = class extends Fe {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  Z.NotificationType5 = cc;
  var uc = class extends Fe {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  Z.NotificationType6 = uc;
  var lc = class extends Fe {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  Z.NotificationType7 = lc;
  var dc = class extends Fe {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  Z.NotificationType8 = dc;
  var fc = class extends Fe {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  Z.NotificationType9 = fc;
  var tp;
  (function (n) {
    function e(i) {
      let s = i;
      return s && zr.string(s.method) && (zr.string(s.id) || zr.number(s.id));
    }
    n.isRequest = e;
    function t(i) {
      let s = i;
      return s && zr.string(s.method) && i.id === void 0;
    }
    n.isNotification = t;
    function r(i) {
      let s = i;
      return s && (s.result !== void 0 || !!s.error) && (zr.string(s.id) || zr.number(s.id) || s.id === null);
    }
    n.isResponse = r;
  })(tp || (Z.Message = tp = {}));
});
var gc = E(Sr => {
  "use strict";

  Object.defineProperty(Sr, "__esModule", {
    value: !0
  });
  Sr.LRUCache = Sr.LinkedMap = Sr.Touch = void 0;
  var Dt;
  (function (n) {
    n.None = 0, n.First = 1, n.AsOld = n.First, n.Last = 2, n.AsNew = n.Last;
  })(Dt || (Sr.Touch = Dt = {}));
  var Qs = class {
    [Symbol.toStringTag] = "LinkedMap";
    _map;
    _head;
    _tail;
    _size;
    _state;
    constructor() {
      this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
    }
    clear() {
      this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get last() {
      return this._tail?.value;
    }
    before(e) {
      let t = this._map.get(e);
      return t ? t.previous?.value : void 0;
    }
    after(e) {
      let t = this._map.get(e);
      return t ? t.next?.value : void 0;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, t = Dt.None) {
      let r = this._map.get(e);
      if (r) return t !== Dt.None && this.touch(r, t), r.value;
    }
    set(e, t, r = Dt.None) {
      let i = this._map.get(e);
      if (i) i.value = t, r !== Dt.None && this.touch(i, r);else {
        switch (i = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, r) {
          case Dt.None:
            this.addItemLast(i);
            break;
          case Dt.First:
            this.addItemFirst(i);
            break;
          case Dt.Last:
            this.addItemLast(i);
            break;
          default:
            this.addItemLast(i);
            break;
        }
        this._map.set(e, i), this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      let t = this._map.get(e);
      if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      let e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, t) {
      let r = this._state,
        i = this._head;
      for (; i;) {
        if (t ? e.bind(t)(i.value, i.key, this) : e(i.value, i.key, this), this._state !== r) throw new Error("LinkedMap got modified during iteration.");
        i = i.next;
      }
    }
    keys() {
      let e = this._state,
        t = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (t) {
              let i = {
                value: t.key,
                done: !1
              };
              return t = t.next, i;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    values() {
      let e = this._state,
        t = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (t) {
              let i = {
                value: t.value,
                done: !1
              };
              return t = t.next, i;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    entries() {
      let e = this._state,
        t = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (t) {
              let i = {
                value: [t.key, t.value],
                done: !1
              };
              return t = t.next, i;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let t = this._head,
        r = this.size;
      for (; t && r > e;) this._map.delete(t.key), t = t.next, r--;
      this._head = t, this._size = r, t && (t.previous = void 0), this._state++;
    }
    addItemFirst(e) {
      if (!this._head && !this._tail) this._tail = e;else if (this._head) e.next = this._head, this._head.previous = e;else throw new Error("Invalid list");
      this._head = e, this._state++;
    }
    addItemLast(e) {
      if (!this._head && !this._tail) this._head = e;else if (this._tail) e.previous = this._tail, this._tail.next = e;else throw new Error("Invalid list");
      this._tail = e, this._state++;
    }
    removeItem(e) {
      if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;else if (e === this._head) {
        if (!e.next) throw new Error("Invalid list");
        e.next.previous = void 0, this._head = e.next;
      } else if (e === this._tail) {
        if (!e.previous) throw new Error("Invalid list");
        e.previous.next = void 0, this._tail = e.previous;
      } else {
        let t = e.next,
          r = e.previous;
        if (!t || !r) throw new Error("Invalid list");
        t.previous = r, r.next = t;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, t) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(t !== Dt.First && t !== Dt.Last)) {
        if (t === Dt.First) {
          if (e === this._head) return;
          let r = e.next,
            i = e.previous;
          e === this._tail ? (i.next = void 0, this._tail = i) : (r.previous = i, i.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === Dt.Last) {
          if (e === this._tail) return;
          let r = e.next,
            i = e.previous;
          e === this._head ? (r.previous = void 0, this._head = r) : (r.previous = i, i.next = r), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      let e = [];
      return this.forEach((t, r) => {
        e.push([r, t]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (let [t, r] of e) this.set(t, r);
    }
  };
  Sr.LinkedMap = Qs;
  var pc = class extends Qs {
    _limit;
    _ratio;
    constructor(e, t = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, t), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(e) {
      this._limit = e, this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(e) {
      this._ratio = Math.min(Math.max(0, e), 1), this.checkTrim();
    }
    get(e, t = Dt.AsNew) {
      return super.get(e, t);
    }
    peek(e) {
      return super.get(e, Dt.None);
    }
    set(e, t) {
      return super.set(e, t, Dt.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  Sr.LRUCache = pc;
});
var rp = E(Ys => {
  "use strict";

  Object.defineProperty(Ys, "__esModule", {
    value: !0
  });
  Ys.Disposable = void 0;
  var np;
  (function (n) {
    function e(t) {
      return {
        dispose: t
      };
    }
    n.create = e;
  })(np || (Ys.Disposable = np = {}));
});
var Pr = E(_c => {
  "use strict";

  Object.defineProperty(_c, "__esModule", {
    value: !0
  });
  var mc;
  function yc() {
    if (mc === void 0) throw new Error("No runtime abstraction layer installed");
    return mc;
  }
  (function (n) {
    function e(t) {
      if (t === void 0) throw new Error("No runtime abstraction layer provided");
      mc = t;
    }
    n.install = e;
  })(yc || (yc = {}));
  _c.default = yc;
});
var hi = E(Rr => {
  "use strict";

  var uC = Rr && Rr.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(Rr, "__esModule", {
    value: !0
  });
  Rr.Emitter = Rr.Event = void 0;
  var lC = uC(Pr()),
    ip;
  (function (n) {
    let e = {
      dispose() {}
    };
    n.None = function () {
      return e;
    };
  })(ip || (Rr.Event = ip = {}));
  var vc = class {
      _callbacks;
      _contexts;
      add(e, t = null, r) {
        this._callbacks || (this._callbacks = [], this._contexts = []), this._callbacks.push(e), this._contexts.push(t), Array.isArray(r) && r.push({
          dispose: () => this.remove(e, t)
        });
      }
      remove(e, t = null) {
        if (!this._callbacks) return;
        let r = !1;
        for (let i = 0, s = this._callbacks.length; i < s; i++) if (this._callbacks[i] === e) if (this._contexts[i] === t) {
          this._callbacks.splice(i, 1), this._contexts.splice(i, 1);
          return;
        } else r = !0;
        if (r) throw new Error("When adding a listener with a context, you should remove it with the same context");
      }
      invoke(...e) {
        if (!this._callbacks) return [];
        let t = [],
          r = this._callbacks.slice(0),
          i = this._contexts.slice(0);
        for (let s = 0, o = r.length; s < o; s++) try {
          t.push(r[s].apply(i[s], e));
        } catch (a) {
          (0, lC.default)().console.error(a);
        }
        return t;
      }
      isEmpty() {
        return !this._callbacks || this._callbacks.length === 0;
      }
      dispose() {
        this._callbacks = void 0, this._contexts = void 0;
      }
    },
    bc = class n {
      _options;
      static _noop = function () {};
      _event;
      _callbacks;
      constructor(e) {
        this._options = e;
      }
      get event() {
        return this._event || (this._event = (e, t, r) => {
          this._callbacks || (this._callbacks = new vc()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(e, t);
          let i = {
            dispose: () => {
              this._callbacks && (this._callbacks.remove(e, t), i.dispose = n._noop, this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty() && this._options.onLastListenerRemove(this));
            }
          };
          return Array.isArray(r) && r.push(i), i;
        }), this._event;
      }
      fire(e) {
        this._callbacks && this._callbacks.invoke.call(this._callbacks, e);
      }
      dispose() {
        this._callbacks && (this._callbacks.dispose(), this._callbacks = void 0);
      }
    };
  Rr.Emitter = bc;
});
var to = E(Lt => {
  "use strict";

  var dC = Lt && Lt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    fC = Lt && Lt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    hC = Lt && Lt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && dC(t, e, r[i]);
        return fC(t, e), t;
      };
    })(),
    pC = Lt && Lt.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(Lt, "__esModule", {
    value: !0
  });
  Lt.CancellationTokenSource = Lt.CancellationToken = void 0;
  var gC = pC(Pr()),
    mC = hC(fi()),
    Cc = hi(),
    Zs;
  (function (n) {
    n.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: Cc.Event.None
    }), n.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: Cc.Event.None
    });
    function e(t) {
      let r = t;
      return r && (r === n.None || r === n.Cancelled || mC.boolean(r.isCancellationRequested) && !!r.onCancellationRequested);
    }
    n.is = e;
  })(Zs || (Lt.CancellationToken = Zs = {}));
  var yC = Object.freeze(function (n, e) {
      let t = (0, gC.default)().timer.setTimeout(n.bind(e), 0);
      return {
        dispose() {
          t.dispose();
        }
      };
    }),
    eo = class {
      _isCancelled = !1;
      _emitter;
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? yC : (this._emitter || (this._emitter = new Cc.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    wc = class {
      _token;
      get token() {
        return this._token || (this._token = new eo()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = Zs.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof eo && this._token.dispose() : this._token = Zs.None;
      }
    };
  Lt.CancellationTokenSource = wc;
});
var sp = E(pi => {
  "use strict";

  Object.defineProperty(pi, "__esModule", {
    value: !0
  });
  pi.SharedArrayReceiverStrategy = pi.SharedArraySenderStrategy = void 0;
  var _C = to(),
    Yi;
  (function (n) {
    n.Continue = 0, n.Cancelled = 1;
  })(Yi || (Yi = {}));
  var Dc = class {
    buffers;
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) return;
      let t = new SharedArrayBuffer(4),
        r = new Int32Array(t, 0, 1);
      r[0] = Yi.Continue, this.buffers.set(e.id, t), e.$cancellationData = t;
    }
    async sendCancellation(e, t) {
      let r = this.buffers.get(t);
      if (r === void 0) return;
      let i = new Int32Array(r, 0, 1);
      Atomics.store(i, 0, Yi.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  pi.SharedArraySenderStrategy = Dc;
  var Sc = class {
      data;
      constructor(e) {
        this.data = new Int32Array(e, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === Yi.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    Pc = class {
      token;
      constructor(e) {
        this.token = new Sc(e);
      }
      cancel() {}
      dispose() {}
    },
    Rc = class {
      kind = "request";
      createCancellationTokenSource(e) {
        let t = e.$cancellationData;
        return t === void 0 ? new _C.CancellationTokenSource() : new Pc(t);
      }
    };
  pi.SharedArrayReceiverStrategy = Rc;
});
var Oc = E(gi => {
  "use strict";

  var vC = gi && gi.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(gi, "__esModule", {
    value: !0
  });
  gi.Semaphore = void 0;
  var bC = vC(Pr()),
    Tc = class {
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
        this._waiting.length === 0 || this._active === this._capacity || (0, bC.default)().timer.setImmediate(() => this.doRunNext());
      }
      doRunNext() {
        if (this._waiting.length === 0 || this._active === this._capacity) return;
        let e = this._waiting.shift();
        if (this._active++, this._active > this._capacity) throw new Error("Too many thunks active");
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
  gi.Semaphore = Tc;
});
var ap = E(St => {
  "use strict";

  var CC = St && St.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    wC = St && St.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    DC = St && St.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && CC(t, e, r[i]);
        return wC(t, e), t;
      };
    })(),
    SC = St && St.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(St, "__esModule", {
    value: !0
  });
  St.ReadableStreamMessageReader = St.AbstractMessageReader = St.MessageReader = void 0;
  var xc = SC(Pr()),
    mi = DC(fi()),
    Ec = hi(),
    PC = Oc(),
    op;
  (function (n) {
    function e(t) {
      let r = t;
      return r && mi.func(r.listen) && mi.func(r.dispose) && mi.func(r.onError) && mi.func(r.onClose) && mi.func(r.onPartialMessage);
    }
    n.is = e;
  })(op || (St.MessageReader = op = {}));
  var no = class {
    errorEmitter;
    closeEmitter;
    partialMessageEmitter;
    constructor() {
      this.errorEmitter = new Ec.Emitter(), this.closeEmitter = new Ec.Emitter(), this.partialMessageEmitter = new Ec.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose(), this.partialMessageEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e) {
      this.errorEmitter.fire(this.asError(e));
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(void 0);
    }
    get onPartialMessage() {
      return this.partialMessageEmitter.event;
    }
    firePartialMessage(e) {
      this.partialMessageEmitter.fire(e);
    }
    asError(e) {
      return e instanceof Error ? e : new Error(`Reader received error. Reason: ${mi.string(e.message) ? e.message : "unknown"}`);
    }
  };
  St.AbstractMessageReader = no;
  var qc;
  (function (n) {
    function e(t) {
      let r,
        i,
        s,
        o = new Map(),
        a,
        c = new Map();
      if (t === void 0 || typeof t == "string") r = t ?? "utf-8";else {
        if (r = t.charset ?? "utf-8", t.contentDecoder !== void 0 && (s = t.contentDecoder, o.set(s.name, s)), t.contentDecoders !== void 0) for (let u of t.contentDecoders) o.set(u.name, u);
        if (t.contentTypeDecoder !== void 0 && (a = t.contentTypeDecoder, c.set(a.name, a)), t.contentTypeDecoders !== void 0) for (let u of t.contentTypeDecoders) c.set(u.name, u);
      }
      return a === void 0 && (a = (0, xc.default)().applicationJson.decoder, c.set(a.name, a)), {
        charset: r,
        contentDecoder: s,
        contentDecoders: o,
        contentTypeDecoder: a,
        contentTypeDecoders: c
      };
    }
    n.fromOptions = e;
  })(qc || (qc = {}));
  var Mc = class extends no {
    readable;
    options;
    callback;
    nextMessageLength;
    messageToken;
    buffer;
    partialMessageTimer;
    _partialMessageTimeout;
    readSemaphore;
    constructor(e, t) {
      super(), this.readable = e, this.options = qc.fromOptions(t), this.buffer = (0, xc.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new PC.Semaphore(1);
    }
    set partialMessageTimeout(e) {
      this._partialMessageTimeout = e;
    }
    get partialMessageTimeout() {
      return this._partialMessageTimeout;
    }
    listen(e) {
      this.nextMessageLength = -1, this.messageToken = 0, this.partialMessageTimer = void 0, this.callback = e;
      let t = this.readable.onData(r => {
        this.onData(r);
      });
      return this.readable.onError(r => this.fireError(r)), this.readable.onClose(() => this.fireClose()), t;
    }
    onData(e) {
      try {
        for (this.buffer.append(e);;) {
          if (this.nextMessageLength === -1) {
            let r = this.buffer.tryReadHeaders(!0);
            if (!r) return;
            let i = r.get("content-length");
            if (!i) {
              this.fireError(new Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(r))}`));
              return;
            }
            let s = parseInt(i);
            if (isNaN(s)) {
              this.fireError(new Error(`Content-Length value must be a number. Got ${i}`));
              return;
            }
            this.nextMessageLength = s;
          }
          let t = this.buffer.tryReadBody(this.nextMessageLength);
          if (t === void 0) {
            this.setPartialMessageTimer();
            return;
          }
          this.clearPartialMessageTimer(), this.nextMessageLength = -1, this.readSemaphore.lock(async () => {
            let r = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(t) : t,
              i = await this.options.contentTypeDecoder.decode(r, this.options);
            this.callback(i);
          }).catch(r => {
            this.fireError(r);
          });
        }
      } catch (t) {
        this.fireError(t);
      }
    }
    clearPartialMessageTimer() {
      this.partialMessageTimer && (this.partialMessageTimer.dispose(), this.partialMessageTimer = void 0);
    }
    setPartialMessageTimer() {
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, xc.default)().timer.setTimeout((e, t) => {
        this.partialMessageTimer = void 0, e === this.messageToken && (this.firePartialMessage({
          messageToken: e,
          waitingTime: t
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  St.ReadableStreamMessageReader = Mc;
});