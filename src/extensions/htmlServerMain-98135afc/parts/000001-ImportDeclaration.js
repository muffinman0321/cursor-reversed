import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const __filename = require('url').fileURLToPath(import.meta.url);
const __dirname = require('path').dirname(__filename);
var A0 = Object.create;
var la = Object.defineProperty;
var x0 = Object.getOwnPropertyDescriptor;
var k0 = Object.getOwnPropertyNames;
var E0 = Object.getPrototypeOf,
  M0 = Object.prototype.hasOwnProperty;
var xt = (t => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(t, {
  get: (e, n) => (typeof require < "u" ? require : e)[n]
}) : t)(function (t) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + t + '" is not supported');
});
var J = (t, e) => () => (t && (e = t(t = 0)), e);
var ne = (t, e) => () => (e || t((e = {
    exports: {}
  }).exports, e), e.exports),
  up = (t, e) => {
    for (var n in e) la(t, n, {
      get: e[n],
      enumerable: !0
    });
  },
  pp = (t, e, n, i) => {
    if (e && typeof e == "object" || typeof e == "function") for (let r of k0(e)) !M0.call(t, r) && r !== n && la(t, r, {
      get: () => e[r],
      enumerable: !(i = x0(e, r)) || i.enumerable
    });
    return t;
  };
var He = (t, e, n) => (n = t != null ? A0(E0(t)) : {}, pp(e || !t || !t.__esModule ? la(n, "default", {
    value: t,
    enumerable: !0
  }) : n, t)),
  Vl = t => pp(la({}, "__esModule", {
    value: !0
  }), t);
var ot = ne((nA, bp) => {
  "use strict";

  var Gl = Object.defineProperty,
    T0 = Object.getOwnPropertyDescriptor,
    D0 = Object.getOwnPropertyNames,
    R0 = Object.prototype.hasOwnProperty,
    I0 = (t, e) => {
      for (var n in e) Gl(t, n, {
        get: e[n],
        enumerable: !0
      });
    },
    P0 = (t, e, n, i) => {
      if (e && typeof e == "object" || typeof e == "function") for (let r of D0(e)) !R0.call(t, r) && r !== n && Gl(t, r, {
        get: () => e[r],
        enumerable: !(i = T0(e, r)) || i.enumerable
      });
      return t;
    },
    O0 = t => P0(Gl({}, "__esModule", {
      value: !0
    }), t),
    fp = {};
  I0(fp, {
    config: () => U0,
    t: () => gp
  });
  bp.exports = O0(fp);
  var z0 = xt("fs"),
    N0 = xt("fs/promises");
  async function L0(t) {
    if (t.protocol === "file:") return await (0, N0.readFile)(t, "utf8");
    if (t.protocol === "http:" || t.protocol === "https:") {
      let e = await fetch(t.toString(), {
        headers: {
          "Accept-Encoding": "gzip, deflate",
          Accept: "application/json"
        },
        redirect: "follow"
      });
      if (!e.ok) {
        let i = `Unexpected ${e.status} response while trying to read ${t}`;
        try {
          i += `: ${await e.text()}`;
        } catch {}
        throw new Error(i);
      }
      return await e.text();
    }
    throw new Error("Unsupported protocol");
  }
  function W0(t) {
    return (0, z0.readFileSync)(t, "utf8");
  }
  var ts;
  function U0(t) {
    if ("contents" in t) {
      typeof t.contents == "string" ? ts = JSON.parse(t.contents) : ts = t.contents;
      return;
    }
    if ("fsPath" in t) {
      let e = W0(t.fsPath),
        n = JSON.parse(e);
      ts = mp(n) ? n.contents.bundle : n;
      return;
    }
    if (t.uri) {
      let e = t.uri;
      return typeof t.uri == "string" && (e = new URL(t.uri)), new Promise((n, i) => {
        L0(e).then(r => {
          try {
            let s = JSON.parse(r);
            ts = mp(s) ? s.contents.bundle : s, n();
          } catch (s) {
            i(s);
          }
        }).catch(r => {
          i(r);
        });
      });
    }
  }
  function gp(...t) {
    let e = t[0],
      n,
      i,
      r;
    if (typeof e == "string") n = e, i = e, t.splice(0, 1), r = !t || typeof t[0] != "object" ? t : t[0];else if (e instanceof Array) {
      let a = t.slice(1);
      if (e.length !== a.length + 1) throw new Error("expected a string as the first argument to l10n.t");
      let l = e[0];
      for (let o = 1; o < e.length; o++) l += `{${o - 1}}` + e[o];
      return gp(l, ...a);
    } else i = e.message, n = i, e.comment && e.comment.length > 0 && (n += `/${Array.isArray(e.comment) ? e.comment.join("") : e.comment}`), r = e.args ?? {};
    let s = ts?.[n];
    return s ? typeof s == "string" ? ca(s, r) : s.comment ? ca(s.message, r) : ca(i, r) : ca(i, r);
  }
  var q0 = /{([^}]+)}/g;
  function ca(t, e) {
    return Object.keys(e).length === 0 ? t : t.replace(q0, (n, i) => e[i] ?? n);
  }
  function mp(t) {
    return typeof t?.contents?.bundle == "object" && typeof t?.version == "string";
  }
});
var ha = ne(Bt => {
  "use strict";

  Object.defineProperty(Bt, "__esModule", {
    value: !0
  });
  Bt.boolean = H0;
  Bt.string = wp;
  Bt.number = B0;
  Bt.error = j0;
  Bt.func = _p;
  Bt.array = vp;
  Bt.stringArray = $0;
  Bt.typedArray = V0;
  Bt.thenable = G0;
  function H0(t) {
    return t === !0 || t === !1;
  }
  function wp(t) {
    return typeof t == "string" || t instanceof String;
  }
  function B0(t) {
    return typeof t == "number" || t instanceof Number;
  }
  function j0(t) {
    return t instanceof Error;
  }
  function _p(t) {
    return typeof t == "function";
  }
  function vp(t) {
    return Array.isArray(t);
  }
  function $0(t) {
    return vp(t) && t.every(e => wp(e));
  }
  function V0(t, e) {
    return Array.isArray(t) && t.every(e);
  }
  function G0(t) {
    return t && _p(t.then);
  }
});
var Vi = ne(gn => {
  "use strict";

  Object.defineProperty(gn, "__esModule", {
    value: !0
  });
  gn.boolean = K0;
  gn.string = Sp;
  gn.number = J0;
  gn.error = Y0;
  gn.func = X0;
  gn.array = yp;
  gn.stringArray = Z0;
  function K0(t) {
    return t === !0 || t === !1;
  }
  function Sp(t) {
    return typeof t == "string" || t instanceof String;
  }
  function J0(t) {
    return typeof t == "number" || t instanceof Number;
  }
  function Y0(t) {
    return t instanceof Error;
  }
  function X0(t) {
    return typeof t == "function";
  }
  function yp(t) {
    return Array.isArray(t);
  }
  function Z0(t) {
    return yp(t) && t.every(e => Sp(e));
  }
});
var wc = ne(se => {
  "use strict";

  var Q0 = se && se.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    e2 = se && se.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    t2 = se && se.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && Q0(n, e, i[r]);
        return e2(n, e), n;
      };
    })();
  Object.defineProperty(se, "__esModule", {
    value: !0
  });
  se.Message = se.NotificationType9 = se.NotificationType8 = se.NotificationType7 = se.NotificationType6 = se.NotificationType5 = se.NotificationType4 = se.NotificationType3 = se.NotificationType2 = se.NotificationType1 = se.NotificationType0 = se.NotificationType = se.RequestType9 = se.RequestType8 = se.RequestType7 = se.RequestType6 = se.RequestType5 = se.RequestType4 = se.RequestType3 = se.RequestType2 = se.RequestType1 = se.RequestType = se.RequestType0 = se.AbstractMessageSignature = se.ParameterStructures = se.ResponseError = se.ErrorCodes = void 0;
  var vi = t2(Vi()),
    Kl;
  (function (t) {
    t.ParseError = -32700, t.InvalidRequest = -32600, t.MethodNotFound = -32601, t.InvalidParams = -32602, t.InternalError = -32603, t.jsonrpcReservedErrorRangeStart = -32099, t.serverErrorStart = -32099, t.MessageWriteError = -32099, t.MessageReadError = -32098, t.PendingResponseRejected = -32097, t.ConnectionInactive = -32096, t.ServerNotInitialized = -32002, t.UnknownErrorCode = -32001, t.jsonrpcReservedErrorRangeEnd = -32e3, t.serverErrorEnd = -32e3;
  })(Kl || (se.ErrorCodes = Kl = {}));
  var Jl = class t extends Error {
    code;
    data;
    constructor(e, n, i) {
      super(n), this.code = vi.number(e) ? e : Kl.UnknownErrorCode, this.data = i, Object.setPrototypeOf(this, t.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (e.data = this.data), e;
    }
  };
  se.ResponseError = Jl;
  var Un = class t {
    kind;
    static auto = new t("auto");
    static byPosition = new t("byPosition");
    static byName = new t("byName");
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
  se.ParameterStructures = Un;
  var Me = class {
    method;
    numberOfParams;
    constructor(e, n) {
      this.method = e, this.numberOfParams = n;
    }
    get parameterStructures() {
      return Un.auto;
    }
  };
  se.AbstractMessageSignature = Me;
  var Yl = class extends Me {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  se.RequestType0 = Yl;
  var Xl = class extends Me {
    _parameterStructures;
    _;
    constructor(e, n = Un.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  se.RequestType = Xl;
  var Zl = class extends Me {
    _parameterStructures;
    _;
    constructor(e, n = Un.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  se.RequestType1 = Zl;
  var Ql = class extends Me {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  se.RequestType2 = Ql;
  var ec = class extends Me {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  se.RequestType3 = ec;
  var tc = class extends Me {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  se.RequestType4 = tc;
  var nc = class extends Me {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  se.RequestType5 = nc;
  var ic = class extends Me {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  se.RequestType6 = ic;
  var rc = class extends Me {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  se.RequestType7 = rc;
  var sc = class extends Me {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  se.RequestType8 = sc;
  var ac = class extends Me {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  se.RequestType9 = ac;
  var oc = class extends Me {
    _parameterStructures;
    _;
    constructor(e, n = Un.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  se.NotificationType = oc;
  var lc = class extends Me {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  se.NotificationType0 = lc;
  var cc = class extends Me {
    _parameterStructures;
    _;
    constructor(e, n = Un.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  se.NotificationType1 = cc;
  var hc = class extends Me {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  se.NotificationType2 = hc;
  var dc = class extends Me {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  se.NotificationType3 = dc;
  var uc = class extends Me {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  se.NotificationType4 = uc;
  var pc = class extends Me {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  se.NotificationType5 = pc;
  var mc = class extends Me {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  se.NotificationType6 = mc;
  var fc = class extends Me {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  se.NotificationType7 = fc;
  var gc = class extends Me {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  se.NotificationType8 = gc;
  var bc = class extends Me {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  se.NotificationType9 = bc;
  var Fp;
  (function (t) {
    function e(r) {
      let s = r;
      return s && vi.string(s.method) && (vi.string(s.id) || vi.number(s.id));
    }
    t.isRequest = e;
    function n(r) {
      let s = r;
      return s && vi.string(s.method) && r.id === void 0;
    }
    t.isNotification = n;
    function i(r) {
      let s = r;
      return s && (s.result !== void 0 || !!s.error) && (vi.string(s.id) || vi.number(s.id) || s.id === null);
    }
    t.isResponse = i;
  })(Fp || (se.Message = Fp = {}));
});
var vc = ne(qn => {
  "use strict";

  Object.defineProperty(qn, "__esModule", {
    value: !0
  });
  qn.LRUCache = qn.LinkedMap = qn.Touch = void 0;
  var lt;
  (function (t) {
    t.None = 0, t.First = 1, t.AsOld = t.First, t.Last = 2, t.AsNew = t.Last;
  })(lt || (qn.Touch = lt = {}));
  var da = class {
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
      let n = this._map.get(e);
      return n ? n.previous?.value : void 0;
    }
    after(e) {
      let n = this._map.get(e);
      return n ? n.next?.value : void 0;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, n = lt.None) {
      let i = this._map.get(e);
      if (i) return n !== lt.None && this.touch(i, n), i.value;
    }
    set(e, n, i = lt.None) {
      let r = this._map.get(e);
      if (r) r.value = n, i !== lt.None && this.touch(r, i);else {
        switch (r = {
          key: e,
          value: n,
          next: void 0,
          previous: void 0
        }, i) {
          case lt.None:
            this.addItemLast(r);
            break;
          case lt.First:
            this.addItemFirst(r);
            break;
          case lt.Last:
            this.addItemLast(r);
            break;
          default:
            this.addItemLast(r);
            break;
        }
        this._map.set(e, r), this._size++;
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
      let i = this._state,
        r = this._head;
      for (; r;) {
        if (n ? e.bind(n)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== i) throw new Error("LinkedMap got modified during iteration.");
        r = r.next;
      }
    }
    keys() {
      let e = this._state,
        n = this._head,
        i = {
          [Symbol.iterator]: () => i,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (n) {
              let r = {
                value: n.key,
                done: !1
              };
              return n = n.next, r;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return i;
    }
    values() {
      let e = this._state,
        n = this._head,
        i = {
          [Symbol.iterator]: () => i,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (n) {
              let r = {
                value: n.value,
                done: !1
              };
              return n = n.next, r;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return i;
    }
    entries() {
      let e = this._state,
        n = this._head,
        i = {
          [Symbol.iterator]: () => i,
          next: () => {
            if (this._state !== e) throw new Error("LinkedMap got modified during iteration.");
            if (n) {
              let r = {
                value: [n.key, n.value],
                done: !1
              };
              return n = n.next, r;
            } else return {
              value: void 0,
              done: !0
            };
          }
        };
      return i;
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
      let n = this._head,
        i = this.size;
      for (; n && i > e;) this._map.delete(n.key), n = n.next, i--;
      this._head = n, this._size = i, n && (n.previous = void 0), this._state++;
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
          i = e.previous;
        if (!n || !i) throw new Error("Invalid list");
        n.previous = i, i.next = n;
      }
      e.next = void 0, e.previous = void 0, this._state++;
    }
    touch(e, n) {
      if (!this._head || !this._tail) throw new Error("Invalid list");
      if (!(n !== lt.First && n !== lt.Last)) {
        if (n === lt.First) {
          if (e === this._head) return;
          let i = e.next,
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (i.previous = r, r.next = i), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (n === lt.Last) {
          if (e === this._tail) return;
          let i = e.next,
            r = e.previous;
          e === this._head ? (i.previous = void 0, this._head = i) : (i.previous = r, r.next = i), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
        }
      }
    }
    toJSON() {
      let e = [];
      return this.forEach((n, i) => {
        e.push([i, n]);
      }), e;
    }
    fromJSON(e) {
      this.clear();
      for (let [n, i] of e) this.set(n, i);
    }
  };
  qn.LinkedMap = da;
  var _c = class extends da {
    _limit;
    _ratio;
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
    get(e, n = lt.AsNew) {
      return super.get(e, n);
    }
    peek(e) {
      return super.get(e, lt.None);
    }
    set(e, n) {
      return super.set(e, n, lt.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  qn.LRUCache = _c;
});
var Ap = ne(ua => {
  "use strict";

  Object.defineProperty(ua, "__esModule", {
    value: !0
  });
  ua.Disposable = void 0;
  var Cp;
  (function (t) {
    function e(n) {
      return {
        dispose: n
      };
    }
    t.create = e;
  })(Cp || (ua.Disposable = Cp = {}));
});
var Hn = ne(Fc => {
  "use strict";

  Object.defineProperty(Fc, "__esModule", {
    value: !0
  });
  var Sc;
  function yc() {
    if (Sc === void 0) throw new Error("No runtime abstraction layer installed");
    return Sc;
  }
  (function (t) {
    function e(n) {
      if (n === void 0) throw new Error("No runtime abstraction layer provided");
      Sc = n;
    }
    t.install = e;
  })(yc || (yc = {}));
  Fc.default = yc;
});
var Gi = ne(Bn => {
  "use strict";

  var n2 = Bn && Bn.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
  Object.defineProperty(Bn, "__esModule", {
    value: !0
  });
  Bn.Emitter = Bn.Event = void 0;
  var i2 = n2(Hn()),
    xp;
  (function (t) {
    let e = {
      dispose() {}
    };
    t.None = function () {
      return e;
    };
  })(xp || (Bn.Event = xp = {}));
  var Cc = class {
      _callbacks;
      _contexts;
      add(e, n = null, i) {
        this._callbacks || (this._callbacks = [], this._contexts = []), this._callbacks.push(e), this._contexts.push(n), Array.isArray(i) && i.push({
          dispose: () => this.remove(e, n)
        });
      }
      remove(e, n = null) {
        if (!this._callbacks) return;
        let i = !1;
        for (let r = 0, s = this._callbacks.length; r < s; r++) if (this._callbacks[r] === e) if (this._contexts[r] === n) {
          this._callbacks.splice(r, 1), this._contexts.splice(r, 1);
          return;
        } else i = !0;
        if (i) throw new Error("When adding a listener with a context, you should remove it with the same context");
      }
      invoke(...e) {
        if (!this._callbacks) return [];
        let n = [],
          i = this._callbacks.slice(0),
          r = this._contexts.slice(0);
        for (let s = 0, a = i.length; s < a; s++) try {
          n.push(i[s].apply(r[s], e));
        } catch (l) {
          (0, i2.default)().console.error(l);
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
    Ac = class t {
      _options;
      static _noop = function () {};
      _event;
      _callbacks;
      constructor(e) {
        this._options = e;
      }
      get event() {
        return this._event || (this._event = (e, n, i) => {
          this._callbacks || (this._callbacks = new Cc()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(e, n);
          let r = {
            dispose: () => {
              this._callbacks && (this._callbacks.remove(e, n), r.dispose = t._noop, this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty() && this._options.onLastListenerRemove(this));
            }
          };
          return Array.isArray(i) && i.push(r), r;
        }), this._event;
      }
      fire(e) {
        this._callbacks && this._callbacks.invoke.call(this._callbacks, e);
      }
      dispose() {
        this._callbacks && (this._callbacks.dispose(), this._callbacks = void 0);
      }
    };
  Bn.Emitter = Ac;
});
var fa = ne(St => {
  "use strict";

  var r2 = St && St.__createBinding || (Object.create ? (function (t, e, n, i) {
      i === void 0 && (i = n);
      var r = Object.getOwnPropertyDescriptor(e, n);
      (!r || ("get" in r ? !e.__esModule : r.writable || r.configurable)) && (r = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, i, r);
    }) : (function (t, e, n, i) {
      i === void 0 && (i = n), t[i] = e[n];
    })),
    s2 = St && St.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    a2 = St && St.__importStar || (function () {
      var t = function (e) {
        return t = Object.getOwnPropertyNames || function (n) {
          var i = [];
          for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (i[i.length] = r);
          return i;
        }, t(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && r2(n, e, i[r]);
        return s2(n, e), n;
      };
    })(),
    o2 = St && St.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(St, "__esModule", {
    value: !0
  });
  St.CancellationTokenSource = St.CancellationToken = void 0;
  var l2 = o2(Hn()),
    c2 = a2(Vi()),
    xc = Gi(),
    pa;
  (function (t) {
    t.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: xc.Event.None
    }), t.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: xc.Event.None
    });
    function e(n) {
      let i = n;
      return i && (i === t.None || i === t.Cancelled || c2.boolean(i.isCancellationRequested) && !!i.onCancellationRequested);
    }
    t.is = e;
  })(pa || (St.CancellationToken = pa = {}));
  var h2 = Object.freeze(function (t, e) {
      let n = (0, l2.default)().timer.setTimeout(t.bind(e), 0);
      return {
        dispose() {
          n.dispose();
        }
      };
    }),
    ma = class {
      _isCancelled = !1;
      _emitter;
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? h2 : (this._emitter || (this._emitter = new xc.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    kc = class {
      _token;
      get token() {
        return this._token || (this._token = new ma()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = pa.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof ma && this._token.dispose() : this._token = pa.None;
      }
    };
  St.CancellationTokenSource = kc;
});
var kp = ne(Ki => {
  "use strict";

  Object.defineProperty(Ki, "__esModule", {
    value: !0
  });
  Ki.SharedArrayReceiverStrategy = Ki.SharedArraySenderStrategy = void 0;
  var d2 = fa(),
    ns;
  (function (t) {
    t.Continue = 0, t.Cancelled = 1;
  })(ns || (ns = {}));
  var Ec = class {
    buffers;
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) return;
      let n = new SharedArrayBuffer(4),
        i = new Int32Array(n, 0, 1);
      i[0] = ns.Continue, this.buffers.set(e.id, n), e.$cancellationData = n;
    }
    async sendCancellation(e, n) {
      let i = this.buffers.get(n);
      if (i === void 0) return;
      let r = new Int32Array(i, 0, 1);
      Atomics.store(r, 0, ns.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  Ki.SharedArraySenderStrategy = Ec;
  var Mc = class {
      data;
      constructor(e) {
        this.data = new Int32Array(e, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === ns.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    Tc = class {
      token;
      constructor(e) {
        this.token = new Mc(e);
      }
      cancel() {}
      dispose() {}
    },
    Dc = class {
      kind = "request";
      createCancellationTokenSource(e) {
        let n = e.$cancellationData;
        return n === void 0 ? new d2.CancellationTokenSource() : new Tc(n);
      }
    };
  Ki.SharedArrayReceiverStrategy = Dc;
});
var Ic = ne(Ji => {
  "use strict";

  var u2 = Ji && Ji.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
  Object.defineProperty(Ji, "__esModule", {
    value: !0
  });
  Ji.Semaphore = void 0;
  var p2 = u2(Hn()),
    Rc = class {
      _capacity;
      _active;
      _waiting;
      constructor(e = 1) {
        if (e <= 0) throw new Error("Capacity must be greater than 0");
        this._capacity = e, this._active = 0, this._waiting = [];
      }
      lock(e) {
        return new Promise((n, i) => {
          this._waiting.push({
            thunk: e,
            resolve: n,
            reject: i
          }), this.runNext();
        });
      }
      get active() {
        return this._active;
      }
      runNext() {
        this._waiting.length === 0 || this._active === this._capacity || (0, p2.default)().timer.setImmediate(() => this.doRunNext());
      }
      doRunNext() {
        if (this._waiting.length === 0 || this._active === this._capacity) return;
        let e = this._waiting.shift();
        if (this._active++, this._active > this._capacity) throw new Error("Too many thunks active");
        try {
          let n = e.thunk();
          n instanceof Promise ? n.then(i => {
            this._active--, e.resolve(i), this.runNext();
          }, i => {
            this._active--, e.reject(i), this.runNext();
          }) : (this._active--, e.resolve(n), this.runNext());
        } catch (n) {
          this._active--, e.reject(n), this.runNext();
        }
      }
    };
  Ji.Semaphore = Rc;
});