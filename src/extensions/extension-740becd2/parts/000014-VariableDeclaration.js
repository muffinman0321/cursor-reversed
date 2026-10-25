var NS = y((Zye, YO) => {
  "use strict";

  var fQ = require("events"),
    hQ = require("tls"),
    mQ = require("http2"),
    HQ = MS(),
    Hr = Symbol("currentStreamsCount"),
    XO = Symbol("request"),
    bn = Symbol("cachedOriginSet"),
    rl = Symbol("gracefullyClosing"),
    gQ = ["maxDeflateDynamicTableSize", "maxSessionMemory", "maxHeaderListPairs", "maxOutstandingPings", "maxReservedRemoteStreams", "maxSendHeaderBlockLength", "paddingStrategy", "localAddress", "path", "rejectUnauthorized", "minDHSize", "ca", "cert", "clientCertEngine", "ciphers", "key", "pfx", "servername", "minVersion", "maxVersion", "secureProtocol", "crl", "honorCipherOrder", "ecdhCurve", "dhparam", "secureOptions", "sessionIdContext"],
    yQ = (r, e, t) => {
      let n = 0,
        i = r.length;
      for (; n < i;) {
        let o = n + i >>> 1;
        t(r[o], e) ? n = o + 1 : i = o;
      }
      return n;
    },
    bQ = (r, e) => r.remoteSettings.maxConcurrentStreams > e.remoteSettings.maxConcurrentStreams,
    OS = (r, e) => {
      for (let t of r) t[bn].length < e[bn].length && t[bn].every(n => e[bn].includes(n)) && t[Hr] + e[Hr] <= e.remoteSettings.maxConcurrentStreams && JO(t);
    },
    vQ = (r, e) => {
      for (let t of r) e[bn].length < t[bn].length && e[bn].every(n => t[bn].includes(n)) && e[Hr] + t[Hr] <= t.remoteSettings.maxConcurrentStreams && JO(e);
    },
    zO = ({
      agent: r,
      isFree: e
    }) => {
      let t = {};
      for (let n in r.sessions) {
        let o = r.sessions[n].filter(s => {
          let a = s[Ga.kCurrentStreamsCount] < s.remoteSettings.maxConcurrentStreams;
          return e ? a : !a;
        });
        o.length !== 0 && (t[n] = o);
      }
      return t;
    },
    JO = r => {
      r[rl] = !0, r[Hr] === 0 && r.close();
    },
    Ga = class r extends fQ {
      constructor({
        timeout: e = 6e4,
        maxSessions: t = 1 / 0,
        maxFreeSessions: n = 10,
        maxCachedTlsSessions: i = 100
      } = {}) {
        super(), this.sessions = {}, this.queue = {}, this.timeout = e, this.maxSessions = t, this.maxFreeSessions = n, this._freeSessionsCount = 0, this._sessionsCount = 0, this.settings = {
          enablePush: !1
        }, this.tlsSessionCache = new HQ({
          maxSize: i
        });
      }
      static normalizeOrigin(e, t) {
        return typeof e == "string" && (e = new URL(e)), t && e.hostname !== t && (e.hostname = t), e.origin;
      }
      normalizeOptions(e) {
        let t = "";
        if (e) for (let n of gQ) e[n] && (t += `:${e[n]}`);
        return t;
      }
      _tryToCreateNewSession(e, t) {
        if (!(e in this.queue) || !(t in this.queue[e])) return;
        let n = this.queue[e][t];
        this._sessionsCount < this.maxSessions && !n.completed && (n.completed = !0, n());
      }
      getSession(e, t, n) {
        return new Promise((i, o) => {
          Array.isArray(n) ? (n = [...n], i()) : n = [{
            resolve: i,
            reject: o
          }];
          let s = this.normalizeOptions(t),
            a = r.normalizeOrigin(e, t && t.servername);
          if (a === void 0) {
            for (let {
              reject: l
            } of n) l(new TypeError("The `origin` argument needs to be a string or an URL object"));
            return;
          }
          if (s in this.sessions) {
            let l = this.sessions[s],
              p = -1,
              d = -1,
              f;
            for (let h of l) {
              let H = h.remoteSettings.maxConcurrentStreams;
              if (H < p) break;
              if (h[bn].includes(a)) {
                let b = h[Hr];
                if (b >= H || h[rl] || h.destroyed) continue;
                f || (p = H), b > d && (f = h, d = b);
              }
            }
            if (f) {
              if (n.length !== 1) {
                for (let {
                  reject: h
                } of n) {
                  let H = new Error(`Expected the length of listeners to be 1, got ${n.length}.
Please report this to https://github.com/szmarczak/http2-wrapper/`);
                  h(H);
                }
                return;
              }
              n[0].resolve(f);
              return;
            }
          }
          if (s in this.queue) {
            if (a in this.queue[s]) {
              this.queue[s][a].listeners.push(...n), this._tryToCreateNewSession(s, a);
              return;
            }
          } else this.queue[s] = {};
          let c = () => {
              s in this.queue && this.queue[s][a] === u && (delete this.queue[s][a], Object.keys(this.queue[s]).length === 0 && delete this.queue[s]);
            },
            u = () => {
              let l = `${a}:${s}`,
                p = !1;
              try {
                let d = mQ.connect(e, {
                  createConnection: this.createConnection,
                  settings: this.settings,
                  session: this.tlsSessionCache.get(l),
                  ...t
                });
                d[Hr] = 0, d[rl] = !1;
                let f = () => d[Hr] < d.remoteSettings.maxConcurrentStreams,
                  h = !0;
                d.socket.once("session", b => {
                  this.tlsSessionCache.set(l, b);
                }), d.once("error", b => {
                  for (let {
                    reject: A
                  } of n) A(b);
                  this.tlsSessionCache.delete(l);
                }), d.setTimeout(this.timeout, () => {
                  d.destroy();
                }), d.once("close", () => {
                  if (p) {
                    h && this._freeSessionsCount--, this._sessionsCount--;
                    let b = this.sessions[s];
                    b.splice(b.indexOf(d), 1), b.length === 0 && delete this.sessions[s];
                  } else {
                    let b = new Error("Session closed without receiving a SETTINGS frame");
                    b.code = "HTTP2WRAPPER_NOSETTINGS";
                    for (let {
                      reject: A
                    } of n) A(b);
                    c();
                  }
                  this._tryToCreateNewSession(s, a);
                });
                let H = () => {
                  if (!(!(s in this.queue) || !f())) {
                    for (let b of d[bn]) if (b in this.queue[s]) {
                      let {
                        listeners: A
                      } = this.queue[s][b];
                      for (; A.length !== 0 && f();) A.shift().resolve(d);
                      let L = this.queue[s];
                      if (L[b].listeners.length === 0 && (delete L[b], Object.keys(L).length === 0)) {
                        delete this.queue[s];
                        break;
                      }
                      if (!f()) break;
                    }
                  }
                };
                d.on("origin", () => {
                  d[bn] = d.originSet, f() && (H(), OS(this.sessions[s], d));
                }), d.once("remoteSettings", () => {
                  if (d.ref(), d.unref(), this._sessionsCount++, u.destroyed) {
                    let b = new Error("Agent has been destroyed");
                    for (let A of n) A.reject(b);
                    d.destroy();
                    return;
                  }
                  d[bn] = d.originSet;
                  {
                    let b = this.sessions;
                    if (s in b) {
                      let A = b[s];
                      A.splice(yQ(A, d, bQ), 0, d);
                    } else b[s] = [d];
                  }
                  this._freeSessionsCount += 1, p = !0, this.emit("session", d), H(), c(), d[Hr] === 0 && this._freeSessionsCount > this.maxFreeSessions && d.close(), n.length !== 0 && (this.getSession(a, t, n), n.length = 0), d.on("remoteSettings", () => {
                    H(), OS(this.sessions[s], d);
                  });
                }), d[XO] = d.request, d.request = (b, A) => {
                  if (d[rl]) throw new Error("The session is gracefully closing. No new streams are allowed.");
                  let L = d[XO](b, A);
                  return d.ref(), ++d[Hr], d[Hr] === d.remoteSettings.maxConcurrentStreams && this._freeSessionsCount--, L.once("close", () => {
                    if (h = f(), --d[Hr], !d.destroyed && !d.closed && (vQ(this.sessions[s], d), f() && !d.closed)) {
                      h || (this._freeSessionsCount++, h = !0);
                      let F = d[Hr] === 0;
                      F && d.unref(), F && (this._freeSessionsCount > this.maxFreeSessions || d[rl]) ? d.close() : (OS(this.sessions[s], d), H());
                    }
                  }), L;
                };
              } catch (d) {
                for (let f of n) f.reject(d);
                c();
              }
            };
          u.listeners = n, u.completed = !1, u.destroyed = !1, this.queue[s][a] = u, this._tryToCreateNewSession(s, a);
        });
      }
      request(e, t, n, i) {
        return new Promise((o, s) => {
          this.getSession(e, t, [{
            reject: s,
            resolve: a => {
              try {
                o(a.request(n, i));
              } catch (c) {
                s(c);
              }
            }
          }]);
        });
      }
      createConnection(e, t) {
        return r.connect(e, t);
      }
      static connect(e, t) {
        t.ALPNProtocols = ["h2"];
        let n = e.port || 443,
          i = e.hostname || e.host;
        return typeof t.servername > "u" && (t.servername = i), hQ.connect(n, i, t);
      }
      closeFreeSessions() {
        for (let e of Object.values(this.sessions)) for (let t of e) t[Hr] === 0 && t.close();
      }
      destroy(e) {
        for (let t of Object.values(this.sessions)) for (let n of t) n.destroy(e);
        for (let t of Object.values(this.queue)) for (let n of Object.values(t)) n.destroyed = !0;
        this.queue = {};
      }
      get freeSessions() {
        return zO({
          agent: this,
          isFree: !0
        });
      }
      get busySessions() {
        return zO({
          agent: this,
          isFree: !1
        });
      }
    };
  Ga.kCurrentStreamsCount = Hr;
  Ga.kGracefullyClosing = rl;
  YO.exports = {
    Agent: Ga,
    globalAgent: new Ga()
  };
});
var BS = y((ebe, QO) => {
  "use strict";

  var {
      Readable: IQ
    } = require("stream"),
    FS = class extends IQ {
      constructor(e, t) {
        super({
          highWaterMark: t,
          autoDestroy: !1
        }), this.statusCode = null, this.statusMessage = "", this.httpVersion = "2.0", this.httpVersionMajor = 2, this.httpVersionMinor = 0, this.headers = {}, this.trailers = {}, this.req = null, this.aborted = !1, this.complete = !1, this.upgrade = null, this.rawHeaders = [], this.rawTrailers = [], this.socket = e, this.connection = e, this._dumped = !1;
      }
      _destroy(e) {
        this.req._request.destroy(e);
      }
      setTimeout(e, t) {
        return this.req.setTimeout(e, t), this;
      }
      _dump() {
        this._dumped || (this._dumped = !0, this.removeAllListeners("data"), this.resume());
      }
      _read() {
        this.req && this.req._request.resume();
      }
    };
  QO.exports = FS;
});
var US = y((tbe, ZO) => {
  "use strict";

  ZO.exports = r => {
    let e = {
      protocol: r.protocol,
      hostname: typeof r.hostname == "string" && r.hostname.startsWith("[") ? r.hostname.slice(1, -1) : r.hostname,
      host: r.host,
      hash: r.hash,
      search: r.search,
      pathname: r.pathname,
      href: r.href,
      path: `${r.pathname || ""}${r.search || ""}`
    };
    return typeof r.port == "string" && r.port.length !== 0 && (e.port = Number(r.port)), (r.username || r.password) && (e.auth = `${r.username || ""}:${r.password || ""}`), e;
  };
});
var tN = y((rbe, eN) => {
  "use strict";

  eN.exports = (r, e, t) => {
    for (let n of t) r.on(n, (...i) => e.emit(n, ...i));
  };
});
var nN = y((nbe, rN) => {
  "use strict";

  rN.exports = r => {
    switch (r) {
      case ":method":
      case ":scheme":
      case ":authority":
      case ":path":
        return !0;
      default:
        return !1;
    }
  };
});
var oN = y((obe, iN) => {
  "use strict";

  var nl = (r, e, t) => {
    iN.exports[e] = class extends r {
      constructor(...i) {
        super(typeof t == "string" ? t : t(i)), this.name = `${super.name} [${e}]`, this.code = e;
      }
    };
  };
  nl(TypeError, "ERR_INVALID_ARG_TYPE", r => {
    let e = r[0].includes(".") ? "property" : "argument",
      t = r[1],
      n = Array.isArray(t);
    return n && (t = `${t.slice(0, -1).join(", ")} or ${t.slice(-1)}`), `The "${r[0]}" ${e} must be ${n ? "one of" : "of"} type ${t}. Received ${typeof r[2]}`;
  });
  nl(TypeError, "ERR_INVALID_PROTOCOL", r => `Protocol "${r[0]}" not supported. Expected "${r[1]}"`);
  nl(Error, "ERR_HTTP_HEADERS_SENT", r => `Cannot ${r[0]} headers after they are sent to the client`);
  nl(TypeError, "ERR_INVALID_HTTP_TOKEN", r => `${r[0]} must be a valid HTTP token [${r[1]}]`);
  nl(TypeError, "ERR_HTTP_INVALID_HEADER_VALUE", r => `Invalid value "${r[0]} for header "${r[1]}"`);
  nl(TypeError, "ERR_INVALID_CHAR", r => `Invalid character in ${r[0]} [${r[1]}]`);
});
var GS = y((sbe, dN) => {
  "use strict";

  var wQ = require("http2"),
    {
      Writable: AQ
    } = require("stream"),
    {
      Agent: sN,
      globalAgent: _Q
    } = NS(),
    SQ = BS(),
    EQ = US(),
    PQ = tN(),
    CQ = nN(),
    {
      ERR_INVALID_ARG_TYPE: WS,
      ERR_INVALID_PROTOCOL: xQ,
      ERR_HTTP_HEADERS_SENT: aN,
      ERR_INVALID_HTTP_TOKEN: DQ,
      ERR_HTTP_INVALID_HEADER_VALUE: LQ,
      ERR_INVALID_CHAR: TQ
    } = oN(),
    {
      HTTP2_HEADER_STATUS: cN,
      HTTP2_HEADER_METHOD: uN,
      HTTP2_HEADER_PATH: lN,
      HTTP2_METHOD_CONNECT: $Q
    } = wQ.constants,
    ur = Symbol("headers"),
    jS = Symbol("origin"),
    VS = Symbol("session"),
    pN = Symbol("options"),
    hy = Symbol("flushedHeaders"),
    mf = Symbol("jobs"),
    kQ = /^[\^`\-\w!#$%&*+.|~]+$/,
    RQ = /[^\t\u0020-\u007E\u0080-\u00FF]/,
    qS = class extends AQ {
      constructor(e, t, n) {
        super({
          autoDestroy: !1
        });
        let i = typeof e == "string" || e instanceof URL;
        if (i && (e = EQ(e instanceof URL ? e : new URL(e))), typeof t == "function" || t === void 0 ? (n = t, t = i ? e : {
          ...e
        }) : t = {
          ...e,
          ...t
        }, t.h2session) this[VS] = t.h2session;else if (t.agent === !1) this.agent = new sN({
          maxFreeSessions: 0
        });else if (typeof t.agent > "u" || t.agent === null) typeof t.createConnection == "function" ? (this.agent = new sN({
          maxFreeSessions: 0
        }), this.agent.createConnection = t.createConnection) : this.agent = _Q;else if (typeof t.agent.request == "function") this.agent = t.agent;else throw new WS("options.agent", ["Agent-like Object", "undefined", "false"], t.agent);
        if (t.protocol && t.protocol !== "https:") throw new xQ(t.protocol, "https:");
        let o = t.port || t.defaultPort || this.agent && this.agent.defaultPort || 443,
          s = t.hostname || t.host || "localhost";
        delete t.hostname, delete t.host, delete t.port;
        let {
          timeout: a
        } = t;
        if (t.timeout = void 0, this[ur] = Object.create(null), this[mf] = [], this.socket = null, this.connection = null, this.method = t.method || "GET", this.path = t.path, this.res = null, this.aborted = !1, this.reusedSocket = !1, t.headers) for (let [c, u] of Object.entries(t.headers)) this.setHeader(c, u);
        t.auth && !("authorization" in this[ur]) && (this[ur].authorization = "Basic " + Buffer.from(t.auth).toString("base64")), t.session = t.tlsSession, t.path = t.socketPath, this[pN] = t, o === 443 ? (this[jS] = `https://${s}`, ":authority" in this[ur] || (this[ur][":authority"] = s)) : (this[jS] = `https://${s}:${o}`, ":authority" in this[ur] || (this[ur][":authority"] = `${s}:${o}`)), a && this.setTimeout(a), n && this.once("response", n), this[hy] = !1;
      }
      get method() {
        return this[ur][uN];
      }
      set method(e) {
        e && (this[ur][uN] = e.toUpperCase());
      }
      get path() {
        return this[ur][lN];
      }
      set path(e) {
        e && (this[ur][lN] = e);
      }
      get _mustNotHaveABody() {
        return this.method === "GET" || this.method === "HEAD" || this.method === "DELETE";
      }
      _write(e, t, n) {
        if (this._mustNotHaveABody) {
          n(new Error("The GET, HEAD and DELETE methods must NOT have a body"));
          return;
        }
        this.flushHeaders();
        let i = () => this._request.write(e, t, n);
        this._request ? i() : this[mf].push(i);
      }
      _final(e) {
        if (this.destroyed) return;
        this.flushHeaders();
        let t = () => {
          if (this._mustNotHaveABody) {
            e();
            return;
          }
          this._request.end(e);
        };
        this._request ? t() : this[mf].push(t);
      }
      abort() {
        this.res && this.res.complete || (this.aborted || process.nextTick(() => this.emit("abort")), this.aborted = !0, this.destroy());
      }
      _destroy(e, t) {
        this.res && this.res._dump(), this._request && this._request.destroy(), t(e);
      }
      async flushHeaders() {
        if (this[hy] || this.destroyed) return;
        this[hy] = !0;
        let e = this.method === $Q,
          t = n => {
            if (this._request = n, this.destroyed) {
              n.destroy();
              return;
            }
            e || PQ(n, this, ["timeout", "continue", "close", "error"]);
            let i = s => (...a) => {
              !this.writable && !this.destroyed ? s(...a) : this.once("finish", () => {
                s(...a);
              });
            };
            n.once("response", i((s, a, c) => {
              let u = new SQ(this.socket, n.readableHighWaterMark);
              this.res = u, u.req = this, u.statusCode = s[cN], u.headers = s, u.rawHeaders = c, u.once("end", () => {
                this.aborted ? (u.aborted = !0, u.emit("aborted")) : (u.complete = !0, u.socket = null, u.connection = null);
              }), e ? (u.upgrade = !0, this.emit("connect", u, n, Buffer.alloc(0)) ? this.emit("close") : n.destroy()) : (n.on("data", l => {
                !u._dumped && !u.push(l) && n.pause();
              }), n.once("end", () => {
                u.push(null);
              }), this.emit("response", u) || u._dump());
            })), n.once("headers", i(s => this.emit("information", {
              statusCode: s[cN]
            }))), n.once("trailers", i((s, a, c) => {
              let {
                res: u
              } = this;
              u.trailers = s, u.rawTrailers = c;
            }));
            let {
              socket: o
            } = n.session;
            this.socket = o, this.connection = o;
            for (let s of this[mf]) s();
            this.emit("socket", this.socket);
          };
        if (this[VS]) try {
          t(this[VS].request(this[ur]));
        } catch (n) {
          this.emit("error", n);
        } else {
          this.reusedSocket = !0;
          try {
            t(await this.agent.request(this[jS], this[pN], this[ur]));
          } catch (n) {
            this.emit("error", n);
          }
        }
      }
      getHeader(e) {
        if (typeof e != "string") throw new WS("name", "string", e);
        return this[ur][e.toLowerCase()];
      }
      get headersSent() {
        return this[hy];
      }
      removeHeader(e) {
        if (typeof e != "string") throw new WS("name", "string", e);
        if (this.headersSent) throw new aN("remove");
        delete this[ur][e.toLowerCase()];
      }
      setHeader(e, t) {
        if (this.headersSent) throw new aN("set");
        if (typeof e != "string" || !kQ.test(e) && !CQ(e)) throw new DQ("Header name", e);
        if (typeof t > "u") throw new LQ(t, e);
        if (RQ.test(t)) throw new TQ("header content", e);
        this[ur][e.toLowerCase()] = t;
      }
      setNoDelay() {}
      setSocketKeepAlive() {}
      setTimeout(e, t) {
        let n = () => this._request.setTimeout(e, t);
        return this._request ? n() : this[mf].push(n), this;
      }
      get maxHeadersCount() {
        if (!this.destroyed && this._request) return this._request.session.localSettings.maxHeaderListSize;
      }
      set maxHeadersCount(e) {}
    };
  dN.exports = qS;
});
var hN = y((abe, fN) => {
  "use strict";

  var MQ = require("tls");
  fN.exports = (r = {}, e = MQ.connect) => new Promise((t, n) => {
    let i = !1,
      o,
      s = async () => {
        await c, o.off("timeout", a), o.off("error", n), r.resolveSocket ? (t({
          alpnProtocol: o.alpnProtocol,
          socket: o,
          timeout: i
        }), i && (await Promise.resolve(), o.emit("timeout"))) : (o.destroy(), t({
          alpnProtocol: o.alpnProtocol,
          timeout: i
        }));
      },
      a = async () => {
        i = !0, s();
      },
      c = (async () => {
        try {
          o = await e(r, s), o.on("error", n), o.once("timeout", a);
        } catch (u) {
          n(u);
        }
      })();
  });
});
var HN = y((cbe, mN) => {
  "use strict";

  var OQ = require("net");
  mN.exports = r => {
    let e = r.host,
      t = r.headers && r.headers.host;
    return t && (t.startsWith("[") ? t.indexOf("]") === -1 ? e = t : e = t.slice(1, -1) : e = t.split(":", 1)[0]), OQ.isIP(e) ? "" : e;
  };
});
var bN = y((ube, XS) => {
  "use strict";

  var gN = require("http"),
    KS = require("https"),
    NQ = hN(),
    FQ = MS(),
    BQ = GS(),
    UQ = HN(),
    WQ = US(),
    my = new FQ({
      maxSize: 100
    }),
    Hf = new Map(),
    yN = (r, e, t) => {
      e._httpMessage = {
        shouldKeepAlive: !0
      };
      let n = () => {
        r.emit("free", e, t);
      };
      e.on("free", n);
      let i = () => {
        r.removeSocket(e, t);
      };
      e.on("close", i);
      let o = () => {
        r.removeSocket(e, t), e.off("close", i), e.off("free", n), e.off("agentRemove", o);
      };
      e.on("agentRemove", o), r.emit("free", e, t);
    },
    jQ = async r => {
      let e = `${r.host}:${r.port}:${r.ALPNProtocols.sort()}`;
      if (!my.has(e)) {
        if (Hf.has(e)) return (await Hf.get(e)).alpnProtocol;
        let {
          path: t,
          agent: n
        } = r;
        r.path = r.socketPath;
        let i = NQ(r);
        Hf.set(e, i);
        try {
          let {
            socket: o,
            alpnProtocol: s
          } = await i;
          if (my.set(e, s), r.path = t, s === "h2") o.destroy();else {
            let {
                globalAgent: a
              } = KS,
              c = KS.Agent.prototype.createConnection;
            n ? n.createConnection === c ? yN(n, o, r) : o.destroy() : a.createConnection === c ? yN(a, o, r) : o.destroy();
          }
          return Hf.delete(e), s;
        } catch (o) {
          throw Hf.delete(e), o;
        }
      }
      return my.get(e);
    };
  XS.exports = async (r, e, t) => {
    if ((typeof r == "string" || r instanceof URL) && (r = WQ(new URL(r))), typeof e == "function" && (t = e, e = void 0), e = {
      ALPNProtocols: ["h2", "http/1.1"],
      ...r,
      ...e,
      resolveSocket: !0
    }, !Array.isArray(e.ALPNProtocols) || e.ALPNProtocols.length === 0) throw new Error("The `ALPNProtocols` option must be an Array with at least one entry");
    e.protocol = e.protocol || "https:";
    let n = e.protocol === "https:";
    e.host = e.hostname || e.host || "localhost", e.session = e.tlsSession, e.servername = e.servername || UQ(e), e.port = e.port || (n ? 443 : 80), e._defaultAgent = n ? KS.globalAgent : gN.globalAgent;
    let i = e.agent;
    if (i) {
      if (i.addRequest) throw new Error("The `options.agent` object can contain only `http`, `https` or `http2` properties");
      e.agent = i[n ? "https" : "http"];
    }
    return n && (await jQ(e)) === "h2" ? (i && (e.agent = i.http2), new BQ(e, t)) : gN.request(e, t);
  };
  XS.exports.protocolCache = my;
});
var IN = y((lbe, vN) => {
  "use strict";

  var VQ = require("http2"),
    qQ = NS(),
    zS = GS(),
    GQ = BS(),
    KQ = bN(),
    XQ = (r, e, t) => new zS(r, e, t),
    zQ = (r, e, t) => {
      let n = new zS(r, e, t);
      return n.end(), n;
    };
  vN.exports = {
    ...VQ,
    ClientRequest: zS,
    IncomingMessage: GQ,
    ...qQ,
    request: XQ,
    get: zQ,
    auto: KQ
  };
});
var YS = y(JS => {
  "use strict";

  Object.defineProperty(JS, "__esModule", {
    value: !0
  });
  var wN = Io();
  JS.default = r => wN.default.nodeStream(r) && wN.default.function_(r.getBoundary);
});
var EN = y(QS => {
  "use strict";

  Object.defineProperty(QS, "__esModule", {
    value: !0
  });
  var _N = require("fs"),
    SN = require("util"),
    AN = Io(),
    JQ = YS(),
    YQ = SN.promisify(_N.stat);
  QS.default = async (r, e) => {
    if (e && "content-length" in e) return Number(e["content-length"]);
    if (!r) return 0;
    if (AN.default.string(r)) return Buffer.byteLength(r);
    if (AN.default.buffer(r)) return r.length;
    if (JQ.default(r)) return SN.promisify(r.getLength.bind(r))();
    if (r instanceof _N.ReadStream) {
      let {
        size: t
      } = await YQ(r.path);
      return t === 0 ? void 0 : t;
    }
  };
});
var eE = y(ZS => {
  "use strict";

  Object.defineProperty(ZS, "__esModule", {
    value: !0
  });
  function QQ(r, e, t) {
    let n = {};
    for (let i of t) n[i] = (...o) => {
      e.emit(i, ...o);
    }, r.on(i, n[i]);
    return () => {
      for (let i of t) r.off(i, n[i]);
    };
  }
  ZS.default = QQ;
});
var PN = y(tE => {
  "use strict";

  Object.defineProperty(tE, "__esModule", {
    value: !0
  });
  tE.default = () => {
    let r = [];
    return {
      once(e, t, n) {
        e.once(t, n), r.push({
          origin: e,
          event: t,
          fn: n
        });
      },
      unhandleAll() {
        for (let e of r) {
          let {
            origin: t,
            event: n,
            fn: i
          } = e;
          t.removeListener(n, i);
        }
        r.length = 0;
      }
    };
  };
});
var xN = y(gf => {
  "use strict";

  Object.defineProperty(gf, "__esModule", {
    value: !0
  });
  gf.TimeoutError = void 0;
  var ZQ = require("net"),
    eZ = PN(),
    CN = Symbol("reentry"),
    tZ = () => {},
    Hy = class extends Error {
      constructor(e, t) {
        super(`Timeout awaiting '${t}' for ${e}ms`), this.event = t, this.name = "TimeoutError", this.code = "ETIMEDOUT";
      }
    };
  gf.TimeoutError = Hy;
  gf.default = (r, e, t) => {
    if (CN in r) return tZ;
    r[CN] = !0;
    let n = [],
      {
        once: i,
        unhandleAll: o
      } = eZ.default(),
      s = (p, d, f) => {
        var h;
        let H = setTimeout(d, p, p, f);
        (h = H.unref) === null || h === void 0 || h.call(H);
        let b = () => {
          clearTimeout(H);
        };
        return n.push(b), b;
      },
      {
        host: a,
        hostname: c
      } = t,
      u = (p, d) => {
        r.destroy(new Hy(p, d));
      },
      l = () => {
        for (let p of n) p();
        o();
      };
    if (r.once("error", p => {
      if (l(), r.listenerCount("error") === 0) throw p;
    }), r.once("close", l), i(r, "response", p => {
      i(p, "end", l);
    }), typeof e.request < "u" && s(e.request, u, "request"), typeof e.socket < "u") {
      let p = () => {
        u(e.socket, "socket");
      };
      r.setTimeout(e.socket, p), n.push(() => {
        r.removeListener("timeout", p);
      });
    }
    return i(r, "socket", p => {
      var d;
      let {
        socketPath: f
      } = r;
      if (p.connecting) {
        let h = !!(f ?? ZQ.isIP((d = c ?? a) !== null && d !== void 0 ? d : "") !== 0);
        if (typeof e.lookup < "u" && !h && typeof p.address().address > "u") {
          let H = s(e.lookup, u, "lookup");
          i(p, "lookup", H);
        }
        if (typeof e.connect < "u") {
          let H = () => s(e.connect, u, "connect");
          h ? i(p, "connect", H()) : i(p, "lookup", b => {
            b === null && i(p, "connect", H());
          });
        }
        typeof e.secureConnect < "u" && t.protocol === "https:" && i(p, "connect", () => {
          let H = s(e.secureConnect, u, "secureConnect");
          i(p, "secureConnect", H);
        });
      }
      if (typeof e.send < "u") {
        let h = () => s(e.send, u, "send");
        p.connecting ? i(p, "connect", () => {
          i(r, "upload-complete", h());
        }) : i(r, "upload-complete", h());
      }
    }), typeof e.response < "u" && i(r, "upload-complete", () => {
      let p = s(e.response, u, "response");
      i(r, "response", p);
    }), l;
  };
});
var LN = y(rE => {
  "use strict";

  Object.defineProperty(rE, "__esModule", {
    value: !0
  });
  var DN = Io();
  rE.default = r => {
    r = r;
    let e = {
      protocol: r.protocol,
      hostname: DN.default.string(r.hostname) && r.hostname.startsWith("[") ? r.hostname.slice(1, -1) : r.hostname,
      host: r.host,
      hash: r.hash,
      search: r.search,
      pathname: r.pathname,
      href: r.href,
      path: `${r.pathname || ""}${r.search || ""}`
    };
    return DN.default.string(r.port) && r.port.length > 0 && (e.port = Number(r.port)), (r.username || r.password) && (e.auth = `${r.username || ""}:${r.password || ""}`), e;
  };
});
var TN = y(nE => {
  "use strict";

  Object.defineProperty(nE, "__esModule", {
    value: !0
  });
  var rZ = require("url"),
    nZ = ["protocol", "host", "hostname", "port", "pathname", "search"];
  nE.default = (r, e) => {
    var t, n;
    if (e.path) {
      if (e.pathname) throw new TypeError("Parameters `path` and `pathname` are mutually exclusive.");
      if (e.search) throw new TypeError("Parameters `path` and `search` are mutually exclusive.");
      if (e.searchParams) throw new TypeError("Parameters `path` and `searchParams` are mutually exclusive.");
    }
    if (e.search && e.searchParams) throw new TypeError("Parameters `search` and `searchParams` are mutually exclusive.");
    if (!r) {
      if (!e.protocol) throw new TypeError("No URL protocol specified");
      r = `${e.protocol}//${(n = (t = e.hostname) !== null && t !== void 0 ? t : e.host) !== null && n !== void 0 ? n : ""}`;
    }
    let i = new rZ.URL(r);
    if (e.path) {
      let o = e.path.indexOf("?");
      o === -1 ? e.pathname = e.path : (e.pathname = e.path.slice(0, o), e.search = e.path.slice(o + 1)), delete e.path;
    }
    for (let o of nZ) e[o] && (i[o] = e[o].toString());
    return i;
  };
});
var $N = y(oE => {
  "use strict";

  Object.defineProperty(oE, "__esModule", {
    value: !0
  });
  var iE = class {
    constructor() {
      this.weakMap = new WeakMap(), this.map = new Map();
    }
    set(e, t) {
      typeof e == "object" ? this.weakMap.set(e, t) : this.map.set(e, t);
    }
    get(e) {
      return typeof e == "object" ? this.weakMap.get(e) : this.map.get(e);
    }
    has(e) {
      return typeof e == "object" ? this.weakMap.has(e) : this.map.has(e);
    }
  };
  oE.default = iE;
});
var aE = y(sE => {
  "use strict";

  Object.defineProperty(sE, "__esModule", {
    value: !0
  });
  var iZ = async r => {
    let e = [],
      t = 0;
    for await (let n of r) e.push(n), t += Buffer.byteLength(n);
    return Buffer.isBuffer(e[0]) ? Buffer.concat(e, t) : Buffer.from(e.join(""));
  };
  sE.default = iZ;
});
var RN = y(Ka => {
  "use strict";

  Object.defineProperty(Ka, "__esModule", {
    value: !0
  });
  Ka.dnsLookupIpVersionToFamily = Ka.isDnsLookupIpVersion = void 0;
  var kN = {
    auto: 0,
    ipv4: 4,
    ipv6: 6
  };
  Ka.isDnsLookupIpVersion = r => r in kN;
  Ka.dnsLookupIpVersionToFamily = r => {
    if (Ka.isDnsLookupIpVersion(r)) return kN[r];
    throw new Error("Invalid DNS lookup IP version");
  };
});
var cE = y(gy => {
  "use strict";

  Object.defineProperty(gy, "__esModule", {
    value: !0
  });
  gy.isResponseOk = void 0;
  gy.isResponseOk = r => {
    let {
        statusCode: e
      } = r,
      t = r.request.options.followRedirect ? 299 : 399;
    return e >= 200 && e <= t || e === 304;
  };
});
var ON = y(uE => {
  "use strict";

  Object.defineProperty(uE, "__esModule", {
    value: !0
  });
  var MN = new Set();
  uE.default = r => {
    MN.has(r) || (MN.add(r), process.emitWarning(`Got: ${r}`, {
      type: "DeprecationWarning"
    }));
  };
});
var NN = y(lE => {
  "use strict";

  Object.defineProperty(lE, "__esModule", {
    value: !0
  });
  var ze = Io(),
    oZ = (r, e) => {
      if (ze.default.null_(r.encoding)) throw new TypeError("To get a Buffer, set `options.responseType` to `buffer` instead");
      ze.assert.any([ze.default.string, ze.default.undefined], r.encoding), ze.assert.any([ze.default.boolean, ze.default.undefined], r.resolveBodyOnly), ze.assert.any([ze.default.boolean, ze.default.undefined], r.methodRewriting), ze.assert.any([ze.default.boolean, ze.default.undefined], r.isStream), ze.assert.any([ze.default.string, ze.default.undefined], r.responseType), r.responseType === void 0 && (r.responseType = "text");
      let {
        retry: t
      } = r;
      if (e ? r.retry = {
        ...e.retry
      } : r.retry = {
        calculateDelay: n => n.computedValue,
        limit: 0,
        methods: [],
        statusCodes: [],
        errorCodes: [],
        maxRetryAfter: void 0
      }, ze.default.object(t) ? (r.retry = {
        ...r.retry,
        ...t
      }, r.retry.methods = [...new Set(r.retry.methods.map(n => n.toUpperCase()))], r.retry.statusCodes = [...new Set(r.retry.statusCodes)], r.retry.errorCodes = [...new Set(r.retry.errorCodes)]) : ze.default.number(t) && (r.retry.limit = t), ze.default.undefined(r.retry.maxRetryAfter) && (r.retry.maxRetryAfter = Math.min(...[r.timeout.request, r.timeout.connect].filter(ze.default.number))), ze.default.object(r.pagination)) {
        e && (r.pagination = {
          ...e.pagination,
          ...r.pagination
        });
        let {
          pagination: n
        } = r;
        if (!ze.default.function_(n.transform)) throw new Error("`options.pagination.transform` must be implemented");
        if (!ze.default.function_(n.shouldContinue)) throw new Error("`options.pagination.shouldContinue` must be implemented");
        if (!ze.default.function_(n.filter)) throw new TypeError("`options.pagination.filter` must be implemented");
        if (!ze.default.function_(n.paginate)) throw new Error("`options.pagination.paginate` must be implemented");
      }
      return r.responseType === "json" && r.headers.accept === void 0 && (r.headers.accept = "application/json"), r;
    };
  lE.default = oZ;
});
var FN = y(yf => {
  "use strict";

  Object.defineProperty(yf, "__esModule", {
    value: !0
  });
  yf.retryAfterStatusCodes = void 0;
  yf.retryAfterStatusCodes = new Set([413, 429, 503]);
  var sZ = ({
    attemptCount: r,
    retryOptions: e,
    error: t,
    retryAfter: n
  }) => {
    if (r > e.limit) return 0;
    let i = e.methods.includes(t.options.method),
      o = e.errorCodes.includes(t.code),
      s = t.response && e.statusCodes.includes(t.response.statusCode);
    if (!i || !o && !s) return 0;
    if (t.response) {
      if (n) return e.maxRetryAfter === void 0 || n > e.maxRetryAfter ? 0 : n;
      if (t.response.statusCode === 413) return 0;
    }
    let a = Math.random() * 100;
    return 2 ** (r - 1) * 1e3 + a;
  };
  yf.default = sZ;
});