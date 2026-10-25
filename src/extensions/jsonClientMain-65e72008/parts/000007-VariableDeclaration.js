var ye = I(qe => {
  "use strict";

  var Aw = qe && qe.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    kw = qe && qe.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    qy = qe && qe.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && Aw(t, e, r[i]);
        return kw(t, e), t;
      };
    })();
  Object.defineProperty(qe, "__esModule", {
    value: !0
  });
  qe.DefaultDiagnosticCollectionProvider = qe.DiagnosticCollectionSource = qe.WorkspaceFeature = qe.TextDocumentLanguageFeature = qe.TextDocumentEventFeature = qe.DynamicDocumentFeature = qe.DynamicFeature = qe.StaticFeature = qe.LSPCancellationError = void 0;
  qe.ensure = $w;
  var an = require("vscode"),
    Il = ae(),
    Ot = qy(Yt()),
    Ty = qy(Fe()),
    jl = class extends an.CancellationError {
      data;
      constructor(e) {
        super(), this.data = e;
      }
    };
  qe.LSPCancellationError = jl;
  function $w(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var Oy;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && Ot.func(r.fillClientCapabilities) && Ot.func(r.initialize) && Ot.func(r.getState) && Ot.func(r.clear) && (r.fillInitializeParams === void 0 || Ot.func(r.fillInitializeParams));
    }
    n.is = e;
  })(Oy || (qe.StaticFeature = Oy = {}));
  var Ey;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && Ot.func(r.fillClientCapabilities) && Ot.func(r.initialize) && Ot.func(r.getState) && Ot.func(r.clear) && (r.fillInitializeParams === void 0 || Ot.func(r.fillInitializeParams)) && Ot.func(r.register) && Ot.func(r.unregister) && r.registrationType !== void 0;
    }
    n.is = e;
  })(Ey || (qe.DynamicFeature = Ey = {}));
  var vs = class {
    _client;
    constructor(e) {
      this._client = e;
    }
    getState() {
      let e = this.getDocumentSelectors(),
        t = 0;
      for (let i of e) {
        t++;
        for (let s of an.workspace.textDocuments) if (an.languages.match(i, s) > 0) return {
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
  qe.DynamicDocumentFeature = vs;
  var Nl = class extends vs {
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
      for (let r of e) if (an.languages.match(r, t) > 0) return !0;
      return !1;
    }
    constructor(e, t, r, i, s, o, a) {
      super(e), this._event = t, this._type = r, this._middleware = i, this._createParams = s, this._textDocument = o, this._selectorFilter = a, this._selectors = new Map(), this._onAboutToSendNotification = new an.EventEmitter(), this._onNotificationSent = new an.EventEmitter();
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
      this._selectors.clear(), this._onNotificationSent.dispose(), this._onNotificationSent = new an.EventEmitter(), this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    getProvider(e) {
      for (let t of this._selectors.values()) if (an.languages.match(t, e) > 0) return {
        send: r => this.callback(r)
      };
    }
  };
  qe.TextDocumentEventFeature = Nl;
  var Fl = class extends vs {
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
        if (Il.TextDocumentRegistrationOptions.is(t)) {
          let r = Il.StaticRegistrationOptions.hasId(t) ? t.id : Ty.generateUuid(),
            i = t.documentSelector ?? e;
          if (i) return [r, Object.assign({}, t, {
            documentSelector: i
          })];
        } else if (Ot.boolean(t) && t === !0 || Il.WorkDoneProgressOptions.is(t)) {
          if (!e) return [void 0, void 0];
          let r = Ot.boolean(t) && t === !0 ? {
            documentSelector: e
          } : Object.assign({}, t, {
            documentSelector: e
          });
          return [Ty.generateUuid(), r];
        }
      } else return [void 0, void 0];
      return [void 0, void 0];
    }
    getRegistrationOptions(e, t) {
      if (!(!e || !t)) return Ot.boolean(t) && t === !0 ? {
        documentSelector: e
      } : Object.assign({}, t, {
        documentSelector: e
      });
    }
    getProvider(e) {
      for (let t of this._registrations.values()) {
        let r = t.data.registerOptions.documentSelector;
        if (r !== null && an.languages.match(this._client.protocol2CodeConverter.asDocumentSelector(r), e) > 0) return t.provider;
      }
    }
    getAllProviders() {
      let e = [];
      for (let t of this._registrations.values()) e.push(t.provider);
      return e;
    }
  };
  qe.TextDocumentLanguageFeature = Fl;
  var Ll = class {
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
  qe.WorkspaceFeature = Ll;
  var xy;
  (function (n) {
    n.push = "push", n.pull = "pull";
  })(xy || (qe.DiagnosticCollectionSource = xy = {}));
  var Al = class {
    create(e, t) {
      return e !== void 0 ? an.languages.createDiagnosticCollection(e) : an.languages.createDiagnosticCollection();
    }
    dispose(e, t) {
      e.dispose();
    }
  };
  qe.DefaultDiagnosticCollectionProvider = Al;
});
var Iy = I(Xr => {
  "use strict";

  Object.defineProperty(Xr, "__esModule", {
    value: !0
  });
  Xr.range = Xr.balanced = void 0;
  var Hw = (n, e, t) => {
    let r = n instanceof RegExp ? My(n, t) : n,
      i = e instanceof RegExp ? My(e, t) : e,
      s = r !== null && i != null && (0, Xr.range)(r, i, t);
    return s && {
      start: s[0],
      end: s[1],
      pre: t.slice(0, s[0]),
      body: t.slice(s[0] + r.length, s[1]),
      post: t.slice(s[1] + i.length)
    };
  };
  Xr.balanced = Hw;
  var My = (n, e) => {
      let t = e.match(n);
      return t ? t[0] : null;
    },
    Uw = (n, e, t) => {
      let r,
        i,
        s,
        o,
        a,
        c = t.indexOf(n),
        l = t.indexOf(e, c + 1),
        d = c;
      if (c >= 0 && l > 0) {
        if (n === e) return [c, l];
        for (r = [], s = t.length; d >= 0 && !a;) {
          if (d === c) r.push(d), c = t.indexOf(n, d + 1);else if (r.length === 1) {
            let h = r.pop();
            h !== void 0 && (a = [h, l]);
          } else i = r.pop(), i !== void 0 && i < s && (s = i, o = l), l = t.indexOf(e, d + 1);
          d = c < l && c >= 0 ? c : l;
        }
        r.length && o !== void 0 && (a = [s, o]);
      }
      return a;
    };
  Xr.range = Uw;
});
var ky = I(Et => {
  "use strict";

  Object.defineProperty(Et, "__esModule", {
    value: !0
  });
  Et.EXPANSION_MAX_REWRITES = Et.EXPANSION_MAX_DEPTH = Et.EXPANSION_MAX_LENGTH = Et.EXPANSION_MAX = void 0;
  Et.expand = nS;
  var jy = Iy(),
    Ny = "\0SLASH" + Math.random() + "\0",
    Fy = "\0OPEN" + Math.random() + "\0",
    Ul = "\0CLOSE" + Math.random() + "\0",
    Ly = "\0COMMA" + Math.random() + "\0",
    Ay = "\0PERIOD" + Math.random() + "\0",
    Ww = new RegExp(Ny, "g"),
    zw = new RegExp(Fy, "g"),
    Kw = new RegExp(Ul, "g"),
    Bw = new RegExp(Ly, "g"),
    Gw = new RegExp(Ay, "g"),
    Vw = /\\\\/g,
    Xw = /\\{/g,
    Jw = /\\}/g,
    Qw = /\\,/g,
    Yw = /\\\./g;
  Et.EXPANSION_MAX = 1e5;
  Et.EXPANSION_MAX_LENGTH = 4e6;
  Et.EXPANSION_MAX_DEPTH = 1e3;
  Et.EXPANSION_MAX_REWRITES = 1e3;
  function kl(n) {
    return isNaN(n) ? n.charCodeAt(0) : parseInt(n, 10);
  }
  function Zw(n) {
    return n.replace(Vw, Ny).replace(Xw, Fy).replace(Jw, Ul).replace(Qw, Ly).replace(Yw, Ay);
  }
  function eS(n) {
    return n.replace(Ww, "\\").replace(zw, "{").replace(Kw, "}").replace(Bw, ",").replace(Gw, ".");
  }
  function $l(n, e) {
    for (let t = 0; t < e.length; t++) n.push(e[t]);
  }
  function tS(n) {
    let e = [],
      t = "";
    for (;;) {
      let r = (0, jy.balanced)("{", "}", n);
      if (!r) {
        let c = n.split(",");
        return c[0] = t + c[0], $l(e, c), e;
      }
      let {
          pre: i,
          body: s,
          post: o
        } = r,
        a = i.split(",");
      if (a[0] = t + a[0], a[a.length - 1] += "{" + s + "}", !o.length) return $l(e, a), e;
      t = a.pop(), $l(e, a), n = o;
    }
  }
  function nS(n, e = {}) {
    if (!n) return [];
    let {
      max: t = Et.EXPANSION_MAX,
      maxLength: r = Et.EXPANSION_MAX_LENGTH,
      maxDepth: i = Et.EXPANSION_MAX_DEPTH,
      maxRewrites: s = Et.EXPANSION_MAX_REWRITES
    } = e;
    return n.slice(0, 2) === "{}" && (n = "\\{\\}" + n.slice(2)), Hl(Zw(n), t, r, i, 0, s, !0).map(eS);
  }
  function rS(n) {
    return "{" + n + "}";
  }
  function iS(n) {
    return /^-?0\d/.test(n);
  }
  function sS(n, e) {
    return n <= e;
  }
  function oS(n, e) {
    return n >= e;
  }
  function bs(n, e, t, r, i, s) {
    let o = [],
      a = 0;
    for (let c = 0; c < n.length; c++) for (let l = 0; l < t.length; l++) {
      if (o.length >= r) return o;
      let d = n[c] + e + t[l];
      if (!(s && !d)) {
        if (a + d.length > i) return o;
        o.push(d), a += d.length;
      }
    }
    return o;
  }
  function aS(n, e, t, r) {
    let i = n.split(/\.\./),
      s = [];
    if (i[0] === void 0 || i[1] === void 0) return s;
    let o = kl(i[0]),
      a = kl(i[1]),
      c = Math.max(i[0].length, i[1].length),
      l = i.length === 3 && i[2] !== void 0 ? Math.max(Math.abs(kl(i[2])), 1) : 1,
      d = sS;
    a < o && (l *= -1, d = oS);
    let p = i.some(iS),
      m = 0;
    for (let g = o; d(g, a) && s.length < t; g += l) {
      let y;
      if (e) y = String.fromCharCode(g), y === "\\" && (y = "");else if (y = String(g), p) {
        let R = c - y.length;
        if (R > 0) {
          let T = new Array(R + 1).join("0");
          g < 0 ? y = "-" + T + y.slice(1) : y = T + y;
        }
      }
      if (m + y.length > r) break;
      s.push(y), m += y.length;
    }
    return s;
  }
  function Hl(n, e, t, r, i, s, o) {
    if (i > r) return [n];
    let a = [""],
      c = 0,
      l = !1,
      d = !0;
    for (;;) {
      let h = (0, jy.balanced)("{", "}", n);
      if (!h) return bs(a, n, [""], e, t, l);
      let p = h.pre;
      if (/\$$/.test(p)) {
        if (a = bs(a, p + "{" + h.body + "}", [""], e, t, l && !h.post.length), d = !1, !h.post.length) break;
        n = h.post;
        continue;
      }
      let m = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(h.body),
        g = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(h.body),
        y = m || g,
        R = h.body.indexOf(",") >= 0;
      if (!y && !R) {
        if (c < s && h.post.match(/,(?!,).*\}/)) {
          c++, n = h.pre + "{" + h.body + Ul + h.post, o = !0;
          continue;
        }
        return bs(a, p + "{" + h.body + "}" + h.post, [""], e, t, l);
      }
      d && (l = o && !y, d = !1);
      let T;
      if (y) T = aS(h.body, g, e, t);else {
        let v = tS(h.body);
        if (v.length === 1 && v[0] !== void 0 && (v = Hl(v[0], e, t, r, i + 1, s, !1).map(rS), v.length === 1)) {
          if (a = bs(a, p + v[0], [""], e, t, l && !h.post.length), !h.post.length) break;
          n = h.post;
          continue;
        }
        let D = l && !h.post.length && !p;
        for (let E = 0; D && E < a.length; E++) a[E] && (D = !1);
        T = [];
        let A = 0;
        e: for (let E = 0; E < v.length; E++) {
          let w = Hl(v[E], e, t, r, i + 1, s, !1);
          for (let S = 0; S < w.length; S++) {
            let x = w[S];
            if (!(D && !x)) {
              if (T.length >= e || A + x.length > t) break e;
              T.push(x), A += x.length;
            }
          }
        }
      }
      if (a = bs(a, p, T, e, t, l && !h.post.length), !h.post.length) break;
      n = h.post;
    }
    return a;
  }
});
var $y = I(ko => {
  "use strict";

  Object.defineProperty(ko, "__esModule", {
    value: !0
  });
  ko.assertValidPattern = void 0;
  var cS = 1024 * 64,
    uS = n => {
      if (typeof n != "string") throw new TypeError("invalid pattern");
      if (n.length > cS) throw new TypeError("pattern is too long");
    };
  ko.assertValidPattern = uS;
});
var Uy = I($o => {
  "use strict";

  Object.defineProperty($o, "__esModule", {
    value: !0
  });
  $o.parseClass = void 0;
  var lS = {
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
    Cs = n => n.replace(/[[\]\\-]/g, "\\$&"),
    dS = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    Hy = n => n.join(""),
    fS = (n, e) => {
      let t = e;
      if (n.charAt(t) !== "[") throw new Error("not in a brace expression");
      let r = [],
        i = [],
        s = t + 1,
        o = !1,
        a = !1,
        c = !1,
        l = !1,
        d = t,
        h = "";
      e: for (; s < n.length;) {
        let y = n.charAt(s);
        if ((y === "!" || y === "^") && s === t + 1) {
          l = !0, s++;
          continue;
        }
        if (y === "]" && o && !c) {
          d = s + 1;
          break;
        }
        if (o = !0, y === "\\" && !c) {
          c = !0, s++;
          continue;
        }
        if (y === "[" && !c) {
          for (let [R, [T, v, D]] of Object.entries(lS)) if (n.startsWith(R, s)) {
            if (h) return ["$.", !1, n.length - t, !0];
            s += R.length, D ? i.push(T) : r.push(T), a = a || v;
            continue e;
          }
        }
        if (c = !1, h) {
          y > h ? r.push(Cs(h) + "-" + Cs(y)) : y === h && r.push(Cs(y)), h = "", s++;
          continue;
        }
        if (n.startsWith("-]", s + 1)) {
          r.push(Cs(y + "-")), s += 2;
          continue;
        }
        if (n.startsWith("-", s + 1)) {
          h = y, s += 2;
          continue;
        }
        r.push(Cs(y)), s++;
      }
      if (d < s) return ["", !1, 0, !1];
      if (!r.length && !i.length) return ["$.", !1, n.length - t, !0];
      if (i.length === 0 && r.length === 1 && /^\\?.$/.test(r[0]) && !l) {
        let y = r[0].length === 2 ? r[0].slice(-1) : r[0];
        return [dS(y), !1, d - t, !1];
      }
      let p = "[" + (l ? "^" : "") + Hy(r) + "]",
        m = "[" + (l ? "" : "^") + Hy(i) + "]";
      return [r.length && i.length ? "(" + p + "|" + m + ")" : r.length ? p : m, a, d - t, !0];
    };
  $o.parseClass = fS;
});
var Uo = I(Ho => {
  "use strict";

  Object.defineProperty(Ho, "__esModule", {
    value: !0
  });
  Ho.unescape = void 0;
  var hS = (n, {
    windowsPathsNoEscape: e = !1,
    magicalBraces: t = !0
  } = {}) => t ? e ? n.replace(/\[([^/\\])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^/\\])\]/g, "$1$2").replace(/\\([^/])/g, "$1") : e ? n.replace(/\[([^/\\{}])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^/\\{}])\]/g, "$1$2").replace(/\\([^/{}])/g, "$1");
  Ho.unescape = hS;
});
var Kl = I(Bo => {
  "use strict";

  var Lt;
  Object.defineProperty(Bo, "__esModule", {
    value: !0
  });
  Bo.AST = void 0;
  var pS = Uy(),
    Wo = Uo(),
    gS = new Set(["!", "?", "+", "*", "@"]),
    Wl = n => gS.has(n),
    Wy = n => Wl(n.type),
    mS = new Map([["!", ["@"]], ["?", ["?", "@"]], ["@", ["@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@"]]]),
    yS = new Map([["!", ["?"]], ["@", ["?"]], ["+", ["?", "*"]]]),
    _S = new Map([["!", ["?", "@"]], ["?", ["?", "@"]], ["@", ["?", "@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@", "?", "*"]]]),
    zy = new Map([["!", new Map([["!", "@"]])], ["?", new Map([["*", "*"], ["+", "*"]])], ["@", new Map([["!", "!"], ["?", "?"], ["@", "@"], ["*", "*"], ["+", "+"]])], ["+", new Map([["?", "*"], ["*", "*"]])]]),
    vS = "(?!(?:^|/)\\.\\.?(?:$|/))",
    zo = "(?!\\.)",
    bS = new Set(["[", "."]),
    CS = new Set(["..", "."]),
    wS = new Set("().*{}+?[]^$\\!"),
    SS = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    zl = "[^/]",
    Ky = zl + "*?",
    By = zl + "+?",
    DS = 0,
    Ko = class {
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
      id = ++DS;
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
      #y() {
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
          c = !1,
          l = -1,
          d = !1;
        if (t.type === null) {
          let y = r,
            R = "";
          for (; y < e.length;) {
            let T = e.charAt(y++);
            if (a || T === "\\") {
              a = !a, R += T;
              continue;
            }
            if (c) {
              y === l + 1 ? (T === "^" || T === "!") && (d = !0) : T === "]" && !(y === l + 2 && d) && (c = !1), R += T;
              continue;
            } else if (T === "[") {
              c = !0, l = y, d = !1, R += T;
              continue;
            }
            if (!i.noext && Wl(T) && e.charAt(y) === "(" && s <= o) {
              t.push(R), R = "";
              let D = new Lt(T, t);
              y = Lt.#d(e, D, y, i, s + 1), t.push(D);
              continue;
            }
            R += T;
          }
          return t.push(R), y;
        }
        let h = r + 1,
          p = new Lt(null, t),
          m = [],
          g = "";
        for (; h < e.length;) {
          let y = e.charAt(h++);
          if (a || y === "\\") {
            a = !a, g += y;
            continue;
          }
          if (c) {
            h === l + 1 ? (y === "^" || y === "!") && (d = !0) : y === "]" && !(h === l + 2 && d) && (c = !1), g += y;
            continue;
          } else if (y === "[") {
            c = !0, l = h, d = !1, g += y;
            continue;
          }
          if (!i.noext && Wl(y) && e.charAt(h) === "(" && (s <= o || t && t.#f(y))) {
            let T = t && t.#f(y) ? 0 : 1;
            p.push(g), g = "";
            let v = new Lt(y, p);
            p.push(v), h = Lt.#d(e, v, h, i, s + T);
            continue;
          }
          if (y === "|") {
            p.push(g), g = "", m.push(p), p = new Lt(null, t);
            continue;
          }
          if (y === ")") return g === "" && t.#e.length === 0 && (t.#l = !0), p.push(g), g = "", t.push(...m, p), h;
          g += y;
        }
        return t.type = null, t.#r = void 0, t.#e = [e.substring(r - 1)], h;
      }
      #_(e) {
        return this.#p(e, yS);
      }
      #p(e, t = mS) {
        if (!e || typeof e != "object" || e.type !== null || e.#e.length !== 1 || this.type === null) return !1;
        let r = e.#e[0];
        return !r || typeof r != "object" || r.type === null ? !1 : this.#f(r.type, t);
      }
      #f(e, t = _S) {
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
        return !!zy.get(this.type)?.has(e);
      }
      #C(e) {
        if (!e || typeof e != "object" || e.type !== null || e.#e.length !== 1 || this.type === null || this.#e.length !== 1) return !1;
        let t = e.#e[0];
        return !t || typeof t != "object" || t.type === null ? !1 : this.#b(t.type);
      }
      #w(e) {
        let t = zy.get(this.type),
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
        if (this.#n === this && (this.#h(), this.#y()), !Wy(this)) {
          let c = this.isStart() && this.isEnd() && !this.#e.some(m => typeof m != "string"),
            l = this.#e.map(m => {
              let [g, y, R, T] = typeof m == "string" ? Lt.#S(m, this.#r, c) : m.toRegExpSource(e);
              return this.#r = this.#r || R, this.#i = this.#i || T, g;
            }).join(""),
            d = "";
          if (this.isStart() && typeof this.#e[0] == "string" && !(this.#e.length === 1 && CS.has(this.#e[0]))) {
            let g = bS,
              y = t && g.has(l.charAt(0)) || l.startsWith("\\.") && g.has(l.charAt(2)) || l.startsWith("\\.\\.") && g.has(l.charAt(4)),
              R = !t && !e && g.has(l.charAt(0));
            d = y ? vS : R ? zo : "";
          }
          let h = "";
          return this.isEnd() && this.#n.#c && this.#t?.type === "!" && (h = "(?:$|\\/)"), [d + l + h, (0, Wo.unescape)(l), this.#r = !!this.#r, this.#i];
        }
        let r = this.type === "*" || this.type === "+",
          i = this.type === "!" ? "(?:(?!(?:" : "(?:",
          s = this.#m(t);
        if (this.isStart() && this.isEnd() && !s && this.type !== "!") {
          let c = this.toString(),
            l = this;
          return l.#e = [c], l.type = null, l.#r = void 0, [c, (0, Wo.unescape)(this.toString()), !1, !1];
        }
        let o = !r || e || t || !zo ? "" : this.#m(!0);
        o === s && (o = ""), o && (s = `(?:${s})(?:${o})*?`);
        let a = "";
        if (this.type === "!" && this.#l) a = (this.isStart() && !t ? zo : "") + By;else {
          let c = this.type === "!" ? "))" + (this.isStart() && !t && !e ? zo : "") + Ky + ")" : this.type === "@" ? ")" : this.type === "?" ? ")?" : this.type === "+" && o ? ")" : this.type === "*" && o ? ")?" : `)${this.type}`;
          a = i + s + c;
        }
        return [a, (0, Wo.unescape)(s), this.#r = !!this.#r, this.#i];
      }
      #h() {
        if (Wy(this)) {
          let e = 0,
            t = !1;
          do {
            t = !0;
            for (let r = 0; r < this.#e.length; r++) {
              let i = this.#e[r];
              typeof i == "object" && (i.#h(), this.#p(i) ? (t = !1, this.#g(i, r)) : this.#_(i) ? (t = !1, this.#v(i, r)) : this.#C(i) && (t = !1, this.#w(i)));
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
      static #S(e, t, r = !1) {
        let i = !1,
          s = "",
          o = !1,
          a = !1;
        for (let c = 0; c < e.length; c++) {
          let l = e.charAt(c);
          if (i) {
            i = !1, s += (wS.has(l) ? "\\" : "") + l;
            continue;
          }
          if (l === "*") {
            if (a) continue;
            a = !0, s += r && /^[*]+$/.test(e) ? By : Ky, t = !0;
            continue;
          } else a = !1;
          if (l === "\\") {
            c === e.length - 1 ? s += "\\\\" : i = !0;
            continue;
          }
          if (l === "[") {
            let [d, h, p, m] = (0, pS.parseClass)(e, c);
            if (p) {
              s += d, o = o || h, c += p - 1, t = t || m;
              continue;
            }
          }
          if (l === "?") {
            s += zl, t = !0;
            continue;
          }
          s += SS(l);
        }
        return [s, (0, Wo.unescape)(e), !!t, o];
      }
    };
  Bo.AST = Ko;
  Lt = Ko;
});
var Bl = I(Go => {
  "use strict";

  Object.defineProperty(Go, "__esModule", {
    value: !0
  });
  Go.escape = void 0;
  var PS = (n, {
    windowsPathsNoEscape: e = !1,
    magicalBraces: t = !1
  } = {}) => t ? e ? n.replace(/[?*()[\]{}]/g, "[$&]") : n.replace(/[?*()[\]\\{}]/g, "\\$&") : e ? n.replace(/[?*()[\]]/g, "[$&]") : n.replace(/[?*()[\]\\]/g, "\\$&");
  Go.escape = PS;
});