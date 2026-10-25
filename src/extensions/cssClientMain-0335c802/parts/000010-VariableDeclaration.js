var me = T(Me => {
  "use strict";

  var MD = Me && Me.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    ID = Me && Me.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    $_ = Me && Me.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && MD(t, e, r[i]);
        return ID(t, e), t;
      };
    })();
  Object.defineProperty(Me, "__esModule", {
    value: !0
  });
  Me.DefaultDiagnosticCollectionProvider = Me.DiagnosticCollectionSource = Me.WorkspaceFeature = Me.TextDocumentLanguageFeature = Me.TextDocumentEventFeature = Me.DynamicDocumentFeature = Me.DynamicFeature = Me.StaticFeature = Me.LSPCancellationError = void 0;
  Me.ensure = ND;
  var fn = require("vscode"),
    nd = oe(),
    Tt = $_(Zt()),
    F_ = $_(Le()),
    rd = class extends fn.CancellationError {
      data;
      constructor(e) {
        super(), this.data = e;
      }
    };
  Me.LSPCancellationError = rd;
  function ND(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var L_;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && Tt.func(r.fillClientCapabilities) && Tt.func(r.initialize) && Tt.func(r.getState) && Tt.func(r.clear) && (r.fillInitializeParams === void 0 || Tt.func(r.fillInitializeParams));
    }
    n.is = e;
  })(L_ || (Me.StaticFeature = L_ = {}));
  var A_;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && Tt.func(r.fillClientCapabilities) && Tt.func(r.initialize) && Tt.func(r.getState) && Tt.func(r.clear) && (r.fillInitializeParams === void 0 || Tt.func(r.fillInitializeParams)) && Tt.func(r.register) && Tt.func(r.unregister) && r.registrationType !== void 0;
    }
    n.is = e;
  })(A_ || (Me.DynamicFeature = A_ = {}));
  var bs = class {
    _client;
    constructor(e) {
      this._client = e;
    }
    getState() {
      let e = this.getDocumentSelectors(),
        t = 0;
      for (let i of e) {
        t++;
        for (let s of fn.workspace.textDocuments) if (fn.languages.match(i, s) > 0) return {
          kind: "document",
          id: this.registrationType.method,
          registrations: !0,
          matches: !0
        };
      }
      let r = t > 0;
      return {
        kind: "document",
        id: this.registrationType.method,
        registrations: r,
        matches: !1
      };
    }
  };
  Me.DynamicDocumentFeature = bs;
  var id = class extends bs {
    _event;
    _type;
    _middleware;
    _createParams;
    _textDocument;
    _selectorFilter;
    _listener;
    _selectors;
    _onAboutToSendNotification;
    _onNotificationSent;
    static textDocumentFilter(e, t) {
      for (let r of e) if (fn.languages.match(r, t) > 0) return !0;
      return !1;
    }
    constructor(e, t, r, i, s, o, a) {
      super(e), this._event = t, this._type = r, this._middleware = i, this._createParams = s, this._textDocument = o, this._selectorFilter = a, this._selectors = new Map(), this._onAboutToSendNotification = new fn.EventEmitter(), this._onNotificationSent = new fn.EventEmitter();
    }
    getStateInfo() {
      return [this._selectors.values(), !1];
    }
    getDocumentSelectors() {
      return this._selectors.values();
    }
    register(e) {
      e.registerOptions.documentSelector && (this._listener || (this._listener = this._event(t => {
        this.callback(t).catch(r => {
          this._client.error(`Sending document notification ${this._type.method} failed.`, r);
        });
      })), this._selectors.set(e.id, this._client.protocol2CodeConverter.asDocumentSelector(e.registerOptions.documentSelector)));
    }
    async callback(e) {
      let t = async r => {
        let i = this.getTextDocument(r),
          s = this._createParams(r);
        this.aboutToSendNotification(i, this._type, s), await this._client.sendNotification(this._type, s), this.notificationSent(i, this._type, s);
      };
      if (this.matches(e)) {
        let r = this._middleware();
        return r ? r(e, i => t(i)) : t(e);
      }
    }
    matches(e) {
      return this._client.hasDedicatedTextSynchronizationFeature(this._textDocument(e)) ? !1 : !this._selectorFilter || this._selectorFilter(this._selectors.values(), e);
    }
    get onAboutToSendNotification() {
      return this._onAboutToSendNotification.event;
    }
    aboutToSendNotification(e, t, r) {
      this._onAboutToSendNotification.fire({
        textDocument: e,
        type: t,
        params: r
      });
    }
    get onNotificationSent() {
      return this._onNotificationSent.event;
    }
    notificationSent(e, t, r) {
      this._onNotificationSent.fire({
        textDocument: e,
        type: t,
        params: r
      });
    }
    unregister(e) {
      this._selectors.delete(e), this._selectors.size === 0 && this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    clear() {
      this._selectors.clear(), this._onNotificationSent.dispose(), this._onNotificationSent = new fn.EventEmitter(), this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    getProvider(e) {
      for (let t of this._selectors.values()) if (fn.languages.match(t, e) > 0) return {
        send: r => this.callback(r)
      };
    }
  };
  Me.TextDocumentEventFeature = id;
  var sd = class extends bs {
    _registrationType;
    _registrations;
    constructor(e, t) {
      super(e), this._registrationType = t, this._registrations = new Map();
    }
    *getDocumentSelectors() {
      for (let e of this._registrations.values()) {
        let t = e.data.registerOptions.documentSelector;
        t !== null && (yield this._client.protocol2CodeConverter.asDocumentSelector(t));
      }
    }
    get registrationType() {
      return this._registrationType;
    }
    register(e) {
      if (!e.registerOptions.documentSelector) return;
      let t = this.registerLanguageProvider(e.registerOptions, e.id);
      this._registrations.set(e.id, {
        disposable: t[0],
        data: e,
        provider: t[1]
      });
    }
    unregister(e) {
      let t = this._registrations.get(e);
      t !== void 0 && (this._registrations.delete(e), t.disposable.dispose());
    }
    clear() {
      this._registrations.forEach(e => {
        e.disposable.dispose();
      }), this._registrations.clear();
    }
    getRegistration(e, t) {
      if (t) {
        if (nd.TextDocumentRegistrationOptions.is(t)) {
          let r = nd.StaticRegistrationOptions.hasId(t) ? t.id : F_.generateUuid(),
            i = t.documentSelector ?? e;
          if (i) return [r, Object.assign({}, t, {
            documentSelector: i
          })];
        } else if (Tt.boolean(t) && t === !0 || nd.WorkDoneProgressOptions.is(t)) {
          if (!e) return [void 0, void 0];
          let r = Tt.boolean(t) && t === !0 ? {
            documentSelector: e
          } : Object.assign({}, t, {
            documentSelector: e
          });
          return [F_.generateUuid(), r];
        }
      } else return [void 0, void 0];
      return [void 0, void 0];
    }
    getRegistrationOptions(e, t) {
      if (!(!e || !t)) return Tt.boolean(t) && t === !0 ? {
        documentSelector: e
      } : Object.assign({}, t, {
        documentSelector: e
      });
    }
    getProvider(e) {
      for (let t of this._registrations.values()) {
        let r = t.data.registerOptions.documentSelector;
        if (r !== null && fn.languages.match(this._client.protocol2CodeConverter.asDocumentSelector(r), e) > 0) return t.provider;
      }
    }
    getAllProviders() {
      let e = [];
      for (let t of this._registrations.values()) e.push(t.provider);
      return e;
    }
  };
  Me.TextDocumentLanguageFeature = sd;
  var od = class {
    _client;
    _registrationType;
    _registrations;
    constructor(e, t) {
      this._client = e, this._registrationType = t, this._registrations = new Map();
    }
    getState() {
      let e = this._registrations.size > 0;
      return {
        kind: "workspace",
        id: this._registrationType.method,
        registrations: e
      };
    }
    get registrationType() {
      return this._registrationType;
    }
    register(e) {
      let t = this.registerLanguageProvider(e.registerOptions);
      this._registrations.set(e.id, {
        disposable: t[0],
        provider: t[1]
      });
    }
    unregister(e) {
      let t = this._registrations.get(e);
      t !== void 0 && (this._registrations.delete(e), t.disposable.dispose());
    }
    clear() {
      this._registrations.forEach(e => {
        e.disposable.dispose();
      }), this._registrations.clear();
    }
    getProviders() {
      let e = [];
      for (let t of this._registrations.values()) e.push(t.provider);
      return e;
    }
  };
  Me.WorkspaceFeature = od;
  var k_;
  (function (n) {
    n.push = "push", n.pull = "pull";
  })(k_ || (Me.DiagnosticCollectionSource = k_ = {}));
  var ad = class {
    create(e, t) {
      return e !== void 0 ? fn.languages.createDiagnosticCollection(e) : fn.languages.createDiagnosticCollection();
    }
    dispose(e, t) {
      e.dispose();
    }
  };
  Me.DefaultDiagnosticCollectionProvider = ad;
});
var U_ = T(Jr => {
  "use strict";

  Object.defineProperty(Jr, "__esModule", {
    value: !0
  });
  Jr.range = Jr.balanced = void 0;
  var jD = (n, e, t) => {
    let r = n instanceof RegExp ? H_(n, t) : n,
      i = e instanceof RegExp ? H_(e, t) : e,
      s = r !== null && i != null && (0, Jr.range)(r, i, t);
    return s && {
      start: s[0],
      end: s[1],
      pre: t.slice(0, s[0]),
      body: t.slice(s[0] + r.length, s[1]),
      post: t.slice(s[1] + i.length)
    };
  };
  Jr.balanced = jD;
  var H_ = (n, e) => {
      let t = e.match(n);
      return t ? t[0] : null;
    },
    FD = (n, e, t) => {
      let r,
        i,
        s,
        o,
        a,
        u = t.indexOf(n),
        l = t.indexOf(e, u + 1),
        f = u;
      if (u >= 0 && l > 0) {
        if (n === e) return [u, l];
        for (r = [], s = t.length; f >= 0 && !a;) {
          if (f === u) r.push(f), u = t.indexOf(n, f + 1);else if (r.length === 1) {
            let h = r.pop();
            h !== void 0 && (a = [h, l]);
          } else i = r.pop(), i !== void 0 && i < s && (s = i, o = l), l = t.indexOf(e, f + 1);
          f = u < l && u >= 0 ? u : l;
        }
        r.length && o !== void 0 && (a = [s, o]);
      }
      return a;
    };
  Jr.range = FD;
});
var G_ = T(Ot => {
  "use strict";

  Object.defineProperty(Ot, "__esModule", {
    value: !0
  });
  Ot.EXPANSION_MAX_REWRITES = Ot.EXPANSION_MAX_DEPTH = Ot.EXPANSION_MAX_LENGTH = Ot.EXPANSION_MAX = void 0;
  Ot.expand = JD;
  var W_ = U_(),
    z_ = "\0SLASH" + Math.random() + "\0",
    K_ = "\0OPEN" + Math.random() + "\0",
    dd = "\0CLOSE" + Math.random() + "\0",
    B_ = "\0COMMA" + Math.random() + "\0",
    V_ = "\0PERIOD" + Math.random() + "\0",
    LD = new RegExp(z_, "g"),
    AD = new RegExp(K_, "g"),
    kD = new RegExp(dd, "g"),
    $D = new RegExp(B_, "g"),
    HD = new RegExp(V_, "g"),
    UD = /\\\\/g,
    WD = /\\{/g,
    zD = /\\}/g,
    KD = /\\,/g,
    BD = /\\\./g;
  Ot.EXPANSION_MAX = 1e5;
  Ot.EXPANSION_MAX_LENGTH = 4e6;
  Ot.EXPANSION_MAX_DEPTH = 1e3;
  Ot.EXPANSION_MAX_REWRITES = 1e3;
  function cd(n) {
    return isNaN(n) ? n.charCodeAt(0) : parseInt(n, 10);
  }
  function VD(n) {
    return n.replace(UD, z_).replace(WD, K_).replace(zD, dd).replace(KD, B_).replace(BD, V_);
  }
  function GD(n) {
    return n.replace(LD, "\\").replace(AD, "{").replace(kD, "}").replace($D, ",").replace(HD, ".");
  }
  function ud(n, e) {
    for (let t = 0; t < e.length; t++) n.push(e[t]);
  }
  function XD(n) {
    let e = [],
      t = "";
    for (;;) {
      let r = (0, W_.balanced)("{", "}", n);
      if (!r) {
        let u = n.split(",");
        return u[0] = t + u[0], ud(e, u), e;
      }
      let {
          pre: i,
          body: s,
          post: o
        } = r,
        a = i.split(",");
      if (a[0] = t + a[0], a[a.length - 1] += "{" + s + "}", !o.length) return ud(e, a), e;
      t = a.pop(), ud(e, a), n = o;
    }
  }
  function JD(n, e = {}) {
    if (!n) return [];
    let {
      max: t = Ot.EXPANSION_MAX,
      maxLength: r = Ot.EXPANSION_MAX_LENGTH,
      maxDepth: i = Ot.EXPANSION_MAX_DEPTH,
      maxRewrites: s = Ot.EXPANSION_MAX_REWRITES
    } = e;
    return n.slice(0, 2) === "{}" && (n = "\\{\\}" + n.slice(2)), ld(VD(n), t, r, i, 0, s, !0).map(GD);
  }
  function QD(n) {
    return "{" + n + "}";
  }
  function YD(n) {
    return /^-?0\d/.test(n);
  }
  function ZD(n, e) {
    return n <= e;
  }
  function eS(n, e) {
    return n >= e;
  }
  function Cs(n, e, t, r, i, s) {
    let o = [],
      a = 0;
    for (let u = 0; u < n.length; u++) for (let l = 0; l < t.length; l++) {
      if (o.length >= r) return o;
      let f = n[u] + e + t[l];
      if (!(s && !f)) {
        if (a + f.length > i) return o;
        o.push(f), a += f.length;
      }
    }
    return o;
  }
  function tS(n, e, t, r) {
    let i = n.split(/\.\./),
      s = [];
    if (i[0] === void 0 || i[1] === void 0) return s;
    let o = cd(i[0]),
      a = cd(i[1]),
      u = Math.max(i[0].length, i[1].length),
      l = i.length === 3 && i[2] !== void 0 ? Math.max(Math.abs(cd(i[2])), 1) : 1,
      f = ZD;
    a < o && (l *= -1, f = eS);
    let p = i.some(YD),
      g = 0;
    for (let _ = o; f(_, a) && s.length < t; _ += l) {
      let y;
      if (e) y = String.fromCharCode(_), y === "\\" && (y = "");else if (y = String(_), p) {
        let D = u - y.length;
        if (D > 0) {
          let E = new Array(D + 1).join("0");
          _ < 0 ? y = "-" + E + y.slice(1) : y = E + y;
        }
      }
      if (g + y.length > r) break;
      s.push(y), g += y.length;
    }
    return s;
  }
  function ld(n, e, t, r, i, s, o) {
    if (i > r) return [n];
    let a = [""],
      u = 0,
      l = !1,
      f = !0;
    for (;;) {
      let h = (0, W_.balanced)("{", "}", n);
      if (!h) return Cs(a, n, [""], e, t, l);
      let p = h.pre;
      if (/\$$/.test(p)) {
        if (a = Cs(a, p + "{" + h.body + "}", [""], e, t, l && !h.post.length), f = !1, !h.post.length) break;
        n = h.post;
        continue;
      }
      let g = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(h.body),
        _ = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(h.body),
        y = g || _,
        D = h.body.indexOf(",") >= 0;
      if (!y && !D) {
        if (u < s && h.post.match(/,(?!,).*\}/)) {
          u++, n = h.pre + "{" + h.body + dd + h.post, o = !0;
          continue;
        }
        return Cs(a, p + "{" + h.body + "}" + h.post, [""], e, t, l);
      }
      f && (l = o && !y, f = !1);
      let E;
      if (y) E = tS(h.body, _, e, t);else {
        let C = XD(h.body);
        if (C.length === 1 && C[0] !== void 0 && (C = ld(C[0], e, t, r, i + 1, s, !1).map(QD), C.length === 1)) {
          if (a = Cs(a, p + C[0], [""], e, t, l && !h.post.length), !h.post.length) break;
          n = h.post;
          continue;
        }
        let I = l && !h.post.length && !p;
        for (let j = 0; I && j < a.length; j++) a[j] && (I = !1);
        E = [];
        let k = 0;
        e: for (let j = 0; j < C.length; j++) {
          let ne = ld(C[j], e, t, r, i + 1, s, !1);
          for (let de = 0; de < ne.length; de++) {
            let ye = ne[de];
            if (!(I && !ye)) {
              if (E.length >= e || k + ye.length > t) break e;
              E.push(ye), k += ye.length;
            }
          }
        }
      }
      if (a = Cs(a, p, E, e, t, l && !h.post.length), !h.post.length) break;
      n = h.post;
    }
    return a;
  }
});
var X_ = T(Uo => {
  "use strict";

  Object.defineProperty(Uo, "__esModule", {
    value: !0
  });
  Uo.assertValidPattern = void 0;
  var nS = 1024 * 64,
    rS = n => {
      if (typeof n != "string") throw new TypeError("invalid pattern");
      if (n.length > nS) throw new TypeError("pattern is too long");
    };
  Uo.assertValidPattern = rS;
});
var Q_ = T(Wo => {
  "use strict";

  Object.defineProperty(Wo, "__esModule", {
    value: !0
  });
  Wo.parseClass = void 0;
  var iS = {
      "[:alnum:]": ["\\p{L}\\p{Nl}\\p{Nd}", !0],
      "[:alpha:]": ["\\p{L}\\p{Nl}", !0],
      "[:ascii:]": ["\\x00-\\x7f", !1],
      "[:blank:]": ["\\p{Zs}\\t", !0],
      "[:cntrl:]": ["\\p{Cc}", !0],
      "[:digit:]": ["\\p{Nd}", !0],
      "[:graph:]": ["\\p{Z}\\p{C}", !0, !0],
      "[:lower:]": ["\\p{Ll}", !0],
      "[:print:]": ["\\p{C}", !0],
      "[:punct:]": ["\\p{P}", !0],
      "[:space:]": ["\\p{Z}\\t\\r\\n\\v\\f", !0],
      "[:upper:]": ["\\p{Lu}", !0],
      "[:word:]": ["\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}", !0],
      "[:xdigit:]": ["A-Fa-f0-9", !1]
    },
    ws = n => n.replace(/[[\]\\-]/g, "\\$&"),
    sS = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    J_ = n => n.join(""),
    oS = (n, e) => {
      let t = e;
      if (n.charAt(t) !== "[") throw new Error("not in a brace expression");
      let r = [],
        i = [],
        s = t + 1,
        o = !1,
        a = !1,
        u = !1,
        l = !1,
        f = t,
        h = "";
      e: for (; s < n.length;) {
        let y = n.charAt(s);
        if ((y === "!" || y === "^") && s === t + 1) {
          l = !0, s++;
          continue;
        }
        if (y === "]" && o && !u) {
          f = s + 1;
          break;
        }
        if (o = !0, y === "\\" && !u) {
          u = !0, s++;
          continue;
        }
        if (y === "[" && !u) {
          for (let [D, [E, C, I]] of Object.entries(iS)) if (n.startsWith(D, s)) {
            if (h) return ["$.", !1, n.length - t, !0];
            s += D.length, I ? i.push(E) : r.push(E), a = a || C;
            continue e;
          }
        }
        if (u = !1, h) {
          y > h ? r.push(ws(h) + "-" + ws(y)) : y === h && r.push(ws(y)), h = "", s++;
          continue;
        }
        if (n.startsWith("-]", s + 1)) {
          r.push(ws(y + "-")), s += 2;
          continue;
        }
        if (n.startsWith("-", s + 1)) {
          h = y, s += 2;
          continue;
        }
        r.push(ws(y)), s++;
      }
      if (f < s) return ["", !1, 0, !1];
      if (!r.length && !i.length) return ["$.", !1, n.length - t, !0];
      if (i.length === 0 && r.length === 1 && /^\\?.$/.test(r[0]) && !l) {
        let y = r[0].length === 2 ? r[0].slice(-1) : r[0];
        return [sS(y), !1, f - t, !1];
      }
      let p = "[" + (l ? "^" : "") + J_(r) + "]",
        g = "[" + (l ? "" : "^") + J_(i) + "]";
      return [r.length && i.length ? "(" + p + "|" + g + ")" : r.length ? p : g, a, f - t, !0];
    };
  Wo.parseClass = oS;
});
var Ko = T(zo => {
  "use strict";

  Object.defineProperty(zo, "__esModule", {
    value: !0
  });
  zo.unescape = void 0;
  var aS = (n, {
    windowsPathsNoEscape: e = !1,
    magicalBraces: t = !0
  } = {}) => t ? e ? n.replace(/\[([^/\\])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^/\\])\]/g, "$1$2").replace(/\\([^/])/g, "$1") : e ? n.replace(/\[([^/\\{}])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^/\\{}])\]/g, "$1$2").replace(/\\([^/{}])/g, "$1");
  zo.unescape = aS;
});
var pd = T(Xo => {
  "use strict";

  var Lt;
  Object.defineProperty(Xo, "__esModule", {
    value: !0
  });
  Xo.AST = void 0;
  var cS = Q_(),
    Bo = Ko(),
    uS = new Set(["!", "?", "+", "*", "@"]),
    fd = n => uS.has(n),
    Y_ = n => fd(n.type),
    lS = new Map([["!", ["@"]], ["?", ["?", "@"]], ["@", ["@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@"]]]),
    dS = new Map([["!", ["?"]], ["@", ["?"]], ["+", ["?", "*"]]]),
    fS = new Map([["!", ["?", "@"]], ["?", ["?", "@"]], ["@", ["?", "@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@", "?", "*"]]]),
    Z_ = new Map([["!", new Map([["!", "@"]])], ["?", new Map([["*", "*"], ["+", "*"]])], ["@", new Map([["!", "!"], ["?", "?"], ["@", "@"], ["*", "*"], ["+", "+"]])], ["+", new Map([["?", "*"], ["*", "*"]])]]),
    hS = "(?!(?:^|/)\\.\\.?(?:$|/))",
    Vo = "(?!\\.)",
    pS = new Set(["[", "."]),
    gS = new Set(["..", "."]),
    mS = new Set("().*{}+?[]^$\\!"),
    _S = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    hd = "[^/]",
    ey = hd + "*?",
    ty = hd + "+?",
    yS = 0,
    Go = class {
      type;
      #n;
      #r;
      #i = !1;
      #e = [];
      #t;
      #a;
      #u;
      #c = !1;
      #s;
      #o;
      #l = !1;
      id = ++yS;
      get depth() {
        return (this.#t?.depth ?? -1) + 1;
      }
      [Symbol.for("nodejs.util.inspect.custom")]() {
        return {
          "@@type": "AST",
          id: this.id,
          type: this.type,
          root: this.#n.id,
          parent: this.#t?.id,
          depth: this.depth,
          partsLength: this.#e.length,
          parts: this.#e
        };
      }
      constructor(e, t, r = {}) {
        this.type = e, e && (this.#r = !0), this.#t = t, this.#n = this.#t ? this.#t.#n : this, this.#s = this.#n === this ? r : this.#n.#s, this.#u = this.#n === this ? [] : this.#n.#u, e === "!" && !this.#n.#c && this.#u.push(this), this.#a = this.#t ? this.#t.#e.length : 0;
      }
      get hasMagic() {
        if (this.#r !== void 0) return this.#r;
        for (let e of this.#e) if (typeof e != "string" && (e.type || e.hasMagic)) return this.#r = !0;
        return this.#r;
      }
      toString() {
        return this.#o !== void 0 ? this.#o : this.type ? this.#o = this.type + "(" + this.#e.map(e => String(e)).join("|") + ")" : this.#o = this.#e.map(e => String(e)).join("");
      }
      #_() {
        if (this !== this.#n) throw new Error("should only call on root");
        if (this.#c) return this;
        this.toString(), this.#c = !0;
        let e;
        for (; e = this.#u.pop();) {
          if (e.type !== "!") continue;
          let t = e,
            r = t.#t;
          for (; r;) {
            for (let i = t.#a + 1; !r.type && i < r.#e.length; i++) for (let s of e.#e) {
              if (typeof s == "string") throw new Error("string part in extglob AST??");
              s.copyIn(r.#e[i]);
            }
            t = r, r = t.#t;
          }
        }
        return this;
      }
      push(...e) {
        for (let t of e) if (t !== "") {
          if (typeof t != "string" && !(t instanceof Lt && t.#t === this)) throw new Error("invalid part: " + t);
          this.#e.push(t);
        }
      }
      toJSON() {
        let e = this.type === null ? this.#e.slice().map(t => typeof t == "string" ? t : t.toJSON()) : [this.type, ...this.#e.map(t => t.toJSON())];
        return this.isStart() && !this.type && e.unshift([]), this.isEnd() && (this === this.#n || this.#n.#c && this.#t?.type === "!") && e.push({}), e;
      }
      isStart() {
        if (this.#n === this) return !0;
        if (!this.#t?.isStart()) return !1;
        if (this.#a === 0) return !0;
        let e = this.#t;
        for (let t = 0; t < this.#a; t++) {
          let r = e.#e[t];
          if (!(r instanceof Lt && r.type === "!")) return !1;
        }
        return !0;
      }
      isEnd() {
        if (this.#n === this || this.#t?.type === "!") return !0;
        if (!this.#t?.isEnd()) return !1;
        if (!this.type) return this.#t?.isEnd();
        let e = this.#t ? this.#t.#e.length : 0;
        return this.#a === e - 1;
      }
      copyIn(e) {
        typeof e == "string" ? this.push(e) : this.push(e.clone(this));
      }
      clone(e) {
        let t = new Lt(this.type, e);
        for (let r of this.#e) t.copyIn(r);
        return t;
      }
      static #d(e, t, r, i, s) {
        let o = i.maxExtglobRecursion ?? 2,
          a = !1,
          u = !1,
          l = -1,
          f = !1;
        if (t.type === null) {
          let y = r,
            D = "";
          for (; y < e.length;) {
            let E = e.charAt(y++);
            if (a || E === "\\") {
              a = !a, D += E;
              continue;
            }
            if (u) {
              y === l + 1 ? (E === "^" || E === "!") && (f = !0) : E === "]" && !(y === l + 2 && f) && (u = !1), D += E;
              continue;
            } else if (E === "[") {
              u = !0, l = y, f = !1, D += E;
              continue;
            }
            if (!i.noext && fd(E) && e.charAt(y) === "(" && s <= o) {
              t.push(D), D = "";
              let I = new Lt(E, t);
              y = Lt.#d(e, I, y, i, s + 1), t.push(I);
              continue;
            }
            D += E;
          }
          return t.push(D), y;
        }
        let h = r + 1,
          p = new Lt(null, t),
          g = [],
          _ = "";
        for (; h < e.length;) {
          let y = e.charAt(h++);
          if (a || y === "\\") {
            a = !a, _ += y;
            continue;
          }
          if (u) {
            h === l + 1 ? (y === "^" || y === "!") && (f = !0) : y === "]" && !(h === l + 2 && f) && (u = !1), _ += y;
            continue;
          } else if (y === "[") {
            u = !0, l = h, f = !1, _ += y;
            continue;
          }
          if (!i.noext && fd(y) && e.charAt(h) === "(" && (s <= o || t && t.#f(y))) {
            let E = t && t.#f(y) ? 0 : 1;
            p.push(_), _ = "";
            let C = new Lt(y, p);
            p.push(C), h = Lt.#d(e, C, h, i, s + E);
            continue;
          }
          if (y === "|") {
            p.push(_), _ = "", g.push(p), p = new Lt(null, t);
            continue;
          }
          if (y === ")") return _ === "" && t.#e.length === 0 && (t.#l = !0), p.push(_), _ = "", t.push(...g, p), h;
          _ += y;
        }
        return t.type = null, t.#r = void 0, t.#e = [e.substring(r - 1)], h;
      }
      #y(e) {
        return this.#p(e, dS);
      }
      #p(e, t = lS) {
        if (!e || typeof e != "object" || e.type !== null || e.#e.length !== 1 || this.type === null) return !1;
        let r = e.#e[0];
        return !r || typeof r != "object" || r.type === null ? !1 : this.#f(r.type, t);
      }
      #f(e, t = fS) {
        return !!t.get(this.type)?.includes(e);
      }
      #v(e, t) {
        let r = e.#e[0],
          i = new Lt(null, r, this.options);
        i.#e.push(""), r.push(i), this.#g(e, t);
      }
      #g(e, t) {
        let r = e.#e[0];
        this.#e.splice(t, 1, ...r.#e);
        for (let i of r.#e) typeof i == "object" && (i.#t = this);
        this.#o = void 0;
      }
      #b(e) {
        return !!Z_.get(this.type)?.has(e);
      }
      #C(e) {
        if (!e || typeof e != "object" || e.type !== null || e.#e.length !== 1 || this.type === null || this.#e.length !== 1) return !1;
        let t = e.#e[0];
        return !t || typeof t != "object" || t.type === null ? !1 : this.#b(t.type);
      }
      #w(e) {
        let t = Z_.get(this.type),
          r = e.#e[0],
          i = t?.get(r.type);
        if (!i) return !1;
        this.#e = r.#e;
        for (let s of this.#e) typeof s == "object" && (s.#t = this);
        this.type = i, this.#o = void 0, this.#l = !1;
      }
      static fromGlob(e, t = {}) {
        let r = new Lt(null, void 0, t);
        return Lt.#d(e, r, 0, t, 0), r;
      }
      toMMPattern() {
        if (this !== this.#n) return this.#n.toMMPattern();
        let e = this.toString(),
          [t, r, i, s] = this.toRegExpSource();
        if (!(i || this.#r || this.#s.nocase && !this.#s.nocaseMagicOnly && e.toUpperCase() !== e.toLowerCase())) return r;
        let a = (this.#s.nocase ? "i" : "") + (s ? "u" : "");
        return Object.assign(new RegExp(`^${t}$`, a), {
          _src: t,
          _glob: e
        });
      }
      get options() {
        return this.#s;
      }
      toRegExpSource(e) {
        let t = e ?? !!this.#s.dot;
        if (this.#n === this && (this.#h(), this.#_()), !Y_(this)) {
          let u = this.isStart() && this.isEnd() && !this.#e.some(g => typeof g != "string"),
            l = this.#e.map(g => {
              let [_, y, D, E] = typeof g == "string" ? Lt.#D(g, this.#r, u) : g.toRegExpSource(e);
              return this.#r = this.#r || D, this.#i = this.#i || E, _;
            }).join(""),
            f = "";
          if (this.isStart() && typeof this.#e[0] == "string" && !(this.#e.length === 1 && gS.has(this.#e[0]))) {
            let _ = pS,
              y = t && _.has(l.charAt(0)) || l.startsWith("\\.") && _.has(l.charAt(2)) || l.startsWith("\\.\\.") && _.has(l.charAt(4)),
              D = !t && !e && _.has(l.charAt(0));
            f = y ? hS : D ? Vo : "";
          }
          let h = "";
          return this.isEnd() && this.#n.#c && this.#t?.type === "!" && (h = "(?:$|\\/)"), [f + l + h, (0, Bo.unescape)(l), this.#r = !!this.#r, this.#i];
        }
        let r = this.type === "*" || this.type === "+",
          i = this.type === "!" ? "(?:(?!(?:" : "(?:",
          s = this.#m(t);
        if (this.isStart() && this.isEnd() && !s && this.type !== "!") {
          let u = this.toString(),
            l = this;
          return l.#e = [u], l.type = null, l.#r = void 0, [u, (0, Bo.unescape)(this.toString()), !1, !1];
        }
        let o = !r || e || t || !Vo ? "" : this.#m(!0);
        o === s && (o = ""), o && (s = `(?:${s})(?:${o})*?`);
        let a = "";
        if (this.type === "!" && this.#l) a = (this.isStart() && !t ? Vo : "") + ty;else {
          let u = this.type === "!" ? "))" + (this.isStart() && !t && !e ? Vo : "") + ey + ")" : this.type === "@" ? ")" : this.type === "?" ? ")?" : this.type === "+" && o ? ")" : this.type === "*" && o ? ")?" : `)${this.type}`;
          a = i + s + u;
        }
        return [a, (0, Bo.unescape)(s), this.#r = !!this.#r, this.#i];
      }
      #h() {
        if (Y_(this)) {
          let e = 0,
            t = !1;
          do {
            t = !0;
            for (let r = 0; r < this.#e.length; r++) {
              let i = this.#e[r];
              typeof i == "object" && (i.#h(), this.#p(i) ? (t = !1, this.#g(i, r)) : this.#y(i) ? (t = !1, this.#v(i, r)) : this.#C(i) && (t = !1, this.#w(i)));
            }
          } while (!t && ++e < 10);
        } else for (let e of this.#e) typeof e == "object" && e.#h();
        this.#o = void 0;
      }
      #m(e) {
        return this.#e.map(t => {
          if (typeof t == "string") throw new Error("string type in extglob ast??");
          let [r, i, s, o] = t.toRegExpSource(e);
          return this.#i = this.#i || o, r;
        }).filter(t => !(this.isStart() && this.isEnd()) || !!t).join("|");
      }
      static #D(e, t, r = !1) {
        let i = !1,
          s = "",
          o = !1,
          a = !1;
        for (let u = 0; u < e.length; u++) {
          let l = e.charAt(u);
          if (i) {
            i = !1, s += (mS.has(l) ? "\\" : "") + l;
            continue;
          }
          if (l === "*") {
            if (a) continue;
            a = !0, s += r && /^[*]+$/.test(e) ? ty : ey, t = !0;
            continue;
          } else a = !1;
          if (l === "\\") {
            u === e.length - 1 ? s += "\\\\" : i = !0;
            continue;
          }
          if (l === "[") {
            let [f, h, p, g] = (0, cS.parseClass)(e, u);
            if (p) {
              s += f, o = o || h, u += p - 1, t = t || g;
              continue;
            }
          }
          if (l === "?") {
            s += hd, t = !0;
            continue;
          }
          s += _S(l);
        }
        return [s, (0, Bo.unescape)(e), !!t, o];
      }
    };
  Xo.AST = Go;
  Lt = Go;
});
var gd = T(Jo => {
  "use strict";

  Object.defineProperty(Jo, "__esModule", {
    value: !0
  });
  Jo.escape = void 0;
  var vS = (n, {
    windowsPathsNoEscape: e = !1,
    magicalBraces: t = !1
  } = {}) => t ? e ? n.replace(/[?*()[\]{}]/g, "[$&]") : n.replace(/[?*()[\]\\{}]/g, "\\$&") : e ? n.replace(/[?*()[\]]/g, "[$&]") : n.replace(/[?*()[\]\\]/g, "\\$&");
  Jo.escape = vS;
});