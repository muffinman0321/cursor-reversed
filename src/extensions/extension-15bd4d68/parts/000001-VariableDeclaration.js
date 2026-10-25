var bM = Object.create;
var Ua = Object.defineProperty;
var CM = Object.getOwnPropertyDescriptor;
var vM = Object.getOwnPropertyNames;
var RM = Object.getPrototypeOf,
  yM = Object.prototype.hasOwnProperty;
var $f = (t, e) => () => (t && (e = t(t = 0)), e);
var f = (t, e) => () => (e || t((e = {
    exports: {}
  }).exports, e), e.exports),
  Ql = (t, e) => {
    for (var n in e) Ua(t, n, {
      get: e[n],
      enumerable: !0
    });
  },
  Wf = (t, e, n, r) => {
    if (e && typeof e == "object" || typeof e == "function") for (let i of vM(e)) !yM.call(t, i) && i !== n && Ua(t, i, {
      get: () => e[i],
      enumerable: !(r = CM(e, i)) || r.enumerable
    });
    return t;
  };
var Se = (t, e, n) => (n = t != null ? bM(RM(t)) : {}, Wf(e || !t || !t.__esModule ? Ua(n, "default", {
    value: t,
    enumerable: !0
  }) : n, t)),
  Ba = t => Wf(Ua({}, "__esModule", {
    value: !0
  }), t);
var An = f(Ct => {
  "use strict";

  Object.defineProperty(Ct, "__esModule", {
    value: !0
  });
  Ct.asPromise = Ct.thenable = Ct.typedArray = Ct.stringArray = Ct.array = Ct.func = Ct.error = Ct.number = Ct.string = Ct.boolean = void 0;
  function OM(t) {
    return t === !0 || t === !1;
  }
  Ct.boolean = OM;
  function zf(t) {
    return typeof t == "string" || t instanceof String;
  }
  Ct.string = zf;
  function NM(t) {
    return typeof t == "number" || t instanceof Number;
  }
  Ct.number = NM;
  function IM(t) {
    return t instanceof Error;
  }
  Ct.error = IM;
  function Kf(t) {
    return typeof t == "function";
  }
  Ct.func = Kf;
  function Qf(t) {
    return Array.isArray(t);
  }
  Ct.array = Qf;
  function AM(t) {
    return Qf(t) && t.every(e => zf(e));
  }
  Ct.stringArray = AM;
  function DM(t, e) {
    return Array.isArray(t) && t.every(e);
  }
  Ct.typedArray = DM;
  function Xf(t) {
    return t && Kf(t.then);
  }
  Ct.thenable = Xf;
  function wM(t) {
    return t instanceof Promise ? t : Xf(t) ? new Promise((e, n) => {
      t.then(r => e(r), r => n(r));
    }) : Promise.resolve(t);
  }
  Ct.asPromise = wM;
});
var Si = f(Xt => {
  "use strict";

  Object.defineProperty(Xt, "__esModule", {
    value: !0
  });
  Xt.stringArray = Xt.array = Xt.func = Xt.error = Xt.number = Xt.string = Xt.boolean = void 0;
  function xM(t) {
    return t === !0 || t === !1;
  }
  Xt.boolean = xM;
  function Zf(t) {
    return typeof t == "string" || t instanceof String;
  }
  Xt.string = Zf;
  function MM(t) {
    return typeof t == "number" || t instanceof Number;
  }
  Xt.number = MM;
  function PM(t) {
    return t instanceof Error;
  }
  Xt.error = PM;
  function LM(t) {
    return typeof t == "function";
  }
  Xt.func = LM;
  function jf(t) {
    return Array.isArray(t);
  }
  Xt.array = jf;
  function kM(t) {
    return jf(t) && t.every(e => Zf(e));
  }
  Xt.stringArray = kM;
});
var hd = f(ge => {
  "use strict";

  Object.defineProperty(ge, "__esModule", {
    value: !0
  });
  ge.Message = ge.NotificationType9 = ge.NotificationType8 = ge.NotificationType7 = ge.NotificationType6 = ge.NotificationType5 = ge.NotificationType4 = ge.NotificationType3 = ge.NotificationType2 = ge.NotificationType1 = ge.NotificationType0 = ge.NotificationType = ge.RequestType9 = ge.RequestType8 = ge.RequestType7 = ge.RequestType6 = ge.RequestType5 = ge.RequestType4 = ge.RequestType3 = ge.RequestType2 = ge.RequestType1 = ge.RequestType = ge.RequestType0 = ge.AbstractMessageSignature = ge.ParameterStructures = ge.ResponseError = ge.ErrorCodes = void 0;
  var Hr = Si(),
    Jf;
  (function (t) {
    t.ParseError = -32700, t.InvalidRequest = -32600, t.MethodNotFound = -32601, t.InvalidParams = -32602, t.InternalError = -32603, t.jsonrpcReservedErrorRangeStart = -32099, t.serverErrorStart = -32099, t.MessageWriteError = -32099, t.MessageReadError = -32098, t.PendingResponseRejected = -32097, t.ConnectionInactive = -32096, t.ServerNotInitialized = -32002, t.UnknownErrorCode = -32001, t.jsonrpcReservedErrorRangeEnd = -32e3, t.serverErrorEnd = -32e3;
  })(Jf = ge.ErrorCodes || (ge.ErrorCodes = {}));
  var Xl = class t extends Error {
    constructor(e, n, r) {
      super(n), this.code = Hr.number(e) ? e : Jf.UnknownErrorCode, this.data = r, Object.setPrototypeOf(this, t.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (e.data = this.data), e;
    }
  };
  ge.ResponseError = Xl;
  var mn = class t {
    constructor(e) {
      this.kind = e;
    }
    static is(e) {
      return e === t.auto || e === t.byName || e === t.byPosition;
    }
    toString() {
      return this.kind;
    }
  };
  ge.ParameterStructures = mn;
  mn.auto = new mn("auto");
  mn.byPosition = new mn("byPosition");
  mn.byName = new mn("byName");
  var dt = class {
    constructor(e, n) {
      this.method = e, this.numberOfParams = n;
    }
    get parameterStructures() {
      return mn.auto;
    }
  };
  ge.AbstractMessageSignature = dt;
  var Zl = class extends dt {
    constructor(e) {
      super(e, 0);
    }
  };
  ge.RequestType0 = Zl;
  var jl = class extends dt {
    constructor(e, n = mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  ge.RequestType = jl;
  var Jl = class extends dt {
    constructor(e, n = mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  ge.RequestType1 = Jl;
  var ed = class extends dt {
    constructor(e) {
      super(e, 2);
    }
  };
  ge.RequestType2 = ed;
  var td = class extends dt {
    constructor(e) {
      super(e, 3);
    }
  };
  ge.RequestType3 = td;
  var nd = class extends dt {
    constructor(e) {
      super(e, 4);
    }
  };
  ge.RequestType4 = nd;
  var rd = class extends dt {
    constructor(e) {
      super(e, 5);
    }
  };
  ge.RequestType5 = rd;
  var id = class extends dt {
    constructor(e) {
      super(e, 6);
    }
  };
  ge.RequestType6 = id;
  var od = class extends dt {
    constructor(e) {
      super(e, 7);
    }
  };
  ge.RequestType7 = od;
  var ad = class extends dt {
    constructor(e) {
      super(e, 8);
    }
  };
  ge.RequestType8 = ad;
  var sd = class extends dt {
    constructor(e) {
      super(e, 9);
    }
  };
  ge.RequestType9 = sd;
  var cd = class extends dt {
    constructor(e, n = mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  ge.NotificationType = cd;
  var ld = class extends dt {
    constructor(e) {
      super(e, 0);
    }
  };
  ge.NotificationType0 = ld;
  var dd = class extends dt {
    constructor(e, n = mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  ge.NotificationType1 = dd;
  var ud = class extends dt {
    constructor(e) {
      super(e, 2);
    }
  };
  ge.NotificationType2 = ud;
  var _d = class extends dt {
    constructor(e) {
      super(e, 3);
    }
  };
  ge.NotificationType3 = _d;
  var pd = class extends dt {
    constructor(e) {
      super(e, 4);
    }
  };
  ge.NotificationType4 = pd;
  var md = class extends dt {
    constructor(e) {
      super(e, 5);
    }
  };
  ge.NotificationType5 = md;
  var gd = class extends dt {
    constructor(e) {
      super(e, 6);
    }
  };
  ge.NotificationType6 = gd;
  var fd = class extends dt {
    constructor(e) {
      super(e, 7);
    }
  };
  ge.NotificationType7 = fd;
  var Ed = class extends dt {
    constructor(e) {
      super(e, 8);
    }
  };
  ge.NotificationType8 = Ed;
  var Sd = class extends dt {
    constructor(e) {
      super(e, 9);
    }
  };
  ge.NotificationType9 = Sd;
  var FM;
  (function (t) {
    function e(i) {
      let o = i;
      return o && Hr.string(o.method) && (Hr.string(o.id) || Hr.number(o.id));
    }
    t.isRequest = e;
    function n(i) {
      let o = i;
      return o && Hr.string(o.method) && i.id === void 0;
    }
    t.isNotification = n;
    function r(i) {
      let o = i;
      return o && (o.result !== void 0 || !!o.error) && (Hr.string(o.id) || Hr.number(o.id) || o.id === null);
    }
    t.isResponse = r;
  })(FM = ge.Message || (ge.Message = {}));
});
var bd = f(mr => {
  "use strict";

  var eE;
  Object.defineProperty(mr, "__esModule", {
    value: !0
  });
  mr.LRUCache = mr.LinkedMap = mr.Touch = void 0;
  var rn;
  (function (t) {
    t.None = 0, t.First = 1, t.AsOld = t.First, t.Last = 2, t.AsNew = t.Last;
  })(rn = mr.Touch || (mr.Touch = {}));
  var qa = class {
    constructor() {
      this[eE] = "LinkedMap", this._map = new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
    has(e) {
      return this._map.has(e);
    }
    get(e, n = rn.None) {
      let r = this._map.get(e);
      if (r) return n !== rn.None && this.touch(r, n), r.value;
    }
    set(e, n, r = rn.None) {
      let i = this._map.get(e);
      if (i) i.value = n, r !== rn.None && this.touch(i, r);else {
        switch (i = {
          key: e,
          value: n,
          next: void 0,
          previous: void 0
        }, r) {
          case rn.None:
            this.addItemLast(i);
            break;
          case rn.First:
            this.addItemFirst(i);
            break;
          case rn.Last:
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
      let n = this._map.get(e);
      if (n) return this._map.delete(e), this.removeItem(n), this._size--, n.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      let e = this._head;
      return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
    }
    forEach(e, n) {
      let r = this._state,
        i = this._head;
      for (; i;) {
        if (n ? e.bind(n)(i.value, i.key, this) : e(i.value, i.key, this), this._state !== r) throw new Error("LinkedMap got modified during iteration.");
        i = i.next;
      }
    }
    keys() {
      let e = this._state,
        n = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (n) {
              let i = {
                value: n.key,
                done: !1
              };
              return n = n.next, i;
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
        n = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (n) {
              let i = {
                value: n.value,
                done: !1
              };
              return n = n.next, i;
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
        n = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (n) {
              let i = {
                value: [n.key, n.value],
                done: !1
              };
              return n = n.next, i;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return r;
    }
    [(eE = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) return;
      if (e === 0) {
        this.clear();
        return;
      }
      let n = this._head,
        r = this.size;
      for (; n && r > e;) this._map.delete(n.key), n = n.next, r--;
      this._head = n, this._size = r, n && (n.previous = void 0), this._state++;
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
        let n = e.next,
          r = e.previous;
        if (!n || !r) throw new Error("Invalid list");
        n.previous = r, r.next = n;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, n) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(n !== rn.First && n !== rn.Last)) {
        if (n === rn.First) {
          if (e === this._head) return;
          let r = e.next,
            i = e.previous;
          e === this._tail ? (i.next = void 0, this._tail = i) : (r.previous = i, i.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (n === rn.Last) {
          if (e === this._tail) return;
          let r = e.next,
            i = e.previous;
          e === this._head ? (r.previous = void 0, this._head = r) : (r.previous = i, i.next = r), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      let e = [];
      return this.forEach((n, r) => {
        e.push([r, n]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (let [n, r] of e) this.set(n, r);
    }
  };
  mr.LinkedMap = qa;
  var Td = class extends qa {
    constructor(e, n = 1) {
      super(), this._limit = e, this._ratio = Math.min(Math.max(0, n), 1);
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
    get(e, n = rn.AsNew) {
      return super.get(e, n);
    }
    peek(e) {
      return super.get(e, rn.None);
    }
    set(e, n) {
      return super.set(e, n, rn.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  mr.LRUCache = Td;
});
var tE = f(So => {
  "use strict";

  Object.defineProperty(So, "__esModule", {
    value: !0
  });
  So.Disposable = void 0;
  var UM;
  (function (t) {
    function e(n) {
      return {
        dispose: n
      };
    }
    t.create = e;
  })(UM = So.Disposable || (So.Disposable = {}));
});
var Dr = f(Rd => {
  "use strict";

  Object.defineProperty(Rd, "__esModule", {
    value: !0
  });
  var Cd;
  function vd() {
    if (Cd === void 0) throw new Error("No runtime abstraction layer installed");
    return Cd;
  }
  (function (t) {
    function e(n) {
      if (n === void 0) throw new Error("No runtime abstraction layer provided");
      Cd = n;
    }
    t.install = e;
  })(vd || (vd = {}));
  Rd.default = vd;
});
var hi = f(Vr => {
  "use strict";

  Object.defineProperty(Vr, "__esModule", {
    value: !0
  });
  Vr.Emitter = Vr.Event = void 0;
  var BM = Dr(),
    qM;
  (function (t) {
    let e = {
      dispose() {}
    };
    t.None = function () {
      return e;
    };
  })(qM = Vr.Event || (Vr.Event = {}));
  var yd = class {
      add(e, n = null, r) {
        this._callbacks || (this._callbacks = [], this._contexts = []), this._callbacks.push(e), this._contexts.push(n), Array.isArray(r) && r.push({
          dispose: () => this.remove(e, n)
        });
      }
      remove(e, n = null) {
        if (!this._callbacks) return;
        let r = !1;
        for (let i = 0, o = this._callbacks.length; i < o; i++) if (this._callbacks[i] === e) if (this._contexts[i] === n) {
          this._callbacks.splice(i, 1), this._contexts.splice(i, 1);
          return;
        } else r = !0;
        if (r) throw new Error("When adding a listener with a context, you should remove it with the same context");
      }
      invoke(...e) {
        if (!this._callbacks) return [];
        let n = [],
          r = this._callbacks.slice(0),
          i = this._contexts.slice(0);
        for (let o = 0, a = r.length; o < a; o++) try {
          n.push(r[o].apply(i[o], e));
        } catch (s) {
          (0, BM.default)().console.error(s);
        }
        return n;
      }
      isEmpty() {
        return !this._callbacks || this._callbacks.length === 0;
      }
      dispose() {
        this._callbacks = void 0, this._contexts = void 0;
      }
    },
    Ga = class t {
      constructor(e) {
        this._options = e;
      }
      get event() {
        return this._event || (this._event = (e, n, r) => {
          this._callbacks || (this._callbacks = new yd()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(e, n);
          let i = {
            dispose: () => {
              this._callbacks && (this._callbacks.remove(e, n), i.dispose = t._noop, this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty() && this._options.onLastListenerRemove(this));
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
  Vr.Emitter = Ga;
  Ga._noop = function () {};
});
var Ha = f($r => {
  "use strict";

  Object.defineProperty($r, "__esModule", {
    value: !0
  });
  $r.CancellationTokenSource = $r.CancellationToken = void 0;
  var GM = Dr(),
    YM = Si(),
    Od = hi(),
    Nd;
  (function (t) {
    t.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: Od.Event.None
    }), t.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: Od.Event.None
    });
    function e(n) {
      let r = n;
      return r && (r === t.None || r === t.Cancelled || YM.boolean(r.isCancellationRequested) && !!r.onCancellationRequested);
    }
    t.is = e;
  })(Nd = $r.CancellationToken || ($r.CancellationToken = {}));
  var HM = Object.freeze(function (t, e) {
      let n = (0, GM.default)().timer.setTimeout(t.bind(e), 0);
      return {
        dispose() {
          n.dispose();
        }
      };
    }),
    Ya = class {
      constructor() {
        this._isCancelled = !1;
      }
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? HM : (this._emitter || (this._emitter = new Od.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    Id = class {
      get token() {
        return this._token || (this._token = new Ya()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = Nd.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof Ya && this._token.dispose() : this._token = Nd.None;
      }
    };
  $r.CancellationTokenSource = Id;
});
var nE = f(Ti => {
  "use strict";

  Object.defineProperty(Ti, "__esModule", {
    value: !0
  });
  Ti.SharedArrayReceiverStrategy = Ti.SharedArraySenderStrategy = void 0;
  var VM = Ha(),
    ho;
  (function (t) {
    t.Continue = 0, t.Cancelled = 1;
  })(ho || (ho = {}));
  var Ad = class {
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) return;
      let n = new SharedArrayBuffer(4),
        r = new Int32Array(n, 0, 1);
      r[0] = ho.Continue, this.buffers.set(e.id, n), e.$cancellationData = n;
    }
    async sendCancellation(e, n) {
      let r = this.buffers.get(n);
      if (r === void 0) return;
      let i = new Int32Array(r, 0, 1);
      Atomics.store(i, 0, ho.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  Ti.SharedArraySenderStrategy = Ad;
  var Dd = class {
      constructor(e) {
        this.data = new Int32Array(e, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === ho.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    wd = class {
      constructor(e) {
        this.token = new Dd(e);
      }
      cancel() {}
      dispose() {}
    },
    xd = class {
      constructor() {
        this.kind = "request";
      }
      createCancellationTokenSource(e) {
        let n = e.$cancellationData;
        return n === void 0 ? new VM.CancellationTokenSource() : new wd(n);
      }
    };
  Ti.SharedArrayReceiverStrategy = xd;
});
var Pd = f(Va => {
  "use strict";

  Object.defineProperty(Va, "__esModule", {
    value: !0
  });
  Va.Semaphore = void 0;
  var $M = Dr(),
    Md = class {
      constructor(e = 1) {
        if (e <= 0) throw new Error("Capacity must be greater than 0");
        this._capacity = e, this._active = 0, this._waiting = [];
      }
      lock(e) {
        return new Promise((n, r) => {
          this._waiting.push({
            thunk: e,
            resolve: n,
            reject: r
          }), this.runNext();
        });
      }
      get active() {
        return this._active;
      }
      runNext() {
        this._waiting.length === 0 || this._active === this._capacity || (0, $M.default)().timer.setImmediate(() => this.doRunNext());
      }
      doRunNext() {
        if (this._waiting.length === 0 || this._active === this._capacity) return;
        let e = this._waiting.shift();
        if (this._active++, this._active > this._capacity) throw new Error("To many thunks active");
        try {
          let n = e.thunk();
          n instanceof Promise ? n.then(r => {
            this._active--, e.resolve(r), this.runNext();
          }, r => {
            this._active--, e.reject(r), this.runNext();
          }) : (this._active--, e.resolve(n), this.runNext());
        } catch (n) {
          this._active--, e.reject(n), this.runNext();
        }
      }
    };
  Va.Semaphore = Md;
});
var rE = f(gr => {
  "use strict";

  Object.defineProperty(gr, "__esModule", {
    value: !0
  });
  gr.ReadableStreamMessageReader = gr.AbstractMessageReader = gr.MessageReader = void 0;
  var kd = Dr(),
    bi = Si(),
    Ld = hi(),
    WM = Pd(),
    zM;
  (function (t) {
    function e(n) {
      let r = n;
      return r && bi.func(r.listen) && bi.func(r.dispose) && bi.func(r.onError) && bi.func(r.onClose) && bi.func(r.onPartialMessage);
    }
    t.is = e;
  })(zM = gr.MessageReader || (gr.MessageReader = {}));
  var $a = class {
    constructor() {
      this.errorEmitter = new Ld.Emitter(), this.closeEmitter = new Ld.Emitter(), this.partialMessageEmitter = new Ld.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose();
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
      return e instanceof Error ? e : new Error(`Reader received error. Reason: ${bi.string(e.message) ? e.message : "unknown"}`);
    }
  };
  gr.AbstractMessageReader = $a;
  var Fd;
  (function (t) {
    function e(n) {
      let r,
        i,
        o,
        a = new Map(),
        s,
        c = new Map();
      if (n === void 0 || typeof n == "string") r = n ?? "utf-8";else {
        if (r = n.charset ?? "utf-8", n.contentDecoder !== void 0 && (o = n.contentDecoder, a.set(o.name, o)), n.contentDecoders !== void 0) for (let l of n.contentDecoders) a.set(l.name, l);
        if (n.contentTypeDecoder !== void 0 && (s = n.contentTypeDecoder, c.set(s.name, s)), n.contentTypeDecoders !== void 0) for (let l of n.contentTypeDecoders) c.set(l.name, l);
      }
      return s === void 0 && (s = (0, kd.default)().applicationJson.decoder, c.set(s.name, s)), {
        charset: r,
        contentDecoder: o,
        contentDecoders: a,
        contentTypeDecoder: s,
        contentTypeDecoders: c
      };
    }
    t.fromOptions = e;
  })(Fd || (Fd = {}));
  var Ud = class extends $a {
    constructor(e, n) {
      super(), this.readable = e, this.options = Fd.fromOptions(n), this.buffer = (0, kd.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new WM.Semaphore(1);
    }
    set partialMessageTimeout(e) {
      this._partialMessageTimeout = e;
    }
    get partialMessageTimeout() {
      return this._partialMessageTimeout;
    }
    listen(e) {
      this.nextMessageLength = -1, this.messageToken = 0, this.partialMessageTimer = void 0, this.callback = e;
      let n = this.readable.onData(r => {
        this.onData(r);
      });
      return this.readable.onError(r => this.fireError(r)), this.readable.onClose(() => this.fireClose()), n;
    }
    onData(e) {
      for (this.buffer.append(e);;) {
        if (this.nextMessageLength === -1) {
          let r = this.buffer.tryReadHeaders(!0);
          if (!r) return;
          let i = r.get("content-length");
          if (!i) {
            this.fireError(new Error("Header must provide a Content-Length property."));
            return;
          }
          let o = parseInt(i);
          if (isNaN(o)) {
            this.fireError(new Error("Content-Length value must be a number."));
            return;
          }
          this.nextMessageLength = o;
        }
        let n = this.buffer.tryReadBody(this.nextMessageLength);
        if (n === void 0) {
          this.setPartialMessageTimer();
          return;
        }
        this.clearPartialMessageTimer(), this.nextMessageLength = -1, this.readSemaphore.lock(async () => {
          let r = this.options.contentDecoder !== void 0 ? await this.options.contentDecoder.decode(n) : n,
            i = await this.options.contentTypeDecoder.decode(r, this.options);
          this.callback(i);
        }).catch(r => {
          this.fireError(r);
        });
      }
    }
    clearPartialMessageTimer() {
      this.partialMessageTimer && (this.partialMessageTimer.dispose(), this.partialMessageTimer = void 0);
    }
    setPartialMessageTimer() {
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, kd.default)().timer.setTimeout((e, n) => {
        this.partialMessageTimer = void 0, e === this.messageToken && (this.firePartialMessage({
          messageToken: e,
          waitingTime: n
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  gr.ReadableStreamMessageReader = Ud;
});
var sE = f(fr => {
  "use strict";

  Object.defineProperty(fr, "__esModule", {
    value: !0
  });
  fr.WriteableStreamMessageWriter = fr.AbstractMessageWriter = fr.MessageWriter = void 0;
  var iE = Dr(),
    To = Si(),
    KM = Pd(),
    oE = hi(),
    QM = "Content-Length: ",
    aE = `\r
`,
    XM;
  (function (t) {
    function e(n) {
      let r = n;
      return r && To.func(r.dispose) && To.func(r.onClose) && To.func(r.onError) && To.func(r.write);
    }
    t.is = e;
  })(XM = fr.MessageWriter || (fr.MessageWriter = {}));
  var Wa = class {
    constructor() {
      this.errorEmitter = new oE.Emitter(), this.closeEmitter = new oE.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose(), this.closeEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e, n, r) {
      this.errorEmitter.fire([this.asError(e), n, r]);
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(void 0);
    }
    asError(e) {
      return e instanceof Error ? e : new Error(`Writer received error. Reason: ${To.string(e.message) ? e.message : "unknown"}`);
    }
  };
  fr.AbstractMessageWriter = Wa;
  var Bd;
  (function (t) {
    function e(n) {
      return n === void 0 || typeof n == "string" ? {
        charset: n ?? "utf-8",
        contentTypeEncoder: (0, iE.default)().applicationJson.encoder
      } : {
        charset: n.charset ?? "utf-8",
        contentEncoder: n.contentEncoder,
        contentTypeEncoder: n.contentTypeEncoder ?? (0, iE.default)().applicationJson.encoder
      };
    }
    t.fromOptions = e;
  })(Bd || (Bd = {}));
  var qd = class extends Wa {
    constructor(e, n) {
      super(), this.writable = e, this.options = Bd.fromOptions(n), this.errorCount = 0, this.writeSemaphore = new KM.Semaphore(1), this.writable.onError(r => this.fireError(r)), this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => this.options.contentTypeEncoder.encode(e, this.options).then(r => this.options.contentEncoder !== void 0 ? this.options.contentEncoder.encode(r) : r).then(r => {
        let i = [];
        return i.push(QM, r.byteLength.toString(), aE), i.push(aE), this.doWrite(e, i, r);
      }, r => {
        throw this.fireError(r), r;
      }));
    }
    async doWrite(e, n, r) {
      try {
        return await this.writable.write(n.join(""), "ascii"), this.writable.write(r);
      } catch (i) {
        return this.handleError(i, e), Promise.reject(i);
      }
    }
    handleError(e, n) {
      this.errorCount++, this.fireError(e, n, this.errorCount);
    }
    end() {
      this.writable.end();
    }
  };
  fr.WriteableStreamMessageWriter = qd;
});
var cE = f(za => {
  "use strict";

  Object.defineProperty(za, "__esModule", {
    value: !0
  });
  za.AbstractMessageBuffer = void 0;
  var ZM = 13,
    jM = 10,
    JM = `\r
`,
    Gd = class {
      constructor(e = "utf-8") {
        this._encoding = e, this._chunks = [], this._totalLength = 0;
      }
      get encoding() {
        return this._encoding;
      }
      append(e) {
        let n = typeof e == "string" ? this.fromString(e, this._encoding) : e;
        this._chunks.push(n), this._totalLength += n.byteLength;
      }
      tryReadHeaders(e = !1) {
        if (this._chunks.length === 0) return;
        let n = 0,
          r = 0,
          i = 0,
          o = 0;
        e: for (; r < this._chunks.length;) {
          let l = this._chunks[r];
          for (i = 0; i < l.length;) {
            switch (l[i]) {
              case ZM:
                switch (n) {
                  case 0:
                    n = 1;
                    break;
                  case 2:
                    n = 3;
                    break;
                  default:
                    n = 0;
                }
                break;
              case jM:
                switch (n) {
                  case 1:
                    n = 2;
                    break;
                  case 3:
                    n = 4, i++;
                    break e;
                  default:
                    n = 0;
                }
                break;
              default:
                n = 0;
            }
            i++;
          }
          o += l.byteLength, r++;
        }
        if (n !== 4) return;
        let a = this._read(o + i),
          s = new Map(),
          c = this.toString(a, "ascii").split(JM);
        if (c.length < 2) return s;
        for (let l = 0; l < c.length - 2; l++) {
          let d = c[l],
            _ = d.indexOf(":");
          if (_ === -1) throw new Error("Message header must separate key and value using :");
          let u = d.substr(0, _),
            p = d.substr(_ + 1).trim();
          s.set(e ? u.toLowerCase() : u, p);
        }
        return s;
      }
      tryReadBody(e) {
        if (!(this._totalLength < e)) return this._read(e);
      }
      get numberOfBytes() {
        return this._totalLength;
      }
      _read(e) {
        if (e === 0) return this.emptyBuffer();
        if (e > this._totalLength) throw new Error("Cannot read so many bytes!");
        if (this._chunks[0].byteLength === e) {
          let o = this._chunks[0];
          return this._chunks.shift(), this._totalLength -= e, this.asNative(o);
        }
        if (this._chunks[0].byteLength > e) {
          let o = this._chunks[0],
            a = this.asNative(o, e);
          return this._chunks[0] = o.slice(e), this._totalLength -= e, a;
        }
        let n = this.allocNative(e),
          r = 0,
          i = 0;
        for (; e > 0;) {
          let o = this._chunks[i];
          if (o.byteLength > e) {
            let a = o.slice(0, e);
            n.set(a, r), r += e, this._chunks[i] = o.slice(e), this._totalLength -= e, e -= e;
          } else n.set(o, r), r += o.byteLength, this._chunks.shift(), this._totalLength -= o.byteLength, e -= o.byteLength;
        }
        return n;
      }
    };
  za.AbstractMessageBuffer = Gd;
});