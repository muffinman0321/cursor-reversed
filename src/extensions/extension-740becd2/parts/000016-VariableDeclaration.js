var yE = y(As => {
  "use strict";

  var TZ = As && As.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    $Z = As && As.__exportStar || function (r, e) {
      for (var t in r) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && TZ(e, r, t);
    };
  Object.defineProperty(As, "__esModule", {
    value: !0
  });
  var kZ = require("events"),
    RZ = Io(),
    MZ = Z1(),
    Cy = wf(),
    rF = tF(),
    nF = If(),
    OZ = eE(),
    NZ = aE(),
    iF = cE(),
    FZ = ["request", "response", "redirect", "uploadProgress", "downloadProgress"];
  function oF(r) {
    let e,
      t,
      n = new kZ.EventEmitter(),
      i = new MZ((s, a, c) => {
        let u = l => {
          let p = new nF.default(void 0, r);
          p.retryCount = l, p._noPipe = !0, c(() => p.destroy()), c.shouldReject = !1, c(() => a(new Cy.CancelError(p))), e = p, p.once("response", async h => {
            var H;
            if (h.retryCount = l, h.request.aborted) return;
            let b;
            try {
              b = await NZ.default(p), h.rawBody = b;
            } catch {
              return;
            }
            if (p._isAboutToError) return;
            let A = ((H = h.headers["content-encoding"]) !== null && H !== void 0 ? H : "").toLowerCase(),
              L = ["gzip", "deflate", "br"].includes(A),
              {
                options: F
              } = p;
            if (L && !F.decompress) h.body = b;else try {
              h.body = rF.default(h, F.responseType, F.parseJson, F.encoding);
            } catch (X) {
              if (h.body = b.toString(), iF.isResponseOk(h)) {
                p._beforeError(X);
                return;
              }
            }
            try {
              for (let [X, B] of F.hooks.afterResponse.entries()) h = await B(h, async V => {
                let N = nF.default.normalizeArguments(void 0, {
                  ...V,
                  retry: {
                    calculateDelay: () => 0
                  },
                  throwHttpErrors: !1,
                  resolveBodyOnly: !1
                }, F);
                N.hooks.afterResponse = N.hooks.afterResponse.slice(0, X);
                for (let ne of N.hooks.beforeRetry) await ne(N);
                let G = oF(N);
                return c(() => {
                  G.catch(() => {}), G.cancel();
                }), G;
              });
            } catch (X) {
              p._beforeError(new Cy.RequestError(X.message, X, p));
              return;
            }
            if (t = h, !iF.isResponseOk(h)) {
              p._beforeError(new Cy.HTTPError(h));
              return;
            }
            p.destroy(), s(p.options.resolveBodyOnly ? h.body : h);
          });
          let d = h => {
            if (i.isCanceled) return;
            let {
              options: H
            } = p;
            if (h instanceof Cy.HTTPError && !H.throwHttpErrors) {
              let {
                response: b
              } = h;
              s(p.options.resolveBodyOnly ? b.body : b);
              return;
            }
            a(h);
          };
          p.once("error", d);
          let f = p.options.body;
          p.once("retry", (h, H) => {
            var b, A;
            if (f === ((b = H.request) === null || b === void 0 ? void 0 : b.options.body) && RZ.default.nodeStream((A = H.request) === null || A === void 0 ? void 0 : A.options.body)) {
              d(H);
              return;
            }
            u(h);
          }), OZ.default(p, n, FZ);
        };
        u(0);
      });
    i.on = (s, a) => (n.on(s, a), i);
    let o = s => {
      let a = (async () => {
        await i;
        let {
          options: c
        } = t.request;
        return rF.default(t, s, c.parseJson, c.encoding);
      })();
      return Object.defineProperties(a, Object.getOwnPropertyDescriptors(i)), a;
    };
    return i.json = () => {
      let {
        headers: s
      } = e.options;
      return !e.writableFinished && s.accept === void 0 && (s.accept = "application/json"), o("json");
    }, i.buffer = () => o("buffer"), i.text = () => o("text"), i;
  }
  As.default = oF;
  $Z(wf(), As);
});
var sF = y(bE => {
  "use strict";

  Object.defineProperty(bE, "__esModule", {
    value: !0
  });
  var BZ = wf();
  function UZ(r, ...e) {
    let t = (async () => {
        if (r instanceof BZ.RequestError) try {
          for (let i of e) if (i) for (let o of i) r = await o(r);
        } catch (i) {
          r = i;
        }
        throw r;
      })(),
      n = () => t;
    return t.json = n, t.text = n, t.buffer = n, t.on = n, t;
  }
  bE.default = UZ;
});
var uF = y(vE => {
  "use strict";

  Object.defineProperty(vE, "__esModule", {
    value: !0
  });
  var aF = Io();
  function cF(r) {
    for (let e of Object.values(r)) (aF.default.plainObject(e) || aF.default.array(e)) && cF(e);
    return Object.freeze(r);
  }
  vE.default = cF;
});
var pF = y(lF => {
  "use strict";

  Object.defineProperty(lF, "__esModule", {
    value: !0
  });
});
var IE = y(In => {
  "use strict";

  var WZ = In && In.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    jZ = In && In.__exportStar || function (r, e) {
      for (var t in r) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && WZ(e, r, t);
    };
  Object.defineProperty(In, "__esModule", {
    value: !0
  });
  In.defaultHandler = void 0;
  var dF = Io(),
    vn = yE(),
    VZ = sF(),
    Dy = If(),
    qZ = uF(),
    GZ = {
      RequestError: vn.RequestError,
      CacheError: vn.CacheError,
      ReadError: vn.ReadError,
      HTTPError: vn.HTTPError,
      MaxRedirectsError: vn.MaxRedirectsError,
      TimeoutError: vn.TimeoutError,
      ParseError: vn.ParseError,
      CancelError: vn.CancelError,
      UnsupportedProtocolError: vn.UnsupportedProtocolError,
      UploadError: vn.UploadError
    },
    KZ = async r => new Promise(e => {
      setTimeout(e, r);
    }),
    {
      normalizeArguments: xy
    } = Dy.default,
    fF = (...r) => {
      let e;
      for (let t of r) e = xy(void 0, t, e);
      return e;
    },
    XZ = r => r.isStream ? new Dy.default(void 0, r) : vn.default(r),
    zZ = r => "defaults" in r && "options" in r.defaults,
    JZ = ["get", "post", "put", "patch", "head", "delete"];
  In.defaultHandler = (r, e) => e(r);
  var hF = (r, e) => {
      if (r) for (let t of r) t(e);
    },
    mF = r => {
      r._rawHandlers = r.handlers, r.handlers = r.handlers.map(n => (i, o) => {
        let s,
          a = n(i, c => (s = o(c), s));
        if (a !== s && !i.isStream && s) {
          let c = a,
            {
              then: u,
              catch: l,
              finally: p
            } = c;
          Object.setPrototypeOf(c, Object.getPrototypeOf(s)), Object.defineProperties(c, Object.getOwnPropertyDescriptors(s)), c.then = u, c.catch = l, c.finally = p;
        }
        return a;
      });
      let e = (n, i = {}, o) => {
        var s, a;
        let c = 0,
          u = l => r.handlers[c++](l, c === r.handlers.length ? XZ : u);
        if (dF.default.plainObject(n)) {
          let l = {
            ...n,
            ...i
          };
          Dy.setNonEnumerableProperties([n, i], l), i = l, n = void 0;
        }
        try {
          let l;
          try {
            hF(r.options.hooks.init, i), hF((s = i.hooks) === null || s === void 0 ? void 0 : s.init, i);
          } catch (d) {
            l = d;
          }
          let p = xy(n, i, o ?? r.options);
          if (p[Dy.kIsNormalizedAlready] = !0, l) throw new vn.RequestError(l.message, l, p);
          return u(p);
        } catch (l) {
          if (i.isStream) throw l;
          return VZ.default(l, r.options.hooks.beforeError, (a = i.hooks) === null || a === void 0 ? void 0 : a.beforeError);
        }
      };
      e.extend = (...n) => {
        let i = [r.options],
          o = [...r._rawHandlers],
          s;
        for (let a of n) zZ(a) ? (i.push(a.defaults.options), o.push(...a.defaults._rawHandlers), s = a.defaults.mutableDefaults) : (i.push(a), "handlers" in a && o.push(...a.handlers), s = a.mutableDefaults);
        return o = o.filter(a => a !== In.defaultHandler), o.length === 0 && o.push(In.defaultHandler), mF({
          options: fF(...i),
          handlers: o,
          mutableDefaults: !!s
        });
      };
      let t = async function* (n, i) {
        let o = xy(n, i, r.options);
        o.resolveBodyOnly = !1;
        let s = o.pagination;
        if (!dF.default.object(s)) throw new TypeError("`options.pagination` must be implemented");
        let a = [],
          {
            countLimit: c
          } = s,
          u = 0;
        for (; u < s.requestLimit;) {
          u !== 0 && (await KZ(s.backoff));
          let l = await e(void 0, void 0, o),
            p = await s.transform(l),
            d = [];
          for (let h of p) if (s.filter(h, a, d) && (!s.shouldContinue(h, a, d) || (yield h, s.stackAllItems && a.push(h), d.push(h), --c <= 0))) return;
          let f = s.paginate(l, a, d);
          if (f === !1) return;
          f === l.request.options ? o = l.request.options : f !== void 0 && (o = xy(void 0, f, o)), u++;
        }
      };
      e.paginate = t, e.paginate.all = async (n, i) => {
        let o = [];
        for await (let s of t(n, i)) o.push(s);
        return o;
      }, e.paginate.each = t, e.stream = (n, i) => e(n, {
        ...i,
        isStream: !0
      });
      for (let n of JZ) e[n] = (i, o) => e(i, {
        ...o,
        method: n
      }), e.stream[n] = (i, o) => e(i, {
        ...o,
        method: n,
        isStream: !0
      });
      return Object.assign(e, GZ), Object.defineProperty(e, "defaults", {
        value: r.mutableDefaults ? r : qZ.default(r),
        writable: r.mutableDefaults,
        configurable: r.mutableDefaults,
        enumerable: !0
      }), e.mergeOptions = fF, e;
    };
  In.default = mF;
  jZ(pF(), In);
});
var yF = y((wo, Ly) => {
  "use strict";

  var YZ = wo && wo.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    HF = wo && wo.__exportStar || function (r, e) {
      for (var t in r) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && YZ(e, r, t);
    };
  Object.defineProperty(wo, "__esModule", {
    value: !0
  });
  var QZ = require("url"),
    gF = IE(),
    ZZ = {
      options: {
        method: "GET",
        retry: {
          limit: 2,
          methods: ["GET", "PUT", "HEAD", "DELETE", "OPTIONS", "TRACE"],
          statusCodes: [408, 413, 429, 500, 502, 503, 504, 521, 522, 524],
          errorCodes: ["ETIMEDOUT", "ECONNRESET", "EADDRINUSE", "ECONNREFUSED", "EPIPE", "ENOTFOUND", "ENETUNREACH", "EAI_AGAIN"],
          maxRetryAfter: void 0,
          calculateDelay: ({
            computedValue: r
          }) => r
        },
        timeout: {},
        headers: {
          "user-agent": "got (https://github.com/sindresorhus/got)"
        },
        hooks: {
          init: [],
          beforeRequest: [],
          beforeRedirect: [],
          beforeRetry: [],
          beforeError: [],
          afterResponse: []
        },
        cache: void 0,
        dnsCache: void 0,
        decompress: !0,
        throwHttpErrors: !0,
        followRedirect: !0,
        isStream: !1,
        responseType: "text",
        resolveBodyOnly: !1,
        maxRedirects: 10,
        prefixUrl: "",
        methodRewriting: !0,
        ignoreInvalidCookies: !1,
        context: {},
        http2: !1,
        allowGetBody: !1,
        https: void 0,
        pagination: {
          transform: r => r.request.options.responseType === "json" ? r.body : JSON.parse(r.body),
          paginate: r => {
            if (!Reflect.has(r.headers, "link")) return !1;
            let e = r.headers.link.split(","),
              t;
            for (let n of e) {
              let i = n.split(";");
              if (i[1].includes("next")) {
                t = i[0].trimStart().trim(), t = t.slice(1, -1);
                break;
              }
            }
            return t ? {
              url: new QZ.URL(t)
            } : !1;
          },
          filter: () => !0,
          shouldContinue: () => !0,
          countLimit: 1 / 0,
          backoff: 0,
          requestLimit: 1e4,
          stackAllItems: !0
        },
        parseJson: r => JSON.parse(r),
        stringifyJson: r => JSON.stringify(r),
        cacheOptions: {}
      },
      handlers: [gF.defaultHandler],
      mutableDefaults: !1
    },
    wE = gF.default(ZZ);
  wo.default = wE;
  Ly.exports = wE;
  Ly.exports.default = wE;
  Ly.exports.__esModule = !0;
  HF(IE(), wo);
  HF(yE(), wo);
});
async function AE() {
  if (CF.default.platform !== "darwin") throw new Error("macOS only");
  let {
    stdout: r
  } = await nee("defaults", ["read", "com.apple.LaunchServices/com.apple.launchservices.secure", "LSHandlers"]);
  return /LSHandlerRoleAll = "(?!-)(?<id>[^"]+?)";\s+?LSHandlerURLScheme = (?:http|https);/.exec(r)?.groups.id ?? "com.apple.Safari";
}
var PF,
  CF,
  xF,
  nee,
  DF = Cc(() => {
    PF = require("node:util"), CF = g(require("node:process"), 1), xF = require("node:child_process"), nee = (0, PF.promisify)(xF.execFile);
  });
async function $F(r, {
  humanReadableOutput: e = !0
} = {}) {
  if (LF.default.platform !== "darwin") throw new Error("macOS only");
  let t = e ? [] : ["-ss"],
    {
      stdout: n
    } = await iee("osascript", ["-e", r, t]);
  return n.trim();
}
var LF,
  TF,
  _E,
  iee,
  kF = Cc(() => {
    LF = g(require("node:process"), 1), TF = require("node:util"), _E = require("node:child_process"), iee = (0, TF.promisify)(_E.execFile);
  });
async function SE(r) {
  return $F(`tell application "Finder" to set app_path to application file id "${r}" as string
tell application "System Events" to get value of property list item "CFBundleName" of property list file (app_path & ":Contents:Info.plist")`);
}
var RF = Cc(() => {
  kF();
});
async function EE(r = oee) {
  let {
      stdout: e
    } = await r("reg", ["QUERY", " HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\Shell\\Associations\\UrlAssociations\\http\\UserChoice", "/v", "ProgId"]),
    t = /ProgId\s*REG_SZ\s*(?<id>\S+)/.exec(e);
  if (!t) throw new $y(`Cannot find Windows browser in stdout: ${JSON.stringify(e)}`);
  let {
      id: n
    } = t.groups,
    i = see[n];
  if (!i) throw new $y(`Unknown browser ID: ${n}`);
  return i;
}
var MF,
  OF,
  oee,
  see,
  $y,
  NF = Cc(() => {
    MF = require("node:util"), OF = require("node:child_process"), oee = (0, MF.promisify)(OF.execFile), see = {
      AppXq0fevzme2pys62n3e0fbqa7peapykr8v: {
        name: "Edge",
        id: "com.microsoft.edge.old"
      },
      MSEdgeDHTML: {
        name: "Edge",
        id: "com.microsoft.edge"
      },
      MSEdgeHTM: {
        name: "Edge",
        id: "com.microsoft.edge"
      },
      "IE.HTTP": {
        name: "Internet Explorer",
        id: "com.microsoft.ie"
      },
      FirefoxURL: {
        name: "Firefox",
        id: "org.mozilla.firefox"
      },
      ChromeHTML: {
        name: "Chrome",
        id: "com.google.chrome"
      },
      BraveHTML: {
        name: "Brave",
        id: "com.brave.Browser"
      },
      BraveBHTML: {
        name: "Brave Beta",
        id: "com.brave.Browser.beta"
      },
      BraveSSHTM: {
        name: "Brave Nightly",
        id: "com.brave.Browser.nightly"
      }
    }, $y = class extends Error {};
  });
var WF = {};
$P(WF, {
  default: () => UF
});
async function UF() {
  if (ky.default.platform === "darwin") {
    let r = await AE();
    return {
      name: await SE(r),
      id: r
    };
  }
  if (ky.default.platform === "linux") {
    let {
        stdout: r
      } = await aee("xdg-mime", ["query", "default", "x-scheme-handler/http"]),
      e = r.trim();
    return {
      name: cee(e.replace(/.desktop$/, "").replace("-", " ")),
      id: e
    };
  }
  if (ky.default.platform === "win32") return EE();
  throw new Error("Only macOS, Linux, and Windows are supported");
}
var FF,
  ky,
  BF,
  aee,
  cee,
  jF = Cc(() => {
    FF = require("node:util"), ky = g(require("node:process"), 1), BF = require("node:child_process");
    DF();
    RF();
    NF();
    aee = (0, FF.promisify)(BF.execFile), cee = r => r.toLowerCase().replaceAll(/(?:^|\s|-)\S/g, e => e.toUpperCase());
  });
var XF = y((lIe, KF) => {
  "use strict";

  function lee(r) {
    var e = new r(),
      t = e;
    function n() {
      var o = e;
      return o.next ? e = o.next : (e = new r(), t = e), o.next = null, o;
    }
    function i(o) {
      t.next = o, t = o;
    }
    return {
      get: n,
      release: i
    };
  }
  KF.exports = lee;
});
var JF = y((pIe, CE) => {
  "use strict";

  var pee = XF();
  function zF(r, e, t) {
    if (typeof r == "function" && (t = e, e = r, r = null), t < 1) throw new Error("fastqueue concurrency must be greater than 1");
    var n = pee(dee),
      i = null,
      o = null,
      s = 0,
      a = null,
      c = {
        push: H,
        drain: _n,
        saturated: _n,
        pause: l,
        paused: !1,
        concurrency: t,
        running: u,
        resume: f,
        idle: h,
        length: p,
        getQueue: d,
        unshift: b,
        empty: _n,
        kill: L,
        killAndDrain: F,
        error: X
      };
    return c;
    function u() {
      return s;
    }
    function l() {
      c.paused = !0;
    }
    function p() {
      for (var B = i, V = 0; B;) B = B.next, V++;
      return V;
    }
    function d() {
      for (var B = i, V = []; B;) V.push(B.value), B = B.next;
      return V;
    }
    function f() {
      if (c.paused) {
        c.paused = !1;
        for (var B = 0; B < c.concurrency; B++) s++, A();
      }
    }
    function h() {
      return s === 0 && c.length() === 0;
    }
    function H(B, V) {
      var N = n.get();
      N.context = r, N.release = A, N.value = B, N.callback = V || _n, N.errorHandler = a, s === c.concurrency || c.paused ? o ? (o.next = N, o = N) : (i = N, o = N, c.saturated()) : (s++, e.call(r, N.value, N.worked));
    }
    function b(B, V) {
      var N = n.get();
      N.context = r, N.release = A, N.value = B, N.callback = V || _n, s === c.concurrency || c.paused ? i ? (N.next = i, i = N) : (i = N, o = N, c.saturated()) : (s++, e.call(r, N.value, N.worked));
    }
    function A(B) {
      B && n.release(B);
      var V = i;
      V ? c.paused ? s-- : (o === i && (o = null), i = V.next, V.next = null, e.call(r, V.value, V.worked), o === null && c.empty()) : --s === 0 && c.drain();
    }
    function L() {
      i = null, o = null, c.drain = _n;
    }
    function F() {
      i = null, o = null, c.drain(), c.drain = _n;
    }
    function X(B) {
      a = B;
    }
  }
  function _n() {}
  function dee() {
    this.value = null, this.callback = _n, this.next = null, this.release = _n, this.context = null, this.errorHandler = null;
    var r = this;
    this.worked = function (t, n) {
      var i = r.callback,
        o = r.errorHandler,
        s = r.value;
      r.value = null, r.callback = _n, r.errorHandler && o(t, s), i.call(r.context, t, n), r.release(r);
    };
  }
  function fee(r, e, t) {
    typeof r == "function" && (t = e, e = r, r = null);
    function n(l, p) {
      e.call(this, l).then(function (d) {
        p(null, d);
      }, p);
    }
    var i = zF(r, n, t),
      o = i.push,
      s = i.unshift;
    return i.push = a, i.unshift = c, i.drained = u, i;
    function a(l) {
      var p = new Promise(function (d, f) {
        o(l, function (h, H) {
          if (h) {
            f(h);
            return;
          }
          d(H);
        });
      });
      return p.catch(_n), p;
    }
    function c(l) {
      var p = new Promise(function (d, f) {
        s(l, function (h, H) {
          if (h) {
            f(h);
            return;
          }
          d(H);
        });
      });
      return p.catch(_n), p;
    }
    function u() {
      if (i.idle()) return new Promise(function (d) {
        d();
      });
      var l = i.drain,
        p = new Promise(function (d) {
          i.drain = function () {
            l(), d();
          };
        });
      return p;
    }
  }
  CE.exports = zF;
  CE.exports.promise = fee;
});
var xE = y((dIe, YF) => {
  YF.exports = function (r, e) {
    if (typeof r != "string") throw new TypeError("expected path to be a string");
    if (r === "\\" || r === "/") return "/";
    var t = r.length;
    if (t <= 1) return r;
    var n = "";
    if (t > 4 && r[3] === "\\") {
      var i = r[2];
      (i === "?" || i === ".") && r.slice(0, 2) === "\\\\" && (r = r.slice(2), n = "//");
    }
    var o = r.split(/[/\\]+/);
    return e !== !1 && o[o.length - 1] === "" && o.pop(), n + o.join("/");
  };
});
var nB = y((tB, rB) => {
  "use strict";

  Object.defineProperty(tB, "__esModule", {
    value: !0
  });
  var eB = KA(),
    hee = xE(),
    QF = "!",
    mee = {
      returnIndex: !1
    },
    Hee = r => Array.isArray(r) ? r : [r],
    gee = (r, e) => {
      if (typeof r == "function") return r;
      if (typeof r == "string") {
        let t = eB(r, e);
        return n => r === n || t(n);
      }
      return r instanceof RegExp ? t => r.test(t) : t => !1;
    },
    ZF = (r, e, t, n) => {
      let i = Array.isArray(t),
        o = i ? t[0] : t;
      if (!i && typeof o != "string") throw new TypeError("anymatch: second argument must be a string: got " + Object.prototype.toString.call(o));
      let s = hee(o, !1);
      for (let c = 0; c < e.length; c++) {
        let u = e[c];
        if (u(s)) return n ? -1 : !1;
      }
      let a = i && [s].concat(t.slice(1));
      for (let c = 0; c < r.length; c++) {
        let u = r[c];
        if (i ? u(...a) : u(s)) return n ? c : !0;
      }
      return n ? -1 : !1;
    },
    DE = (r, e, t = mee) => {
      if (r == null) throw new TypeError("anymatch: specify first argument");
      let n = typeof t == "boolean" ? {
          returnIndex: t
        } : t,
        i = n.returnIndex || !1,
        o = Hee(r),
        s = o.filter(c => typeof c == "string" && c.charAt(0) === QF).map(c => c.slice(1)).map(c => eB(c, n)),
        a = o.filter(c => typeof c != "string" || typeof c == "string" && c.charAt(0) !== QF).map(c => gee(c, n));
      return e == null ? (c, u = !1) => ZF(a, s, c, typeof u == "boolean" ? u : !1) : ZF(a, s, e, i);
    };
  DE.default = DE;
  rB.exports = DE;
});
var oB = y((fIe, iB) => {
  iB.exports = typeof queueMicrotask == "function" ? queueMicrotask : r => Promise.resolve().then(r);
});
var aB = y((hIe, sB) => {
  sB.exports = typeof process < "u" && typeof process.nextTick == "function" ? process.nextTick.bind(process) : oB();
});
var uB = y((HIe, cB) => {
  cB.exports = class {
    constructor(e) {
      if (!(e > 0) || e - 1 & e) throw new Error("Max size for a FixedFIFO should be a power of two");
      this.buffer = new Array(e), this.mask = e - 1, this.top = 0, this.btm = 0, this.next = null;
    }
    clear() {
      this.top = this.btm = 0, this.next = null, this.buffer.fill(void 0);
    }
    push(e) {
      return this.buffer[this.top] !== void 0 ? !1 : (this.buffer[this.top] = e, this.top = this.top + 1 & this.mask, !0);
    }
    shift() {
      let e = this.buffer[this.btm];
      if (e !== void 0) return this.buffer[this.btm] = void 0, this.btm = this.btm + 1 & this.mask, e;
    }
    peek() {
      return this.buffer[this.btm];
    }
    isEmpty() {
      return this.buffer[this.btm] === void 0;
    }
  };
});
var dB = y((yIe, pB) => {
  var lB = uB();
  pB.exports = class {
    constructor(e) {
      this.hwm = e || 16, this.head = new lB(this.hwm), this.tail = this.head, this.length = 0;
    }
    clear() {
      this.head = this.tail, this.head.clear(), this.length = 0;
    }
    push(e) {
      if (this.length++, !this.head.push(e)) {
        let t = this.head;
        this.head = t.next = new lB(2 * this.head.buffer.length), this.head.push(e);
      }
    }
    shift() {
      this.length !== 0 && this.length--;
      let e = this.tail.shift();
      if (e === void 0 && this.tail.next) {
        let t = this.tail.next;
        return this.tail.next = null, this.tail = t, this.tail.shift();
      }
      return e;
    }
    peek() {
      let e = this.tail.peek();
      return e === void 0 && this.tail.next ? this.tail.next.peek() : e;
    }
    isEmpty() {
      return this.length === 0;
    }
  };
});