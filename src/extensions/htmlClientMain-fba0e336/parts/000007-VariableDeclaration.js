var ye = E(Ie => {
  "use strict";

  var Ew = Ie && Ie.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    xw = Ie && Ie.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    Dy = Ie && Ie.__importStar || (function () {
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
        return xw(t, e), t;
      };
    })();
  Object.defineProperty(Ie, "__esModule", {
    value: !0
  });
  Ie.DefaultDiagnosticCollectionProvider = Ie.DiagnosticCollectionSource = Ie.WorkspaceFeature = Ie.TextDocumentLanguageFeature = Ie.TextDocumentEventFeature = Ie.DynamicDocumentFeature = Ie.DynamicFeature = Ie.StaticFeature = Ie.LSPCancellationError = void 0;
  Ie.ensure = qw;
  var dn = require("vscode"),
    Rl = ue(),
    qt = Dy(nn()),
    vy = Dy(Ae()),
    Tl = class extends dn.CancellationError {
      data;
      constructor(e) {
        super(), this.data = e;
      }
    };
  Ie.LSPCancellationError = Tl;
  function qw(n, e) {
    return n[e] === void 0 && (n[e] = {}), n[e];
  }
  var by;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && qt.func(r.fillClientCapabilities) && qt.func(r.initialize) && qt.func(r.getState) && qt.func(r.clear) && (r.fillInitializeParams === void 0 || qt.func(r.fillInitializeParams));
    }
    n.is = e;
  })(by || (Ie.StaticFeature = by = {}));
  var Cy;
  (function (n) {
    function e(t) {
      let r = t;
      return r != null && qt.func(r.fillClientCapabilities) && qt.func(r.initialize) && qt.func(r.getState) && qt.func(r.clear) && (r.fillInitializeParams === void 0 || qt.func(r.fillInitializeParams)) && qt.func(r.register) && qt.func(r.unregister) && r.registrationType !== void 0;
    }
    n.is = e;
  })(Cy || (Ie.DynamicFeature = Cy = {}));
  var ys = class {
    _client;
    constructor(e) {
      this._client = e;
    }
    getState() {
      let e = this.getDocumentSelectors(),
        t = 0;
      for (let i of e) {
        t++;
        for (let s of dn.workspace.textDocuments) if (dn.languages.match(i, s) > 0) return {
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
  Ie.DynamicDocumentFeature = ys;
  var Ol = class extends ys {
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
      for (let r of e) if (dn.languages.match(r, t) > 0) return !0;
      return !1;
    }
    constructor(e, t, r, i, s, o, a) {
      super(e), this._event = t, this._type = r, this._middleware = i, this._createParams = s, this._textDocument = o, this._selectorFilter = a, this._selectors = new Map(), this._onAboutToSendNotification = new dn.EventEmitter(), this._onNotificationSent = new dn.EventEmitter();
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
      this._selectors.clear(), this._onNotificationSent.dispose(), this._onNotificationSent = new dn.EventEmitter(), this._listener && (this._listener.dispose(), this._listener = void 0);
    }
    getProvider(e) {
      for (let t of this._selectors.values()) if (dn.languages.match(t, e) > 0) return {
        send: r => this.callback(r)
      };
    }
  };
  Ie.TextDocumentEventFeature = Ol;
  var El = class extends ys {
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
        if (Rl.TextDocumentRegistrationOptions.is(t)) {
          let r = Rl.StaticRegistrationOptions.hasId(t) ? t.id : vy.generateUuid(),
            i = t.documentSelector ?? e;
          if (i) return [r, Object.assign({}, t, {
            documentSelector: i
          })];
        } else if (qt.boolean(t) && t === !0 || Rl.WorkDoneProgressOptions.is(t)) {
          if (!e) return [void 0, void 0];
          let r = qt.boolean(t) && t === !0 ? {
            documentSelector: e
          } : Object.assign({}, t, {
            documentSelector: e
          });
          return [vy.generateUuid(), r];
        }
      } else return [void 0, void 0];
      return [void 0, void 0];
    }
    getRegistrationOptions(e, t) {
      if (!(!e || !t)) return qt.boolean(t) && t === !0 ? {
        documentSelector: e
      } : Object.assign({}, t, {
        documentSelector: e
      });
    }
    getProvider(e) {
      for (let t of this._registrations.values()) {
        let r = t.data.registerOptions.documentSelector;
        if (r !== null && dn.languages.match(this._client.protocol2CodeConverter.asDocumentSelector(r), e) > 0) return t.provider;
      }
    }
    getAllProviders() {
      let e = [];
      for (let t of this._registrations.values()) e.push(t.provider);
      return e;
    }
  };
  Ie.TextDocumentLanguageFeature = El;
  var xl = class {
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
  Ie.WorkspaceFeature = xl;
  var wy;
  (function (n) {
    n.push = "push", n.pull = "pull";
  })(wy || (Ie.DiagnosticCollectionSource = wy = {}));
  var ql = class {
    create(e, t) {
      return e !== void 0 ? dn.languages.createDiagnosticCollection(e) : dn.languages.createDiagnosticCollection();
    }
    dispose(e, t) {
      e.dispose();
    }
  };
  Ie.DefaultDiagnosticCollectionProvider = ql;
});
var Py = E(Gr => {
  "use strict";

  Object.defineProperty(Gr, "__esModule", {
    value: !0
  });
  Gr.range = Gr.balanced = void 0;
  var Mw = (n, e, t) => {
    let r = n instanceof RegExp ? Sy(n, t) : n,
      i = e instanceof RegExp ? Sy(e, t) : e,
      s = r !== null && i != null && (0, Gr.range)(r, i, t);
    return s && {
      start: s[0],
      end: s[1],
      pre: t.slice(0, s[0]),
      body: t.slice(s[0] + r.length, s[1]),
      post: t.slice(s[1] + i.length)
    };
  };
  Gr.balanced = Mw;
  var Sy = (n, e) => {
      let t = e.match(n);
      return t ? t[0] : null;
    },
    Iw = (n, e, t) => {
      let r,
        i,
        s,
        o,
        a,
        c = t.indexOf(n),
        u = t.indexOf(e, c + 1),
        f = c;
      if (c >= 0 && u > 0) {
        if (n === e) return [c, u];
        for (r = [], s = t.length; f >= 0 && !a;) {
          if (f === c) r.push(f), c = t.indexOf(n, f + 1);else if (r.length === 1) {
            let p = r.pop();
            p !== void 0 && (a = [p, u]);
          } else i = r.pop(), i !== void 0 && i < s && (s = i, o = u), u = t.indexOf(e, f + 1);
          f = c < u && c >= 0 ? c : u;
        }
        r.length && o !== void 0 && (a = [s, o]);
      }
      return a;
    };
  Gr.range = Iw;
});
var qy = E(Mt => {
  "use strict";

  Object.defineProperty(Mt, "__esModule", {
    value: !0
  });
  Mt.EXPANSION_MAX_REWRITES = Mt.EXPANSION_MAX_DEPTH = Mt.EXPANSION_MAX_LENGTH = Mt.EXPANSION_MAX = void 0;
  Mt.expand = Vw;
  var Ry = Py(),
    Ty = "\0SLASH" + Math.random() + "\0",
    Oy = "\0OPEN" + Math.random() + "\0",
    jl = "\0CLOSE" + Math.random() + "\0",
    Ey = "\0COMMA" + Math.random() + "\0",
    xy = "\0PERIOD" + Math.random() + "\0",
    Nw = new RegExp(Ty, "g"),
    jw = new RegExp(Oy, "g"),
    Fw = new RegExp(jl, "g"),
    Lw = new RegExp(Ey, "g"),
    Aw = new RegExp(xy, "g"),
    kw = /\\\\/g,
    $w = /\\{/g,
    Hw = /\\}/g,
    Uw = /\\,/g,
    Ww = /\\\./g;
  Mt.EXPANSION_MAX = 1e5;
  Mt.EXPANSION_MAX_LENGTH = 4e6;
  Mt.EXPANSION_MAX_DEPTH = 1e3;
  Mt.EXPANSION_MAX_REWRITES = 1e3;
  function Ml(n) {
    return isNaN(n) ? n.charCodeAt(0) : parseInt(n, 10);
  }
  function zw(n) {
    return n.replace(kw, Ty).replace($w, Oy).replace(Hw, jl).replace(Uw, Ey).replace(Ww, xy);
  }
  function Kw(n) {
    return n.replace(Nw, "\\").replace(jw, "{").replace(Fw, "}").replace(Lw, ",").replace(Aw, ".");
  }
  function Il(n, e) {
    for (let t = 0; t < e.length; t++) n.push(e[t]);
  }
  function Bw(n) {
    let e = [],
      t = "";
    for (;;) {
      let r = (0, Ry.balanced)("{", "}", n);
      if (!r) {
        let c = n.split(",");
        return c[0] = t + c[0], Il(e, c), e;
      }
      let {
          pre: i,
          body: s,
          post: o
        } = r,
        a = i.split(",");
      if (a[0] = t + a[0], a[a.length - 1] += "{" + s + "}", !o.length) return Il(e, a), e;
      t = a.pop(), Il(e, a), n = o;
    }
  }
  function Vw(n, e = {}) {
    if (!n) return [];
    let {
      max: t = Mt.EXPANSION_MAX,
      maxLength: r = Mt.EXPANSION_MAX_LENGTH,
      maxDepth: i = Mt.EXPANSION_MAX_DEPTH,
      maxRewrites: s = Mt.EXPANSION_MAX_REWRITES
    } = e;
    return n.slice(0, 2) === "{}" && (n = "\\{\\}" + n.slice(2)), Nl(zw(n), t, r, i, 0, s, !0).map(Kw);
  }
  function Gw(n) {
    return "{" + n + "}";
  }
  function Xw(n) {
    return /^-?0\d/.test(n);
  }
  function Jw(n, e) {
    return n <= e;
  }
  function Qw(n, e) {
    return n >= e;
  }
  function _s(n, e, t, r, i, s) {
    let o = [],
      a = 0;
    for (let c = 0; c < n.length; c++) for (let u = 0; u < t.length; u++) {
      if (o.length >= r) return o;
      let f = n[c] + e + t[u];
      if (!(s && !f)) {
        if (a + f.length > i) return o;
        o.push(f), a += f.length;
      }
    }
    return o;
  }
  function Yw(n, e, t, r) {
    let i = n.split(/\.\./),
      s = [];
    if (i[0] === void 0 || i[1] === void 0) return s;
    let o = Ml(i[0]),
      a = Ml(i[1]),
      c = Math.max(i[0].length, i[1].length),
      u = i.length === 3 && i[2] !== void 0 ? Math.max(Math.abs(Ml(i[2])), 1) : 1,
      f = Jw;
    a < o && (u *= -1, f = Qw);
    let h = i.some(Xw),
      g = 0;
    for (let y = o; f(y, a) && s.length < t; y += u) {
      let _;
      if (e) _ = String.fromCharCode(y), _ === "\\" && (_ = "");else if (_ = String(y), h) {
        let D = c - _.length;
        if (D > 0) {
          let S = new Array(D + 1).join("0");
          y < 0 ? _ = "-" + S + _.slice(1) : _ = S + _;
        }
      }
      if (g + _.length > r) break;
      s.push(_), g += _.length;
    }
    return s;
  }
  function Nl(n, e, t, r, i, s, o) {
    if (i > r) return [n];
    let a = [""],
      c = 0,
      u = !1,
      f = !0;
    for (;;) {
      let p = (0, Ry.balanced)("{", "}", n);
      if (!p) return _s(a, n, [""], e, t, u);
      let h = p.pre;
      if (/\$$/.test(h)) {
        if (a = _s(a, h + "{" + p.body + "}", [""], e, t, u && !p.post.length), f = !1, !p.post.length) break;
        n = p.post;
        continue;
      }
      let g = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(p.body),
        y = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(p.body),
        _ = g || y,
        D = p.body.indexOf(",") >= 0;
      if (!_ && !D) {
        if (c < s && p.post.match(/,(?!,).*\}/)) {
          c++, n = p.pre + "{" + p.body + jl + p.post, o = !0;
          continue;
        }
        return _s(a, h + "{" + p.body + "}" + p.post, [""], e, t, u);
      }
      f && (u = o && !_, f = !1);
      let S;
      if (_) S = Yw(p.body, y, e, t);else {
        let C = Bw(p.body);
        if (C.length === 1 && C[0] !== void 0 && (C = Nl(C[0], e, t, r, i + 1, s, !1).map(Gw), C.length === 1)) {
          if (a = _s(a, h + C[0], [""], e, t, u && !p.post.length), !p.post.length) break;
          n = p.post;
          continue;
        }
        let R = u && !p.post.length && !h;
        for (let F = 0; R && F < a.length; F++) a[F] && (R = !1);
        S = [];
        let A = 0;
        e: for (let F = 0; F < C.length; F++) {
          let ee = Nl(C[F], e, t, r, i + 1, s, !1);
          for (let re = 0; re < ee.length; re++) {
            let ie = ee[re];
            if (!(R && !ie)) {
              if (S.length >= e || A + ie.length > t) break e;
              S.push(ie), A += ie.length;
            }
          }
        }
      }
      if (a = _s(a, h, S, e, t, u && !p.post.length), !p.post.length) break;
      n = p.post;
    }
    return a;
  }
});
var My = E(jo => {
  "use strict";

  Object.defineProperty(jo, "__esModule", {
    value: !0
  });
  jo.assertValidPattern = void 0;
  var Zw = 1024 * 64,
    eD = n => {
      if (typeof n != "string") throw new TypeError("invalid pattern");
      if (n.length > Zw) throw new TypeError("pattern is too long");
    };
  jo.assertValidPattern = eD;
});
var Ny = E(Fo => {
  "use strict";

  Object.defineProperty(Fo, "__esModule", {
    value: !0
  });
  Fo.parseClass = void 0;
  var tD = {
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
    vs = n => n.replace(/[[\]\\-]/g, "\\$&"),
    nD = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    Iy = n => n.join(""),
    rD = (n, e) => {
      let t = e;
      if (n.charAt(t) !== "[") throw new Error("not in a brace expression");
      let r = [],
        i = [],
        s = t + 1,
        o = !1,
        a = !1,
        c = !1,
        u = !1,
        f = t,
        p = "";
      e: for (; s < n.length;) {
        let _ = n.charAt(s);
        if ((_ === "!" || _ === "^") && s === t + 1) {
          u = !0, s++;
          continue;
        }
        if (_ === "]" && o && !c) {
          f = s + 1;
          break;
        }
        if (o = !0, _ === "\\" && !c) {
          c = !0, s++;
          continue;
        }
        if (_ === "[" && !c) {
          for (let [D, [S, C, R]] of Object.entries(tD)) if (n.startsWith(D, s)) {
            if (p) return ["$.", !1, n.length - t, !0];
            s += D.length, R ? i.push(S) : r.push(S), a = a || C;
            continue e;
          }
        }
        if (c = !1, p) {
          _ > p ? r.push(vs(p) + "-" + vs(_)) : _ === p && r.push(vs(_)), p = "", s++;
          continue;
        }
        if (n.startsWith("-]", s + 1)) {
          r.push(vs(_ + "-")), s += 2;
          continue;
        }
        if (n.startsWith("-", s + 1)) {
          p = _, s += 2;
          continue;
        }
        r.push(vs(_)), s++;
      }
      if (f < s) return ["", !1, 0, !1];
      if (!r.length && !i.length) return ["$.", !1, n.length - t, !0];
      if (i.length === 0 && r.length === 1 && /^\\?.$/.test(r[0]) && !u) {
        let _ = r[0].length === 2 ? r[0].slice(-1) : r[0];
        return [nD(_), !1, f - t, !1];
      }
      let h = "[" + (u ? "^" : "") + Iy(r) + "]",
        g = "[" + (u ? "" : "^") + Iy(i) + "]";
      return [r.length && i.length ? "(" + h + "|" + g + ")" : r.length ? h : g, a, f - t, !0];
    };
  Fo.parseClass = rD;
});
var Ao = E(Lo => {
  "use strict";

  Object.defineProperty(Lo, "__esModule", {
    value: !0
  });
  Lo.unescape = void 0;
  var iD = (n, {
    windowsPathsNoEscape: e = !1,
    magicalBraces: t = !0
  } = {}) => t ? e ? n.replace(/\[([^/\\])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^/\\])\]/g, "$1$2").replace(/\\([^/])/g, "$1") : e ? n.replace(/\[([^/\\{}])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^/\\{}])\]/g, "$1$2").replace(/\\([^/{}])/g, "$1");
  Lo.unescape = iD;
});
var Al = E(Uo => {
  "use strict";

  var $t;
  Object.defineProperty(Uo, "__esModule", {
    value: !0
  });
  Uo.AST = void 0;
  var sD = Ny(),
    ko = Ao(),
    oD = new Set(["!", "?", "+", "*", "@"]),
    Fl = n => oD.has(n),
    jy = n => Fl(n.type),
    aD = new Map([["!", ["@"]], ["?", ["?", "@"]], ["@", ["@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@"]]]),
    cD = new Map([["!", ["?"]], ["@", ["?"]], ["+", ["?", "*"]]]),
    uD = new Map([["!", ["?", "@"]], ["?", ["?", "@"]], ["@", ["?", "@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@", "?", "*"]]]),
    Fy = new Map([["!", new Map([["!", "@"]])], ["?", new Map([["*", "*"], ["+", "*"]])], ["@", new Map([["!", "!"], ["?", "?"], ["@", "@"], ["*", "*"], ["+", "+"]])], ["+", new Map([["?", "*"], ["*", "*"]])]]),
    lD = "(?!(?:^|/)\\.\\.?(?:$|/))",
    $o = "(?!\\.)",
    dD = new Set(["[", "."]),
    fD = new Set(["..", "."]),
    hD = new Set("().*{}+?[]^$\\!"),
    pD = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    Ll = "[^/]",
    Ly = Ll + "*?",
    Ay = Ll + "+?",
    gD = 0,
    Ho = class {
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
      id = ++gD;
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
          if (typeof t != "string" && !(t instanceof $t && t.#t === this)) throw new Error("invalid part: " + t);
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
          if (!(r instanceof $t && r.type === "!")) return !1;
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
        let t = new $t(this.type, e);
        for (let r of this.#e) t.copyIn(r);
        return t;
      }
      static #d(e, t, r, i, s) {
        let o = i.maxExtglobRecursion ?? 2,
          a = !1,
          c = !1,
          u = -1,
          f = !1;
        if (t.type === null) {
          let _ = r,
            D = "";
          for (; _ < e.length;) {
            let S = e.charAt(_++);
            if (a || S === "\\") {
              a = !a, D += S;
              continue;
            }
            if (c) {
              _ === u + 1 ? (S === "^" || S === "!") && (f = !0) : S === "]" && !(_ === u + 2 && f) && (c = !1), D += S;
              continue;
            } else if (S === "[") {
              c = !0, u = _, f = !1, D += S;
              continue;
            }
            if (!i.noext && Fl(S) && e.charAt(_) === "(" && s <= o) {
              t.push(D), D = "";
              let R = new $t(S, t);
              _ = $t.#d(e, R, _, i, s + 1), t.push(R);
              continue;
            }
            D += S;
          }
          return t.push(D), _;
        }
        let p = r + 1,
          h = new $t(null, t),
          g = [],
          y = "";
        for (; p < e.length;) {
          let _ = e.charAt(p++);
          if (a || _ === "\\") {
            a = !a, y += _;
            continue;
          }
          if (c) {
            p === u + 1 ? (_ === "^" || _ === "!") && (f = !0) : _ === "]" && !(p === u + 2 && f) && (c = !1), y += _;
            continue;
          } else if (_ === "[") {
            c = !0, u = p, f = !1, y += _;
            continue;
          }
          if (!i.noext && Fl(_) && e.charAt(p) === "(" && (s <= o || t && t.#f(_))) {
            let S = t && t.#f(_) ? 0 : 1;
            h.push(y), y = "";
            let C = new $t(_, h);
            h.push(C), p = $t.#d(e, C, p, i, s + S);
            continue;
          }
          if (_ === "|") {
            h.push(y), y = "", g.push(h), h = new $t(null, t);
            continue;
          }
          if (_ === ")") return y === "" && t.#e.length === 0 && (t.#l = !0), h.push(y), y = "", t.push(...g, h), p;
          y += _;
        }
        return t.type = null, t.#r = void 0, t.#e = [e.substring(r - 1)], p;
      }
      #_(e) {
        return this.#p(e, cD);
      }
      #p(e, t = aD) {
        if (!e || typeof e != "object" || e.type !== null || e.#e.length !== 1 || this.type === null) return !1;
        let r = e.#e[0];
        return !r || typeof r != "object" || r.type === null ? !1 : this.#f(r.type, t);
      }
      #f(e, t = uD) {
        return !!t.get(this.type)?.includes(e);
      }
      #v(e, t) {
        let r = e.#e[0],
          i = new $t(null, r, this.options);
        i.#e.push(""), r.push(i), this.#g(e, t);
      }
      #g(e, t) {
        let r = e.#e[0];
        this.#e.splice(t, 1, ...r.#e);
        for (let i of r.#e) typeof i == "object" && (i.#t = this);
        this.#o = void 0;
      }
      #b(e) {
        return !!Fy.get(this.type)?.has(e);
      }
      #C(e) {
        if (!e || typeof e != "object" || e.type !== null || e.#e.length !== 1 || this.type === null || this.#e.length !== 1) return !1;
        let t = e.#e[0];
        return !t || typeof t != "object" || t.type === null ? !1 : this.#b(t.type);
      }
      #w(e) {
        let t = Fy.get(this.type),
          r = e.#e[0],
          i = t?.get(r.type);
        if (!i) return !1;
        this.#e = r.#e;
        for (let s of this.#e) typeof s == "object" && (s.#t = this);
        this.type = i, this.#o = void 0, this.#l = !1;
      }
      static fromGlob(e, t = {}) {
        let r = new $t(null, void 0, t);
        return $t.#d(e, r, 0, t, 0), r;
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
        if (this.#n === this && (this.#h(), this.#y()), !jy(this)) {
          let c = this.isStart() && this.isEnd() && !this.#e.some(g => typeof g != "string"),
            u = this.#e.map(g => {
              let [y, _, D, S] = typeof g == "string" ? $t.#D(g, this.#r, c) : g.toRegExpSource(e);
              return this.#r = this.#r || D, this.#i = this.#i || S, y;
            }).join(""),
            f = "";
          if (this.isStart() && typeof this.#e[0] == "string" && !(this.#e.length === 1 && fD.has(this.#e[0]))) {
            let y = dD,
              _ = t && y.has(u.charAt(0)) || u.startsWith("\\.") && y.has(u.charAt(2)) || u.startsWith("\\.\\.") && y.has(u.charAt(4)),
              D = !t && !e && y.has(u.charAt(0));
            f = _ ? lD : D ? $o : "";
          }
          let p = "";
          return this.isEnd() && this.#n.#c && this.#t?.type === "!" && (p = "(?:$|\\/)"), [f + u + p, (0, ko.unescape)(u), this.#r = !!this.#r, this.#i];
        }
        let r = this.type === "*" || this.type === "+",
          i = this.type === "!" ? "(?:(?!(?:" : "(?:",
          s = this.#m(t);
        if (this.isStart() && this.isEnd() && !s && this.type !== "!") {
          let c = this.toString(),
            u = this;
          return u.#e = [c], u.type = null, u.#r = void 0, [c, (0, ko.unescape)(this.toString()), !1, !1];
        }
        let o = !r || e || t || !$o ? "" : this.#m(!0);
        o === s && (o = ""), o && (s = `(?:${s})(?:${o})*?`);
        let a = "";
        if (this.type === "!" && this.#l) a = (this.isStart() && !t ? $o : "") + Ay;else {
          let c = this.type === "!" ? "))" + (this.isStart() && !t && !e ? $o : "") + Ly + ")" : this.type === "@" ? ")" : this.type === "?" ? ")?" : this.type === "+" && o ? ")" : this.type === "*" && o ? ")?" : `)${this.type}`;
          a = i + s + c;
        }
        return [a, (0, ko.unescape)(s), this.#r = !!this.#r, this.#i];
      }
      #h() {
        if (jy(this)) {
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
      static #D(e, t, r = !1) {
        let i = !1,
          s = "",
          o = !1,
          a = !1;
        for (let c = 0; c < e.length; c++) {
          let u = e.charAt(c);
          if (i) {
            i = !1, s += (hD.has(u) ? "\\" : "") + u;
            continue;
          }
          if (u === "*") {
            if (a) continue;
            a = !0, s += r && /^[*]+$/.test(e) ? Ay : Ly, t = !0;
            continue;
          } else a = !1;
          if (u === "\\") {
            c === e.length - 1 ? s += "\\\\" : i = !0;
            continue;
          }
          if (u === "[") {
            let [f, p, h, g] = (0, sD.parseClass)(e, c);
            if (h) {
              s += f, o = o || p, c += h - 1, t = t || g;
              continue;
            }
          }
          if (u === "?") {
            s += Ll, t = !0;
            continue;
          }
          s += pD(u);
        }
        return [s, (0, ko.unescape)(e), !!t, o];
      }
    };
  Uo.AST = Ho;
  $t = Ho;
});
var kl = E(Wo => {
  "use strict";

  Object.defineProperty(Wo, "__esModule", {
    value: !0
  });
  Wo.escape = void 0;
  var mD = (n, {
    windowsPathsNoEscape: e = !1,
    magicalBraces: t = !1
  } = {}) => t ? e ? n.replace(/[?*()[\]{}]/g, "[$&]") : n.replace(/[?*()[\]\\{}]/g, "\\$&") : e ? n.replace(/[?*()[\]]/g, "[$&]") : n.replace(/[?*()[\]\\]/g, "\\$&");
  Wo.escape = mD;
});