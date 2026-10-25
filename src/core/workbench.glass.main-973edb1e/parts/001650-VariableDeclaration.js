var XQm,
  QQm,
  ZQm,
  JQm,
  nis,
  iis,
  UJa,
  LTi,
  ris,
  bbe,
  sis = L({
    "communicationProfile.js"() {
      "use strict";

      E(), Vi(), A_(), cV(), XQm = 500, QQm = 200, ZQm = /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/, JQm = /^[A-Za-z][A-Za-z0-9_]*$/, nis = "unknown", iis = ft.or(ch, Sm), UJa = Object.freeze({
        complete() {}
      }), LTi = class Tdy {
        static get instance() {
          return this._instance ??= new Tdy();
        }
        isProfiling() {
          return this.session !== void 0;
        }
        start() {
          this.reset(), this.session = {
            methods: new Map(),
            overflowedCalls: 0
          };
        }
        reset() {
          this.session?.methods.clear(), this.session = void 0;
        }
        beginCall(e, n) {
          const i = this.session;
          if (i === void 0) return UJa;
          const r = KQm(e, ZQm),
            s = r === nis ? nis : KQm(n, JQm),
            o = `${r}\0${s}`;
          let a = i.methods.get(o);
          if (a === void 0) {
            if (i.methods.size >= XQm) return i.overflowedCalls++, UJa;
            a = {
              service: r,
              method: s,
              calls: 0,
              ok: 0,
              canceled: 0,
              error: 0,
              totalMs: 0,
              maxMs: 0
            }, i.methods.set(o, a);
          }
          a.calls++;
          let l = !1;
          return {
            complete: (c, u) => {
              if (l || this.session !== i) return;
              l = !0;
              const d = Number.isFinite(u) ? Math.max(0, u) : 0;
              a.totalMs += d, a.maxMs = Math.max(a.maxMs, d), a[c]++;
            }
          };
        }
        generateReport() {
          const e = this.session;
          let n = `## Cursor Connect

`;
          if (e === void 0 || e.methods.size === 0) return `${n}No Cursor Connect calls were captured.

`;
          n += `|Service|Method|Calls|In flight|OK|Canceled|Errors|Avg|Max|
`, n += `|-|-|-:|-:|-:|-:|-:|-:|-:|
`;
          const i = [...e.methods.values()].sort((r, s) => {
            const o = r.ok + r.canceled + r.error,
              a = s.ok + s.canceled + s.error;
            return (a === 0 ? 0 : s.totalMs / a) - (o === 0 ? 0 : r.totalMs / o) || r.service.localeCompare(s.service) || r.method.localeCompare(s.method);
          });
          for (const r of i) {
            const s = r.ok + r.canceled + r.error,
              o = s === 0 ? "\u2014" : `${(r.totalMs / s).toFixed(1)}ms`;
            n += `|\`${r.service}\`|\`${r.method}\`|${r.calls}|${r.calls - s}|${r.ok}|${r.canceled}|${r.error}|${o}|${r.maxMs.toFixed(1)}ms|
`;
          }
          return n += `
Overflow: ${e.overflowedCalls} calls were not retained.

`, n;
        }
      }, ris = class {
        constructor() {
          this._count = 0, this._sum = 0, this._min = Number.MAX_VALUE, this._max = 0;
        }
        record(t) {
          this._count++, this._sum += t, this._min = Math.min(this._min, t), this._max = Math.max(this._max, t);
        }
        get min() {
          return this._count > 0 ? this._min : 0;
        }
        get max() {
          return this._max;
        }
        get avg() {
          return this._count > 0 ? this._sum / this._count : 0;
        }
      }, bbe = class Edy {
        constructor() {
          this.isActive = !1, this.startTime = Date.now(), this.stats = new Map();
        }
        static get instance() {
          return this._instance ??= new Edy();
        }
        getStats(e) {
          let n = this.stats.get(e);
          return n === void 0 && (n = {
            incoming: YQm(),
            outgoing: YQm()
          }, this.stats.set(e, n)), n;
        }
        isProfiling() {
          return this.isActive;
        }
        reset() {
          this.isActive = !1, this.stats.clear(), LTi.instance.reset();
        }
        start() {
          this.isActive || (this.isActive = !0, this.startTime = Date.now(), LTi.instance.start());
        }
        recordIncoming(e, n, i, r, s) {
          const o = this.getStats(e);
          if (r === 0) {
            if (!s.startsWith("receiveReply")) return;
            const l = o.outgoing.pendingRequests.get(i);
            if (l === void 0 || (o.outgoing.pendingRequests.delete(i), !this.isActive)) return;
            this.recordLatency(o.outgoing, l, Date.now());
            return;
          }
          const a = this.parseCommand(s);
          a !== null && (i !== 0 && o.incoming.pendingRequests.set(i, {
            time: Date.now(),
            command: a
          }), this.isActive && this.recordRequest(o.incoming, a, n));
        }
        recordOutgoing(e, n, i, r, s) {
          const o = this.getStats(e);
          if (r === 0) {
            const l = this.parseCommand(s);
            if (l === null || (i !== 0 && o.outgoing.pendingRequests.set(i, {
              time: Date.now(),
              command: l
            }), !this.isActive)) return;
            this.recordRequest(o.outgoing, l, n);
            return;
          }
          if (!s.startsWith("reply")) return;
          const a = o.incoming.pendingRequests.get(i);
          a !== void 0 && (o.incoming.pendingRequests.delete(i), this.isActive && this.recordLatency(o.incoming, a, Date.now()));
        }
        getPendingRequestsSnapshot() {
          const e = new Map();
          for (const [n, i] of this.stats) e.set(n, {
            total: i.incoming.pendingRequests.size + i.outgoing.pendingRequests.size
          });
          return e;
        }
        generateReport() {
          const e = Date.now(),
            n = e - this.startTime;
          let i = `# Network & IPC Profile

`;
          i += `*Duration: ${(n / 1e3).toFixed(1)}s*

`, i += `> This local-only profile contains method names, counts, sizes, outcomes, and timing. It does not contain payloads, headers, URLs, request IDs, paths, prompts, error messages, or credentials.

`, i += `Captured: renderer Cursor Connect calls and renderer \u2194 extension-host RPC.

`, i += `Not captured: raw sockets, Electron IPC, MessagePorts, MCP-internal HTTP, third-party extension networking, or the direct Glass terminal WebSocket transport.

`, i += LTi.instance.generateReport(), i += `## Extension Host RPC

`;
          for (const [r, s] of this.stats) i += `### ${XI(r)}

`, i += `#### Traffic Summary
`, i += `- **Incoming:** ${this.formatBytes(s.incoming.total)} (${this.formatNumber(s.incoming.count)} messages)
`, i += `- **Outgoing:** ${this.formatBytes(s.outgoing.total)} (${this.formatNumber(s.outgoing.count)} messages)
`, i += `- **Messages/sec:** ${((s.incoming.count + s.outgoing.count) * 1e3 / n).toFixed(1)}

`, i += this.pendingReport(s, e), i += this.latencyReport(s), i += this.commandReport(s);
          return i;
        }
        parseCommand(e) {
          const i = ["request: ", "notify: ", "receiveRequest "].find(s => e.startsWith(s));
          if (i === void 0) return null;
          const r = e.indexOf("(", i.length);
          return e.slice(i.length, r < 0 ? void 0 : r).trim();
        }
        recordRequest(e, n, i) {
          e.total += i, e.count++;
          const r = e.byCommand.get(n) ?? {
            count: 0,
            bytes: 0,
            latencies: new ris()
          };
          r.count++, r.bytes += i, e.byCommand.set(n, r);
        }
        recordLatency(e, n, i) {
          const r = i - n.time;
          e.latencies.record(r), e.byCommand.get(n.command)?.latencies.record(r);
        }
        pendingReport(e, n) {
          const i = a => {
              let l;
              for (const c of a.values()) {
                const u = n - c.time;
                (l === void 0 || u > l.age) && (l = {
                  command: c.command,
                  age: u
                });
              }
              return l;
            },
            r = i(e.incoming.pendingRequests),
            s = i(e.outgoing.pendingRequests);
          let o = `#### Pending Requests
`;
          return o += `- **Incoming:** ${this.formatNumber(e.incoming.pendingRequests.size)}
`, o += `- **Outgoing:** ${this.formatNumber(e.outgoing.pendingRequests.size)}
`, r && (o += `- **Oldest Incoming:** \`${r.command}\` (${this.formatTime(r.age)})
`), s && (o += `- **Oldest Outgoing:** \`${s.command}\` (${this.formatTime(s.age)})
`), `${o}
`;
        }
        latencyReport(e) {
          let n = `#### Overall Latency (ms)
`;
          return n += `|Direction|Min|Avg|Max|
|-|-|-|-|
`, n += `|**Incoming**|${e.incoming.latencies.min.toFixed(1)}ms|${e.incoming.latencies.avg.toFixed(1)}ms|${e.incoming.latencies.max.toFixed(1)}ms|
`, n += `|**Outgoing**|${e.outgoing.latencies.min.toFixed(1)}ms|${e.outgoing.latencies.avg.toFixed(1)}ms|${e.outgoing.latencies.max.toFixed(1)}ms|

`, n;
        }
        commandReport(e) {
          const n = new Map([...e.incoming.byCommand, ...e.outgoing.byCommand]),
            i = new Map();
          for (const [o, a] of n) {
            const l = o.split(".", 2)[0] || "Other",
              c = i.get(l) ?? {
                count: 0,
                bytes: 0,
                latencies: new ris(),
                commands: []
              };
            c.count += a.count, c.bytes += a.bytes, c.latencies.record(a.latencies.avg), c.commands.push([o, a]), i.set(l, c);
          }
          const r = [...i.entries()].sort((o, a) => a[1].latencies.avg - o[1].latencies.avg);
          let s = `#### Command Groups
`;
          s += `|Namespace|Avg Latency|Count|Total Size|
|-|-:|-:|-:|
`;
          for (const [o, a] of r) s += `|**\`${o}\`**|${a.latencies.avg.toFixed(1)}ms|${this.formatNumber(a.count)}|${this.formatBytes(a.bytes)}|
`;
          s += `

#### Top Commands By Latency


`, s += `|Command|Count|Avg|Max|Min|Traffic|
|-|-:|-:|-:|-:|-:|
`;
          for (const [o, a] of r) {
            s += `||
|**\`${o}\`**|
||
`;
            for (const [l, c] of a.commands.sort((u, d) => d[1].latencies.avg - u[1].latencies.avg).slice(0, 10)) {
              const u = l.split(".").slice(1).join(".");
              s += `|&nbsp; &nbsp; &nbsp; &nbsp; \`${u}\`|${this.formatNumber(c.count)}|${c.latencies.avg.toFixed(1)}ms|${c.latencies.max.toFixed(1)}ms|${c.latencies.min.toFixed(1)}ms|${this.formatBytes(c.bytes)}|
`;
            }
          }
          return `${s}

`;
        }
        formatNumber(e) {
          return e.toLocaleString();
        }
        formatBytes(e) {
          const n = ["B", "KB", "MB", "GB"];
          let i = e,
            r = 0;
          for (; i >= 1024 && r < n.length - 1;) i /= 1024, r++;
          return `${i.toFixed(1)} ${n[r]}`;
        }
        formatTime(e) {
          return e < 1e3 ? `${e.toFixed(0)}ms` : e < 60 * 1e3 ? `${(e / 1e3).toFixed(1)}s` : `${Math.floor(e / 6e4)}m ${Math.floor(e % 6e4 / 1e3)}s`;
        }
      };
    }
  });
function Uxk(t, e) {
  return e?.aborted === !0 || Ra(t) || t instanceof Error && t.name === "AbortError" || t instanceof Ts && t.code === tr.Canceled ? "canceled" : "error";
}
function eZm(t, e, n, i) {
  let r = !1;
  const s = a => {
      r || (r = !0, e?.removeEventListener("abort", o), t.complete(a, i() - n));
    },
    o = () => s("canceled");
  return e?.aborted === !0 ? o() : e?.addEventListener("abort", o, {
    once: !0
  }), {
    completeOk: () => s("ok"),
    completeCanceled: o,
    completeError: a => s(Uxk(a, e))
  };
}
function jxk(t, e) {
  return {
    [Symbol.asyncIterator]() {
      const n = t[Symbol.asyncIterator]();
      return {
        async next() {
          try {
            const i = await n.next();
            return i.done && e.completeOk(), i;
          } catch (i) {
            throw e.completeError(i), i;
          }
        },
        async return(i) {
          try {
            const r = n.return ? await n.return(i) : {
              done: !0,
              value: void 0
            };
            return e.completeCanceled(), r;
          } catch (r) {
            throw e.completeError(r), r;
          }
        },
        async throw(i) {
          try {
            if (!n.throw) throw await n.return?.(), e.completeError(i), i;
            const r = await n.throw(i);
            return r.done && e.completeError(i), r;
          } catch (r) {
            throw e.completeError(r), r;
          }
        }
      };
    }
  };
}
function $xk(t, e = LTi.instance, n = () => performance.now()) {
  async function i(s, o, a, l, c, u, d) {
    const h = n(),
      p = eZm(e.beginCall(s.typeName, o.name), a, h, n);
    try {
      const f = await t.unary(s, o, a, l, c, u, d);
      return p.completeOk(), f;
    } catch (f) {
      throw p.completeError(f), f;
    }
  }
  async function r(s, o, a, l, c, u, d) {
    const h = n(),
      p = eZm(e.beginCall(s.typeName, o.name), a, h, n);
    try {
      const f = await t.stream(s, o, a, l, c, u, d);
      return {
        ...f,
        message: jxk(f.message, p)
      };
    } catch (f) {
      throw p.completeError(f), f;
    }
  }
  return {
    unary(s, o, a, l, c, u, d) {
      return e.isProfiling() ? i(s, o, a, l, c, u, d) : t.unary(s, o, a, l, c, u, d);
    },
    stream(s, o, a, l, c, u, d) {
      return e.isProfiling() ? r(s, o, a, l, c, u, d) : t.stream(s, o, a, l, c, u, d);
    }
  };
}
var Hxk = L({
  "communicationProfileTransport.js"() {
    "use strict";

    E(), Gd(), bi(), sis();
  }
});
function Wxk(t, e) {
  return {
    [Symbol.asyncIterator]() {
      const n = t[Symbol.asyncIterator]();
      let i = !1;
      const r = {
        next: async (...s) => {
          const o = await n.next(...s);
          return !i && !o.done && (i = !0, e()), o;
        }
      };
      return n.return && (r.return = s => n.return(s)), n.throw && (r.throw = s => n.throw(s)), r;
    }
  };
}
var tZm,
  nZm,
  ois,
  OTi,
  jqe,
  ais,
  uat = L({
    "connectRequestService.js"() {
      "use strict";

      E(), kCe(), qt(), Ve(), uP(), Un(), kt(), jm(), Hxk(), tZm = 3e4, nZm = 100, ois = 12e4, OTi = {
        didSignalAuthReady: "code/cursor/didSignalAuthReady",
        didRegisterConnectTransport: "code/cursor/didRegisterConnectTransport",
        willSendFirstConnectRequest: "code/cursor/willSendFirstConnectRequest",
        didReceiveFirstConnectResponse: "code/cursor/didReceiveFirstConnectResponse"
      }, jqe = gl("aiConnectRequestService"), ais = class extends at {
        constructor(t) {
          super(), this.structuredLogService = t, this._onDidChangeTransport = this._register(new Ze()), this.onDidChangeTransport = this._onDidChangeTransport.event, this._provider = new lV(), this._extensionHostProvider = new lV(), this._authReady = new lV(), this._authHasToken = !1, this._transportGeneration = 0, this._sentFirstRequest = !1, this._receivedFirstResponse = !1;
        }
        registerConnectTransportProvider(t) {
          const e = this._markFirstResponse(t);
          return this._extensionHostProvider.set(e), this._setProvider(e);
        }
        registerStartupConnectTransportProvider(t) {
          this._transportGeneration === 0 && this._setProvider(t);
        }
        _setProvider(t) {
          this._transportGeneration === 0 && ad(OTi.didRegisterConnectTransport), this._provider.set(this._markFirstRequest($xk(t))), this._transportRegisteredTime = Date.now();
          const e = ++this._transportGeneration;
          return this._liveTransportGeneration = e, this._onDidChangeTransport.fire(), e;
        }
        markTransportUnavailable(t) {
          this._liveTransportGeneration === t && (this._liveTransportGeneration = void 0, this._provider.clear(), this._extensionHostProvider.clear(), this._onDidChangeTransport.fire());
        }
        isTransportLive() {
          return this._liveTransportGeneration !== void 0;
        }
        _markFirstRequest(t) {
          const e = () => {
            this._sentFirstRequest || (this._sentFirstRequest = !0, ad(OTi.willSendFirstConnectRequest));
          };
          return {
            unary: (n, i, r, s, o, a, l) => (e(), t.unary(n, i, r, s, o, a, l)),
            stream: (n, i, r, s, o, a, l) => (e(), t.stream(n, i, r, s, o, a, l))
          };
        }
        _markFirstResponse(t) {
          const e = () => {
            this._receivedFirstResponse || (this._receivedFirstResponse = !0, ad(OTi.didReceiveFirstConnectResponse));
          };
          return {
            unary: async (n, i, r, s, o, a, l) => {
              const c = await t.unary(n, i, r, s, o, a, l);
              return e(), c;
            },
            stream: async (n, i, r, s, o, a, l) => {
              const c = await t.stream(n, i, r, s, o, a, l);
              return this._receivedFirstResponse ? c : {
                ...c,
                message: Wxk(c.message, e)
              };
            }
          };
        }
        signalAuthReady(t) {
          this._authReadyTime === void 0 && ad(OTi.didSignalAuthReady), this._authHasToken = t, this._authReady.set(!0), this._authReadyTime = Date.now();
          const e = this._transportRegisteredTime !== void 0 && this._authReadyTime > this._transportRegisteredTime,
            n = {
              isReady: !0,
              hasToken: t,
              raceConditionPrevented: e,
              waitedMs: this._transportRegisteredTime ? this._authReadyTime - this._transportRegisteredTime : void 0
            };
          e && this.structuredLogService.info("auth", "Auth ready signal received - race condition would have been prevented", {
            subkey: "auth_ready_race_prevented",
            hasToken: String(t),
            waitedMs: String(n.waitedMs ?? 0)
          });
        }
        async waitForAuthReady() {
          const t = Date.now();
          try {
            await b_(this._authReady, AbortSignal.timeout(tZm));
            const e = this._authHasToken,
              n = Date.now() - t;
            return {
              isReady: !0,
              hasToken: e,
              waitedMs: n,
              raceConditionPrevented: n > nZm
            };
          } catch {
            const e = Date.now() - t;
            return this._authReady.getState().state === "pending" && this.structuredLogService.warn("auth", "Timeout waiting for auth ready signal", {
              subkey: "auth_ready_timeout",
              waitedMs: String(e)
            }), {
              isReady: !1,
              hasToken: !1,
              waitedMs: e
            };
          }
        }
        async transport() {
          try {
            return await b_(this._provider, AbortSignal.timeout(ois));
          } catch {
            throw this.structuredLogService.warn("transport", "Connect transport did not register within the wait budget", {
              subkey: "connect_transport_wait_timeout",
              waitedMs: String(ois),
              registrations: String(this._transportGeneration)
            }), new Error("No Connect transport provider registered.");
          }
        }
        async extensionHostTransport() {
          try {
            return await b_(this._extensionHostProvider, AbortSignal.timeout(ois));
          } catch {
            throw new Error("No extension-host Connect transport registered.");
          }
        }
      }, ais = Ae([F(0, qh)], ais), Cn(jqe, ais, 1, 1);
    }
  }),
  jJa,
  $Ja,
  FTi,
  iZm,
  rZm,
  HJa,
  gb,
  cC = L({
    "backendClient.js"() {
      "use strict";

      E(), Ef(), FJa(), Gd(), Ve(), Ja(), jm(), uat(), rp(), jJa = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), $Ja = t => {
        throw TypeError(t);
      }, FTi = (t, e) => (n, i) => e(n, i, t), iZm = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && $Ja("Object expected");
          var i, r;
          n && (i = e[jJa("asyncDispose")]), i === void 0 && (i = e[jJa("dispose")], n && (r = i)), typeof i != "function" && $Ja("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, rZm = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, HJa = new FinalizationRegistry(t => t.dispose()), gb = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.opts = t, this._reactiveStorageService = e, this._aiConnectRequestService = n, this._structuredLogService = i, this._metricsService = r, this._authWaitedOnce = !1, this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
          const s = new WeakRef(this),
            o = this._aiConnectRequestService.onDidChangeTransport(() => {
              const a = s.deref();
              if (!a) {
                o.dispose();
                return;
              }
              a.server = void 0;
            });
          this._register(o), HJa.register(this, o);
        }
        async get(t) {
          this.server === void 0 && this.createServer(t);
          const e = await this.server;
          if (e === void 0) throw new Error("Invariant violated! server did not get created.");
          return e;
        }
        createServer(t) {
          const e = this.createSingleServer(t);
          this.server = e, e.catch(() => {
            this.server === e && (this.server = void 0);
          });
        }
        async createSingleServer(t) {
          const e = this.opts.service.typeName;
          if (this.opts.waitForAuth !== !1 && !this._authWaitedOnce) {
            let l;
            if (t === void 0) l = await this._aiConnectRequestService.waitForAuthReady();else {
              var i = [];
              try {
                const c = iZm(i, Oy(t.withName("backendClient.waitForAuthReady")));
                c.span.setAttribute("service", e), l = await this._aiConnectRequestService.waitForAuthReady(), c.span.setAttribute("isReady", l.isReady), c.span.setAttribute("hasToken", l.hasToken), c.span.setAttribute("waitedMs", l.waitedMs ?? 0), c.span.setAttribute("raceConditionPrevented", l.raceConditionPrevented ?? !1);
              } catch (c) {
                var r = c,
                  s = !0;
              } finally {
                rZm(i, r, s);
              }
            }
            this._authWaitedOnce = !0, this._metricsService.distribution({
              stat: "backendClient.authReadyWaitMs",
              value: l.waitedMs ?? 0,
              tags: {
                service: e,
                isReady: l.isReady ? "true" : "false",
                hasToken: l.hasToken ? "true" : "false",
                raceConditionPrevented: l.raceConditionPrevented ? "true" : "false"
              }
            }), l.raceConditionPrevented && this._structuredLogService.info("auth", "BackendClient waited for auth before creating server", {
              subkey: "backend_client_auth_wait",
              service: e,
              waitedMs: String(l.waitedMs ?? 0),
              hasToken: String(l.hasToken)
            }), l.isReady || this._structuredLogService.warn("auth", "BackendClient proceeding without auth ready (timeout or logged out)", {
              subkey: "backend_client_no_auth",
              service: e,
              waitedMs: String(l.waitedMs ?? 0)
            });
          }
          const o = await this._aiConnectRequestService.transport();
          let a = o;
          if (this.opts.headerInjector) {
            const l = this.opts.headerInjector;
            a = {
              unary: async (c, u, d, h, p, f, g) => {
                const _ = new Headers(p);
                for (const [b, y] of Object.entries(await l(g?.get(tis)))) _.set(b, y);
                return o.unary(c, u, d, h, _, f, g);
              },
              stream: async (c, u, d, h, p, f, g) => {
                const _ = new Headers(p);
                for (const [b, y] of Object.entries(await l(g?.get(tis)))) _.set(b, y);
                return o.stream(c, u, d, h, Object.fromEntries(_), f, g);
              }
            };
          }
          return lJa(this.opts.service, a);
        }
      }, gb = Ae([FTi(1, ia), FTi(2, jqe), FTi(3, qh), FTi(4, Mh)], gb);
    }
  }),
  Ozt,
  lis,
  sZm,
  oZm,
  aZm,
  lZm,
  cZm,
  uZm,
  dZm,
  hZm,
  WJa,
  pZm,
  mZm,
  fZm,
  gZm,
  GJa,
  vZm,
  _Zm,
  qJa,
  bZm,
  yZm,
  SZm,
  kZm,
  wZm,
  BTi = L({
    "analytics_pb.js"() {
      "use strict";

      E(), hr(), Ozt = x.makeEnum("aiserver.v1.ClientOS", [{
        no: 0,
        name: "CLIENT_OS_UNSPECIFIED"
      }, {
        no: 1,
        name: "CLIENT_OS_WINDOWS"
      }, {
        no: 2,
        name: "CLIENT_OS_MACOS"
      }, {
        no: 3,
        name: "CLIENT_OS_LINUX"
      }, {
        no: 4,
        name: "CLIENT_OS_IOS"
      }, {
        no: 5,
        name: "CLIENT_OS_ANDROID"
      }]), lis = x.makeEnum("aiserver.v1.ClientLogLevel", [{
        no: 0,
        name: "CLIENT_LOG_LEVEL_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CLIENT_LOG_LEVEL_INFO",
        localName: "INFO"
      }, {
        no: 2,
        name: "CLIENT_LOG_LEVEL_DEBUG",
        localName: "DEBUG"
      }, {
        no: 3,
        name: "CLIENT_LOG_LEVEL_WARN",
        localName: "WARN"
      }, {
        no: 4,
        name: "CLIENT_LOG_LEVEL_ERROR",
        localName: "ERROR"
      }]), sZm = x.makeMessageType("aiserver.v1.BootstrapStatsigRequest", () => [{
        no: 1,
        name: "ignore_dev_status",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 2,
        name: "operating_system",
        kind: "enum",
        T: x.getEnumType(Ozt),
        opt: !0
      }, {
        no: 3,
        name: "device_model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "os_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "form_factor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "stable_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "client_channel",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "bundle_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "mobile_app_store_country",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "native_build",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "ota_update_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "ota_runtime_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "ota_embedded_launch",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), oZm = x.makeMessageType("aiserver.v1.BootstrapStatsigResponse", () => [{
        no: 1,
        name: "config",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "generated_at_ms",
        kind: "scalar",
        T: 4
      }]), aZm = x.makeMessageType("aiserver.v1.GetFirstWindowStatsigDecisionRequest", () => [{
        no: 1,
        name: "operating_system",
        kind: "enum",
        T: x.getEnumType(Ozt),
        opt: !0
      }]), lZm = x.makeMessageType("aiserver.v1.GetFirstWindowStatsigDecisionResponse", () => [{
        no: 1,
        name: "variant",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), cZm = x.makeMessageType("aiserver.v1.EventData", () => [{
        no: 1,
        name: "string_value",
        kind: "scalar",
        T: 9,
        oneof: "data"
      }, {
        no: 2,
        name: "int_value",
        kind: "scalar",
        T: 3,
        oneof: "data"
      }, {
        no: 3,
        name: "bool_value",
        kind: "scalar",
        T: 8,
        oneof: "data"
      }, {
        no: 4,
        name: "double_value",
        kind: "scalar",
        T: 1,
        oneof: "data"
      }]), uZm = x.makeMessageType("aiserver.v1.AnalyticsEvent", () => [{
        no: 1,
        name: "event_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "event_data",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: cZm
        }
      }, {
        no: 3,
        name: "timestamp",
        kind: "scalar",
        T: 3
      }]), dZm = x.makeMessageType("aiserver.v1.TrackEventsRequest", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: uZm,
        repeated: !0
      }]), hZm = x.makeMessageType("aiserver.v1.TrackEventsResponse", []), WJa = x.makeMessageType("aiserver.v1.BatchEvent", () => [{
        no: 1,
        name: "event",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "properties",
        kind: "message",
        T: _h
      }, {
        no: 3,
        name: "timestamp",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "user_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "anonymous_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "message_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "context",
        kind: "message",
        T: pZm,
        opt: !0
      }]), pZm = x.makeMessageType("aiserver.v1.AnalyticsContext", () => [{
        no: 1,
        name: "client",
        kind: "message",
        T: mZm,
        opt: !0
      }]), mZm = x.makeMessageType("aiserver.v1.ClientInfo", () => [{
        no: 1,
        name: "os",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "arch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "os_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "layout",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), fZm = x.makeMessageType("aiserver.v1.BatchRequest", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: WJa,
        repeated: !0
      }]), gZm = x.makeMessageType("aiserver.v1.BatchResponse", []), GJa = x.makeMessageType("aiserver.v1.ClientLogEntry", () => [{
        no: 1,
        name: "level",
        kind: "enum",
        T: x.getEnumType(lis)
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "metadata",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 4,
        name: "timestamp",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "error_stack",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "key",
        kind: "scalar",
        T: 9
      }]), vZm = x.makeMessageType("aiserver.v1.SubmitLogsRequest", () => [{
        no: 1,
        name: "logs",
        kind: "message",
        T: GJa,
        repeated: !0
      }]), _Zm = x.makeMessageType("aiserver.v1.SubmitLogsResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "logs_processed",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "logs_dropped",
        kind: "scalar",
        T: 13
      }]), qJa = x.makeMessageType("aiserver.v1.IngestConversationRequest", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "transcript",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "transcript_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "mode",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "last_updated_at",
        kind: "scalar",
        T: 3
      }]), bZm = x.makeMessageType("aiserver.v1.IngestConversationResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "detailed_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), yZm = x.makeMessageType("aiserver.v1.UploadIssueTraceRequest", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "payload",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "payload_hash",
        kind: "scalar",
        T: 9
      }]), SZm = x.makeMessageType("aiserver.v1.UploadIssueTraceResponse", () => [{
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "size",
        kind: "scalar",
        T: 3
      }]), kZm = x.makeMessageType("aiserver.v1.DownloadIssueTracesRequest", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "limit",
        kind: "scalar",
        T: 5
      }]), wZm = x.makeMessageType("aiserver.v1.DownloadIssueTracesResponse", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "total_traces",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_bytes",
        kind: "scalar",
        T: 3
      }]);
    }
  }),
  fxn,
  UTi = L({
    "analytics_connectweb.js"() {
      "use strict";

      E(), BTi(), hr(), fxn = {
        typeName: "aiserver.v1.AnalyticsService",
        methods: {
          trackEvents: {
            name: "TrackEvents",
            I: dZm,
            O: hZm,
            kind: Se.Unary
          },
          batch: {
            name: "Batch",
            I: fZm,
            O: gZm,
            kind: Se.Unary
          },
          bootstrapStatsig: {
            name: "BootstrapStatsig",
            I: sZm,
            O: oZm,
            kind: Se.Unary
          },
          getFirstWindowStatsigDecision: {
            name: "GetFirstWindowStatsigDecision",
            I: aZm,
            O: lZm,
            kind: Se.Unary
          },
          submitLogs: {
            name: "SubmitLogs",
            I: vZm,
            O: _Zm,
            kind: Se.Unary
          },
          ingestConversation: {
            name: "IngestConversation",
            I: qJa,
            O: bZm,
            kind: Se.Unary
          },
          uploadIssueTrace: {
            name: "UploadIssueTrace",
            I: yZm,
            O: SZm,
            kind: Se.Unary
          },
          downloadIssueTraces: {
            name: "DownloadIssueTraces",
            I: kZm,
            O: wZm,
            kind: Se.Unary
          }
        }
      };
    }
  });
function CZm(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= xZm;
}
function Gxk(t) {
  if (typeof t != "object" || t === null) return;
  const e = t.identity;
  if (typeof e != "object" || e === null) return;
  const {
    source: n,
    sequence: i
  } = e;
  return n === "installed" && CZm(i) ? i : void 0;
}
function qxk(t, e) {
  return t !== "installed" ? IZm : e;
}