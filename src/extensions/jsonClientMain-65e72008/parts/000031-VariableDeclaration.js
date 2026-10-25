var Bb = I(Kb => {
  "use strict";

  (() => {
    var n = {
        747: (s, o, a) => {
          "use strict";

          var c,
            l = Object.defineProperty,
            d = Object.getOwnPropertyDescriptor,
            h = Object.getOwnPropertyNames,
            p = Object.prototype.hasOwnProperty,
            m = {};
          ((w, S) => {
            for (var x in S) l(w, x, {
              get: S[x],
              enumerable: !0
            });
          })(m, {
            config: () => T,
            t: () => v
          }), s.exports = (c = m, ((w, S, x, H) => {
            if (S && typeof S == "object" || typeof S == "function") for (let O of h(S)) p.call(w, O) || O === void 0 || l(w, O, {
              get: () => S[O],
              enumerable: !(H = d(S, O)) || H.enumerable
            });
            return w;
          })(l({}, "__esModule", {
            value: !0
          }), c));
          var g,
            y = a(896),
            R = a(943);
          function T(w) {
            if ("contents" in w) g = typeof w.contents == "string" ? JSON.parse(w.contents) : w.contents;else if ("fsPath" in w) {
              let x = (S = w.fsPath, (0, y.readFileSync)(S, "utf8")),
                H = JSON.parse(x);
              g = E(H) ? H.contents.bundle : H;
            } else {
              var S;
              if (w.uri) {
                let x = w.uri;
                return typeof w.uri == "string" && (x = new URL(w.uri)), new Promise((H, O) => {
                  (async function (F) {
                    if (F.protocol === "file:") return await (0, R.readFile)(F, "utf8");
                    if (F.protocol === "http:" || F.protocol === "https:") {
                      let $ = await fetch(F.toString(), {
                        headers: {
                          "Accept-Encoding": "gzip, deflate",
                          Accept: "application/json"
                        },
                        redirect: "follow"
                      });
                      if (!$.ok) {
                        let K = `Unexpected ${$.status} response while trying to read ${F}`;
                        try {
                          K += `: ${await $.text()}`;
                        } catch {}
                        throw new Error(K);
                      }
                      return await $.text();
                    }
                    throw new Error("Unsupported protocol");
                  })(x).then(F => {
                    try {
                      let $ = JSON.parse(F);
                      g = E($) ? $.contents.bundle : $, H();
                    } catch ($) {
                      O($);
                    }
                  }).catch(F => {
                    O(F);
                  });
                });
              }
            }
          }
          function v(...w) {
            let S = w[0],
              x,
              H,
              O;
            if (typeof S == "string") x = S, H = S, w.splice(0, 1), O = w && typeof w[0] == "object" ? w[0] : w;else {
              if (S instanceof Array) {
                let $ = w.slice(1);
                if (S.length !== $.length + 1) throw new Error("expected a string as the first argument to l10n.t");
                let K = S[0];
                for (let ee = 1; ee < S.length; ee++) K += `{${ee - 1}}` + S[ee];
                return v(K, ...$);
              }
              H = S.message, x = H, S.comment && S.comment.length > 0 && (x += `/${Array.isArray(S.comment) ? S.comment.join("") : S.comment}`), O = S.args ?? {};
            }
            let F = g?.[x];
            return F ? typeof F == "string" ? A(F, O) : F.comment ? A(F.message, O) : A(H, O) : A(H, O);
          }
          var D = /{([^}]+)}/g;
          function A(w, S) {
            return Object.keys(S).length === 0 ? w : w.replace(D, (x, H) => S[H] ?? x);
          }
          function E(w) {
            return !(typeof w?.contents?.bundle != "object" || typeof w?.version != "string");
          }
        },
        544: function (s, o, a) {
          "use strict";

          var c = this && this.__createBinding || (Object.create ? function (g, y, R, T) {
              T === void 0 && (T = R);
              var v = Object.getOwnPropertyDescriptor(y, R);
              v && !("get" in v ? !y.__esModule : v.writable || v.configurable) || (v = {
                enumerable: !0,
                get: function () {
                  return y[R];
                }
              }), Object.defineProperty(g, T, v);
            } : function (g, y, R, T) {
              T === void 0 && (T = R), g[T] = y[R];
            }),
            l = this && this.__setModuleDefault || (Object.create ? function (g, y) {
              Object.defineProperty(g, "default", {
                enumerable: !0,
                value: y
              });
            } : function (g, y) {
              g.default = y;
            }),
            d = this && this.__importStar || function (g) {
              if (g && g.__esModule) return g;
              var y = {};
              if (g != null) for (var R in g) R !== "default" && Object.prototype.hasOwnProperty.call(g, R) && c(y, g, R);
              return l(y, g), y;
            };
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.req = o.json = o.toBuffer = void 0;
          let h = d(a(611)),
            p = d(a(692));
          async function m(g) {
            let y = 0,
              R = [];
            for await (let T of g) y += T.length, R.push(T);
            return Buffer.concat(R, y);
          }
          o.toBuffer = m, o.json = async function (g) {
            let y = (await m(g)).toString("utf8");
            try {
              return JSON.parse(y);
            } catch (R) {
              let T = R;
              throw T.message += ` (input: ${y})`, T;
            }
          }, o.req = function (g, y = {}) {
            let R = ((typeof g == "string" ? g : g.href).startsWith("https:") ? p : h).request(g, y),
              T = new Promise((v, D) => {
                R.once("response", v).once("error", D).end();
              });
            return R.then = T.then.bind(T), R;
          };
        },
        917: function (s, o, a) {
          "use strict";

          var c = this && this.__createBinding || (Object.create ? function (T, v, D, A) {
              A === void 0 && (A = D);
              var E = Object.getOwnPropertyDescriptor(v, D);
              E && !("get" in E ? !v.__esModule : E.writable || E.configurable) || (E = {
                enumerable: !0,
                get: function () {
                  return v[D];
                }
              }), Object.defineProperty(T, A, E);
            } : function (T, v, D, A) {
              A === void 0 && (A = D), T[A] = v[D];
            }),
            l = this && this.__setModuleDefault || (Object.create ? function (T, v) {
              Object.defineProperty(T, "default", {
                enumerable: !0,
                value: v
              });
            } : function (T, v) {
              T.default = v;
            }),
            d = this && this.__importStar || function (T) {
              if (T && T.__esModule) return T;
              var v = {};
              if (T != null) for (var D in T) D !== "default" && Object.prototype.hasOwnProperty.call(T, D) && c(v, T, D);
              return l(v, T), v;
            },
            h = this && this.__exportStar || function (T, v) {
              for (var D in T) D === "default" || Object.prototype.hasOwnProperty.call(v, D) || c(v, T, D);
            };
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.Agent = void 0;
          let p = d(a(278)),
            m = d(a(611)),
            g = a(692);
          h(a(544), o);
          let y = Symbol("AgentBaseInternalState");
          class R extends m.Agent {
            constructor(v) {
              super(v), this[y] = {};
            }
            isSecureEndpoint(v) {
              if (v) {
                if (typeof v.secureEndpoint == "boolean") return v.secureEndpoint;
                if (typeof v.protocol == "string") return v.protocol === "https:";
              }
              let {
                stack: D
              } = new Error();
              return typeof D == "string" && D.split(`
`).some(A => A.indexOf("(https.js:") !== -1 || A.indexOf("node:https:") !== -1);
            }
            incrementSockets(v) {
              if (this.maxSockets === 1 / 0 && this.maxTotalSockets === 1 / 0) return null;
              this.sockets[v] || (this.sockets[v] = []);
              let D = new p.Socket({
                writable: !1
              });
              return this.sockets[v].push(D), this.totalSocketCount++, D;
            }
            decrementSockets(v, D) {
              if (!this.sockets[v] || D === null) return;
              let A = this.sockets[v],
                E = A.indexOf(D);
              E !== -1 && (A.splice(E, 1), this.totalSocketCount--, A.length === 0 && delete this.sockets[v]);
            }
            getName(v) {
              return (typeof v.secureEndpoint == "boolean" ? v.secureEndpoint : this.isSecureEndpoint(v)) ? g.Agent.prototype.getName.call(this, v) : super.getName(v);
            }
            createSocket(v, D, A) {
              let E = {
                  ...D,
                  secureEndpoint: this.isSecureEndpoint(D)
                },
                w = this.getName(E),
                S = this.incrementSockets(w);
              Promise.resolve().then(() => this.connect(v, E)).then(x => {
                if (this.decrementSockets(w, S), x instanceof m.Agent) return x.addRequest(v, E);
                this[y].currentSocket = x, super.createSocket(v, D, A);
              }, x => {
                this.decrementSockets(w, S), A(x);
              });
            }
            createConnection() {
              let v = this[y].currentSocket;
              if (this[y].currentSocket = void 0, !v) throw new Error("No socket was returned in the `connect()` function");
              return v;
            }
            get defaultPort() {
              return this[y].defaultPort ?? (this.protocol === "https:" ? 443 : 80);
            }
            set defaultPort(v) {
              this[y] && (this[y].defaultPort = v);
            }
            get protocol() {
              return this[y].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:");
            }
            set protocol(v) {
              this[y] && (this[y].protocol = v);
            }
          }
          o.Agent = R;
        },
        645: function (s, o, a) {
          "use strict";

          var c = this && this.__createBinding || (Object.create ? function (E, w, S, x) {
              x === void 0 && (x = S);
              var H = Object.getOwnPropertyDescriptor(w, S);
              H && !("get" in H ? !w.__esModule : H.writable || H.configurable) || (H = {
                enumerable: !0,
                get: function () {
                  return w[S];
                }
              }), Object.defineProperty(E, x, H);
            } : function (E, w, S, x) {
              x === void 0 && (x = S), E[x] = w[S];
            }),
            l = this && this.__setModuleDefault || (Object.create ? function (E, w) {
              Object.defineProperty(E, "default", {
                enumerable: !0,
                value: w
              });
            } : function (E, w) {
              E.default = w;
            }),
            d = this && this.__importStar || function (E) {
              if (E && E.__esModule) return E;
              var w = {};
              if (E != null) for (var S in E) S !== "default" && Object.prototype.hasOwnProperty.call(E, S) && c(w, E, S);
              return l(w, E), w;
            },
            h = this && this.__importDefault || function (E) {
              return E && E.__esModule ? E : {
                default: E
              };
            };
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.HttpProxyAgent = void 0;
          let p = d(a(278)),
            m = d(a(756)),
            g = h(a(150)),
            y = a(434),
            R = a(917),
            T = a(16),
            v = (0, g.default)("http-proxy-agent");
          class D extends R.Agent {
            constructor(w, S) {
              super(S), this.proxy = typeof w == "string" ? new T.URL(w) : w, this.proxyHeaders = S?.headers ?? {}, v("Creating new HttpProxyAgent instance: %o", this.proxy.href);
              let x = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                H = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
              this.connectOpts = {
                ...(S ? A(S, "headers") : null),
                host: x,
                port: H
              };
            }
            addRequest(w, S) {
              w._header = null, this.setRequestProps(w, S), super.addRequest(w, S);
            }
            setRequestProps(w, S) {
              let {
                  proxy: x
                } = this,
                H = `${S.secureEndpoint ? "https:" : "http:"}//${w.getHeader("host") || "localhost"}`,
                O = new T.URL(w.path, H);
              S.port !== 80 && (O.port = String(S.port)), w.path = String(O);
              let F = typeof this.proxyHeaders == "function" ? this.proxyHeaders() : {
                ...this.proxyHeaders
              };
              if (x.username || x.password) {
                let $ = `${decodeURIComponent(x.username)}:${decodeURIComponent(x.password)}`;
                F["Proxy-Authorization"] = `Basic ${Buffer.from($).toString("base64")}`;
              }
              F["Proxy-Connection"] || (F["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close");
              for (let $ of Object.keys(F)) {
                let K = F[$];
                K && w.setHeader($, K);
              }
            }
            async connect(w, S) {
              let x, H, O;
              return w._header = null, w.path.includes("://") || this.setRequestProps(w, S), v("Regenerating stored HTTP header string for request"), w._implicitHeader(), w.outputData && w.outputData.length > 0 && (v("Patching connection write() output buffer with updated header"), x = w.outputData[0].data, H = x.indexOf(`\r
\r
`) + 4, w.outputData[0].data = w._header + x.substring(H), v("Output buffer: %o", w.outputData[0].data)), this.proxy.protocol === "https:" ? (v("Creating `tls.Socket`: %o", this.connectOpts), O = m.connect(this.connectOpts)) : (v("Creating `net.Socket`: %o", this.connectOpts), O = p.connect(this.connectOpts)), await (0, y.once)(O, "connect"), O;
            }
          }
          function A(E, ...w) {
            let S = {},
              x;
            for (x in E) w.includes(x) || (S[x] = E[x]);
            return S;
          }
          D.protocols = ["http", "https"], o.HttpProxyAgent = D;
        },
        288: function (s, o, a) {
          "use strict";

          var c = this && this.__createBinding || (Object.create ? function (S, x, H, O) {
              O === void 0 && (O = H);
              var F = Object.getOwnPropertyDescriptor(x, H);
              F && !("get" in F ? !x.__esModule : F.writable || F.configurable) || (F = {
                enumerable: !0,
                get: function () {
                  return x[H];
                }
              }), Object.defineProperty(S, O, F);
            } : function (S, x, H, O) {
              O === void 0 && (O = H), S[O] = x[H];
            }),
            l = this && this.__setModuleDefault || (Object.create ? function (S, x) {
              Object.defineProperty(S, "default", {
                enumerable: !0,
                value: x
              });
            } : function (S, x) {
              S.default = x;
            }),
            d = this && this.__importStar || function (S) {
              if (S && S.__esModule) return S;
              var x = {};
              if (S != null) for (var H in S) H !== "default" && Object.prototype.hasOwnProperty.call(S, H) && c(x, S, H);
              return l(x, S), x;
            },
            h = this && this.__importDefault || function (S) {
              return S && S.__esModule ? S : {
                default: S
              };
            };
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.HttpsProxyAgent = void 0;
          let p = d(a(278)),
            m = d(a(756)),
            g = h(a(613)),
            y = h(a(150)),
            R = a(917),
            T = a(16),
            v = a(868),
            D = (0, y.default)("https-proxy-agent");
          class A extends R.Agent {
            constructor(x, H) {
              super(H), this.options = {
                path: void 0
              }, this.proxy = typeof x == "string" ? new T.URL(x) : x, this.proxyHeaders = H?.headers ?? {}, D("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
              let O = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, ""),
                F = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
              this.connectOpts = {
                ALPNProtocols: ["http/1.1"],
                ...(H ? w(H, "headers") : null),
                host: O,
                port: F
              };
            }
            async connect(x, H) {
              let {
                proxy: O
              } = this;
              if (!H.host) throw new TypeError('No "host" provided');
              let F;
              if (O.protocol === "https:") {
                D("Creating `tls.Socket`: %o", this.connectOpts);
                let ie = this.connectOpts.servername || this.connectOpts.host;
                F = m.connect({
                  ...this.connectOpts,
                  servername: ie
                });
              } else D("Creating `net.Socket`: %o", this.connectOpts), F = p.connect(this.connectOpts);
              let $ = typeof this.proxyHeaders == "function" ? this.proxyHeaders() : {
                  ...this.proxyHeaders
                },
                K = p.isIPv6(H.host) ? `[${H.host}]` : H.host,
                ee = `CONNECT ${K}:${H.port} HTTP/1.1\r
`;
              if (O.username || O.password) {
                let ie = `${decodeURIComponent(O.username)}:${decodeURIComponent(O.password)}`;
                $["Proxy-Authorization"] = `Basic ${Buffer.from(ie).toString("base64")}`;
              }
              $.Host = `${K}:${H.port}`, $["Proxy-Connection"] || ($["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close");
              for (let ie of Object.keys($)) ee += `${ie}: ${$[ie]}\r
`;
              let ce = (0, v.parseProxyResponse)(F);
              F.write(`${ee}\r
`);
              let {
                connect: ue,
                buffered: te
              } = await ce;
              if (x.emit("proxyConnect", ue), this.emit("proxyConnect", ue, x), ue.statusCode === 200) {
                if (x.once("socket", E), H.secureEndpoint) {
                  D("Upgrading socket connection to TLS");
                  let ie = H.servername || H.host;
                  return m.connect({
                    ...w(H, "host", "path", "port"),
                    socket: F,
                    servername: ie
                  });
                }
                return F;
              }
              F.destroy();
              let pe = new p.Socket({
                writable: !1
              });
              return pe.readable = !0, x.once("socket", ie => {
                D("Replaying proxy buffer for failed request"), (0, g.default)(ie.listenerCount("data") > 0), ie.push(te), ie.push(null);
              }), pe;
            }
          }
          function E(S) {
            S.resume();
          }
          function w(S, ...x) {
            let H = {},
              O;
            for (O in S) x.includes(O) || (H[O] = S[O]);
            return H;
          }
          A.protocols = ["http", "https"], o.HttpsProxyAgent = A;
        },
        868: function (s, o, a) {
          "use strict";

          var c = this && this.__importDefault || function (d) {
            return d && d.__esModule ? d : {
              default: d
            };
          };
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.parseProxyResponse = void 0;
          let l = (0, c(a(150)).default)("https-proxy-agent:parse-proxy-response");
          o.parseProxyResponse = function (d) {
            return new Promise((h, p) => {
              let m = 0,
                g = [];
              function y() {
                let D = d.read();
                D ? (function (A) {
                  g.push(A), m += A.length;
                  let E = Buffer.concat(g, m),
                    w = E.indexOf(`\r
\r
`);
                  if (w === -1) return l("have not received end of HTTP headers yet..."), void y();
                  let S = E.slice(0, w).toString("ascii").split(`\r
`),
                    x = S.shift();
                  if (!x) return d.destroy(), p(new Error("No header received from proxy CONNECT response"));
                  let H = x.split(" "),
                    O = +H[1],
                    F = H.slice(2).join(" "),
                    $ = {};
                  for (let K of S) {
                    if (!K) continue;
                    let ee = K.indexOf(":");
                    if (ee === -1) return d.destroy(), p(new Error(`Invalid header from proxy CONNECT response: "${K}"`));
                    let ce = K.slice(0, ee).toLowerCase(),
                      ue = K.slice(ee + 1).trimStart(),
                      te = $[ce];
                    typeof te == "string" ? $[ce] = [te, ue] : Array.isArray(te) ? te.push(ue) : $[ce] = ue;
                  }
                  l("got proxy server response: %o %o", x, $), R(), h({
                    connect: {
                      statusCode: O,
                      statusText: F,
                      headers: $
                    },
                    buffered: E
                  });
                })(D) : d.once("readable", y);
              }
              function R() {
                d.removeListener("end", T), d.removeListener("error", v), d.removeListener("readable", y);
              }
              function T() {
                R(), l("onend"), p(new Error("Proxy connection ended before receiving CONNECT response"));
              }
              function v(D) {
                R(), l("onerror %o", D), p(D);
              }
              d.on("error", v), d.on("end", T), y();
            });
          };
        },
        580: function (s, o, a) {
          "use strict";

          var c,
            l = this && this.__extends || (c = function (w, S) {
              return c = Object.setPrototypeOf || {
                __proto__: []
              } instanceof Array && function (x, H) {
                x.__proto__ = H;
              } || function (x, H) {
                for (var O in H) Object.prototype.hasOwnProperty.call(H, O) && (x[O] = H[O]);
              }, c(w, S);
            }, function (w, S) {
              if (typeof S != "function" && S !== null) throw new TypeError("Class extends value " + String(S) + " is not a constructor or null");
              function x() {
                this.constructor = w;
              }
              c(w, S), w.prototype = S === null ? Object.create(S) : (x.prototype = S.prototype, new x());
            }),
            d = this && this.__assign || function () {
              return d = Object.assign || function (w) {
                for (var S, x = 1, H = arguments.length; x < H; x++) for (var O in S = arguments[x]) Object.prototype.hasOwnProperty.call(S, O) && (w[O] = S[O]);
                return w;
              }, d.apply(this, arguments);
            };
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.xhr = o.configure = void 0, o.getErrorStatusDescription = function (w) {
            if (!(w < 400)) switch (w) {
              case 400:
                return g.t("Bad request. The request cannot be fulfilled due to bad syntax.");
              case 401:
                return g.t("Unauthorized. The server is refusing to respond.");
              case 403:
                return g.t("Forbidden. The server is refusing to respond.");
              case 404:
                return g.t("Not Found. The requested location could not be found.");
              case 405:
                return g.t("Method not allowed. A request was made using a request method not supported by that location.");
              case 406:
                return g.t("Not Acceptable. The server can only generate a response that is not accepted by the client.");
              case 407:
                return g.t("Proxy Authentication Required. The client must first authenticate itself with the proxy.");
              case 408:
                return g.t("Request Timeout. The server timed out waiting for the request.");
              case 409:
                return g.t("Conflict. The request could not be completed because of a conflict in the request.");
              case 410:
                return g.t("Gone. The requested page is no longer available.");
              case 411:
                return g.t('Length Required. The "Content-Length" is not defined.');
              case 412:
                return g.t("Precondition Failed. The precondition given in the request evaluated to false by the server.");
              case 413:
                return g.t("Request Entity Too Large. The server will not accept the request, because the request entity is too large.");
              case 414:
                return g.t("Request-URI Too Long. The server will not accept the request, because the URL is too long.");
              case 415:
                return g.t("Unsupported Media Type. The server will not accept the request, because the media type is not supported.");
              case 500:
                return g.t("Internal Server Error.");
              case 501:
                return g.t("Not Implemented. The server either does not recognize the request method, or it lacks the ability to fulfill the request.");
              case 502:
                return g.t("Bad Gateway. The upstream server did not respond.");
              case 503:
                return g.t("Service Unavailable. The server is currently unavailable (overloaded or down).");
              default:
                return g.t("HTTP status code {0}", w);
            }
          };
          var h = a(611),
            p = a(692),
            m = a(16),
            g = a(747),
            y = a(106),
            R = a(645),
            T = a(288),
            v = void 0,
            D = !0;
          function A(w) {
            var S;
            return new Promise((function (x, H) {
              var O = (0, m.parse)(w.url),
                F = {
                  hostname: O.hostname,
                  agent: !!w.agent && w.agent,
                  port: O.port ? parseInt(O.port) : O.protocol === "https:" ? 443 : 80,
                  path: O.path,
                  method: w.type || "GET",
                  headers: w.headers,
                  rejectUnauthorized: typeof w.strictSSL != "boolean" || w.strictSSL
                };
              w.user && w.password && (F.auth = w.user + ":" + w.password);
              var $ = function (K) {
                if (K.statusCode >= 300 && K.statusCode < 400 && w.followRedirects && w.followRedirects > 0 && K.headers.location) {
                  var ee = K.headers.location;
                  ee.startsWith("/") && (ee = (0, m.format)({
                    protocol: O.protocol,
                    hostname: O.hostname,
                    port: O.port,
                    pathname: ee
                  })), x(A((function (ce) {
                    for (var ue = [], te = 1; te < arguments.length; te++) ue[te - 1] = arguments[te];
                    return ue.forEach((function (pe) {
                      return Object.keys(pe).forEach((function (ie) {
                        return ce[ie] = pe[ie];
                      }));
                    })), ce;
                  })({}, w, {
                    url: ee,
                    followRedirects: w.followRedirects - 1
                  })));
                } else x({
                  req: S,
                  res: K
                });
              };
              (S = O.protocol === "https:" ? p.request(F, $) : h.request(F, $)).on("error", H), w.timeout && S.setTimeout(w.timeout), w.data && S.write(w.data), S.end(), w.token && (w.token.isCancellationRequested && S.destroy(new E()), w.token.onCancellationRequested((function () {
                S.destroy(new E());
              })));
            }));
          }
          o.configure = function (w, S) {
            v = w, D = S;
          }, o.xhr = function (w) {
            return typeof (w = d({}, w)).strictSSL != "boolean" && (w.strictSSL = D), w.agent || (w.agent = (function (S, x) {
              var H;
              x === void 0 && (x = {});
              var O = (0, m.parse)(S),
                F = x.proxyUrl || (function ($) {
                  return $.protocol === "http:" ? process.env.HTTP_PROXY || process.env.http_proxy || null : $.protocol === "https:" && (process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy) || null;
                })(O);
              return F && /^https?:/.test(F) ? O.protocol === "http:" ? new R.HttpProxyAgent(F) : new T.HttpsProxyAgent(F, {
                rejectUnauthorized: (H = x.strictSSL) === null || H === void 0 || H
              }) : null;
            })(w.url, {
              proxyUrl: v,
              strictSSL: D
            })), typeof w.followRedirects != "number" && (w.followRedirects = 5), A(w).then((function (S) {
              return new Promise((function (x, H) {
                var O,
                  F,
                  $ = S.res,
                  K = $,
                  ee = !1,
                  ce = $.headers && $.headers["content-encoding"];
                if (ce && (O = w.type, F = S.res.statusCode, !(O === "HEAD" || F >= 100 && F < 200 || F === 204 || F === 304))) {
                  var ue = {
                    flush: y.constants.Z_SYNC_FLUSH,
                    finishFlush: y.constants.Z_SYNC_FLUSH
                  };
                  if (ce === "gzip") {
                    var te = y.createGunzip(ue);
                    $.pipe(te), K = te;
                  } else if (ce === "deflate") {
                    var pe = y.createInflate(ue);
                    $.pipe(pe), K = pe;
                  }
                }
                var ie = [];
                K.on("data", (function (ft) {
                  return ie.push(ft);
                })), K.on("end", (function () {
                  if (!ee) {
                    if (ee = !0, w.followRedirects > 0 && ($.statusCode >= 300 && $.statusCode <= 303 || $.statusCode === 307)) {
                      var ft = $.headers.location;
                      if (ft.startsWith("/")) {
                        var ht = (0, m.parse)(w.url);
                        ft = (0, m.format)({
                          protocol: ht.protocol,
                          hostname: ht.hostname,
                          port: ht.port,
                          pathname: ft
                        });
                      }
                      if (ft) {
                        var pn = {
                          type: w.type,
                          url: ft,
                          user: w.user,
                          password: w.password,
                          headers: w.headers,
                          timeout: w.timeout,
                          followRedirects: w.followRedirects - 1,
                          data: w.data,
                          token: w.token
                        };
                        return void (0, o.xhr)(pn).then(x, H);
                      }
                    }
                    var Hn = Buffer.concat(ie),
                      gn = {
                        responseText: Hn.toString(),
                        body: Hn,
                        status: $.statusCode,
                        headers: $.headers || {}
                      };
                    $.statusCode >= 200 && $.statusCode < 300 || $.statusCode === 1223 ? x(gn) : H(gn);
                  }
                })), K.on("error", (function (ft) {
                  var ht;
                  ht = E.is(ft) ? ft : {
                    responseText: g.t("Unable to access {0}. Error: {1}", w.url, ft.message),
                    body: Buffer.concat(ie),
                    status: 500,
                    headers: {}
                  }, ee = !0, H(ht);
                })), w.token && (w.token.isCancellationRequested && K.destroy(new E()), w.token.onCancellationRequested((function () {
                  K.destroy(new E());
                })));
              }));
            }), (function (S) {
              var x;
              return x = E.is(S) ? S : {
                responseText: w.agent ? g.t("Unable to connect to {0} through a proxy. Error: {1}", w.url, S.message) : g.t("Unable to connect to {0}. Error: {1}", w.url, S.message),
                body: Buffer.concat([]),
                status: 404,
                headers: {}
              }, Promise.reject(x);
            }));
          };
          var E = (function (w) {
            function S() {
              var x = w.call(this, "The user aborted a request") || this;
              return x.name = "AbortError", Object.setPrototypeOf(x, S.prototype), x;
            }
            return l(S, w), S.is = function (x) {
              return x instanceof S;
            }, S;
          })(Error);
        },
        150: (s, o) => {
          function a() {}
          Object.defineProperty(o, "__esModule", {
            value: !0
          }), o.default = function (c) {
            return a;
          };
        },
        613: s => {
          "use strict";

          s.exports = require("assert");
        },
        434: s => {
          "use strict";

          s.exports = require("events");
        },
        896: s => {
          "use strict";

          s.exports = require("fs");
        },
        943: s => {
          "use strict";

          s.exports = require("fs/promises");
        },
        611: s => {
          "use strict";

          s.exports = require("http");
        },
        692: s => {
          "use strict";

          s.exports = require("https");
        },
        278: s => {
          "use strict";

          s.exports = require("net");
        },
        756: s => {
          "use strict";

          s.exports = require("tls");
        },
        16: s => {
          "use strict";

          s.exports = require("url");
        },
        106: s => {
          "use strict";

          s.exports = require("zlib");
        }
      },
      e = {},
      t = (function s(o) {
        var a = e[o];
        if (a !== void 0) return a.exports;
        var c = e[o] = {
          exports: {}
        };
        return n[o].call(c.exports, c, c.exports, s), c.exports;
      })(580),
      r = Kb;
    for (var i in t) r[i] = t[i];
    t.__esModule && Object.defineProperty(r, "__esModule", {
      value: !0
    });
  })();
});
var D0 = {};
Xa(D0, {
  activate: () => v0,
  deactivate: () => b0
});
module.exports = Zi(D0);
var gr = require("vscode");
var z = require("vscode"),
  Be = Yi(yh());
function Ea(n, e = 0) {
  switch (typeof n) {
    case "object":
      return n === null ? $r(349, e) : Array.isArray(n) ? mO(n, e) : yO(n, e);
    case "string":
      return wv(n, e);
    case "boolean":
      return gO(n, e);
    case "number":
      return $r(n, e);
    case "undefined":
      return 937 * 31;
    default:
      return $r(n, 617);
  }
}
function $r(n, e) {
  return (e << 5) - e + n | 0;
}
function gO(n, e) {
  return $r(n ? 433 : 863, e);
}
function wv(n, e) {
  e = $r(149417, e);
  for (let t = 0, r = n.length; t < r; t++) e = $r(n.charCodeAt(t), e);
  return e;
}
function mO(n, e) {
  return e = $r(104579, e), n.reduce((t, r) => Ea(r, t), e);
}
function yO(n, e) {
  return e = $r(181387, e), Object.keys(n).sort().reduce((t, r) => (t = wv(r, t), Ea(n[r], t)), e);
}
var G = require("vscode");