var aye,
  nL,
  oye,
  ME,
  jct = g({
    "continuousProfilingService.js"() {
      "use strict";

      p(), le(), Nt(), Ge(), re(), j(), Bn(), Gr(), te(), ht(), gt(), Wct(), t1(), zV(), aye = 6e4, nL = class extends Error {
        constructor(e, t) {
          super(`DevTools command ${e} did not answer within ${t}ms`), this.method = e, this.timeoutMs = t, this.name = "ProfilerCommandTimeoutError";
        }
      }, oye = class {
        constructor(e) {
          this.isCanceled = !1, this.captureId = e.captureId, this.targetId = e.targetId, this.targetWebContents = e.targetWebContents, this.profileTypes = e.profileTypes, this.processType = e.processType, this.startTime = Date.now(), this.duration = e.duration, this.profileConfig = e.profileConfig, this.profilingLock = e.profilingLock, this.didAttachDebugger = e.didAttachDebugger;
        }
        waitForDuration() {
          return new Promise(e => {
            this._cancelResolve = e, setTimeout(e, this.duration * 1e3);
          });
        }
        cancel() {
          this.isCanceled = !0, this._cancelResolve?.();
        }
        getDescription() {
          return `Profile ${this.captureId} (target: ${this.targetId}, types: ${this.profileTypes.join(", ")}, duration: ${this.duration}s)`;
        }
      }, ME = class extends Y {
        constructor(e, t, n, r) {
          super(), this.environmentService = e, this.logService = t, this.productService = n, this.windowsMainService = r, this._isEnabled = !1, this._isPrivacyMode = !1, this._activeSessions = new Map(), this._emergencyCaptures = this._register(new ii()), this._renderersWithLostHeapProfileReply = new Set(), this._commandTimeoutMs = aye, this._profileCaptureStatusChangeEvent = this._register(new N()), this.onProfileCaptureStatusChange = this._profileCaptureStatusChangeEvent.event, this.logService.debug("ContinuousProfilingMainService: initialized in main process");
        }
        async captureProfile(e) {
          if (!this._isEnabled) return "";
          if (this._isPrivacyMode) return this.logService.debug("ContinuousProfilingMainService: skipping profile capture due to privacy mode"), "";
          const t = this._getProfileTypes(e.profileConfig);
          if (t.length === 0) return this.logService.warn(`ContinuousProfilingMainService: No profile types (CPU or Heap) configured for capture. (captureId: ${e.captureId})`), "";
          const n = e.captureId ?? St();
          let r,
            s,
            i = !1,
            a;
          try {
            let o, l;
            if (e.processType === "renderer") {
              if (typeof e.windowId != "number") throw new Error("windowId must be provided for renderer profiling");
              const d = this.windowsMainService.getWindowById(e.windowId);
              if (!d?.win?.webContents) throw new Error(`Could not find webContents for windowId ${e.windowId}`);
              s = d.win.webContents, o = s.id, l = d.remoteAuthority ? Na(d.remoteAuthority) : void 0;
            } else throw e.processType === "main" ? new Error("Main process profiling not yet implemented") : new Error(`Unknown process type: ${e.processType}`);
            try {
              r = LS(o, n);
            } catch (d) {
              if (d instanceof US) return this.logService.debug(`ContinuousProfilingMainService: ${d.message}`), this._profileCaptureStatusChangeEvent.fire({
                state: "error",
                captureId: n,
                error: d.message,
                cause: "LOCK_CONFLICT"
              }), "";
              throw d;
            }
            if (s.debugger.isAttached()) this.logService.debug(`ContinuousProfilingMainService: Debugger already attached to target ${o}. Reusing existing attachment for capture ${n}.`);else try {
              s.debugger.attach("1.3"), i = !0, this.logService.debug(`ContinuousProfilingMainService: Successfully attached debugger to target ${o} for capture ${n}.`);
            } catch (d) {
              const u = `Failed to attach debugger to target ${o} for capture ${n}. Error: ${d.message}`;
              return this.logService.debug(`ContinuousProfilingMainService: ${u}`), this._profileCaptureStatusChangeEvent.fire({
                state: "error",
                captureId: n,
                error: u,
                cause: "DEBUGGER_ATTACH_FAILED"
              }), r.dispose(), "";
            }
            return a = new oye({
              captureId: n,
              targetId: o,
              targetWebContents: s,
              profileTypes: t,
              processType: e.processType,
              duration: e.duration,
              profileConfig: e.profileConfig,
              profilingLock: r,
              didAttachDebugger: i
            }), this._activeSessions.set(n, a), this.logService.debug(`ContinuousProfilingMainService: Created session for ${a.getDescription()}`), this._profileCaptureStatusChangeEvent.fire({
              state: "started",
              captureId: n
            }), await this._captureAndCompressProfile(a, l), n;
          } catch (o) {
            if (this.logService.debug(`ContinuousProfilingMainService: failed to capture profile ${n}`, o), this._profileCaptureStatusChangeEvent.fire({
              state: "error",
              captureId: n,
              error: String(o)
            }), a) await this._cleanupSession(a, []);else {
              if (i && s && !s.isDestroyed() && s.debugger.isAttached()) try {
                s.debugger.detach(), this.logService.debug(`ContinuousProfilingMainService: Detached debugger during early cleanup for capture ${n}.`);
              } catch (l) {
                this.logService.debug(`ContinuousProfilingMainService: Error detaching debugger during early cleanup for capture ${n}`, l);
              }
              r?.dispose();
            }
            return n;
          }
        }
        async setIsPrivacyMode(e) {
          this._isPrivacyMode = e, this.logService.debug(`ContinuousProfilingMainService: set privacy mode to ${e}`);
        }
        async setRendererContinuousProfilingEnabled(e) {
          this._isEnabled = e, e || (await this.cancelAllProfiles());
        }
        async cancelProfile(e, t = "Canceled by user or configuration change") {
          const n = this._activeSessions.get(e);
          if (!n) {
            this.logService.debug(`ContinuousProfilingMainService: No active profile found for ID ${e} during cancellation`);
            return;
          }
          this.logService.debug(`ContinuousProfilingMainService: Canceling ${n.getDescription()} with reason: ${t}`), n.cancel();
          const r = {
            state: "canceled",
            captureId: e,
            reason: t
          };
          this._profileCaptureStatusChangeEvent.fire(r);
        }
        async cancelAllProfiles() {
          const e = Array.from(this._activeSessions.values());
          if (e.length !== 0) {
            this.logService.debug(`ContinuousProfilingMainService: Canceling all ${e.length} active profiles`);
            for (const t of e) await this.cancelProfile(t.captureId);
          }
        }
        _getProfileTypes(e) {
          const t = [];
          return e.cpu && t.push("cpu"), e.heap && t.push("heap"), t;
        }
        async _captureAndCompressProfile(e, t) {
          const {
              captureId: n,
              targetWebContents: r,
              targetId: s
            } = e,
            i = xo.join(Bct(), `vscode-profile-${n}`),
            a = [];
          try {
            await as.promises.mkdir(i, {
              recursive: !0
            });
            const o = [];
            if (e.profileConfig.cpu) {
              const d = xo.join(i, "profile.cpuprofile");
              await this._sendCommand(r, "Profiler.enable");
              const u = e.profileConfig.cpu.interval ?? 1e3;
              await this._sendCommand(r, "Profiler.setSamplingInterval", {
                interval: u
              }), await this._sendCommand(r, "Profiler.start"), a.push("cpu"), this.logService.debug(`ContinuousProfilingMainService: CPU Profiler started on wc ${s}, duration ${e.duration}s`), o.push({
                type: "cpu",
                file: d
              });
            }
            if (e.profileConfig.heap) {
              const d = xo.join(i, "profile.heapprofile");
              await this._sendCommand(r, "HeapProfiler.enable");
              const u = e.profileConfig.heap.samplingInterval ?? 32768,
                m = e.profileConfig.heap.includeObjectsCollectedByMajorGC ?? !1,
                f = e.profileConfig.heap.includeObjectsCollectedByMinorGC ?? !1;
              await this._sendCommand(r, "HeapProfiler.startSampling", {
                samplingInterval: u,
                includeObjectsCollectedByMajorGC: m,
                includeObjectsCollectedByMinorGC: f
              }), a.push("heap"), this.logService.debug(`ContinuousProfilingMainService: Heap Profiler started on wc ${s}, duration ${e.duration}s, samplingInterval: ${u}`), o.push({
                type: "heap",
                file: d
              });
            }
            if (o.length === 0) throw new Error("No profile types configured for capture");
            if (await e.waitForDuration(), e.isCanceled) {
              this.logService.debug(`ContinuousProfilingMainService: Capture ${n} was canceled, skipping save.`);
              return;
            }
            if (r.isDestroyed()) this.logService.warn(`ContinuousProfilingMainService: Target webContents ${s} destroyed before profile ${n} could be stopped/saved.`);else for (const d of o) if (d.type === "cpu") try {
              const u = await this._sendCommand(r, "Profiler.stop");
              a.splice(a.indexOf("cpu"), 1), await this._sendCommand(r, "Profiler.disable"), this.logService.debug(`ContinuousProfilingMainService: CPU Profiler stopped on wc ${s}`), await as.promises.writeFile(d.file, JSON.stringify(u.profile)), this.logService.debug(`ContinuousProfilingMainService: CPU Profile saved to ${d.file}`);
            } catch (u) {
              this.logService.error(`ContinuousProfilingMainService: Error stopping/saving CPU profile for ${n}`, u);
            } else if (d.type === "heap") try {
              const u = await this._sendCommand(r, "HeapProfiler.stopSampling");
              a.splice(a.indexOf("heap"), 1), await this._sendCommand(r, "HeapProfiler.disable"), this.logService.debug(`ContinuousProfilingMainService: Heap Profiler stopped on wc ${s}`), await as.promises.writeFile(d.file, JSON.stringify(u.profile)), this.logService.debug(`ContinuousProfilingMainService: Heap Profile saved to ${d.file}`);
            } catch (u) {
              this.logService.error(`ContinuousProfilingMainService: Error stopping/saving Heap profile for ${n}`, u);
            }
            const l = [];
            for (const d of o) try {
              if (await as.promises.stat(d.file)) {
                const u = `${d.file}.gz`;
                await this._compressFile(d.file, u), this.logService.debug(`ContinuousProfilingMainService: Profile compressed to ${u}`), l.push(u);
              } else this.logService.warn(`ContinuousProfilingMainService: Raw profile file ${d.file} not found for compression.`);
            } catch (u) {
              u.code !== "ENOENT" && this.logService.error(`ContinuousProfilingMainService: Error compressing profile file ${d.file}`, u);
            }
            for (const d of l) {
              const u = {
                state: "completed",
                captureId: n,
                filePath: d,
                timestamp: Date.now(),
                duration: e.duration * 1e3,
                profileConfig: e.profileConfig,
                bcId: t
              };
              this._profileCaptureStatusChangeEvent.fire(u);
            }
          } catch (o) {
            this.logService.debug(`ContinuousProfilingMainService: Error during profile capture ${n}`, o);
            const l = {
              state: "error",
              captureId: n,
              error: String(o)
            };
            this._profileCaptureStatusChangeEvent.fire(l);
          } finally {
            await this._cleanupSession(e, a);
          }
        }
        async _cleanupSession(e, t) {
          const {
            captureId: n,
            targetWebContents: r,
            didAttachDebugger: s
          } = e;
          this.logService.debug(`ContinuousProfilingMainService: Cleaning up session ${n}.`);
          try {
            if (!r.isDestroyed() && r.debugger.isAttached()) {
              for (const i of t) if (i === "cpu") {
                try {
                  await this._sendCommand(r, "Profiler.stop");
                } catch (a) {
                  this.logService.debug(`ContinuousProfilingMainService: Error stopping CPU profiler during cleanup for capture ${n}`, a);
                }
                try {
                  await this._sendCommand(r, "Profiler.disable");
                } catch (a) {
                  this.logService.debug(`ContinuousProfilingMainService: Error disabling CPU profiler during cleanup for capture ${n}`, a);
                }
              } else {
                try {
                  await this._sendCommand(r, "HeapProfiler.stopSampling");
                } catch (a) {
                  this.logService.debug(`ContinuousProfilingMainService: Error stopping heap profiler during cleanup for capture ${n}`, a);
                }
                try {
                  await this._sendCommand(r, "HeapProfiler.disable");
                } catch (a) {
                  this.logService.debug(`ContinuousProfilingMainService: Error disabling heap profiler during cleanup for capture ${n}`, a);
                }
              }
              if (s && r.debugger.isAttached()) try {
                r.debugger.detach(), this.logService.debug(`ContinuousProfilingMainService: Detached debugger during cleanup for capture ${n}.`);
              } catch (i) {
                this.logService.debug(`ContinuousProfilingMainService: Error during cleanup for capture ${n}`, i);
              }
            }
          } finally {
            this._endSession(n) || e.profilingLock.dispose();
          }
        }
        _getEmergencyProfileDir() {
          return xo.join(Vct.app.getPath("userData"), "emergency-profiles");
        }
        async captureEmergencyProfile(e) {
          if (this._isPrivacyMode) return this.logService.debug("ContinuousProfilingMainService: skipping emergency profile due to privacy mode"), null;
          const t = St();
          let n;
          try {
            if (e.processType === "renderer") {
              const d = e.windowId;
              if (typeof d != "number") throw new Error("windowId must be provided for renderer emergency profiling");
              const u = this.windowsMainService.getWindowById(d);
              if (!u?.win?.webContents) throw new Error(`Could not find webContents for windowId ${d}`);
              n = u.win.webContents;
            } else throw new Error(`Unsupported process type for emergency profiling: ${e.processType}`);
            const r = n.id;
            if (this._renderersWithLostHeapProfileReply.has(r)) return this.logService.debug(`ContinuousProfilingMainService: skipping emergency profile ${t}; an earlier heap profile reply from this renderer was lost`), null;
            let s;
            try {
              s = LS(r, t);
            } catch (d) {
              if (d instanceof US) {
                this.logService.info(`ContinuousProfilingMainService: emergency profile preempting active profiling session: ${d.message}`), await this.cancelAllProfiles(), await new Promise(u => setTimeout(u, 0));
                try {
                  s = LS(r, t);
                } catch (u) {
                  return this.logService.warn(`ContinuousProfilingMainService: emergency profile failed to acquire lock after cancellation: ${u}`), null;
                }
              } else throw d;
            }
            let i = !1,
              a = !1;
            const o = new pr();
            this._emergencyCaptures.set(t, o);
            const l = o.token;
            try {
              if (n.debugger.isAttached() || (n.debugger.attach("1.3"), i = !0), await this._sendCommand(n, "HeapProfiler.enable", void 0, l), await this._sendCommand(n, "HeapProfiler.startSampling", {
                samplingInterval: e.samplingInterval,
                includeObjectsCollectedByMajorGC: !1,
                includeObjectsCollectedByMinorGC: !1
              }, l), a = !0, this.logService.info(`ContinuousProfilingMainService: emergency heap profiler started for ${t}, duration ${e.duration}s`), await this._waitForEmergencyCapture(e.duration, l), n.isDestroyed()) return this.logService.warn(`ContinuousProfilingMainService: target webContents destroyed during emergency profile ${t}`), null;
              {
                let d;
                try {
                  d = await this._sendCommand(n, "HeapProfiler.stopSampling", void 0, l);
                } catch (y) {
                  throw y instanceof nL && this._renderersWithLostHeapProfileReply.add(r), y;
                }
                a = !1, await this._sendCommand(n, "HeapProfiler.disable", void 0, l);
                const {
                  sampleCount: u,
                  sampledBytes: m
                } = Uct(d.profile);
                if (u === 0) return this.logService.warn(`ContinuousProfilingMainService: emergency profile ${t} captured zero heap samples; discarding it instead of uploading.`), {
                  captureId: t,
                  zipPath: void 0,
                  sampleCount: u,
                  sampledBytes: m
                };
                const f = this._getEmergencyProfileDir();
                await as.promises.mkdir(f, {
                  recursive: !0
                });
                const v = xo.join(f, `${t}.heapprofile`);
                await as.promises.writeFile(v, JSON.stringify(d.profile));
                const T = xo.join(f, `${t}.metadata.json`);
                await as.promises.writeFile(T, JSON.stringify({
                  captureId: t,
                  version: this.productService.version,
                  commit: this.productService.commit,
                  ...e.metadata,
                  sampleCount: u,
                  sampledBytes: m
                }, null, 2));
                const S = (await import("archiver")).default,
                  k = xo.join(f, `${t}.zip`);
                return await new Promise((y, b) => {
                  const I = S("zip"),
                    B = as.createWriteStream(k);
                  B.on("close", () => y()), B.on("error", x => b(x)), I.on("error", x => b(x)), I.pipe(B), I.file(v, {
                    name: `${t}.heapprofile`
                  }), I.file(T, {
                    name: `${t}.metadata.json`
                  }), I.finalize();
                }), await as.promises.unlink(v).catch(() => {}), await as.promises.unlink(T).catch(() => {}), this.logService.info(`ContinuousProfilingMainService: emergency profile saved to ${k} (${u} samples, ${m} sampled bytes)`), {
                  captureId: t,
                  zipPath: k,
                  sampleCount: u,
                  sampledBytes: m
                };
              }
            } finally {
              if (this._emergencyCaptures.deleteAndDispose(t), s.dispose(), !n.isDestroyed() && n.debugger.isAttached()) if (i) try {
                n.debugger.detach();
              } catch {} else a && this._sendCommand(n, "HeapProfiler.stopSampling").catch(d => {
                this.logService.debug(`ContinuousProfilingMainService: Error stopping heap profiler during emergency cleanup for ${t}`, d);
              });
            }
          } catch (r) {
            return us(r) ? (this.logService.info(`ContinuousProfilingMainService: emergency profile ${t} was canceled; discarding it.`), null) : (this.logService.error(`ContinuousProfilingMainService: emergency profile capture failed for ${t}`, r), null);
          }
        }
        async cancelEmergencyProfiles() {
          for (const e of [...this._emergencyCaptures.values()]) e.cancel();
        }
        _waitForEmergencyCapture(e, t) {
          return t.isCancellationRequested ? Promise.reject(new ct()) : new Promise((n, r) => {
            const s = new Te();
            s.add(Wn(() => {
              s.dispose(), n();
            }, e * 1e3)), s.add(t.onCancellationRequested(() => {
              s.dispose(), r(new ct());
            }));
          });
        }
        _sendCommand(e, t, n, r) {
          return $ct(e, t, n, this._commandTimeoutMs, r);
        }
        async getOrphanedEmergencyProfiles() {
          const e = this._getEmergencyProfileDir();
          try {
            return as.existsSync(e) ? (await as.promises.readdir(e)).filter(n => n.endsWith(".zip")).map(n => xo.join(e, n)) : [];
          } catch {
            return [];
          }
        }
        async _compressFile(e, t) {
          return new Promise((n, r) => {
            const s = Gct(),
              i = as.createReadStream(e),
              a = as.createWriteStream(t);
            i.pipe(s).pipe(a), a.on("finish", () => {
              n();
            }), a.on("error", o => {
              r(o);
            });
          });
        }
        _endSession(e) {
          const t = this._activeSessions.get(e);
          if (t) {
            t.profilingLock.dispose();
            const n = this._activeSessions.delete(e);
            return n ? this.logService.debug(`ContinuousProfilingMainService: Successfully ended session for ${t.getDescription()}`) : this.logService.warn(`ContinuousProfilingMainService: Failed to delete session entry for ${e} after finding it.`), n;
          } else return this.logService.debug(`ContinuousProfilingMainService: No active session found for ${e} during _endSession.`), !1;
        }
        dispose() {
          this.cancelAllProfiles(), this.cancelEmergencyProfiles(), super.dispose();
        }
      }, ME = W([w(0, Li), w(1, Z), w(2, Qe), w(3, dt)], ME);
    }
  });
function Hct(e, t, n, r) {
  try {
    const s = e.get(je),
      i = e.get(Z),
      a = e.get(Qe),
      o = e.get(dt),
      l = new ME(s, i, a, o),
      d = Oe.fromService(l, r);
    t.registerChannel("continuousProfiling", d), n.then(u => {
      u.registerChannel("continuousProfiling", d);
    });
  } catch (s) {
    console.error("Failed to initialize continuous profiling service:", s);
  }
}
var qct = g({
  "initializeMain.js"() {
    "use strict";

    p(), es(), jct(), ze(), te(), ht(), gt();
  }
});
import * as Fo from "path";
import * as Kct from "fs";
var cye,
  zct = g({
    "pathInspectionService.js"() {
      "use strict";

      p(), Ch(), bh(), oe(), cye = class {
        constructor(e, t, n) {
          this.configurationService = e, this.logService = t, this.args = n;
        }
        async checkExecutableInPath(e, t, n) {
          try {
            const r = await this.getShellEnvironment(),
              s = this.getCwd(t, r),
              i = this.computeSearchPaths(r, n);
            return await zS(e, s, i, r);
          } catch (r) {
            this.logService.error("PathInspectionMainService: Failed to resolve executable", r);
            return;
          }
        }
        computeSearchPaths(e, t) {
          if (!t || t.length === 0) return;
          const r = (e.PATH || "").split(Fo.delimiter).filter(a => a.length > 0),
            s = new Set(r),
            i = t.filter(a => !s.has(a));
          if (i.length !== 0) return [...i, ...r];
        }
        async getShellEnvironment() {
          return this.shellEnvPromise || (this.shellEnvPromise = (async () => {
            try {
              const e = await Rh(this.configurationService, this.logService, this.args, process.env);
              return {
                ...process.env,
                ...e
              };
            } catch (e) {
              return this.logService.error("PathInspectionMainService: Failed to resolve shell environment", e), {
                ...process.env
              };
            }
          })()), this.shellEnvPromise;
        }
        getCwd(e, t) {
          return e && Fo.isAbsolute(e) ? e : t.PWD || process.cwd();
        }
        async checkApplicationExists(e) {
          try {
            const t = this.getApplicationPaths(e);
            for (const n of t) if (Kct.existsSync(n)) return !0;
            return !1;
          } catch (t) {
            return this.logService.error("PathInspectionMainService: Failed to check application existence", t), !1;
          }
        }
        getApplicationPaths(e) {
          if (q) {
            const t = [`/Applications/${e}.app`],
              n = process.env.HOME;
            return n && t.push(Fo.join(n, "Applications", `${e}.app`)), t;
          }
          if (ee) {
            const t = [],
              n = process.env.ProgramFiles,
              r = process.env["ProgramFiles(x86)"],
              s = process.env.LOCALAPPDATA;
            return n && t.push(Fo.join(n, e)), r && t.push(Fo.join(r, e)), s && (t.push(Fo.join(s, e)), t.push(Fo.join(s, "Programs", e))), t;
          }
          return [Fo.join("/opt", e)];
        }
      };
    }
  });
function Yct(e, t, n) {
  const r = e.get(Z);
  try {
    const s = e.get(lt),
      i = e.get(je),
      a = new cye(s, r, i.args),
      o = Oe.fromService(a, n);
    t.registerChannel("pathInspection", o);
  } catch (s) {
    r.error("Failed to initialize path inspection service:", s);
  }
}
var Jct = g({
  "initializeMain.js"() {
    "use strict";

    p(), es(), zct(), te(), ot(), ze();
  }
});
import * as lye from "fs";
import * as Xct from "path";
var PE,
  Qct = g({
    "fileAppendService.js"() {
      "use strict";

      p(), te(), PE = class {
        constructor(e) {
          this.logService = e;
        }
        async appendFile(e, t) {
          try {
            await lye.promises.appendFile(e, t, {
              encoding: "utf8"
            });
          } catch (n) {
            throw this.logService.error("[FileAppendMainService] Failed to append to file:", e, n), n;
          }
        }
        async ensureDir(e) {
          const t = Xct.dirname(e);
          try {
            await lye.promises.mkdir(t, {
              recursive: !0
            });
          } catch (n) {
            if (n.code !== "EEXIST") throw this.logService.error("[FileAppendMainService] Failed to create directory:", t, n), n;
          }
        }
      }, PE = W([w(0, Z)], PE);
    }
  });
function Zct(e, t, n) {
  const r = e.get(Z);
  try {
    const s = new PE(r),
      i = Oe.fromService(s, n);
    t.registerChannel("fileAppend", i);
  } catch (s) {
    r.error("Failed to initialize file append service:", s);
  }
}
var elt = g({
  "initializeMain.js"() {
    "use strict";

    p(), es(), Qct(), te();
  }
});
function dye(e, t, n, r) {
  t instanceof me || (t = new me(t, [], !!n, n === 2)), uye.push([e, t]), r === 1 && mye.add(e);
}
var uye,
  mye,
  pye = g({
    "extensions.js"() {
      "use strict";

      p(), au(), uye = [], mye = new Set();
    }
  }),
  hye,
  tlt = g({
    "agentAnalyticsOperationsService.js"() {
      "use strict";

      p(), ne(), hye = Q("agentAnalyticsOperationsService");
    }
  });
import * as gye from "node:path";
function fye(e, t) {
  return _ye && (e = e.toLowerCase(), t = t.toLowerCase()), e === t ? !0 : (e.charAt(e.length - 1) !== gye.sep && (e += gye.sep), t.startsWith(e));
}
var _ye,
  nlt,
  rlt = g({
    "util.ts"() {
      "use strict";

      p(), _ye = process.platform === "win32", nlt = process.platform === "darwin";
    }
  });
import { devNull as vye } from "node:os";
function slt(e) {
  const t = e === "allow-hooks" ? rL.filter(([n]) => n !== "core.hooksPath") : rL;
  return [...Tye, ...t];
}
function ilt(e) {
  const t = e.GIT_CONFIG_COUNT;
  if (t === void 0 || t === "") return 0;
  const n = Number.parseInt(String(t), 10);
  return !Number.isFinite(n) || n < 0 ? 0 : n;
}
function alt(e, t) {
  const n = ilt(e),
    r = {
      ...e
    },
    s = new Set();
  for (let a = 0; a < n; a++) {
    const o = r[`GIT_CONFIG_KEY_${a}`];
    for (const [l, d] of t) o === l && (r[`GIT_CONFIG_VALUE_${a}`] = d, s.add(l));
  }
  let i = n;
  for (const [a, o] of t) s.has(a) || (r[`GIT_CONFIG_KEY_${i}`] = a, r[`GIT_CONFIG_VALUE_${i}`] = o, i++);
  return i !== n && (r.GIT_CONFIG_COUNT = String(i)), r;
}
function olt(e) {
  const t = {
    ...process.env,
    ...e.spawnerEnv,
    LC_ALL: "en_US.UTF-8",
    LANG: "en_US.UTF-8",
    GIT_PAGER: "cat",
    ...e.optionsEnv
  };
  return e.command !== void 0 ? t.VSCODE_GIT_COMMAND = e.command : delete t.VSCODE_GIT_COMMAND, alt(t, slt(e.repoConfigExecution ?? "block"));
}
var Tye,
  rL,
  clt = g({
    "process-env.ts"() {
      "use strict";

      p(), Tye = [["safe.bareRepository", "explicit"]], rL = [["core.fsmonitor", "false"], ["core.hooksPath", vye], ["core.attributesFile", vye]];
    }
  });
import { execFile as llt, spawn as dlt } from "node:child_process";
import { promisify as ult } from "node:util";
function kye(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (Eye.has(n)) {
      t++;
      continue;
    }
    if (!n.startsWith("-")) return t;
  }
  return -1;
}
function mlt(e) {
  const t = kye(e);
  return t === -1 ? void 0 : e[t];
}
function Sye(e) {
  const t = kye(e);
  if (t === -1 || !bye.has(e[t])) return e.slice();
  const n = [...e.slice(0, t + 1), "--no-ext-diff", "--no-textconv"];
  for (let r = t + 1; r < e.length; r++) {
    const s = e[r];
    s !== "--ext-diff" && s !== "--no-ext-diff" && s !== "--textconv" && s !== "--no-textconv" && n.push(s);
  }
  return n;
}
function yye(e, t) {
  return olt({
    command: mlt(e),
    optionsEnv: t
  });
}
async function plt(e, t, n) {
  const {
      env: r,
      encoding: s = "utf8",
      ...i
    } = n ?? {},
    a = Sye(t),
    o = await wye(e, a, {
      ...i,
      encoding: s,
      env: yye(a, r)
    });
  return {
    stdout: String(o.stdout),
    stderr: String(o.stderr)
  };
}
function hlt(e, t, n) {
  const {
      env: r,
      ...s
    } = n ?? {},
    i = Sye(t);
  return dlt(e, i, {
    ...s,
    env: yye(i, r)
  });
}
var wye,
  Eye,
  bye,
  glt = g({
    "git-exec.ts"() {
      "use strict";

      p(), clt(), wye = ult(llt), Eye = new Set(["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--super-prefix", "--config-env", "--attr-source"]), bye = new Set(["diff", "show", "blame", "log", "whatchanged"]);
    }
  }),
  flt = g({
    "index.ts"() {
      p(), glt(), rlt();
    }
  });
import { accessSync as _lt, constants as vlt, realpathSync as Tlt, statSync as klt } from "node:fs";
import { readFile as Slt } from "node:fs/promises";
import { delimiter as ylt, dirname as wlt, isAbsolute as sL, join as NE, resolve as iL } from "node:path";
function DE(e) {
  const t = iL(e);
  try {
    return Tlt.native(t);
  } catch (n) {
    return n.code === "ENOENT" ? t : null;
  }
}
function Rye(e, t) {
  return fye(e, t) || fye(wlt(t), e);
}
function aL(e, t) {
  if (!sL(e)) return !1;
  const n = iL(t),
    r = iL(e);
  if (Rye(n, r)) return !1;
  const s = DE(t),
    i = DE(e);
  return s !== null && i !== null && !Rye(s, i);
}
function Elt(e) {
  const t = process.platform === "win32",
    n = [];
  if (t) for (const i of [process.env.ProgramW6432, process.env["ProgramFiles(x86)"], process.env.ProgramFiles, process.env.LocalAppData ? NE(process.env.LocalAppData, "Programs") : void 0]) i && sL(i) && n.push(NE(i, "Git", "cmd", "git.exe"));
  const r = process.env.PATH ?? process.env.Path ?? "",
    s = t ? "git.exe" : "git";
  for (const i of r.split(ylt)) {
    const a = i.trim().replace(/^"|"$/g, "");
    a && sL(a) && n.push(NE(a, s));
  }
  for (const i of n) try {
    if (klt(i).isFile() && aL(i, e)) {
      _lt(i, vlt.X_OK);
      const a = DE(i);
      if (a !== null) return a;
    }
  } catch {}
  throw new Error("No trusted Git executable found");
}
function blt(e) {
  const t = e.split("\0"),
    n = [];
  for (let r = 0; r + 1 < t.length; r += 2) {
    const s = t[r]?.trim() ?? "",
      i = t[r + 1] ?? "";
    s && n.push({
      hash: s,
      message: i
    });
  }
  return n;
}
function Rlt(e) {
  const t = [];
  let n = !1;
  for (const r of e.split(/\r?\n/)) {
    const s = r.trim();
    if (!s || s.startsWith("#") || s.startsWith(";")) continue;
    if (/^\[submodule\s+"[^"]+"\]$/.test(s)) {
      n = !0;
      continue;
    }
    if (s.startsWith("[") && s.endsWith("]")) {
      n = !1;
      continue;
    }
    if (!n) continue;
    const i = r.match(/^\s*path\s*=\s*(.+?)\s*$/);
    if (!i) continue;
    const a = i[1]?.trim();
    a && t.push({
      relativePath: a
    });
  }
  return t;
}