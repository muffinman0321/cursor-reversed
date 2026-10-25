async function TUe({
    workerApiSocket: e,
    log: a,
    logFailure: n = !0
  }) {
    try {
      return await async function (e) {
        const a = kUe(e, e => {
          e.setTimeout(Obe, () => {
            e.destroy(new Error(`GetWorkerId timed out after ${Obe}ms`));
          });
        });
        try {
          return await new Promise((e, n) => {
            const s = () => {
              n(new Error(`GetWorkerId timed out after ${Obe}ms`));
            };
            a.on("error", n), a.setTimeout(Obe, s);
            const o = a.request({
                ":method": "POST",
                ":path": Rbe,
                "content-type": "application/json"
              }),
              r = [];
            let t;
            o.on("response", e => {
              const a = e[":status"];
              t = "number" == typeof a ? a : void 0;
            }), o.on("data", e => {
              r.push(Buffer.isBuffer(e) ? e : Buffer.from(e));
            }), o.on("end", () => {
              const a = Buffer.concat(r).toString("utf8");
              if (void 0 !== t && t >= 400) n(new Error(`GetWorkerId returned HTTP ${t}: ${a}`));else try {
                const n = JSON.parse(a);
                if (!n || "object" != typeof n || !("workerId" in n)) return void e(void 0);
                const {
                  workerId: s
                } = n;
                e("string" == typeof s && s.length > 0 ? s : void 0);
              } catch (e) {
                n(e);
              }
            }), o.on("error", n), o.setTimeout(Obe, s), o.end("{}");
          });
        } finally {
          a.close();
        }
      }(e);
    } catch (e) {
      return void (n && a.appendLine(`[cursor-agent-worker] Worker API GetWorkerId failed: ${String(e)}`));
    }
  }
  const pUe = new Map([["PRIVATE_WORKER_REFUSAL_WORKER_LIMIT", "limit_reached"], ["PRIVATE_WORKER_REFUSAL_RECONNECT_RATE_LIMIT", "rate_limited"], ["PRIVATE_WORKER_REFUSAL_AUTH_INVALID", "auth_invalid"]]);
  function _Ue(e, a) {
    let n,
      s,
      o,
      r,
      t = !1,
      i = !1,
      m = !1;
    const l = kUe(e),
      d = e => {
        m || (m = !0, r = e, n = void 0, t = !1, o = void 0, l.destroy(), a());
      };
    l.on("error", e => d(String(e)));
    const c = l.request({
      ":method": "POST",
      ":path": Ibe,
      "content-type": "application/connect+json",
      "connect-protocol-version": "1"
    });
    c.on("response", e => {
      const a = e[":status"];
      200 !== a && d(`HTTP ${String(a)}`);
    });
    let T = Buffer.alloc(0);
    return c.on("data", e => {
      for (T = Buffer.concat([T, Buffer.isBuffer(e) ? e : Buffer.from(e)]); !m && T.length >= Nbe;) {
        const e = Nbe + T.readUInt32BE(1);
        if (T.length < e) return;
        const r = T.readUInt8(0),
          m = T.subarray(Nbe, e).toString("utf8");
        if (T = T.subarray(e), r & fbe) return void d("{}" === m ? void 0 : m);
        const l = uUe(m);
        s ??= l.reportsBridgeAcceptance, o = s ? l.refusal : void 0, l.connected ? void 0 === n && (n = Date.now(), t = !i) : (n = void 0, t = !1), i = !0, a();
      }
    }), c.on("error", e => d(String(e))), c.on("close", () => d()), c.end(function (e) {
      const a = Buffer.from(e, "utf8"),
        n = Buffer.alloc(Nbe);
      return n.writeUInt32BE(a.length, 1), Buffer.concat([n, a]);
    }("{}")), {
      connectedSince: () => n,
      connectedInFirstStatus: () => t,
      reportsBridgeAcceptance: () => s,
      refusal: () => o,
      ended: () => m,
      failure: () => r,
      close: () => {
        m = !0, n = void 0, t = !1, o = void 0, l.destroy();
      }
    };
  }
  function kUe(e, a) {
    return vbe.connect(Sbe, {
      createConnection: () => {
        const n = ybe.connect(e);
        return a?.(n), n;
      }
    });
  }
  function uUe(e) {
    let a;
    try {
      a = JSON.parse(e);
    } catch {
      return {
        connected: !1,
        reportsBridgeAcceptance: !1
      };
    }
    if ("object" != typeof a || null === a) return {
      connected: !1,
      reportsBridgeAcceptance: !1
    };
    const n = "refusal" in a && "string" == typeof a.refusal ? pUe.get(a.refusal) : void 0;
    return {
      connected: "connected" in a && !0 === a.connected,
      reportsBridgeAcceptance: "reportsBridgeAcceptance" in a && !0 === a.reportsBridgeAcceptance,
      ...(void 0 !== n && {
        refusal: n
      })
    };
  }
  const gUe = 3e4,
    EUe = 500,
    vUe = 3e3,
    yUe = 2e3,
    SUe = 16384,
    RUe = 5e3,
    IUe = 1e3,
    NUe = new Map();
  async function fUe(e, a, n, s) {
    const o = "file" === n.scheme ? BNe.resolve(n.fsPath) : n.scheme;
    let r;
    try {
      r = await async function (e, a, n, s) {
        if (!LNe.cursor.getCursorAuthToken()) return {
          kind: "blocked",
          reason: "signed_out"
        };
        const o = await s();
        if ("stop" === o) return {
          kind: "blocked",
          reason: "remote_control_off"
        };
        if ("unknown" === o) return {
          kind: "blocked",
          reason: "unavailable"
        };
        if ("file" !== n.scheme) return {
          kind: "blocked",
          reason: "folder_not_allowed"
        };
        const r = BNe.resolve(n.fsPath);
        if (!function (e) {
          return !ube.test(e) && !e.endsWith(" ");
        }(r)) return {
          kind: "blocked",
          reason: "unsupported_folder_name"
        };
        if (!(await async function (e) {
          try {
            return (await wNe.promises.stat(e)).isDirectory();
          } catch {
            return !1;
          }
        }(r))) return {
          kind: "blocked",
          reason: "folder_missing"
        };
        const t = await LNe.cursor.getAuthId();
        if (!t) return {
          kind: "blocked",
          reason: "signed_out"
        };
        const i = ibe([r], t);
        return OUe(i, "start", () => async function (e, a, {
          root: n,
          ownerKey: s,
          workerName: o
        }, r) {
          const t = await ZCe(e, a);
          if (!dUe(t)) return {
            kind: "blocked",
            reason: "cli_too_old"
          };
          const i = await Bbe(e),
            m = await async function (e) {
              return wNe.promises.access(e).then(() => !0, () => !1);
            }(BNe.join(i, `${o}${Ube}`)),
            l = BNe.join(i, `${o}.log`),
            d = await async function (e) {
              try {
                return (await wNe.promises.stat(e)).size;
              } catch {
                return 0;
              }
            }(l),
            c = await Fbe(e, t, a, {
              roots: [n],
              ownerKey: s
            }, {
              requireRestartRecord: !0
            }).catch(async e => {
              a.appendLine(`[cursor-agent-worker] Worker for "${n}" did not start: ${String(e)}`);
              const s = e instanceof wbe ? e.pid : void 0;
              void 0 !== s && (await UUe(s, o, a)), m || (await hUe({
                stateDir: i,
                workerName: o,
                spawnedPid: s
              }, a));
            });
          if (void 0 === c) return (await MUe(s, r)) ?? {
            kind: "failed",
            reason: "spawn_error"
          };
          const T = c.workerId,
            p = {
              logFile: l,
              logOffset: d
            },
            _ = function (e) {
              return e.isDevelopment && !e.installId.startsWith("override:");
            }(t) ? 0 : yUe;
          if ("attached" === c.daemon) {
            const e = void 0 === T ? {
              kind: "not_connected",
              streamReportsAcceptance: !1
            } : await PUe({
              workerApiSocket: c.workerApiSocket,
              workerId: T,
              daemonLog: p,
              daemon: {
                stateDir: i,
                workerName: o
              },
              settleMs: _
            }, a);
            return (await MUe(s, r)) ?? ("connected" === e.kind ? {
              kind: "already_running",
              workerId: e.workerId
            } : {
              kind: "failed",
              reason: await bUe(e, p, {
                stateDir: i,
                workerName: o
              }, a)
            });
          }
          const k = {
            pid: c.pid,
            stateDir: i,
            workerName: o,
            logFile: l,
            logOffset: d
          };
          let u;
          try {
            const e = void 0 === T ? {
              kind: "not_connected",
              streamReportsAcceptance: !1
            } : await PUe({
              workerApiSocket: c.workerApiSocket,
              workerId: T,
              daemonLog: p,
              daemon: k,
              settleMs: _
            }, a);
            return u = (await MUe(s, r)) ?? ("connected" === e.kind ? {
              kind: "started",
              workerId: e.workerId
            } : await async function ({
              pid: e,
              logFile: a,
              logOffset: n
            }, s) {
              if ("refused" === s.kind) return {
                kind: "failed",
                reason: s.reason
              };
              const o = !mUe(e);
              if (s.streamReportsAcceptance && !o) return {
                kind: "failed",
                reason: "not_connected"
              };
              return {
                kind: "failed",
                reason: gbe({
                  logTail: await GUe(a, n),
                  exited: o
                })
              };
            }(k, e)), u;
          } finally {
            "started" !== u?.kind && (await UUe(k.pid, o, a), m || (await hUe({
              stateDir: i,
              workerName: o,
              spawnedPid: k.pid
            }, a)));
          }
        }(e, a, {
          root: r,
          ownerKey: t,
          workerName: i
        }, s));
      }(e, a, n, s);
    } catch (e) {
      a.appendLine(`[cursor-agent-worker] Start of worker for "${o}" threw: ${String(e)}`), r = {
        kind: "failed",
        reason: "spawn_error"
      };
    }
    return function (e, a, n) {
      switch (n.kind) {
        case "started":
          return void e.appendLine(`[cursor-agent-worker] Start of worker for "${a}" started worker "${n.workerId}"`);
        case "already_running":
          return void e.appendLine(`[cursor-agent-worker] Start of worker for "${a}" found worker "${n.workerId}" already running`);
        case "blocked":
          return void e.appendLine(`[cursor-agent-worker] Start of worker for "${a}" blocked: ${n.reason}`);
        case "failed":
          e.appendLine(`[cursor-agent-worker] Start of worker for "${a}" failed: ${n.reason}`);
      }
    }(a, o, r), r;
  }
  async function OUe(e, a, n) {
    for (let n = NUe.get(e); void 0 !== n; n = NUe.get(e)) {
      if (n.kind === a) return n.run;
      await n.run.catch(() => {});
    }
    const s = n().finally(() => {
      NUe.get(e)?.run === s && NUe.delete(e);
    });
    return NUe.set(e, {
      kind: a,
      run: s
    }), s;
  }
  async function hUe(e, a) {
    (await AUe(e, a)) || (await jbe(e.stateDir, e.workerName));
  }
  async function AUe({
    stateDir: e,
    workerName: a,
    spawnedPid: n
  }, s) {
    return (await Zbe(e, a, s)).some(e => e.pid !== n);
  }
  async function MUe(e, a) {
    if (!(await CUe(e))) return {
      kind: "blocked",
      reason: "signed_out"
    };
    const n = await a();
    return (await CUe(e)) ? "stop" === n ? {
      kind: "blocked",
      reason: "remote_control_off"
    } : void 0 : {
      kind: "blocked",
      reason: "signed_out"
    };
  }
  async function CUe(e) {
    return !!LNe.cursor.getCursorAuthToken() && (await LNe.cursor.getAuthId()) === e;
  }
  async function bUe(e, {
    logFile: a,
    logOffset: n
  }, s, o) {
    return "refused" === e.kind ? e.reason : e.streamReportsAcceptance && (await AUe({
      stateDir: s.stateDir,
      workerName: s.workerName,
      spawnedPid: void 0
    }, o)) ? "not_connected" : gbe({
      logTail: await GUe(a, n),
      exited: !1
    });
  }
  async function UUe(e, a, n) {
    if (mUe(e) && (await oUe(e, a, n), !(await iUe(e, RUe)))) {
      n.appendLine(`[cursor-agent-worker] Daemon "${a}" pid=${e} did not exit after SIGTERM; sending SIGKILL`);
      try {
        process.kill(e, "SIGKILL");
      } catch {
        return;
      }
      await iUe(e, IUe);
    }
  }
  async function PUe({
    workerApiSocket: e,
    workerId: a,
    daemonLog: n,
    daemon: s,
    settleMs: o
  }, r) {
    const t = Date.now() + gUe,
      i = function ({
        pid: e,
        stateDir: a,
        workerName: n
      }, s) {
        let o;
        return async () => void 0 !== e && mUe(e) || (await AUe({
          stateDir: a,
          workerName: n,
          spawnedPid: e
        }, s)) ? (o = void 0, !1) : (o ??= Date.now(), Date.now() - o >= vUe);
      }(s, r),
      m = function () {
        let e,
          a = !1;
        return {
          notify: () => {
            a = !0, e?.();
          },
          wait: n => new Promise(s => {
            if (a) return a = !1, void s();
            const o = setTimeout(r, n);
            function r() {
              clearTimeout(o), e = void 0, a = !1, s();
            }
            e = r;
          })
        };
      }();
    let l,
      d = !1,
      c = !1;
    const T = () => ({
      kind: "not_connected",
      streamReportsAcceptance: c
    });
    try {
      for (; Date.now() < t;) {
        if (!0 === l?.ended()) {
          const e = l.failure();
          void 0 === e || d || (d = !0, r.appendLine(`[cursor-agent-worker] Worker API WatchStatus failed: ${e}`)), l = void 0;
        }
        if (void 0 === l) {
          const n = await TUe({
            workerApiSocket: e,
            log: r,
            logFailure: !1
          });
          if (void 0 !== n) {
            if (n !== a) return T();
            l = _Ue(e, m.notify);
          }
        }
        const s = l?.reportsBridgeAcceptance();
        let t;
        if (c ||= !0 === s, c) {
          const e = l?.refusal();
          if (void 0 !== e) return {
            kind: "refused",
            reason: e
          };
          if (void 0 !== l?.connectedSince()) return {
            kind: "connected",
            workerId: a
          };
        } else if (void 0 === l || !1 === s) {
          if (await DUe(n)) return T();
          if (t = l?.connectedSince(), void 0 !== t && (Date.now() - t >= o || (await LUe(l, n)) >= o)) {
            if (await new Promise(e => setImmediate(e)), l?.connectedSince() === t) return {
              kind: "connected",
              workerId: a
            };
            continue;
          }
        }
        if (await i()) return T();
        const p = void 0 === t ? EUe : t + o - Date.now();
        await m.wait(Math.max(0, Math.min(EUe, p)));
      }
      return T();
    } finally {
      l?.close();
    }
  }
  async function DUe({
    logFile: e,
    logOffset: a
  }) {
    const n = gbe({
      logTail: await GUe(e, a),
      exited: !1
    });
    return "limit_reached" === n || "rate_limited" === n || "auth_invalid" === n;
  }
  async function LUe(e, {
    logFile: a
  }) {
    if (!0 !== e?.connectedInFirstStatus()) return 0;
    try {
      return Date.now() - (await wNe.promises.stat(a)).mtimeMs;
    } catch {
      return 0;
    }
  }
  async function GUe(e, a) {
    try {
      const n = (await wNe.promises.stat(e)).size,
        s = Math.max(n < a ? 0 : a, n - SUe);
      if (s >= n) return "";
      const o = await wNe.promises.open(e, "r");
      try {
        const e = Buffer.alloc(n - s),
          {
            bytesRead: a
          } = await o.read(e, 0, e.length, s);
        return e.toString("utf8", 0, a);
      } finally {
        await o.close();
      }
    } catch {
      return "";
    }
  }
  const wUe = "private_worker.restart.worker";
  class FUe {
    constructor(e) {
      this.workerId = e, this._phase = "record", this._startedAt = Date.now(), this._phaseStartedAt = this._startedAt, this._phaseMs = {}, this._stallTimer = setTimeout(() => {
        LNe.cursor.logStructuredWarn("cloud_agents", "private_worker.restart.worker_stalled", {
          workerId: e,
          phase: this._phase,
          elapsedMs: Date.now() - this._startedAt
        });
      }, 6e4);
    }
    enter(e) {
      this._closePhase(), this._phase = e;
    }
    finish(e) {
      const a = {
        ...this._end(),
        outcome: e.outcome,
        reason: "reason" in e ? e.reason : void 0
      };
      return "started" === e.outcome ? LNe.cursor.logStructuredInfo("cloud_agents", wUe, a) : LNe.cursor.logStructuredWarn("cloud_agents", wUe, a), e.outcome;
    }
    fail(e) {
      return LNe.cursor.logStructuredError("cloud_agents", wUe, function (e) {
        const a = "object" == typeof e && null !== e && "code" in e && "string" == typeof e.code ? e.code : void 0,
          n = new Error(a ?? "no_code");
        return n.name = e instanceof Error ? e.name : typeof e, n.stack = void 0, Object.assign(n, {
          code: a
        });
      }(e), {
        ...this._end(),
        outcome: "failed"
      }), "failed";
    }
    _end() {
      return clearTimeout(this._stallTimer), this._closePhase(), {
        workerId: this.workerId,
        phase: this._phase,
        durationMs: Date.now() - this._startedAt,
        phaseMs: {
          ...this._phaseMs
        }
      };
    }
    _closePhase() {
      const e = Date.now();
      this._phaseMs[this._phase] = (this._phaseMs[this._phase] ?? 0) + e - this._phaseStartedAt, this._phaseStartedAt = e;
    }
  }
  async function BUe(e, {
    workerId: a,
    ownerKey: n
  }) {
    const s = await Bbe(e);
    return function ({
      workerId: e,
      record: a,
      machineId: n,
      ownerKey: s,
      rootExists: o
    }) {
      if (void 0 === a) return {
        kind: "blocked",
        reason: "no_record"
      };
      if (gfe.createHash("sha256").update(s).digest("hex") !== a.ownerHash) return {
        kind: "blocked",
        reason: "owner_mismatch"
      };
      const r = tbe(n, a.workerName, s);
      return ibe([...a.roots], s) !== a.workerName || r !== a.workerId || r !== e ? {
        kind: "blocked",
        reason: "identity_mismatch"
      } : a.roots.every(o) ? {
        kind: "restartable",
        record: a
      } : {
        kind: "blocked",
        reason: "folder_missing"
      };
    }({
      workerId: a,
      record: await xUe({
        stateDir: s,
        workerId: a
      }),
      machineId: LNe.env.machineId,
      ownerKey: n,
      rootExists: wNe.existsSync
    });
  }
  async function qUe(e, a, n, s) {
    const o = new FUe(n);
    try {
      const r = await xUe({
        stateDir: await Bbe(e),
        workerId: n
      });
      return void 0 === r ? (a.appendLine(`[cursor-agent-worker] Restart of worker "${n}" blocked: no_record`), o.finish({
        outcome: "blocked",
        reason: "no_record"
      })) : (o.enter("queue"), o.finish(await OUe(r.workerName, "restart", () => async function (e, a, {
        workerId: n,
        trace: s
      }, o) {
        s.enter("auth");
        const r = await qbe();
        s.enter("assess");
        const t = await BUe(e, {
          workerId: n,
          ownerKey: r
        });
        if ("blocked" === t.kind) return a.appendLine(`[cursor-agent-worker] Restart of worker "${n}" blocked: ${t.reason}`), {
          outcome: "blocked",
          reason: t.reason
        };
        const {
          record: i
        } = t;
        s.enter("live_check");
        const m = await Bbe(e);
        if (await async function ({
          stateDir: e,
          workerId: a,
          workerName: n
        }, s) {
          if (0 === (await Zbe(e, n, s)).length) return !1;
          return s.appendLine(`[cursor-agent-worker] Worker "${a}" already has a live daemon; leaving it running`), !0;
        }({
          stateDir: m,
          workerId: n,
          workerName: i.workerName
        }, a)) return {
          outcome: "already_running",
          reason: "live_daemon"
        };
        s.enter("install");
        const l = await ZCe(e, a);
        if (!dUe(l)) return a.appendLine(`[cursor-agent-worker] Restart of worker "${n}" blocked: installed CLI predates stable worker ids`), {
          outcome: "blocked",
          reason: "cli_too_old"
        };
        s.enter("ensure");
        const d = await Fbe(e, l, a, {
          roots: i.roots,
          ownerKey: r
        });
        if ("attached" === d.daemon) return {
          outcome: "already_running",
          reason: "attached"
        };
        if (s.enter("recheck"), !(await async function (e, a) {
          return "stop" !== (await a()) && (await LNe.cursor.getAuthId()) === e;
        }(r, o))) return a.appendLine(`[cursor-agent-worker] Sign-in or Remote Control changed during the restart of worker "${n}"; stopping it`), await oUe(d.pid, i.workerName, a), {
          outcome: "blocked",
          reason: "run_state_changed"
        };
        return {
          outcome: "started"
        };
      }(e, a, {
        workerId: n,
        trace: o
      }, s))));
    } catch (e) {
      return a.appendLine(`[cursor-agent-worker] Restart of worker "${n}" failed: ${String(e)}`), o.fail(e);
    }
  }
  async function xUe({
    stateDir: e,
    workerId: a
  }) {
    for (const n of await wNe.promises.readdir(e)) {
      if (!n.endsWith(Ube)) continue;
      let s;
      try {
        s = JSON.parse(await wNe.promises.readFile(BNe.join(e, n), "utf8"));
      } catch {
        continue;
      }
      const o = lbe(s);
      if (o?.workerId === a) return o;
    }
  }
  const VUe = "internal_cloud_project_remote_control",
    KUe = "cursor-agent-worker.reconcile",
    YUe = "private_worker.restart.batch",
    jUe = 6e5,
    WUe = [5e3, 15e3, 3e4, 6e4];
  let HUe,
    JUe,
    zUe,
    XUe = 0,
    $Ue = 0;
  async function QUe() {
    if (!LNe.cursor.getCursorAuthToken()) return "stop";
    const e = await async function () {
      try {
        const e = g(DNe, LNe.cursor.connectTransport);
        return !0 === (await e.getBackgroundComposerUserSettings({})).remoteControlEnabled ? "enabled" : "disabled";
      } catch (e) {
        return HUe?.appendLine(`[cursor-agent-worker] Failed to read remoteControlEnabled setting; retaining current worker state and retrying: ${String(e)}`), "unknown";
      }
    }();
    return "unknown" === e ? "unknown" : "enabled" === e || (await async function (e) {
      try {
        return await LNe.cursor.checkFeatureGate(e);
      } catch (a) {
        return HUe?.appendLine(`[cursor-agent-worker] Feature gate "${e}" check failed, defaulting to disabled: ${String(a)}`), !1;
      }
    }(VUe)) ? "run" : "stop";
  }
  async function ZUe(e) {
    if (!HUe) return;
    if (!LNe.cursor.getCursorAuthToken()) return void HUe.appendLine("[cursor-agent-worker] Auth token unavailable, waiting for login");
    if (JUe) return void (await JUe);
    const a = ++XUe,
      n = (async () => {
        if (a !== XUe) return;
        const n = await ZCe(e, HUe);
        let s = !1;
        if (dUe(n)) {
          const e = await async function (e) {
            try {
              const {
                workerName: a,
                ownerKey: n
              } = await xbe(e);
              return tbe(LNe.env.machineId, a, n);
            } catch {
              return;
            }
          }(HUe);
          e && (await LNe.cursor.setAgentPrivateWorkerId(e), s = !0);
        }
        if (a !== XUe || "stop" === (await QUe())) return void (s && (await LNe.cursor.setAgentPrivateWorkerId(void 0)));
        const {
          workerId: o,
          ownerKey: r
        } = await Fbe(e, n, HUe);
        if (a !== XUe || "stop" === (await QUe())) return await Pbe(e, HUe, {
          ownerKey: r,
          includeLegacyPathOnly: !0
        }), void (await LNe.cursor.setAgentPrivateWorkerId(void 0));
        await LNe.cursor.setAgentPrivateWorkerId(o), o && HUe.appendLine(`[cursor-agent-worker] Pushed worker id "${o}" to browser service`);
      })().finally(() => {
        JUe === n && (JUe = void 0);
      });
    JUe = n, await JUe;
  }
  async function ePe(e, a = {}) {
    if (HUe) {
      XUe++;
      try {
        await Pbe(e, HUe, a);
      } finally {
        await LNe.cursor.setAgentPrivateWorkerId(void 0);
      }
    }
  }
  function aPe() {
    void 0 !== zUe && (clearTimeout(zUe), zUe = void 0), $Ue = 0;
  }
  async function nPe(e) {
    await async function (e) {
      if (HUe && LNe.cursor.getCursorAuthToken()) try {
        await ZCe(e, HUe);
      } catch (e) {
        HUe.appendLine(`[cursor-agent-worker] Agent CLI prefetch failed: ${String(e)}`);
      }
    }(e);
    const a = await QUe();
    return "run" === a ? (aPe(), void (await ZUe(e))) : "stop" === a ? (aPe(), void (await sPe(e))) : void function (e) {
      if (void 0 !== zUe) return;
      const a = WUe,
        n = a[Math.min($Ue, a.length - 1)] ?? 6e4;
      $Ue++, zUe = setTimeout(() => {
        zUe = void 0, nPe(e).catch(e => {
          HUe?.appendLine(`[cursor-agent-worker] Remote control retry reconcile failed: ${String(e)}`);
        });
      }, n);
    }(e);
  }
  async function sPe(e) {
    const a = await e.secrets.get(Cbe);
    await ePe(e, {
      ownerKey: a ?? void 0,
      includeLegacyPathOnly: !0
    });
  }
  function oPe(e, a) {
    e.subscriptions.push(LNe.cursor.onDidChangeCursorAuthToken(() => {
      (async () => {
        XUe++, await async function (e) {
          if (!LNe.cursor.getCursorAuthToken()) return HUe?.appendLine("[cursor-agent-worker] Auth cleared, stopping worker"), void (await sPe(e));
          const a = await LNe.cursor.getAuthId(),
            n = await e.secrets.get(Cbe);
          a && n && n !== a && (HUe?.appendLine("[cursor-agent-worker] Account changed, stopping worker"), await ePe(e, {
            ownerKey: n,
            includeLegacyPathOnly: !0
          }));
        }(e), await a();
      })().catch(e => {
        HUe?.appendLine(`[cursor-agent-worker] Failed to reconcile worker after auth change: ${String(e)}`);
      });
    }));
  }
  function rPe(e, a) {
    e.subscriptions.push(LNe.commands.registerCommand(KUe, async () => {
      try {
        await a();
      } catch (e) {
        HUe?.appendLine(`[cursor-agent-worker] Failed to reconcile worker after Remote Control setting change: ${String(e)}`);
      }
    }));
  }
  function tPe(e, a) {
    e.subscriptions.push(LNe.cursor.registerPrivateWorkerRestartProvider({
      restartOfflineWorkers: async n => {
        const s = Date.now(),
          r = [...new Set(n)],
          t = await QUe(),
          i = "run" === t ? await async function (e, a, n) {
            const {
                max: s = 4
              } = n ?? {},
              r = (0, o.from)(e.map((e, a) => a)).pipe((0, o.map)(n => (0, o.defer)(() => (0, o.from)(a(e[n])).pipe((0, o.map)(e => ({
                idx: n,
                v: e
              }))))), (0, o.mergeAll)(s), (0, o.reduce)((e, a) => (e[a.idx] = a.v, e), []));
            return (0, o.firstValueFrom)(r);
          }(r, n => qUe(e, a, n, QUe)) : r.map(() => "blocked"),
          m = {
            workerIds: r,
            runState: t,
            durationMs: Date.now() - s
          };
        return "run" === t ? LNe.cursor.logStructuredInfo("cloud_agents", YUe, m) : (a.appendLine(`[cursor-agent-worker] Restart of ${r.length} worker(s) blocked: run state is ${t}`), LNe.cursor.logStructuredWarn("cloud_agents", YUe, {
          ...m,
          outcome: "blocked",
          reason: "unknown" === t ? "remote_control_unavailable" : LNe.cursor.getCursorAuthToken() ? "remote_control_off" : "signed_out"
        })), Object.fromEntries(r.map((e, a) => [e, i[a]]));
      },
      startWorkerForFolder: n => fUe(e, a, n, QUe),
      listRecordedWorkers: () => async function (e) {
        const a = await LNe.cursor.getAuthId();
        if (!a) return [];
        const n = Vbe(a),
          s = await Bbe(e),
          o = new Set();
        for (const e of await wNe.promises.readdir(s)) {
          if (!e.endsWith(Ube)) continue;
          let a;
          try {
            a = JSON.parse(await wNe.promises.readFile(BNe.join(s, e), "utf8"));
          } catch {
            continue;
          }
          const r = lbe(a);
          r?.ownerHash === n && o.add(r.workerId);
        }
        return [...o];
      }(e)
    })), a.appendLine("[cursor-agent-worker] Registered restart provider");
  }
  async function iPe(e) {
    if (HUe = LNe.window.createOutputChannel("Cursor Agent Worker", {
      log: !0
    }), e.subscriptions.push(HUe), HUe.appendLine("[cursor-agent-worker] Activating"), "rootWorkspace" === LNe.cursor.glassWorkspaceRole) return tPe(e, HUe), oPe(e, async () => {}), void rPe(e, async () => {
      const a = await QUe();
      "stop" === a ? await sPe(e) : "unknown" === a && HUe?.appendLine("[cursor-agent-worker] Run state is unknown; leaving workers as they are");
    });
    try {
      await nPe(e);
    } catch (e) {
      HUe.appendLine(`[cursor-agent-worker] Activation failed: ${String(e)}`);
    }
    oPe(e, async () => {
      LNe.cursor.getCursorAuthToken() && (await nPe(e));
    }), rPe(e, () => nPe(e));
    const a = setInterval(() => {
      nPe(e).catch(e => {
        HUe?.appendLine(`[cursor-agent-worker] Periodic gate reconcile failed: ${String(e)}`);
      });
    }, jUe);
    e.subscriptions.push({
      dispose: () => clearInterval(a)
    }), e.subscriptions.push({
      dispose: () => aPe()
    });
  }
  async function mPe() {}
  const lPe = exports;
  for (var dPe in s) lPe[dPe] = s[dPe];
  s.__esModule && Object.defineProperty(lPe, "__esModule", {
    value: !0
  });