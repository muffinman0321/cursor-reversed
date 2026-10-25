var _m = B(vm => {
  "use strict";

  (() => {
    var e = {
        747: (o, s, a) => {
          "use strict";

          var p,
            c = Object.defineProperty,
            l = Object.getOwnPropertyDescriptor,
            x = Object.getOwnPropertyNames,
            f = Object.prototype.hasOwnProperty,
            _ = {};
          ((h, d) => {
            for (var R in d) c(h, R, {
              get: d[R],
              enumerable: !0
            });
          })(_, {
            config: () => T,
            t: () => m
          }), o.exports = (p = _, ((h, d, R, E) => {
            if (d && typeof d == "object" || typeof d == "function") for (let O of x(d)) f.call(h, O) || O === void 0 || c(h, O, {
              get: () => d[O],
              enumerable: !(E = l(d, O)) || E.enumerable
            });
            return h;
          })(c({}, "__esModule", {
            value: !0
          }), p));
          var y,
            w = a(896),
            S = a(943);
          function T(h) {
            if ("contents" in h) y = typeof h.contents == "string" ? JSON.parse(h.contents) : h.contents;else if ("fsPath" in h) {
              let R = (d = h.fsPath, (0, w.readFileSync)(d, "utf8")),
                E = JSON.parse(R);
              y = D(E) ? E.contents.bundle : E;
            } else {
              var d;
              if (h.uri) {
                let R = h.uri;
                return typeof h.uri == "string" && (R = new URL(h.uri)), new Promise((E, O) => {
                  (async function (P) {
                    if (P.protocol === "file:") return await (0, S.readFile)(P, "utf8");
                    if (P.protocol === "http:" || P.protocol === "https:") {
                      let g = await fetch(P.toString(), {
                        headers: {
                          "Accept-Encoding": "gzip, deflate",
                          Accept: "application/json"
                        },
                        redirect: "follow"
                      });
                      if (!g.ok) {
                        let C = `Unexpected ${g.status} response while trying to read ${P}`;
                        try {
                          C += `: ${await g.text()}`;
                        } catch {}
                        throw new Error(C);
                      }
                      return await g.text();
                    }
                    throw new Error("Unsupported protocol");
                  })(R).then(P => {
                    try {
                      let g = JSON.parse(P);
                      y = D(g) ? g.contents.bundle : g, E();
                    } catch (g) {
                      O(g);
                    }
                  }).catch(P => {
                    O(P);
                  });
                });
              }
            }
          }
          function m(...h) {
            let d = h[0],
              R,
              E,
              O;
            if (typeof d == "string") R = d, E = d, h.splice(0, 1), O = h && typeof h[0] == "object" ? h[0] : h;else {
              if (d instanceof Array) {
                let g = h.slice(1);
                if (d.length !== g.length + 1) throw new Error("expected a string as the first argument to l10n.t");
                let C = d[0];
                for (let j = 1; j < d.length; j++) C += `{${j - 1}}` + d[j];
                return m(C, ...g);
              }
              E = d.message, R = E, d.comment && d.comment.length > 0 && (R += `/${Array.isArray(d.comment) ? d.comment.join("") : d.comment}`), O = d.args ?? {};
            }
            let P = y?.[R];
            return P ? typeof P == "string" ? v(P, O) : P.comment ? v(P.message, O) : v(E, O) : v(E, O);
          }
          var u = /{([^}]+)}/g;
          function v(h, d) {
            return Object.keys(d).length === 0 ? h : h.replace(u, (R, E) => d[E] ?? R);
          }
          function D(h) {
            return !(typeof h?.contents?.bundle != "object" || typeof h?.version != "string");
          }
        },
        544: function (o, s, a) {
          "use strict";

          var p = this && this.__createBinding || (Object.create ? function (y, w, S, T) {
              T === void 0 && (T = S);
              var m = Object.getOwnPropertyDescriptor(w, S);
              m && !("get" in m ? !w.__esModule : m.writable || m.configurable) || (m = {
                enumerable: !0,
                get: function () {
                  return w[S];
                }
              }), Object.defineProperty(y, T, m);
            } : function (y, w, S, T) {
              T === void 0 && (T = S), y[T] = w[S];
            }),
            c = this && this.__setModuleDefault || (Object.create ? function (y, w) {
              Object.defineProperty(y, "default", {
                enumerable: !0,
                value: w
              });
            } : function (y, w) {
              y.default = w;
            }),
            l = this && this.__importStar || function (y) {
              if (y && y.__esModule) return y;
              var w = {};
              if (y != null) for (var S in y) S !== "default" && Object.prototype.hasOwnProperty.call(y, S) && p(w, y, S);
              return c(w, y), w;
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.req = s.json = s.toBuffer = void 0;
          let x = l(a(611)),
            f = l(a(692));
          async function _(y) {
            let w = 0,
              S = [];
            for await (let T of y) w += T.length, S.push(T);
            return Buffer.concat(S, w);
          }
          s.toBuffer = _, s.json = async function (y) {
            let w = (await _(y)).toString("utf8");
            try {
              return JSON.parse(w);
            } catch (S) {
              let T = S;
              throw T.message += ` (input: ${w})`, T;
            }
          }, s.req = function (y, w = {}) {
            let S = ((typeof y == "string" ? y : y.href).startsWith("https:") ? f : x).request(y, w),
              T = new Promise((m, u) => {
                S.once("response", m).once("error", u).end();
              });
            return S.then = T.then.bind(T), S;
          };
        },
        917: function (o, s, a) {
          "use strict";

          var p = this && this.__createBinding || (Object.create ? function (T, m, u, v) {
              v === void 0 && (v = u);
              var D = Object.getOwnPropertyDescriptor(m, u);
              D && !("get" in D ? !m.__esModule : D.writable || D.configurable) || (D = {
                enumerable: !0,
                get: function () {
                  return m[u];
                }
              }), Object.defineProperty(T, v, D);
            } : function (T, m, u, v) {
              v === void 0 && (v = u), T[v] = m[u];
            }),
            c = this && this.__setModuleDefault || (Object.create ? function (T, m) {
              Object.defineProperty(T, "default", {
                enumerable: !0,
                value: m
              });
            } : function (T, m) {
              T.default = m;
            }),
            l = this && this.__importStar || function (T) {
              if (T && T.__esModule) return T;
              var m = {};
              if (T != null) for (var u in T) u !== "default" && Object.prototype.hasOwnProperty.call(T, u) && p(m, T, u);
              return c(m, T), m;
            },
            x = this && this.__exportStar || function (T, m) {
              for (var u in T) u === "default" || Object.prototype.hasOwnProperty.call(m, u) || p(m, T, u);
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.Agent = void 0;
          let f = l(a(278)),
            _ = l(a(611)),
            y = a(692);
          x(a(544), s);
          let w = Symbol("AgentBaseInternalState");
          class S extends _.Agent {
            constructor(m) {
              super(m), this[w] = {};
            }
            isSecureEndpoint(m) {
              if (m) {
                if (typeof m.secureEndpoint == "boolean") return m.secureEndpoint;
                if (typeof m.protocol == "string") return m.protocol === "https:";
              }
              let {
                stack: u
              } = new Error();
              return typeof u == "string" && u.split(`
`).some(v => v.indexOf("(https.js:") !== -1 || v.indexOf("node:https:") !== -1);
            }
            incrementSockets(m) {
              if (this.maxSockets === 1 / 0 && this.maxTotalSockets === 1 / 0) return null;
              this.sockets[m] || (this.sockets[m] = []);
              let u = new f.Socket({
                writable: !1
              });
              return this.sockets[m].push(u), this.totalSocketCount++, u;
            }
            decrementSockets(m, u) {
              if (!this.sockets[m] || u === null) return;
              let v = this.sockets[m],
                D = v.indexOf(u);
              D !== -1 && (v.splice(D, 1), this.totalSocketCount--, v.length === 0 && delete this.sockets[m]);
            }
            getName(m) {
              return (typeof m.secureEndpoint == "boolean" ? m.secureEndpoint : this.isSecureEndpoint(m)) ? y.Agent.prototype.getName.call(this, m) : super.getName(m);
            }
            createSocket(m, u, v) {
              let D = {
                  ...u,
                  secureEndpoint: this.isSecureEndpoint(u)
                },
                h = this.getName(D),
                d = this.incrementSockets(h);
              Promise.resolve().then(() => this.connect(m, D)).then(R => {
                if (this.decrementSockets(h, d), R instanceof _.Agent) return R.addRequest(m, D);
                this[w].currentSocket = R, super.createSocket(m, u, v);
              }, R => {
                this.decrementSockets(h, d), v(R);
              });
            }
            createConnection() {
              let m = this[w].currentSocket;
              if (this[w].currentSocket = void 0, !m) throw new Error("No socket was returned in the `connect()` function");
              return m;
            }
            get defaultPort() {
              return this[w].defaultPort ?? (this.protocol === "https:" ? 443 : 80);
            }
            set defaultPort(m) {
              this[w] && (this[w].defaultPort = m);
            }
            get protocol() {
              return this[w].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:");
            }
            set protocol(m) {
              this[w] && (this[w].protocol = m);
            }
          }
          s.Agent = S;
        },
        645: function (o, s, a) {
          "use strict";

          var p = this && this.__createBinding || (Object.create ? function (D, h, d, R) {
              R === void 0 && (R = d);
              var E = Object.getOwnPropertyDescriptor(h, d);
              E && !("get" in E ? !h.__esModule : E.writable || E.configurable) || (E = {
                enumerable: !0,
                get: function () {
                  return h[d];
                }
              }), Object.defineProperty(D, R, E);
            } : function (D, h, d, R) {
              R === void 0 && (R = d), D[R] = h[d];
            }),
            c = this && this.__setModuleDefault || (Object.create ? function (D, h) {
              Object.defineProperty(D, "default", {
                enumerable: !0,
                value: h
              });
            } : function (D, h) {
              D.default = h;
            }),
            l = this && this.__importStar || function (D) {
              if (D && D.__esModule) return D;
              var h = {};
              if (D != null) for (var d in D) d !== "default" && Object.prototype.hasOwnProperty.call(D, d) && p(h, D, d);
              return c(h, D), h;
            },
            x = this && this.__importDefault || function (D) {
              return D && D.__esModule ? D : {
                default: D
              };
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.HttpProxyAgent = void 0;
          let f = l(a(278)),
            _ = l(a(756)),
            y = x(a(150)),
            w = a(434),
            S = a(917),
            T = a(16),
            m = (0, y.default)("http-proxy-agent");
          class u extends S.Agent {
            constructor(h, d) {
              super(d), this.proxy = typeof h == "string" ? new T.URL(h) : h, this.proxyHeaders = d?.headers ?? {}, m("Creating new HttpProxyAgent instance: %o", this.proxy.href);
              let R = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                E = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
              this.connectOpts = {
                ...(d ? v(d, "headers") : null),
                host: R,
                port: E
              };
            }
            addRequest(h, d) {
              h._header = null, this.setRequestProps(h, d), super.addRequest(h, d);
            }
            setRequestProps(h, d) {
              let {
                  proxy: R
                } = this,
                E = `${d.secureEndpoint ? "https:" : "http:"}//${h.getHeader("host") || "localhost"}`,
                O = new T.URL(h.path, E);
              d.port !== 80 && (O.port = String(d.port)), h.path = String(O);
              let P = typeof this.proxyHeaders == "function" ? this.proxyHeaders() : {
                ...this.proxyHeaders
              };
              if (R.username || R.password) {
                let g = `${decodeURIComponent(R.username)}:${decodeURIComponent(R.password)}`;
                P["Proxy-Authorization"] = `Basic ${Buffer.from(g).toString("base64")}`;
              }
              P["Proxy-Connection"] || (P["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close");
              for (let g of Object.keys(P)) {
                let C = P[g];
                C && h.setHeader(g, C);
              }
            }
            async connect(h, d) {
              let R, E, O;
              return h._header = null, h.path.includes("://") || this.setRequestProps(h, d), m("Regenerating stored HTTP header string for request"), h._implicitHeader(), h.outputData && h.outputData.length > 0 && (m("Patching connection write() output buffer with updated header"), R = h.outputData[0].data, E = R.indexOf(`\r
\r
`) + 4, h.outputData[0].data = h._header + R.substring(E), m("Output buffer: %o", h.outputData[0].data)), this.proxy.protocol === "https:" ? (m("Creating `tls.Socket`: %o", this.connectOpts), O = _.connect(this.connectOpts)) : (m("Creating `net.Socket`: %o", this.connectOpts), O = f.connect(this.connectOpts)), await (0, w.once)(O, "connect"), O;
            }
          }
          function v(D, ...h) {
            let d = {},
              R;
            for (R in D) h.includes(R) || (d[R] = D[R]);
            return d;
          }
          u.protocols = ["http", "https"], s.HttpProxyAgent = u;
        },
        288: function (o, s, a) {
          "use strict";

          var p = this && this.__createBinding || (Object.create ? function (d, R, E, O) {
              O === void 0 && (O = E);
              var P = Object.getOwnPropertyDescriptor(R, E);
              P && !("get" in P ? !R.__esModule : P.writable || P.configurable) || (P = {
                enumerable: !0,
                get: function () {
                  return R[E];
                }
              }), Object.defineProperty(d, O, P);
            } : function (d, R, E, O) {
              O === void 0 && (O = E), d[O] = R[E];
            }),
            c = this && this.__setModuleDefault || (Object.create ? function (d, R) {
              Object.defineProperty(d, "default", {
                enumerable: !0,
                value: R
              });
            } : function (d, R) {
              d.default = R;
            }),
            l = this && this.__importStar || function (d) {
              if (d && d.__esModule) return d;
              var R = {};
              if (d != null) for (var E in d) E !== "default" && Object.prototype.hasOwnProperty.call(d, E) && p(R, d, E);
              return c(R, d), R;
            },
            x = this && this.__importDefault || function (d) {
              return d && d.__esModule ? d : {
                default: d
              };
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.HttpsProxyAgent = void 0;
          let f = l(a(278)),
            _ = l(a(756)),
            y = x(a(613)),
            w = x(a(150)),
            S = a(917),
            T = a(16),
            m = a(868),
            u = (0, w.default)("https-proxy-agent");
          class v extends S.Agent {
            constructor(R, E) {
              super(E), this.options = {
                path: void 0
              }, this.proxy = typeof R == "string" ? new T.URL(R) : R, this.proxyHeaders = E?.headers ?? {}, u("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
              let O = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                P = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
              this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...(E ? h(E, "headers") : null),
                host: O,
                port: P
              };
            }
            async connect(R, E) {
              let {
                proxy: O
              } = this;
              if (!E.host) throw new TypeError('No "host" provided');
              let P;
              if (O.protocol === "https:") {
                u("Creating `tls.Socket`: %o", this.connectOpts);
                let W = this.connectOpts.servername || this.connectOpts.host;
                P = _.connect({
                  ...this.connectOpts,
                  servername: W
                });
              } else u("Creating `net.Socket`: %o", this.connectOpts), P = f.connect(this.connectOpts);
              let g = typeof this.proxyHeaders == "function" ? this.proxyHeaders() : {
                  ...this.proxyHeaders
                },
                C = f.isIPv6(E.host) ? `[${E.host}]` : E.host,
                j = `CONNECT ${C}:${E.port} HTTP/1.1\r
`;
              if (O.username || O.password) {
                let W = `${decodeURIComponent(O.username)}:${decodeURIComponent(O.password)}`;
                g["Proxy-Authorization"] = `Basic ${Buffer.from(W).toString("base64")}`;
              }
              g.Host = `${C}:${E.port}`, g["Proxy-Connection"] || (g["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close");
              for (let W of Object.keys(g)) j += `${W}: ${g[W]}\r
`;
              let N = (0, m.parseProxyResponse)(P);
              P.write(`${j}\r
`);
              let {
                connect: q,
                buffered: L
              } = await N;
              if (R.emit("proxyConnect", q), this.emit("proxyConnect", q, R), q.statusCode === 200) {
                if (R.once("socket", D), E.secureEndpoint) {
                  u("Upgrading socket connection to TLS");
                  let W = E.servername || E.host;
                  return _.connect({
                    ...h(E, "host", "path", "port"),
                    socket: P,
                    servername: W
                  });
                }
                return P;
              }
              P.destroy();
              let $ = new f.Socket({
                writable: !1
              });
              return $.readable = !0, R.once("socket", W => {
                u("Replaying proxy buffer for failed request"), (0, y.default)(W.listenerCount("data") > 0), W.push(L), W.push(null);
              }), $;
            }
          }
          function D(d) {
            d.resume();
          }
          function h(d, ...R) {
            let E = {},
              O;
            for (O in d) R.includes(O) || (E[O] = d[O]);
            return E;
          }
          v.protocols = ["http", "https"], s.HttpsProxyAgent = v;
        },
        868: function (o, s, a) {
          "use strict";

          var p = this && this.__importDefault || function (l) {
            return l && l.__esModule ? l : {
              default: l
            };
          };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.parseProxyResponse = void 0;
          let c = (0, p(a(150)).default)("https-proxy-agent:parse-proxy-response");
          s.parseProxyResponse = function (l) {
            return new Promise((x, f) => {
              let _ = 0,
                y = [];
              function w() {
                let u = l.read();
                u ? (function (v) {
                  y.push(v), _ += v.length;
                  let D = Buffer.concat(y, _),
                    h = D.indexOf(`\r
\r
`);
                  if (h === -1) return c("have not received end of HTTP headers yet..."), void w();
                  let d = D.slice(0, h).toString("ascii").split(`\r
`),
                    R = d.shift();
                  if (!R) return l.destroy(), f(new Error("No header received from proxy CONNECT response"));
                  let E = R.split(" "),
                    O = +E[1],
                    P = E.slice(2).join(" "),
                    g = {};
                  for (let C of d) {
                    if (!C) continue;
                    let j = C.indexOf(":");
                    if (j === -1) return l.destroy(), f(new Error(`Invalid header from proxy CONNECT response: "${C}"`));
                    let N = C.slice(0, j).toLowerCase(),
                      q = C.slice(j + 1).trimStart(),
                      L = g[N];
                    typeof L == "string" ? g[N] = [L, q] : Array.isArray(L) ? L.push(q) : g[N] = q;
                  }
                  c("got proxy server response: %o %o", R, g), S(), x({
                    connect: {
                      statusCode: O,
                      statusText: P,
                      headers: g
                    },
                    buffered: D
                  });
                })(u) : l.once("readable", w);
              }
              function S() {
                l.removeListener("end", T), l.removeListener("error", m), l.removeListener("readable", w);
              }
              function T() {
                S(), c("onend"), f(new Error("Proxy connection ended before receiving CONNECT response"));
              }
              function m(u) {
                S(), c("onerror %o", u), f(u);
              }
              l.on("error", m), l.on("end", T), w();
            });
          };
        },
        580: function (o, s, a) {
          "use strict";

          var p,
            c = this && this.__extends || (p = function (h, d) {
              return p = Object.setPrototypeOf || {
                __proto__: []
              } instanceof Array && function (R, E) {
                R.__proto__ = E;
              } || function (R, E) {
                for (var O in E) Object.prototype.hasOwnProperty.call(E, O) && (R[O] = E[O]);
              }, p(h, d);
            }, function (h, d) {
              if (typeof d != "function" && d !== null) throw new TypeError("Class extends value " + String(d) + " is not a constructor or null");
              function R() {
                this.constructor = h;
              }
              p(h, d), h.prototype = d === null ? Object.create(d) : (R.prototype = d.prototype, new R());
            }),
            l = this && this.__assign || function () {
              return l = Object.assign || function (h) {
                for (var d, R = 1, E = arguments.length; R < E; R++) for (var O in d = arguments[R]) Object.prototype.hasOwnProperty.call(d, O) && (h[O] = d[O]);
                return h;
              }, l.apply(this, arguments);
            };
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.xhr = s.configure = void 0, s.getErrorStatusDescription = function (h) {
            if (!(h < 400)) switch (h) {
              case 400:
                return y.t("Bad request. The request cannot be fulfilled due to bad syntax.");
              case 401:
                return y.t("Unauthorized. The server is refusing to respond.");
              case 403:
                return y.t("Forbidden. The server is refusing to respond.");
              case 404:
                return y.t("Not Found. The requested location could not be found.");
              case 405:
                return y.t("Method not allowed. A request was made using a request method not supported by that location.");
              case 406:
                return y.t("Not Acceptable. The server can only generate a response that is not accepted by the client.");
              case 407:
                return y.t("Proxy Authentication Required. The client must first authenticate itself with the proxy.");
              case 408:
                return y.t("Request Timeout. The server timed out waiting for the request.");
              case 409:
                return y.t("Conflict. The request could not be completed because of a conflict in the request.");
              case 410:
                return y.t("Gone. The requested page is no longer available.");
              case 411:
                return y.t('Length Required. The "Content-Length" is not defined.');
              case 412:
                return y.t("Precondition Failed. The precondition given in the request evaluated to false by the server.");
              case 413:
                return y.t("Request Entity Too Large. The server will not accept the request, because the request entity is too large.");
              case 414:
                return y.t("Request-URI Too Long. The server will not accept the request, because the URL is too long.");
              case 415:
                return y.t("Unsupported Media Type. The server will not accept the request, because the media type is not supported.");
              case 500:
                return y.t("Internal Server Error.");
              case 501:
                return y.t("Not Implemented. The server either does not recognize the request method, or it lacks the ability to fulfill the request.");
              case 502:
                return y.t("Bad Gateway. The upstream server did not respond.");
              case 503:
                return y.t("Service Unavailable. The server is currently unavailable (overloaded or down).");
              default:
                return y.t("HTTP status code {0}", h);
            }
          };
          var x = a(611),
            f = a(692),
            _ = a(16),
            y = a(747),
            w = a(106),
            S = a(645),
            T = a(288),
            m = void 0,
            u = !0;
          function v(h) {
            var d;
            return new Promise((function (R, E) {
              var O = (0, _.parse)(h.url),
                P = {
                  hostname: O.hostname,
                  agent: !!h.agent && h.agent,
                  port: O.port ? parseInt(O.port) : O.protocol === "https:" ? 443 : 80,
                  path: O.path,
                  method: h.type || "GET",
                  headers: h.headers,
                  rejectUnauthorized: typeof h.strictSSL != "boolean" || h.strictSSL
                };
              h.user && h.password && (P.auth = h.user + ":" + h.password);
              var g = function (C) {
                if (C.statusCode >= 300 && C.statusCode < 400 && h.followRedirects && h.followRedirects > 0 && C.headers.location) {
                  var j = C.headers.location;
                  j.startsWith("/") && (j = (0, _.format)({
                    protocol: O.protocol,
                    hostname: O.hostname,
                    port: O.port,
                    pathname: j
                  })), R(v((function (N) {
                    for (var q = [], L = 1; L < arguments.length; L++) q[L - 1] = arguments[L];
                    return q.forEach((function ($) {
                      return Object.keys($).forEach((function (W) {
                        return N[W] = $[W];
                      }));
                    })), N;
                  })({}, h, {
                    url: j,
                    followRedirects: h.followRedirects - 1
                  })));
                } else R({
                  req: d,
                  res: C
                });
              };
              (d = O.protocol === "https:" ? f.request(P, g) : x.request(P, g)).on("error", E), h.timeout && d.setTimeout(h.timeout), h.data && d.write(h.data), d.end(), h.token && (h.token.isCancellationRequested && d.destroy(new D()), h.token.onCancellationRequested((function () {
                d.destroy(new D());
              })));
            }));
          }
          s.configure = function (h, d) {
            m = h, u = d;
          }, s.xhr = function (h) {
            return typeof (h = l({}, h)).strictSSL != "boolean" && (h.strictSSL = u), h.agent || (h.agent = (function (d, R) {
              var E;
              R === void 0 && (R = {});
              var O = (0, _.parse)(d),
                P = R.proxyUrl || (function (g) {
                  return g.protocol === "http:" ? process.env.HTTP_PROXY || process.env.http_proxy || null : g.protocol === "https:" && (process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy) || null;
                })(O);
              return P && /^https?:/.test(P) ? O.protocol === "http:" ? new S.HttpProxyAgent(P) : new T.HttpsProxyAgent(P, {
                rejectUnauthorized: (E = R.strictSSL) === null || E === void 0 || E
              }) : null;
            })(h.url, {
              proxyUrl: m,
              strictSSL: u
            })), typeof h.followRedirects != "number" && (h.followRedirects = 5), v(h).then((function (d) {
              return new Promise((function (R, E) {
                var O,
                  P,
                  g = d.res,
                  C = g,
                  j = !1,
                  N = g.headers && g.headers["content-encoding"];
                if (N && (O = h.type, P = d.res.statusCode, !(O === "HEAD" || P >= 100 && P < 200 || P === 204 || P === 304))) {
                  var q = {
                    flush: w.constants.Z_SYNC_FLUSH,
                    finishFlush: w.constants.Z_SYNC_FLUSH
                  };
                  if (N === "gzip") {
                    var L = w.createGunzip(q);
                    g.pipe(L), C = L;
                  } else if (N === "deflate") {
                    var $ = w.createInflate(q);
                    g.pipe($), C = $;
                  }
                }
                var W = [];
                C.on("data", (function (V) {
                  return W.push(V);
                })), C.on("end", (function () {
                  if (!j) {
                    if (j = !0, h.followRedirects > 0 && (g.statusCode >= 300 && g.statusCode <= 303 || g.statusCode === 307)) {
                      var V = g.headers.location;
                      if (V.startsWith("/")) {
                        var Q = (0, _.parse)(h.url);
                        V = (0, _.format)({
                          protocol: Q.protocol,
                          hostname: Q.hostname,
                          port: Q.port,
                          pathname: V
                        });
                      }
                      if (V) {
                        var ne = {
                          type: h.type,
                          url: V,
                          user: h.user,
                          password: h.password,
                          headers: h.headers,
                          timeout: h.timeout,
                          followRedirects: h.followRedirects - 1,
                          data: h.data,
                          token: h.token
                        };
                        return void (0, s.xhr)(ne).then(R, E);
                      }
                    }
                    var Se = Buffer.concat(W),
                      ae = {
                        responseText: Se.toString(),
                        body: Se,
                        status: g.statusCode,
                        headers: g.headers || {}
                      };
                    g.statusCode >= 200 && g.statusCode < 300 || g.statusCode === 1223 ? R(ae) : E(ae);
                  }
                })), C.on("error", (function (V) {
                  var Q;
                  Q = D.is(V) ? V : {
                    responseText: y.t("Unable to access {0}. Error: {1}", h.url, V.message),
                    body: Buffer.concat(W),
                    status: 500,
                    headers: {}
                  }, j = !0, E(Q);
                })), h.token && (h.token.isCancellationRequested && C.destroy(new D()), h.token.onCancellationRequested((function () {
                  C.destroy(new D());
                })));
              }));
            }), (function (d) {
              var R;
              return R = D.is(d) ? d : {
                responseText: h.agent ? y.t("Unable to connect to {0} through a proxy. Error: {1}", h.url, d.message) : y.t("Unable to connect to {0}. Error: {1}", h.url, d.message),
                body: Buffer.concat([]),
                status: 404,
                headers: {}
              }, Promise.reject(R);
            }));
          };
          var D = (function (h) {
            function d() {
              var R = h.call(this, "The user aborted a request") || this;
              return R.name = "AbortError", Object.setPrototypeOf(R, d.prototype), R;
            }
            return c(d, h), d.is = function (R) {
              return R instanceof d;
            }, d;
          })(Error);
        },
        150: (o, s) => {
          function a() {}
          Object.defineProperty(s, "__esModule", {
            value: !0
          }), s.default = function (p) {
            return a;
          };
        },
        613: o => {
          "use strict";

          o.exports = ge("assert");
        },
        434: o => {
          "use strict";

          o.exports = ge("events");
        },
        896: o => {
          "use strict";

          o.exports = ge("fs");
        },
        943: o => {
          "use strict";

          o.exports = ge("fs/promises");
        },
        611: o => {
          "use strict";

          o.exports = ge("http");
        },
        692: o => {
          "use strict";

          o.exports = ge("https");
        },
        278: o => {
          "use strict";

          o.exports = ge("net");
        },
        756: o => {
          "use strict";

          o.exports = ge("tls");
        },
        16: o => {
          "use strict";

          o.exports = ge("url");
        },
        106: o => {
          "use strict";

          o.exports = ge("zlib");
        }
      },
      t = {},
      n = (function o(s) {
        var a = t[s];
        if (a !== void 0) return a.exports;
        var p = t[s] = {
          exports: {}
        };
        return e[s].call(p.exports, p, p.exports, o), p.exports;
      })(580),
      r = vm;
    for (var i in n) r[i] = n[i];
    n.__esModule && Object.defineProperty(r, "__esModule", {
      value: !0
    });
  })();
});
var Fv = {};
import { promises as Av } from "fs";
function qv() {
  return {
    getContent(e, t) {
      return (0, dr.xhr)({
        url: e,
        followRedirects: 5,
        headers: {
          "Accept-Encoding": "gzip, deflate"
        }
      }).then(r => r.responseText, r => Promise.reject(r.responseText || (0, dr.getErrorStatusDescription)(r.status) || r.toString()));
    }
  };
}
function Iv() {
  return {
    async getContent(e, t) {
      try {
        let n = kt.parse(e);
        return (await Av.readFile(n.fsPath, t)).toString();
      } catch (n) {
        throw n.code === "ENOENT" ? new Error(Du.t("Schema not found: {0}", e)) : n.code === "EISDIR" ? new Error(Du.t("{0} is a directory, not a file", e)) : n;
      }
    }
  };
}