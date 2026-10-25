var Yr = H(Wr => {
  (() => {
    var e = {
        46: (o, s) => {
          "use strict";

          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.default = function (a, u, {
            signal: l
          } = {}) {
            return new Promise((c, d) => {
              function h() {
                l?.removeEventListener("abort", h), a.removeListener(u, v), a.removeListener("error", m);
              }
              function v(...w) {
                h(), c(w);
              }
              function m(w) {
                h(), d(w);
              }
              l?.addEventListener("abort", h), a.on(u, v), a.on("error", m);
            });
          };
        },
        54: function (o, s, a) {
          "use strict";

          var u = this && this.__importDefault || function (w) {
            return w && w.__esModule ? w : {
              default: w
            };
          };
          let l = a(361),
            c = u(a(374)),
            d = u(a(304)),
            h = c.default("agent-base");
          function v() {
            let {
              stack: w
            } = new Error();
            return typeof w == "string" && w.split(`
`).some(T => T.indexOf("(https.js:") !== -1 || T.indexOf("node:https:") !== -1);
          }
          function m(w, T) {
            return new m.Agent(w, T);
          }
          (function (w) {
            class T extends l.EventEmitter {
              constructor(L, k) {
                super();
                let O = k;
                typeof L == "function" ? this.callback = L : L && (O = L), this.timeout = null, O && typeof O.timeout == "number" && (this.timeout = O.timeout), this.maxFreeSockets = 1, this.maxSockets = 1, this.maxTotalSockets = 1 / 0, this.sockets = {}, this.freeSockets = {}, this.requests = {}, this.options = {};
              }
              get defaultPort() {
                return typeof this.explicitDefaultPort == "number" ? this.explicitDefaultPort : v() ? 443 : 80;
              }
              set defaultPort(L) {
                this.explicitDefaultPort = L;
              }
              get protocol() {
                return typeof this.explicitProtocol == "string" ? this.explicitProtocol : v() ? "https:" : "http:";
              }
              set protocol(L) {
                this.explicitProtocol = L;
              }
              callback(L, k, O) {
                throw new Error('"agent-base" has no default implementation, you must subclass and override `callback()`');
              }
              addRequest(L, k) {
                let O = Object.assign({}, k);
                typeof O.secureEndpoint != "boolean" && (O.secureEndpoint = v()), O.host == null && (O.host = "localhost"), O.port == null && (O.port = O.secureEndpoint ? 443 : 80), O.protocol == null && (O.protocol = O.secureEndpoint ? "https:" : "http:"), O.host && O.path && delete O.path, delete O.agent, delete O.hostname, delete O._defaultAgent, delete O.defaultPort, delete O.createConnection, L._last = !0, L.shouldKeepAlive = !1;
                let F = !1,
                  M = null,
                  _ = O.timeout || this.timeout,
                  b = y => {
                    L._hadError || (L.emit("error", y), L._hadError = !0);
                  },
                  x = () => {
                    M = null, F = !0;
                    let y = new Error(`A "socket" was not created for HTTP request before ${_}ms`);
                    y.code = "ETIMEOUT", b(y);
                  },
                  C = y => {
                    F || (M !== null && (clearTimeout(M), M = null), b(y));
                  },
                  p = y => {
                    if (F) return;
                    if (M != null && (clearTimeout(M), M = null), S = y, !!S && typeof S.addRequest == "function") return h("Callback returned another Agent instance %o", y.constructor.name), void y.addRequest(L, O);
                    var S;
                    if (y) return y.once("free", () => {
                      this.freeSocket(y, O);
                    }), void L.onSocket(y);
                    let A = new Error(`no Duplex stream was returned to agent-base for \`${L.method} ${L.path}\``);
                    b(A);
                  };
                if (typeof this.callback == "function") {
                  this.promisifiedCallback || (this.callback.length >= 3 ? (h("Converting legacy callback function to promise"), this.promisifiedCallback = d.default(this.callback)) : this.promisifiedCallback = this.callback), typeof _ == "number" && _ > 0 && (M = setTimeout(x, _)), "port" in O && typeof O.port != "number" && (O.port = Number(O.port));
                  try {
                    h("Resolving socket for %o request: %o", O.protocol, `${L.method} ${L.path}`), Promise.resolve(this.promisifiedCallback(L, O)).then(p, C);
                  } catch (y) {
                    Promise.reject(y).catch(C);
                  }
                } else b(new Error("`callback` is not defined"));
              }
              freeSocket(L, k) {
                h("Freeing socket %o %o", L.constructor.name, k), L.destroy();
              }
              destroy() {
                h("Destroying agent %o", this.constructor.name);
              }
            }
            w.Agent = T, w.prototype = w.Agent.prototype;
          })(m || (m = {})), o.exports = m;
        },
        304: (o, s) => {
          "use strict";

          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.default = function (a) {
            return function (u, l) {
              return new Promise((c, d) => {
                a.call(this, u, l, (h, v) => {
                  h ? d(h) : c(v);
                });
              });
            };
          };
        },
        370: function (o, s, a) {
          "use strict";

          var u = this && this.__awaiter || function (L, k, O, F) {
              return new (O || (O = Promise))((function (M, _) {
                function b(p) {
                  try {
                    C(F.next(p));
                  } catch (y) {
                    _(y);
                  }
                }
                function x(p) {
                  try {
                    C(F.throw(p));
                  } catch (y) {
                    _(y);
                  }
                }
                function C(p) {
                  var y;
                  p.done ? M(p.value) : (y = p.value, y instanceof O ? y : new O((function (S) {
                    S(y);
                  }))).then(b, x);
                }
                C((F = F.apply(L, k || [])).next());
              }));
            },
            l = this && this.__importDefault || function (L) {
              return L && L.__esModule ? L : {
                default: L
              };
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          });
          let c = l(a(808)),
            d = l(a(404)),
            h = l(a(310)),
            v = l(a(374)),
            m = l(a(46)),
            w = a(54),
            T = (0, v.default)("http-proxy-agent");
          class N extends w.Agent {
            constructor(k) {
              let O;
              if (O = typeof k == "string" ? h.default.parse(k) : k, !O) throw new Error("an HTTP(S) proxy server `host` and `port` must be specified!");
              T("Creating new HttpProxyAgent instance: %o", O), super(O);
              let F = Object.assign({}, O);
              var M;
              this.secureProxy = O.secureProxy || typeof (M = F.protocol) == "string" && /^https:?$/i.test(M), F.host = F.hostname || F.host, typeof F.port == "string" && (F.port = parseInt(F.port, 10)), !F.port && F.host && (F.port = this.secureProxy ? 443 : 80), F.host && F.path && (delete F.path, delete F.pathname), this.proxy = F;
            }
            callback(k, O) {
              return u(this, void 0, void 0, (function* () {
                let {
                    proxy: F,
                    secureProxy: M
                  } = this,
                  _ = h.default.parse(k.path),
                  b;
                if (_.protocol || (_.protocol = "http:"), _.hostname || (_.hostname = O.hostname || O.host || null), _.port == null && (O.port, 1) && (_.port = String(O.port)), _.port === "80" && (_.port = ""), k.path = h.default.format(_), F.auth && k.setHeader("Proxy-Authorization", `Basic ${Buffer.from(F.auth).toString("base64")}`), M ? (T("Creating `tls.Socket`: %o", F), b = d.default.connect(F)) : (T("Creating `net.Socket`: %o", F), b = c.default.connect(F)), k._header) {
                  let x, C;
                  T("Regenerating stored HTTP header string for request"), k._header = null, k._implicitHeader(), k.output && k.output.length > 0 ? (T("Patching connection write() output buffer with updated header"), x = k.output[0], C = x.indexOf(`\r
\r
`) + 4, k.output[0] = k._header + x.substring(C), T("Output buffer: %o", k.output)) : k.outputData && k.outputData.length > 0 && (T("Patching connection write() output buffer with updated header"), x = k.outputData[0].data, C = x.indexOf(`\r
\r
`) + 4, k.outputData[0].data = k._header + x.substring(C), T("Output buffer: %o", k.outputData[0].data));
                }
                return yield (0, m.default)(b, "connect"), b;
              }));
            }
          }
          s.default = N;
        },
        201: function (o, s, a) {
          "use strict";

          let u = (this && this.__importDefault || function (c) {
            return c && c.__esModule ? c : {
              default: c
            };
          })(a(370));
          function l(c) {
            return new u.default(c);
          }
          (function (c) {
            c.HttpProxyAgent = u.default, c.prototype = u.default.prototype;
          })(l || (l = {})), o.exports = l;
        },
        146: function (o, s, a) {
          "use strict";

          var u = this && this.__awaiter || function (O, F, M, _) {
              return new (M || (M = Promise))((function (b, x) {
                function C(S) {
                  try {
                    y(_.next(S));
                  } catch (A) {
                    x(A);
                  }
                }
                function p(S) {
                  try {
                    y(_.throw(S));
                  } catch (A) {
                    x(A);
                  }
                }
                function y(S) {
                  var A;
                  S.done ? b(S.value) : (A = S.value, A instanceof M ? A : new M((function (f) {
                    f(A);
                  }))).then(C, p);
                }
                y((_ = _.apply(O, F || [])).next());
              }));
            },
            l = this && this.__importDefault || function (O) {
              return O && O.__esModule ? O : {
                default: O
              };
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          });
          let c = l(a(808)),
            d = l(a(404)),
            h = l(a(310)),
            v = l(a(491)),
            m = l(a(374)),
            w = a(54),
            T = l(a(829)),
            N = m.default("https-proxy-agent:agent");
          class L extends w.Agent {
            constructor(F) {
              let M;
              if (M = typeof F == "string" ? h.default.parse(F) : F, !M) throw new Error("an HTTP(S) proxy server `host` and `port` must be specified!");
              N("creating new HttpsProxyAgent instance: %o", M), super(M);
              let _ = Object.assign({}, M);
              var b;
              this.secureProxy = M.secureProxy || typeof (b = _.protocol) == "string" && /^https:?$/i.test(b), _.host = _.hostname || _.host, typeof _.port == "string" && (_.port = parseInt(_.port, 10)), !_.port && _.host && (_.port = this.secureProxy ? 443 : 80), this.secureProxy && !("ALPNProtocols" in _) && (_.ALPNProtocols = ["http 1.1"]), _.host && _.path && (delete _.path, delete _.pathname), this.proxy = _;
            }
            callback(F, M) {
              return u(this, void 0, void 0, (function* () {
                let {
                    proxy: _,
                    secureProxy: b
                  } = this,
                  x;
                b ? (N("Creating `tls.Socket`: %o", _), x = d.default.connect(_)) : (N("Creating `net.Socket`: %o", _), x = c.default.connect(_));
                let C = Object.assign({}, _.headers),
                  p = `CONNECT ${M.host}:${M.port} HTTP/1.1\r
`;
                _.auth && (C["Proxy-Authorization"] = `Basic ${Buffer.from(_.auth).toString("base64")}`);
                let {
                  host: y,
                  port: S,
                  secureEndpoint: A
                } = M;
                (function (P, I) {
                  return !!(!I && P === 80 || I && P === 443);
                })(S, A) || (y += `:${S}`), C.Host = y, C.Connection = "close";
                for (let P of Object.keys(C)) p += `${P}: ${C[P]}\r
`;
                let f = T.default(x);
                x.write(`${p}\r
`);
                let {
                  statusCode: g,
                  buffered: E
                } = yield f;
                if (g === 200) {
                  if (F.once("socket", k), M.secureEndpoint) {
                    N("Upgrading socket connection to TLS");
                    let P = M.servername || M.host;
                    return d.default.connect(Object.assign(Object.assign({}, (function (I, ...D) {
                      let $ = {},
                        J;
                      for (J in I) D.includes(J) || ($[J] = I[J]);
                      return $;
                    })(M, "host", "hostname", "path", "port")), {
                      socket: x,
                      servername: P
                    }));
                  }
                  return x;
                }
                x.destroy();
                let R = new c.default.Socket({
                  writable: !1
                });
                return R.readable = !0, F.once("socket", P => {
                  N("replaying proxy buffer for failed request"), v.default(P.listenerCount("data") > 0), P.push(E), P.push(null);
                }), R;
              }));
            }
          }
          function k(O) {
            O.resume();
          }
          s.default = L;
        },
        18: function (o, s, a) {
          "use strict";

          let u = (this && this.__importDefault || function (c) {
            return c && c.__esModule ? c : {
              default: c
            };
          })(a(146));
          function l(c) {
            return new u.default(c);
          }
          (function (c) {
            c.HttpsProxyAgent = u.default, c.prototype = u.default.prototype;
          })(l || (l = {})), o.exports = l;
        },
        829: function (o, s, a) {
          "use strict";

          var u = this && this.__importDefault || function (c) {
            return c && c.__esModule ? c : {
              default: c
            };
          };
          Object.defineProperty(s, "__esModule", {
            value: !0
          });
          let l = u(a(374)).default("https-proxy-agent:parse-proxy-response");
          s.default = function (c) {
            return new Promise((d, h) => {
              let v = 0,
                m = [];
              function w() {
                let L = c.read();
                L ? (function (k) {
                  m.push(k), v += k.length;
                  let O = Buffer.concat(m, v);
                  if (O.indexOf(`\r
\r
`) === -1) return l("have not received end of HTTP headers yet..."), void w();
                  let F = O.toString("ascii", 0, O.indexOf(`\r
`)),
                    M = +F.split(" ")[1];
                  l("got proxy server response: %o", F), d({
                    statusCode: M,
                    buffered: O
                  });
                })(L) : c.once("readable", w);
              }
              function T(L) {
                l("onclose had error %o", L);
              }
              function N() {
                l("onend");
              }
              c.on("error", (function L(k) {
                c.removeListener("end", N), c.removeListener("error", L), c.removeListener("close", T), c.removeListener("readable", w), l("onerror %o", k), h(k);
              })), c.on("close", T), c.on("end", N), w();
            });
          };
        },
        539: function (o, s, a) {
          "use strict";

          var u,
            l = this && this.__extends || (u = function (b, x) {
              return u = Object.setPrototypeOf || {
                __proto__: []
              } instanceof Array && function (C, p) {
                C.__proto__ = p;
              } || function (C, p) {
                for (var y in p) Object.prototype.hasOwnProperty.call(p, y) && (C[y] = p[y]);
              }, u(b, x);
            }, function (b, x) {
              if (typeof x != "function" && x !== null) throw new TypeError("Class extends value " + String(x) + " is not a constructor or null");
              function C() {
                this.constructor = b;
              }
              u(b, x), b.prototype = x === null ? Object.create(x) : (C.prototype = x.prototype, new C());
            }),
            c = this && this.__assign || function () {
              return c = Object.assign || function (b) {
                for (var x, C = 1, p = arguments.length; C < p; C++) for (var y in x = arguments[C]) Object.prototype.hasOwnProperty.call(x, y) && (b[y] = x[y]);
                return b;
              }, c.apply(this, arguments);
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.getErrorStatusDescription = s.xhr = s.configure = void 0;
          var d = a(685),
            h = a(687),
            v = a(310),
            m = a(472),
            w = a(796),
            T = a(201),
            N = a(18);
          if (process.env.VSCODE_NLS_CONFIG) {
            var L = process.env.VSCODE_NLS_CONFIG;
            m.config(JSON.parse(L));
          }
          var k = m.loadMessageBundle(),
            O = void 0,
            F = !0;
          function M(b) {
            var x;
            return new Promise((function (C, p) {
              var y = (0, v.parse)(b.url),
                S = {
                  hostname: y.hostname,
                  agent: !!b.agent && b.agent,
                  port: y.port ? parseInt(y.port) : y.protocol === "https:" ? 443 : 80,
                  path: y.path,
                  method: b.type || "GET",
                  headers: b.headers,
                  rejectUnauthorized: typeof b.strictSSL != "boolean" || b.strictSSL
                };
              b.user && b.password && (S.auth = b.user + ":" + b.password);
              var A = function (f) {
                if (f.statusCode >= 300 && f.statusCode < 400 && b.followRedirects && b.followRedirects > 0 && f.headers.location) {
                  var g = f.headers.location;
                  g.startsWith("/") && (g = (0, v.format)({
                    protocol: y.protocol,
                    hostname: y.hostname,
                    port: y.port,
                    pathname: g
                  })), C(M((function (E) {
                    for (var R = [], P = 1; P < arguments.length; P++) R[P - 1] = arguments[P];
                    return R.forEach((function (I) {
                      return Object.keys(I).forEach((function (D) {
                        return E[D] = I[D];
                      }));
                    })), E;
                  })({}, b, {
                    url: g,
                    followRedirects: b.followRedirects - 1
                  })));
                } else C({
                  req: x,
                  res: f
                });
              };
              (x = y.protocol === "https:" ? h.request(S, A) : d.request(S, A)).on("error", p), b.timeout && x.setTimeout(b.timeout), b.data && x.write(b.data), x.end(), b.token && (b.token.isCancellationRequested && x.destroy(new _()), b.token.onCancellationRequested((function () {
                x.destroy(new _());
              })));
            }));
          }
          s.configure = function (b, x) {
            O = b, F = x;
          }, s.xhr = function (b) {
            return typeof (b = c({}, b)).strictSSL != "boolean" && (b.strictSSL = F), b.agent || (b.agent = (function (x, C) {
              C === void 0 && (C = {});
              var p = (0, v.parse)(x),
                y = C.proxyUrl || (function (f) {
                  return f.protocol === "http:" ? process.env.HTTP_PROXY || process.env.http_proxy || null : f.protocol === "https:" && (process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy) || null;
                })(p);
              if (!y) return null;
              var S = (0, v.parse)(y);
              if (!/^https?:$/.test(S.protocol)) return null;
              var A = {
                host: S.hostname,
                port: Number(S.port),
                auth: S.auth,
                rejectUnauthorized: typeof C.strictSSL != "boolean" || C.strictSSL,
                protocol: S.protocol
              };
              return p.protocol === "http:" ? T(A) : N(A);
            })(b.url, {
              proxyUrl: O,
              strictSSL: F
            })), typeof b.followRedirects != "number" && (b.followRedirects = 5), M(b).then((function (x) {
              return new Promise((function (C, p) {
                var y,
                  S,
                  A = x.res,
                  f = A,
                  g = !1,
                  E = A.headers && A.headers["content-encoding"];
                if (E && (y = b.type, S = x.res.statusCode, !(y === "HEAD" || S >= 100 && S < 200 || S === 204 || S === 304))) {
                  var R = {
                    flush: w.constants.Z_SYNC_FLUSH,
                    finishFlush: w.constants.Z_SYNC_FLUSH
                  };
                  if (E === "gzip") {
                    var P = w.createGunzip(R);
                    A.pipe(P), f = P;
                  } else if (E === "deflate") {
                    var I = w.createInflate(R);
                    A.pipe(I), f = I;
                  }
                }
                var D = [];
                f.on("data", (function ($) {
                  return D.push($);
                })), f.on("end", (function () {
                  if (!g) {
                    if (g = !0, b.followRedirects > 0 && (A.statusCode >= 300 && A.statusCode <= 303 || A.statusCode === 307)) {
                      var $ = A.headers.location;
                      if ($.startsWith("/")) {
                        var J = (0, v.parse)(b.url);
                        $ = (0, v.format)({
                          protocol: J.protocol,
                          hostname: J.hostname,
                          port: J.port,
                          pathname: $
                        });
                      }
                      if ($) {
                        var X = {
                          type: b.type,
                          url: $,
                          user: b.user,
                          password: b.password,
                          headers: b.headers,
                          timeout: b.timeout,
                          followRedirects: b.followRedirects - 1,
                          data: b.data,
                          token: b.token
                        };
                        return void (0, s.xhr)(X).then(C, p);
                      }
                    }
                    var re = Buffer.concat(D),
                      W = {
                        responseText: re.toString(),
                        body: re,
                        status: A.statusCode,
                        headers: A.headers || {}
                      };
                    A.statusCode >= 200 && A.statusCode < 300 || A.statusCode === 1223 ? C(W) : p(W);
                  }
                })), f.on("error", (function ($) {
                  var J;
                  J = _.is($) ? $ : {
                    responseText: k("error", "Unable to access {0}. Error: {1}", b.url, $.message),
                    body: Buffer.concat(D),
                    status: 500,
                    headers: {}
                  }, g = !0, p(J);
                })), b.token && (b.token.isCancellationRequested && f.destroy(new _()), b.token.onCancellationRequested((function () {
                  f.destroy(new _());
                })));
              }));
            }), (function (x) {
              var C;
              return C = _.is(x) ? x : {
                responseText: b.agent ? k("error.cannot.connect.proxy", "Unable to connect to {0} through a proxy. Error: {1}", b.url, x.message) : k("error.cannot.connect", "Unable to connect to {0}. Error: {1}", b.url, x.message),
                body: Buffer.concat([]),
                status: 404,
                headers: {}
              }, Promise.reject(C);
            }));
          }, s.getErrorStatusDescription = function (b) {
            if (!(b < 400)) switch (b) {
              case 400:
                return k("status.400", "Bad request. The request cannot be fulfilled due to bad syntax.");
              case 401:
                return k("status.401", "Unauthorized. The server is refusing to respond.");
              case 403:
                return k("status.403", "Forbidden. The server is refusing to respond.");
              case 404:
                return k("status.404", "Not Found. The requested location could not be found.");
              case 405:
                return k("status.405", "Method not allowed. A request was made using a request method not supported by that location.");
              case 406:
                return k("status.406", "Not Acceptable. The server can only generate a response that is not accepted by the client.");
              case 407:
                return k("status.407", "Proxy Authentication Required. The client must first authenticate itself with the proxy.");
              case 408:
                return k("status.408", "Request Timeout. The server timed out waiting for the request.");
              case 409:
                return k("status.409", "Conflict. The request could not be completed because of a conflict in the request.");
              case 410:
                return k("status.410", "Gone. The requested page is no longer available.");
              case 411:
                return k("status.411", 'Length Required. The "Content-Length" is not defined.');
              case 412:
                return k("status.412", "Precondition Failed. The precondition given in the request evaluated to false by the server.");
              case 413:
                return k("status.413", "Request Entity Too Large. The server will not accept the request, because the request entity is too large.");
              case 414:
                return k("status.414", "Request-URI Too Long. The server will not accept the request, because the URL is too long.");
              case 415:
                return k("status.415", "Unsupported Media Type. The server will not accept the request, because the media type is not supported.");
              case 500:
                return k("status.500", "Internal Server Error.");
              case 501:
                return k("status.501", "Not Implemented. The server either does not recognize the request method, or it lacks the ability to fulfill the request.");
              case 502:
                return k("status.502", "Bad Gateway. The upstream server did not respond.");
              case 503:
                return k("status.503", "Service Unavailable. The server is currently unavailable (overloaded or down).");
              default:
                return k("status.416", "HTTP status code {0}", b);
            }
          };
          var _ = (function (b) {
            function x() {
              var C = b.call(this, "The user aborted a request") || this;
              return C.name = "AbortError", Object.setPrototypeOf(C, x.prototype), C;
            }
            return l(x, b), x.is = function (C) {
              return C instanceof x;
            }, x;
          })(Error);
        },
        800: (o, s, a) => {
          "use strict";

          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.config = s.loadMessageBundle = s.localize = s.format = s.setPseudo = s.isPseudo = s.isDefined = s.BundleFormat = s.MessageFormat = void 0;
          var u,
            l,
            c,
            d = a(926);
          function h(m) {
            return m !== void 0;
          }
          function v(m, w) {
            return s.isPseudo && (m = "\uFF3B" + m.replace(/[aouei]/g, "$&$&") + "\uFF3D"), w.length === 0 ? m : m.replace(/\{(\d+)\}/g, (function (T, N) {
              var L = N[0],
                k = w[L],
                O = T;
              return typeof k == "string" ? O = k : typeof k != "number" && typeof k != "boolean" && k != null || (O = String(k)), O;
            }));
          }
          (c = s.MessageFormat || (s.MessageFormat = {})).file = "file", c.bundle = "bundle", c.both = "both", (l = s.BundleFormat || (s.BundleFormat = {})).standalone = "standalone", l.languagePack = "languagePack", (function (m) {
            m.is = function (w) {
              var T = w;
              return T && h(T.key) && h(T.comment);
            };
          })(u || (u = {})), s.isDefined = h, s.isPseudo = !1, s.setPseudo = function (m) {
            s.isPseudo = m;
          }, s.format = v, s.localize = function (m, w) {
            for (var T = [], N = 2; N < arguments.length; N++) T[N - 2] = arguments[N];
            return v(w, T);
          }, s.loadMessageBundle = function (m) {
            return (0, d.default)().loadMessageBundle(m);
          }, s.config = function (m) {
            return (0, d.default)().config(m);
          };
        },
        926: (o, s) => {
          "use strict";

          var a;
          function u() {
            if (a === void 0) throw new Error("No runtime abstraction layer installed");
            return a;
          }
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), (function (l) {
            l.install = function (c) {
              if (c === void 0) throw new Error("No runtime abstraction layer provided");
              a = c;
            };
          })(u || (u = {})), s.default = u;
        },
        472: (o, s, a) => {
          "use strict";

          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.config = s.loadMessageBundle = s.BundleFormat = s.MessageFormat = void 0;
          var u = a(17),
            l = a(147),
            c = a(926),
            d = a(800),
            h = a(800);
          Object.defineProperty(s, "MessageFormat", {
            enumerable: !0,
            get: function () {
              return h.MessageFormat;
            }
          }), Object.defineProperty(s, "BundleFormat", {
            enumerable: !0,
            get: function () {
              return h.BundleFormat;
            }
          });
          var v,
            m,
            w = Object.prototype.toString;
          function T(x) {
            return w.call(x) === "[object Number]";
          }
          function N(x) {
            return w.call(x) === "[object String]";
          }
          function L(x) {
            return JSON.parse(l.readFileSync(x, "utf8"));
          }
          function k(x) {
            return function (C, p) {
              for (var y = [], S = 2; S < arguments.length; S++) y[S - 2] = arguments[S];
              return T(C) ? C >= x.length ? void console.error(`Broken localize call found. Index out of bounds. Stacktrace is
: `.concat(new Error("").stack)) : (0, d.format)(x[C], y) : N(p) ? (console.warn("Message ".concat(p, " didn't get externalized correctly.")), (0, d.format)(p, y)) : void console.error(`Broken localize call found. Stacktrace is
: `.concat(new Error("").stack));
            };
          }
          function O(x, C) {
            return v[x] = C, C;
          }
          function F(x) {
            try {
              return (function (C) {
                var p = L(u.join(C, "nls.metadata.json")),
                  y = Object.create(null);
                for (var S in p) {
                  var A = p[S];
                  y[S] = A.messages;
                }
                return y;
              })(x);
            } catch (C) {
              return void console.log("Generating default bundle from meta data failed.", C);
            }
          }
          function M(x, C) {
            var p;
            if (m.languagePackSupport === !0 && m.cacheRoot !== void 0 && m.languagePackId !== void 0 && m.translationsConfigFile !== void 0 && m.translationsConfig !== void 0) try {
              p = (function (S, A) {
                var f,
                  g,
                  E,
                  R = u.join(m.cacheRoot, "".concat(S.id, "-").concat(S.hash, ".json")),
                  P = !1,
                  I = !1;
                try {
                  return f = JSON.parse(l.readFileSync(R, {
                    encoding: "utf8",
                    flag: "r"
                  })), g = R, E = new Date(), l.utimes(g, E, E, (function () {})), f;
                } catch (D) {
                  if (D.code === "ENOENT") I = !0;else {
                    if (!(D instanceof SyntaxError)) throw D;
                    console.log("Syntax error parsing message bundle: ".concat(D.message, ".")), l.unlink(R, (function ($) {
                      $ && console.error("Deleting corrupted bundle ".concat(R, " failed."));
                    })), P = !0;
                  }
                }
                if (f = (function (D, $) {
                  var J = m.translationsConfig[D.id];
                  if (J) {
                    var X = L(J).contents,
                      re = L(u.join($, "nls.metadata.json")),
                      W = Object.create(null);
                    for (var Te in re) {
                      var et = re[Te],
                        q = X["".concat(D.outDir, "/").concat(Te)];
                      if (q) {
                        for (var Q = [], j = 0; j < et.keys.length; j++) {
                          var V = et.keys[j],
                            Z = q[N(V) ? V : V.key];
                          Z === void 0 && (Z = et.messages[j]), Q.push(Z);
                        }
                        W[Te] = Q;
                      } else W[Te] = et.messages;
                    }
                    return W;
                  }
                })(S, A), !f || P) return f;
                if (I) try {
                  l.writeFileSync(R, JSON.stringify(f), {
                    encoding: "utf8",
                    flag: "wx"
                  });
                } catch (D) {
                  if (D.code === "EEXIST") return f;
                  throw D;
                }
                return f;
              })(x, C);
            } catch (S) {
              console.log("Load or create bundle failed ", S);
            }
            if (!p) {
              if (m.languagePackSupport) return F(C);
              var y = (function (S) {
                for (var A = m.language; A;) {
                  var f = u.join(S, "nls.bundle.".concat(A, ".json"));
                  if (l.existsSync(f)) return f;
                  var g = A.lastIndexOf("-");
                  A = g > 0 ? A.substring(0, g) : void 0;
                }
                if (A === void 0 && (f = u.join(S, "nls.bundle.json"), l.existsSync(f))) return f;
              })(C);
              if (y) try {
                return L(y);
              } catch (S) {
                console.log("Loading in the box message bundle failed.", S);
              }
              p = F(C);
            }
            return p;
          }
          function _(x) {
            if (!x) return d.localize;
            var C = u.extname(x);
            if (C && (x = x.substr(0, x.length - C.length)), m.messageFormat === d.MessageFormat.both || m.messageFormat === d.MessageFormat.bundle) {
              var p = (function (P) {
                for (var I, D = u.dirname(P); I = u.join(D, "nls.metadata.header.json"), !l.existsSync(I);) {
                  var $ = u.dirname(D);
                  if ($ === D) {
                    I = void 0;
                    break;
                  }
                  D = $;
                }
                return I;
              })(x);
              if (p) {
                var y = u.dirname(p),
                  S = v[y];
                if (S === void 0) try {
                  var A = JSON.parse(l.readFileSync(p, "utf8"));
                  try {
                    var f = M(A, y);
                    S = O(y, f ? {
                      header: A,
                      nlsBundle: f
                    } : null);
                  } catch (P) {
                    console.error("Failed to load nls bundle", P), S = O(y, null);
                  }
                } catch (P) {
                  console.error("Failed to read header file", P), S = O(y, null);
                }
                if (S) {
                  var g = x.substr(y.length + 1).replace(/\\/g, "/"),
                    E = S.nlsBundle[g];
                  return E === void 0 ? (console.error("Messages for file ".concat(x, " not found. See console for details.")), function () {
                    return "Messages not found.";
                  }) : k(E);
                }
              }
            }
            if (m.messageFormat === d.MessageFormat.both || m.messageFormat === d.MessageFormat.file) try {
              var R = L((function (P) {
                var I;
                if (!(m.cacheLanguageResolution && I)) {
                  if (d.isPseudo || !m.language) I = ".nls.json";else for (var D = m.language; D;) {
                    var $ = ".nls." + D + ".json";
                    if (l.existsSync(P + $)) {
                      I = $;
                      break;
                    }
                    var J = D.lastIndexOf("-");
                    J > 0 ? D = D.substring(0, J) : (I = ".nls.json", D = null);
                  }
                  m.cacheLanguageResolution;
                }
                return P + I;
              })(x));
              return Array.isArray(R) ? k(R) : (0, d.isDefined)(R.messages) && (0, d.isDefined)(R.keys) ? k(R.messages) : (console.error("String bundle '".concat(x, "' uses an unsupported format.")), function () {
                return "File bundle has unsupported format. See console for details";
              });
            } catch (P) {
              P.code !== "ENOENT" && console.error("Failed to load single file bundle", P);
            }
            return console.error("Failed to load message bundle for file ".concat(x)), function () {
              return "Failed to load message bundle. See console for details.";
            };
          }
          function b(x) {
            return x && (N(x.locale) && (m.locale = x.locale.toLowerCase(), m.language = m.locale, v = Object.create(null)), x.messageFormat !== void 0 && (m.messageFormat = x.messageFormat), x.bundleFormat === d.BundleFormat.standalone && m.languagePackSupport === !0 && (m.languagePackSupport = !1)), (0, d.setPseudo)(m.locale === "pseudo"), _;
          }
          (function () {
            if (m = {
              locale: void 0,
              language: void 0,
              languagePackSupport: !1,
              cacheLanguageResolution: !0,
              messageFormat: d.MessageFormat.bundle
            }, N(process.env.VSCODE_NLS_CONFIG)) try {
              var x = JSON.parse(process.env.VSCODE_NLS_CONFIG),
                C = void 0;
              if (x.availableLanguages) {
                var p = x.availableLanguages["*"];
                N(p) && (C = p);
              }
              if (N(x.locale) && (m.locale = x.locale.toLowerCase()), C === void 0 ? m.language = m.locale : C !== "en" && (m.language = C), (function (S) {
                return S === !0 || S === !1;
              })(x._languagePackSupport) && (m.languagePackSupport = x._languagePackSupport), N(x._cacheRoot) && (m.cacheRoot = x._cacheRoot), N(x._languagePackId) && (m.languagePackId = x._languagePackId), N(x._translationsConfigFile)) {
                m.translationsConfigFile = x._translationsConfigFile;
                try {
                  m.translationsConfig = L(m.translationsConfigFile);
                } catch {
                  if (x._corruptedFile) {
                    var y = u.dirname(x._corruptedFile);
                    l.exists(y, (function (A) {
                      A && l.writeFile(x._corruptedFile, "corrupted", "utf8", (function (f) {
                        console.error(f);
                      }));
                    }));
                  }
                }
              }
            } catch {}
            (0, d.setPseudo)(m.locale === "pseudo"), v = Object.create(null);
          })(), s.loadMessageBundle = _, s.config = b, c.default.install(Object.freeze({
            loadMessageBundle: _,
            config: b
          }));
        },
        374: (o, s) => {
          function a() {}
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.default = function (u) {
            return a;
          };
        },
        491: o => {
          "use strict";

          o.exports = require("assert");
        },
        361: o => {
          "use strict";

          o.exports = require("events");
        },
        147: o => {
          "use strict";

          o.exports = require("fs");
        },
        685: o => {
          "use strict";

          o.exports = require("http");
        },
        687: o => {
          "use strict";

          o.exports = require("https");
        },
        808: o => {
          "use strict";

          o.exports = require("net");
        },
        17: o => {
          "use strict";

          o.exports = require("path");
        },
        404: o => {
          "use strict";

          o.exports = require("tls");
        },
        310: o => {
          "use strict";

          o.exports = require("url");
        },
        796: o => {
          "use strict";

          o.exports = require("zlib");
        }
      },
      t = {},
      n = (function o(s) {
        var a = t[s];
        if (a !== void 0) return a.exports;
        var u = t[s] = {
          exports: {}
        };
        return e[s].call(u.exports, u, u.exports, o), u.exports;
      })(539),
      r = Wr;
    for (var i in n) r[i] = n[i];
    n.__esModule && Object.defineProperty(r, "__esModule", {
      value: !0
    });
  })();
});