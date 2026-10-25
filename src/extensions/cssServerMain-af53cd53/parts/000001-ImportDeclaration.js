import { createRequire } from 'module';
const require = createRequire(import.meta.url);
var S0 = Object.create;
var Rs = Object.defineProperty;
var y0 = Object.getOwnPropertyDescriptor;
var v0 = Object.getOwnPropertyNames;
var F0 = Object.getPrototypeOf,
  C0 = Object.prototype.hasOwnProperty;
var bt = (t => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(t, {
  get: (e, n) => (typeof require < "u" ? require : e)[n]
}) : t)(function (t) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + t + '" is not supported');
});
var Z = (t, e) => () => (t && (e = t(t = 0)), e);
var $ = (t, e) => () => (e || t((e = {
    exports: {}
  }).exports, e), e.exports),
  x0 = (t, e) => {
    for (var n in e) Rs(t, n, {
      get: e[n],
      enumerable: !0
    });
  },
  Ep = (t, e, n, i) => {
    if (e && typeof e == "object" || typeof e == "function") for (let r of v0(e)) !C0.call(t, r) && r !== n && Rs(t, r, {
      get: () => e[r],
      enumerable: !(i = y0(e, r)) || i.enumerable
    });
    return t;
  };
var Ge = (t, e, n) => (n = t != null ? S0(F0(t)) : {}, Ep(e || !t || !t.__esModule ? Rs(n, "default", {
    value: t,
    enumerable: !0
  }) : n, t)),
  Fl = t => Ep(Rs({}, "__esModule", {
    value: !0
  }), t);
var gt = $((Ay, Dp) => {
  "use strict";

  var Cl = Object.defineProperty,
    A0 = Object.getOwnPropertyDescriptor,
    E0 = Object.getOwnPropertyNames,
    k0 = Object.prototype.hasOwnProperty,
    M0 = (t, e) => {
      for (var n in e) Cl(t, n, {
        get: e[n],
        enumerable: !0
      });
    },
    R0 = (t, e, n, i) => {
      if (e && typeof e == "object" || typeof e == "function") for (let r of E0(e)) !k0.call(t, r) && r !== n && Cl(t, r, {
        get: () => e[r],
        enumerable: !(i = A0(e, r)) || i.enumerable
      });
      return t;
    },
    D0 = t => R0(Cl({}, "__esModule", {
      value: !0
    }), t),
    Mp = {};
  M0(Mp, {
    config: () => z0,
    t: () => Rp
  });
  Dp.exports = D0(Mp);
  var P0 = bt("fs"),
    O0 = bt("fs/promises");
  async function I0(t) {
    if (t.protocol === "file:") return await (0, O0.readFile)(t, "utf8");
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
  function T0(t) {
    return (0, P0.readFileSync)(t, "utf8");
  }
  var zr;
  function z0(t) {
    if ("contents" in t) {
      typeof t.contents == "string" ? zr = JSON.parse(t.contents) : zr = t.contents;
      return;
    }
    if ("fsPath" in t) {
      let e = T0(t.fsPath),
        n = JSON.parse(e);
      zr = kp(n) ? n.contents.bundle : n;
      return;
    }
    if (t.uri) {
      let e = t.uri;
      return typeof t.uri == "string" && (e = new URL(t.uri)), new Promise((n, i) => {
        I0(e).then(r => {
          try {
            let s = JSON.parse(r);
            zr = kp(s) ? s.contents.bundle : s, n();
          } catch (s) {
            i(s);
          }
        }).catch(r => {
          i(r);
        });
      });
    }
  }
  function Rp(...t) {
    let e = t[0],
      n,
      i,
      r;
    if (typeof e == "string") n = e, i = e, t.splice(0, 1), r = !t || typeof t[0] != "object" ? t : t[0];else if (e instanceof Array) {
      let a = t.slice(1);
      if (e.length !== a.length + 1) throw new Error("expected a string as the first argument to l10n.t");
      let o = e[0];
      for (let l = 1; l < e.length; l++) o += `{${l - 1}}` + e[l];
      return Rp(o, ...a);
    } else i = e.message, n = i, e.comment && e.comment.length > 0 && (n += `/${Array.isArray(e.comment) ? e.comment.join("") : e.comment}`), r = e.args ?? {};
    let s = zr?.[n];
    return s ? typeof s == "string" ? Ds(s, r) : s.comment ? Ds(s.message, r) : Ds(i, r) : Ds(i, r);
  }
  var N0 = /{([^}]+)}/g;
  function Ds(t, e) {
    return Object.keys(e).length === 0 ? t : t.replace(N0, (n, i) => e[i] ?? n);
  }
  function kp(t) {
    return typeof t?.contents?.bundle == "object" && typeof t?.version == "string";
  }
});
var Ps = $(Nt => {
  "use strict";

  Object.defineProperty(Nt, "__esModule", {
    value: !0
  });
  Nt.boolean = W0;
  Nt.string = Pp;
  Nt.number = L0;
  Nt.error = q0;
  Nt.func = Op;
  Nt.array = Ip;
  Nt.stringArray = j0;
  Nt.typedArray = $0;
  Nt.thenable = U0;
  function W0(t) {
    return t === !0 || t === !1;
  }
  function Pp(t) {
    return typeof t == "string" || t instanceof String;
  }
  function L0(t) {
    return typeof t == "number" || t instanceof Number;
  }
  function q0(t) {
    return t instanceof Error;
  }
  function Op(t) {
    return typeof t == "function";
  }
  function Ip(t) {
    return Array.isArray(t);
  }
  function j0(t) {
    return Ip(t) && t.every(e => Pp(e));
  }
  function $0(t, e) {
    return Array.isArray(t) && t.every(e);
  }
  function U0(t) {
    return t && Op(t.then);
  }
});
var Ci = $(ln => {
  "use strict";

  Object.defineProperty(ln, "__esModule", {
    value: !0
  });
  ln.boolean = B0;
  ln.string = Tp;
  ln.number = V0;
  ln.error = H0;
  ln.func = G0;
  ln.array = zp;
  ln.stringArray = K0;
  function B0(t) {
    return t === !0 || t === !1;
  }
  function Tp(t) {
    return typeof t == "string" || t instanceof String;
  }
  function V0(t) {
    return typeof t == "number" || t instanceof Number;
  }
  function H0(t) {
    return t instanceof Error;
  }
  function G0(t) {
    return typeof t == "function";
  }
  function zp(t) {
    return Array.isArray(t);
  }
  function K0(t) {
    return zp(t) && t.every(e => Tp(e));
  }
});
var Jl = $(G => {
  "use strict";

  var J0 = G && G.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    Y0 = G && G.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    X0 = G && G.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && J0(n, e, i[r]);
        return Y0(n, e), n;
      };
    })();
  Object.defineProperty(G, "__esModule", {
    value: !0
  });
  G.Message = G.NotificationType9 = G.NotificationType8 = G.NotificationType7 = G.NotificationType6 = G.NotificationType5 = G.NotificationType4 = G.NotificationType3 = G.NotificationType2 = G.NotificationType1 = G.NotificationType0 = G.NotificationType = G.RequestType9 = G.RequestType8 = G.RequestType7 = G.RequestType6 = G.RequestType5 = G.RequestType4 = G.RequestType3 = G.RequestType2 = G.RequestType1 = G.RequestType = G.RequestType0 = G.AbstractMessageSignature = G.ParameterStructures = G.ResponseError = G.ErrorCodes = void 0;
  var ri = X0(Ci()),
    xl;
  (function (t) {
    t.ParseError = -32700, t.InvalidRequest = -32600, t.MethodNotFound = -32601, t.InvalidParams = -32602, t.InternalError = -32603, t.jsonrpcReservedErrorRangeStart = -32099, t.serverErrorStart = -32099, t.MessageWriteError = -32099, t.MessageReadError = -32098, t.PendingResponseRejected = -32097, t.ConnectionInactive = -32096, t.ServerNotInitialized = -32002, t.UnknownErrorCode = -32001, t.jsonrpcReservedErrorRangeEnd = -32e3, t.serverErrorEnd = -32e3;
  })(xl || (G.ErrorCodes = xl = {}));
  var Al = class t extends Error {
    code;
    data;
    constructor(e, n, i) {
      super(n), this.code = ri.number(e) ? e : xl.UnknownErrorCode, this.data = i, Object.setPrototypeOf(this, t.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      return this.data !== void 0 && (e.data = this.data), e;
    }
  };
  G.ResponseError = Al;
  var Mn = class t {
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
  G.ParameterStructures = Mn;
  var ye = class {
    method;
    numberOfParams;
    constructor(e, n) {
      this.method = e, this.numberOfParams = n;
    }
    get parameterStructures() {
      return Mn.auto;
    }
  };
  G.AbstractMessageSignature = ye;
  var El = class extends ye {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  G.RequestType0 = El;
  var kl = class extends ye {
    _parameterStructures;
    _;
    constructor(e, n = Mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  G.RequestType = kl;
  var Ml = class extends ye {
    _parameterStructures;
    _;
    constructor(e, n = Mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  G.RequestType1 = Ml;
  var Rl = class extends ye {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  G.RequestType2 = Rl;
  var Dl = class extends ye {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  G.RequestType3 = Dl;
  var Pl = class extends ye {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  G.RequestType4 = Pl;
  var Ol = class extends ye {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  G.RequestType5 = Ol;
  var Il = class extends ye {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  G.RequestType6 = Il;
  var Tl = class extends ye {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  G.RequestType7 = Tl;
  var zl = class extends ye {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  G.RequestType8 = zl;
  var Nl = class extends ye {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  G.RequestType9 = Nl;
  var Wl = class extends ye {
    _parameterStructures;
    _;
    constructor(e, n = Mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  G.NotificationType = Wl;
  var Ll = class extends ye {
    _;
    constructor(e) {
      super(e, 0);
    }
  };
  G.NotificationType0 = Ll;
  var ql = class extends ye {
    _parameterStructures;
    _;
    constructor(e, n = Mn.auto) {
      super(e, 1), this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  };
  G.NotificationType1 = ql;
  var jl = class extends ye {
    _;
    constructor(e) {
      super(e, 2);
    }
  };
  G.NotificationType2 = jl;
  var $l = class extends ye {
    _;
    constructor(e) {
      super(e, 3);
    }
  };
  G.NotificationType3 = $l;
  var Ul = class extends ye {
    _;
    constructor(e) {
      super(e, 4);
    }
  };
  G.NotificationType4 = Ul;
  var Bl = class extends ye {
    _;
    constructor(e) {
      super(e, 5);
    }
  };
  G.NotificationType5 = Bl;
  var Vl = class extends ye {
    _;
    constructor(e) {
      super(e, 6);
    }
  };
  G.NotificationType6 = Vl;
  var Hl = class extends ye {
    _;
    constructor(e) {
      super(e, 7);
    }
  };
  G.NotificationType7 = Hl;
  var Gl = class extends ye {
    _;
    constructor(e) {
      super(e, 8);
    }
  };
  G.NotificationType8 = Gl;
  var Kl = class extends ye {
    _;
    constructor(e) {
      super(e, 9);
    }
  };
  G.NotificationType9 = Kl;
  var Np;
  (function (t) {
    function e(r) {
      let s = r;
      return s && ri.string(s.method) && (ri.string(s.id) || ri.number(s.id));
    }
    t.isRequest = e;
    function n(r) {
      let s = r;
      return s && ri.string(s.method) && r.id === void 0;
    }
    t.isNotification = n;
    function i(r) {
      let s = r;
      return s && (s.result !== void 0 || !!s.error) && (ri.string(s.id) || ri.number(s.id) || s.id === null);
    }
    t.isResponse = i;
  })(Np || (G.Message = Np = {}));
});
var Xl = $(Rn => {
  "use strict";

  Object.defineProperty(Rn, "__esModule", {
    value: !0
  });
  Rn.LRUCache = Rn.LinkedMap = Rn.Touch = void 0;
  var Qe;
  (function (t) {
    t.None = 0, t.First = 1, t.AsOld = t.First, t.Last = 2, t.AsNew = t.Last;
  })(Qe || (Rn.Touch = Qe = {}));
  var Os = class {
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
    get(e, n = Qe.None) {
      let i = this._map.get(e);
      if (i) return n !== Qe.None && this.touch(i, n), i.value;
    }
    set(e, n, i = Qe.None) {
      let r = this._map.get(e);
      if (r) r.value = n, i !== Qe.None && this.touch(r, i);else {
        switch (r = {
          key: e,
          value: n,
          next: void 0,
          previous: void 0
        }, i) {
          case Qe.None:
            this.addItemLast(r);
            break;
          case Qe.First:
            this.addItemFirst(r);
            break;
          case Qe.Last:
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
      if (!(n !== Qe.First && n !== Qe.Last)) {
        if (n === Qe.First) {
          if (e === this._head) return;
          let i = e.next,
            r = e.previous;
          e === this._tail ? (r.next = void 0, this._tail = r) : (i.previous = r, r.next = i), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
        } else if (n === Qe.Last) {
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
  Rn.LinkedMap = Os;
  var Yl = class extends Os {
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
    get(e, n = Qe.AsNew) {
      return super.get(e, n);
    }
    peek(e) {
      return super.get(e, Qe.None);
    }
    set(e, n) {
      return super.set(e, n, Qe.Last), this.checkTrim(), this;
    }
    checkTrim() {
      this.size > this._limit && this.trimOld(Math.round(this._limit * this._ratio));
    }
  };
  Rn.LRUCache = Yl;
});
var Lp = $(Is => {
  "use strict";

  Object.defineProperty(Is, "__esModule", {
    value: !0
  });
  Is.Disposable = void 0;
  var Wp;
  (function (t) {
    function e(n) {
      return {
        dispose: n
      };
    }
    t.create = e;
  })(Wp || (Is.Disposable = Wp = {}));
});
var Dn = $(ec => {
  "use strict";

  Object.defineProperty(ec, "__esModule", {
    value: !0
  });
  var Zl;
  function Ql() {
    if (Zl === void 0) throw new Error("No runtime abstraction layer installed");
    return Zl;
  }
  (function (t) {
    function e(n) {
      if (n === void 0) throw new Error("No runtime abstraction layer provided");
      Zl = n;
    }
    t.install = e;
  })(Ql || (Ql = {}));
  ec.default = Ql;
});
var xi = $(Pn => {
  "use strict";

  var Z0 = Pn && Pn.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
  Object.defineProperty(Pn, "__esModule", {
    value: !0
  });
  Pn.Emitter = Pn.Event = void 0;
  var Q0 = Z0(Dn()),
    qp;
  (function (t) {
    let e = {
      dispose() {}
    };
    t.None = function () {
      return e;
    };
  })(qp || (Pn.Event = qp = {}));
  var tc = class {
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
        } catch (o) {
          (0, Q0.default)().console.error(o);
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
    nc = class t {
      _options;
      static _noop = function () {};
      _event;
      _callbacks;
      constructor(e) {
        this._options = e;
      }
      get event() {
        return this._event || (this._event = (e, n, i) => {
          this._callbacks || (this._callbacks = new tc()), this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty() && this._options.onFirstListenerAdd(this), this._callbacks.add(e, n);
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
  Pn.Emitter = nc;
});
var Ns = $(pt => {
  "use strict";

  var ew = pt && pt.__createBinding || (Object.create ? (function (t, e, n, i) {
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
    tw = pt && pt.__setModuleDefault || (Object.create ? (function (t, e) {
      Object.defineProperty(t, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (t, e) {
      t.default = e;
    }),
    nw = pt && pt.__importStar || (function () {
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
        if (e != null) for (var i = t(e), r = 0; r < i.length; r++) i[r] !== "default" && ew(n, e, i[r]);
        return tw(n, e), n;
      };
    })(),
    iw = pt && pt.__importDefault || function (t) {
      return t && t.__esModule ? t : {
        default: t
      };
    };
  Object.defineProperty(pt, "__esModule", {
    value: !0
  });
  pt.CancellationTokenSource = pt.CancellationToken = void 0;
  var rw = iw(Dn()),
    sw = nw(Ci()),
    ic = xi(),
    Ts;
  (function (t) {
    t.None = Object.freeze({
      isCancellationRequested: !1,
      onCancellationRequested: ic.Event.None
    }), t.Cancelled = Object.freeze({
      isCancellationRequested: !0,
      onCancellationRequested: ic.Event.None
    });
    function e(n) {
      let i = n;
      return i && (i === t.None || i === t.Cancelled || sw.boolean(i.isCancellationRequested) && !!i.onCancellationRequested);
    }
    t.is = e;
  })(Ts || (pt.CancellationToken = Ts = {}));
  var aw = Object.freeze(function (t, e) {
      let n = (0, rw.default)().timer.setTimeout(t.bind(e), 0);
      return {
        dispose() {
          n.dispose();
        }
      };
    }),
    zs = class {
      _isCancelled = !1;
      _emitter;
      cancel() {
        this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
      }
      get isCancellationRequested() {
        return this._isCancelled;
      }
      get onCancellationRequested() {
        return this._isCancelled ? aw : (this._emitter || (this._emitter = new ic.Emitter()), this._emitter.event);
      }
      dispose() {
        this._emitter && (this._emitter.dispose(), this._emitter = void 0);
      }
    },
    rc = class {
      _token;
      get token() {
        return this._token || (this._token = new zs()), this._token;
      }
      cancel() {
        this._token ? this._token.cancel() : this._token = Ts.Cancelled;
      }
      dispose() {
        this._token ? this._token instanceof zs && this._token.dispose() : this._token = Ts.None;
      }
    };
  pt.CancellationTokenSource = rc;
});
var jp = $(Ai => {
  "use strict";

  Object.defineProperty(Ai, "__esModule", {
    value: !0
  });
  Ai.SharedArrayReceiverStrategy = Ai.SharedArraySenderStrategy = void 0;
  var ow = Ns(),
    Nr;
  (function (t) {
    t.Continue = 0, t.Cancelled = 1;
  })(Nr || (Nr = {}));
  var sc = class {
    buffers;
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) return;
      let n = new SharedArrayBuffer(4),
        i = new Int32Array(n, 0, 1);
      i[0] = Nr.Continue, this.buffers.set(e.id, n), e.$cancellationData = n;
    }
    async sendCancellation(e, n) {
      let i = this.buffers.get(n);
      if (i === void 0) return;
      let r = new Int32Array(i, 0, 1);
      Atomics.store(r, 0, Nr.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  };
  Ai.SharedArraySenderStrategy = sc;
  var ac = class {
      data;
      constructor(e) {
        this.data = new Int32Array(e, 0, 1);
      }
      get isCancellationRequested() {
        return Atomics.load(this.data, 0) === Nr.Cancelled;
      }
      get onCancellationRequested() {
        throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
      }
    },
    oc = class {
      token;
      constructor(e) {
        this.token = new ac(e);
      }
      cancel() {}
      dispose() {}
    },
    lc = class {
      kind = "request";
      createCancellationTokenSource(e) {
        let n = e.$cancellationData;
        return n === void 0 ? new ow.CancellationTokenSource() : new oc(n);
      }
    };
  Ai.SharedArrayReceiverStrategy = lc;
});
var dc = $(Ei => {
  "use strict";

  var lw = Ei && Ei.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
  Object.defineProperty(Ei, "__esModule", {
    value: !0
  });
  Ei.Semaphore = void 0;
  var cw = lw(Dn()),
    cc = class {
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
        this._waiting.length === 0 || this._active === this._capacity || (0, cw.default)().timer.setImmediate(() => this.doRunNext());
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
  Ei.Semaphore = cc;
});