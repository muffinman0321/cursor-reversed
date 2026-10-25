var zb = Object.create;
var Ys = Object.defineProperty;
var Kb = Object.getOwnPropertyDescriptor;
var Bb = Object.getOwnPropertyNames;
var Vb = Object.getPrototypeOf,
  Gb = Object.prototype.hasOwnProperty;
var tp = (n, e) => () => (n && (e = n(n = 0)), e);
var T = (n, e) => () => (e || n((e = {
    exports: {}
  }).exports, e), e.exports),
  Va = (n, e) => {
    for (var t in e) Ys(n, t, {
      get: e[t],
      enumerable: !0
    });
  },
  np = (n, e, t, r) => {
    if (e && typeof e == "object" || typeof e == "function") for (let i of Bb(e)) !Gb.call(n, i) && i !== t && Ys(n, i, {
      get: () => e[i],
      enumerable: !(r = Kb(e, i)) || r.enumerable
    });
    return n;
  };
var wr = (n, e, t) => (t = n != null ? zb(Vb(n)) : {}, np(e || !n || !n.__esModule ? Ys(t, "default", {
    value: n,
    enumerable: !0
  }) : t, n)),
  Yi = n => np(Ys({}, "__esModule", {
    value: !0
  }), n);
var Zt = T(Yt => {
  "use strict";

  Object.defineProperty(Yt, "__esModule", {
    value: !0
  });
  Yt.boolean = Xb;
  Yt.string = rp;
  Yt.number = Jb;
  Yt.error = Qb;
  Yt.func = ip;
  Yt.array = sp;
  Yt.stringArray = Yb;
  Yt.typedArray = Zb;
  Yt.thenable = op;
  Yt.asPromise = eC;
  function Xb(n) {
    return n === !0 || n === !1;
  }
  function rp(n) {
    return typeof n == "string" || n instanceof String;
  }
  function Jb(n) {
    return typeof n == "number" || n instanceof Number;
  }
  function Qb(n) {
    return n instanceof Error;
  }
  function ip(n) {
    return typeof n == "function";
  }
  function sp(n) {
    return Array.isArray(n);
  }
  function Yb(n) {
    return sp(n) && n.every(e => rp(e));
  }
  function Zb(n, e) {
    return Array.isArray(n) && n.every(e);
  }
  function op(n) {
    return n && ip(n.then);
  }
  function eC(n) {
    return n instanceof Promise ? n : op(n) ? new Promise((e, t) => {
      n.then(r => e(r), r => t(r));
    }) : Promise.resolve(n);
  }
});
var hi = T(Vn => {
  "use strict";

  Object.defineProperty(Vn, "__esModule", {
    value: !0
  });
  Vn.boolean = tC;
  Vn.string = ap;
  Vn.number = nC;
  Vn.error = rC;
  Vn.func = iC;
  Vn.array = cp;
  Vn.stringArray = sC;
  function tC(n) {
    return n === !0 || n === !1;
  }
  function ap(n) {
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
  function cp(n) {
    return Array.isArray(n);
  }
  function sC(n) {
    return cp(n) && n.every(e => ap(e));
  }
});
var yc = T(Z => {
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
  var Kr = cC(hi()),
    Ga;
  (function (n) {
    n.ParseError = -32700, n.InvalidRequest = -32600, n.MethodNotFound = -32601, n.InvalidParams = -32602, n.InternalError = -32603, n.jsonrpcReservedErrorRangeStart = -32099, n.serverErrorStart = -32099, n.MessageWriteError = -32099, n.MessageReadError = -32098, n.PendingResponseRejected = -32097, n.ConnectionInactive = -32096, n.ServerNotInitialized = -32002, n.UnknownErrorCode = -32001, n.jsonrpcReservedErrorRangeEnd = -32e3, n.serverErrorEnd = -32e3;
  })(Ga || (Z.ErrorCodes = Ga = {}));
  var Xa = class n extends Error {
    code;
    data;
    constructor(e, t, r) {
      super(t), this.code = Kr.number(e) ? e : Ga.UnknownErrorCode, this.data = r, Object.setPrototypeOf(this, n.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (e.data = this.data), e;
    }
  };
  Z.ResponseError = Xa;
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
  var je = class {
    method;
    numberOfParams;
    constructor(e, t) {
      this.method = e, this.numberOfParams = t;
    }
    get parameterStructures() {
      return Dr.auto;
    }
  };
  Z.AbstractMessageSignature = je;
  var Ja = class extends je {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  Z.RequestType0 = Ja;
  var Qa = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.RequestType = Qa;
  var Ya = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.RequestType1 = Ya;
  var Za = class extends je {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  Z.RequestType2 = Za;
  var ec = class extends je {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  Z.RequestType3 = ec;
  var tc = class extends je {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  Z.RequestType4 = tc;
  var nc = class extends je {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  Z.RequestType5 = nc;
  var rc = class extends je {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  Z.RequestType6 = rc;
  var ic = class extends je {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  Z.RequestType7 = ic;
  var sc = class extends je {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  Z.RequestType8 = sc;
  var oc = class extends je {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  Z.RequestType9 = oc;
  var ac = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.NotificationType = ac;
  var cc = class extends je {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  Z.NotificationType0 = cc;
  var uc = class extends je {
    _parameterStructures;
    _;
    constructor(e, t = Dr.auto) {
      super(e, 1), this._parameterStructures = t;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  Z.NotificationType1 = uc;
  var lc = class extends je {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  Z.NotificationType2 = lc;
  var dc = class extends je {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  Z.NotificationType3 = dc;
  var fc = class extends je {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  Z.NotificationType4 = fc;
  var hc = class extends je {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  Z.NotificationType5 = hc;
  var pc = class extends je {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  Z.NotificationType6 = pc;
  var gc = class extends je {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  Z.NotificationType7 = gc;
  var mc = class extends je {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  Z.NotificationType8 = mc;
  var _c = class extends je {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  Z.NotificationType9 = _c;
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
var bc = T(Sr => {
  "use strict";

  Object.defineProperty(Sr, "__esModule", {
    value: !0
  });
  Sr.LRUCache = Sr.LinkedMap = Sr.Touch = void 0;
  var vt;
  (function (n) {
    n.None = 0, n.First = 1, n.AsOld = n.First, n.Last = 2, n.AsNew = n.Last;
  })(vt || (Sr.Touch = vt = {}));
  var Zs = class {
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
    get(e, t = vt.None) {
      let r = this._map.get(e);
      if (r) return t !== vt.None && this.touch(r, t), r.value;
    }
    set(e, t, r = vt.None) {
      let i = this._map.get(e);
      if (i) i.value = t, r !== vt.None && this.touch(i, r);else {
        switch (i = {
          key: e,
          value: t,
          next: void 0,
          previous: void 0
        }, r) {
          case vt.None:
            this.addItemLast(i);
            break;
          case vt.First:
            this.addItemFirst(i);
            break;
          case vt.Last:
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
      if (!(t !== vt.First && t !== vt.Last)) {
        if (t === vt.First) {
          if (e === this._head) return;
          let r = e.next,
            i = e.previous;
          e === this._tail ? (i.next = void 0, this._tail = i) : (r.previous = i, i.next = r), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (t === vt.Last) {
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
  Sr.LinkedMap = Zs;
  var vc = class extends Zs {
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
    get(e, t = vt.AsNew) {
      return super.get(e, t);
    }
    peek(e) {
      return super.get(e, vt.None);
    }
    set(e, t) {
      return super.set(e, t, vt.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  Sr.LRUCache = vc;
});
var dp = T(eo => {
  "use strict";

  Object.defineProperty(eo, "__esModule", {
    value: !0
  });
  eo.Disposable = void 0;
  var lp;
  (function (n) {
    function e(t) {
      return {
        dispose: t
      };
    }
    n.create = e;
  })(lp || (eo.Disposable = lp = {}));
});
var Pr = T(Dc => {
  "use strict";

  Object.defineProperty(Dc, "__esModule", {
    value: !0
  });
  var Cc;
  function wc() {
    if (Cc === void 0) throw new Error("No runtime abstraction layer installed");
    return Cc;
  }
  (function (n) {
    function e(t) {
      if (t === void 0) throw new Error("No runtime abstraction layer provided");
      Cc = t;
    }
    n.install = e;
  })(wc || (wc = {}));
  Dc.default = wc;
});
var pi = T(Rr => {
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
    fp;
  (function (n) {
    let e = {
      dispose() {}
    };
    n.None = function () {
      return e;
    };
  })(fp || (Rr.Event = fp = {}));
  var Sc = class {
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
    Pc = class n {
      _options;
      static _noop = function () {};
      _event;
      _callbacks;
      constructor(e) {
        this._options = e;
      }
      get event() {
        return this._event || (this._event = (e, t, r) => {
          this._callbacks || (this._callbacks = new Sc()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(e, t);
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
  Rr.Emitter = Pc;
});
var ro = T(Nt => {
  "use strict";

  var dC = Nt && Nt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    fC = Nt && Nt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    hC = Nt && Nt.__importStar || (function () {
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
    pC = Nt && Nt.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(Nt, "__esModule", {
    value: !0
  });
  Nt.CancellationTokenSource = Nt.CancellationToken = void 0;
  var gC = pC(Pr()),
    mC = hC(hi()),
    Rc = pi(),
    to;
  (function (n) {
    n.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: Rc.Event.None
    }), n.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: Rc.Event.None
    });
    function e(t) {
      let r = t;
      return r && (r === n.None || r === n.Cancelled || mC.boolean(r.isCancellationRequested) && !!r.onCancellationRequested);
    }
    n.is = e;
  })(to || (Nt.CancellationToken = to = {}));
  var _C = Object.freeze(function (n, e) {
      let t = (0, gC.default)().timer.setTimeout(n.bind(e), 0);
      return {
        dispose() {
          t.dispose();
        }
      };
    }),
    no = class {
      _isCancelled = !1;
      _emitter;
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? _C : (this._emitter || (this._emitter = new Rc.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    Tc = class {
      _token;
      get token() {
        return this._token || (this._token = new no()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = to.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof no && this._token.dispose() : this._token = to.None;
      }
    };
  Nt.CancellationTokenSource = Tc;
});
var hp = T(gi => {
  "use strict";

  Object.defineProperty(gi, "__esModule", {
    value: !0
  });
  gi.SharedArrayReceiverStrategy = gi.SharedArraySenderStrategy = void 0;
  var yC = ro(),
    Zi;
  (function (n) {
    n.Continue = 0, n.Cancelled = 1;
  })(Zi || (Zi = {}));
  var Oc = class {
    buffers;
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) return;
      let t = new SharedArrayBuffer(4),
        r = new Int32Array(t, 0, 1);
      r[0] = Zi.Continue, this.buffers.set(e.id, t), e.$cancellationData = t;
    }
    async sendCancellation(e, t) {
      let r = this.buffers.get(t);
      if (r === void 0) return;
      let i = new Int32Array(r, 0, 1);
      Atomics.store(i, 0, Zi.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  gi.SharedArraySenderStrategy = Oc;
  var Ec = class {
      data;
      constructor(e) {
        this.data = new Int32Array(e, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === Zi.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    qc = class {
      token;
      constructor(e) {
        this.token = new Ec(e);
      }
      cancel() {}
      dispose() {}
    },
    xc = class {
      kind = "request";
      createCancellationTokenSource(e) {
        let t = e.$cancellationData;
        return t === void 0 ? new yC.CancellationTokenSource() : new qc(t);
      }
    };
  gi.SharedArrayReceiverStrategy = xc;
});
var Ic = T(mi => {
  "use strict";

  var vC = mi && mi.__importDefault || function (n) {
    return n && n.__esModule ? n : {
      default: n
    };
  };
  Object.defineProperty(mi, "__esModule", {
    value: !0
  });
  mi.Semaphore = void 0;
  var bC = vC(Pr()),
    Mc = class {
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
  mi.Semaphore = Mc;
});
var gp = T(bt => {
  "use strict";

  var CC = bt && bt.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    wC = bt && bt.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    DC = bt && bt.__importStar || (function () {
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
    SC = bt && bt.__importDefault || function (n) {
      return n && n.__esModule ? n : {
        default: n
      };
    };
  Object.defineProperty(bt, "__esModule", {
    value: !0
  });
  bt.ReadableStreamMessageReader = bt.AbstractMessageReader = bt.MessageReader = void 0;
  var jc = SC(Pr()),
    _i = DC(hi()),
    Nc = pi(),
    PC = Ic(),
    pp;
  (function (n) {
    function e(t) {
      let r = t;
      return r && _i.func(r.listen) && _i.func(r.dispose) && _i.func(r.onError) && _i.func(r.onClose) && _i.func(r.onPartialMessage);
    }
    n.is = e;
  })(pp || (bt.MessageReader = pp = {}));
  var io = class {
    errorEmitter;
    closeEmitter;
    partialMessageEmitter;
    constructor() {
      this.errorEmitter = new Nc.Emitter(), this.closeEmitter = new Nc.Emitter(), this.partialMessageEmitter = new Nc.Emitter();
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
      return e instanceof Error ? e : new Error(`Reader received error. Reason: ${_i.string(e.message) ? e.message : "unknown"}`);
    }
  };
  bt.AbstractMessageReader = io;
  var Fc;
  (function (n) {
    function e(t) {
      let r,
        i,
        s,
        o = new Map(),
        a,
        u = new Map();
      if (t === void 0 || typeof t == "string") r = t ?? "utf-8";else {
        if (r = t.charset ?? "utf-8", t.contentDecoder !== void 0 && (s = t.contentDecoder, o.set(s.name, s)), t.contentDecoders !== void 0) for (let l of t.contentDecoders) o.set(l.name, l);
        if (t.contentTypeDecoder !== void 0 && (a = t.contentTypeDecoder, u.set(a.name, a)), t.contentTypeDecoders !== void 0) for (let l of t.contentTypeDecoders) u.set(l.name, l);
      }
      return a === void 0 && (a = (0, jc.default)().applicationJson.decoder, u.set(a.name, a)), {
        charset: r,
        contentDecoder: s,
        contentDecoders: o,
        contentTypeDecoder: a,
        contentTypeDecoders: u
      };
    }
    n.fromOptions = e;
  })(Fc || (Fc = {}));
  var Lc = class extends io {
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
      super(), this.readable = e, this.options = Fc.fromOptions(t), this.buffer = (0, jc.default)().messageBuffer.create(this.options.charset), this._partialMessageTimeout = 1e4, this.nextMessageLength = -1, this.messageToken = 0, this.readSemaphore = new PC.Semaphore(1);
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
      this.clearPartialMessageTimer(), !(this._partialMessageTimeout <= 0) && (this.partialMessageTimer = (0, jc.default)().timer.setTimeout((e, t) => {
        this.partialMessageTimer = void 0, e === this.messageToken && (this.firePartialMessage({
          messageToken: e,
          waitingTime: t
        }), this.setPartialMessageTimer());
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout));
    }
  };
  bt.ReadableStreamMessageReader = Lc;
});