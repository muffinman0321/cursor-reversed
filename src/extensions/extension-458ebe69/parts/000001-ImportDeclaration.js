import { createRequire } from 'module';
const require = createRequire(import.meta.url);
var Ct = Object.create;
var Z = Object.defineProperty;
var Xe = Object.getOwnPropertyDescriptor;
var Ut = Object.getOwnPropertyNames;
var Ft = Object.getPrototypeOf,
  Dt = Object.prototype.hasOwnProperty;
var S = (r => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(r, {
  get: (e, t) => (typeof require < "u" ? require : e)[t]
}) : r)(function (r) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + r + '" is not supported');
});
var E = (r, e) => () => (r && (e = r(r = 0)), e);
var ve = (r, e) => () => (e || r((e = {
    exports: {}
  }).exports, e), e.exports),
  Ze = (r, e) => {
    for (var t in e) Z(r, t, {
      get: e[t],
      enumerable: !0
    });
  },
  Lt = (r, e, t, o) => {
    if (e && typeof e == "object" || typeof e == "function") for (let s of Ut(e)) !Dt.call(r, s) && s !== t && Z(r, s, {
      get: () => e[s],
      enumerable: !(o = Xe(e, s)) || o.enumerable
    });
    return r;
  };
var er = (r, e, t) => (t = r != null ? Ct(Ft(r)) : {}, Lt(e || !r || !r.__esModule ? Z(t, "default", {
  value: r,
  enumerable: !0
}) : t, r));
var rr = (r, e, t, o) => {
  for (var s = o > 1 ? void 0 : o ? Xe(e, t) : e, i = r.length - 1, n; i >= 0; i--) (n = r[i]) && (s = (o ? n(e, t, s) : n(s)) || s);
  return o && s && Z(e, t, s), s;
};
var nr = ve($ => {
  "use strict";

  var Rs = S("net"),
    It = S("tls"),
    Ge = S("http"),
    tr = S("https"),
    xt = S("events"),
    As = S("assert"),
    $t = S("util");
  $.httpOverHttp = Ht;
  $.httpsOverHttp = qt;
  $.httpOverHttps = jt;
  $.httpsOverHttps = Nt;
  function Ht(r) {
    var e = new k(r);
    return e.request = Ge.request, e;
  }
  function qt(r) {
    var e = new k(r);
    return e.request = Ge.request, e.createSocket = or, e.defaultPort = 443, e;
  }
  function jt(r) {
    var e = new k(r);
    return e.request = tr.request, e;
  }
  function Nt(r) {
    var e = new k(r);
    return e.request = tr.request, e.createSocket = or, e.defaultPort = 443, e;
  }
  function k(r) {
    var e = this;
    e.options = r || {}, e.proxyOptions = e.options.proxy || {}, e.maxSockets = e.options.maxSockets || Ge.Agent.defaultMaxSockets, e.requests = [], e.sockets = [], e.on("free", function (o, s, i, n) {
      for (var a = sr(s, i, n), p = 0, c = e.requests.length; p < c; ++p) {
        var u = e.requests[p];
        if (u.host === a.host && u.port === a.port) {
          e.requests.splice(p, 1), u.request.onSocket(o);
          return;
        }
      }
      o.destroy(), e.removeSocket(o);
    });
  }
  $t.inherits(k, xt.EventEmitter);
  k.prototype.addRequest = function (e, t, o, s) {
    var i = this,
      n = Pe({
        request: e
      }, i.options, sr(t, o, s));
    if (i.sockets.length >= this.maxSockets) {
      i.requests.push(n);
      return;
    }
    i.createSocket(n, function (a) {
      a.on("free", p), a.on("close", c), a.on("agentRemove", c), e.onSocket(a);
      function p() {
        i.emit("free", a, n);
      }
      function c(u) {
        i.removeSocket(a), a.removeListener("free", p), a.removeListener("close", c), a.removeListener("agentRemove", c);
      }
    });
  };
  k.prototype.createSocket = function (e, t) {
    var o = this,
      s = {};
    o.sockets.push(s);
    var i = Pe({}, o.proxyOptions, {
      method: "CONNECT",
      path: e.host + ":" + e.port,
      agent: !1,
      headers: {
        host: e.host + ":" + e.port
      }
    });
    e.localAddress && (i.localAddress = e.localAddress), i.proxyAuth && (i.headers = i.headers || {}, i.headers["Proxy-Authorization"] = "Basic " + new Buffer(i.proxyAuth).toString("base64")), R("making CONNECT request");
    var n = o.request(i);
    n.useChunkedEncodingByDefault = !1, n.once("response", a), n.once("upgrade", p), n.once("connect", c), n.once("error", u), n.end();
    function a(l) {
      l.upgrade = !0;
    }
    function p(l, d, h) {
      process.nextTick(function () {
        c(l, d, h);
      });
    }
    function c(l, d, h) {
      if (n.removeAllListeners(), d.removeAllListeners(), l.statusCode !== 200) {
        R("tunneling socket could not be established, statusCode=%d", l.statusCode), d.destroy();
        var g = new Error("tunneling socket could not be established, statusCode=" + l.statusCode);
        g.code = "ECONNRESET", e.request.emit("error", g), o.removeSocket(s);
        return;
      }
      if (h.length > 0) {
        R("got illegal response body from proxy"), d.destroy();
        var g = new Error("got illegal response body from proxy");
        g.code = "ECONNRESET", e.request.emit("error", g), o.removeSocket(s);
        return;
      }
      return R("tunneling connection has established"), o.sockets[o.sockets.indexOf(s)] = d, t(d);
    }
    function u(l) {
      n.removeAllListeners(), R(`tunneling socket could not be established, cause=%s
`, l.message, l.stack);
      var d = new Error("tunneling socket could not be established, cause=" + l.message);
      d.code = "ECONNRESET", e.request.emit("error", d), o.removeSocket(s);
    }
  };
  k.prototype.removeSocket = function (e) {
    var t = this.sockets.indexOf(e);
    if (t !== -1) {
      this.sockets.splice(t, 1);
      var o = this.requests.shift();
      o && this.createSocket(o, function (s) {
        o.request.onSocket(s);
      });
    }
  };
  function or(r, e) {
    var t = this;
    k.prototype.createSocket.call(t, r, function (o) {
      var s = r.request.getHeader("host"),
        i = Pe({}, t.options, {
          socket: o,
          servername: s ? s.replace(/:.*$/, "") : r.host
        }),
        n = It.connect(0, i);
      t.sockets[t.sockets.indexOf(o)] = n, e(n);
    });
  }
  function sr(r, e, t) {
    return typeof r == "string" ? {
      host: r,
      port: e,
      localAddress: t
    } : r;
  }
  function Pe(r) {
    for (var e = 1, t = arguments.length; e < t; ++e) {
      var o = arguments[e];
      if (typeof o == "object") for (var s = Object.keys(o), i = 0, n = s.length; i < n; ++i) {
        var a = s[i];
        o[a] !== void 0 && (r[a] = o[a]);
      }
    }
    return r;
  }
  var R;
  process.env.NODE_DEBUG && /\btunnel\b/.test(process.env.NODE_DEBUG) ? R = function () {
    var r = Array.prototype.slice.call(arguments);
    typeof r[0] == "string" ? r[0] = "TUNNEL: " + r[0] : r.unshift("TUNNEL:"), console.error.apply(console, r);
  } : R = function () {};
  $.debug = R;
});
var ar = ve((Os, ir) => {
  ir.exports = nr();
});
function G() {
  return typeof navigator == "object" && "userAgent" in navigator ? navigator.userAgent : typeof process == "object" && process.version !== void 0 ? `Node.js/${process.version.substr(1)} (${process.platform}; ${process.arch})` : "<environment undetectable>";
}
var H = E(() => {});
function ee(r, e, t, o) {
  if (typeof t != "function") throw new Error("method for before hook must be a function");
  return o || (o = {}), Array.isArray(e) ? e.reverse().reduce((s, i) => ee.bind(null, r, i, s, o), t)() : Promise.resolve().then(() => r.registry[e] ? r.registry[e].reduce((s, i) => i.hook.bind(null, s, o), t)() : t(o));
}
var cr = E(() => {});
function pr(r, e, t, o) {
  let s = o;
  r.registry[t] || (r.registry[t] = []), e === "before" && (o = (i, n) => Promise.resolve().then(s.bind(null, n)).then(i.bind(null, n))), e === "after" && (o = (i, n) => {
    let a;
    return Promise.resolve().then(i.bind(null, n)).then(p => (a = p, s(a, n))).then(() => a);
  }), e === "error" && (o = (i, n) => Promise.resolve().then(i.bind(null, n)).catch(a => s(a, n))), r.registry[t].push({
    hook: o,
    orig: s
  });
}
var lr = E(() => {});
function ur(r, e, t) {
  if (!r.registry[e]) return;
  let o = r.registry[e].map(s => s.orig).indexOf(t);
  o !== -1 && r.registry[e].splice(o, 1);
}
var dr = E(() => {});
function hr(r, e, t) {
  let o = mr(ur, null).apply(null, t ? [e, t] : [e]);
  r.api = {
    remove: o
  }, r.remove = o, ["before", "error", "after", "wrap"].forEach(s => {
    let i = t ? [e, s, t] : [e, s];
    r[s] = r.api[s] = mr(pr, null).apply(null, i);
  });
}
function Bt() {
  let r = Symbol("Singular"),
    e = {
      registry: {}
    },
    t = ee.bind(null, e, r);
  return hr(t, e, r), t;
}
function Mt() {
  let r = {
      registry: {}
    },
    e = ee.bind(null, r);
  return hr(e, r), e;
}
var gr,
  mr,
  Er,
  Tr = E(() => {
    cr();
    lr();
    dr();
    gr = Function.bind, mr = gr.bind(gr);
    Er = {
      Singular: Bt,
      Collection: Mt
    };
  });
function Kt(r) {
  return r ? Object.keys(r).reduce((e, t) => (e[t.toLowerCase()] = r[t], e), {}) : {};
}
function Qt(r) {
  if (typeof r != "object" || r === null || Object.prototype.toString.call(r) !== "[object Object]") return !1;
  let e = Object.getPrototypeOf(r);
  if (e === null) return !0;
  let t = Object.prototype.hasOwnProperty.call(e, "constructor") && e.constructor;
  return typeof t == "function" && t instanceof t && Function.prototype.call(t) === Function.prototype.call(r);
}
function wr(r, e) {
  let t = Object.assign({}, r);
  return Object.keys(e).forEach(o => {
    Qt(e[o]) ? o in r ? t[o] = wr(r[o], e[o]) : Object.assign(t, {
      [o]: e[o]
    }) : Object.assign(t, {
      [o]: e[o]
    });
  }), t;
}
function fr(r) {
  for (let e in r) r[e] === void 0 && delete r[e];
  return r;
}
function Re(r, e, t) {
  if (typeof e == "string") {
    let [s, i] = e.split(" ");
    t = Object.assign(i ? {
      method: s,
      url: i
    } : {
      url: s
    }, t);
  } else t = Object.assign({}, e);
  t.headers = Kt(t.headers), fr(t), fr(t.headers);
  let o = wr(r || {}, t);
  return t.url === "/graphql" && (r && r.mediaType.previews?.length && (o.mediaType.previews = r.mediaType.previews.filter(s => !o.mediaType.previews.includes(s)).concat(o.mediaType.previews)), o.mediaType.previews = (o.mediaType.previews || []).map(s => s.replace(/-preview/, ""))), o;
}
function Yt(r, e) {
  let t = /\?/.test(r) ? "&" : "?",
    o = Object.keys(e);
  return o.length === 0 ? r : r + t + o.map(s => s === "q" ? "q=" + e.q.split("+").map(encodeURIComponent).join("+") : `${s}=${encodeURIComponent(e[s])}`).join("&");
}
function Xt(r) {
  return r.replace(/(?:^\W+)|(?:(?<!\W)\W+$)/g, "").split(/,/);
}
function Zt(r) {
  let e = r.match(Jt);
  return e ? e.map(Xt).reduce((t, o) => t.concat(o), []) : [];
}
function br(r, e) {
  let t = {
    __proto__: null
  };
  for (let o of Object.keys(r)) e.indexOf(o) === -1 && (t[o] = r[o]);
  return t;
}
function yr(r) {
  return r.split(/(%[0-9A-Fa-f]{2})/g).map(function (e) {
    return /%[0-9A-Fa-f]/.test(e) || (e = encodeURI(e).replace(/%5B/g, "[").replace(/%5D/g, "]")), e;
  }).join("");
}
function j(r) {
  return encodeURIComponent(r).replace(/[!'()*]/g, function (e) {
    return "%" + e.charCodeAt(0).toString(16).toUpperCase();
  });
}
function V(r, e, t) {
  return e = r === "+" || r === "#" ? yr(e) : j(e), t ? j(t) + "=" + e : e;
}
function q(r) {
  return r != null;
}
function ke(r) {
  return r === ";" || r === "&" || r === "?";
}
function eo(r, e, t, o) {
  var s = r[t],
    i = [];
  if (q(s) && s !== "") {
    if (typeof s == "string" || typeof s == "number" || typeof s == "boolean") s = s.toString(), o && o !== "*" && (s = s.substring(0, parseInt(o, 10))), i.push(V(e, s, ke(e) ? t : ""));else if (o === "*") Array.isArray(s) ? s.filter(q).forEach(function (n) {
      i.push(V(e, n, ke(e) ? t : ""));
    }) : Object.keys(s).forEach(function (n) {
      q(s[n]) && i.push(V(e, s[n], n));
    });else {
      let n = [];
      Array.isArray(s) ? s.filter(q).forEach(function (a) {
        n.push(V(e, a));
      }) : Object.keys(s).forEach(function (a) {
        q(s[a]) && (n.push(j(a)), n.push(V(e, s[a].toString())));
      }), ke(e) ? i.push(j(t) + "=" + n.join(",")) : n.length !== 0 && i.push(n.join(","));
    }
  } else e === ";" ? q(s) && i.push(j(t)) : s === "" && (e === "&" || e === "?") ? i.push(j(t) + "=") : s === "" && i.push("");
  return i;
}
function ro(r) {
  return {
    expand: to.bind(null, r)
  };
}
function to(r, e) {
  var t = ["+", "#", ".", "/", ";", "?", "&"];
  return r = r.replace(/\{([^\{\}]+)\}|([^\{\}]+)/g, function (o, s, i) {
    if (s) {
      let a = "",
        p = [];
      if (t.indexOf(s.charAt(0)) !== -1 && (a = s.charAt(0), s = s.substr(1)), s.split(/,/g).forEach(function (c) {
        var u = /([^:\*]*)(?::(\d+)|(\*))?/.exec(c);
        p.push(eo(e, a, u[1], u[2] || u[3]));
      }), a && a !== "+") {
        var n = ",";
        return a === "?" ? n = "&" : a !== "#" && (n = a), (p.length !== 0 ? a : "") + p.join(n);
      } else return p.join(",");
    } else return yr(i);
  }), r === "/" ? r : r.replace(/\/$/, "");
}
function _r(r) {
  let e = r.method.toUpperCase(),
    t = (r.url || "/").replace(/:([a-z]\w+)/g, "{$1}"),
    o = Object.assign({}, r.headers),
    s,
    i = br(r, ["method", "baseUrl", "url", "headers", "request", "mediaType"]),
    n = Zt(t);
  t = ro(t).expand(i), /^http/.test(t) || (t = r.baseUrl + t);
  let a = Object.keys(r).filter(u => n.includes(u)).concat("baseUrl"),
    p = br(i, a);
  if (!/application\/octet-stream/i.test(o.accept) && (r.mediaType.format && (o.accept = o.accept.split(/,/).map(u => u.replace(/application\/vnd(\.\w+)(\.v3)?(\.\w+)?(\+json)?$/, `application/vnd$1$2.${r.mediaType.format}`)).join(",")), t.endsWith("/graphql") && r.mediaType.previews?.length)) {
    let u = o.accept.match(/(?<![\w-])[\w-]+(?=-preview)/g) || [];
    o.accept = u.concat(r.mediaType.previews).map(l => {
      let d = r.mediaType.format ? `.${r.mediaType.format}` : "+json";
      return `application/vnd.github.${l}-preview${d}`;
    }).join(",");
  }
  return ["GET", "HEAD"].includes(e) ? t = Yt(t, p) : "data" in p ? s = p.data : Object.keys(p).length && (s = p), !o["content-type"] && typeof s < "u" && (o["content-type"] = "application/json; charset=utf-8"), ["PATCH", "PUT"].includes(e) && typeof s > "u" && (s = ""), Object.assign({
    method: e,
    url: t,
    headers: o
  }, typeof s < "u" ? {
    body: s
  } : null, r.request ? {
    request: r.request
  } : null);
}
function oo(r, e, t) {
  return _r(Re(r, e, t));
}
function vr(r, e) {
  let t = Re(r, e),
    o = oo.bind(null, t);
  return Object.assign(o, {
    DEFAULTS: t,
    defaults: vr.bind(null, t),
    merge: Re.bind(null, t),
    parse: _r
  });
}
var Wt,
  zt,
  Vt,
  Jt,
  Gr,
  Pr = E(() => {
    H();
    Wt = "0.0.0-development", zt = `octokit-endpoint.js/${Wt} ${G()}`, Vt = {
      method: "GET",
      baseUrl: "https://api.github.com",
      headers: {
        accept: "application/vnd.github.v3+json",
        "user-agent": zt
      },
      mediaType: {
        format: ""
      }
    };
    Jt = /\{[^{}}]+\}/g;
    Gr = vr(null, Vt);
  });
var Sr = ve((js, K) => {
  "use strict";

  var oe = function () {};
  oe.prototype = Object.create(null);
  var re = /; *([!#$%&'*+.^\w`|~-]+)=("(?:[\v\u0020\u0021\u0023-\u005b\u005d-\u007e\u0080-\u00ff]|\\[\v\u0020-\u00ff])*"|[!#$%&'*+.^\w`|~-]+) */gu,
    te = /\\([\v\u0020-\u00ff])/gu,
    kr = /^[!#$%&'*+.^\w|~-]+\/[!#$%&'*+.^\w|~-]+$/u,
    O = {
      type: "",
      parameters: new oe()
    };
  Object.freeze(O.parameters);
  Object.freeze(O);
  function Rr(r) {
    if (typeof r != "string") throw new TypeError("argument header is required and must be a string");
    let e = r.indexOf(";"),
      t = e !== -1 ? r.slice(0, e).trim() : r.trim();
    if (kr.test(t) === !1) throw new TypeError("invalid media type");
    let o = {
      type: t.toLowerCase(),
      parameters: new oe()
    };
    if (e === -1) return o;
    let s, i, n;
    for (re.lastIndex = e; i = re.exec(r);) {
      if (i.index !== e) throw new TypeError("invalid parameter format");
      e += i[0].length, s = i[1].toLowerCase(), n = i[2], n[0] === '"' && (n = n.slice(1, n.length - 1), te.test(n) && (n = n.replace(te, "$1"))), o.parameters[s] = n;
    }
    if (e !== r.length) throw new TypeError("invalid parameter format");
    return o;
  }
  function Ar(r) {
    if (typeof r != "string") return O;
    let e = r.indexOf(";"),
      t = e !== -1 ? r.slice(0, e).trim() : r.trim();
    if (kr.test(t) === !1) return O;
    let o = {
      type: t.toLowerCase(),
      parameters: new oe()
    };
    if (e === -1) return o;
    let s, i, n;
    for (re.lastIndex = e; i = re.exec(r);) {
      if (i.index !== e) return O;
      e += i[0].length, s = i[1].toLowerCase(), n = i[2], n[0] === '"' && (n = n.slice(1, n.length - 1), te.test(n) && (n = n.replace(te, "$1"))), o.parameters[s] = n;
    }
    return e !== r.length ? O : o;
  }
  K.exports.default = {
    parse: Rr,
    safeParse: Ar
  };
  K.exports.parse = Rr;
  K.exports.safeParse = Ar;
  K.exports.defaultContentType = O;
});
var C,
  Or = E(() => {
    C = class extends Error {
      name;
      status;
      request;
      response;
      constructor(e, t, o) {
        super(e), this.name = "HttpError", this.status = Number.parseInt(t), Number.isNaN(this.status) && (this.status = 0), "response" in o && (this.response = o.response);
        let s = Object.assign({}, o.request);
        o.request.headers.authorization && (s.headers = Object.assign({}, o.request.headers, {
          authorization: o.request.headers.authorization.replace(/(?<! ) .*$/, " [REDACTED]")
        })), s.url = s.url.replace(/\bclient_secret=\w+/g, "client_secret=[REDACTED]").replace(/\baccess_token=\w+/g, "access_token=[REDACTED]"), this.request = s;
      }
    };
  });
function io(r) {
  if (typeof r != "object" || r === null || Object.prototype.toString.call(r) !== "[object Object]") return !1;
  let e = Object.getPrototypeOf(r);
  if (e === null) return !0;
  let t = Object.prototype.hasOwnProperty.call(e, "constructor") && e.constructor;
  return typeof t == "function" && t instanceof t && Function.prototype.call(t) === Function.prototype.call(r);
}
async function Cr(r) {
  let e = r.request?.fetch || globalThis.fetch;
  if (!e) throw new Error("fetch is not set. Please pass a fetch implementation as new Octokit({ request: { fetch }}). Learn more at https://github.com/octokit/octokit.js/#fetch-missing");
  let t = r.request?.log || console,
    o = r.request?.parseSuccessResponseBody !== !1,
    s = io(r.body) || Array.isArray(r.body) ? JSON.stringify(r.body) : r.body,
    i = Object.fromEntries(Object.entries(r.headers).map(([l, d]) => [l, String(d)])),
    n;
  try {
    n = await e(r.url, {
      method: r.method,
      body: s,
      redirect: r.request?.redirect,
      headers: i,
      signal: r.request?.signal,
      ...(r.body && {
        duplex: "half"
      })
    });
  } catch (l) {
    let d = "Unknown Error";
    if (l instanceof Error) {
      if (l.name === "AbortError") throw l.status = 500, l;
      d = l.message, l.name === "TypeError" && "cause" in l && (l.cause instanceof Error ? d = l.cause.message : typeof l.cause == "string" && (d = l.cause));
    }
    let h = new C(d, 500, {
      request: r
    });
    throw h.cause = l, h;
  }
  let a = n.status,
    p = n.url,
    c = {};
  for (let [l, d] of n.headers) c[l] = d;
  let u = {
    url: p,
    status: a,
    headers: c,
    data: ""
  };
  if ("deprecation" in c) {
    let l = c.link && c.link.match(/<([^<>]+)>; rel="deprecation"/),
      d = l && l.pop();
    t.warn(`[@octokit/request] "${r.method} ${r.url}" is deprecated. It is scheduled to be removed on ${c.sunset}${d ? `. See ${d}` : ""}`);
  }
  if (a === 204 || a === 205) return u;
  if (r.method === "HEAD") {
    if (a < 400) return u;
    throw new C(n.statusText, a, {
      response: u,
      request: r
    });
  }
  if (a === 304) throw u.data = await Ae(n), new C("Not modified", a, {
    response: u,
    request: r
  });
  if (a >= 400) throw u.data = await Ae(n), new C(co(u.data), a, {
    response: u,
    request: r
  });
  return u.data = o ? await Ae(n) : n.body, u;
}
async function Ae(r) {
  let e = r.headers.get("content-type");
  if (!e) return r.text().catch(() => "");
  let t = (0, Ur.safeParse)(e);
  if (ao(t)) {
    let o = "";
    try {
      return o = await r.text(), JSON.parse(o);
    } catch {
      return o;
    }
  } else return t.type.startsWith("text/") || t.parameters.charset?.toLowerCase() === "utf-8" ? r.text().catch(() => "") : r.arrayBuffer().catch(() => new ArrayBuffer(0));
}
function ao(r) {
  return r.type === "application/json" || r.type === "application/scim+json";
}
function co(r) {
  if (typeof r == "string") return r;
  if (r instanceof ArrayBuffer) return "Unknown error";
  if ("message" in r) {
    let e = "documentation_url" in r ? ` - ${r.documentation_url}` : "";
    return Array.isArray(r.errors) ? `${r.message}: ${r.errors.map(t => JSON.stringify(t)).join(", ")}${e}` : `${r.message}${e}`;
  }
  return `Unknown error: ${JSON.stringify(r)}`;
}
function Se(r, e) {
  let t = r.defaults(e);
  return Object.assign(function (s, i) {
    let n = t.merge(s, i);
    if (!n.request || !n.request.hook) return Cr(t.parse(n));
    let a = (p, c) => Cr(t.parse(t.merge(p, c)));
    return Object.assign(a, {
      endpoint: t,
      defaults: Se.bind(null, t)
    }), n.request.hook(a, n);
  }, {
    endpoint: t,
    defaults: Se.bind(null, t)
  });
}
var Ur,
  so,
  no,
  U,
  se = E(() => {
    Pr();
    H();
    Ur = er(Sr(), 1);
    Or();
    so = "0.0.0-development", no = {
      headers: {
        "user-agent": `octokit-request.js/${so} ${G()}`
      }
    };
    U = Se(Gr, no);
  });
function lo(r) {
  return `Request failed due to following response errors:
` + r.errors.map(e => ` - ${e.message}`).join(`
`);
}
function ho(r, e, t) {
  if (t) {
    if (typeof e == "string" && "query" in t) return Promise.reject(new Error('[@octokit/graphql] "query" cannot be used as variable name'));
    for (let n in t) if (mo.includes(n)) return Promise.reject(new Error(`[@octokit/graphql] "${n}" cannot be used as variable name`));
  }
  let o = typeof e == "string" ? Object.assign({
      query: e
    }, t) : e,
    s = Object.keys(o).reduce((n, a) => go.includes(a) ? (n[a] = o[a], n) : (n.variables || (n.variables = {}), n.variables[a] = o[a], n), {}),
    i = o.baseUrl || r.endpoint.DEFAULTS.baseUrl;
  return Fr.test(i) && (s.url = i.replace(Fr, "/api/graphql")), r(s).then(n => {
    if (n.data.errors) {
      let a = {};
      for (let p of Object.keys(n.headers)) a[p] = n.headers[p];
      throw new uo(s, a, n.data);
    }
    return n.data.data;
  });
}
function Oe(r, e) {
  let t = r.defaults(e);
  return Object.assign((s, i) => ho(t, s, i), {
    defaults: Oe.bind(null, t),
    endpoint: t.endpoint
  });
}
function Dr(r) {
  return Oe(r, {
    method: "POST",
    url: "/graphql"
  });
}
var po,
  uo,
  go,
  mo,
  Fr,
  Qs,
  Lr = E(() => {
    se();
    H();
    po = "0.0.0-development";
    uo = class extends Error {
      constructor(r, e, t) {
        super(lo(t)), this.request = r, this.headers = e, this.response = t, this.errors = t.errors, this.data = t.data, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
      }
      name = "GraphqlResponseError";
      errors;
      data;
    }, go = ["method", "baseUrl", "url", "headers", "request", "query", "mediaType", "operationName"], mo = ["query", "method", "url"], Fr = /\/api\/v3\/?$/;
    Qs = Oe(U, {
      headers: {
        "user-agent": `octokit-graphql.js/${po} ${G()}`
      },
      method: "POST",
      url: "/graphql"
    });
  });
async function To(r) {
  let e = Eo(r),
    t = r.startsWith("v1.") || r.startsWith("ghs_"),
    o = r.startsWith("ghu_");
  return {
    type: "token",
    token: r,
    tokenType: e ? "app" : t ? "installation" : o ? "user-to-server" : "oauth"
  };
}
function fo(r) {
  return r.split(/\./).length === 3 ? `bearer ${r}` : `token ${r}`;
}
async function bo(r, e, t, o) {
  let s = e.endpoint.merge(t, o);
  return s.headers.authorization = fo(r), e(s);
}
var Ce,
  Ir,
  xr,
  Eo,
  $r,
  Hr = E(() => {
    Ce = "(?:[a-zA-Z0-9_-]+)", Ir = "\\.", xr = new RegExp(`^${Ce}${Ir}${Ce}${Ir}${Ce}$`), Eo = xr.test.bind(xr);
    $r = function (e) {
      if (!e) throw new Error("[@octokit/auth-token] No token passed to createTokenAuth");
      if (typeof e != "string") throw new Error("[@octokit/auth-token] Token passed to createTokenAuth is not a string");
      return e = e.replace(/^(token|bearer) +/i, ""), Object.assign(To.bind(null, e), {
        hook: bo.bind(null, e)
      });
    };
  });
var Ue,
  qr = E(() => {
    Ue = "6.1.4";
  });
var jr,
  wo,
  yo,
  Nr,
  ne,
  Br = E(() => {
    H();
    Tr();
    se();
    Lr();
    Hr();
    qr();
    jr = () => {}, wo = console.warn.bind(console), yo = console.error.bind(console), Nr = `octokit-core.js/${Ue} ${G()}`, ne = class {
      static VERSION = Ue;
      static defaults(e) {
        return class extends this {
          constructor(...o) {
            let s = o[0] || {};
            if (typeof e == "function") {
              super(e(s));
              return;
            }
            super(Object.assign({}, e, s, s.userAgent && e.userAgent ? {
              userAgent: `${s.userAgent} ${e.userAgent}`
            } : null));
          }
        };
      }
      static plugins = [];
      static plugin(...e) {
        let t = this.plugins;
        return class extends this {
          static plugins = t.concat(e.filter(s => !t.includes(s)));
        };
      }
      constructor(e = {}) {
        let t = new Er.Collection(),
          o = {
            baseUrl: U.endpoint.DEFAULTS.baseUrl,
            headers: {},
            request: Object.assign({}, e.request, {
              hook: t.bind(null, "request")
            }),
            mediaType: {
              previews: [],
              format: ""
            }
          };
        if (o.headers["user-agent"] = e.userAgent ? `${e.userAgent} ${Nr}` : Nr, e.baseUrl && (o.baseUrl = e.baseUrl), e.previews && (o.mediaType.previews = e.previews), e.timeZone && (o.headers["time-zone"] = e.timeZone), this.request = U.defaults(o), this.graphql = Dr(this.request).defaults(o), this.log = Object.assign({
          debug: jr,
          info: jr,
          warn: wo,
          error: yo
        }, e.log), this.hook = t, e.authStrategy) {
          let {
              authStrategy: i,
              ...n
            } = e,
            a = i(Object.assign({
              request: this.request,
              log: this.log,
              octokit: this,
              octokitOptions: n
            }, e.auth));
          t.wrap("request", a.hook), this.auth = a;
        } else if (!e.auth) this.auth = async () => ({
          type: "unauthenticated"
        });else {
          let i = $r(e.auth);
          t.wrap("request", i.hook), this.auth = i;
        }
        let s = this.constructor;
        for (let i = 0; i < s.plugins.length; ++i) Object.assign(this, s.plugins[i](this, e));
      }
      request;
      graphql;
      log;
      hook;
      auth;
    };
  });
var Mr,
  Wr = E(() => {
    Mr = "5.3.1";
  });
function Fe(r) {
  r.hook.wrap("request", (e, t) => {
    r.log.debug("request", t);
    let o = Date.now(),
      s = r.request.endpoint.parse(t),
      i = s.url.replace(t.baseUrl, "");
    return e(t).then(n => {
      let a = n.headers["x-github-request-id"];
      return r.log.info(`${s.method} ${i} - ${n.status} with id ${a} in ${Date.now() - o}ms`), n;
    }).catch(n => {
      let a = n.response?.headers["x-github-request-id"] || "UNKNOWN";
      throw r.log.error(`${s.method} ${i} - ${n.status} with id ${a} in ${Date.now() - o}ms`), n;
    });
  });
}
var zr = E(() => {
  Wr();
  Fe.VERSION = Mr;
});
function vo(r) {
  if (!r.data) return {
    ...r,
    data: []
  };
  if (!("total_count" in r.data && !("url" in r.data))) return r;
  let t = r.data.incomplete_results,
    o = r.data.repository_selection,
    s = r.data.total_count;
  delete r.data.incomplete_results, delete r.data.repository_selection, delete r.data.total_count;
  let i = Object.keys(r.data)[0],
    n = r.data[i];
  return r.data = n, typeof t < "u" && (r.data.incomplete_results = t), typeof o < "u" && (r.data.repository_selection = o), r.data.total_count = s, r;
}
function De(r, e, t) {
  let o = typeof e == "function" ? e.endpoint(t) : r.request.endpoint(e, t),
    s = typeof e == "function" ? e : r.request,
    i = o.method,
    n = o.headers,
    a = o.url;
  return {
    [Symbol.asyncIterator]: () => ({
      async next() {
        if (!a) return {
          done: !0
        };
        try {
          let p = await s({
              method: i,
              url: a,
              headers: n
            }),
            c = vo(p);
          return a = ((c.headers.link || "").match(/<([^<>]+)>;\s*rel="next"/) || [])[1], {
            value: c
          };
        } catch (p) {
          if (p.status !== 409) throw p;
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
function Vr(r, e, t, o) {
  return typeof t == "function" && (o = t, t = void 0), Kr(r, [], De(r, e, t)[Symbol.asyncIterator](), o);
}
function Kr(r, e, t, o) {
  return t.next().then(s => {
    if (s.done) return e;
    let i = !1;
    function n() {
      i = !0;
    }
    return e = e.concat(o ? o(s.value, n) : s.value.data), i ? e : Kr(r, e, t, o);
  });
}
function Le(r) {
  return {
    paginate: Object.assign(Vr.bind(null, r), {
      iterator: De.bind(null, r)
    })
  };
}
var _o,
  gn,
  Qr = E(() => {
    _o = "0.0.0-development";
    gn = Object.assign(Vr, {
      iterator: De
    });
    Le.VERSION = _o;
  });
var Ie,
  Yr = E(() => {
    Ie = "13.3.1";
  });