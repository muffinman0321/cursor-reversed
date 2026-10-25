function Bde(e, a) {
      if (!Bde.Promise) throw new Error("native promise missing, set fetch.Promise to your favorite alternative");
      return ide.Promise = Bde.Promise, new Bde.Promise((function (n, t) {
        const s = new Fde(e, a),
          o = function (e) {
            const a = e[wde].parsedURL,
              n = new vde(e[wde].headers);
            if (n.has("Accept") || n.set("Accept", "*/*"), !a.protocol || !a.hostname) throw new TypeError("Only absolute URLs are supported");
            if (!/^https?:$/.test(a.protocol)) throw new TypeError("Only HTTP(S) protocols are supported");
            if (e.signal && e.body instanceof zme.Readable && !Dde) throw new Error("Cancellation of streamed requests with AbortSignal is not supported in node < 8");
            let t = null;
            if (null == e.body && /^(POST|PUT)$/i.test(e.method) && (t = "0"), null != e.body) {
              const a = ude(e);
              "number" == typeof a && (t = String(a));
            }
            t && n.set("Content-Length", t), n.has("User-Agent") || n.set("User-Agent", "node-fetch/1.0 (+https://github.com/bitinn/node-fetch)"), e.compress && !n.has("Accept-Encoding") && n.set("Accept-Encoding", "gzip,deflate");
            let s = e.agent;
            return "function" == typeof s && (s = s(a)), Object.assign({}, a, {
              method: e.method,
              headers: Nde(n),
              agent: s
            });
          }(s),
          r = ("https:" === o.protocol ? Ra : Sa).request,
          i = s.signal;
        let m = null;
        const d = function () {
          let e = new Lde("The user aborted a request.");
          t(e), s.body && s.body instanceof zme.Readable && qde(s.body, e), m && m.body && m.body.emit("error", e);
        };
        if (i && i.aborted) return void d();
        const l = function () {
            d(), u();
          },
          p = r(o);
        let c;
        function u() {
          p.abort(), i && i.removeEventListener("abort", l), clearTimeout(c);
        }
        i && i.addEventListener("abort", l), s.timeout && p.once("socket", (function (e) {
          c = setTimeout((function () {
            t(new tde(`network timeout at: ${s.url}`, "request-timeout")), u();
          }), s.timeout);
        })), p.on("error", (function (e) {
          t(new tde(`request to ${s.url} failed, reason: ${e.message}`, "system", e)), m && m.body && qde(m.body, e), u();
        })), function (e, a) {
          let n;
          e.on("socket", (function (e) {
            n = e;
          })), e.on("response", (function (e) {
            const t = e.headers;
            "chunked" !== t["transfer-encoding"] || t["content-length"] || e.once("close", (function (e) {
              if (n && n.listenerCount("data") > 0 && !e) {
                const e = new Error("Premature close");
                e.code = "ERR_STREAM_PREMATURE_CLOSE", a(e);
              }
            }));
          }));
        }(p, (function (e) {
          i && i.aborted || m && m.body && qde(m.body, e);
        })), parseInt(process.version.substring(1)) < 14 && p.on("socket", (function (e) {
          e.addListener("close", (function (a) {
            const n = e.listenerCount("data") > 0;
            if (m && n && !a && (!i || !i.aborted)) {
              const e = new Error("Premature close");
              e.code = "ERR_STREAM_PREMATURE_CLOSE", m.body.emit("error", e);
            }
          }));
        })), p.on("response", (function (e) {
          clearTimeout(c);
          const a = function (e) {
            const a = new vde();
            for (const n of Object.keys(e)) if (!Tde.test(n)) if (Array.isArray(e[n])) for (const t of e[n]) _de.test(t) || (void 0 === a[fde][n] ? a[fde][n] = [t] : a[fde][n].push(t));else _de.test(e[n]) || (a[fde][n] = [e[n]]);
            return a;
          }(e.headers);
          if (Bde.isRedirect(e.statusCode)) {
            const r = a.get("Location");
            let i = null;
            try {
              i = null === r ? null : new xde(r, s.url).toString();
            } catch (e) {
              if ("manual" !== s.redirect) return t(new tde(`uri requested responds with an invalid redirect URL: ${r}`, "invalid-redirect")), void u();
            }
            switch (s.redirect) {
              case "error":
                return t(new tde(`uri requested responds with a redirect, redirect mode is set to error: ${s.url}`, "no-redirect")), void u();
              case "manual":
                if (null !== i) try {
                  a.set("Location", i);
                } catch (e) {
                  t(e);
                }
                break;
              case "follow":
                if (null === i) break;
                if (s.counter >= s.follow) return t(new tde(`maximum redirect reached at: ${s.url}`, "max-redirect")), void u();
                const r = {
                  headers: new vde(s.headers),
                  follow: s.follow,
                  counter: s.counter + 1,
                  agent: s.agent,
                  compress: s.compress,
                  method: s.method,
                  body: s.body,
                  signal: s.signal,
                  timeout: s.timeout,
                  size: s.size
                };
                if (!function (e, a) {
                  const n = new xde(a).hostname,
                    t = new xde(e).hostname;
                  return n === t || "." === n[n.length - t.length - 1] && n.endsWith(t);
                }(s.url, i) || (o = s.url, new xde(i).protocol !== new xde(o).protocol)) for (const e of ["authorization", "www-authenticate", "cookie", "cookie2"]) r.headers.delete(e);
                return 303 !== e.statusCode && s.body && null === ude(s) ? (t(new tde("Cannot follow redirect with body being a readable stream", "unsupported-redirect")), void u()) : (303 !== e.statusCode && (301 !== e.statusCode && 302 !== e.statusCode || "POST" !== s.method) || (r.method = "GET", r.body = void 0, r.headers.delete("content-length")), n(Bde(new Fde(i, r))), void u());
            }
          }
          var o;
          e.once("end", (function () {
            i && i.removeEventListener("abort", l);
          }));
          let r = e.pipe(new Gde());
          const d = {
              url: s.url,
              status: e.statusCode,
              statusText: e.statusMessage,
              headers: a,
              size: s.size,
              timeout: s.timeout,
              counter: s.counter
            },
            p = a.get("Content-Encoding");
          if (!s.compress || "HEAD" === s.method || null === p || 204 === e.statusCode || 304 === e.statusCode) return m = new bde(r, d), void n(m);
          const T = {
            flush: da.Z_SYNC_FLUSH,
            finishFlush: da.Z_SYNC_FLUSH
          };
          if ("gzip" == p || "x-gzip" == p) return r = r.pipe(da.createGunzip(T)), m = new bde(r, d), void n(m);
          if ("deflate" == p || "x-deflate" == p) {
            const a = e.pipe(new Gde());
            return a.once("data", (function (e) {
              r = 8 == (15 & e[0]) ? r.pipe(da.createInflate()) : r.pipe(da.createInflateRaw()), m = new bde(r, d), n(m);
            })), void a.on("end", (function () {
              m || (m = new bde(r, d), n(m));
            }));
          }
          if ("br" == p && "function" == typeof da.createBrotliDecompress) return r = r.pipe(da.createBrotliDecompress()), m = new bde(r, d), void n(m);
          m = new bde(r, d), n(m);
        })), function (e, a) {
          const n = a.body;
          null === n ? e.end() : lde(n) ? n.stream().pipe(e) : Buffer.isBuffer(n) ? (e.write(n), e.end()) : n.pipe(e);
        }(p, s);
      }));
    }
    function qde(e, a) {
      e.destroy ? e.destroy(a) : (e.emit("error", a), e.end());
    }
    Bde.isRedirect = function (e) {
      return 301 === e || 302 === e || 303 === e || 307 === e || 308 === e;
    }, Bde.Promise = global.Promise;
    const Vde = Bde;
    class Wde extends Error {
      constructor(e) {
        super(e), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor), this.name = "Deprecation";
      }
    }
    var Hde = n(5367),
      $de = n.n(Hde);
    const Kde = $de()(e => console.warn(e)),
      jde = $de()(e => console.warn(e));
    class Yde extends Error {
      constructor(e, a, n) {
        let t;
        super(e), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor), this.name = "HttpError", this.status = a, "headers" in n && void 0 !== n.headers && (t = n.headers), "response" in n && (this.response = n.response, t = n.response.headers);
        const s = Object.assign({}, n.request);
        n.request.headers.authorization && (s.headers = Object.assign({}, n.request.headers, {
          authorization: n.request.headers.authorization.replace(/ .*$/, " [REDACTED]")
        })), s.url = s.url.replace(/\bclient_secret=\w+/g, "client_secret=[REDACTED]").replace(/\baccess_token=\w+/g, "access_token=[REDACTED]"), this.request = s, Object.defineProperty(this, "code", {
          get: () => (Kde(new Wde("[@octokit/request-error] `error.code` is deprecated, use `error.status`.")), a)
        }), Object.defineProperty(this, "headers", {
          get: () => (jde(new Wde("[@octokit/request-error] `error.headers` is deprecated, use `error.response.headers`.")), t || {})
        });
      }
    }
    function Jde(e) {
      const a = e.request && e.request.log ? e.request.log : console;
      (Dme(e.body) || Array.isArray(e.body)) && (e.body = JSON.stringify(e.body));
      let n,
        t,
        s = {};
      return (e.request && e.request.fetch || globalThis.fetch || Vde)(e.url, Object.assign({
        method: e.method,
        body: e.body,
        headers: e.headers,
        redirect: e.redirect,
        ...(e.body && {
          duplex: "half"
        })
      }, e.request)).then(async o => {
        t = o.url, n = o.status;
        for (const e of o.headers) s[e[0]] = e[1];
        if ("deprecation" in s) {
          const n = s.link && s.link.match(/<([^>]+)>; rel="deprecation"/),
            t = n && n.pop();
          a.warn(`[@octokit/request] "${e.method} ${e.url}" is deprecated. It is scheduled to be removed on ${s.sunset}${t ? `. See ${t}` : ""}`);
        }
        if (204 !== n && 205 !== n) {
          if ("HEAD" === e.method) {
            if (n < 400) return;
            throw new Yde(o.statusText, n, {
              response: {
                url: t,
                status: n,
                headers: s,
                data: void 0
              },
              request: e
            });
          }
          if (304 === n) throw new Yde("Not modified", n, {
            response: {
              url: t,
              status: n,
              headers: s,
              data: await zde(o)
            },
            request: e
          });
          if (n >= 400) {
            const a = await zde(o),
              r = new Yde(function (e) {
                if ("string" == typeof e) return e;
                if ("message" in e) return Array.isArray(e.errors) ? `${e.message}: ${e.errors.map(JSON.stringify).join(", ")}` : e.message;
                return `Unknown error: ${JSON.stringify(e)}`;
              }(a), n, {
                response: {
                  url: t,
                  status: n,
                  headers: s,
                  data: a
                },
                request: e
              });
            throw r;
          }
          return zde(o);
        }
      }).then(e => ({
        status: n,
        url: t,
        headers: s,
        data: e
      })).catch(a => {
        if (a instanceof Yde) throw a;
        if ("AbortError" === a.name) throw a;
        throw new Yde(a.message, 500, {
          request: e
        });
      });
    }
    async function zde(e) {
      const a = e.headers.get("content-type");
      return /application\/json/.test(a) ? e.json() : !a || /^text\/|charset=utf-8$/.test(a) ? e.text() : function (e) {
        return e.arrayBuffer();
      }(e);
    }
    const Xde = function e(a, n) {
      const t = a.defaults(n);
      return Object.assign((function (a, n) {
        const s = t.merge(a, n);
        if (!s.request || !s.request.hook) return Jde(t.parse(s));
        const o = (e, a) => Jde(t.parse(t.merge(e, a)));
        return Object.assign(o, {
          endpoint: t,
          defaults: e.bind(null, t)
        }), s.request.hook(o, s);
      }), {
        endpoint: t,
        defaults: e.bind(null, t)
      });
    }(Jme, {
      headers: {
        "user-agent": `octokit-request.js/6.2.8 ${Ome()}`
      }
    });
    var Qde = class extends Error {
        constructor(e, a, n) {
          super("Request failed due to following response errors:\n" + n.errors.map(e => ` - ${e.message}`).join("\n")), this.request = e, this.headers = a, this.response = n, this.name = "GraphqlResponseError", this.errors = n.errors, this.data = n.data, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
        }
      },
      Zde = ["method", "baseUrl", "url", "headers", "request", "query", "mediaType"],
      ele = ["query", "method", "url"],
      ale = /\/api\/v3\/?$/;
    function nle(e, a) {
      const n = e.defaults(a);
      return Object.assign((e, a) => function (e, a, n) {
        if (n) {
          if ("string" == typeof a && "query" in n) return Promise.reject(new Error('[@octokit/graphql] "query" cannot be used as variable name'));
          for (const e in n) if (ele.includes(e)) return Promise.reject(new Error(`[@octokit/graphql] "${e}" cannot be used as variable name`));
        }
        const t = "string" == typeof a ? Object.assign({
            query: a
          }, n) : a,
          s = Object.keys(t).reduce((e, a) => Zde.includes(a) ? (e[a] = t[a], e) : (e.variables || (e.variables = {}), e.variables[a] = t[a], e), {}),
          o = t.baseUrl || e.endpoint.DEFAULTS.baseUrl;
        return ale.test(o) && (s.url = o.replace(ale, "/api/graphql")), e(s).then(e => {
          if (e.data.errors) {
            const a = {};
            for (const n of Object.keys(e.headers)) a[n] = e.headers[n];
            throw new Qde(s, a, e.data);
          }
          return e.data.data;
        });
      }(n, e, a), {
        defaults: nle.bind(null, n),
        endpoint: n.endpoint
      });
    }
    nle(Xde, {
      headers: {
        "user-agent": `octokit-graphql.js/5.0.6 ${Ome()}`
      },
      method: "POST",
      url: "/graphql"
    });
    const tle = /^v1\./,
      sle = /^ghs_/,
      ole = /^ghu_/;
    async function rle(e) {
      const a = 3 === e.split(/\./).length,
        n = tle.test(e) || sle.test(e),
        t = ole.test(e);
      return {
        type: "token",
        token: e,
        tokenType: a ? "app" : n ? "installation" : t ? "user-to-server" : "oauth"
      };
    }
    async function ile(e, a, n, t) {
      const s = a.endpoint.merge(n, t);
      return s.headers.authorization = function (e) {
        return 3 === e.split(/\./).length ? `bearer ${e}` : `token ${e}`;
      }(e), a(s);
    }
    const mle = function (e) {
      if (!e) throw new Error("[@octokit/auth-token] No token passed to createTokenAuth");
      if ("string" != typeof e) throw new Error("[@octokit/auth-token] Token passed to createTokenAuth is not a string");
      return e = e.replace(/^(token|bearer) +/i, ""), Object.assign(rle.bind(null, e), {
        hook: ile.bind(null, e)
      });
    };
    var dle = "4.2.4",
      lle = class {
        static defaults(e) {
          return class extends this {
            constructor(...a) {
              const n = a[0] || {};
              super("function" != typeof e ? Object.assign({}, e, n, n.userAgent && e.userAgent ? {
                userAgent: `${n.userAgent} ${e.userAgent}`
              } : null) : e(n));
            }
          };
        }
        static plugin(...e) {
          var a;
          const n = this.plugins;
          return (a = class extends this {}).plugins = n.concat(e.filter(e => !n.includes(e))), a;
        }
        constructor(e = {}) {
          const a = new Mme.Collection(),
            n = {
              baseUrl: Xde.endpoint.DEFAULTS.baseUrl,
              headers: {},
              request: Object.assign({}, e.request, {
                hook: a.bind(null, "request")
              }),
              mediaType: {
                previews: [],
                format: ""
              }
            };
          var t;
          if (n.headers["user-agent"] = [e.userAgent, `octokit-core.js/${dle} ${Ome()}`].filter(Boolean).join(" "), e.baseUrl && (n.baseUrl = e.baseUrl), e.previews && (n.mediaType.previews = e.previews), e.timeZone && (n.headers["time-zone"] = e.timeZone), this.request = Xde.defaults(n), this.graphql = (t = this.request, nle(t, {
            method: "POST",
            url: "/graphql"
          })).defaults(n), this.log = Object.assign({
            debug: () => {},
            info: () => {},
            warn: console.warn.bind(console),
            error: console.error.bind(console)
          }, e.log), this.hook = a, e.authStrategy) {
            const {
                authStrategy: n,
                ...t
              } = e,
              s = n(Object.assign({
                request: this.request,
                log: this.log,
                octokit: this,
                octokitOptions: t
              }, e.auth));
            a.wrap("request", s.hook), this.auth = s;
          } else if (e.auth) {
            const n = mle(e.auth);
            a.wrap("request", n.hook), this.auth = n;
          } else this.auth = async () => ({
            type: "unauthenticated"
          });
          this.constructor.plugins.forEach(a => {
            Object.assign(this, a(this, e));
          });
        }
      };
    lle.VERSION = dle, lle.plugins = [];
    function ple(e) {
      e.hook.wrap("request", (a, n) => {
        e.log.debug("request", n);
        const t = Date.now(),
          s = e.request.endpoint.parse(n),
          o = s.url.replace(n.baseUrl, "");
        return a(n).then(a => (e.log.info(`${s.method} ${o} - ${a.status} in ${Date.now() - t}ms`), a)).catch(a => {
          throw e.log.info(`${s.method} ${o} - ${a.status} in ${Date.now() - t}ms`), a;
        });
      });
    }
    ple.VERSION = "1.0.4";
    function cle(e, a, n) {
      const t = "function" == typeof a ? a.endpoint(n) : e.request.endpoint(a, n),
        s = "function" == typeof a ? a : e.request,
        o = t.method,
        r = t.headers;
      let i = t.url;
      return {
        [Symbol.asyncIterator]: () => ({
          async next() {
            if (!i) return {
              done: !0
            };
            try {
              const e = function (e) {
                if (!e.data) return {
                  ...e,
                  data: []
                };
                if (!("total_count" in e.data) || "url" in e.data) return e;
                const a = e.data.incomplete_results,
                  n = e.data.repository_selection,
                  t = e.data.total_count;
                delete e.data.incomplete_results, delete e.data.repository_selection, delete e.data.total_count;
                const s = Object.keys(e.data)[0],
                  o = e.data[s];
                return e.data = o, void 0 !== a && (e.data.incomplete_results = a), void 0 !== n && (e.data.repository_selection = n), e.data.total_count = t, e;
              }(await s({
                method: o,
                url: i,
                headers: r
              }));
              return i = ((e.headers.link || "").match(/<([^>]+)>;\s*rel="next"/) || [])[1], {
                value: e
              };
            } catch (e) {
              if (409 !== e.status) throw e;
              return i = "", {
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
    function ule(e, a, n, t) {
      return "function" == typeof n && (t = n, n = void 0), Tle(e, [], cle(e, a, n)[Symbol.asyncIterator](), t);
    }
    function Tle(e, a, n, t) {
      return n.next().then(s => {
        if (s.done) return a;
        let o = !1;
        return a = a.concat(t ? t(s.value, (function () {
          o = !0;
        })) : s.value.data), o ? a : Tle(e, a, n, t);
      });
    }
    Object.assign(ule, {
      iterator: cle
    });
    function _le(e) {
      return {
        paginate: Object.assign(ule.bind(null, e), {
          iterator: cle.bind(null, e)
        })
      };
    }
    _le.VERSION = "6.1.2";