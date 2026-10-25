var If = y(_e => {
  "use strict";

  Object.defineProperty(_e, "__esModule", {
    value: !0
  });
  _e.UnsupportedProtocolError = _e.ReadError = _e.TimeoutError = _e.UploadError = _e.CacheError = _e.HTTPError = _e.MaxRedirectsError = _e.RequestError = _e.setNonEnumerableProperties = _e.knownHookEvents = _e.withoutBody = _e.kIsNormalizedAlready = void 0;
  var BN = require("util"),
    UN = require("stream"),
    aZ = require("fs"),
    vs = require("url"),
    WN = require("http"),
    pE = require("http"),
    cZ = require("https"),
    uZ = tO(),
    lZ = cO(),
    jN = WO(),
    pZ = GO(),
    dZ = IN(),
    fZ = dy(),
    S = Io(),
    hZ = EN(),
    VN = YS(),
    mZ = eE(),
    qN = xN(),
    HZ = LN(),
    GN = TN(),
    gZ = $N(),
    yZ = aE(),
    KN = RN(),
    bZ = cE(),
    Is = ON(),
    vZ = NN(),
    IZ = FN(),
    dE,
    Kt = Symbol("request"),
    vy = Symbol("response"),
    il = Symbol("responseSize"),
    ol = Symbol("downloadedSize"),
    sl = Symbol("bodySize"),
    al = Symbol("uploadedSize"),
    yy = Symbol("serverResponsesPiped"),
    XN = Symbol("unproxyEvents"),
    zN = Symbol("isFromCache"),
    fE = Symbol("cancelTimeouts"),
    JN = Symbol("startedReading"),
    cl = Symbol("stopReading"),
    by = Symbol("triggerRead"),
    ws = Symbol("body"),
    bf = Symbol("jobs"),
    YN = Symbol("originalResponse"),
    QN = Symbol("retryTimeout");
  _e.kIsNormalizedAlready = Symbol("isNormalizedAlready");
  var wZ = S.default.string(process.versions.brotli);
  _e.withoutBody = new Set(["GET", "HEAD"]);
  _e.knownHookEvents = ["init", "beforeRequest", "beforeRedirect", "beforeError", "beforeRetry", "afterResponse"];
  function AZ(r) {
    for (let e in r) {
      let t = r[e];
      if (!S.default.string(t) && !S.default.number(t) && !S.default.boolean(t) && !S.default.null_(t) && !S.default.undefined(t)) throw new TypeError(`The \`searchParams\` value '${String(t)}' must be a string, number, boolean or null`);
    }
  }
  function _Z(r) {
    return S.default.object(r) && !("statusCode" in r);
  }
  var hE = new gZ.default(),
    SZ = async r => new Promise((e, t) => {
      let n = i => {
        t(i);
      };
      r.pending || e(), r.once("error", n), r.once("ready", () => {
        r.off("error", n), e();
      });
    }),
    EZ = new Set([300, 301, 302, 303, 304, 307, 308]),
    PZ = ["context", "body", "json", "form"];
  _e.setNonEnumerableProperties = (r, e) => {
    let t = {};
    for (let n of r) if (n) for (let i of PZ) i in n && (t[i] = {
      writable: !0,
      configurable: !0,
      enumerable: !1,
      value: n[i]
    });
    Object.defineProperties(e, t);
  };
  var Ht = class extends Error {
    constructor(e, t, n) {
      var i, o;
      if (super(e), Error.captureStackTrace(this, this.constructor), this.name = "RequestError", this.code = (i = t.code) !== null && i !== void 0 ? i : "ERR_GOT_REQUEST_ERROR", n instanceof Py ? (Object.defineProperty(this, "request", {
        enumerable: !1,
        value: n
      }), Object.defineProperty(this, "response", {
        enumerable: !1,
        value: n[vy]
      }), Object.defineProperty(this, "options", {
        enumerable: !1,
        value: n.options
      })) : Object.defineProperty(this, "options", {
        enumerable: !1,
        value: n
      }), this.timings = (o = this.request) === null || o === void 0 ? void 0 : o.timings, S.default.string(t.stack) && S.default.string(this.stack)) {
        let s = this.stack.indexOf(this.message) + this.message.length,
          a = this.stack.slice(s).split(`
`).reverse(),
          c = t.stack.slice(t.stack.indexOf(t.message) + t.message.length).split(`
`).reverse();
        for (; c.length !== 0 && c[0] === a[0];) a.shift();
        this.stack = `${this.stack.slice(0, s)}${a.reverse().join(`
`)}${c.reverse().join(`
`)}`;
      }
    }
  };
  _e.RequestError = Ht;
  var Iy = class extends Ht {
    constructor(e) {
      super(`Redirected ${e.options.maxRedirects} times. Aborting.`, {}, e), this.name = "MaxRedirectsError", this.code = "ERR_TOO_MANY_REDIRECTS";
    }
  };
  _e.MaxRedirectsError = Iy;
  var wy = class extends Ht {
    constructor(e) {
      super(`Response code ${e.statusCode} (${e.statusMessage})`, {}, e.request), this.name = "HTTPError", this.code = "ERR_NON_2XX_3XX_RESPONSE";
    }
  };
  _e.HTTPError = wy;
  var Ay = class extends Ht {
    constructor(e, t) {
      super(e.message, e, t), this.name = "CacheError", this.code = this.code === "ERR_GOT_REQUEST_ERROR" ? "ERR_CACHE_ACCESS" : this.code;
    }
  };
  _e.CacheError = Ay;
  var _y = class extends Ht {
    constructor(e, t) {
      super(e.message, e, t), this.name = "UploadError", this.code = this.code === "ERR_GOT_REQUEST_ERROR" ? "ERR_UPLOAD" : this.code;
    }
  };
  _e.UploadError = _y;
  var Sy = class extends Ht {
    constructor(e, t, n) {
      super(e.message, e, n), this.name = "TimeoutError", this.event = e.event, this.timings = t;
    }
  };
  _e.TimeoutError = Sy;
  var vf = class extends Ht {
    constructor(e, t) {
      super(e.message, e, t), this.name = "ReadError", this.code = this.code === "ERR_GOT_REQUEST_ERROR" ? "ERR_READING_RESPONSE_STREAM" : this.code;
    }
  };
  _e.ReadError = vf;
  var Ey = class extends Ht {
    constructor(e) {
      super(`Unsupported protocol "${e.url.protocol}"`, {}, e), this.name = "UnsupportedProtocolError", this.code = "ERR_UNSUPPORTED_PROTOCOL";
    }
  };
  _e.UnsupportedProtocolError = Ey;
  var CZ = ["socket", "connect", "continue", "information", "upgrade", "timeout"],
    Py = class extends UN.Duplex {
      constructor(e, t = {}, n) {
        super({
          autoDestroy: !1,
          highWaterMark: 0
        }), this[ol] = 0, this[al] = 0, this.requestInitialized = !1, this[yy] = new Set(), this.redirects = [], this[cl] = !1, this[by] = !1, this[bf] = [], this.retryCount = 0, this._progressCallbacks = [];
        let i = () => this._unlockWrite(),
          o = () => this._lockWrite();
        this.on("pipe", u => {
          u.prependListener("data", i), u.on("data", o), u.prependListener("end", i), u.on("end", o);
        }), this.on("unpipe", u => {
          u.off("data", i), u.off("data", o), u.off("end", i), u.off("end", o);
        }), this.on("pipe", u => {
          u instanceof pE.IncomingMessage && (this.options.headers = {
            ...u.headers,
            ...this.options.headers
          });
        });
        let {
          json: s,
          body: a,
          form: c
        } = t;
        if ((s || a || c) && this._lockWrite(), _e.kIsNormalizedAlready in t) this.options = t;else try {
          this.options = this.constructor.normalizeArguments(e, t, n);
        } catch (u) {
          S.default.nodeStream(t.body) && t.body.destroy(), this.destroy(u);
          return;
        }
        (async () => {
          var u;
          try {
            this.options.body instanceof aZ.ReadStream && (await SZ(this.options.body));
            let {
              url: l
            } = this.options;
            if (!l) throw new TypeError("Missing `url` property");
            if (this.requestUrl = l.toString(), decodeURI(this.requestUrl), await this._finalizeBody(), await this._makeRequest(), this.destroyed) {
              (u = this[Kt]) === null || u === void 0 || u.destroy();
              return;
            }
            for (let p of this[bf]) p();
            this[bf].length = 0, this.requestInitialized = !0;
          } catch (l) {
            if (l instanceof Ht) {
              this._beforeError(l);
              return;
            }
            this.destroyed || this.destroy(l);
          }
        })();
      }
      static normalizeArguments(e, t, n) {
        var i, o, s, a, c;
        let u = t;
        if (S.default.object(e) && !S.default.urlInstance(e)) t = {
          ...n,
          ...e,
          ...t
        };else {
          if (e && t && t.url !== void 0) throw new TypeError("The `url` option is mutually exclusive with the `input` argument");
          t = {
            ...n,
            ...t
          }, e !== void 0 && (t.url = e), S.default.urlInstance(t.url) && (t.url = new vs.URL(t.url.toString()));
        }
        if (t.cache === !1 && (t.cache = void 0), t.dnsCache === !1 && (t.dnsCache = void 0), S.assert.any([S.default.string, S.default.undefined], t.method), S.assert.any([S.default.object, S.default.undefined], t.headers), S.assert.any([S.default.string, S.default.urlInstance, S.default.undefined], t.prefixUrl), S.assert.any([S.default.object, S.default.undefined], t.cookieJar), S.assert.any([S.default.object, S.default.string, S.default.undefined], t.searchParams), S.assert.any([S.default.object, S.default.string, S.default.undefined], t.cache), S.assert.any([S.default.object, S.default.number, S.default.undefined], t.timeout), S.assert.any([S.default.object, S.default.undefined], t.context), S.assert.any([S.default.object, S.default.undefined], t.hooks), S.assert.any([S.default.boolean, S.default.undefined], t.decompress), S.assert.any([S.default.boolean, S.default.undefined], t.ignoreInvalidCookies), S.assert.any([S.default.boolean, S.default.undefined], t.followRedirect), S.assert.any([S.default.number, S.default.undefined], t.maxRedirects), S.assert.any([S.default.boolean, S.default.undefined], t.throwHttpErrors), S.assert.any([S.default.boolean, S.default.undefined], t.http2), S.assert.any([S.default.boolean, S.default.undefined], t.allowGetBody), S.assert.any([S.default.string, S.default.undefined], t.localAddress), S.assert.any([KN.isDnsLookupIpVersion, S.default.undefined], t.dnsLookupIpVersion), S.assert.any([S.default.object, S.default.undefined], t.https), S.assert.any([S.default.boolean, S.default.undefined], t.rejectUnauthorized), t.https && (S.assert.any([S.default.boolean, S.default.undefined], t.https.rejectUnauthorized), S.assert.any([S.default.function_, S.default.undefined], t.https.checkServerIdentity), S.assert.any([S.default.string, S.default.object, S.default.array, S.default.undefined], t.https.certificateAuthority), S.assert.any([S.default.string, S.default.object, S.default.array, S.default.undefined], t.https.key), S.assert.any([S.default.string, S.default.object, S.default.array, S.default.undefined], t.https.certificate), S.assert.any([S.default.string, S.default.undefined], t.https.passphrase), S.assert.any([S.default.string, S.default.buffer, S.default.array, S.default.undefined], t.https.pfx)), S.assert.any([S.default.object, S.default.undefined], t.cacheOptions), S.default.string(t.method) ? t.method = t.method.toUpperCase() : t.method = "GET", t.headers === n?.headers ? t.headers = {
          ...t.headers
        } : t.headers = fZ({
          ...n?.headers,
          ...t.headers
        }), "slashes" in t) throw new TypeError("The legacy `url.Url` has been deprecated. Use `URL` instead.");
        if ("auth" in t) throw new TypeError("Parameter `auth` is deprecated. Use `username` / `password` instead.");
        if ("searchParams" in t && t.searchParams && t.searchParams !== n?.searchParams) {
          let f;
          if (S.default.string(t.searchParams) || t.searchParams instanceof vs.URLSearchParams) f = new vs.URLSearchParams(t.searchParams);else {
            AZ(t.searchParams), f = new vs.URLSearchParams();
            for (let h in t.searchParams) {
              let H = t.searchParams[h];
              H === null ? f.append(h, "") : H !== void 0 && f.append(h, H);
            }
          }
          (i = n?.searchParams) === null || i === void 0 || i.forEach((h, H) => {
            f.has(H) || f.append(H, h);
          }), t.searchParams = f;
        }
        if (t.username = (o = t.username) !== null && o !== void 0 ? o : "", t.password = (s = t.password) !== null && s !== void 0 ? s : "", S.default.undefined(t.prefixUrl) ? t.prefixUrl = (a = n?.prefixUrl) !== null && a !== void 0 ? a : "" : (t.prefixUrl = t.prefixUrl.toString(), t.prefixUrl !== "" && !t.prefixUrl.endsWith("/") && (t.prefixUrl += "/")), S.default.string(t.url)) {
          if (t.url.startsWith("/")) throw new Error("`input` must not start with a slash when using `prefixUrl`");
          t.url = GN.default(t.prefixUrl + t.url, t);
        } else (S.default.undefined(t.url) && t.prefixUrl !== "" || t.protocol) && (t.url = GN.default(t.prefixUrl, t));
        if (t.url) {
          "port" in t && delete t.port;
          let {
            prefixUrl: f
          } = t;
          Object.defineProperty(t, "prefixUrl", {
            set: H => {
              let b = t.url;
              if (!b.href.startsWith(H)) throw new Error(`Cannot change \`prefixUrl\` from ${f} to ${H}: ${b.href}`);
              t.url = new vs.URL(H + b.href.slice(f.length)), f = H;
            },
            get: () => f
          });
          let {
            protocol: h
          } = t.url;
          if (h === "unix:" && (h = "http:", t.url = new vs.URL(`http://unix${t.url.pathname}${t.url.search}`)), t.searchParams && (t.url.search = t.searchParams.toString()), h !== "http:" && h !== "https:") throw new Ey(t);
          t.username === "" ? t.username = t.url.username : t.url.username = t.username, t.password === "" ? t.password = t.url.password : t.url.password = t.password;
        }
        let {
          cookieJar: l
        } = t;
        if (l) {
          let {
            setCookie: f,
            getCookieString: h
          } = l;
          S.assert.function_(f), S.assert.function_(h), f.length === 4 && h.length === 0 && (f = BN.promisify(f.bind(t.cookieJar)), h = BN.promisify(h.bind(t.cookieJar)), t.cookieJar = {
            setCookie: f,
            getCookieString: h
          });
        }
        let {
          cache: p
        } = t;
        if (p && (hE.has(p) || hE.set(p, new jN((f, h) => {
          let H = f[Kt](f, h);
          return S.default.promise(H) && (H.once = (b, A) => {
            if (b === "error") H.catch(A);else if (b === "abort") (async () => {
              try {
                (await H).once("abort", A);
              } catch {}
            })();else throw new Error(`Unknown HTTP2 promise event: ${b}`);
            return H;
          }), H;
        }, p))), t.cacheOptions = {
          ...t.cacheOptions
        }, t.dnsCache === !0) dE || (dE = new lZ.default()), t.dnsCache = dE;else if (!S.default.undefined(t.dnsCache) && !t.dnsCache.lookup) throw new TypeError(`Parameter \`dnsCache\` must be a CacheableLookup instance or a boolean, got ${S.default(t.dnsCache)}`);
        S.default.number(t.timeout) ? t.timeout = {
          request: t.timeout
        } : n && t.timeout !== n.timeout ? t.timeout = {
          ...n.timeout,
          ...t.timeout
        } : t.timeout = {
          ...t.timeout
        }, t.context || (t.context = {});
        let d = t.hooks === n?.hooks;
        t.hooks = {
          ...t.hooks
        };
        for (let f of _e.knownHookEvents) if (f in t.hooks) {
          if (S.default.array(t.hooks[f])) t.hooks[f] = [...t.hooks[f]];else throw new TypeError(`Parameter \`${f}\` must be an Array, got ${S.default(t.hooks[f])}`);
        } else t.hooks[f] = [];
        if (n && !d) for (let f of _e.knownHookEvents) n.hooks[f].length > 0 && (t.hooks[f] = [...n.hooks[f], ...t.hooks[f]]);
        if ("family" in t && Is.default('"options.family" was never documented, please use "options.dnsLookupIpVersion"'), n?.https && (t.https = {
          ...n.https,
          ...t.https
        }), "rejectUnauthorized" in t && Is.default('"options.rejectUnauthorized" is now deprecated, please use "options.https.rejectUnauthorized"'), "checkServerIdentity" in t && Is.default('"options.checkServerIdentity" was never documented, please use "options.https.checkServerIdentity"'), "ca" in t && Is.default('"options.ca" was never documented, please use "options.https.certificateAuthority"'), "key" in t && Is.default('"options.key" was never documented, please use "options.https.key"'), "cert" in t && Is.default('"options.cert" was never documented, please use "options.https.certificate"'), "passphrase" in t && Is.default('"options.passphrase" was never documented, please use "options.https.passphrase"'), "pfx" in t && Is.default('"options.pfx" was never documented, please use "options.https.pfx"'), "followRedirects" in t) throw new TypeError("The `followRedirects` option does not exist. Use `followRedirect` instead.");
        if (t.agent) {
          for (let f in t.agent) if (f !== "http" && f !== "https" && f !== "http2") throw new TypeError(`Expected the \`options.agent\` properties to be \`http\`, \`https\` or \`http2\`, got \`${f}\``);
        }
        return t.maxRedirects = (c = t.maxRedirects) !== null && c !== void 0 ? c : 0, _e.setNonEnumerableProperties([n, u], t), vZ.default(t, n);
      }
      _lockWrite() {
        let e = () => {
          throw new TypeError("The payload has been already provided");
        };
        this.write = e, this.end = e;
      }
      _unlockWrite() {
        this.write = super.write, this.end = super.end;
      }
      async _finalizeBody() {
        let {
            options: e
          } = this,
          {
            headers: t
          } = e,
          n = !S.default.undefined(e.form),
          i = !S.default.undefined(e.json),
          o = !S.default.undefined(e.body),
          s = n || i || o,
          a = _e.withoutBody.has(e.method) && !(e.method === "GET" && e.allowGetBody);
        if (this._cannotHaveBody = a, s) {
          if (a) throw new TypeError(`The \`${e.method}\` method cannot be used with a body`);
          if ([o, n, i].filter(c => c).length > 1) throw new TypeError("The `body`, `json` and `form` options are mutually exclusive");
          if (o && !(e.body instanceof UN.Readable) && !S.default.string(e.body) && !S.default.buffer(e.body) && !VN.default(e.body)) throw new TypeError("The `body` option must be a stream.Readable, string or Buffer");
          if (n && !S.default.object(e.form)) throw new TypeError("The `form` option must be an Object");
          {
            let c = !S.default.string(t["content-type"]);
            o ? (VN.default(e.body) && c && (t["content-type"] = `multipart/form-data; boundary=${e.body.getBoundary()}`), this[ws] = e.body) : n ? (c && (t["content-type"] = "application/x-www-form-urlencoded"), this[ws] = new vs.URLSearchParams(e.form).toString()) : (c && (t["content-type"] = "application/json"), this[ws] = e.stringifyJson(e.json));
            let u = await hZ.default(this[ws], e.headers);
            S.default.undefined(t["content-length"]) && S.default.undefined(t["transfer-encoding"]) && !a && !S.default.undefined(u) && (t["content-length"] = String(u));
          }
        } else a ? this._lockWrite() : this._unlockWrite();
        this[sl] = Number(t["content-length"]) || void 0;
      }
      async _onResponseBase(e) {
        let {
            options: t
          } = this,
          {
            url: n
          } = t;
        this[YN] = e, t.decompress && (e = pZ(e));
        let i = e.statusCode,
          o = e;
        o.statusMessage = o.statusMessage ? o.statusMessage : WN.STATUS_CODES[i], o.url = t.url.toString(), o.requestUrl = this.requestUrl, o.redirectUrls = this.redirects, o.request = this, o.isFromCache = e.fromCache || !1, o.ip = this.ip, o.retryCount = this.retryCount, this[zN] = o.isFromCache, this[il] = Number(e.headers["content-length"]) || void 0, this[vy] = e, e.once("end", () => {
          this[il] = this[ol], this.emit("downloadProgress", this.downloadProgress);
        }), e.once("error", a => {
          e.destroy(), this._beforeError(new vf(a, this));
        }), e.once("aborted", () => {
          this._beforeError(new vf({
            name: "Error",
            message: "The server aborted pending request",
            code: "ECONNRESET"
          }, this));
        }), this.emit("downloadProgress", this.downloadProgress);
        let s = e.headers["set-cookie"];
        if (S.default.object(t.cookieJar) && s) {
          let a = s.map(async c => t.cookieJar.setCookie(c, n.toString()));
          t.ignoreInvalidCookies && (a = a.map(async c => c.catch(() => {})));
          try {
            await Promise.all(a);
          } catch (c) {
            this._beforeError(c);
            return;
          }
        }
        if (t.followRedirect && e.headers.location && EZ.has(i)) {
          if (e.resume(), this[Kt] && (this[fE](), delete this[Kt], this[XN]()), (i === 303 && t.method !== "GET" && t.method !== "HEAD" || !t.methodRewriting) && (t.method = "GET", "body" in t && delete t.body, "json" in t && delete t.json, "form" in t && delete t.form, this[ws] = void 0, delete t.headers["content-length"]), this.redirects.length >= t.maxRedirects) {
            this._beforeError(new Iy(this));
            return;
          }
          try {
            let p = function (d) {
                return d.protocol === "unix:" || d.hostname === "unix";
              },
              c = Buffer.from(e.headers.location, "binary").toString(),
              u = new vs.URL(c, n),
              l = u.toString();
            if (decodeURI(l), !p(n) && p(u)) {
              this._beforeError(new Ht("Cannot redirect to UNIX socket", {}, this));
              return;
            }
            u.hostname !== n.hostname || u.port !== n.port ? ("host" in t.headers && delete t.headers.host, "cookie" in t.headers && delete t.headers.cookie, "authorization" in t.headers && delete t.headers.authorization, (t.username || t.password) && (t.username = "", t.password = "")) : (u.username = t.username, u.password = t.password), this.redirects.push(l), t.url = u;
            for (let d of t.hooks.beforeRedirect) await d(t, o);
            this.emit("redirect", o, t), await this._makeRequest();
          } catch (c) {
            this._beforeError(c);
            return;
          }
          return;
        }
        if (t.isStream && t.throwHttpErrors && !bZ.isResponseOk(o)) {
          this._beforeError(new wy(o));
          return;
        }
        e.on("readable", () => {
          this[by] && this._read();
        }), this.on("resume", () => {
          e.resume();
        }), this.on("pause", () => {
          e.pause();
        }), e.once("end", () => {
          this.push(null);
        }), this.emit("response", e);
        for (let a of this[yy]) if (!a.headersSent) {
          for (let c in e.headers) {
            let u = t.decompress ? c !== "content-encoding" : !0,
              l = e.headers[c];
            u && a.setHeader(c, l);
          }
          a.statusCode = i;
        }
      }
      async _onResponse(e) {
        try {
          await this._onResponseBase(e);
        } catch (t) {
          this._beforeError(t);
        }
      }
      _onRequest(e) {
        let {
            options: t
          } = this,
          {
            timeout: n,
            url: i
          } = t;
        uZ.default(e), this[fE] = qN.default(e, n, i);
        let o = t.cache ? "cacheableResponse" : "response";
        e.once(o, c => {
          this._onResponse(c);
        }), e.once("error", c => {
          var u;
          e.destroy(), (u = e.res) === null || u === void 0 || u.removeAllListeners("end"), c = c instanceof qN.TimeoutError ? new Sy(c, this.timings, this) : new Ht(c.message, c, this), this._beforeError(c);
        }), this[XN] = mZ.default(e, this, CZ), this[Kt] = e, this.emit("uploadProgress", this.uploadProgress);
        let s = this[ws],
          a = this.redirects.length === 0 ? this : e;
        S.default.nodeStream(s) ? (s.pipe(a), s.once("error", c => {
          this._beforeError(new _y(c, this));
        })) : (this._unlockWrite(), S.default.undefined(s) ? (this._cannotHaveBody || this._noPipe) && (a.end(), this._lockWrite()) : (this._writeRequest(s, void 0, () => {}), a.end(), this._lockWrite())), this.emit("request", e);
      }
      async _createCacheableRequest(e, t) {
        return new Promise((n, i) => {
          Object.assign(t, HZ.default(e)), delete t.url;
          let o,
            s = hE.get(t.cache)(t, async a => {
              a._readableState.autoDestroy = !1, o && (await o).emit("cacheableResponse", a), n(a);
            });
          t.url = e, s.once("error", i), s.once("request", async a => {
            o = a, n(o);
          });
        });
      }
      async _makeRequest() {
        var e, t, n, i, o;
        let {
            options: s
          } = this,
          {
            headers: a
          } = s;
        for (let A in a) if (S.default.undefined(a[A])) delete a[A];else if (S.default.null_(a[A])) throw new TypeError(`Use \`undefined\` instead of \`null\` to delete the \`${A}\` header`);
        if (s.decompress && S.default.undefined(a["accept-encoding"]) && (a["accept-encoding"] = wZ ? "gzip, deflate, br" : "gzip, deflate"), s.cookieJar) {
          let A = await s.cookieJar.getCookieString(s.url.toString());
          S.default.nonEmptyString(A) && (s.headers.cookie = A);
        }
        for (let A of s.hooks.beforeRequest) {
          let L = await A(s);
          if (!S.default.undefined(L)) {
            s.request = () => L;
            break;
          }
        }
        s.body && this[ws] !== s.body && (this[ws] = s.body);
        let {
          agent: c,
          request: u,
          timeout: l,
          url: p
        } = s;
        if (s.dnsCache && !("lookup" in s) && (s.lookup = s.dnsCache.lookup), p.hostname === "unix") {
          let A = /(?<socketPath>.+?):(?<path>.+)/.exec(`${p.pathname}${p.search}`);
          if (A?.groups) {
            let {
              socketPath: L,
              path: F
            } = A.groups;
            Object.assign(s, {
              socketPath: L,
              path: F,
              host: ""
            });
          }
        }
        let d = p.protocol === "https:",
          f;
        s.http2 ? f = dZ.auto : f = d ? cZ.request : WN.request;
        let h = (e = s.request) !== null && e !== void 0 ? e : f,
          H = s.cache ? this._createCacheableRequest : h;
        c && !s.http2 && (s.agent = c[d ? "https" : "http"]), s[Kt] = h, delete s.request, delete s.timeout;
        let b = s;
        if (b.shared = (t = s.cacheOptions) === null || t === void 0 ? void 0 : t.shared, b.cacheHeuristic = (n = s.cacheOptions) === null || n === void 0 ? void 0 : n.cacheHeuristic, b.immutableMinTimeToLive = (i = s.cacheOptions) === null || i === void 0 ? void 0 : i.immutableMinTimeToLive, b.ignoreCargoCult = (o = s.cacheOptions) === null || o === void 0 ? void 0 : o.ignoreCargoCult, s.dnsLookupIpVersion !== void 0) try {
          b.family = KN.dnsLookupIpVersionToFamily(s.dnsLookupIpVersion);
        } catch {
          throw new Error("Invalid `dnsLookupIpVersion` option value");
        }
        s.https && ("rejectUnauthorized" in s.https && (b.rejectUnauthorized = s.https.rejectUnauthorized), s.https.checkServerIdentity && (b.checkServerIdentity = s.https.checkServerIdentity), s.https.certificateAuthority && (b.ca = s.https.certificateAuthority), s.https.certificate && (b.cert = s.https.certificate), s.https.key && (b.key = s.https.key), s.https.passphrase && (b.passphrase = s.https.passphrase), s.https.pfx && (b.pfx = s.https.pfx));
        try {
          let A = await H(p, b);
          S.default.undefined(A) && (A = f(p, b)), s.request = u, s.timeout = l, s.agent = c, s.https && ("rejectUnauthorized" in s.https && delete b.rejectUnauthorized, s.https.checkServerIdentity && delete b.checkServerIdentity, s.https.certificateAuthority && delete b.ca, s.https.certificate && delete b.cert, s.https.key && delete b.key, s.https.passphrase && delete b.passphrase, s.https.pfx && delete b.pfx), _Z(A) ? this._onRequest(A) : this.writable ? (this.once("finish", () => {
            this._onResponse(A);
          }), this._unlockWrite(), this.end(), this._lockWrite()) : this._onResponse(A);
        } catch (A) {
          throw A instanceof jN.CacheError ? new Ay(A, this) : new Ht(A.message, A, this);
        }
      }
      async _error(e) {
        try {
          for (let t of this.options.hooks.beforeError) e = await t(e);
        } catch (t) {
          e = new Ht(t.message, t, this);
        }
        this.destroy(e);
      }
      _beforeError(e) {
        if (this[cl]) return;
        let {
            options: t
          } = this,
          n = this.retryCount + 1;
        this[cl] = !0, e instanceof Ht || (e = new Ht(e.message, e, this));
        let i = e,
          {
            response: o
          } = i;
        (async () => {
          if (o && !o.body) {
            o.setEncoding(this._readableState.encoding);
            try {
              o.rawBody = await yZ.default(o), o.body = o.rawBody.toString();
            } catch {}
          }
          if (this.listenerCount("retry") !== 0) {
            let s;
            try {
              let a;
              o && "retry-after" in o.headers && (a = Number(o.headers["retry-after"]), Number.isNaN(a) ? (a = Date.parse(o.headers["retry-after"]) - Date.now(), a <= 0 && (a = 1)) : a *= 1e3), s = await t.retry.calculateDelay({
                attemptCount: n,
                retryOptions: t.retry,
                error: i,
                retryAfter: a,
                computedValue: IZ.default({
                  attemptCount: n,
                  retryOptions: t.retry,
                  error: i,
                  retryAfter: a,
                  computedValue: 0
                })
              });
            } catch (a) {
              this._error(new Ht(a.message, a, this));
              return;
            }
            if (s) {
              let a = async () => {
                try {
                  for (let c of this.options.hooks.beforeRetry) await c(this.options, i, n);
                } catch (c) {
                  this._error(new Ht(c.message, e, this));
                  return;
                }
                this.destroyed || (this.destroy(), this.emit("retry", n, e));
              };
              this[QN] = setTimeout(a, s);
              return;
            }
          }
          this._error(i);
        })();
      }
      _read() {
        this[by] = !0;
        let e = this[vy];
        if (e && !this[cl]) {
          e.readableLength && (this[by] = !1);
          let t;
          for (; (t = e.read()) !== null;) {
            this[ol] += t.length, this[JN] = !0;
            let n = this.downloadProgress;
            n.percent < 1 && this.emit("downloadProgress", n), this.push(t);
          }
        }
      }
      _write(e, t, n) {
        let i = () => {
          this._writeRequest(e, t, n);
        };
        this.requestInitialized ? i() : this[bf].push(i);
      }
      _writeRequest(e, t, n) {
        this[Kt].destroyed || (this._progressCallbacks.push(() => {
          this[al] += Buffer.byteLength(e, t);
          let i = this.uploadProgress;
          i.percent < 1 && this.emit("uploadProgress", i);
        }), this[Kt].write(e, t, i => {
          !i && this._progressCallbacks.length > 0 && this._progressCallbacks.shift()(), n(i);
        }));
      }
      _final(e) {
        let t = () => {
          for (; this._progressCallbacks.length !== 0;) this._progressCallbacks.shift()();
          if (!(Kt in this)) {
            e();
            return;
          }
          if (this[Kt].destroyed) {
            e();
            return;
          }
          this[Kt].end(n => {
            n || (this[sl] = this[al], this.emit("uploadProgress", this.uploadProgress), this[Kt].emit("upload-complete")), e(n);
          });
        };
        this.requestInitialized ? t() : this[bf].push(t);
      }
      _destroy(e, t) {
        var n;
        this[cl] = !0, clearTimeout(this[QN]), Kt in this && (this[fE](), !((n = this[vy]) === null || n === void 0) && n.complete || this[Kt].destroy()), e !== null && !S.default.undefined(e) && !(e instanceof Ht) && (e = new Ht(e.message, e, this)), t(e);
      }
      get _isAboutToError() {
        return this[cl];
      }
      get ip() {
        var e;
        return (e = this.socket) === null || e === void 0 ? void 0 : e.remoteAddress;
      }
      get aborted() {
        var e, t, n;
        return ((t = (e = this[Kt]) === null || e === void 0 ? void 0 : e.destroyed) !== null && t !== void 0 ? t : this.destroyed) && !(!((n = this[YN]) === null || n === void 0) && n.complete);
      }
      get socket() {
        var e, t;
        return (t = (e = this[Kt]) === null || e === void 0 ? void 0 : e.socket) !== null && t !== void 0 ? t : void 0;
      }
      get downloadProgress() {
        let e;
        return this[il] ? e = this[ol] / this[il] : this[il] === this[ol] ? e = 1 : e = 0, {
          percent: e,
          transferred: this[ol],
          total: this[il]
        };
      }
      get uploadProgress() {
        let e;
        return this[sl] ? e = this[al] / this[sl] : this[sl] === this[al] ? e = 1 : e = 0, {
          percent: e,
          transferred: this[al],
          total: this[sl]
        };
      }
      get timings() {
        var e;
        return (e = this[Kt]) === null || e === void 0 ? void 0 : e.timings;
      }
      get isFromCache() {
        return this[zN];
      }
      pipe(e, t) {
        if (this[JN]) throw new Error("Failed to pipe. The response has been emitted already.");
        return e instanceof pE.ServerResponse && this[yy].add(e), super.pipe(e, t);
      }
      unpipe(e) {
        return e instanceof pE.ServerResponse && this[yy].delete(e), super.unpipe(e), this;
      }
    };
  _e.default = Py;
});
var wf = y(Kn => {
  "use strict";

  var xZ = Kn && Kn.__createBinding || (Object.create ? function (r, e, t, n) {
      n === void 0 && (n = t), Object.defineProperty(r, n, {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      });
    } : function (r, e, t, n) {
      n === void 0 && (n = t), r[n] = e[t];
    }),
    DZ = Kn && Kn.__exportStar || function (r, e) {
      for (var t in r) t !== "default" && !Object.prototype.hasOwnProperty.call(e, t) && xZ(e, r, t);
    };
  Object.defineProperty(Kn, "__esModule", {
    value: !0
  });
  Kn.CancelError = Kn.ParseError = void 0;
  var ZN = If(),
    mE = class extends ZN.RequestError {
      constructor(e, t) {
        let {
          options: n
        } = t.request;
        super(`${e.message} in "${n.url.toString()}"`, e, t.request), this.name = "ParseError", this.code = this.code === "ERR_GOT_REQUEST_ERROR" ? "ERR_BODY_PARSE_FAILURE" : this.code;
      }
    };
  Kn.ParseError = mE;
  var HE = class extends ZN.RequestError {
    constructor(e) {
      super("Promise was canceled", {}, e), this.name = "CancelError", this.code = "ERR_CANCELED";
    }
    get isCanceled() {
      return !0;
    }
  };
  Kn.CancelError = HE;
  DZ(If(), Kn);
});
var tF = y(gE => {
  "use strict";

  Object.defineProperty(gE, "__esModule", {
    value: !0
  });
  var eF = wf(),
    LZ = (r, e, t, n) => {
      let {
        rawBody: i
      } = r;
      try {
        if (e === "text") return i.toString(n);
        if (e === "json") return i.length === 0 ? "" : t(i.toString());
        if (e === "buffer") return i;
        throw new eF.ParseError({
          message: `Unknown body type '${e}'`,
          name: "Error"
        }, r);
      } catch (o) {
        throw new eF.ParseError(o, r);
      }
    };
  gE.default = LZ;
});