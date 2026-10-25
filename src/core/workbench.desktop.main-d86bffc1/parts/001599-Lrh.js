function Lrh(e) {
  switch (e) {
    case 1:
      return "NewWindow";
    case 3:
      return "ReloadedWindow";
    case 4:
      return "ReopenedWindow";
  }
}
function t_o(e) {
  switch (e) {
    case 1:
      return "Starting";
    case 2:
      return "Ready";
    case 3:
      return "Restored";
    case 4:
      return "Eventually";
  }
}
var Ed,
  g3n,
  Nd = W({
    "lifecycle.js"() {
      "use strict";

      I(), nt(), Ed = vn("lifecycleService"), g3n = (e => (e[e.Default = 1] = "Default", e[e.Last = 2] = "Last", e))(g3n || {});
    }
  });
function Nrh(e) {
  return e !== null && typeof e == "object" && Symbol.asyncIterator in e;
}
function GQv(e) {
  return e !== null && typeof e == "object" && "then" in e && typeof e.then == "function";
}
function Orh(e, t, n) {
  return {
    [Symbol.asyncIterator]() {
      const i = e[Symbol.asyncIterator]();
      let r = !1;
      const s = o => {
        r || (r = !0, o ? (t?.recordException(o instanceof Error ? o : new Error(String(o))), t?.setStatus({
          code: pnt.SpanStatusCode.ERROR,
          message: o instanceof Error ? o.message : "Stream failed"
        })) : t?.setStatus({
          code: pnt.SpanStatusCode.OK
        }), t?.end(), n?.());
      };
      return {
        async next() {
          try {
            const o = await i.next();
            return o.done && s(), o;
          } catch (o) {
            throw s(o), o;
          }
        },
        async return(o) {
          return s(), i.return ? i.return(o) : {
            done: !0,
            value: void 0
          };
        },
        async throw(o) {
          if (s(o), i.throw) return i.throw(o);
          throw o;
        }
      };
    }
  };
}
function jQv(e) {
  const t = new Headers();
  try {
    const i = mZ(e)?.spanContext?.();
    if (i?.traceId && i.spanId) {
      const r = i.traceFlags ?? 0,
        s = `00-${i.traceId}-${i.spanId}-${r.toString(16).padStart(2, "0")}`;
      if (t.set("traceparent", s), t.set("backend-traceparent", s), i.traceState) {
        const o = typeof i.traceState.serialize == "function" ? i.traceState.serialize() : String(i.traceState);
        t.set("tracestate", o);
      }
    }
  } catch {}
  return t;
}
function Frh(...e) {
  const t = new Headers();
  for (const n of e) n && (n instanceof Headers ? n.forEach((i, r) => {
    t.set(r, i);
  }) : Object.entries(n).forEach(([i, r]) => {
    t.set(i, r);
  }));
  return t;
}
function p7e(e, t) {
  const {
    injectTraceHeaders: n = !0,
    extractHeaders: i
  } = t;
  return new Proxy(e, {
    get(r, s) {
      const o = r[s];
      return typeof o != "function" ? o : (a, c, l = {}) => {
        const u = DFn(a.withName(`rpc.${String(s)}`), {
            kind: pnt.SpanKind.CLIENT,
            attributes: {
              "rpc.method": String(s),
              "rpc.system": "connect"
            }
          }),
          h = mZ(u);
        let p;
        try {
          let g;
          if (n && (g = jQv(u)), i) {
            const x = i(u);
            x && (g = Frh(g, x));
          }
          const f = Frh(l.headers, g),
            {
              signal: v,
              cleanup: b
            } = t.enableAbortSignal === !0 ? VQv(u.signal, l.signal) : {
              signal: l.signal,
              cleanup: void 0
            };
          p = b;
          const y = (l.contextValues ?? afo()).set(ZYi, u),
            w = {
              ...l,
              headers: f,
              signal: v,
              contextValues: y
            },
            E = o.call(r, c, w);
          return Nrh(E) ? Orh(E, h, p) : GQv(E) ? E.then(x => Nrh(x) ? Orh(x, h, p) : (h?.setStatus({
            code: pnt.SpanStatusCode.OK
          }), h?.end(), p?.(), x)).catch(x => {
            throw h?.recordException(x instanceof Error ? x : new Error(String(x))), h?.setStatus({
              code: pnt.SpanStatusCode.ERROR,
              message: x instanceof Error ? x.message : "RPC call failed"
            }), h?.end(), p?.(), x;
          }) : (h?.setStatus({
            code: pnt.SpanStatusCode.OK
          }), h?.end(), p?.(), E);
        } catch (g) {
          throw h?.recordException(g instanceof Error ? g : new Error(String(g))), h?.setStatus({
            code: pnt.SpanStatusCode.ERROR,
            message: g instanceof Error ? g.message : "RPC call failed"
          }), h?.end(), p?.(), g;
        }
      };
    }
  });
}
function VQv(e, t) {
  if (t === void 0 || t === e) return {
    signal: e
  };
  const n = new AbortController(),
    i = () => {
      n.abort(e.reason);
    },
    r = () => {
      n.abort(t.reason);
    };
  e.addEventListener("abort", i, {
    once: !0
  }), t.addEventListener("abort", r, {
    once: !0
  }), e.aborted ? i() : t.aborted && r();
  const s = () => {
    e.removeEventListener("abort", i), t.removeEventListener("abort", r);
  };
  return {
    signal: n.signal,
    cleanup: s
  };
}
var pnt,
  ZYi,
  Brh = W({
    "index.ts"() {
      I(), Np(), fm(), pnt = lZr(Kmo()), ZYi = GXv(void 0, {
        description: "anysphere.callerContext"
      });
    }
  });
async function zg(e, t) {
  return await new Promise((i, r) => {
    if (t?.aborted) {
      r(t.reason ?? new Error("Aborted"));
      return;
    }
    let s = !1;
    const o = () => {
        s || (s = !0, c.dispose(), t && t.removeEventListener("abort", a));
      },
      a = () => {
        o(), r(t.reason ?? new Error("Aborted"));
      };
    t && t.addEventListener("abort", a);
    const c = e.onChange(u => {
        u.state === "fulfilled" ? (o(), i(u.value)) : u.state === "rejected" && (o(), r(u.error));
      }),
      l = e.getState();
    l.state === "fulfilled" ? (o(), i(l.value)) : l.state === "rejected" && (o(), r(l.error));
  });
}
var S8,
  Nhe = W({
    "observableValue.js"() {
      "use strict";

      I(), S8 = class {
        constructor() {
          this.listeners = new Set(), this.state = {
            state: "pending"
          }, this.writeVersion = 0;
        }
        onChange(e) {
          return this.listeners.add(e), {
            dispose: () => {
              this.listeners.delete(e);
            }
          };
        }
        notifyListeners() {
          for (const e of this.listeners) e(this.state);
        }
        getState() {
          return this.state;
        }
        peekWriteVersion() {
          return this.writeVersion;
        }
        set(e) {
          const t = ++this.writeVersion;
          return this.state = {
            state: "fulfilled",
            value: e
          }, this.notifyListeners(), {
            dispose: () => {
              this.writeVersion === t && this.clear();
            }
          };
        }
        error(e) {
          this.writeVersion++, this.state = {
            state: "rejected",
            error: e
          }, this.notifyListeners();
        }
        clear() {
          this.writeVersion++, this.state = {
            state: "pending"
          }, this.notifyListeners();
        }
      };
    }
  });
function F0(e) {
  if (e === null) return "None";
  switch (e) {
    case 1:
      return "LocalProcess";
    case 2:
      return "LocalWebWorker";
    case 3:
      return "Remote";
  }
}
function qQv(e) {
  switch (e) {
    case 0:
      return "None";
    case 1:
      return "Local";
    case 2:
      return "Remote";
  }
}
function zQv(e, t, n, i) {
  const r = Urh(e, n),
    s = Urh(t, n),
    o = new Map(),
    a = l => {
      if (o.has(l.key)) return;
      const u = r.get(l.key) || null,
        h = s.get(l.key) || null,
        p = new Wrh(u, h);
      o.set(p.key, p);
    };
  r.forEach(l => a(l)), s.forEach(l => a(l));
  const c = new Map();
  return o.forEach(l => {
    const u = !!l.local,
      h = !!l.remote,
      p = !!(l.local && l.local.isUnderDevelopment),
      g = !!(l.remote && l.remote.isUnderDevelopment);
    let f = 0;
    p && !g ? f = 1 : g && !p && (f = 2), c.set(l.key, i(l.identifier, l.kind, u, h, f));
  }), c;
}
function Urh(e, t) {
  const n = new Map();
  return e.forEach(i => {
    const r = new Hrh(i, t(i));
    n.set(r.key, r);
  }), n;
}
function dL(e) {
  switch (e) {
    case 1:
      return "retrieval";
    case 2:
      return "agent-exec";
    case 3:
      return "user";
    case 4:
      return "always-local";
    case 5:
      return "local-agent-runtime";
  }
}
function $rh(e) {
  return e === void 0 ? "none" : dL(e);
}
function KQv(e) {
  return e === 1 || e === 2 || e === 4 || e === 5;
}
function n_o(e, t, n) {
  let i = `${F0(e)}`;
  return t && (i += ` [role: ${dL(t)}]`), n && (i += ` pid: ${n}`), i;
}
var Hrh,
  Wrh,
  k8 = W({
    "extensionHostKind.js"() {
      "use strict";

      I(), V_(), Hrh = class {
        constructor(e, t) {
          this.desc = e, this.kind = t;
        }
        get key() {
          return Bu.toKey(this.desc.identifier);
        }
        get isUnderDevelopment() {
          return this.desc.isUnderDevelopment;
        }
      }, Wrh = class {
        constructor(e, t) {
          this.local = e, this.remote = t;
        }
        get key() {
          return this.local ? this.local.key : this.remote.key;
        }
        get identifier() {
          return this.local ? this.local.desc.identifier : this.remote.desc.identifier;
        }
        get kind() {
          return this.local ? this.local.kind : this.remote.kind;
        }
      };
    }
  });
function YQv(e) {
  return e.contextMatchesRules(i_o);
}
function Grh(e, t) {
  return e.length <= qrh && t.test(e) ? e : QYi;
}
function jrh() {
  return {
    total: 0,
    count: 0,
    byCommand: new Map(),
    pendingRequests: new Map(),
    latencies: new JYi()
  };
}
var Vrh,
  qrh,
  zrh,
  Krh,
  QYi,
  i_o,
  r_o,
  f3n,
  JYi,
  m7e,
  s_o = W({
    "communicationProfile.js"() {
      "use strict";

      I(), dn(), sf(), k8(), Vrh = 500, qrh = 200, zrh = /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/, Krh = /^[A-Za-z][A-Za-z0-9_]*$/, QYi = "unknown", i_o = he.or(wg, sy), r_o = Object.freeze({
        complete() {}
      }), f3n = class ZXm {
        static get instance() {
          return this._instance ??= new ZXm();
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
        beginCall(t, n) {
          const i = this.session;
          if (i === void 0) return r_o;
          const r = Grh(t, zrh),
            s = r === QYi ? QYi : Grh(n, Krh),
            o = `${r}\0${s}`;
          let a = i.methods.get(o);
          if (a === void 0) {
            if (i.methods.size >= Vrh) return i.overflowedCalls++, r_o;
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
          let c = !1;
          return {
            complete: (l, u) => {
              if (c || this.session !== i) return;
              c = !0;
              const h = Number.isFinite(u) ? Math.max(0, u) : 0;
              a.totalMs += h, a.maxMs = Math.max(a.maxMs, h), a[l]++;
            }
          };
        }
        generateReport() {
          const t = this.session;
          let n = `## Cursor Connect

`;
          if (t === void 0 || t.methods.size === 0) return `${n}No Cursor Connect calls were captured.

`;
          n += `|Service|Method|Calls|In flight|OK|Canceled|Errors|Avg|Max|
`, n += `|-|-|-:|-:|-:|-:|-:|-:|-:|
`;
          const i = [...t.methods.values()].sort((r, s) => {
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
Overflow: ${t.overflowedCalls} calls were not retained.

`, n;
        }
      }, JYi = class {
        constructor() {
          this._count = 0, this._sum = 0, this._min = Number.MAX_VALUE, this._max = 0;
        }
        record(e) {
          this._count++, this._sum += e, this._min = Math.min(this._min, e), this._max = Math.max(this._max, e);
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
      }, m7e = class QXm {
        constructor() {
          this.isActive = !1, this.startTime = Date.now(), this.stats = new Map();
        }
        static get instance() {
          return this._instance ??= new QXm();
        }
        getStats(t) {
          let n = this.stats.get(t);
          return n === void 0 && (n = {
            incoming: jrh(),
            outgoing: jrh()
          }, this.stats.set(t, n)), n;
        }
        isProfiling() {
          return this.isActive;
        }
        reset() {
          this.isActive = !1, this.stats.clear(), f3n.instance.reset();
        }
        start() {
          this.isActive || (this.isActive = !0, this.startTime = Date.now(), f3n.instance.start());
        }
        recordIncoming(t, n, i, r, s) {
          const o = this.getStats(t);
          if (r === 0) {
            if (!s.startsWith("receiveReply")) return;
            const c = o.outgoing.pendingRequests.get(i);
            if (c === void 0 || (o.outgoing.pendingRequests.delete(i), !this.isActive)) return;
            this.recordLatency(o.outgoing, c, Date.now());
            return;
          }
          const a = this.parseCommand(s);
          a !== null && (i !== 0 && o.incoming.pendingRequests.set(i, {
            time: Date.now(),
            command: a
          }), this.isActive && this.recordRequest(o.incoming, a, n));
        }
        recordOutgoing(t, n, i, r, s) {
          const o = this.getStats(t);
          if (r === 0) {
            const c = this.parseCommand(s);
            if (c === null || (i !== 0 && o.outgoing.pendingRequests.set(i, {
              time: Date.now(),
              command: c
            }), !this.isActive)) return;
            this.recordRequest(o.outgoing, c, n);
            return;
          }
          if (!s.startsWith("reply")) return;
          const a = o.incoming.pendingRequests.get(i);
          a !== void 0 && (o.incoming.pendingRequests.delete(i), this.isActive && this.recordLatency(o.incoming, a, Date.now()));
        }
        getPendingRequestsSnapshot() {
          const t = new Map();
          for (const [n, i] of this.stats) t.set(n, {
            total: i.incoming.pendingRequests.size + i.outgoing.pendingRequests.size
          });
          return t;
        }
        generateReport() {
          const t = Date.now(),
            n = t - this.startTime;
          let i = `# Network & IPC Profile

`;
          i += `*Duration: ${(n / 1e3).toFixed(1)}s*

`, i += `> This local-only profile contains method names, counts, sizes, outcomes, and timing. It does not contain payloads, headers, URLs, request IDs, paths, prompts, error messages, or credentials.

`, i += `Captured: renderer Cursor Connect calls and renderer \u2194 extension-host RPC.

`, i += `Not captured: raw sockets, Electron IPC, MessagePorts, MCP-internal HTTP, third-party extension networking, or the direct Glass terminal WebSocket transport.

`, i += f3n.instance.generateReport(), i += `## Extension Host RPC

`;
          for (const [r, s] of this.stats) i += `### ${F0(r)}

`, i += `#### Traffic Summary
`, i += `- **Incoming:** ${this.formatBytes(s.incoming.total)} (${this.formatNumber(s.incoming.count)} messages)
`, i += `- **Outgoing:** ${this.formatBytes(s.outgoing.total)} (${this.formatNumber(s.outgoing.count)} messages)
`, i += `- **Messages/sec:** ${((s.incoming.count + s.outgoing.count) * 1e3 / n).toFixed(1)}

`, i += this.pendingReport(s, t), i += this.latencyReport(s), i += this.commandReport(s);
          return i;
        }
        parseCommand(t) {
          const i = ["request: ", "notify: ", "receiveRequest "].find(s => t.startsWith(s));
          if (i === void 0) return null;
          const r = t.indexOf("(", i.length);
          return t.slice(i.length, r < 0 ? void 0 : r).trim();
        }
        recordRequest(t, n, i) {
          t.total += i, t.count++;
          const r = t.byCommand.get(n) ?? {
            count: 0,
            bytes: 0,
            latencies: new JYi()
          };
          r.count++, r.bytes += i, t.byCommand.set(n, r);
        }
        recordLatency(t, n, i) {
          const r = i - n.time;
          t.latencies.record(r), t.byCommand.get(n.command)?.latencies.record(r);
        }
        pendingReport(t, n) {
          const i = a => {
              let c;
              for (const l of a.values()) {
                const u = n - l.time;
                (c === void 0 || u > c.age) && (c = {
                  command: l.command,
                  age: u
                });
              }
              return c;
            },
            r = i(t.incoming.pendingRequests),
            s = i(t.outgoing.pendingRequests);
          let o = `#### Pending Requests
`;
          return o += `- **Incoming:** ${this.formatNumber(t.incoming.pendingRequests.size)}
`, o += `- **Outgoing:** ${this.formatNumber(t.outgoing.pendingRequests.size)}
`, r && (o += `- **Oldest Incoming:** \`${r.command}\` (${this.formatTime(r.age)})
`), s && (o += `- **Oldest Outgoing:** \`${s.command}\` (${this.formatTime(s.age)})
`), `${o}
`;
        }
        latencyReport(t) {
          let n = `#### Overall Latency (ms)
`;
          return n += `|Direction|Min|Avg|Max|
|-|-|-|-|
`, n += `|**Incoming**|${t.incoming.latencies.min.toFixed(1)}ms|${t.incoming.latencies.avg.toFixed(1)}ms|${t.incoming.latencies.max.toFixed(1)}ms|
`, n += `|**Outgoing**|${t.outgoing.latencies.min.toFixed(1)}ms|${t.outgoing.latencies.avg.toFixed(1)}ms|${t.outgoing.latencies.max.toFixed(1)}ms|

`, n;
        }
        commandReport(t) {
          const n = new Map([...t.incoming.byCommand, ...t.outgoing.byCommand]),
            i = new Map();
          for (const [o, a] of n) {
            const c = o.split(".", 2)[0] || "Other",
              l = i.get(c) ?? {
                count: 0,
                bytes: 0,
                latencies: new JYi(),
                commands: []
              };
            l.count += a.count, l.bytes += a.bytes, l.latencies.record(a.latencies.avg), l.commands.push([o, a]), i.set(c, l);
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
            for (const [c, l] of a.commands.sort((u, h) => h[1].latencies.avg - u[1].latencies.avg).slice(0, 10)) {
              const u = c.split(".").slice(1).join(".");
              s += `|&nbsp; &nbsp; &nbsp; &nbsp; \`${u}\`|${this.formatNumber(l.count)}|${l.latencies.avg.toFixed(1)}ms|${l.latencies.max.toFixed(1)}ms|${l.latencies.min.toFixed(1)}ms|${this.formatBytes(l.bytes)}|
`;
            }
          }
          return `${s}

`;
        }
        formatNumber(t) {
          return t.toLocaleString();
        }
        formatBytes(t) {
          const n = ["B", "KB", "MB", "GB"];
          let i = t,
            r = 0;
          for (; i >= 1024 && r < n.length - 1;) i /= 1024, r++;
          return `${i.toFixed(1)} ${n[r]}`;
        }
        formatTime(t) {
          return t < 1e3 ? `${t.toFixed(0)}ms` : t < 60 * 1e3 ? `${(t / 1e3).toFixed(1)}s` : `${Math.floor(t / 6e4)}m ${Math.floor(t % 6e4 / 1e3)}s`;
        }
      };
    }
  });
function XQv(e, t) {
  return t?.aborted === !0 || Ia(e) || e instanceof Error && e.name === "AbortError" || e instanceof Wo && e.code === ps.Canceled ? "canceled" : "error";
}
function Yrh(e, t, n, i) {
  let r = !1;
  const s = a => {
      r || (r = !0, t?.removeEventListener("abort", o), e.complete(a, i() - n));
    },
    o = () => s("canceled");
  return t?.aborted === !0 ? o() : t?.addEventListener("abort", o, {
    once: !0
  }), {
    completeOk: () => s("ok"),
    completeCanceled: o,
    completeError: a => s(XQv(a, t))
  };
}
function ZQv(e, t) {
  return {
    [Symbol.asyncIterator]() {
      const n = e[Symbol.asyncIterator]();
      return {
        async next() {
          try {
            const i = await n.next();
            return i.done && t.completeOk(), i;
          } catch (i) {
            throw t.completeError(i), i;
          }
        },
        async return(i) {
          try {
            const r = n.return ? await n.return(i) : {
              done: !0,
              value: void 0
            };
            return t.completeCanceled(), r;
          } catch (r) {
            throw t.completeError(r), r;
          }
        },
        async throw(i) {
          try {
            if (!n.throw) throw await n.return?.(), t.completeError(i), i;
            const r = await n.throw(i);
            return r.done && t.completeError(i), r;
          } catch (r) {
            throw t.completeError(r), r;
          }
        }
      };
    }
  };
}
function QQv(e, t = f3n.instance, n = () => performance.now()) {
  async function i(s, o, a, c, l, u, h) {
    const p = n(),
      g = Yrh(t.beginCall(s.typeName, o.name), a, p, n);
    try {
      const f = await e.unary(s, o, a, c, l, u, h);
      return g.completeOk(), f;
    } catch (f) {
      throw g.completeError(f), f;
    }
  }
  async function r(s, o, a, c, l, u, h) {
    const p = n(),
      g = Yrh(t.beginCall(s.typeName, o.name), a, p, n);
    try {
      const f = await e.stream(s, o, a, c, l, u, h);
      return {
        ...f,
        message: ZQv(f.message, g)
      };
    } catch (f) {
      throw g.completeError(f), f;
    }
  }
  return {
    unary(s, o, a, c, l, u, h) {
      return t.isProfiling() ? i(s, o, a, c, l, u, h) : e.unary(s, o, a, c, l, u, h);
    },
    stream(s, o, a, c, l, u, h) {
      return t.isProfiling() ? r(s, o, a, c, l, u, h) : e.stream(s, o, a, c, l, u, h);
    }
  };
}
var JQv = W({
  "communicationProfileTransport.js"() {
    "use strict";

    I(), fm(), ii(), s_o();
  }
});
function eJv(e, t) {
  return {
    [Symbol.asyncIterator]() {
      const n = e[Symbol.asyncIterator]();
      let i = !1;
      const r = {
        next: async (...s) => {
          const o = await n.next(...s);
          return !i && !o.done && (i = !0, t()), o;
        }
      };
      return n.return && (r.return = s => n.return(s)), n.throw && (r.throw = s => n.throw(s)), r;
    }
  };
}