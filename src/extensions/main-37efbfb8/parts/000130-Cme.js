function Cme(e) {
      let a = !1;
      const n = async () => {
          let n;
          try {
            n = await async function () {
              const e = vme.fromJson(await aa.commands.executeCommand($e.GetCachedServerConfig));
              return e?.retrievalKeepAliveConfig === wie.FORCE_DISABLED;
            }();
          } catch {
            return;
          }
          n !== a && (a = n, e(n));
        },
        t = setInterval(() => {
          n();
        }, 6e5);
      return n(), new aa.Disposable(() => clearInterval(t));
    }
    function Ime(e, a = !1) {
      if (a || function () {
        try {
          return !0 === aa.workspace.getConfiguration().get(Rme, !1);
        } catch {
          return !1;
        }
      }()) return;
      let n = !0;
      try {
        n = "https:" === new URL(e).protocol;
      } catch {
        n = !0;
      }
      return n ? new Ra.Agent(Nme) : new Sa.Agent(Nme);
    }
    class bme {
      constructor(e) {
        this.context = e, this.disposables = [], this.aiClient = void 0, this.onlineMetricsClient = void 0, this.backgroundComposerClient = void 0, this.keepAliveAgent = void 0, this.keepAliveAgentBaseUrl = void 0, this.serverKeepAliveDisabled = !1, this.disposables.push(aa.cursor.onDidChangeCursorAuthToken(e => {
          this.accessToken = e;
        })), this.disposables.push(aa.cursor.onDidChangeCursorCreds(e => {
          this.cursorCreds = e, this.aiClient = void 0, this.onlineMetricsClient = void 0, this.backgroundComposerClient = void 0;
        })), this.disposables.push(aa.workspace.onDidChangeConfiguration(e => {
          e.affectsConfiguration(Rme) && (this.aiClient = void 0, this.onlineMetricsClient = void 0, this.backgroundComposerClient = void 0, this.destroyKeepAliveAgent());
        })), this.disposables.push(Cme(e => {
          this.serverKeepAliveDisabled = e, this.aiClient = void 0, this.onlineMetricsClient = void 0, this.backgroundComposerClient = void 0, this.destroyKeepAliveAgent();
        }));
        (async () => {
          const {
            creds: e,
            token: a
          } = await cie({
            getCreds: () => aa.cursor.getCursorCreds(),
            getToken: () => aa.cursor.getCursorAuthToken()
          }, {
            onTimeout: e => {
              Wn.warn("[BackendClientService] getInitialValues: timeout waiting for auth", e);
            },
            onRaceConditionPrevented: e => {
              Wn.warn("[BackendClientService] getInitialValues: race condition prevented", {
                source: "cursor-retrieval",
                ...e
              });
            }
          });
          this.cursorCreds = e, this.accessToken = a;
        })().then(() => {}).catch();
      }
      async getAIClient() {
        if (void 0 === this.aiClient) {
          if (await uie(() => void 0 !== this.cursorCreds, () => void 0 !== this.accessToken), void 0 === this.cursorCreds) throw new Error("cursorCreds not available");
          const e = this.createTransport({
            baseUrl: this.cursorCreds.backendUrl
          });
          this.aiClient = Jn(zQ, e);
        }
        return this.aiClient;
      }
      async getOnlineMetricsClient() {
        if (void 0 === this.onlineMetricsClient) {
          if (await uie(() => void 0 !== this.cursorCreds, () => void 0 !== this.accessToken), void 0 === this.cursorCreds) throw new Error("cursorCreds not available");
          const e = this.createTransport({
            baseUrl: this.cursorCreds.backendUrl
          });
          this.onlineMetricsClient = Jn(pie, e);
        }
        return this.onlineMetricsClient;
      }
      async getBackgroundComposerClient() {
        if (void 0 === this.backgroundComposerClient) {
          if (await uie(() => void 0 !== this.cursorCreds, () => void 0 !== this.accessToken), void 0 === this.cursorCreds) throw new Error("cursorCreds not available");
          const e = this.createTransport({
            baseUrl: this.cursorCreds.backendUrl
          });
          this.backgroundComposerClient = Jn(Qre, e);
        }
        return this.backgroundComposerClient;
      }
      getKeepAliveAgent(e) {
        return void 0 !== this.keepAliveAgent && this.keepAliveAgentBaseUrl === e || (this.keepAliveAgent = Ime(e, this.serverKeepAliveDisabled), this.keepAliveAgentBaseUrl = e), this.keepAliveAgent;
      }
      destroyKeepAliveAgent() {
        this.keepAliveAgent?.destroy(), this.keepAliveAgent = void 0, this.keepAliveAgentBaseUrl = void 0;
      }
      createTransport(e) {
        const a = null !== e.baseUrl.match(/(?:[^\/]+\.)?lclhst\.build(?::\d+)?(?:\/|$)/) || null !== e.baseUrl.match(/(?:[^\/]+\.)?localhost(?::\d+)?(?:\/|$)/),
          n = this.context.isDevelopment && a ? {
            rejectUnauthorized: !1,
            ALPNProtocols: ["http/1.1"]
          } : {},
          t = this.getKeepAliveAgent(e.baseUrl);
        return Fn({
          httpVersion: "1.1",
          baseUrl: e.baseUrl,
          useBinaryFormat: !0,
          interceptors: [e => async a => (a.header.set("Authorization", `Bearer ${this.accessToken}`), await e(a)), e => async a => (aa.cursor.getAllRequestHeadersExceptAccessToken({
            req: a,
            backupRequestId: (0, Zre.randomUUID)()
          }), await e(a))],
          sendCompression: fa,
          acceptCompression: [fa],
          nodeOptions: {
            ...n,
            ...(t ? {
              agent: t
            } : {})
          }
        });
      }
      dispose() {
        this.disposables.forEach(e => e.dispose()), this.destroyKeepAliveAgent();
      }
    }
    const wme = {};
    function Ame(e, a) {
      if (e in wme) throw new Error(`Action ${e} already registered`);
      wme[e] = a;
    }
    function Ome() {
      return "object" == typeof navigator && "userAgent" in navigator ? navigator.userAgent : "object" == typeof process && void 0 !== process.version ? `Node.js/${process.version.substr(1)} (${process.platform}; ${process.arch})` : "<environment undetectable>";
    }
    var Mme = n(7184);
    function Pme(e) {
      return "[object Object]" === Object.prototype.toString.call(e);
    }
    function Dme(e) {
      var a, n;
      return !1 !== Pme(e) && (void 0 === (a = e.constructor) || !1 !== Pme(n = a.prototype) && !1 !== n.hasOwnProperty("isPrototypeOf"));
    }
    function Ume(e, a) {
      const n = Object.assign({}, e);
      return Object.keys(a).forEach(t => {
        Dme(a[t]) ? t in e ? n[t] = Ume(e[t], a[t]) : Object.assign(n, {
          [t]: a[t]
        }) : Object.assign(n, {
          [t]: a[t]
        });
      }), n;
    }
    function Fme(e) {
      for (const a in e) void 0 === e[a] && delete e[a];
      return e;
    }
    function Lme(e, a, n) {
      if ("string" == typeof a) {
        let [e, t] = a.split(" ");
        n = Object.assign(t ? {
          method: e,
          url: t
        } : {
          url: e
        }, n);
      } else n = Object.assign({}, a);
      var t;
      n.headers = (t = n.headers) ? Object.keys(t).reduce((e, a) => (e[a.toLowerCase()] = t[a], e), {}) : {}, Fme(n), Fme(n.headers);
      const s = Ume(e || {}, n);
      return e && e.mediaType.previews.length && (s.mediaType.previews = e.mediaType.previews.filter(e => !s.mediaType.previews.includes(e)).concat(s.mediaType.previews)), s.mediaType.previews = s.mediaType.previews.map(e => e.replace(/-preview/, "")), s;
    }
    const xme = /\{[^}]+\}/g;
    function Gme(e) {
      return e.replace(/^\W+|\W+$/g, "").split(/,/);
    }
    function Bme(e, a) {
      return Object.keys(e).filter(e => !a.includes(e)).reduce((a, n) => (a[n] = e[n], a), {});
    }
    function qme(e) {
      return e.split(/(%[0-9A-Fa-f]{2})/g).map((function (e) {
        return /%[0-9A-Fa-f]/.test(e) || (e = encodeURI(e).replace(/%5B/g, "[").replace(/%5D/g, "]")), e;
      })).join("");
    }
    function Vme(e) {
      return encodeURIComponent(e).replace(/[!'()*]/g, (function (e) {
        return "%" + e.charCodeAt(0).toString(16).toUpperCase();
      }));
    }
    function Wme(e, a, n) {
      return a = "+" === e || "#" === e ? qme(a) : Vme(a), n ? Vme(n) + "=" + a : a;
    }
    function Hme(e) {
      return null != e;
    }
    function $me(e) {
      return ";" === e || "&" === e || "?" === e;
    }
    function Kme(e, a) {
      var n = ["+", "#", ".", "/", ";", "?", "&"];
      return e.replace(/\{([^\{\}]+)\}|([^\{\}]+)/g, (function (e, t, s) {
        if (t) {
          let e = "";
          const s = [];
          if (-1 !== n.indexOf(t.charAt(0)) && (e = t.charAt(0), t = t.substr(1)), t.split(/,/g).forEach((function (n) {
            var t = /([^:\*]*)(?::(\d+)|(\*))?/.exec(n);
            s.push(function (e, a, n, t) {
              var s = e[n],
                o = [];
              if (Hme(s) && "" !== s) {
                if ("string" == typeof s || "number" == typeof s || "boolean" == typeof s) s = s.toString(), t && "*" !== t && (s = s.substring(0, parseInt(t, 10))), o.push(Wme(a, s, $me(a) ? n : ""));else if ("*" === t) Array.isArray(s) ? s.filter(Hme).forEach((function (e) {
                  o.push(Wme(a, e, $me(a) ? n : ""));
                })) : Object.keys(s).forEach((function (e) {
                  Hme(s[e]) && o.push(Wme(a, s[e], e));
                }));else {
                  const e = [];
                  Array.isArray(s) ? s.filter(Hme).forEach((function (n) {
                    e.push(Wme(a, n));
                  })) : Object.keys(s).forEach((function (n) {
                    Hme(s[n]) && (e.push(Vme(n)), e.push(Wme(a, s[n].toString())));
                  })), $me(a) ? o.push(Vme(n) + "=" + e.join(",")) : 0 !== e.length && o.push(e.join(","));
                }
              } else ";" === a ? Hme(s) && o.push(Vme(n)) : "" !== s || "&" !== a && "?" !== a ? "" === s && o.push("") : o.push(Vme(n) + "=");
              return o;
            }(a, e, t[1], t[2] || t[3]));
          })), e && "+" !== e) {
            var o = ",";
            return "?" === e ? o = "&" : "#" !== e && (o = e), (0 !== s.length ? e : "") + s.join(o);
          }
          return s.join(",");
        }
        return qme(s);
      }));
    }
    function jme(e) {
      let a,
        n = e.method.toUpperCase(),
        t = (e.url || "/").replace(/:([a-z]\w+)/g, "{$1}"),
        s = Object.assign({}, e.headers),
        o = Bme(e, ["method", "baseUrl", "url", "headers", "request", "mediaType"]);
      const r = function (e) {
        const a = e.match(xme);
        return a ? a.map(Gme).reduce((e, a) => e.concat(a), []) : [];
      }(t);
      var i;
      t = (i = t, {
        expand: Kme.bind(null, i)
      }).expand(o), /^http/.test(t) || (t = e.baseUrl + t);
      const m = Bme(o, Object.keys(e).filter(e => r.includes(e)).concat("baseUrl"));
      if (!/application\/octet-stream/i.test(s.accept) && (e.mediaType.format && (s.accept = s.accept.split(/,/).map(a => a.replace(/application\/vnd(\.\w+)(\.v3)?(\.\w+)?(\+json)?$/, `application/vnd$1$2.${e.mediaType.format}`)).join(",")), e.mediaType.previews.length)) {
        const a = s.accept.match(/[\w-]+(?=-preview)/g) || [];
        s.accept = a.concat(e.mediaType.previews).map(a => `application/vnd.github.${a}-preview${e.mediaType.format ? `.${e.mediaType.format}` : "+json"}`).join(",");
      }
      return ["GET", "HEAD"].includes(n) ? t = function (e, a) {
        const n = /\?/.test(e) ? "&" : "?",
          t = Object.keys(a);
        return 0 === t.length ? e : e + n + t.map(e => "q" === e ? "q=" + a.q.split("+").map(encodeURIComponent).join("+") : `${e}=${encodeURIComponent(a[e])}`).join("&");
      }(t, m) : "data" in m ? a = m.data : Object.keys(m).length && (a = m), s["content-type"] || void 0 === a || (s["content-type"] = "application/json; charset=utf-8"), ["PATCH", "PUT"].includes(n) && void 0 === a && (a = ""), Object.assign({
        method: n,
        url: t,
        headers: s
      }, void 0 !== a ? {
        body: a
      } : null, e.request ? {
        request: e.request
      } : null);
    }
    function Yme(e, a, n) {
      return jme(Lme(e, a, n));
    }
    const Jme = function e(a, n) {
        const t = Lme(a, n),
          s = Yme.bind(null, t);
        return Object.assign(s, {
          DEFAULTS: t,
          defaults: e.bind(null, t),
          merge: Lme.bind(null, t),
          parse: jme
        });
      }(null, {
        method: "GET",
        baseUrl: "https://api.github.com",
        headers: {
          accept: "application/vnd.github.v3+json",
          "user-agent": `octokit-endpoint.js/7.0.6 ${Ome()}`
        },
        mediaType: {
          format: "",
          previews: []
        }
      }),
      zme = require("stream"),
      Xme = require("url");
    var Qme = n(7230);
    const Zme = zme.Readable,
      ede = Symbol("buffer"),
      ade = Symbol("type");
    class nde {
      constructor() {
        this[ade] = "";
        const e = arguments[0],
          a = arguments[1],
          n = [];
        let t = 0;
        if (e) {
          const a = e,
            s = Number(a.length);
          for (let e = 0; e < s; e++) {
            const s = a[e];
            let o;
            o = s instanceof Buffer ? s : ArrayBuffer.isView(s) ? Buffer.from(s.buffer, s.byteOffset, s.byteLength) : s instanceof ArrayBuffer ? Buffer.from(s) : s instanceof nde ? s[ede] : Buffer.from("string" == typeof s ? s : String(s)), t += o.length, n.push(o);
          }
        }
        this[ede] = Buffer.concat(n);
        let s = a && void 0 !== a.type && String(a.type).toLowerCase();
        s && !/[^\u0020-\u007E]/.test(s) && (this[ade] = s);
      }
      get size() {
        return this[ede].length;
      }
      get type() {
        return this[ade];
      }
      text() {
        return Promise.resolve(this[ede].toString());
      }
      arrayBuffer() {
        const e = this[ede],
          a = e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
        return Promise.resolve(a);
      }
      stream() {
        const e = new Zme();
        return e._read = function () {}, e.push(this[ede]), e.push(null), e;
      }
      toString() {
        return "[object Blob]";
      }
      slice() {
        const e = this.size,
          a = arguments[0],
          n = arguments[1];
        let t, s;
        t = void 0 === a ? 0 : a < 0 ? Math.max(e + a, 0) : Math.min(a, e), s = void 0 === n ? e : n < 0 ? Math.max(e + n, 0) : Math.min(n, e);
        const o = Math.max(s - t, 0),
          r = this[ede].slice(t, t + o),
          i = new nde([], {
            type: arguments[2]
          });
        return i[ede] = r, i;
      }
    }
    function tde(e, a, n) {
      Error.call(this, e), this.message = e, this.type = a, n && (this.code = this.errno = n.code), Error.captureStackTrace(this, this.constructor);
    }
    let sde;
    Object.defineProperties(nde.prototype, {
      size: {
        enumerable: !0
      },
      type: {
        enumerable: !0
      },
      slice: {
        enumerable: !0
      }
    }), Object.defineProperty(nde.prototype, Symbol.toStringTag, {
      value: "Blob",
      writable: !1,
      enumerable: !1,
      configurable: !0
    }), tde.prototype = Object.create(Error.prototype), tde.prototype.constructor = tde, tde.prototype.name = "FetchError";
    try {
      sde = require("encoding").convert;
    } catch (e) {}
    const ode = Symbol("Body internals"),
      rde = zme.PassThrough;
    function ide(e) {
      var a = this,
        n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        t = n.size;
      let s = void 0 === t ? 0 : t;
      var o = n.timeout;
      let r = void 0 === o ? 0 : o;
      null == e ? e = null : dde(e) ? e = Buffer.from(e.toString()) : lde(e) || Buffer.isBuffer(e) || ("[object ArrayBuffer]" === Object.prototype.toString.call(e) ? e = Buffer.from(e) : ArrayBuffer.isView(e) ? e = Buffer.from(e.buffer, e.byteOffset, e.byteLength) : e instanceof zme || (e = Buffer.from(String(e)))), this[ode] = {
        body: e,
        disturbed: !1,
        error: null
      }, this.size = s, this.timeout = r, e instanceof zme && e.on("error", (function (e) {
        const n = "AbortError" === e.name ? e : new tde(`Invalid response body while trying to fetch ${a.url}: ${e.message}`, "system", e);
        a[ode].error = n;
      }));
    }
    function mde() {
      var e = this;
      if (this[ode].disturbed) return ide.Promise.reject(new TypeError(`body used already for: ${this.url}`));
      if (this[ode].disturbed = !0, this[ode].error) return ide.Promise.reject(this[ode].error);
      let a = this.body;
      if (null === a) return ide.Promise.resolve(Buffer.alloc(0));
      if (lde(a) && (a = a.stream()), Buffer.isBuffer(a)) return ide.Promise.resolve(a);
      if (!(a instanceof zme)) return ide.Promise.resolve(Buffer.alloc(0));
      let n = [],
        t = 0,
        s = !1;
      return new ide.Promise((function (o, r) {
        let i;
        e.timeout && (i = setTimeout((function () {
          s = !0, r(new tde(`Response timeout while trying to fetch ${e.url} (over ${e.timeout}ms)`, "body-timeout"));
        }), e.timeout)), a.on("error", (function (a) {
          "AbortError" === a.name ? (s = !0, r(a)) : r(new tde(`Invalid response body while trying to fetch ${e.url}: ${a.message}`, "system", a));
        })), a.on("data", (function (a) {
          if (!s && null !== a) {
            if (e.size && t + a.length > e.size) return s = !0, void r(new tde(`content size at ${e.url} over limit: ${e.size}`, "max-size"));
            t += a.length, n.push(a);
          }
        })), a.on("end", (function () {
          if (!s) {
            clearTimeout(i);
            try {
              o(Buffer.concat(n, t));
            } catch (a) {
              r(new tde(`Could not create Buffer from response body for ${e.url}: ${a.message}`, "system", a));
            }
          }
        }));
      }));
    }
    function dde(e) {
      return "object" == typeof e && "function" == typeof e.append && "function" == typeof e.delete && "function" == typeof e.get && "function" == typeof e.getAll && "function" == typeof e.has && "function" == typeof e.set && ("URLSearchParams" === e.constructor.name || "[object URLSearchParams]" === Object.prototype.toString.call(e) || "function" == typeof e.sort);
    }
    function lde(e) {
      return "object" == typeof e && "function" == typeof e.arrayBuffer && "string" == typeof e.type && "function" == typeof e.stream && "function" == typeof e.constructor && "string" == typeof e.constructor.name && /^(Blob|File)$/.test(e.constructor.name) && /^(Blob|File)$/.test(e[Symbol.toStringTag]);
    }
    function pde(e) {
      let a,
        n,
        t = e.body;
      if (e.bodyUsed) throw new Error("cannot clone body after it is used");
      return t instanceof zme && "function" != typeof t.getBoundary && (a = new rde(), n = new rde(), t.pipe(a), t.pipe(n), e[ode].body = a, t = n), t;
    }
    function cde(e) {
      return null === e ? null : "string" == typeof e ? "text/plain;charset=UTF-8" : dde(e) ? "application/x-www-form-urlencoded;charset=UTF-8" : lde(e) ? e.type || null : Buffer.isBuffer(e) || "[object ArrayBuffer]" === Object.prototype.toString.call(e) || ArrayBuffer.isView(e) ? null : "function" == typeof e.getBoundary ? `multipart/form-data;boundary=${e.getBoundary()}` : e instanceof zme ? null : "text/plain;charset=UTF-8";
    }
    function ude(e) {
      const a = e.body;
      return null === a ? 0 : lde(a) ? a.size : Buffer.isBuffer(a) ? a.length : a && "function" == typeof a.getLengthSync && (a._lengthRetrievers && 0 == a._lengthRetrievers.length || a.hasKnownLength && a.hasKnownLength()) ? a.getLengthSync() : null;
    }
    ide.prototype = {
      get body() {
        return this[ode].body;
      },
      get bodyUsed() {
        return this[ode].disturbed;
      },
      arrayBuffer() {
        return mde.call(this).then((function (e) {
          return e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
        }));
      },
      blob() {
        let e = this.headers && this.headers.get("content-type") || "";
        return mde.call(this).then((function (a) {
          return Object.assign(new nde([], {
            type: e.toLowerCase()
          }), {
            [ede]: a
          });
        }));
      },
      json() {
        var e = this;
        return mde.call(this).then((function (a) {
          try {
            return JSON.parse(a.toString());
          } catch (a) {
            return ide.Promise.reject(new tde(`invalid json response body at ${e.url} reason: ${a.message}`, "invalid-json"));
          }
        }));
      },
      text() {
        return mde.call(this).then((function (e) {
          return e.toString();
        }));
      },
      buffer() {
        return mde.call(this);
      },
      textConverted() {
        var e = this;
        return mde.call(this).then((function (a) {
          return function (e, a) {
            if ("function" != typeof sde) throw new Error("The package `encoding` must be installed to use the textConverted() function");
            const n = a.get("content-type");
            let t,
              s,
              o = "utf-8";
            n && (t = /charset=([^;]*)/i.exec(n));
            s = e.slice(0, 1024).toString(), !t && s && (t = /<meta.+?charset=(['"])(.+?)\1/i.exec(s));
            !t && s && (t = /<meta[\s]+?http-equiv=(['"])content-type\1[\s]+?content=(['"])(.+?)\2/i.exec(s), t || (t = /<meta[\s]+?content=(['"])(.+?)\1[\s]+?http-equiv=(['"])content-type\3/i.exec(s), t && t.pop()), t && (t = /charset=(.*)/i.exec(t.pop())));
            !t && s && (t = /<\?xml.+?encoding=(['"])(.+?)\1/i.exec(s));
            t && (o = t.pop(), "gb2312" !== o && "gbk" !== o || (o = "gb18030"));
            return sde(e, "UTF-8", o).toString();
          }(a, e.headers);
        }));
      }
    }, Object.defineProperties(ide.prototype, {
      body: {
        enumerable: !0
      },
      bodyUsed: {
        enumerable: !0
      },
      arrayBuffer: {
        enumerable: !0
      },
      blob: {
        enumerable: !0
      },
      json: {
        enumerable: !0
      },
      text: {
        enumerable: !0
      }
    }), ide.mixIn = function (e) {
      for (const a of Object.getOwnPropertyNames(ide.prototype)) if (!(a in e)) {
        const n = Object.getOwnPropertyDescriptor(ide.prototype, a);
        Object.defineProperty(e, a, n);
      }
    }, ide.Promise = global.Promise;
    const Tde = /[^\^_`a-zA-Z\-0-9!#$%&'*+.|~]/,
      _de = /[^\t\x20-\x7e\x80-\xff]/;
    function gde(e) {
      if (e = `${e}`, Tde.test(e) || "" === e) throw new TypeError(`${e} is not a legal HTTP header name`);
    }
    function kde(e) {
      if (e = `${e}`, _de.test(e)) throw new TypeError(`${e} is not a legal HTTP header value`);
    }
    function hde(e, a) {
      a = a.toLowerCase();
      for (const n in e) if (n.toLowerCase() === a) return n;
    }
    const fde = Symbol("map");
    class vde {
      constructor() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0;
        if (this[fde] = Object.create(null), e instanceof vde) {
          const a = e.raw(),
            n = Object.keys(a);
          for (const e of n) for (const n of a[e]) this.append(e, n);
        } else if (null == e) ;else {
          if ("object" != typeof e) throw new TypeError("Provided initializer must be an object");
          {
            const a = e[Symbol.iterator];
            if (null != a) {
              if ("function" != typeof a) throw new TypeError("Header pairs must be iterable");
              const n = [];
              for (const a of e) {
                if ("object" != typeof a || "function" != typeof a[Symbol.iterator]) throw new TypeError("Each header pair must be iterable");
                n.push(Array.from(a));
              }
              for (const e of n) {
                if (2 !== e.length) throw new TypeError("Each header pair must be a name/value tuple");
                this.append(e[0], e[1]);
              }
            } else for (const a of Object.keys(e)) {
              const n = e[a];
              this.append(a, n);
            }
          }
        }
      }
      get(e) {
        gde(e = `${e}`);
        const a = hde(this[fde], e);
        return void 0 === a ? null : this[fde][a].join(", ");
      }
      forEach(e) {
        let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
          n = Ede(this),
          t = 0;
        for (; t < n.length;) {
          var s = n[t];
          const o = s[0],
            r = s[1];
          e.call(a, r, o, this), n = Ede(this), t++;
        }
      }
      set(e, a) {
        a = `${a}`, gde(e = `${e}`), kde(a);
        const n = hde(this[fde], e);
        this[fde][void 0 !== n ? n : e] = [a];
      }
      append(e, a) {
        a = `${a}`, gde(e = `${e}`), kde(a);
        const n = hde(this[fde], e);
        void 0 !== n ? this[fde][n].push(a) : this[fde][e] = [a];
      }
      has(e) {
        return gde(e = `${e}`), void 0 !== hde(this[fde], e);
      }
      delete(e) {
        gde(e = `${e}`);
        const a = hde(this[fde], e);
        void 0 !== a && delete this[fde][a];
      }
      raw() {
        return this[fde];
      }
      keys() {
        return Sde(this, "key");
      }
      values() {
        return Sde(this, "value");
      }
      [Symbol.iterator]() {
        return Sde(this, "key+value");
      }
    }
    function Ede(e) {
      let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "key+value";
      return Object.keys(e[fde]).sort().map("key" === a ? function (e) {
        return e.toLowerCase();
      } : "value" === a ? function (a) {
        return e[fde][a].join(", ");
      } : function (a) {
        return [a.toLowerCase(), e[fde][a].join(", ")];
      });
    }
    vde.prototype.entries = vde.prototype[Symbol.iterator], Object.defineProperty(vde.prototype, Symbol.toStringTag, {
      value: "Headers",
      writable: !1,
      enumerable: !1,
      configurable: !0
    }), Object.defineProperties(vde.prototype, {
      get: {
        enumerable: !0
      },
      forEach: {
        enumerable: !0
      },
      set: {
        enumerable: !0
      },
      append: {
        enumerable: !0
      },
      has: {
        enumerable: !0
      },
      delete: {
        enumerable: !0
      },
      keys: {
        enumerable: !0
      },
      values: {
        enumerable: !0
      },
      entries: {
        enumerable: !0
      }
    });
    const yde = Symbol("internal");
    function Sde(e, a) {
      const n = Object.create(Rde);
      return n[yde] = {
        target: e,
        kind: a,
        index: 0
      }, n;
    }
    const Rde = Object.setPrototypeOf({
      next() {
        if (!this || Object.getPrototypeOf(this) !== Rde) throw new TypeError("Value of `this` is not a HeadersIterator");
        var e = this[yde];
        const a = e.target,
          n = e.kind,
          t = e.index,
          s = Ede(a, n);
        return t >= s.length ? {
          value: void 0,
          done: !0
        } : (this[yde].index = t + 1, {
          value: s[t],
          done: !1
        });
      }
    }, Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));
    function Nde(e) {
      const a = Object.assign({
          __proto__: null
        }, e[fde]),
        n = hde(e[fde], "Host");
      return void 0 !== n && (a[n] = a[n][0]), a;
    }
    Object.defineProperty(Rde, Symbol.toStringTag, {
      value: "HeadersIterator",
      writable: !1,
      enumerable: !1,
      configurable: !0
    });
    const Cde = Symbol("Response internals"),
      Ide = Sa.STATUS_CODES;
    class bde {
      constructor() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        ide.call(this, e, a);
        const n = a.status || 200,
          t = new vde(a.headers);
        if (null != e && !t.has("Content-Type")) {
          const a = cde(e);
          a && t.append("Content-Type", a);
        }
        this[Cde] = {
          url: a.url,
          status: n,
          statusText: a.statusText || Ide[n],
          headers: t,
          counter: a.counter
        };
      }
      get url() {
        return this[Cde].url || "";
      }
      get status() {
        return this[Cde].status;
      }
      get ok() {
        return this[Cde].status >= 200 && this[Cde].status < 300;
      }
      get redirected() {
        return this[Cde].counter > 0;
      }
      get statusText() {
        return this[Cde].statusText;
      }
      get headers() {
        return this[Cde].headers;
      }
      clone() {
        return new bde(pde(this), {
          url: this.url,
          status: this.status,
          statusText: this.statusText,
          headers: this.headers,
          ok: this.ok,
          redirected: this.redirected
        });
      }
    }
    ide.mixIn(bde.prototype), Object.defineProperties(bde.prototype, {
      url: {
        enumerable: !0
      },
      status: {
        enumerable: !0
      },
      ok: {
        enumerable: !0
      },
      redirected: {
        enumerable: !0
      },
      statusText: {
        enumerable: !0
      },
      headers: {
        enumerable: !0
      },
      clone: {
        enumerable: !0
      }
    }), Object.defineProperty(bde.prototype, Symbol.toStringTag, {
      value: "Response",
      writable: !1,
      enumerable: !1,
      configurable: !0
    });
    const wde = Symbol("Request internals"),
      Ade = Xme.URL || Qme.URL,
      Ode = Xme.parse,
      Mde = Xme.format;
    function Pde(e) {
      return /^[a-zA-Z][a-zA-Z\d+\-.]*:/.exec(e) && (e = new Ade(e).toString()), Ode(e);
    }
    const Dde = "destroy" in zme.Readable.prototype;
    function Ude(e) {
      return "object" == typeof e && "object" == typeof e[wde];
    }
    class Fde {
      constructor(e) {
        let a,
          n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        Ude(e) ? a = Pde(e.url) : (a = e && e.href ? Pde(e.href) : Pde(`${e}`), e = {});
        let t = n.method || e.method || "GET";
        if (t = t.toUpperCase(), (null != n.body || Ude(e) && null !== e.body) && ("GET" === t || "HEAD" === t)) throw new TypeError("Request with GET/HEAD method cannot have body");
        let s = null != n.body ? n.body : Ude(e) && null !== e.body ? pde(e) : null;
        ide.call(this, s, {
          timeout: n.timeout || e.timeout || 0,
          size: n.size || e.size || 0
        });
        const o = new vde(n.headers || e.headers || {});
        if (null != s && !o.has("Content-Type")) {
          const e = cde(s);
          e && o.append("Content-Type", e);
        }
        let r = Ude(e) ? e.signal : null;
        if ("signal" in n && (r = n.signal), null != r && !function (e) {
          const a = e && "object" == typeof e && Object.getPrototypeOf(e);
          return !(!a || "AbortSignal" !== a.constructor.name);
        }(r)) throw new TypeError("Expected signal to be an instanceof AbortSignal");
        this[wde] = {
          method: t,
          redirect: n.redirect || e.redirect || "follow",
          headers: o,
          parsedURL: a,
          signal: r
        }, this.follow = void 0 !== n.follow ? n.follow : void 0 !== e.follow ? e.follow : 20, this.compress = void 0 !== n.compress ? n.compress : void 0 === e.compress || e.compress, this.counter = n.counter || e.counter || 0, this.agent = n.agent || e.agent;
      }
      get method() {
        return this[wde].method;
      }
      get url() {
        return Mde(this[wde].parsedURL);
      }
      get headers() {
        return this[wde].headers;
      }
      get redirect() {
        return this[wde].redirect;
      }
      get signal() {
        return this[wde].signal;
      }
      clone() {
        return new Fde(this);
      }
    }
    function Lde(e) {
      Error.call(this, e), this.type = "aborted", this.message = e, Error.captureStackTrace(this, this.constructor);
    }
    ide.mixIn(Fde.prototype), Object.defineProperty(Fde.prototype, Symbol.toStringTag, {
      value: "Request",
      writable: !1,
      enumerable: !1,
      configurable: !0
    }), Object.defineProperties(Fde.prototype, {
      method: {
        enumerable: !0
      },
      url: {
        enumerable: !0
      },
      headers: {
        enumerable: !0
      },
      redirect: {
        enumerable: !0
      },
      clone: {
        enumerable: !0
      },
      signal: {
        enumerable: !0
      }
    }), Lde.prototype = Object.create(Error.prototype), Lde.prototype.constructor = Lde, Lde.prototype.name = "AbortError";
    const xde = Xme.URL || Qme.URL,
      Gde = zme.PassThrough;