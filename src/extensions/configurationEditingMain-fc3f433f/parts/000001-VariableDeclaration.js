var tt = Object.create;
var Z = Object.defineProperty;
var st = Object.getOwnPropertyDescriptor;
var ot = Object.getOwnPropertyNames;
var nt = Object.getPrototypeOf,
  it = Object.prototype.hasOwnProperty;
var b = (e, r) => () => (e && (r = e(e = 0)), r);
var le = (e, r) => () => (r || e((r = {
    exports: {}
  }).exports, r), r.exports),
  Ie = (e, r) => {
    for (var s in r) Z(e, s, {
      get: r[s],
      enumerable: !0
    });
  },
  xe = (e, r, s, t) => {
    if (r && typeof r == "object" || typeof r == "function") for (let o of ot(r)) !it.call(e, o) && o !== s && Z(e, o, {
      get: () => r[o],
      enumerable: !(t = st(r, o)) || t.enumerable
    });
    return e;
  };
var I = (e, r, s) => (s = e != null ? tt(nt(e)) : {}, xe(r || !e || !e.__esModule ? Z(s, "default", {
    value: e,
    enumerable: !0
  }) : s, e)),
  at = e => xe(Z({}, "__esModule", {
    value: !0
  }), e);
var Ke = le(N => {
  "use strict";

  var qs = require("net"),
    ht = require("tls"),
    ue = require("http"),
    We = require("https"),
    bt = require("events"),
    Ns = require("assert"),
    wt = require("util");
  N.httpOverHttp = _t;
  N.httpsOverHttp = vt;
  N.httpOverHttps = kt;
  N.httpsOverHttps = yt;
  function _t(e) {
    var r = new P(e);
    return r.request = ue.request, r;
  }
  function vt(e) {
    var r = new P(e);
    return r.request = ue.request, r.createSocket = Me, r.defaultPort = 443, r;
  }
  function kt(e) {
    var r = new P(e);
    return r.request = We.request, r;
  }
  function yt(e) {
    var r = new P(e);
    return r.request = We.request, r.createSocket = Me, r.defaultPort = 443, r;
  }
  function P(e) {
    var r = this;
    r.options = e || {}, r.proxyOptions = r.options.proxy || {}, r.maxSockets = r.options.maxSockets || ue.Agent.defaultMaxSockets, r.requests = [], r.sockets = [], r.on("free", function (t, o, n, i) {
      for (var a = ze(o, n, i), c = 0, l = r.requests.length; c < l; ++c) {
        var u = r.requests[c];
        if (u.host === a.host && u.port === a.port) {
          r.requests.splice(c, 1), u.request.onSocket(t);
          return;
        }
      }
      t.destroy(), r.removeSocket(t);
    });
  }
  wt.inherits(P, bt.EventEmitter);
  P.prototype.addRequest = function (r, s, t, o) {
    var n = this,
      i = ge({
        request: r
      }, n.options, ze(s, t, o));
    if (n.sockets.length >= this.maxSockets) {
      n.requests.push(i);
      return;
    }
    n.createSocket(i, function (a) {
      a.on("free", c), a.on("close", l), a.on("agentRemove", l), r.onSocket(a);
      function c() {
        n.emit("free", a, i);
      }
      function l(u) {
        n.removeSocket(a), a.removeListener("free", c), a.removeListener("close", l), a.removeListener("agentRemove", l);
      }
    });
  };
  P.prototype.createSocket = function (r, s) {
    var t = this,
      o = {};
    t.sockets.push(o);
    var n = ge({}, t.proxyOptions, {
      method: "CONNECT",
      path: r.host + ":" + r.port,
      agent: !1,
      headers: {
        host: r.host + ":" + r.port
      }
    });
    r.localAddress && (n.localAddress = r.localAddress), n.proxyAuth && (n.headers = n.headers || {}, n.headers["Proxy-Authorization"] = "Basic " + new Buffer(n.proxyAuth).toString("base64")), S("making CONNECT request");
    var i = t.request(n);
    i.useChunkedEncodingByDefault = !1, i.once("response", a), i.once("upgrade", c), i.once("connect", l), i.once("error", u), i.end();
    function a(p) {
      p.upgrade = !0;
    }
    function c(p, T, k) {
      process.nextTick(function () {
        l(p, T, k);
      });
    }
    function l(p, T, k) {
      if (i.removeAllListeners(), T.removeAllListeners(), p.statusCode !== 200) {
        S("tunneling socket could not be established, statusCode=%d", p.statusCode), T.destroy();
        var y = new Error("tunneling socket could not be established, statusCode=" + p.statusCode);
        y.code = "ECONNRESET", r.request.emit("error", y), t.removeSocket(o);
        return;
      }
      if (k.length > 0) {
        S("got illegal response body from proxy"), T.destroy();
        var y = new Error("got illegal response body from proxy");
        y.code = "ECONNRESET", r.request.emit("error", y), t.removeSocket(o);
        return;
      }
      return S("tunneling connection has established"), t.sockets[t.sockets.indexOf(o)] = T, s(T);
    }
    function u(p) {
      i.removeAllListeners(), S(`tunneling socket could not be established, cause=%s
`, p.message, p.stack);
      var T = new Error("tunneling socket could not be established, cause=" + p.message);
      T.code = "ECONNRESET", r.request.emit("error", T), t.removeSocket(o);
    }
  };
  P.prototype.removeSocket = function (r) {
    var s = this.sockets.indexOf(r);
    if (s !== -1) {
      this.sockets.splice(s, 1);
      var t = this.requests.shift();
      t && this.createSocket(t, function (o) {
        t.request.onSocket(o);
      });
    }
  };
  function Me(e, r) {
    var s = this;
    P.prototype.createSocket.call(s, e, function (t) {
      var o = e.request.getHeader("host"),
        n = ge({}, s.options, {
          socket: t,
          servername: o ? o.replace(/:.*$/, "") : e.host
        }),
        i = ht.connect(0, n);
      s.sockets[s.sockets.indexOf(t)] = i, r(i);
    });
  }
  function ze(e, r, s) {
    return typeof e == "string" ? {
      host: e,
      port: r,
      localAddress: s
    } : e;
  }
  function ge(e) {
    for (var r = 1, s = arguments.length; r < s; ++r) {
      var t = arguments[r];
      if (typeof t == "object") for (var o = Object.keys(t), n = 0, i = o.length; n < i; ++n) {
        var a = o[n];
        t[a] !== void 0 && (e[a] = t[a]);
      }
    }
    return e;
  }
  var S;
  process.env.NODE_DEBUG && /\btunnel\b/.test(process.env.NODE_DEBUG) ? S = function () {
    var e = Array.prototype.slice.call(arguments);
    typeof e[0] == "string" ? e[0] = "TUNNEL: " + e[0] : e.unshift("TUNNEL:"), console.error.apply(console, e);
  } : S = function () {};
  N.debug = S;
});
var Ze = le(($s, Je) => {
  Je.exports = Ke();
});
function R() {
  return typeof navigator == "object" && "userAgent" in navigator ? navigator.userAgent : typeof process == "object" && process.version !== void 0 ? `Node.js/${process.version.substr(1)} (${process.platform}; ${process.arch})` : "<environment undetectable>";
}
var W = b(() => {});
function re(e, r, s, t) {
  if (typeof s != "function") throw new Error("method for before hook must be a function");
  return t || (t = {}), Array.isArray(r) ? r.reverse().reduce((o, n) => re.bind(null, e, n, o, t), s)() : Promise.resolve().then(() => e.registry[r] ? e.registry[r].reduce((o, n) => n.hook.bind(null, o, t), s)() : s(t));
}
var er = b(() => {});
function rr(e, r, s, t) {
  let o = t;
  e.registry[s] || (e.registry[s] = []), r === "before" && (t = (n, i) => Promise.resolve().then(o.bind(null, i)).then(n.bind(null, i))), r === "after" && (t = (n, i) => {
    let a;
    return Promise.resolve().then(n.bind(null, i)).then(c => (a = c, o(a, i))).then(() => a);
  }), r === "error" && (t = (n, i) => Promise.resolve().then(n.bind(null, i)).catch(a => o(a, i))), e.registry[s].push({
    hook: t,
    orig: o
  });
}
var tr = b(() => {});
function sr(e, r, s) {
  if (!e.registry[r]) return;
  let t = e.registry[r].map(o => o.orig).indexOf(s);
  t !== -1 && e.registry[r].splice(t, 1);
}
var or = b(() => {});
function ar(e, r, s) {
  let t = ir(sr, null).apply(null, s ? [r, s] : [r]);
  e.api = {
    remove: t
  }, e.remove = t, ["before", "error", "after", "wrap"].forEach(o => {
    let n = s ? [r, o, s] : [r, o];
    e[o] = e.api[o] = ir(rr, null).apply(null, n);
  });
}
function Pt() {
  let e = Symbol("Singular"),
    r = {
      registry: {}
    },
    s = re.bind(null, r, e);
  return ar(s, r, e), s;
}
function Ot() {
  let e = {
      registry: {}
    },
    r = re.bind(null, e);
  return ar(r, e), r;
}
var nr,
  ir,
  cr,
  lr = b(() => {
    er();
    tr();
    or();
    nr = Function.bind, ir = nr.bind(nr);
    cr = {
      Singular: Pt,
      Collection: Ot
    };
  });
function Ft(e) {
  return e ? Object.keys(e).reduce((r, s) => (r[s.toLowerCase()] = e[s], r), {}) : {};
}
function Ut(e) {
  if (typeof e != "object" || e === null || Object.prototype.toString.call(e) !== "[object Object]") return !1;
  let r = Object.getPrototypeOf(e);
  if (r === null) return !0;
  let s = Object.prototype.hasOwnProperty.call(r, "constructor") && r.constructor;
  return typeof s == "function" && s instanceof s && Function.prototype.call(s) === Function.prototype.call(e);
}
function gr(e, r) {
  let s = Object.assign({}, e);
  return Object.keys(r).forEach(t => {
    Ut(r[t]) ? t in e ? s[t] = gr(e[t], r[t]) : Object.assign(s, {
      [t]: r[t]
    }) : Object.assign(s, {
      [t]: r[t]
    });
  }), s;
}
function pr(e) {
  for (let r in e) e[r] === void 0 && delete e[r];
  return e;
}
function Te(e, r, s) {
  if (typeof r == "string") {
    let [o, n] = r.split(" ");
    s = Object.assign(n ? {
      method: o,
      url: n
    } : {
      url: o
    }, s);
  } else s = Object.assign({}, r);
  s.headers = Ft(s.headers), pr(s), pr(s.headers);
  let t = gr(e || {}, s);
  return s.url === "/graphql" && (e && e.mediaType.previews?.length && (t.mediaType.previews = e.mediaType.previews.filter(o => !t.mediaType.previews.includes(o)).concat(t.mediaType.previews)), t.mediaType.previews = (t.mediaType.previews || []).map(o => o.replace(/-preview/, ""))), t;
}
function Lt(e, r) {
  let s = /\?/.test(e) ? "&" : "?",
    t = Object.keys(r);
  return t.length === 0 ? e : e + s + t.map(o => o === "q" ? "q=" + r.q.split("+").map(encodeURIComponent).join("+") : `${o}=${encodeURIComponent(r[o])}`).join("&");
}
function It(e) {
  return e.replace(/(?:^\W+)|(?:(?<!\W)\W+$)/g, "").split(/,/);
}
function xt(e) {
  let r = e.match(Dt);
  return r ? r.map(It).reduce((s, t) => s.concat(t), []) : [];
}
function ur(e, r) {
  let s = {
    __proto__: null
  };
  for (let t of Object.keys(e)) r.indexOf(t) === -1 && (s[t] = e[t]);
  return s;
}
function dr(e) {
  return e.split(/(%[0-9A-Fa-f]{2})/g).map(function (r) {
    return /%[0-9A-Fa-f]/.test(r) || (r = encodeURI(r).replace(/%5B/g, "[").replace(/%5D/g, "]")), r;
  }).join("");
}
function $(e) {
  return encodeURIComponent(e).replace(/[!'()*]/g, function (r) {
    return "%" + r.charCodeAt(0).toString(16).toUpperCase();
  });
}
function M(e, r, s) {
  return r = e === "+" || e === "#" ? dr(r) : $(r), s ? $(s) + "=" + r : r;
}
function B(e) {
  return e != null;
}
function fe(e) {
  return e === ";" || e === "&" || e === "?";
}
function jt(e, r, s, t) {
  var o = e[s],
    n = [];
  if (B(o) && o !== "") {
    if (typeof o == "string" || typeof o == "number" || typeof o == "boolean") o = o.toString(), t && t !== "*" && (o = o.substring(0, parseInt(t, 10))), n.push(M(r, o, fe(r) ? s : ""));else if (t === "*") Array.isArray(o) ? o.filter(B).forEach(function (i) {
      n.push(M(r, i, fe(r) ? s : ""));
    }) : Object.keys(o).forEach(function (i) {
      B(o[i]) && n.push(M(r, o[i], i));
    });else {
      let i = [];
      Array.isArray(o) ? o.filter(B).forEach(function (a) {
        i.push(M(r, a));
      }) : Object.keys(o).forEach(function (a) {
        B(o[a]) && (i.push($(a)), i.push(M(r, o[a].toString())));
      }), fe(r) ? n.push($(s) + "=" + i.join(",")) : i.length !== 0 && n.push(i.join(","));
    }
  } else r === ";" ? B(o) && n.push($(s)) : o === "" && (r === "&" || r === "?") ? n.push($(s) + "=") : o === "" && n.push("");
  return n;
}
function Ct(e) {
  return {
    expand: qt.bind(null, e)
  };
}
function qt(e, r) {
  var s = ["+", "#", ".", "/", ";", "?", "&"];
  return e = e.replace(/\{([^\{\}]+)\}|([^\{\}]+)/g, function (t, o, n) {
    if (o) {
      let a = "",
        c = [];
      if (s.indexOf(o.charAt(0)) !== -1 && (a = o.charAt(0), o = o.substr(1)), o.split(/,/g).forEach(function (l) {
        var u = /([^:\*]*)(?::(\d+)|(\*))?/.exec(l);
        c.push(jt(r, a, u[1], u[2] || u[3]));
      }), a && a !== "+") {
        var i = ",";
        return a === "?" ? i = "&" : a !== "#" && (i = a), (c.length !== 0 ? a : "") + c.join(i);
      } else return c.join(",");
    } else return dr(n);
  }), e === "/" ? e : e.replace(/\/$/, "");
}
function mr(e) {
  let r = e.method.toUpperCase(),
    s = (e.url || "/").replace(/:([a-z]\w+)/g, "{$1}"),
    t = Object.assign({}, e.headers),
    o,
    n = ur(e, ["method", "baseUrl", "url", "headers", "request", "mediaType"]),
    i = xt(s);
  s = Ct(s).expand(n), /^http/.test(s) || (s = e.baseUrl + s);
  let a = Object.keys(e).filter(u => i.includes(u)).concat("baseUrl"),
    c = ur(n, a);
  if (!/application\/octet-stream/i.test(t.accept) && (e.mediaType.format && (t.accept = t.accept.split(/,/).map(u => u.replace(/application\/vnd(\.\w+)(\.v3)?(\.\w+)?(\+json)?$/, `application/vnd$1$2.${e.mediaType.format}`)).join(",")), s.endsWith("/graphql") && e.mediaType.previews?.length)) {
    let u = t.accept.match(/(?<![\w-])[\w-]+(?=-preview)/g) || [];
    t.accept = u.concat(e.mediaType.previews).map(p => {
      let T = e.mediaType.format ? `.${e.mediaType.format}` : "+json";
      return `application/vnd.github.${p}-preview${T}`;
    }).join(",");
  }
  return ["GET", "HEAD"].includes(r) ? s = Lt(s, c) : "data" in c ? o = c.data : Object.keys(c).length && (o = c), !t["content-type"] && typeof o < "u" && (t["content-type"] = "application/json; charset=utf-8"), ["PATCH", "PUT"].includes(r) && typeof o > "u" && (o = ""), Object.assign({
    method: r,
    url: s,
    headers: t
  }, typeof o < "u" ? {
    body: o
  } : null, e.request ? {
    request: e.request
  } : null);
}
function Nt(e, r, s) {
  return mr(Te(e, r, s));
}
function fr(e, r) {
  let s = Te(e, r),
    t = Nt.bind(null, s);
  return Object.assign(t, {
    DEFAULTS: s,
    defaults: fr.bind(null, s),
    merge: Te.bind(null, s),
    parse: mr
  });
}
var At,
  St,
  Rt,
  Dt,
  Tr,
  Er = b(() => {
    W();
    At = "0.0.0-development", St = `octokit-endpoint.js/${At} ${R()}`, Rt = {
      method: "GET",
      baseUrl: "https://api.github.com",
      headers: {
        accept: "application/vnd.github.v3+json",
        "user-agent": St
      },
      mediaType: {
        format: ""
      }
    };
    Dt = /\{[^{}}]+\}/g;
    Tr = fr(null, Rt);
  });
var _r = le((eo, z) => {
  "use strict";

  var oe = function () {};
  oe.prototype = Object.create(null);
  var te = /; *([!#$%&'*+.^\w`|~-]+)=("(?:[\v\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\v\u0020-\u00ff])*"|[!#$%&'*+.^\w`|~-]+) */gu,
    se = /\\([\v\u0020-\u00ff])/gu,
    hr = /^[!#$%&'*+.^\w|~-]+\/[!#$%&'*+.^\w|~-]+$/u,
    U = {
      type: "",
      parameters: new oe()
    };
  Object.freeze(U.parameters);
  Object.freeze(U);
  function br(e) {
    if (typeof e != "string") throw new TypeError("argument header is required and must be a string");
    let r = e.indexOf(";"),
      s = r !== -1 ? e.slice(0, r).trim() : e.trim();
    if (hr.test(s) === !1) throw new TypeError("invalid media type");
    let t = {
      type: s.toLowerCase(),
      parameters: new oe()
    };
    if (r === -1) return t;
    let o, n, i;
    for (te.lastIndex = r; n = te.exec(e);) {
      if (n.index !== r) throw new TypeError("invalid parameter format");
      r += n[0].length, o = n[1].toLowerCase(), i = n[2], i[0] === '"' && (i = i.slice(1, i.length - 1), se.test(i) && (i = i.replace(se, "$1"))), t.parameters[o] = i;
    }
    if (r !== e.length) throw new TypeError("invalid parameter format");
    return t;
  }
  function wr(e) {
    if (typeof e != "string") return U;
    let r = e.indexOf(";"),
      s = r !== -1 ? e.slice(0, r).trim() : e.trim();
    if (hr.test(s) === !1) return U;
    let t = {
      type: s.toLowerCase(),
      parameters: new oe()
    };
    if (r === -1) return t;
    let o, n, i;
    for (te.lastIndex = r; n = te.exec(e);) {
      if (n.index !== r) return U;
      r += n[0].length, o = n[1].toLowerCase(), i = n[2], i[0] === '"' && (i = i.slice(1, i.length - 1), se.test(i) && (i = i.replace(se, "$1"))), t.parameters[o] = i;
    }
    return r !== e.length ? U : t;
  }
  z.exports.default = {
    parse: br,
    safeParse: wr
  };
  z.exports.parse = br;
  z.exports.safeParse = wr;
  z.exports.defaultContentType = U;
});
var L,
  vr = b(() => {
    L = class extends Error {
      name;
      status;
      request;
      response;
      constructor(r, s, t) {
        super(r), this.name = "HttpError", this.status = Number.parseInt(s), Number.isNaN(this.status) && (this.status = 0), "response" in t && (this.response = t.response);
        let o = Object.assign({}, t.request);
        t.request.headers.authorization && (o.headers = Object.assign({}, t.request.headers, {
          authorization: t.request.headers.authorization.replace(/(?<! ) .*$/, " [REDACTED]")
        })), o.url = o.url.replace(/\bclient_secret=\w+/g, "client_secret=[REDACTED]").replace(/\baccess_token=\w+/g, "access_token=[REDACTED]"), this.request = o;
      }
    };
  });
function Vt(e) {
  if (typeof e != "object" || e === null || Object.prototype.toString.call(e) !== "[object Object]") return !1;
  let r = Object.getPrototypeOf(e);
  if (r === null) return !0;
  let s = Object.prototype.hasOwnProperty.call(r, "constructor") && r.constructor;
  return typeof s == "function" && s instanceof s && Function.prototype.call(s) === Function.prototype.call(e);
}
async function kr(e) {
  let r = e.request?.fetch || globalThis.fetch;
  if (!r) throw new Error("fetch is not set. Please pass a fetch implementation as new Octokit({ request: { fetch }}). Learn more at https://github.com/octokit/octokit.js/#fetch-missing");
  let s = e.request?.log || console,
    t = e.request?.parseSuccessResponseBody !== !1,
    o = Vt(e.body) || Array.isArray(e.body) ? JSON.stringify(e.body) : e.body,
    n = Object.fromEntries(Object.entries(e.headers).map(([p, T]) => [p, String(T)])),
    i;
  try {
    i = await r(e.url, {
      method: e.method,
      body: o,
      redirect: e.request?.redirect,
      headers: n,
      signal: e.request?.signal,
      ...(e.body && {
        duplex: "half"
      })
    });
  } catch (p) {
    let T = "Unknown Error";
    if (p instanceof Error) {
      if (p.name === "AbortError") throw p.status = 500, p;
      T = p.message, p.name === "TypeError" && "cause" in p && (p.cause instanceof Error ? T = p.cause.message : typeof p.cause == "string" && (T = p.cause));
    }
    let k = new L(T, 500, {
      request: e
    });
    throw k.cause = p, k;
  }
  let a = i.status,
    c = i.url,
    l = {};
  for (let [p, T] of i.headers) l[p] = T;
  let u = {
    url: c,
    status: a,
    headers: l,
    data: ""
  };
  if ("deprecation" in l) {
    let p = l.link && l.link.match(/<([^<>]+)>; rel="deprecation"/),
      T = p && p.pop();
    s.warn(`[@octokit/request] "${e.method} ${e.url}" is deprecated. It is scheduled to be removed on ${l.sunset}${T ? `. See ${T}` : ""}`);
  }
  if (a === 204 || a === 205) return u;
  if (e.method === "HEAD") {
    if (a < 400) return u;
    throw new L(i.statusText, a, {
      response: u,
      request: e
    });
  }
  if (a === 304) throw u.data = await Ee(i), new L("Not modified", a, {
    response: u,
    request: e
  });
  if (a >= 400) throw u.data = await Ee(i), new L(Wt(u.data), a, {
    response: u,
    request: e
  });
  return u.data = t ? await Ee(i) : i.body, u;
}
async function Ee(e) {
  let r = e.headers.get("content-type");
  if (!r) return e.text().catch(() => "");
  let s = (0, yr.safeParse)(r);
  if (Ht(s)) {
    let t = "";
    try {
      return t = await e.text(), JSON.parse(t);
    } catch {
      return t;
    }
  } else return s.type.startsWith("text/") || s.parameters.charset?.toLowerCase() === "utf-8" ? e.text().catch(() => "") : e.arrayBuffer().catch(() => new ArrayBuffer(0));
}
function Ht(e) {
  return e.type === "application/json" || e.type === "application/scim+json";
}
function Wt(e) {
  if (typeof e == "string") return e;
  if (e instanceof ArrayBuffer) return "Unknown error";
  if ("message" in e) {
    let r = "documentation_url" in e ? ` - ${e.documentation_url}` : "";
    return Array.isArray(e.errors) ? `${e.message}: ${e.errors.map(s => JSON.stringify(s)).join(", ")}${r}` : `${e.message}${r}`;
  }
  return `Unknown error: ${JSON.stringify(e)}`;
}
function he(e, r) {
  let s = e.defaults(r);
  return Object.assign(function (o, n) {
    let i = s.merge(o, n);
    if (!i.request || !i.request.hook) return kr(s.parse(i));
    let a = (c, l) => kr(s.parse(s.merge(c, l)));
    return Object.assign(a, {
      endpoint: s,
      defaults: he.bind(null, s)
    }), i.request.hook(a, i);
  }, {
    endpoint: s,
    defaults: he.bind(null, s)
  });
}
var yr,
  Bt,
  $t,
  K,
  be = b(() => {
    Er();
    W();
    yr = I(_r(), 1);
    vr();
    Bt = "0.0.0-development", $t = {
      headers: {
        "user-agent": `octokit-request.js/${Bt} ${R()}`
      }
    };
    K = he(Tr, $t);
  });
function zt(e) {
  return `Request failed due to following response errors:
` + e.errors.map(r => ` - ${r.message}`).join(`
`);
}
function Xt(e, r, s) {
  if (s) {
    if (typeof r == "string" && "query" in s) return Promise.reject(new Error('[@octokit/graphql] "query" cannot be used as variable name'));
    for (let i in s) if (Zt.includes(i)) return Promise.reject(new Error(`[@octokit/graphql] "${i}" cannot be used as variable name`));
  }
  let t = typeof r == "string" ? Object.assign({
      query: r
    }, s) : r,
    o = Object.keys(t).reduce((i, a) => Jt.includes(a) ? (i[a] = t[a], i) : (i.variables || (i.variables = {}), i.variables[a] = t[a], i), {}),
    n = t.baseUrl || e.endpoint.DEFAULTS.baseUrl;
  return Gr.test(n) && (o.url = n.replace(Gr, "/api/graphql")), e(o).then(i => {
    if (i.data.errors) {
      let a = {};
      for (let c of Object.keys(i.headers)) a[c] = i.headers[c];
      throw new Kt(o, a, i.data);
    }
    return i.data.data;
  });
}
function we(e, r) {
  let s = e.defaults(r);
  return Object.assign((o, n) => Xt(s, o, n), {
    defaults: we.bind(null, s),
    endpoint: s.endpoint
  });
}
function Pr(e) {
  return we(e, {
    method: "POST",
    url: "/graphql"
  });
}
var Mt,
  Kt,
  Jt,
  Zt,
  Gr,
  co,
  Or = b(() => {
    be();
    W();
    Mt = "0.0.0-development";
    Kt = class extends Error {
      constructor(e, r, s) {
        super(zt(s)), this.request = e, this.headers = r, this.response = s, this.errors = s.errors, this.data = s.data, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
      }
      name = "GraphqlResponseError";
      errors;
      data;
    }, Jt = ["method", "baseUrl", "url", "headers", "request", "query", "mediaType", "operationName"], Zt = ["query", "method", "url"], Gr = /\/api\/v3\/?$/;
    co = we(K, {
      headers: {
        "user-agent": `octokit-graphql.js/${Mt} ${R()}`
      },
      method: "POST",
      url: "/graphql"
    });
  });
async function Qt(e) {
  let r = Yt(e),
    s = e.startsWith("v1.") || e.startsWith("ghs_"),
    t = e.startsWith("ghu_");
  return {
    type: "token",
    token: e,
    tokenType: r ? "app" : s ? "installation" : t ? "user-to-server" : "oauth"
  };
}
function es(e) {
  return e.split(/\./).length === 3 ? `bearer ${e}` : `token ${e}`;
}
async function rs(e, r, s, t) {
  let o = r.endpoint.merge(s, t);
  return o.headers.authorization = es(e), r(o);
}
var _e,
  Ar,
  Sr,
  Yt,
  Rr,
  Fr = b(() => {
    _e = "(?:[a-zA-Z0-9_-]+)", Ar = "\\.", Sr = new RegExp(`^${_e}${Ar}${_e}${Ar}${_e}$`), Yt = Sr.test.bind(Sr);
    Rr = function (r) {
      if (!r) throw new Error("[@octokit/auth-token] No token passed to createTokenAuth");
      if (typeof r != "string") throw new Error("[@octokit/auth-token] Token passed to createTokenAuth is not a string");
      return r = r.replace(/^(token|bearer) +/i, ""), Object.assign(Qt.bind(null, r), {
        hook: rs.bind(null, r)
      });
    };
  });
var ve,
  Ur = b(() => {
    ve = "6.1.4";
  });
var Lr,
  ts,
  ss,
  Dr,
  ne,
  Ir = b(() => {
    W();
    lr();
    be();
    Or();
    Fr();
    Ur();
    Lr = () => {}, ts = console.warn.bind(console), ss = console.error.bind(console), Dr = `octokit-core.js/${ve} ${R()}`, ne = class {
      static VERSION = ve;
      static defaults(r) {
        return class extends this {
          constructor(...t) {
            let o = t[0] || {};
            if (typeof r == "function") {
              super(r(o));
              return;
            }
            super(Object.assign({}, r, o, o.userAgent && r.userAgent ? {
              userAgent: `${o.userAgent} ${r.userAgent}`
            } : null));
          }
        };
      }
      static plugins = [];
      static plugin(...r) {
        let s = this.plugins;
        return class extends this {
          static plugins = s.concat(r.filter(o => !s.includes(o)));
        };
      }
      constructor(r = {}) {
        let s = new cr.Collection(),
          t = {
            baseUrl: K.endpoint.DEFAULTS.baseUrl,
            headers: {},
            request: Object.assign({}, r.request, {
              hook: s.bind(null, "request")
            }),
            mediaType: {
              previews: [],
              format: ""
            }
          };
        if (t.headers["user-agent"] = r.userAgent ? `${r.userAgent} ${Dr}` : Dr, r.baseUrl && (t.baseUrl = r.baseUrl), r.previews && (t.mediaType.previews = r.previews), r.timeZone && (t.headers["time-zone"] = r.timeZone), this.request = K.defaults(t), this.graphql = Pr(this.request).defaults(t), this.log = Object.assign({
          debug: Lr,
          info: Lr,
          warn: ts,
          error: ss
        }, r.log), this.hook = s, r.authStrategy) {
          let {
              authStrategy: n,
              ...i
            } = r,
            a = n(Object.assign({
              request: this.request,
              log: this.log,
              octokit: this,
              octokitOptions: i
            }, r.auth));
          s.wrap("request", a.hook), this.auth = a;
        } else if (!r.auth) this.auth = async () => ({
          type: "unauthenticated"
        });else {
          let n = Rr(r.auth);
          s.wrap("request", n.hook), this.auth = n;
        }
        let o = this.constructor;
        for (let n = 0; n < o.plugins.length; ++n) Object.assign(this, o.plugins[n](this, r));
      }
      request;
      graphql;
      log;
      hook;
      auth;
    };
  });
var xr,
  jr = b(() => {
    xr = "5.3.1";
  });
function ke(e) {
  e.hook.wrap("request", (r, s) => {
    e.log.debug("request", s);
    let t = Date.now(),
      o = e.request.endpoint.parse(s),
      n = o.url.replace(s.baseUrl, "");
    return r(s).then(i => {
      let a = i.headers["x-github-request-id"];
      return e.log.info(`${o.method} ${n} - ${i.status} with id ${a} in ${Date.now() - t}ms`), i;
    }).catch(i => {
      let a = i.response?.headers["x-github-request-id"] || "UNKNOWN";
      throw e.log.error(`${o.method} ${n} - ${i.status} with id ${a} in ${Date.now() - t}ms`), i;
    });
  });
}
var Cr = b(() => {
  jr();
  ke.VERSION = xr;
});
function ns(e) {
  if (!e.data) return {
    ...e,
    data: []
  };
  if (!("total_count" in e.data && !("url" in e.data))) return e;
  let s = e.data.incomplete_results,
    t = e.data.repository_selection,
    o = e.data.total_count;
  delete e.data.incomplete_results, delete e.data.repository_selection, delete e.data.total_count;
  let n = Object.keys(e.data)[0],
    i = e.data[n];
  return e.data = i, typeof s < "u" && (e.data.incomplete_results = s), typeof t < "u" && (e.data.repository_selection = t), e.data.total_count = o, e;
}
function ye(e, r, s) {
  let t = typeof r == "function" ? r.endpoint(s) : e.request.endpoint(r, s),
    o = typeof r == "function" ? r : e.request,
    n = t.method,
    i = t.headers,
    a = t.url;
  return {
    [Symbol.asyncIterator]: () => ({
      async next() {
        if (!a) return {
          done: !0
        };
        try {
          let c = await o({
              method: n,
              url: a,
              headers: i
            }),
            l = ns(c);
          return a = ((l.headers.link || "").match(/<([^<>]+)>;\s*rel="next"/) || [])[1], {
            value: l
          };
        } catch (c) {
          if (c.status !== 409) throw c;
          return a = "", {
            value: {
              status: 200,
              headers: {},
              data: []
            }
          };
        }
      }
    })
  };
}
function qr(e, r, s, t) {
  return typeof s == "function" && (t = s, s = void 0), Nr(e, [], ye(e, r, s)[Symbol.asyncIterator](), t);
}
function Nr(e, r, s, t) {
  return s.next().then(o => {
    if (o.done) return r;
    let n = !1;
    function i() {
      n = !0;
    }
    return r = r.concat(t ? t(o.value, i) : o.value.data), n ? r : Nr(e, r, s, t);
  });
}
function Ge(e) {
  return {
    paginate: Object.assign(qr.bind(null, e), {
      iterator: ye.bind(null, e)
    })
  };
}
var os,
  Po,
  Br = b(() => {
    os = "0.0.0-development";
    Po = Object.assign(qr, {
      iterator: ye
    });
    Ge.VERSION = os;
  });
var Pe,
  $r = b(() => {
    Pe = "13.3.1";
  });