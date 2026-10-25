var sC = Object.create;
var eo = Object.defineProperty;
var oC = Object.getOwnPropertyDescriptor;
var aC = Object.getOwnPropertyNames;
var cC = Object.getPrototypeOf,
  uC = Object.prototype.hasOwnProperty;
var sp = (n, e) => () => (n && (e = n(n = 0)), e);
var I = (n, e) => () => (e || n((e = {
    exports: {}
  }).exports, e), e.exports),
  Xa = (n, e) => {
    for (var t in e) eo(n, t, {
      get: e[t],
      enumerable: !0
    });
  },
  op = (n, e, t, r) => {
    if (e && typeof e == "object" || typeof e == "function") for (let i of aC(e)) !uC.call(n, i) && i !== t && eo(n, i, {
      get: () => e[i],
      enumerable: !(r = oC(e, i)) || r.enumerable
    });
    return n;
  };
var Yi = (n, e, t) => (t = n != null ? sC(cC(n)) : {}, op(e || !n || !n.__esModule ? eo(t, "default", {
    value: n,
    enumerable: !0
  }) : t, n)),
  Zi = n => op(eo({}, "__esModule", {
    value: !0
  }), n);
var hi = I(Gn => {
  "use strict";

  Object.defineProperty(Gn, "__esModule", {
    value: !0
  });
  Gn.boolean = lC;
  Gn.string = ap;
  Gn.number = dC;
  Gn.error = fC;
  Gn.func = hC;
  Gn.array = cp;
  Gn.stringArray = pC;
  function lC(n) {
    return n === !0 || n === !1;
  }
  function ap(n) {
    return typeof n == "string" || n instanceof String;
  }
  function dC(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function fC(n) {
    return n instanceof Error;
  }
  function hC(n) {
    return typeof n == "function";
  }
  function cp(n) {
    return Array.isArray(n);
  }
  function pC(n) {
    return cp(n) && n.every(e => ap(e));
  }
});
var bc = I(Z => {
  "use strict";

  var gC = Z && Z.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    mC = Z && Z.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    yC = Z && Z.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && gC(t, e, r[i]);
        return mC(t, e), t;
      };
    })();
  Object.defineProperty(Z, "__esModule", {
    value: !0
  });
  Z.Message = Z.NotificationType9 = Z.NotificationType8 = Z.NotificationType7 = Z.NotificationType6 = Z.NotificationType5 = Z.NotificationType4 = Z.NotificationType3 = Z.NotificationType2 = Z.NotificationType1 = Z.NotificationType0 = Z.NotificationType = Z.RequestType9 = Z.RequestType8 = Z.RequestType7 = Z.RequestType6 = Z.RequestType5 = Z.RequestType4 = Z.RequestType3 = Z.RequestType2 = Z.RequestType1 = Z.RequestType = Z.RequestType0 = Z.AbstractMessageSignature = Z.ParameterStructures = Z.ResponseError = Z.ErrorCodes = void 0;
  var Kr = yC(hi()),
    Ja;
  (function (n) {
    n.ParseError = -32700, n.InvalidRequest = -32600, n.MethodNotFound = -32601, n.InvalidParams = -32602, n.InternalError = -32603, n.jsonrpcReservedErrorRangeStart = -32099, n.serverErrorStart = -32099, n.MessageWriteError = -32099, n.MessageReadError = -32098, n.PendingResponseRejected = -32097, n.ConnectionInactive = -32096, n.ServerNotInitialized = -32002, n.UnknownErrorCode = -32001, n.jsonrpcReservedErrorRangeEnd = -32e3, n.serverErrorEnd = -32e3;
  })(Ja || (Z.ErrorCodes = Ja = {}));
  var Qa = class n extends Error {
    code;
    data;
    constructor(e, t, r) {
      super(t), this.code = Kr.number(e) ? e : Ja.UnknownErrorCode, this.data = r, Object.setPrototypeOf(this, n.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (e.data = this.data), e;
    }
  };
  Z.ResponseError = Qa;
  var Sr = class n {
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
  Z.ParameterStructures = Sr;
  var je = class {
    method;
    numberOfParams;
    constructor(e, t) {
      this.method = e, this.numberOfParams = t;
    }
    get parameterStructures() {
      return Sr.auto;
    }
  };
  Z.AbstractMessageSignature = je;
  var Ya = class extends je {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  Z.RequestType0 = Ya;
  var Za = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Sr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.RequestType = Za;
  var ec = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Sr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.RequestType1 = ec;
  var tc = class extends je {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  Z.RequestType2 = tc;
  var nc = class extends je {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  Z.RequestType3 = nc;
  var rc = class extends je {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  Z.RequestType4 = rc;
  var ic = class extends je {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  Z.RequestType5 = ic;
  var sc = class extends je {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  Z.RequestType6 = sc;
  var oc = class extends je {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  Z.RequestType7 = oc;
  var ac = class extends je {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  Z.RequestType8 = ac;
  var cc = class extends je {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  Z.RequestType9 = cc;
  var uc = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Sr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.NotificationType = uc;
  var lc = class extends je {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  Z.NotificationType0 = lc;
  var dc = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Sr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.NotificationType1 = dc;
  var fc = class extends je {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  Z.NotificationType2 = fc;
  var hc = class extends je {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  Z.NotificationType3 = hc;
  var pc = class extends je {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  Z.NotificationType4 = pc;
  var gc = class extends je {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  Z.NotificationType5 = gc;
  var mc = class extends je {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  Z.NotificationType6 = mc;
  var yc = class extends je {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  Z.NotificationType7 = yc;
  var _c = class extends je {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  Z.NotificationType8 = _c;
  var vc = class extends je {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  Z.NotificationType9 = vc;
  var up;
  (function (n) {
    function e(i) {
      let s = i;
      return s && Kr.string(s.method) && (Kr.string(s.id) || Kr.number(s.id));
    }
    n.isRequest = e;
    function t(i) {
      let s = i;
      return s && Kr.string(s.method) && i.id === void 0;
    }
    n.isNotification = t;
    function r(i) {
      let s = i;
      return s && (s.result !== void 0 || !!s.error) && (Kr.string(s.id) || Kr.number(s.id) || s.id === null);
    }
    n.isResponse = r;
  })(up || (Z.Message = up = {}));
});
var wc = I(Dr => {
  "use strict";

  Object.defineProperty(Dr, "__esModule", {
    value: !0
  });
  Dr.LRUCache = Dr.LinkedMap = Dr.Touch = void 0;
  var bt;
  (function (n) {
    n.None = 0, n.First = 1, n.AsOld = n.First, n.Last = 2, n.AsNew = n.Last;
  })(bt || (Dr.Touch = bt = {}));
  var to = class {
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
    get(e, t = bt.None) {
      let r = this._map.get(e);
      if (r) return t !== bt.None && this.touch(r, t), r.value;
    }
    set(e, t, r = bt.None) {
      let i = this._map.get(e);
      if (i) i.value = t, r !== bt.None && this.touch(i, r);else {
        switch (i = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, r) {
          case bt.None:
            this.addItemLast(i);
            break;
          case bt.First:
            this.addItemFirst(i);
            break;
          case bt.Last:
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
      if (!(t !== bt.First && t !== bt.Last)) {
        if (t === bt.First) {
          if (e === this._head) return;
          let r = e.next,
            i = e.previous;
          e === this._tail ? (i.next = void 0, this._tail = i) : (r.previous = i, i.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === bt.Last) {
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
  Dr.LinkedMap = to;
  var Cc = class extends to {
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
    get(e, t = bt.AsNew) {
      return super.get(e, t);
    }
    peek(e) {
      return super.get(e, bt.None);
    }
    set(e, t) {
      return super.set(e, t, bt.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  Dr.LRUCache = Cc;
});
var dp = I(no => {
  "use strict";

  Object.defineProperty(no, "__esModule", {
    value: !0
  });
  no.Disposable = void 0;
  var lp;
  (function (n) {
    function e(t) {
      return {
        dispose: t
      };
    }
    n.create = e;
  })(lp || (no.Disposable = lp = {}));
});
var Pr = I(Pc => {
  "use strict";

  Object.defineProperty(Pc, "__esModule", {
    value: !0
  });
  var Sc;
  function Dc() {
    if (Sc === void 0) throw new Error("No runtime abstraction layer installed");
    return Sc;
  }
  (function (n) {
    function e(t) {
      if (t === void 0) throw new Error("No runtime abstraction layer provided");
      Sc = t;
    }
    n.install = e;
  })(Dc || (Dc = {}));
  Pc.default = Dc;
});
var pi = I(Rr => {
  "use strict";

  var _C = Rr && Rr.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(Rr, "__esModule", {
    value: !0
  });
  Rr.Emitter = Rr.Event = void 0;
  var vC = _C(Pr()),
    fp;
  (function (n) {
    let e = {
      dispose() {}
    };
    n.None = function () {
      return e;
    };
  })(fp || (Rr.Event = fp = {}));
  var Rc = class {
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
          (0, vC.default)().console.error(a);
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
    Tc = class n {
      _options;
      static _noop = function () {};
      _event;
      _callbacks;
      constructor(e) {
        this._options = e;
      }
      get event() {
        return this._event || (this._event = (e, t, r) => {
          this._callbacks || (this._callbacks = new Rc()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(e, t);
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
  Rr.Emitter = Tc;
});
var so = I(jt => {
  "use strict";

  var bC = jt && jt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    CC = jt && jt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    wC = jt && jt.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && bC(t, e, r[i]);
        return CC(t, e), t;
      };
    })(),
    SC = jt && jt.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(jt, "__esModule", {
    value: !0
  });
  jt.CancellationTokenSource = jt.CancellationToken = void 0;
  var DC = SC(Pr()),
    PC = wC(hi()),
    Oc = pi(),
    ro;
  (function (n) {
    n.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: Oc.Event.None
    }), n.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: Oc.Event.None
    });
    function e(t) {
      let r = t;
      return r && (r === n.None || r === n.Cancelled || PC.boolean(r.isCancellationRequested) && !!r.onCancellationRequested);
    }
    n.is = e;
  })(ro || (jt.CancellationToken = ro = {}));
  var RC = Object.freeze(function (n, e) {
      let t = (0, DC.default)().timer.setTimeout(n.bind(e), 0);
      return {
        dispose() {
          t.dispose();
        }
      };
    }),
    io = class {
      _isCancelled = !1;
      _emitter;
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? RC : (this._emitter || (this._emitter = new Oc.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    Ec = class {
      _token;
      get token() {
        return this._token || (this._token = new io()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = ro.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof io && this._token.dispose() : this._token = ro.None;
      }
    };
  jt.CancellationTokenSource = Ec;
});
var hp = I(gi => {
  "use strict";

  Object.defineProperty(gi, "__esModule", {
    value: !0
  });
  gi.SharedArrayReceiverStrategy = gi.SharedArraySenderStrategy = void 0;
  var TC = so(),
    es;
  (function (n) {
    n.Continue = 0, n.Cancelled = 1;
  })(es || (es = {}));
  var xc = class {
    buffers;
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) return;
      let t = new SharedArrayBuffer(4),
        r = new Int32Array(t, 0, 1);
      r[0] = es.Continue, this.buffers.set(e.id, t), e.$cancellationData = t;
    }
    async sendCancellation(e, t) {
      let r = this.buffers.get(t);
      if (r === void 0) return;
      let i = new Int32Array(r, 0, 1);
      Atomics.store(i, 0, es.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  gi.SharedArraySenderStrategy = xc;
  var qc = class {
      data;
      constructor(e) {
        this.data = new Int32Array(e, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === es.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    Mc = class {
      token;
      constructor(e) {
        this.token = new qc(e);
      }
      cancel() {}
      dispose() {}
    },
    Ic = class {
      kind = "request";
      createCancellationTokenSource(e) {
        let t = e.$cancellationData;
        return t === void 0 ? new TC.CancellationTokenSource() : new Mc(t);
      }
    };
  gi.SharedArrayReceiverStrategy = Ic;
});
var Nc = I(mi => {
  "use strict";

  var OC = mi && mi.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(mi, "__esModule", {
    value: !0
  });
  mi.Semaphore = void 0;
  var EC = OC(Pr()),
    jc = class {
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
        this._waiting.length === 0 || this._active === this._capacity || (0, EC.default)().timer.setImmediate(() => this.doRunNext());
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
  mi.Semaphore = jc;
});
var gp = I(Ct => {
  "use strict";

  var xC = Ct && Ct.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    qC = Ct && Ct.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    MC = Ct && Ct.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && xC(t, e, r[i]);
        return qC(t, e), t;
      };
    })(),
    IC = Ct && Ct.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(Ct, "__esModule", {
    value: !0
  });
  Ct.ReadableStreamMessageReader = Ct.AbstractMessageReader = Ct.MessageReader = void 0;
  var Lc = IC(Pr()),
    yi = MC(hi()),
    Fc = pi(),
    jC = Nc(),
    pp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && yi.func(r.listen) && yi.func(r.dispose) && yi.func(r.onError) && yi.func(r.onClose) && yi.func(r.onPartialMessage);
    }
    n.is = e;
  })(pp || (Ct.MessageReader = pp = {}));
  var oo = class {
    errorEmitter;
    closeEmitter;
    partialMessageEmitter;
    constructor() {
      this.errorEmitter = new Fc.Emitter(), this.closeEmitter = new Fc.Emitter(), this.partialMessageEmitter = new Fc.Emitter();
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
      return e instanceof Error ? e : new Error(`Reader received error. Reason: ${yi.string(e.message) ? e.message : "unknown"}`);
    }
  };
  Ct.AbstractMessageReader = oo;
  var Ac;
  (function (n) {
    function e(t) {
      let r,
        i,
        s,
        o = new Map(),
        a,
        c = new Map();
      if (t === void 0 || typeof t == "string") r = t ?? "utf-8";else {
        if (r = t.charset ?? "utf-8", t.contentDecoder !== void 0 && (s = t.contentDecoder, o.set(s.name, s)), t.contentDecoders !== void 0) for (let l of t.contentDecoders) o.set(l.name, l);
        if (t.contentTypeDecoder !== void 0 && (a = t.contentTypeDecoder, c.set(a.name, a)), t.contentTypeDecoders !== void 0) for (let l of t.contentTypeDecoders) c.set(l.name, l);
      }
      return a === void 0 && (a = (0, Lc.default)().applicationJson.decoder, c.set(a.name, a)), {
        charset: r,
        contentDecoder: s,
        contentDecoders: o,
        contentTypeDecoder: a,
        contentTypeDecoders: c
      };
    }
    n.fromOptions = e;
  })(Ac || (Ac = {}));
  var kc = class extends oo {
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
      super(), this.readable = e, this.options = Ac.fromOptions(t), this.buffer = (0, Lc.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new jC.Semaphore(1);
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
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, Lc.default)().timer.setTimeout((e, t) => {
        this.partialMessageTimer = void 0, e === this.messageToken && (this.firePartialMessage({
          messageToken: e,
          waitingTime: t
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  Ct.ReadableStreamMessageReader = kc;
});