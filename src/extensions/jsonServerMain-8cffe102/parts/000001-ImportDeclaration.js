import { createRequire } from 'module';
const require = createRequire(import.meta.url);
var Am = Object.create;
var Xr = Object.defineProperty;
var qm = Object.getOwnPropertyDescriptor;
var Im = Object.getOwnPropertyNames;
var Lm = Object.getPrototypeOf,
  Fm = Object.prototype.hasOwnProperty;
var ge = (e => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, {
  get: (t, n) => (typeof require < "u" ? require : t)[n]
}) : e)(function (e) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + e + '" is not supported');
});
var re = (e, t) => () => (e && (t = e(e = 0)), t);
var B = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports),
  $m = (e, t) => {
    for (var n in t) Xr(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  Ou = (e, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let i of Im(t)) !Fm.call(e, i) && i !== n && Xr(e, i, {
      get: () => t[i],
      enumerable: !(r = qm(t, i)) || r.enumerable
    });
    return e;
  };
var Xe = (e, t, n) => (n = e != null ? Am(Lm(e)) : {}, Ou(t || !e || !e.__esModule ? Xr(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e)),
  Zo = e => Ou(Xr({}, "__esModule", {
    value: !0
  }), e);
var wt = B((Wv, Cu) => {
  "use strict";

  var Qo = Object.defineProperty,
    Vm = Object.getOwnPropertyDescriptor,
    Wm = Object.getOwnPropertyNames,
    Um = Object.prototype.hasOwnProperty,
    Hm = (e, t) => {
      for (var n in t) Qo(e, n, {
        get: t[n],
        enumerable: !0
      });
    },
    Bm = (e, t, n, r) => {
      if (t && typeof t == "object" || typeof t == "function") for (let i of Wm(t)) !Um.call(e, i) && i !== n && Qo(e, i, {
        get: () => t[i],
        enumerable: !(r = Vm(t, i)) || r.enumerable
      });
      return e;
    },
    zm = e => Bm(Qo({}, "__esModule", {
      value: !0
    }), e),
    Mu = {};
  Hm(Mu, {
    config: () => Qm,
    t: () => Nu
  });
  Cu.exports = zm(Mu);
  var Jm = ge("fs"),
    Gm = ge("fs/promises");
  async function Xm(e) {
    if (e.protocol === "file:") return await (0, Gm.readFile)(e, "utf8");
    if (e.protocol === "http:" || e.protocol === "https:") {
      let t = await fetch(e.toString(), {
        headers: {
          "Accept-Encoding": "gzip, deflate",
          Accept: "application/json"
        },
        redirect: "follow"
      });
      if (!t.ok) {
        let r = `Unexpected ${t.status} response while trying to read ${e}`;
        try {
          r += `: ${await t.text()}`;
        } catch {}
        throw new Error(r);
      }
      return await t.text();
    }
    throw new Error("Unsupported protocol");
  }
  function Zm(e) {
    return (0, Jm.readFileSync)(e, "utf8");
  }
  var gr;
  function Qm(e) {
    if ("contents" in e) {
      typeof e.contents == "string" ? gr = JSON.parse(e.contents) : gr = e.contents;
      return;
    }
    if ("fsPath" in e) {
      let t = Zm(e.fsPath),
        n = JSON.parse(t);
      gr = Ru(n) ? n.contents.bundle : n;
      return;
    }
    if (e.uri) {
      let t = e.uri;
      return typeof e.uri == "string" && (t = new URL(e.uri)), new Promise((n, r) => {
        Xm(t).then(i => {
          try {
            let o = JSON.parse(i);
            gr = Ru(o) ? o.contents.bundle : o, n();
          } catch (o) {
            r(o);
          }
        }).catch(i => {
          r(i);
        });
      });
    }
  }
  function Nu(...e) {
    let t = e[0],
      n,
      r,
      i;
    if (typeof t == "string") n = t, r = t, e.splice(0, 1), i = !e || typeof e[0] != "object" ? e : e[0];else if (t instanceof Array) {
      let s = e.slice(1);
      if (t.length !== s.length + 1) throw new Error("expected a string as the first argument to l10n.t");
      let a = t[0];
      for (let p = 1; p < t.length; p++) a += `{${p - 1}}` + t[p];
      return Nu(a, ...s);
    } else r = t.message, n = r, t.comment && t.comment.length > 0 && (n += `/${Array.isArray(t.comment) ? t.comment.join("") : t.comment}`), i = t.args ?? {};
    let o = gr?.[n];
    return o ? typeof o == "string" ? Zr(o, i) : o.comment ? Zr(o.message, i) : Zr(r, i) : Zr(r, i);
  }
  var Ym = /{([^}]+)}/g;
  function Zr(e, t) {
    return Object.keys(t).length === 0 ? e : e.replace(Ym, (n, r) => t[r] ?? n);
  }
  function Ru(e) {
    return typeof e?.contents?.bundle == "object" && typeof e?.version == "string";
  }
});
var Qr = B(pt => {
  "use strict";

  Object.defineProperty(pt, "__esModule", {
    value: !0
  });
  pt.boolean = Km;
  pt.string = ju;
  pt.number = eg;
  pt.error = tg;
  pt.func = Eu;
  pt.array = Au;
  pt.stringArray = ng;
  pt.typedArray = rg;
  pt.thenable = ig;
  function Km(e) {
    return e === !0 || e === !1;
  }
  function ju(e) {
    return typeof e == "string" || e instanceof String;
  }
  function eg(e) {
    return typeof e == "number" || e instanceof Number;
  }
  function tg(e) {
    return e instanceof Error;
  }
  function Eu(e) {
    return typeof e == "function";
  }
  function Au(e) {
    return Array.isArray(e);
  }
  function ng(e) {
    return Au(e) && e.every(t => ju(t));
  }
  function rg(e, t) {
    return Array.isArray(e) && e.every(t);
  }
  function ig(e) {
    return e && Eu(e.then);
  }
});
var kn = B(Ct => {
  "use strict";

  Object.defineProperty(Ct, "__esModule", {
    value: !0
  });
  Ct.boolean = og;
  Ct.string = qu;
  Ct.number = sg;
  Ct.error = ag;
  Ct.func = cg;
  Ct.array = Iu;
  Ct.stringArray = ug;
  function og(e) {
    return e === !0 || e === !1;
  }
  function qu(e) {
    return typeof e == "string" || e instanceof String;
  }
  function sg(e) {
    return typeof e == "number" || e instanceof Number;
  }
  function ag(e) {
    return e instanceof Error;
  }
  function cg(e) {
    return typeof e == "function";
  }
  function Iu(e) {
    return Array.isArray(e);
  }
  function ug(e) {
    return Iu(e) && e.every(t => qu(t));
  }
});
var Ds = B(J => {
  "use strict";

  var lg = J && J.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    fg = J && J.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    dg = J && J.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && lg(n, t, r[i]);
        return fg(n, t), n;
      };
    })();
  Object.defineProperty(J, "__esModule", {
    value: !0
  });
  J.Message = J.NotificationType9 = J.NotificationType8 = J.NotificationType7 = J.NotificationType6 = J.NotificationType5 = J.NotificationType4 = J.NotificationType3 = J.NotificationType2 = J.NotificationType1 = J.NotificationType0 = J.NotificationType = J.RequestType9 = J.RequestType8 = J.RequestType7 = J.RequestType6 = J.RequestType5 = J.RequestType4 = J.RequestType3 = J.RequestType2 = J.RequestType1 = J.RequestType = J.RequestType0 = J.AbstractMessageSignature = J.ParameterStructures = J.ResponseError = J.ErrorCodes = void 0;
  var pn = dg(kn()),
    Yo;
  (function (e) {
    e.ParseError = -32700, e.InvalidRequest = -32600, e.MethodNotFound = -32601, e.InvalidParams = -32602, e.InternalError = -32603, e.jsonrpcReservedErrorRangeStart = -32099, e.serverErrorStart = -32099, e.MessageWriteError = -32099, e.MessageReadError = -32098, e.PendingResponseRejected = -32097, e.ConnectionInactive = -32096, e.ServerNotInitialized = -32002, e.UnknownErrorCode = -32001, e.jsonrpcReservedErrorRangeEnd = -32e3, e.serverErrorEnd = -32e3;
  })(Yo || (J.ErrorCodes = Yo = {}));
  var Ko = class e extends Error {
    code;
    data;
    constructor(t, n, r) {
      super(n), this.code = pn.number(t) ? t : Yo.UnknownErrorCode, this.data = r, Object.setPrototypeOf(this, e.prototype);
    }
    toJson() {
      let t = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (t.data = this.data), t;
    }
  };
  J.ResponseError = Ko;
  var Bt = class e {
    kind;
    static auto = new e("auto");
    static byPosition = new e("byPosition");
    static byName = new e("byName");
    constructor(t) {
      this.kind = t;
    }
    static is(t) {
      return t === e.auto || t === e.byName || t === e.byPosition;
    }
    toString() {
      return this.kind;
    }
  };
  J.ParameterStructures = Bt;
  var pe = class {
    method;
    numberOfParams;
    constructor(t, n) {
      this.method = t, this.numberOfParams = n;
    }
    get parameterStructures() {
      return Bt.auto;
    }
  };
  J.AbstractMessageSignature = pe;
  var es = class extends pe {
    _;
    constructor(t) {
      super(t, 0);
    }
  };
  J.RequestType0 = es;
  var ts = class extends pe {
    _parameterStructures;
    _;
    constructor(t, n = Bt.auto) {
      super(t, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  J.RequestType = ts;
  var ns = class extends pe {
    _parameterStructures;
    _;
    constructor(t, n = Bt.auto) {
      super(t, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  J.RequestType1 = ns;
  var rs = class extends pe {
    _;
    constructor(t) {
      super(t, 2);
    }
  };
  J.RequestType2 = rs;
  var is = class extends pe {
    _;
    constructor(t) {
      super(t, 3);
    }
  };
  J.RequestType3 = is;
  var os = class extends pe {
    _;
    constructor(t) {
      super(t, 4);
    }
  };
  J.RequestType4 = os;
  var ss = class extends pe {
    _;
    constructor(t) {
      super(t, 5);
    }
  };
  J.RequestType5 = ss;
  var as = class extends pe {
    _;
    constructor(t) {
      super(t, 6);
    }
  };
  J.RequestType6 = as;
  var cs = class extends pe {
    _;
    constructor(t) {
      super(t, 7);
    }
  };
  J.RequestType7 = cs;
  var us = class extends pe {
    _;
    constructor(t) {
      super(t, 8);
    }
  };
  J.RequestType8 = us;
  var ls = class extends pe {
    _;
    constructor(t) {
      super(t, 9);
    }
  };
  J.RequestType9 = ls;
  var fs = class extends pe {
    _parameterStructures;
    _;
    constructor(t, n = Bt.auto) {
      super(t, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  J.NotificationType = fs;
  var ds = class extends pe {
    _;
    constructor(t) {
      super(t, 0);
    }
  };
  J.NotificationType0 = ds;
  var ps = class extends pe {
    _parameterStructures;
    _;
    constructor(t, n = Bt.auto) {
      super(t, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  J.NotificationType1 = ps;
  var hs = class extends pe {
    _;
    constructor(t) {
      super(t, 2);
    }
  };
  J.NotificationType2 = hs;
  var ms = class extends pe {
    _;
    constructor(t) {
      super(t, 3);
    }
  };
  J.NotificationType3 = ms;
  var gs = class extends pe {
    _;
    constructor(t) {
      super(t, 4);
    }
  };
  J.NotificationType4 = gs;
  var ys = class extends pe {
    _;
    constructor(t) {
      super(t, 5);
    }
  };
  J.NotificationType5 = ys;
  var bs = class extends pe {
    _;
    constructor(t) {
      super(t, 6);
    }
  };
  J.NotificationType6 = bs;
  var vs = class extends pe {
    _;
    constructor(t) {
      super(t, 7);
    }
  };
  J.NotificationType7 = vs;
  var _s = class extends pe {
    _;
    constructor(t) {
      super(t, 8);
    }
  };
  J.NotificationType8 = _s;
  var ws = class extends pe {
    _;
    constructor(t) {
      super(t, 9);
    }
  };
  J.NotificationType9 = ws;
  var Lu;
  (function (e) {
    function t(i) {
      let o = i;
      return o && pn.string(o.method) && (pn.string(o.id) || pn.number(o.id));
    }
    e.isRequest = t;
    function n(i) {
      let o = i;
      return o && pn.string(o.method) && i.id === void 0;
    }
    e.isNotification = n;
    function r(i) {
      let o = i;
      return o && (o.result !== void 0 || !!o.error) && (pn.string(o.id) || pn.number(o.id) || o.id === null);
    }
    e.isResponse = r;
  })(Lu || (J.Message = Lu = {}));
});
var Ps = B(zt => {
  "use strict";

  Object.defineProperty(zt, "__esModule", {
    value: !0
  });
  zt.LRUCache = zt.LinkedMap = zt.Touch = void 0;
  var $e;
  (function (e) {
    e.None = 0, e.First = 1, e.AsOld = e.First, e.Last = 2, e.AsNew = e.Last;
  })($e || (zt.Touch = $e = {}));
  var Yr = class {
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
    before(t) {
      let n = this._map.get(t);
      return n ? n.previous?.value : void 0;
    }
    after(t) {
      let n = this._map.get(t);
      return n ? n.next?.value : void 0;
    }
    has(t) {
      return this._map.has(t);
    }
    get(t, n = $e.None) {
      let r = this._map.get(t);
      if (r) return n !== $e.None && this.touch(r, n), r.value;
    }
    set(t, n, r = $e.None) {
      let i = this._map.get(t);
      if (i) i.value = n, r !== $e.None && this.touch(i, r);else {
        switch (i = {
          key: t,
          value: n,
          next: void 0,
          previous: void 0
        }, r) {
          case $e.None:
            this.addItemLast(i);
            break;
          case $e.First:
            this.addItemFirst(i);
            break;
          case $e.Last:
            this.addItemLast(i);
            break;
          default:
            this.addItemLast(i);
            break;
        }
        this._map.set(t, i), this._size++;
      }
      return this;
    }
    delete(t) {
      return !!this.remove(t);
    }
    remove(t) {
      let n = this._map.get(t);
      if (n) return this._map.delete(t), this.removeItem(n), this._size--, n.value;
    }
    shift() {
      if (!this._head && !this._tail) return;
      if (!this._head || !this._tail) throw new Error("Invalid list");
      let t = this._head;
      return this._map.delete(t.key), this.removeItem(t), this._size--, t.value;
    }
    forEach(t, n) {
      let r = this._state,
        i = this._head;
      for (; i;) {
        if (n ? t.bind(n)(i.value, i.key, this) : t(i.value, i.key, this), this._state !== r) throw new Error("LinkedMap got modified during iteration.");
        i = i.next;
      }
    }
    keys() {
      let t = this._state,
        n = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== t) throw new Error("LinkedMap got modified during iteration.");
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
      let t = this._state,
        n = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== t) throw new Error("LinkedMap got modified during iteration.");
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
      let t = this._state,
        n = this._head,
        r = {
          [Symbol.iterator]: () => r,
          next: () => {
            if (this._state !== t) throw new Error("LinkedMap got modified during iteration.");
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
    [Symbol.iterator]() {
      return this.entries();
    }
    trimOld(t) {
      if (t >= this.size) return;
      if (t === 0) {
        this.clear();
        return;
      }
      let n = this._head,
        r = this.size;
      for (; n && r > t;) this._map.delete(n.key), n = n.next, r--;
      this._head = n, this._size = r, n && (n.previous = void 0), this._state++;
    }
    addItemFirst(t) {
      if (!this._head && !this._tail) this._tail = t;else if (this._head) t.next = this._head, this._head.previous = t;else throw new Error("Invalid list");
      this._head = t, this._state++;
    }
    addItemLast(t) {
      if (!this._head && !this._tail) this._head = t;else if (this._tail) t.previous = this._tail, this._tail.next = t;else throw new Error("Invalid list");
      this._tail = t, this._state++;
    }
    removeItem(t) {
      if (t === this._head && t === this._tail) this._head = void 0, this._tail = void 0;else if (t === this._head) {
        if (!t.next) throw new Error("Invalid list");
        t.next.previous = void 0, this._head = t.next;
      } else if (t === this._tail) {
        if (!t.previous) throw new Error("Invalid list");
        t.previous.next = void 0, this._tail = t.previous;
      } else {
        let n = t.next,
          r = t.previous;
        if (!n || !r) throw new Error("Invalid list");
        n.previous = r, r.next = n;
      }
      t.next = void 0, t.previous = void 0, this._state++;
    }
    touch(t, n) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(n !== $e.First && n !== $e.Last)) {
        if (n === $e.First) {
          if (t === this._head) return;
          let r = t.next,
            i = t.previous;
          t === this._tail ? (i.next = void 0, this._tail = i) : (r.previous = i, i.next = r), t.previous = void 0, t.next = this._head, this._head.previous = t, this._head = t, this._state++;
        } else if (n === $e.Last) {
          if (t === this._tail) return;
          let r = t.next,
            i = t.previous;
          t === this._head ? (r.previous = void 0, this._head = r) : (r.previous = i, i.next = r), t.next = void 0, t.previous = this._tail, this._tail.next = t, this._tail = t, this._state++;
        }
      }
    }
    toJSON() {
      let t = [];
      return this.forEach((n, r) => {
        t.push([r, n]);
      }), t;
    }
    fromJSON(t) {
      this.clear();
      for (let [n, r] of t) this.set(n, r);
    }
  };
  zt.LinkedMap = Yr;
  var Ss = class extends Yr {
    _limit;
    _ratio;
    constructor(t, n = 1) {
      super(), this._limit = t, this._ratio = Math.min(Math.max(0, n), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(t) {
      this._limit = t, this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(t) {
      this._ratio = Math.min(Math.max(0, t), 1), this.checkTrim();
    }
    get(t, n = $e.AsNew) {
      return super.get(t, n);
    }
    peek(t) {
      return super.get(t, $e.None);
    }
    set(t, n) {
      return super.set(t, n, $e.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  zt.LRUCache = Ss;
});
var $u = B(Kr => {
  "use strict";

  Object.defineProperty(Kr, "__esModule", {
    value: !0
  });
  Kr.Disposable = void 0;
  var Fu;
  (function (e) {
    function t(n) {
      return {
        dispose: n
      };
    }
    e.create = t;
  })(Fu || (Kr.Disposable = Fu = {}));
});
var Jt = B(ks => {
  "use strict";

  Object.defineProperty(ks, "__esModule", {
    value: !0
  });
  var xs;
  function Ts() {
    if (xs === void 0) throw new Error("No runtime abstraction layer installed");
    return xs;
  }
  (function (e) {
    function t(n) {
      if (n === void 0) throw new Error("No runtime abstraction layer provided");
      xs = n;
    }
    e.install = t;
  })(Ts || (Ts = {}));
  ks.default = Ts;
});
var On = B(Gt => {
  "use strict";

  var pg = Gt && Gt.__importDefault || function (e) {
    return e && e.__esModule ? e : {
      default: e
    };
  };
  Object.defineProperty(Gt, "__esModule", {
    value: !0
  });
  Gt.Emitter = Gt.Event = void 0;
  var hg = pg(Jt()),
    Vu;
  (function (e) {
    let t = {
      dispose() {}
    };
    e.None = function () {
      return t;
    };
  })(Vu || (Gt.Event = Vu = {}));
  var Os = class {
      _callbacks;
      _contexts;
      add(t, n = null, r) {
        this._callbacks || (this._callbacks = [], this._contexts = []), this._callbacks.push(t), this._contexts.push(n), Array.isArray(r) && r.push({
          dispose: () => this.remove(t, n)
        });
      }
      remove(t, n = null) {
        if (!this._callbacks) return;
        let r = !1;
        for (let i = 0, o = this._callbacks.length; i < o; i++) if (this._callbacks[i] === t) if (this._contexts[i] === n) {
          this._callbacks.splice(i, 1), this._contexts.splice(i, 1);
          return;
        } else r = !0;
        if (r) throw new Error("When adding a listener with a context, you should remove it with the same context");
      }
      invoke(...t) {
        if (!this._callbacks) return [];
        let n = [],
          r = this._callbacks.slice(0),
          i = this._contexts.slice(0);
        for (let o = 0, s = r.length; o < s; o++) try {
          n.push(r[o].apply(i[o], t));
        } catch (a) {
          (0, hg.default)().console.error(a);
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
    Rs = class e {
      _options;
      static _noop = function () {};
      _event;
      _callbacks;
      constructor(t) {
        this._options = t;
      }
      get event() {
        return this._event || (this._event = (t, n, r) => {
          this._callbacks || (this._callbacks = new Os()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(t, n);
          let i = {
            dispose: () => {
              this._callbacks && (this._callbacks.remove(t, n), i.dispose = e._noop, this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty() && this._options.onLastListenerRemove(this));
            }
          };
          return Array.isArray(r) && r.push(i), i;
        }), this._event;
      }
      fire(t) {
        this._callbacks && this._callbacks.invoke.call(this._callbacks, t);
      }
      dispose() {
        this._callbacks && (this._callbacks.dispose(), this._callbacks = void 0);
      }
    };
  Gt.Emitter = Rs;
});
var ni = B(Ze => {
  "use strict";

  var mg = Ze && Ze.__createBinding || (Object.create ? (function (e, t, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(t, n);
      (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return t[n];
        }
      }), Object.defineProperty(e, r, i);
    }) : (function (e, t, n, r) {
      r === void 0 && (r = n), e[r] = t[n];
    })),
    gg = Ze && Ze.__setModuleDefault || (Object.create ? (function (e, t) {
      Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
      });
    }) : function (e, t) {
      e.default = t;
    }),
    yg = Ze && Ze.__importStar || (function () {
      var e = function (t) {
        return e = Object.getOwnPropertyNames || function (n) {
          var r = [];
          for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (r[r.length] = i);
          return r;
        }, e(t);
      };
      return function (t) {
        if (t && t.__esModule) return t;
        var n = {};
        if (t != null) for (var r = e(t), i = 0; i < r.length; i++) r[i] !== "default" && mg(n, t, r[i]);
        return gg(n, t), n;
      };
    })(),
    bg = Ze && Ze.__importDefault || function (e) {
      return e && e.__esModule ? e : {
        default: e
      };
    };
  Object.defineProperty(Ze, "__esModule", {
    value: !0
  });
  Ze.CancellationTokenSource = Ze.CancellationToken = void 0;
  var vg = bg(Jt()),
    _g = yg(kn()),
    Ms = On(),
    ei;
  (function (e) {
    e.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: Ms.Event.None
    }), e.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: Ms.Event.None
    });
    function t(n) {
      let r = n;
      return r && (r === e.None || r === e.Cancelled || _g.boolean(r.isCancellationRequested) && !!r.onCancellationRequested);
    }
    e.is = t;
  })(ei || (Ze.CancellationToken = ei = {}));
  var wg = Object.freeze(function (e, t) {
      let n = (0, vg.default)().timer.setTimeout(e.bind(t), 0);
      return {
        dispose() {
          n.dispose();
        }
      };
    }),
    ti = class {
      _isCancelled = !1;
      _emitter;
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? wg : (this._emitter || (this._emitter = new Ms.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    Ns = class {
      _token;
      get token() {
        return this._token || (this._token = new ti()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = ei.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof ti && this._token.dispose() : this._token = ei.None;
      }
    };
  Ze.CancellationTokenSource = Ns;
});
var Wu = B(Rn => {
  "use strict";

  Object.defineProperty(Rn, "__esModule", {
    value: !0
  });
  Rn.SharedArrayReceiverStrategy = Rn.SharedArraySenderStrategy = void 0;
  var Dg = ni(),
    yr;
  (function (e) {
    e.Continue = 0, e.Cancelled = 1;
  })(yr || (yr = {}));
  var Cs = class {
    buffers;
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(t) {
      if (t.id === null) return;
      let n = new SharedArrayBuffer(4),
        r = new Int32Array(n, 0, 1);
      r[0] = yr.Continue, this.buffers.set(t.id, n), t.$cancellationData = n;
    }
    async sendCancellation(t, n) {
      let r = this.buffers.get(n);
      if (r === void 0) return;
      let i = new Int32Array(r, 0, 1);
      Atomics.store(i, 0, yr.Cancelled);
    }
    cleanup(t) {
      this.buffers.delete(t);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  Rn.SharedArraySenderStrategy = Cs;
  var js = class {
      data;
      constructor(t) {
        this.data = new Int32Array(t, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === yr.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    Es = class {
      token;
      constructor(t) {
        this.token = new js(t);
      }
      cancel() {}
      dispose() {}
    },
    As = class {
      kind = "request";
      createCancellationTokenSource(t) {
        let n = t.$cancellationData;
        return n === void 0 ? new Dg.CancellationTokenSource() : new Es(n);
      }
    };
  Rn.SharedArrayReceiverStrategy = As;
});
var Is = B(Mn => {
  "use strict";

  var Sg = Mn && Mn.__importDefault || function (e) {
    return e && e.__esModule ? e : {
      default: e
    };
  };
  Object.defineProperty(Mn, "__esModule", {
    value: !0
  });
  Mn.Semaphore = void 0;
  var Pg = Sg(Jt()),
    qs = class {
      _capacity;
      _active;
      _waiting;
      constructor(t = 1) {
        if (t <= 0) throw new Error("Capacity must be greater than 0");
        this._capacity = t, this._active = 0, this._waiting = [];
      }
      lock(t) {
        return new Promise((n, r) => {
          this._waiting.push({
            thunk: t,
            resolve: n,
            reject: r
          }), this.runNext();
        });
      }
      get active() {
        return this._active;
      }
      runNext() {
        this._waiting.length === 0 || this._active === this._capacity || (0, Pg.default)().timer.setImmediate(() => this.doRunNext());
      }
      doRunNext() {
        if (this._waiting.length === 0 || this._active === this._capacity) return;
        let t = this._waiting.shift();
        if (this._active++, this._active > this._capacity) throw new Error("Too many thunks active");
        try {
          let n = t.thunk();
          n instanceof Promise ? n.then(r => {
            this._active--, t.resolve(r), this.runNext();
          }, r => {
            this._active--, t.reject(r), this.runNext();
          }) : (this._active--, t.resolve(n), this.runNext());
        } catch (n) {
          this._active--, t.reject(n), this.runNext();
        }
      }
    };
  Mn.Semaphore = qs;
});