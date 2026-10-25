var n4e,
  r4e,
  i4,
  s4e,
  pgt = g({
    "gcTraceService.js"() {
      "use strict";

      p(), le(), j(), n4e = 10, r4e = 300, i4 = 60, s4e = class extends Y {
        constructor() {
          super(), this._drainTimer = this._register(new AT()), this._recording = !1, this._draining = !1, this._enabled = !1, this._measurements = new Map(), this._lastLiveHeapMB = new Map();
        }
        applyConfig(e) {
          if (e.enabled !== this._enabled) if (this._enabled = e.enabled, !e.enabled) console.log("[gc-trace] Disabled by config"), this._stopRecording();else {
            const t = Math.max(n4e, Math.min(r4e, e.drainIntervalSec));
            console.log(`[gc-trace] Enabled (drain every ${t}s)`), this._startRecording(t * 1e3);
          }
        }
        getMeasurements() {
          const e = [];
          for (const t of this._measurements.values()) e.push(...t);
          return this._measurements.clear(), e;
        }
        async _drain() {
          if (!(!this._recording || this._draining)) {
            this._draining = !0;
            try {
              const e = await s4.stopRecording();
              this._recording = !1, this._enabled && (await this._startRecording());
              const t = mgt({
                  input: dgt(e, "utf-8"),
                  crlfDelay: 1 / 0
                }),
                n = new Map(),
                r = new Map();
              for await (const i of t) {
                const a = i.replace(/,\s*$/, "");
                try {
                  const o = JSON.parse(a);
                  if (o.ph === "M" && o.name === "thread_name" && o.args?.name === "CrRendererMain") {
                    n.set(o.pid, o.tid);
                    continue;
                  }
                  if (o.name !== "V8.GCTraceGCNVP") continue;
                  const l = JSON.parse(o.args?.value ?? "{}"),
                    d = o.pid,
                    u = o.tid,
                    m = `${d}:${u}`;
                  let f = r.get(m);
                  f || (f = {
                    pid: d,
                    tid: u,
                    totalAllocated: 0,
                    totalMutator: 0,
                    gcCount: 0,
                    lastMajorLiveHeap: void 0
                  }, r.set(m, f)), typeof l.allocated == "number" && typeof l.mutator == "number" && l.allocated >= 0 && l.allocated < 2 ** 53 && (f.totalAllocated += l.allocated, f.totalMutator += l.mutator), f.gcCount++, l.gc === "mc" && (f.lastMajorLiveHeap = (l.end_object_size ?? 0) - (l.end_holes_size ?? 0));
                } catch {}
              }
              const s = Date.now();
              for (const [i, a] of r) {
                if (n.get(a.pid) !== a.tid) continue;
                const o = a.totalMutator > 0 ? a.totalAllocated / a.totalMutator / 1024 : void 0,
                  l = a.lastMajorLiveHeap !== void 0 ? a.lastMajorLiveHeap / 1024 / 1024 : this._lastLiveHeapMB.get(a.pid);
                l !== void 0 && this._lastLiveHeapMB.set(a.pid, l);
                const d = {
                  pid: a.pid,
                  timestamp: s,
                  gcCount: a.gcCount,
                  allocRateMBs: o,
                  liveHeapMB: l
                };
                let u = this._measurements.get(a.pid);
                u || (u = [], this._measurements.set(a.pid, u)), u.push(d), u.length > i4 && u.splice(0, u.length - i4), console.log(`[gc-trace] pid=${a.pid} events=${a.gcCount} alloc_rate=${o !== void 0 ? o.toFixed(1) : "N/A"}MB/s live_heap=${l !== void 0 ? l.toFixed(1) : "N/A"}MB`);
              }
              await ugt.unlink(e).catch(() => {});
            } catch (e) {
              console.warn("[gc-trace] drain failed:", e), this._enabled && (await this._startRecording());
            } finally {
              this._draining = !1;
            }
          }
        }
        _stopRecording() {
          this._drainTimer.cancel(), this._recording && (s4.stopRecording("").catch(() => {}), this._recording = !1), this._measurements.clear(), this._lastLiveHeapMB.clear();
        }
        async _startRecording(e) {
          try {
            await s4.startRecording({
              included_categories: ["disabled-by-default-v8.gc"],
              excluded_categories: ["*"],
              recording_mode: "record-continuously"
            }), this._recording = !0, e !== void 0 && this._drainTimer.cancelAndSet(() => this._drain(), e);
          } catch (t) {
            console.warn("[gc-trace] failed to start recording:", t);
          }
        }
        dispose() {
          this._stopRecording(), super.dispose();
        }
      };
    }
  }),
  a4,
  i4e,
  hgt = g({
    "gcTrace.js"() {
      "use strict";

      p(), ne(), a4 = Q("gcTraceService"), i4e = "gcTrace";
    }
  }),
  a4e,
  ggt = g({
    "gcTraceIpc.js"() {
      "use strict";

      p(), re(), a4e = class {
        constructor(e) {
          this.service = e;
        }
        listen(e, t) {
          return O.None;
        }
        async call(e, t, n) {
          switch (t) {
            case "applyConfig":
              return this.service.applyConfig(n);
            case "getMeasurements":
              return this.service.getMeasurements();
          }
          throw new Error(`Command not found: ${t}`);
        }
      };
    }
  });
import { app as Ho, net as fgt, protocol as o4e, session as qo, systemPreferences as c4e } from "electron";
import { hostname as _gt, release as vgt } from "os";