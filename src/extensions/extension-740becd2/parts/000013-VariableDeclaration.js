var SO = y((Nye, tl) => {
  "use strict";

  var {
      constants: N7
    } = require("buffer"),
    F7 = wO(),
    B7 = _O(),
    ly = class extends Error {
      constructor() {
        super("maxBuffer exceeded"), this.name = "MaxBufferError";
      }
    };
  async function py(r, e) {
    if (!r) return Promise.reject(new Error("Expected a stream"));
    e = {
      maxBuffer: 1 / 0,
      ...e
    };
    let {
        maxBuffer: t
      } = e,
      n;
    return await new Promise((i, o) => {
      let s = a => {
        a && n.getBufferedLength() <= N7.MAX_LENGTH && (a.bufferedData = n.getBufferedValue()), o(a);
      };
      n = F7(r, B7(e), a => {
        if (a) {
          s(a);
          return;
        }
        i();
      }), n.on("data", () => {
        n.getBufferedLength() > t && s(new ly());
      });
    }), n.getBufferedValue();
  }
  tl.exports = py;
  tl.exports.default = py;
  tl.exports.buffer = (r, e) => py(r, {
    ...e,
    encoding: "buffer"
  });
  tl.exports.array = (r, e) => py(r, {
    ...e,
    array: !0
  });
  tl.exports.MaxBufferError = ly;
});
var PO = y((Bye, EO) => {
  "use strict";

  var U7 = new Set([200, 203, 204, 206, 300, 301, 308, 404, 405, 410, 414, 501]),
    W7 = new Set([200, 203, 204, 300, 301, 302, 303, 307, 308, 404, 405, 410, 414, 501]),
    j7 = new Set([500, 502, 503, 504]),
    V7 = {
      date: !0,
      connection: !0,
      "keep-alive": !0,
      "proxy-authenticate": !0,
      "proxy-authorization": !0,
      te: !0,
      trailer: !0,
      "transfer-encoding": !0,
      upgrade: !0
    },
    q7 = {
      "content-length": !0,
      "content-encoding": !0,
      "transfer-encoding": !0,
      "content-range": !0
    };
  function qa(r) {
    let e = parseInt(r, 10);
    return isFinite(e) ? e : 0;
  }
  function G7(r) {
    return r ? j7.has(r.status) : !0;
  }
  function CS(r) {
    let e = {};
    if (!r) return e;
    let t = r.trim().split(/,/);
    for (let n of t) {
      let [i, o] = n.split(/=/, 2);
      e[i.trim()] = o === void 0 ? !0 : o.trim().replace(/^"|"$/g, "");
    }
    return e;
  }
  function K7(r) {
    let e = [];
    for (let t in r) {
      let n = r[t];
      e.push(n === !0 ? t : t + "=" + n);
    }
    if (e.length) return e.join(", ");
  }
  EO.exports = class {
    constructor(e, t, {
      shared: n,
      cacheHeuristic: i,
      immutableMinTimeToLive: o,
      ignoreCargoCult: s,
      _fromObject: a
    } = {}) {
      if (a) {
        this._fromObject(a);
        return;
      }
      if (!t || !t.headers) throw Error("Response headers missing");
      this._assertRequestHasHeaders(e), this._responseTime = this.now(), this._isShared = n !== !1, this._cacheHeuristic = i !== void 0 ? i : .1, this._immutableMinTtl = o !== void 0 ? o : 24 * 3600 * 1e3, this._status = "status" in t ? t.status : 200, this._resHeaders = t.headers, this._rescc = CS(t.headers["cache-control"]), this._method = "method" in e ? e.method : "GET", this._url = e.url, this._host = e.headers.host, this._noAuthorization = !e.headers.authorization, this._reqHeaders = t.headers.vary ? e.headers : null, this._reqcc = CS(e.headers["cache-control"]), s && "pre-check" in this._rescc && "post-check" in this._rescc && (delete this._rescc["pre-check"], delete this._rescc["post-check"], delete this._rescc["no-cache"], delete this._rescc["no-store"], delete this._rescc["must-revalidate"], this._resHeaders = Object.assign({}, this._resHeaders, {
        "cache-control": K7(this._rescc)
      }), delete this._resHeaders.expires, delete this._resHeaders.pragma), t.headers["cache-control"] == null && /no-cache/.test(t.headers.pragma) && (this._rescc["no-cache"] = !0);
    }
    now() {
      return Date.now();
    }
    storable() {
      return !!(!this._reqcc["no-store"] && (this._method === "GET" || this._method === "HEAD" || this._method === "POST" && this._hasExplicitExpiration()) && W7.has(this._status) && !this._rescc["no-store"] && (!this._isShared || !this._rescc.private) && (!this._isShared || this._noAuthorization || this._allowsStoringAuthenticated()) && (this._resHeaders.expires || this._rescc["max-age"] || this._isShared && this._rescc["s-maxage"] || this._rescc.public || U7.has(this._status)));
    }
    _hasExplicitExpiration() {
      return this._isShared && this._rescc["s-maxage"] || this._rescc["max-age"] || this._resHeaders.expires;
    }
    _assertRequestHasHeaders(e) {
      if (!e || !e.headers) throw Error("Request headers missing");
    }
    satisfiesWithoutRevalidation(e) {
      this._assertRequestHasHeaders(e);
      let t = CS(e.headers["cache-control"]);
      return t["no-cache"] || /no-cache/.test(e.headers.pragma) || t["max-age"] && this.age() > t["max-age"] || t["min-fresh"] && this.timeToLive() < 1e3 * t["min-fresh"] || this.stale() && !(t["max-stale"] && !this._rescc["must-revalidate"] && (t["max-stale"] === !0 || t["max-stale"] > this.age() - this.maxAge())) ? !1 : this._requestMatches(e, !1);
    }
    _requestMatches(e, t) {
      return (!this._url || this._url === e.url) && this._host === e.headers.host && (!e.method || this._method === e.method || t && e.method === "HEAD") && this._varyMatches(e);
    }
    _allowsStoringAuthenticated() {
      return this._rescc["must-revalidate"] || this._rescc.public || this._rescc["s-maxage"];
    }
    _varyMatches(e) {
      if (!this._resHeaders.vary) return !0;
      if (this._resHeaders.vary === "*") return !1;
      let t = this._resHeaders.vary.trim().toLowerCase().split(/\s*,\s*/);
      for (let n of t) if (e.headers[n] !== this._reqHeaders[n]) return !1;
      return !0;
    }
    _copyWithoutHopByHopHeaders(e) {
      let t = {};
      for (let n in e) V7[n] || (t[n] = e[n]);
      if (e.connection) {
        let n = e.connection.trim().split(/\s*,\s*/);
        for (let i of n) delete t[i];
      }
      if (t.warning) {
        let n = t.warning.split(/,/).filter(i => !/^\s*1[0-9][0-9]/.test(i));
        n.length ? t.warning = n.join(",").trim() : delete t.warning;
      }
      return t;
    }
    responseHeaders() {
      let e = this._copyWithoutHopByHopHeaders(this._resHeaders),
        t = this.age();
      return t > 3600 * 24 && !this._hasExplicitExpiration() && this.maxAge() > 3600 * 24 && (e.warning = (e.warning ? `${e.warning}, ` : "") + '113 - "rfc7234 5.5.4"'), e.age = `${Math.round(t)}`, e.date = new Date(this.now()).toUTCString(), e;
    }
    date() {
      let e = Date.parse(this._resHeaders.date);
      return isFinite(e) ? e : this._responseTime;
    }
    age() {
      let e = this._ageValue(),
        t = (this.now() - this._responseTime) / 1e3;
      return e + t;
    }
    _ageValue() {
      return qa(this._resHeaders.age);
    }
    maxAge() {
      if (!this.storable() || this._rescc["no-cache"] || this._isShared && this._resHeaders["set-cookie"] && !this._rescc.public && !this._rescc.immutable || this._resHeaders.vary === "*") return 0;
      if (this._isShared) {
        if (this._rescc["proxy-revalidate"]) return 0;
        if (this._rescc["s-maxage"]) return qa(this._rescc["s-maxage"]);
      }
      if (this._rescc["max-age"]) return qa(this._rescc["max-age"]);
      let e = this._rescc.immutable ? this._immutableMinTtl : 0,
        t = this.date();
      if (this._resHeaders.expires) {
        let n = Date.parse(this._resHeaders.expires);
        return Number.isNaN(n) || n < t ? 0 : Math.max(e, (n - t) / 1e3);
      }
      if (this._resHeaders["last-modified"]) {
        let n = Date.parse(this._resHeaders["last-modified"]);
        if (isFinite(n) && t > n) return Math.max(e, (t - n) / 1e3 * this._cacheHeuristic);
      }
      return e;
    }
    timeToLive() {
      let e = this.maxAge() - this.age(),
        t = e + qa(this._rescc["stale-if-error"]),
        n = e + qa(this._rescc["stale-while-revalidate"]);
      return Math.max(0, e, t, n) * 1e3;
    }
    stale() {
      return this.maxAge() <= this.age();
    }
    _useStaleIfError() {
      return this.maxAge() + qa(this._rescc["stale-if-error"]) > this.age();
    }
    useStaleWhileRevalidate() {
      return this.maxAge() + qa(this._rescc["stale-while-revalidate"]) > this.age();
    }
    static fromObject(e) {
      return new this(void 0, void 0, {
        _fromObject: e
      });
    }
    _fromObject(e) {
      if (this._responseTime) throw Error("Reinitialized");
      if (!e || e.v !== 1) throw Error("Invalid serialization");
      this._responseTime = e.t, this._isShared = e.sh, this._cacheHeuristic = e.ch, this._immutableMinTtl = e.imm !== void 0 ? e.imm : 24 * 3600 * 1e3, this._status = e.st, this._resHeaders = e.resh, this._rescc = e.rescc, this._method = e.m, this._url = e.u, this._host = e.h, this._noAuthorization = e.a, this._reqHeaders = e.reqh, this._reqcc = e.reqcc;
    }
    toObject() {
      return {
        v: 1,
        t: this._responseTime,
        sh: this._isShared,
        ch: this._cacheHeuristic,
        imm: this._immutableMinTtl,
        st: this._status,
        resh: this._resHeaders,
        rescc: this._rescc,
        m: this._method,
        u: this._url,
        h: this._host,
        a: this._noAuthorization,
        reqh: this._reqHeaders,
        reqcc: this._reqcc
      };
    }
    revalidationHeaders(e) {
      this._assertRequestHasHeaders(e);
      let t = this._copyWithoutHopByHopHeaders(e.headers);
      if (delete t["if-range"], !this._requestMatches(e, !0) || !this.storable()) return delete t["if-none-match"], delete t["if-modified-since"], t;
      if (this._resHeaders.etag && (t["if-none-match"] = t["if-none-match"] ? `${t["if-none-match"]}, ${this._resHeaders.etag}` : this._resHeaders.etag), t["accept-ranges"] || t["if-match"] || t["if-unmodified-since"] || this._method && this._method != "GET") {
        if (delete t["if-modified-since"], t["if-none-match"]) {
          let i = t["if-none-match"].split(/,/).filter(o => !/^\s*W\//.test(o));
          i.length ? t["if-none-match"] = i.join(",").trim() : delete t["if-none-match"];
        }
      } else this._resHeaders["last-modified"] && !t["if-modified-since"] && (t["if-modified-since"] = this._resHeaders["last-modified"]);
      return t;
    }
    revalidatedPolicy(e, t) {
      if (this._assertRequestHasHeaders(e), this._useStaleIfError() && G7(t)) return {
        modified: !1,
        matches: !1,
        policy: this
      };
      if (!t || !t.headers) throw Error("Response headers missing");
      let n = !1;
      if (t.status !== void 0 && t.status != 304 ? n = !1 : t.headers.etag && !/^\s*W\//.test(t.headers.etag) ? n = this._resHeaders.etag && this._resHeaders.etag.replace(/^\s*W\//, "") === t.headers.etag : this._resHeaders.etag && t.headers.etag ? n = this._resHeaders.etag.replace(/^\s*W\//, "") === t.headers.etag.replace(/^\s*W\//, "") : this._resHeaders["last-modified"] ? n = this._resHeaders["last-modified"] === t.headers["last-modified"] : !this._resHeaders.etag && !this._resHeaders["last-modified"] && !t.headers.etag && !t.headers["last-modified"] && (n = !0), !n) return {
        policy: new this.constructor(e, t),
        modified: t.status != 304,
        matches: !1
      };
      let i = {};
      for (let s in this._resHeaders) i[s] = s in t.headers && !q7[s] ? t.headers[s] : this._resHeaders[s];
      let o = Object.assign({}, t, {
        status: this._status,
        method: this._method,
        headers: i
      });
      return {
        policy: new this.constructor(e, o, {
          shared: this._isShared,
          cacheHeuristic: this._cacheHeuristic,
          immutableMinTimeToLive: this._immutableMinTtl
        }),
        modified: !1,
        matches: !0
      };
    }
  };
});
var dy = y((Uye, CO) => {
  "use strict";

  CO.exports = r => {
    let e = {};
    for (let [t, n] of Object.entries(r)) e[t.toLowerCase()] = n;
    return e;
  };
});
var DO = y((Wye, xO) => {
  "use strict";

  var X7 = require("stream").Readable,
    z7 = dy(),
    xS = class extends X7 {
      constructor(e, t, n, i) {
        if (typeof e != "number") throw new TypeError("Argument `statusCode` should be a number");
        if (typeof t != "object") throw new TypeError("Argument `headers` should be an object");
        if (!(n instanceof Buffer)) throw new TypeError("Argument `body` should be a buffer");
        if (typeof i != "string") throw new TypeError("Argument `url` should be a string");
        super(), this.statusCode = e, this.headers = z7(t), this.body = n, this.url = i;
      }
      _read() {
        this.push(this.body), this.push(null);
      }
    };
  xO.exports = xS;
});
var TO = y((jye, LO) => {
  "use strict";

  var J7 = ["destroy", "setTimeout", "socket", "headers", "trailers", "rawHeaders", "statusCode", "httpVersion", "httpVersionMinor", "httpVersionMajor", "rawTrailers", "statusMessage"];
  LO.exports = (r, e) => {
    let t = new Set(Object.keys(r).concat(J7));
    for (let n of t) n in e || (e[n] = typeof r[n] == "function" ? r[n].bind(r) : r[n]);
  };
});
var kO = y((Vye, $O) => {
  "use strict";

  var Y7 = require("stream").PassThrough,
    Q7 = TO(),
    Z7 = r => {
      if (!(r && r.pipe)) throw new TypeError("Parameter `response` must be a response stream.");
      let e = new Y7();
      return Q7(r, e), r.pipe(e);
    };
  $O.exports = Z7;
});
var RO = y(DS => {
  DS.stringify = function r(e) {
    if (typeof e > "u") return e;
    if (e && Buffer.isBuffer(e)) return JSON.stringify(":base64:" + e.toString("base64"));
    if (e && e.toJSON && (e = e.toJSON()), e && typeof e == "object") {
      var t = "",
        n = Array.isArray(e);
      t = n ? "[" : "{";
      var i = !0;
      for (var o in e) {
        var s = typeof e[o] == "function" || !n && typeof e[o] > "u";
        Object.hasOwnProperty.call(e, o) && !s && (i || (t += ","), i = !1, n ? e[o] == null ? t += "null" : t += r(e[o]) : e[o] !== void 0 && (t += r(o) + ":" + r(e[o])));
      }
      return t += n ? "]" : "}", t;
    } else return typeof e == "string" ? JSON.stringify(/^:/.test(e) ? ":" + e : e) : typeof e > "u" ? "null" : JSON.stringify(e);
  };
  DS.parse = function (r) {
    return JSON.parse(r, function (e, t) {
      return typeof t == "string" ? /^:base64:/.test(t) ? Buffer.from(t.substring(8), "base64") : /^:/.test(t) ? t.substring(1) : t : t;
    });
  };
});
var FO = y((Gye, NO) => {
  "use strict";

  var eQ = require("events"),
    MO = RO(),
    tQ = r => {
      let e = {
        redis: "@keyv/redis",
        rediss: "@keyv/redis",
        mongodb: "@keyv/mongo",
        mongo: "@keyv/mongo",
        sqlite: "@keyv/sqlite",
        postgresql: "@keyv/postgres",
        postgres: "@keyv/postgres",
        mysql: "@keyv/mysql",
        etcd: "@keyv/etcd",
        offline: "@keyv/offline",
        tiered: "@keyv/tiered"
      };
      if (r.adapter || r.uri) {
        let t = r.adapter || /^[^:+]*/.exec(r.uri)[0];
        return new (require(e[t]))(r);
      }
      return new Map();
    },
    OO = ["sqlite", "postgres", "mysql", "mongo", "redis", "tiered"],
    LS = class extends eQ {
      constructor(e, {
        emitErrors: t = !0,
        ...n
      } = {}) {
        if (super(), this.opts = {
          namespace: "keyv",
          serialize: MO.stringify,
          deserialize: MO.parse,
          ...(typeof e == "string" ? {
            uri: e
          } : e),
          ...n
        }, !this.opts.store) {
          let o = {
            ...this.opts
          };
          this.opts.store = tQ(o);
        }
        if (this.opts.compression) {
          let o = this.opts.compression;
          this.opts.serialize = o.serialize.bind(o), this.opts.deserialize = o.deserialize.bind(o);
        }
        typeof this.opts.store.on == "function" && t && this.opts.store.on("error", o => this.emit("error", o)), this.opts.store.namespace = this.opts.namespace;
        let i = o => async function* () {
          for await (let [s, a] of typeof o == "function" ? o(this.opts.store.namespace) : o) {
            let c = await this.opts.deserialize(a);
            if (!(this.opts.store.namespace && !s.includes(this.opts.store.namespace))) {
              if (typeof c.expires == "number" && Date.now() > c.expires) {
                this.delete(s);
                continue;
              }
              yield [this._getKeyUnprefix(s), c.value];
            }
          }
        };
        typeof this.opts.store[Symbol.iterator] == "function" && this.opts.store instanceof Map ? this.iterator = i(this.opts.store) : typeof this.opts.store.iterator == "function" && this.opts.store.opts && this._checkIterableAdaptar() && (this.iterator = i(this.opts.store.iterator.bind(this.opts.store)));
      }
      _checkIterableAdaptar() {
        return OO.includes(this.opts.store.opts.dialect) || OO.findIndex(e => this.opts.store.opts.url.includes(e)) >= 0;
      }
      _getKeyPrefix(e) {
        return `${this.opts.namespace}:${e}`;
      }
      _getKeyPrefixArray(e) {
        return e.map(t => `${this.opts.namespace}:${t}`);
      }
      _getKeyUnprefix(e) {
        return e.split(":").splice(1).join(":");
      }
      get(e, t) {
        let {
            store: n
          } = this.opts,
          i = Array.isArray(e),
          o = i ? this._getKeyPrefixArray(e) : this._getKeyPrefix(e);
        if (i && n.getMany === void 0) {
          let s = [];
          for (let a of o) s.push(Promise.resolve().then(() => n.get(a)).then(c => typeof c == "string" ? this.opts.deserialize(c) : this.opts.compression ? this.opts.deserialize(c) : c).then(c => {
            if (c != null) return typeof c.expires == "number" && Date.now() > c.expires ? this.delete(a).then(() => {}) : t && t.raw ? c : c.value;
          }));
          return Promise.allSettled(s).then(a => {
            let c = [];
            for (let u of a) c.push(u.value);
            return c;
          });
        }
        return Promise.resolve().then(() => i ? n.getMany(o) : n.get(o)).then(s => typeof s == "string" ? this.opts.deserialize(s) : this.opts.compression ? this.opts.deserialize(s) : s).then(s => {
          if (s != null) return i ? s.map((a, c) => {
            if (typeof a == "string" && (a = this.opts.deserialize(a)), a != null) {
              if (typeof a.expires == "number" && Date.now() > a.expires) {
                this.delete(e[c]).then(() => {});
                return;
              }
              return t && t.raw ? a : a.value;
            }
          }) : typeof s.expires == "number" && Date.now() > s.expires ? this.delete(e).then(() => {}) : t && t.raw ? s : s.value;
        });
      }
      set(e, t, n) {
        let i = this._getKeyPrefix(e);
        typeof n > "u" && (n = this.opts.ttl), n === 0 && (n = void 0);
        let {
          store: o
        } = this.opts;
        return Promise.resolve().then(() => {
          let s = typeof n == "number" ? Date.now() + n : null;
          return typeof t == "symbol" && this.emit("error", "symbol cannot be serialized"), t = {
            value: t,
            expires: s
          }, this.opts.serialize(t);
        }).then(s => o.set(i, s, n)).then(() => !0);
      }
      delete(e) {
        let {
          store: t
        } = this.opts;
        if (Array.isArray(e)) {
          let i = this._getKeyPrefixArray(e);
          if (t.deleteMany === void 0) {
            let o = [];
            for (let s of i) o.push(t.delete(s));
            return Promise.allSettled(o).then(s => s.every(a => a.value === !0));
          }
          return Promise.resolve().then(() => t.deleteMany(i));
        }
        let n = this._getKeyPrefix(e);
        return Promise.resolve().then(() => t.delete(n));
      }
      clear() {
        let {
          store: e
        } = this.opts;
        return Promise.resolve().then(() => e.clear());
      }
      has(e) {
        let t = this._getKeyPrefix(e),
          {
            store: n
          } = this.opts;
        return Promise.resolve().then(async () => typeof n.has == "function" ? n.has(t) : (await n.get(t)) !== void 0);
      }
      disconnect() {
        let {
          store: e
        } = this.opts;
        if (typeof e.disconnect == "function") return e.disconnect();
      }
    };
  NO.exports = LS;
});
var WO = y((Kye, UO) => {
  "use strict";

  var rQ = require("events"),
    fy = require("url"),
    nQ = pO(),
    iQ = SO(),
    TS = PO(),
    BO = DO(),
    oQ = dy(),
    sQ = kO(),
    aQ = FO(),
    hf = class r {
      constructor(e, t) {
        if (typeof e != "function") throw new TypeError("Parameter `request` must be a function");
        return this.cache = new aQ({
          uri: typeof t == "string" && t,
          store: typeof t != "string" && t,
          namespace: "cacheable-request"
        }), this.createCacheableRequest(e);
      }
      createCacheableRequest(e) {
        return (t, n) => {
          let i;
          if (typeof t == "string") i = $S(fy.parse(t)), t = {};else if (t instanceof fy.URL) i = $S(fy.parse(t.toString())), t = {};else {
            let [p, ...d] = (t.path || "").split("?"),
              f = d.length > 0 ? `?${d.join("?")}` : "";
            i = $S({
              ...t,
              pathname: p,
              search: f
            });
          }
          t = {
            headers: {},
            method: "GET",
            cache: !0,
            strictTtl: !1,
            automaticFailover: !1,
            ...t,
            ...cQ(i)
          }, t.headers = oQ(t.headers);
          let o = new rQ(),
            s = nQ(fy.format(i), {
              stripWWW: !1,
              removeTrailingSlash: !1,
              stripAuthentication: !1
            }),
            a = `${t.method}:${s}`,
            c = !1,
            u = !1,
            l = p => {
              u = !0;
              let d = !1,
                f,
                h = new Promise(b => {
                  f = () => {
                    d || (d = !0, b());
                  };
                }),
                H = b => {
                  if (c && !p.forceRefresh) {
                    b.status = b.statusCode;
                    let L = TS.fromObject(c.cachePolicy).revalidatedPolicy(p, b);
                    if (!L.modified) {
                      let F = L.policy.responseHeaders();
                      b = new BO(c.statusCode, F, c.body, c.url), b.cachePolicy = L.policy, b.fromCache = !0;
                    }
                  }
                  b.fromCache || (b.cachePolicy = new TS(p, b, p), b.fromCache = !1);
                  let A;
                  p.cache && b.cachePolicy.storable() ? (A = sQ(b), (async () => {
                    try {
                      let L = iQ.buffer(b);
                      if (await Promise.race([h, new Promise(V => b.once("end", V))]), d) return;
                      let F = await L,
                        X = {
                          cachePolicy: b.cachePolicy.toObject(),
                          url: b.url,
                          statusCode: b.fromCache ? c.statusCode : b.statusCode,
                          body: F
                        },
                        B = p.strictTtl ? b.cachePolicy.timeToLive() : void 0;
                      p.maxTtl && (B = B ? Math.min(B, p.maxTtl) : p.maxTtl), await this.cache.set(a, X, B);
                    } catch (L) {
                      o.emit("error", new r.CacheError(L));
                    }
                  })()) : p.cache && c && (async () => {
                    try {
                      await this.cache.delete(a);
                    } catch (L) {
                      o.emit("error", new r.CacheError(L));
                    }
                  })(), o.emit("response", A || b), typeof n == "function" && n(A || b);
                };
              try {
                let b = e(p, H);
                b.once("error", f), b.once("abort", f), o.emit("request", b);
              } catch (b) {
                o.emit("error", new r.RequestError(b));
              }
            };
          return (async () => {
            let p = async f => {
                await Promise.resolve();
                let h = f.cache ? await this.cache.get(a) : void 0;
                if (typeof h > "u") return l(f);
                let H = TS.fromObject(h.cachePolicy);
                if (H.satisfiesWithoutRevalidation(f) && !f.forceRefresh) {
                  let b = H.responseHeaders(),
                    A = new BO(h.statusCode, b, h.body, h.url);
                  A.cachePolicy = H, A.fromCache = !0, o.emit("response", A), typeof n == "function" && n(A);
                } else c = h, f.headers = H.revalidationHeaders(f), l(f);
              },
              d = f => o.emit("error", new r.CacheError(f));
            this.cache.once("error", d), o.on("response", () => this.cache.removeListener("error", d));
            try {
              await p(t);
            } catch (f) {
              t.automaticFailover && !u && l(t), o.emit("error", new r.CacheError(f));
            }
          })(), o;
        };
      }
    };
  function cQ(r) {
    let e = {
      ...r
    };
    return e.path = `${r.pathname || "/"}${r.search || ""}`, delete e.pathname, delete e.search, e;
  }
  function $S(r) {
    return {
      protocol: r.protocol,
      auth: r.auth,
      hostname: r.hostname || r.host || "localhost",
      port: r.port,
      pathname: r.pathname,
      search: r.search
    };
  }
  hf.RequestError = class extends Error {
    constructor(r) {
      super(r.message), this.name = "RequestError", Object.assign(this, r);
    }
  };
  hf.CacheError = class extends Error {
    constructor(r) {
      super(r.message), this.name = "CacheError", Object.assign(this, r);
    }
  };
  UO.exports = hf;
});
var VO = y((Jye, jO) => {
  "use strict";

  var uQ = ["aborted", "complete", "headers", "httpVersion", "httpVersionMinor", "httpVersionMajor", "method", "rawHeaders", "rawTrailers", "setTimeout", "socket", "statusCode", "statusMessage", "trailers", "url"];
  jO.exports = (r, e) => {
    if (e._readableState.autoDestroy) throw new Error("The second stream must have the `autoDestroy` option set to `false`");
    let t = new Set(Object.keys(r).concat(uQ)),
      n = {};
    for (let i of t) i in e || (n[i] = {
      get() {
        let o = r[i];
        return typeof o == "function" ? o.bind(r) : o;
      },
      set(o) {
        r[i] = o;
      },
      enumerable: !0,
      configurable: !1
    });
    return Object.defineProperties(e, n), r.once("aborted", () => {
      e.destroy(), e.emit("aborted");
    }), r.once("close", () => {
      r.complete && e.readable ? e.once("end", () => {
        e.emit("close");
      }) : e.emit("close");
    }), e;
  };
});
var GO = y((Yye, qO) => {
  "use strict";

  var {
      Transform: lQ,
      PassThrough: pQ
    } = require("stream"),
    kS = require("zlib"),
    dQ = VO();
  qO.exports = r => {
    let e = (r.headers["content-encoding"] || "").toLowerCase();
    if (!["gzip", "deflate", "br"].includes(e)) return r;
    let t = e === "br";
    if (t && typeof kS.createBrotliDecompress != "function") return r.destroy(new Error("Brotli is not supported on Node.js < 12")), r;
    let n = !0,
      i = new lQ({
        transform(a, c, u) {
          n = !1, u(null, a);
        },
        flush(a) {
          a();
        }
      }),
      o = new pQ({
        autoDestroy: !1,
        destroy(a, c) {
          r.destroy(), c(a);
        }
      }),
      s = t ? kS.createBrotliDecompress() : kS.createUnzip();
    return s.once("error", a => {
      if (n && !r.readable) {
        o.end();
        return;
      }
      o.destroy(a);
    }), dQ(r, o), r.pipe(i).pipe(s).pipe(o), o;
  };
});
var MS = y((Qye, KO) => {
  "use strict";

  var RS = class {
    constructor(e = {}) {
      if (!(e.maxSize && e.maxSize > 0)) throw new TypeError("`maxSize` must be a number greater than 0");
      this.maxSize = e.maxSize, this.onEviction = e.onEviction, this.cache = new Map(), this.oldCache = new Map(), this._size = 0;
    }
    _set(e, t) {
      if (this.cache.set(e, t), this._size++, this._size >= this.maxSize) {
        if (this._size = 0, typeof this.onEviction == "function") for (let [n, i] of this.oldCache.entries()) this.onEviction(n, i);
        this.oldCache = this.cache, this.cache = new Map();
      }
    }
    get(e) {
      if (this.cache.has(e)) return this.cache.get(e);
      if (this.oldCache.has(e)) {
        let t = this.oldCache.get(e);
        return this.oldCache.delete(e), this._set(e, t), t;
      }
    }
    set(e, t) {
      return this.cache.has(e) ? this.cache.set(e, t) : this._set(e, t), this;
    }
    has(e) {
      return this.cache.has(e) || this.oldCache.has(e);
    }
    peek(e) {
      if (this.cache.has(e)) return this.cache.get(e);
      if (this.oldCache.has(e)) return this.oldCache.get(e);
    }
    delete(e) {
      let t = this.cache.delete(e);
      return t && this._size--, this.oldCache.delete(e) || t;
    }
    clear() {
      this.cache.clear(), this.oldCache.clear(), this._size = 0;
    }
    *keys() {
      for (let [e] of this) yield e;
    }
    *values() {
      for (let [, e] of this) yield e;
    }
    *[Symbol.iterator]() {
      for (let e of this.cache) yield e;
      for (let e of this.oldCache) {
        let [t] = e;
        this.cache.has(t) || (yield e);
      }
    }
    get size() {
      let e = 0;
      for (let t of this.oldCache.keys()) this.cache.has(t) || e++;
      return Math.min(this._size + e, this.maxSize);
    }
  };
  KO.exports = RS;
});