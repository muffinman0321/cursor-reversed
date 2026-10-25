46: (e2, t32) => {
                "use strict";

                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), t32.default = function (e3, t42, {
                  signal: o2
                } = {}) {
                  return new Promise((r22, n2) => {
                    function s() {
                      null == o2 || o2.removeEventListener("abort", s), e3.removeListener(t42, a), e3.removeListener("error", u);
                    }
                    function a(...e4) {
                      s(), r22(e4);
                    }
                    function u(e4) {
                      s(), n2(e4);
                    }
                    null == o2 || o2.addEventListener("abort", s), e3.on(t42, a), e3.on("error", u);
                  });
                };
              },
              54: function (e2, t32, o2) {
                "use strict";

                var r22 = this && this.__importDefault || function (e3) {
                  return e3 && e3.__esModule ? e3 : {
                    default: e3
                  };
                };
                const n2 = o2(361),
                  s = r22(o2(374)),
                  a = r22(o2(304)),
                  u = s.default("agent-base");
                function i() {
                  const {
                    stack: e3
                  } = new Error();
                  return "string" == typeof e3 && e3.split("\n").some(e4 => -1 !== e4.indexOf("(https.js:") || -1 !== e4.indexOf("node:https:"));
                }
                function c(e3, t42) {
                  return new c.Agent(e3, t42);
                }
                !(function (e3) {
                  class t42 extends n2.EventEmitter {
                    constructor(e4, t52) {
                      super();
                      let o3 = t52;
                      "function" == typeof e4 ? this.callback = e4 : e4 && (o3 = e4), this.timeout = null, o3 && "number" == typeof o3.timeout && (this.timeout = o3.timeout), this.maxFreeSockets = 1, this.maxSockets = 1, this.maxTotalSockets = 1 / 0, this.sockets = {}, this.freeSockets = {}, this.requests = {}, this.options = {};
                    }
                    get defaultPort() {
                      return "number" == typeof this.explicitDefaultPort ? this.explicitDefaultPort : i() ? 443 : 80;
                    }
                    set defaultPort(e4) {
                      this.explicitDefaultPort = e4;
                    }
                    get protocol() {
                      return "string" == typeof this.explicitProtocol ? this.explicitProtocol : i() ? "https:" : "http:";
                    }
                    set protocol(e4) {
                      this.explicitProtocol = e4;
                    }
                    callback(e4, t52, o3) {
                      throw new Error('"agent-base" has no default implementation, you must subclass and override `callback()`');
                    }
                    addRequest(e4, t52) {
                      const o3 = Object.assign({}, t52);
                      "boolean" != typeof o3.secureEndpoint && (o3.secureEndpoint = i()), null == o3.host && (o3.host = "localhost"), null == o3.port && (o3.port = o3.secureEndpoint ? 443 : 80), null == o3.protocol && (o3.protocol = o3.secureEndpoint ? "https:" : "http:"), o3.host && o3.path && delete o3.path, delete o3.agent, delete o3.hostname, delete o3._defaultAgent, delete o3.defaultPort, delete o3.createConnection, e4._last = true, e4.shouldKeepAlive = false;
                      let r3 = false,
                        n3 = null;
                      const s2 = o3.timeout || this.timeout,
                        c2 = t62 => {
                          e4._hadError || (e4.emit("error", t62), e4._hadError = true);
                        },
                        l = () => {
                          n3 = null, r3 = true;
                          const e5 = new Error(`A "socket" was not created for HTTP request before ${s2}ms`);
                          e5.code = "ETIMEOUT", c2(e5);
                        },
                        d = e5 => {
                          r3 || (null !== n3 && (clearTimeout(n3), n3 = null), c2(e5));
                        },
                        f = t62 => {
                          if (r3) return;
                          if (null != n3 && (clearTimeout(n3), n3 = null), s3 = t62, Boolean(s3) && "function" == typeof s3.addRequest) return u("Callback returned another Agent instance %o", t62.constructor.name), void t62.addRequest(e4, o3);
                          var s3;
                          if (t62) return t62.once("free", () => {
                            this.freeSocket(t62, o3);
                          }), void e4.onSocket(t62);
                          const a2 = new Error(`no Duplex stream was returned to agent-base for \`${e4.method} ${e4.path}\``);
                          c2(a2);
                        };
                      if ("function" == typeof this.callback) {
                        this.promisifiedCallback || (this.callback.length >= 3 ? (u("Converting legacy callback function to promise"), this.promisifiedCallback = a.default(this.callback)) : this.promisifiedCallback = this.callback), "number" == typeof s2 && s2 > 0 && (n3 = setTimeout(l, s2)), "port" in o3 && "number" != typeof o3.port && (o3.port = Number(o3.port));
                        try {
                          u("Resolving socket for %o request: %o", o3.protocol, `${e4.method} ${e4.path}`), Promise.resolve(this.promisifiedCallback(e4, o3)).then(f, d);
                        } catch (e5) {
                          Promise.reject(e5).catch(d);
                        }
                      } else c2(new Error("`callback` is not defined"));
                    }
                    freeSocket(e4, t52) {
                      u("Freeing socket %o %o", e4.constructor.name, t52), e4.destroy();
                    }
                    destroy() {
                      u("Destroying agent %o", this.constructor.name);
                    }
                  }
                  e3.Agent = t42, e3.prototype = e3.Agent.prototype;
                })(c || (c = {})), e2.exports = c;
              },
              304: (e2, t32) => {
                "use strict";

                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), t32.default = function (e3) {
                  return function (t42, o2) {
                    return new Promise((r22, n2) => {
                      e3.call(this, t42, o2, (e4, t52) => {
                        e4 ? n2(e4) : r22(t52);
                      });
                    });
                  };
                };
              },
              370: function (e2, t32, o2) {
                "use strict";

                var r22 = this && this.__awaiter || function (e3, t42, o3, r3) {
                    return new (o3 || (o3 = Promise))(function (n3, s2) {
                      function a2(e4) {
                        try {
                          i2(r3.next(e4));
                        } catch (e5) {
                          s2(e5);
                        }
                      }
                      function u2(e4) {
                        try {
                          i2(r3.throw(e4));
                        } catch (e5) {
                          s2(e5);
                        }
                      }
                      function i2(e4) {
                        var t52;
                        e4.done ? n3(e4.value) : (t52 = e4.value, t52 instanceof o3 ? t52 : new o3(function (e5) {
                          e5(t52);
                        })).then(a2, u2);
                      }
                      i2((r3 = r3.apply(e3, t42 || [])).next());
                    });
                  },
                  n2 = this && this.__importDefault || function (e3) {
                    return e3 && e3.__esModule ? e3 : {
                      default: e3
                    };
                  };
                Object.defineProperty(t32, "__esModule", {
                  value: true
                });
                const s = n2(o2(808)),
                  a = n2(o2(404)),
                  u = n2(o2(310)),
                  i = n2(o2(374)),
                  c = n2(o2(46)),
                  l = o2(54),
                  d = (0, i.default)("http-proxy-agent");
                class f extends l.Agent {
                  constructor(e3) {
                    let t42;
                    if (t42 = "string" == typeof e3 ? u.default.parse(e3) : e3, !t42) throw new Error("an HTTP(S) proxy server `host` and `port` must be specified!");
                    d("Creating new HttpProxyAgent instance: %o", t42), super(t42);
                    const o3 = Object.assign({}, t42);
                    var r3;
                    this.secureProxy = t42.secureProxy || "string" == typeof (r3 = o3.protocol) && /^https:?$/i.test(r3), o3.host = o3.hostname || o3.host, "string" == typeof o3.port && (o3.port = parseInt(o3.port, 10)), !o3.port && o3.host && (o3.port = this.secureProxy ? 443 : 80), o3.host && o3.path && (delete o3.path, delete o3.pathname), this.proxy = o3;
                  }
                  callback(e3, t42) {
                    return r22(this, void 0, void 0, function* () {
                      const {
                          proxy: o3,
                          secureProxy: r3
                        } = this,
                        n3 = u.default.parse(e3.path);
                      let i2;
                      if (n3.protocol || (n3.protocol = "http:"), n3.hostname || (n3.hostname = t42.hostname || t42.host || null), null == n3.port && (t42.port, 1) && (n3.port = String(t42.port)), "80" === n3.port && (n3.port = ""), e3.path = u.default.format(n3), o3.auth && e3.setHeader("Proxy-Authorization", `Basic ${Buffer.from(o3.auth).toString("base64")}`), r3 ? (d("Creating `tls.Socket`: %o", o3), i2 = a.default.connect(o3)) : (d("Creating `net.Socket`: %o", o3), i2 = s.default.connect(o3)), e3._header) {
                        let t52, o4;
                        d("Regenerating stored HTTP header string for request"), e3._header = null, e3._implicitHeader(), e3.output && e3.output.length > 0 ? (d("Patching connection write() output buffer with updated header"), t52 = e3.output[0], o4 = t52.indexOf("\r\n\r\n") + 4, e3.output[0] = e3._header + t52.substring(o4), d("Output buffer: %o", e3.output)) : e3.outputData && e3.outputData.length > 0 && (d("Patching connection write() output buffer with updated header"), t52 = e3.outputData[0].data, o4 = t52.indexOf("\r\n\r\n") + 4, e3.outputData[0].data = e3._header + t52.substring(o4), d("Output buffer: %o", e3.outputData[0].data));
                      }
                      return yield (0, c.default)(i2, "connect"), i2;
                    });
                  }
                }
                t32.default = f;
              },
              201: function (e2, t32, o2) {
                "use strict";

                const r22 = (this && this.__importDefault || function (e3) {
                  return e3 && e3.__esModule ? e3 : {
                    default: e3
                  };
                })(o2(370));
                function n2(e3) {
                  return new r22.default(e3);
                }
                !(function (e3) {
                  e3.HttpProxyAgent = r22.default, e3.prototype = r22.default.prototype;
                })(n2 || (n2 = {})), e2.exports = n2;
              },
              146: function (e2, t32, o2) {
                "use strict";

                var r22 = this && this.__awaiter || function (e3, t42, o3, r3) {
                    return new (o3 || (o3 = Promise))(function (n3, s2) {
                      function a2(e4) {
                        try {
                          i2(r3.next(e4));
                        } catch (e5) {
                          s2(e5);
                        }
                      }
                      function u2(e4) {
                        try {
                          i2(r3.throw(e4));
                        } catch (e5) {
                          s2(e5);
                        }
                      }
                      function i2(e4) {
                        var t52;
                        e4.done ? n3(e4.value) : (t52 = e4.value, t52 instanceof o3 ? t52 : new o3(function (e5) {
                          e5(t52);
                        })).then(a2, u2);
                      }
                      i2((r3 = r3.apply(e3, t42 || [])).next());
                    });
                  },
                  n2 = this && this.__importDefault || function (e3) {
                    return e3 && e3.__esModule ? e3 : {
                      default: e3
                    };
                  };
                Object.defineProperty(t32, "__esModule", {
                  value: true
                });
                const s = n2(o2(808)),
                  a = n2(o2(404)),
                  u = n2(o2(310)),
                  i = n2(o2(491)),
                  c = n2(o2(374)),
                  l = o2(54),
                  d = n2(o2(829)),
                  f = c.default("https-proxy-agent:agent");
                class p extends l.Agent {
                  constructor(e3) {
                    let t42;
                    if (t42 = "string" == typeof e3 ? u.default.parse(e3) : e3, !t42) throw new Error("an HTTP(S) proxy server `host` and `port` must be specified!");
                    f("creating new HttpsProxyAgent instance: %o", t42), super(t42);
                    const o3 = Object.assign({}, t42);
                    var r3;
                    this.secureProxy = t42.secureProxy || "string" == typeof (r3 = o3.protocol) && /^https:?$/i.test(r3), o3.host = o3.hostname || o3.host, "string" == typeof o3.port && (o3.port = parseInt(o3.port, 10)), !o3.port && o3.host && (o3.port = this.secureProxy ? 443 : 80), this.secureProxy && !("ALPNProtocols" in o3) && (o3.ALPNProtocols = ["http 1.1"]), o3.host && o3.path && (delete o3.path, delete o3.pathname), this.proxy = o3;
                  }
                  callback(e3, t42) {
                    return r22(this, void 0, void 0, function* () {
                      const {
                        proxy: o3,
                        secureProxy: r3
                      } = this;
                      let n3;
                      r3 ? (f("Creating `tls.Socket`: %o", o3), n3 = a.default.connect(o3)) : (f("Creating `net.Socket`: %o", o3), n3 = s.default.connect(o3));
                      const u2 = Object.assign({}, o3.headers);
                      let c2 = `CONNECT ${t42.host}:${t42.port} HTTP/1.1\r
`;
                      o3.auth && (u2["Proxy-Authorization"] = `Basic ${Buffer.from(o3.auth).toString("base64")}`);
                      let {
                        host: l2,
                        port: p2,
                        secureEndpoint: g
                      } = t42;
                      (function (e4, t52) {
                        return Boolean(!t52 && 80 === e4 || t52 && 443 === e4);
                      })(p2, g) || (l2 += `:${p2}`), u2.Host = l2, u2.Connection = "close";
                      for (const e4 of Object.keys(u2)) c2 += `${e4}: ${u2[e4]}\r
`;
                      const v = d.default(n3);
                      n3.write(`${c2}\r
`);
                      const {
                        statusCode: m,
                        buffered: y
                      } = yield v;
                      if (200 === m) {
                        if (e3.once("socket", h), t42.secureEndpoint) {
                          f("Upgrading socket connection to TLS");
                          const e4 = t42.servername || t42.host;
                          return a.default.connect(Object.assign(Object.assign({}, (function (e5, ...t52) {
                            const o4 = {};
                            let r4;
                            for (r4 in e5) t52.includes(r4) || (o4[r4] = e5[r4]);
                            return o4;
                          })(t42, "host", "hostname", "path", "port")), {
                            socket: n3,
                            servername: e4
                          }));
                        }
                        return n3;
                      }
                      n3.destroy();
                      const b = new s.default.Socket({
                        writable: false
                      });
                      return b.readable = true, e3.once("socket", e4 => {
                        f("replaying proxy buffer for failed request"), i.default(e4.listenerCount("data") > 0), e4.push(y), e4.push(null);
                      }), b;
                    });
                  }
                }
                function h(e3) {
                  e3.resume();
                }
                t32.default = p;
              },
              18: function (e2, t32, o2) {
                "use strict";

                const r22 = (this && this.__importDefault || function (e3) {
                  return e3 && e3.__esModule ? e3 : {
                    default: e3
                  };
                })(o2(146));
                function n2(e3) {
                  return new r22.default(e3);
                }
                !(function (e3) {
                  e3.HttpsProxyAgent = r22.default, e3.prototype = r22.default.prototype;
                })(n2 || (n2 = {})), e2.exports = n2;
              },
              829: function (e2, t32, o2) {
                "use strict";

                var r22 = this && this.__importDefault || function (e3) {
                  return e3 && e3.__esModule ? e3 : {
                    default: e3
                  };
                };
                Object.defineProperty(t32, "__esModule", {
                  value: true
                });
                const n2 = r22(o2(374)).default("https-proxy-agent:parse-proxy-response");
                t32.default = function (e3) {
                  return new Promise((t42, o3) => {
                    let r3 = 0;
                    const s = [];
                    function a() {
                      const o4 = e3.read();
                      o4 ? (function (e4) {
                        s.push(e4), r3 += e4.length;
                        const o5 = Buffer.concat(s, r3);
                        if (-1 === o5.indexOf("\r\n\r\n")) return n2("have not received end of HTTP headers yet..."), void a();
                        const u2 = o5.toString("ascii", 0, o5.indexOf("\r\n")),
                          i2 = +u2.split(" ")[1];
                        n2("got proxy server response: %o", u2), t42({
                          statusCode: i2,
                          buffered: o5
                        });
                      })(o4) : e3.once("readable", a);
                    }
                    function u(e4) {
                      n2("onclose had error %o", e4);
                    }
                    function i() {
                      n2("onend");
                    }
                    e3.on("error", function t52(r4) {
                      e3.removeListener("end", i), e3.removeListener("error", t52), e3.removeListener("close", u), e3.removeListener("readable", a), n2("onerror %o", r4), o3(r4);
                    }), e3.on("close", u), e3.on("end", i), a();
                  });
                };
              },
              539: function (e2, t32, o2) {
                "use strict";

                var r22,
                  n2 = this && this.__extends || (r22 = function (e3, t42) {
                    return r22 = Object.setPrototypeOf || {
                      __proto__: []
                    } instanceof Array && function (e4, t52) {
                      e4.__proto__ = t52;
                    } || function (e4, t52) {
                      for (var o3 in t52) Object.prototype.hasOwnProperty.call(t52, o3) && (e4[o3] = t52[o3]);
                    }, r22(e3, t42);
                  }, function (e3, t42) {
                    if ("function" != typeof t42 && null !== t42) throw new TypeError("Class extends value " + String(t42) + " is not a constructor or null");
                    function o3() {
                      this.constructor = e3;
                    }
                    r22(e3, t42), e3.prototype = null === t42 ? Object.create(t42) : (o3.prototype = t42.prototype, new o3());
                  }),
                  s = this && this.__assign || function () {
                    return s = Object.assign || function (e3) {
                      for (var t42, o3 = 1, r3 = arguments.length; o3 < r3; o3++) for (var n3 in t42 = arguments[o3]) Object.prototype.hasOwnProperty.call(t42, n3) && (e3[n3] = t42[n3]);
                      return e3;
                    }, s.apply(this, arguments);
                  };
                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), t32.getErrorStatusDescription = t32.xhr = t32.configure = void 0;
                var a = o2(685),
                  u = o2(687),
                  i = o2(310),
                  c = o2(472),
                  l = o2(796),
                  d = o2(201),
                  f = o2(18);
                if (process.env.VSCODE_NLS_CONFIG) {
                  var p = process.env.VSCODE_NLS_CONFIG;
                  c.config(JSON.parse(p));
                }
                var h = c.loadMessageBundle(),
                  g = void 0,
                  v = true;
                function m(e3) {
                  var t42;
                  return new Promise(function (o3, r3) {
                    var n3 = (0, i.parse)(e3.url),
                      s2 = {
                        hostname: n3.hostname,
                        agent: !!e3.agent && e3.agent,
                        port: n3.port ? parseInt(n3.port) : "https:" === n3.protocol ? 443 : 80,
                        path: n3.path,
                        method: e3.type || "GET",
                        headers: e3.headers,
                        rejectUnauthorized: "boolean" != typeof e3.strictSSL || e3.strictSSL
                      };
                    e3.user && e3.password && (s2.auth = e3.user + ":" + e3.password);
                    var c2 = function (r4) {
                      if (r4.statusCode >= 300 && r4.statusCode < 400 && e3.followRedirects && e3.followRedirects > 0 && r4.headers.location) {
                        var s3 = r4.headers.location;
                        s3.startsWith("/") && (s3 = (0, i.format)({
                          protocol: n3.protocol,
                          hostname: n3.hostname,
                          port: n3.port,
                          pathname: s3
                        })), o3(m((function (e4) {
                          for (var t52 = [], o4 = 1; o4 < arguments.length; o4++) t52[o4 - 1] = arguments[o4];
                          return t52.forEach(function (t62) {
                            return Object.keys(t62).forEach(function (o5) {
                              return e4[o5] = t62[o5];
                            });
                          }), e4;
                        })({}, e3, {
                          url: s3,
                          followRedirects: e3.followRedirects - 1
                        })));
                      } else o3({
                        req: t42,
                        res: r4
                      });
                    };
                    (t42 = "https:" === n3.protocol ? u.request(s2, c2) : a.request(s2, c2)).on("error", r3), e3.timeout && t42.setTimeout(e3.timeout), e3.data && t42.write(e3.data), t42.end(), e3.token && (e3.token.isCancellationRequested && t42.destroy(new y()), e3.token.onCancellationRequested(function () {
                      t42.destroy(new y());
                    }));
                  });
                }
                t32.configure = function (e3, t42) {
                  g = e3, v = t42;
                }, t32.xhr = function (e3) {
                  return "boolean" != typeof (e3 = s({}, e3)).strictSSL && (e3.strictSSL = v), e3.agent || (e3.agent = (function (e4, t42) {
                    void 0 === t42 && (t42 = {});
                    var o3 = (0, i.parse)(e4),
                      r3 = t42.proxyUrl || (function (e5) {
                        return "http:" === e5.protocol ? process.env.HTTP_PROXY || process.env.http_proxy || null : "https:" === e5.protocol && (process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy) || null;
                      })(o3);
                    if (!r3) return null;
                    var n3 = (0, i.parse)(r3);
                    if (!/^https?:$/.test(n3.protocol)) return null;
                    var s2 = {
                      host: n3.hostname,
                      port: Number(n3.port),
                      auth: n3.auth,
                      rejectUnauthorized: "boolean" != typeof t42.strictSSL || t42.strictSSL,
                      protocol: n3.protocol
                    };
                    return "http:" === o3.protocol ? d(s2) : f(s2);
                  })(e3.url, {
                    proxyUrl: g,
                    strictSSL: v
                  })), "number" != typeof e3.followRedirects && (e3.followRedirects = 5), m(e3).then(function (o3) {
                    return new Promise(function (r3, n3) {
                      var s2,
                        a2,
                        u2 = o3.res,
                        c2 = u2,
                        d2 = false,
                        f2 = u2.headers && u2.headers["content-encoding"];
                      if (f2 && (s2 = e3.type, a2 = o3.res.statusCode, !("HEAD" === s2 || a2 >= 100 && a2 < 200 || 204 === a2 || 304 === a2))) {
                        var p2 = {
                          flush: l.constants.Z_SYNC_FLUSH,
                          finishFlush: l.constants.Z_SYNC_FLUSH
                        };
                        if ("gzip" === f2) {
                          var g2 = l.createGunzip(p2);
                          u2.pipe(g2), c2 = g2;
                        } else if ("deflate" === f2) {
                          var v2 = l.createInflate(p2);
                          u2.pipe(v2), c2 = v2;
                        }
                      }
                      var m2 = [];
                      c2.on("data", function (e4) {
                        return m2.push(e4);
                      }), c2.on("end", function () {
                        if (!d2) {
                          if (d2 = true, e3.followRedirects > 0 && (u2.statusCode >= 300 && u2.statusCode <= 303 || 307 === u2.statusCode)) {
                            var o4 = u2.headers.location;
                            if (o4.startsWith("/")) {
                              var s3 = (0, i.parse)(e3.url);
                              o4 = (0, i.format)({
                                protocol: s3.protocol,
                                hostname: s3.hostname,
                                port: s3.port,
                                pathname: o4
                              });
                            }
                            if (o4) {
                              var a3 = {
                                type: e3.type,
                                url: o4,
                                user: e3.user,
                                password: e3.password,
                                headers: e3.headers,
                                timeout: e3.timeout,
                                followRedirects: e3.followRedirects - 1,
                                data: e3.data,
                                token: e3.token
                              };
                              return void (0, t32.xhr)(a3).then(r3, n3);
                            }
                          }
                          var c3 = Buffer.concat(m2),
                            l2 = {
                              responseText: c3.toString(),
                              body: c3,
                              status: u2.statusCode,
                              headers: u2.headers || {}
                            };
                          u2.statusCode >= 200 && u2.statusCode < 300 || 1223 === u2.statusCode ? r3(l2) : n3(l2);
                        }
                      }), c2.on("error", function (t42) {
                        var o4;
                        o4 = y.is(t42) ? t42 : {
                          responseText: h("error", "Unable to access {0}. Error: {1}", e3.url, t42.message),
                          body: Buffer.concat(m2),
                          status: 500,
                          headers: {}
                        }, d2 = true, n3(o4);
                      }), e3.token && (e3.token.isCancellationRequested && c2.destroy(new y()), e3.token.onCancellationRequested(function () {
                        c2.destroy(new y());
                      }));
                    });
                  }, function (t42) {
                    var o3;
                    return o3 = y.is(t42) ? t42 : {
                      responseText: e3.agent ? h("error.cannot.connect.proxy", "Unable to connect to {0} through a proxy. Error: {1}", e3.url, t42.message) : h("error.cannot.connect", "Unable to connect to {0}. Error: {1}", e3.url, t42.message),
                      body: Buffer.concat([]),
                      status: 404,
                      headers: {}
                    }, Promise.reject(o3);
                  });
                }, t32.getErrorStatusDescription = function (e3) {
                  if (!(e3 < 400)) switch (e3) {
                    case 400:
                      return h("status.400", "Bad request. The request cannot be fulfilled due to bad syntax.");
                    case 401:
                      return h("status.401", "Unauthorized. The server is refusing to respond.");
                    case 403:
                      return h("status.403", "Forbidden. The server is refusing to respond.");
                    case 404:
                      return h("status.404", "Not Found. The requested location could not be found.");
                    case 405:
                      return h("status.405", "Method not allowed. A request was made using a request method not supported by that location.");
                    case 406:
                      return h("status.406", "Not Acceptable. The server can only generate a response that is not accepted by the client.");
                    case 407:
                      return h("status.407", "Proxy Authentication Required. The client must first authenticate itself with the proxy.");
                    case 408:
                      return h("status.408", "Request Timeout. The server timed out waiting for the request.");
                    case 409:
                      return h("status.409", "Conflict. The request could not be completed because of a conflict in the request.");
                    case 410:
                      return h("status.410", "Gone. The requested page is no longer available.");
                    case 411:
                      return h("status.411", 'Length Required. The "Content-Length" is not defined.');
                    case 412:
                      return h("status.412", "Precondition Failed. The precondition given in the request evaluated to false by the server.");
                    case 413:
                      return h("status.413", "Request Entity Too Large. The server will not accept the request, because the request entity is too large.");
                    case 414:
                      return h("status.414", "Request-URI Too Long. The server will not accept the request, because the URL is too long.");
                    case 415:
                      return h("status.415", "Unsupported Media Type. The server will not accept the request, because the media type is not supported.");
                    case 500:
                      return h("status.500", "Internal Server Error.");
                    case 501:
                      return h("status.501", "Not Implemented. The server either does not recognize the request method, or it lacks the ability to fulfill the request.");
                    case 503:
                      return h("status.503", "Service Unavailable. The server is currently unavailable (overloaded or down).");
                    default:
                      return h("status.416", "HTTP status code {0}", e3);
                  }
                };
                var y = (function (e3) {
                  function t42() {
                    var o3 = e3.call(this, "The user aborted a request") || this;
                    return o3.name = "AbortError", Object.setPrototypeOf(o3, t42.prototype), o3;
                  }
                  return n2(t42, e3), t42.is = function (e4) {
                    return e4 instanceof t42;
                  }, t42;
                })(Error);
              },
              800: (e2, t32, o2) => {
                "use strict";

                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), t32.config = t32.loadMessageBundle = t32.localize = t32.format = t32.setPseudo = t32.isPseudo = t32.isDefined = t32.BundleFormat = t32.MessageFormat = void 0;
                var r22,
                  n2,
                  s,
                  a = o2(926);
                function u(e3) {
                  return void 0 !== e3;
                }
                function i(e3, o3) {
                  return t32.isPseudo && (e3 = "\uFF3B" + e3.replace(/[aouei]/g, "$&$&") + "\uFF3D"), 0 === o3.length ? e3 : e3.replace(/\{(\d+)\}/g, function (e4, t42) {
                    var r3 = t42[0],
                      n3 = o3[r3],
                      s2 = e4;
                    return "string" == typeof n3 ? s2 = n3 : "number" != typeof n3 && "boolean" != typeof n3 && null != n3 || (s2 = String(n3)), s2;
                  });
                }
                (s = t32.MessageFormat || (t32.MessageFormat = {})).file = "file", s.bundle = "bundle", s.both = "both", (n2 = t32.BundleFormat || (t32.BundleFormat = {})).standalone = "standalone", n2.languagePack = "languagePack", (function (e3) {
                  e3.is = function (e4) {
                    var t42 = e4;
                    return t42 && u(t42.key) && u(t42.comment);
                  };
                })(r22 || (r22 = {})), t32.isDefined = u, t32.isPseudo = false, t32.setPseudo = function (e3) {
                  t32.isPseudo = e3;
                }, t32.format = i, t32.localize = function (e3, t42) {
                  for (var o3 = [], r3 = 2; r3 < arguments.length; r3++) o3[r3 - 2] = arguments[r3];
                  return i(t42, o3);
                }, t32.loadMessageBundle = function (e3) {
                  return (0, a.default)().loadMessageBundle(e3);
                }, t32.config = function (e3) {
                  return (0, a.default)().config(e3);
                };
              },
              926: (e2, t32) => {
                "use strict";

                var o2;
                function r22() {
                  if (void 0 === o2) throw new Error("No runtime abstraction layer installed");
                  return o2;
                }
                Object.defineProperty(t32, "__esModule", {
                  value: true
                }), (function (e3) {
                  e3.install = function (e4) {
                    if (void 0 === e4) throw new Error("No runtime abstraction layer provided");
                    o2 = e4;
                  };
                })(r22 || (r22 = {})), t32.default = r22;
              }