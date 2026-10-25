var a1,
  fZe = g({
    "powerMainService.js"() {
      "use strict";

      p(), re(), j(), te(), gt(), a1 = class extends Y {
        constructor(e, t) {
          super(), this.windowsMainService = e, this.logService = t, this.activeWakelocks = new Map(), this.wakelocksByOwner = new Map(), this.activeBackgroundThrottlingDisables = new Map(), this.backgroundThrottlingDisablesByOwner = new Map(), this.nextBackgroundThrottlingDisableId = 1, this._onDidChangeOnBatteryPower = this._register(new N()), this.onDidChangeOnBatteryPower = this._onDidChangeOnBatteryPower.event, this._onDidSuspend = this._register(new N()), this.onDidSuspend = this._onDidSuspend.event, this._onDidResume = this._register(new N()), this.onDidResume = this._onDidResume.event, this._lastSuspendAtMs = 0, this._register(O.fromNodeEventEmitter(hf, "on-ac")(() => this._onDidChangeOnBatteryPower.fire(!1))), this._register(O.fromNodeEventEmitter(hf, "on-battery")(() => this._onDidChangeOnBatteryPower.fire(!0))), this._register(O.fromNodeEventEmitter(hf, "suspend")(() => {
            this._lastSuspendAtMs = Date.now(), this._onDidSuspend.fire();
          })), this._register(O.fromNodeEventEmitter(hf, "resume")(() => this._onDidResume.fire()));
        }
        async getLastSuspendAtMs() {
          return this._lastSuspendAtMs;
        }
        async isOnBatteryPower() {
          try {
            return hf.isOnBatteryPower();
          } catch (e) {
            return this.logService.warn(`[PowerMainService] isOnBatteryPower failed: ${e}`), !1;
          }
        }
        async startWakelock(e) {
          throw new Error(`PowerMainService.startWakelock(reason=${JSON.stringify(e)}) must be called through the power IPC channel so owner context is available`);
        }
        async startWakelockForOwner(e, t) {
          const n = i1.start("prevent-app-suspension");
          this.activeWakelocks.set(n, {
            owner: e,
            reason: t,
            startTime: Date.now()
          });
          let r = this.wakelocksByOwner.get(e);
          return r || (r = new Set(), this.wakelocksByOwner.set(e, r)), r.add(n), this.logService.info(`[PowerMainService] Started wakelock id=${n} owner=${e} reason="${t}" activeCount=${this.activeWakelocks.size}`), n;
        }
        async stopWakelock(e) {
          const t = this.activeWakelocks.get(e);
          if (t) {
            const n = Date.now() - t.startTime;
            this.logService.info(`[PowerMainService] Stopping wakelock id=${e} owner=${t.owner} reason="${t.reason}" heldForMs=${n}`), this.unregisterWakelock(e, t.owner);
          } else this.logService.warn(`[PowerMainService] Attempted to stop unknown wakelock id=${e}`);
          i1.isStarted(e) && i1.stop(e);
        }
        async isWakelockActive(e) {
          return i1.isStarted(e);
        }
        async startBackgroundThrottlingDisable(e) {
          throw new Error(`PowerMainService.startBackgroundThrottlingDisable(reason=${JSON.stringify(e)}) must be called through the power IPC channel so owner context is available`);
        }
        async startBackgroundThrottlingDisableForOwner(e, t) {
          const n = this.nextBackgroundThrottlingDisableId++;
          this.activeBackgroundThrottlingDisables.set(n, {
            owner: e,
            reason: t,
            startTime: Date.now()
          });
          let r = this.backgroundThrottlingDisablesByOwner.get(e);
          return r || (r = new Set(), this.backgroundThrottlingDisablesByOwner.set(e, r)), r.add(n), this.setBackgroundThrottlingForOwner(e, !1, t), this.logService.info(`[PowerMainService] Disabled background throttling id=${n} owner=${e} reason="${t}" activeCount=${this.activeBackgroundThrottlingDisables.size}`), n;
        }
        async stopBackgroundThrottlingDisable(e) {
          const t = this.activeBackgroundThrottlingDisables.get(e);
          if (!t) {
            this.logService.warn(`[PowerMainService] Attempted to stop unknown background throttling disable id=${e}`);
            return;
          }
          const n = Date.now() - t.startTime;
          this.unregisterBackgroundThrottlingDisable(e, t.owner), this.hasBackgroundThrottlingDisableForOwner(t.owner) || this.setBackgroundThrottlingForOwner(t.owner, !0, t.reason), this.logService.info(`[PowerMainService] Stopped background throttling disable id=${e} owner=${t.owner} reason="${t.reason}" heldForMs=${n}`);
        }
        async releaseBackgroundThrottlingDisablesForOwner(e, t) {
          const n = this.backgroundThrottlingDisablesByOwner.get(e);
          if (!n || n.size === 0) return;
          const r = [...n];
          this.logService.info(`[PowerMainService] Releasing ${r.length} background throttling disable(s) for owner=${e} releaseReason=${t}`);
          for (const s of r) await this.stopBackgroundThrottlingDisable(s);
        }
        async releaseWakelocksForOwner(e, t) {
          const n = this.wakelocksByOwner.get(e);
          if (!n || n.size === 0) return;
          const r = [...n];
          this.logService.info(`[PowerMainService] Releasing ${r.length} orphaned wakelock(s) for owner=${e} releaseReason=${t}`);
          for (const s of r) await this.stopWakelock(s);
        }
        unregisterWakelock(e, t) {
          this.activeWakelocks.delete(e);
          const n = this.wakelocksByOwner.get(t);
          n && (n.delete(e), n.size === 0 && this.wakelocksByOwner.delete(t));
        }
        hasBackgroundThrottlingDisableForOwner(e) {
          return (this.backgroundThrottlingDisablesByOwner.get(e)?.size ?? 0) > 0;
        }
        unregisterBackgroundThrottlingDisable(e, t) {
          this.activeBackgroundThrottlingDisables.delete(e);
          const n = this.backgroundThrottlingDisablesByOwner.get(t);
          n && (n.delete(e), n.size === 0 && this.backgroundThrottlingDisablesByOwner.delete(t));
        }
        setBackgroundThrottlingForOwner(e, t, n) {
          const r = /^window:(\d+)$/.exec(e);
          if (!r) {
            this.logService.warn(`[PowerMainService] Cannot set background throttling for non-window owner=${e} reason="${n}"`);
            return;
          }
          const s = Number(r[1]),
            i = this.windowsMainService.getWindowById(s);
          if (!i?.allowsBackgroundThrottlingControl) {
            this.logService.info(`[PowerMainService] Ignoring background throttling request for ineligible window owner=${e} reason="${n}"`);
            return;
          }
          const a = i.win;
          if (!a || a.isDestroyed()) return;
          const o = a.webContents;
          if (!(o.isDestroyed() || o.isOffscreen())) {
            if (typeof o.setBackgroundThrottling != "function") {
              this.logService.warn(`[PowerMainService] webContents.setBackgroundThrottling is unavailable owner=${e} reason="${n}"`);
              return;
            }
            o.setBackgroundThrottling(t);
          }
        }
      }, a1 = W([w(0, dt), w(1, Z)], a1);
    }
  }),
  AO,
  _Ze = g({
    "extensionMonitor.js"() {
      "use strict";

      p(), ne(), AO = Q("extensionMonitorMainService");
    }
  }),
  MO,
  Mge,
  Pge,
  vZe = g({
    "profilingModel.js"() {
      "use strict";

      p(), MO = (e, t) => {
        const n = t[e];
        if (n.aggregateTime) return n.aggregateTime;
        let r = n.selfTime;
        for (const s of n.children) r += MO(s, t);
        return n.aggregateTime = r;
      }, Mge = e => {
        let t = 0;
        const n = new Map(),
          r = s => {
            const i = [s.functionName, s.url, s.scriptId, s.lineNumber, s.columnNumber].join(":"),
              a = n.get(i);
            if (a) return a.id;
            const o = t++;
            return n.set(i, {
              id: o,
              callFrame: s,
              location: {
                lineNumber: s.lineNumber + 1,
                columnNumber: s.columnNumber + 1
              }
            }), o;
          };
        for (const s of e.nodes) s.locationId = r(s.callFrame), s.positionTicks = s.positionTicks?.map(i => ({
          ...i,
          startLocationId: r({
            ...s.callFrame,
            lineNumber: i.line - 1,
            columnNumber: 0
          }),
          endLocationId: r({
            ...s.callFrame,
            lineNumber: i.line,
            columnNumber: 0
          })
        }));
        return [...n.values()].sort((s, i) => s.id - i.id).map(s => ({
          locations: [s.location],
          callFrame: s.callFrame
        }));
      }, Pge = e => {
        if (!e.timeDeltas || !e.samples) return {
          nodes: [],
          locations: [],
          samples: e.samples || [],
          timeDeltas: e.timeDeltas || [],
          duration: e.endTime - e.startTime
        };
        const {
            samples: t,
            timeDeltas: n
          } = e,
          s = Mge(e).map((u, m) => {
            const f = u.locations[0];
            return {
              id: m,
              selfTime: 0,
              aggregateTime: 0,
              ticks: 0,
              callFrame: u.callFrame,
              src: f
            };
          }),
          i = new Map(),
          a = u => {
            let m = i.get(u);
            return m === void 0 && (m = i.size, i.set(u, m)), m;
          },
          o = new Array(e.nodes.length);
        for (let u = 0; u < e.nodes.length; u++) {
          const m = e.nodes[u],
            f = a(m.id);
          o[f] = {
            id: f,
            selfTime: 0,
            aggregateTime: 0,
            locationId: m.locationId,
            children: m.children?.map(a) || []
          };
          for (const v of m.positionTicks || []) v.startLocationId && (s[v.startLocationId].ticks += v.ticks);
        }
        for (const u of o) for (const m of u.children) o[m].parent = u.id;
        const l = e.endTime - e.startTime;
        let d = l - n[0];
        for (let u = 0; u < n.length - 1; u++) {
          const m = n[u + 1];
          o[a(t[u])].selfTime += m, d -= m;
        }
        o.length && (o[a(t[n.length - 1])].selfTime += d, n.push(d));
        for (let u = 0; u < o.length; u++) {
          const m = o[u],
            f = s[m.locationId];
          f.aggregateTime += MO(u, o), f.selfTime += m.selfTime;
        }
        return {
          nodes: o,
          locations: s,
          samples: t.map(a),
          timeDeltas: n,
          duration: l
        };
      };
    }
  });
import { WebSocket as TZe } from "ws";
import { cpus as kZe } from "os";
var Mo,
  Nge = g({
    "extHostContinuousProfilingService.js"() {
      "use strict";

      p(), Nt(), tt(), te(), vZe(), ks(), Mo = class {
        constructor(e, t, n, r) {
          this.logService = e, this.requestService = t, this._targets = n, this._getExtensionIdFromPath = r, this._cpuCoreCount = kZe().length, this._extHostConnections = new Map(), this._nextRequestId = 1, this._pendingRequestsByExtHost = new Map(), this._isProfiling = !1;
        }
        async start() {
          this._isProfiling || (this._extHostConnections.clear(), await Promise.all(this._targets.map(async ({
            extensionHostId: e,
            webSocketPort: t
          }) => {
            const n = await this._discoverDebugUrl(t);
            if (Hm(n)) {
              const r = new TZe(n);
              this._extHostConnections.set(e, {
                webSocket: r,
                profilerState: {
                  cpuProfilerRunning: !1,
                  heapProfilerRunning: !1
                }
              }), this._registerSocketListeners(e);
            }
          })), this._isProfiling = !0);
        }
        async stop() {
          if (!this._isProfiling) return;
          const e = Array.from(this._extHostConnections.entries());
          await Promise.all(e.map(async ([t, {
            webSocket: n,
            profilerState: r
          }]) => {
            const [s, i] = await Promise.allSettled([this._stopCPUProfiler(t), this._stopHeapProfiler(t)]);
            r.cpuProfilerRunning = !1, r.heapProfilerRunning = !1, s.status === "rejected" && this.logService.error(`[ExtHostContinuousProfilingService] Error stopping CPU profiler for ${n.url}: ${s.reason}`), i.status === "rejected" && this.logService.error(`[ExtHostContinuousProfilingService] Error stopping heap profiler for ${n.url}: ${i.reason}`);
          })), e.forEach(([t, {
            webSocket: n
          }]) => {
            n.close();
          }), this._isProfiling = !1;
        }
        async captureMetricsForAllHosts() {
          if (!this._isProfiling) throw new Error("Profiling is not enabled");
          const t = Array.from(this._extHostConnections.entries()).map(async ([s, {
              profilerState: i
            }]) => {
              const a = await this._captureHostMetrics(s, i);
              return {
                extensionHostId: s,
                metricsByExtension: a
              };
            }),
            n = await Promise.all(t),
            r = {};
          return n.forEach(({
            extensionHostId: s,
            metricsByExtension: i
          }) => {
            r[s] = i;
          }), r;
        }
        getProfilerStatus() {
          const e = {};
          return this._extHostConnections.forEach((t, n) => {
            e[n] = {
              ...t.profilerState
            };
          }), e;
        }
        async _registerSocketListeners(e) {
          const t = this._extHostConnections.get(e);
          if (!t) throw new Error(`Connection not found for extension host ${e}`);
          const {
            webSocket: n
          } = t;
          n.addEventListener("open", r => {
            this._setUpProfilers(e).catch(s => {
              this.logService.error(`[ExtHostContinuousProfilingService] Failed to setup profilers for ${n.url}: ${s}`);
            });
          }), n.addEventListener("message", r => {
            this._handleMessage(r);
          }), n.addEventListener("error", r => {
            this.logService.error(`[ExtHostContinuousProfilingService] Error communicating with '${n.url}': ${r}`);
          }), n.addEventListener("close", r => {
            this.logService.info(`[ExtHostContinuousProfilingService] WebSocket closed for ${n.url}`), this._extHostConnections.delete(e), this._cleanUpPendingRequests(e);
          });
        }
        async _captureHostMetrics(e, t) {
          let n = new Map(),
            r = new Map(),
            s = 0,
            i = 0;
          if (t.cpuProfilerRunning) {
            let o = null;
            try {
              o = await this._captureCPUProfile(e);
            } catch (l) {
              this.logService.error(`[ExtHostContinuousProfilingService] Failed to capture CPU profile for ${e}: ${l}. Marking CPU profiler as broken.`), t.cpuProfilerRunning = !1;
            }
            if (o) {
              const l = this._computeCPUTimes(o, e);
              n = l.timeByExtension, s = l.totalExtHostTime, i = l.cpuProfileDuration;
            }
          }
          if (t.heapProfilerRunning) {
            let o = null;
            try {
              o = await this._captureMemoryProfile(e);
            } catch (l) {
              this.logService.error(`[ExtHostContinuousProfilingService] Failed to capture memory profile for ${e}: ${l}. Marking memory profiler as broken.`), t.heapProfilerRunning = !1;
            }
            o && (r = await this._computeMemoryAllocations(o.head, e));
          }
          const a = new Set([...n.keys(), ...r.keys()]);
          return this._buildMetricsByExtension(Array.from(a), s, i, n, r);
        }
        async _buildMetricsByExtension(e, t, n, r, s) {
          return Object.fromEntries(e.map(i => {
            let a = {};
            const o = r.get(i);
            o && t > 0 && (a.pctExtHost = Math.round(o.totalTime / t * 1e4) / 100, n > 0 && (a.pctCPU = Math.round(o.totalTime / (n * this._cpuCoreCount) * 1e4) / 100), a.maxBlockingTime = o.maxBlockingTime);
            const l = s.get(i);
            return l && (a.memKB = l / 1024), [i, a];
          }));
        }
        async _captureCPUProfile(e) {
          const t = await this._sendCommand(e, "Profiler.stop");
          return await this._sendCommand(e, "Profiler.start"), Pge(t.profile);
        }
        async _captureMemoryProfile(e) {
          const t = await this._sendCommand(e, "HeapProfiler.stopSampling");
          return await this._sendCommand(e, "HeapProfiler.startSampling"), t.profile;
        }
        _computeCPUTimes(e, t) {
          const n = new Map();
          let r = null,
            s = 0,
            i = 0;
          for (let a = 0; a < e.samples.length; a++) {
            const o = e.samples[a],
              l = e.timeDeltas[a + 1] || 0,
              d = this._findExtensionInCallStack(o, e.nodes, e.locations, t);
            n.has(d) || n.set(d, {
              totalTime: 0,
              maxBlockingTime: 0
            });
            const u = n.get(d);
            if (u.totalTime += l, i += l, r === d) s += l;else {
              if (r !== null) {
                const m = n.get(r);
                m.maxBlockingTime = Math.max(m.maxBlockingTime, s);
              }
              r = d, s = l;
            }
          }
          if (r !== null) {
            const a = n.get(r);
            a.maxBlockingTime = Math.max(a.maxBlockingTime, s);
          }
          return {
            totalExtHostTime: i,
            cpuProfileDuration: e.duration,
            timeByExtension: n
          };
        }
        async _computeMemoryAllocations(e, t) {
          const n = new Map(),
            r = (s, i) => {
              i || (i = this._getExtensionIdFromPath(s.callFrame.url, t)), i ? n.set(i, (n.get(i) || 0) + s.selfSize) : n.set("<ext-host-runtime>", (n.get("<ext-host-runtime>") || 0) + s.selfSize), s.children.forEach(a => r(a, i));
            };
          return r(e), n;
        }
        async _setUpProfilers(e) {
          const t = this._extHostConnections.get(e);
          if (!t) throw new Error(`Connection not found for extension host ${e}`);
          const [n, r] = await Promise.allSettled([this._setUpCPUProfiler(e), this._setUpHeapProfiler(e)]),
            {
              webSocket: s,
              profilerState: i
            } = t;
          i.cpuProfilerRunning = n.status === "fulfilled", i.heapProfilerRunning = r.status === "fulfilled", n.status === "rejected" && this.logService.error(`[ExtHostContinuousProfilingService] CPU profiler setup failed for ${s.url}: ${n.reason}`), r.status === "rejected" && this.logService.error(`[ExtHostContinuousProfilingService] Heap profiler setup failed for ${s.url}: ${r.reason}`);
        }
        async _setUpCPUProfiler(e) {
          try {
            await this._sendCommand(e, "Profiler.enable");
          } catch (t) {
            throw new Error(`Failed to enable CPU profiler: ${t}`);
          }
          try {
            await this._sendCommand(e, "Profiler.start");
          } catch (t) {
            try {
              await this._sendCommand(e, "Profiler.disable");
            } catch (n) {
              this.logService.warn(`[ExtHostContinuousProfilingService] Failed to disable CPU profiler during cleanup: ${n}`);
            }
            throw new Error(`Failed to start CPU profiler: ${t}`);
          }
        }
        async _setUpHeapProfiler(e) {
          try {
            await this._sendCommand(e, "HeapProfiler.enable");
          } catch (t) {
            throw new Error(`Failed to enable heap profiler: ${t}`);
          }
          try {
            await this._sendCommand(e, "HeapProfiler.startSampling");
          } catch (t) {
            try {
              await this._sendCommand(e, "HeapProfiler.disable");
            } catch (n) {
              this.logService.warn(`[ExtHostContinuousProfilingService] Failed to disable heap profiler during cleanup: ${n}`);
            }
            throw new Error(`Failed to start heap profiler: ${t}`);
          }
        }
        async _stopCPUProfiler(e) {
          await this._sendCommand(e, "Profiler.stop"), await this._sendCommand(e, "Profiler.disable");
        }
        async _stopHeapProfiler(e) {
          await this._sendCommand(e, "HeapProfiler.stopSampling"), await this._sendCommand(e, "HeapProfiler.disable");
        }
        _cleanUpPendingRequests(e) {
          const t = this._pendingRequestsByExtHost.get(e);
          t && (t.forEach((n, r) => {
            clearTimeout(n.timeout), n.reject(new Error("WebSocket connection closed"));
          }), this._pendingRequestsByExtHost.delete(e));
        }
        async _sendCommand(e, t, n) {
          return new Promise((r, s) => {
            const i = this._extHostConnections.get(e);
            if (!i) return s(new Error("Connection not found for extension host"));
            const {
                webSocket: a
              } = i,
              o = this._getNextRequestId(),
              l = {
                id: o,
                method: t
              };
            n && (l.params = n);
            const d = setTimeout(() => {
              const u = this._pendingRequestsByExtHost.get(e);
              u?.get(o) && (u?.delete(o), s(new Error(`Timeout waiting for response to ${t} (id: ${o})`)));
            }, Mo.WEBSOCKET_TIMEOUT_MS);
            this._pendingRequestsByExtHost.has(e) || this._pendingRequestsByExtHost.set(e, new Map()), this._pendingRequestsByExtHost.get(e).set(o, {
              resolve: r,
              reject: s,
              timeout: d
            });
            try {
              a.send(JSON.stringify(l));
            } catch (u) {
              this._pendingRequestsByExtHost.get(e)?.delete(o), clearTimeout(d), s(u);
            }
          });
        }
        _handleMessage(e) {
          try {
            const t = JSON.parse(e.data.toString());
            if (t.id !== void 0) {
              let n = !1;
              for (const [r, s] of this._pendingRequestsByExtHost.entries()) {
                const i = s.get(t.id);
                if (i) {
                  s.delete(t.id), clearTimeout(i.timeout), t.error ? i.reject(new Error(`Debugger error: ${JSON.stringify(t.error)}`)) : i.resolve(t.result), n = !0;
                  break;
                }
              }
              n || this.logService.warn(`[ExtHostContinuousProfilingService] Received response for unknown request ID: ${t.id}`);
            } else this.logService.debug(`[ExtHostContinuousProfilingService] Received notification: ${JSON.stringify(t)}`);
          } catch (t) {
            this.logService.error(`[ExtHostContinuousProfilingService] Error parsing message: ${t}`);
          }
        }
        _getNextRequestId() {
          const e = this._nextRequestId;
          return this._nextRequestId = this._nextRequestId % 2147483647 + 1, e;
        }
        _findExtensionInCallStack(e, t, n, r) {
          let s = e;
          for (; s !== void 0;) {
            const i = t[s],
              a = n[i.locationId],
              o = this._getExtensionIdFromPath(a.callFrame.url, r);
            if (o) return o;
            s = i.parent;
          }
          return "<ext-host-runtime>";
        }
        async _discoverDebugUrl(e) {
          try {
            const t = await this.requestService.request({
                url: `http://localhost:${e}/json/list`,
                type: "GET"
              }, Ae.None),
              n = await jd(t);
            return Hm(n) ? n[0]?.webSocketDebuggerUrl ?? null : (this.logService.error(`[ExtHostContinuousProfilingService] Error parsing response from debug server via port ${e}`), null);
          } catch (t) {
            return this.logService.error(`[ExtHostContinuousProfilingService] Error discovering debug URL for port ${e}: ${t}`), null;
          }
        }
      }, Mo.WEBSOCKET_TIMEOUT_MS = 5e3, Mo = W([w(0, Z), w(1, mi)], Mo);
    }
  });
import { BrowserWindow as PO, screen as gf } from "electron";
import { exec as Dge } from "child_process";
function SZe(e) {
  return typeof e != "object" || e === null ? !1 : "x" in e && "y" in e && "width" in e && "height" in e;
}