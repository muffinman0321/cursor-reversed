class Hn {
      constructor(e, t = {}) {
        if (this.inner = e, this.throttleGates = new Map(), this.maxAttempts = t.maxAttempts ?? 3, !Number.isInteger(this.maxAttempts) || this.maxAttempts < 1) throw new RangeError(`RetryingAgentStoreClient maxAttempts must be a positive integer, got ${this.maxAttempts}`);
        if (this.baseDelayMs = s({
          value: t.baseDelayMs ?? 250,
          name: "baseDelayMs",
          context: "RetryingAgentStoreClient"
        }), this.maxDelayMs = s({
          value: t.maxDelayMs ?? 5e3,
          name: "maxDelayMs",
          context: "RetryingAgentStoreClient"
        }), this.baseDelayMs > this.maxDelayMs) throw new RangeError(`RetryingAgentStoreClient baseDelayMs (${this.baseDelayMs}) must be <= maxDelayMs (${this.maxDelayMs})`);
        const i = t.multiplier ?? 2;
        if (!Number.isFinite(i) || i < 1) throw new RangeError(`RetryingAgentStoreClient multiplier must be >= 1, got ${i}`);
        var n;
        this.multiplier = i, this.sleep = t.sleep ?? er, this.currentMintRetryPolicyVersion = () => Vn(t.mintRetryPolicyVersion), this.shouldRetry = t.shouldRetry ?? (n = t.mintRetryPolicyVersion, e => e instanceof X && Vn(n) < 1 ? Jn(e.cause) : Jn(e)), this.listener = t.listener, this.now = t.now ?? Date.now, this.random = t.random ?? Math.random;
        const r = e.completeMultipartWrites;
        void 0 !== r && (this.completeMultipartWrites = t => this.callWithRetries({
          agentId: t.agentId,
          op: "complete_multipart_writes",
          signal: t.signal
        }, () => r.call(e, t)));
        const o = e.abortMultipartWrites;
        void 0 !== o && (this.abortMultipartWrites = t => this.callWithRetries({
          agentId: t.agentId,
          op: "abort_multipart_writes",
          signal: t.signal
        }, () => o.call(e, t)));
        const a = e.rmdir;
        void 0 !== a && (this.rmdir = t => this.callWithRetries({
          agentId: t.agentId,
          op: "rmdir",
          signal: t.signal
        }, () => a.call(e, t)));
      }
      getResolvedStoreId(e) {
        return this.inner.getResolvedStoreId?.(e);
      }
      countStoreIdMoves(e) {
        return this.inner.countStoreIdMoves?.(e);
      }
      pinStoreId(e, t) {
        this.inner.pinStoreId?.(e, t);
      }
      async resolveStoreId(e) {
        return await this.inner.resolveStoreId?.(e);
      }
      async listFiles(e) {
        return await this.callWithRetries({
          agentId: e.agentId,
          op: "list",
          signal: e.signal
        }, () => this.inner.listFiles(e));
      }
      async presignReads(e) {
        return await this.callWithRetries({
          agentId: e.agentId,
          op: "presign_reads",
          signal: e.signal
        }, () => this.inner.presignReads(e));
      }
      async presignWrites(e) {
        return await this.callWithRetries({
          agentId: e.agentId,
          op: "presign_writes",
          signal: e.signal
        }, () => this.inner.presignWrites(e));
      }
      async deleteFiles(e) {
        const t = this.inner.deleteFiles?.bind(this.inner);
        if (void 0 === t) throw new Error("RetryingAgentStoreClient: inner client does not support deleteFiles");
        return await this.callWithRetries({
          agentId: e.agentId,
          op: "delete_files",
          signal: e.signal
        }, () => t(e));
      }
      invalidateListCache(e) {
        this.inner.invalidateListCache?.(e);
      }
      versionProbeTarget(e) {
        return this.inner.versionProbeTarget?.(e);
      }
      async callWithRetries(e, t) {
        let i,
          s = 0;
        for (; s < this.maxAttempts;) {
          s += 1;
          try {
            await this.awaitThrottleGate(e);
          } catch (t) {
            this.rethrowThrottleWait({
              context: e,
              waitError: t,
              lastError: i,
              attempt: s
            });
          }
          try {
            const i = await t();
            return this.clearThrottleGate(e.agentId), i;
          } catch (t) {
            t instanceof X && this.currentMintRetryPolicyVersion() >= 1 && this.rethrowMintFailure({
              context: e,
              error: t,
              attempt: s
            }), i = t;
            const n = this.shouldRetry(t) && !0 !== e.signal?.aborted,
              r = n && s < this.maxAttempts,
              o = we(t);
            if (n && (void 0 !== o ? this.notifyThrottled({
              context: e,
              error: t,
              attempt: s,
              exhausted: !r,
              retryAfterMs: o.retryAfterMs,
              scope: o.scope
            }) : this.notifyNetworkError({
              context: e,
              error: t,
              attempt: s,
              exhausted: !r
            })), void 0 !== o && this.armThrottleGate(e.agentId, o.retryAfterMs), !r) throw t;
            if (void 0 !== o) continue;
            try {
              await this.sleep(this.computeAttemptDelayMs(s));
            } catch {
              throw n && this.notifyNetworkError({
                context: e,
                error: t,
                attempt: s,
                exhausted: !0
              }), t;
            }
          }
        }
        throw i ?? new Error("RetryingAgentStoreClient: no result");
      }
      rethrowMintFailure({
        context: e,
        error: t,
        attempt: i
      }) {
        const s = we(t);
        throw void 0 !== s ? (this.notifyThrottled({
          context: e,
          error: t,
          attempt: i,
          exhausted: !0,
          retryAfterMs: t.retryAfterMs ?? s.retryAfterMs,
          scope: s.scope
        }), this.armThrottleGate(e.agentId, t.retryAfterMs ?? s.retryAfterMs)) : Ie(t) && this.notifyNetworkError({
          context: e,
          error: t,
          attempt: i,
          exhausted: !0
        }), t;
      }
      notifyNetworkError({
        context: e,
        error: t,
        attempt: i,
        exhausted: s
      }) {
        const n = {
          agentId: e.agentId,
          op: e.op,
          errorClass: Yn(t),
          attempt: i,
          exhausted: s
        };
        Cn(this.listener, "onNetworkError", n);
      }
      notifyThrottled({
        context: e,
        error: t,
        attempt: i,
        exhausted: s,
        retryAfterMs: n,
        scope: r
      }) {
        const o = {
          agentId: e.agentId,
          op: e.op,
          errorClass: Xn(t),
          attempt: i,
          exhausted: s,
          retryAfterMs: n,
          scope: r
        };
        Cn(this.listener, "onThrottled", o);
      }
      computeAttemptDelayMs(e) {
        const t = this.baseDelayMs * this.multiplier ** (e - 1);
        return Math.max(0, Math.min(this.maxDelayMs, Math.floor(t)));
      }
      rethrowThrottleWait({
        context: e,
        waitError: t,
        lastError: i,
        attempt: s
      }) {
        if (!(Qn(t) || !0 === e.signal?.aborted)) throw i ?? t;
        if (void 0 !== i) {
          const t = we(i);
          void 0 !== t ? this.notifyThrottled({
            context: e,
            error: i,
            attempt: s,
            exhausted: !0,
            retryAfterMs: t.retryAfterMs,
            scope: t.scope
          }) : this.shouldRetry(i) && this.notifyNetworkError({
            context: e,
            error: i,
            attempt: s,
            exhausted: !0
          });
        }
        if (Qn(t)) throw t;
        if (void 0 !== e.signal) throw Zn(e.signal);
        throw t;
      }
      async awaitThrottleGate(e) {
        const t = this.throttleGates.get(e.agentId);
        if (void 0 === t) return;
        const i = t.untilMs - this.now();
        i <= 0 || (await async function (e, t) {
          if (void 0 === t) return await e;
          if (t.aborted) throw Zn(t);
          return await new Promise((i, s) => {
            const n = () => {
                r(), s(Zn(t));
              },
              r = () => {
                t.removeEventListener("abort", n);
              };
            t.addEventListener("abort", n, {
              once: !0
            }), e.then(e => {
              r(), i(e);
            }, e => {
              r(), s(e);
            });
          });
        }(this.sleep(i), e.signal));
      }
      armThrottleGate(e, t) {
        const i = this.now();
        let s = this.throttleGates.get(e);
        void 0 === s && (s = {
          untilMs: i,
          backoff: new n({
            baseDelayMs: this.baseDelayMs,
            maxDelayMs: this.maxDelayMs,
            multiplier: this.multiplier,
            jitter: .2,
            random: this.random
          })
        }, this.throttleGates.set(e, s));
        const r = s.untilMs > i ? s.untilMs - i : s.backoff.recordFailure(),
          o = Math.max(r, this.jitterDelayMs(t));
        return s.untilMs = Math.max(s.untilMs, i + o), s.untilMs - i;
      }
      jitterDelayMs(e) {
        const t = this.random(),
          i = .8 + 2 * (Number.isFinite(t) ? Math.max(0, Math.min(t, 1)) : 0) * .2;
        return Math.max(1, Math.floor(e * i));
      }
      clearThrottleGate(e) {
        const t = this.throttleGates.get(e);
        void 0 !== t && t.untilMs <= this.now() && this.throttleGates.delete(e);
      }
    }
    const Gn = new Set([G.C.Unavailable, G.C.ResourceExhausted, G.C.Internal, G.C.Aborted, G.C.DeadlineExceeded]);
    function Vn(e) {
      return "function" == typeof e ? e() : e ?? 1;
    }
    function Jn(e) {
      if (e instanceof X) return !1;
      if (e instanceof d || e instanceof a || e instanceof l) return !1;
      if (function (e) {
        return "object" == typeof e && null !== e && "code" in e && "round_aborted" === e.code;
      }(e) || Qn(e)) return !1;
      if (function (e) {
        if (e instanceof Error) return jn(e);
        if ("object" == typeof e && null !== e) return jn(e);
        return !1;
      }(e)) return !1;
      const t = J(e);
      return void 0 !== t ? !!Gn.has(t) || t === G.C.Unknown && (Ee(e) || Ce(e)) : !(!Ee(e) && !Ce(e)) || (e instanceof TypeError || e instanceof RangeError || e instanceof SyntaxError || ReferenceError, !1);
    }
    function Qn(e) {
      if (e instanceof Error && "AbortError" === e.name) return !0;
      return J(e) === G.C.Canceled;
    }
    function Xn(e) {
      const t = J(e);
      return t === G.C.ResourceExhausted ? "resource_exhausted" : t === G.C.Unavailable ? "unavailable" : Yn(e);
    }
    function Yn(e) {
      if (e instanceof X) return Yn(e.cause);
      if (e instanceof Error) {
        const t = e.code;
        return "string" == typeof t && t.length > 0 ? t : "number" == typeof t && Number.isFinite(t) ? `code_${t}` : e.name;
      }
      if ("object" == typeof e && null !== e) {
        const t = e.code;
        if ("string" == typeof t && t.length > 0) return t;
      }
      return "unknown";
    }
    function Zn(e) {
      const t = e.reason;
      return t instanceof Error ? t : new DOMException("The operation was aborted", "AbortError");
    }
    function er(e) {
      return e <= 0 ? Promise.resolve() : new Promise(t => {
        setTimeout(t, e);
      });
    }
    const tr = "root-id",
      ir = 384,
      sr = new Int32Array(new SharedArrayBuffer(4));
    let nr = 0;
    const rr = new Set(["ENOENT", "ENOTDIR", "ELOOP"]);
    function or(e) {
      const t = mr(e);
      return "id" === t.kind ? {
        kind: "present",
        rootId: t.id
      } : "refused" === t.kind ? {
        kind: "unreadable"
      } : {
        kind: "missing"
      };
    }
    function ar(e) {
      const t = mr(e);
      return "id" === t.kind ? t.id : void 0;
    }
    function dr(e) {
      const t = mr(e);
      if ("id" === t.kind) return t.id;
      if ("absent" === t.kind) {
        try {
          (0, bt.rs)(e);
        } catch {
          return;
        }
        return function (e, t) {
          if (nr > 0) return t();
          const i = `${e}.lock`,
            s = function (e) {
              const t = cr(e);
              if ("notadb" !== t) return t;
              Atomics.wait(sr, 0, 0, 2);
              const i = cr(e);
              if ("notadb" !== i) return i;
              !function (e) {
                let t;
                try {
                  t = u.openSync(e, function () {
                    const e = u.constants;
                    let t = e.O_RDWR ?? 0;
                    "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW);
                    "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC);
                    return t;
                  }());
                  const i = u.fstatSync(t);
                  if (!i.isFile() || i.size > 1048576) return;
                  const s = u.lstatSync(e);
                  if (!s.isFile() || s.dev !== i.dev || s.ino !== i.ino) return;
                  u.ftruncateSync(t, 0), u.fsyncSync(t);
                } catch {
                  return;
                } finally {
                  if (void 0 !== t) try {
                    u.closeSync(t);
                  } catch {}
                }
              }(e);
              const s = cr(e);
              return "notadb" === s ? "failed" : s;
            }(i);
          if ("busy" === s) return ur(e);
          if ("failed" === s) return;
          nr += 1;
          try {
            return t();
          } finally {
            nr -= 1;
            try {
              s.close();
            } catch {}
          }
        }(e, () => {
          const t = mr(e);
          return "id" === t.kind ? t.id : "absent" === t.kind && function (e) {
            let t;
            try {
              t = u.openSync(e, Lt());
            } catch (e) {
              return fr(e) && "ENOENT" === e.code;
            }
            let i = !1;
            try {
              const e = u.fstatSync(t);
              if (!e.isFile()) return !1;
              i = 0 === e.size;
            } catch {
              return !1;
            } finally {
              u.closeSync(t);
            }
            if (!i) return !0;
            try {
              return u.unlinkSync(e), !0;
            } catch (e) {
              return fr(e) && "ENOENT" === e.code;
            }
          }(e) ? function (e) {
            const t = (0, gn.randomUUID)();
            let i;
            try {
              return i = u.openSync(e, Ot(), ir), u.writeFileSync(i, t, {
                encoding: "utf8"
              }), u.fsyncSync(i), u.fchmodSync(i, ir), t;
            } catch (t) {
              if (void 0 !== i) try {
                u.unlinkSync(e);
              } catch {}
              return fr(t) && "EEXIST" === t.code ? ur(e) : void 0;
            } finally {
              if (void 0 !== i) try {
                u.closeSync(i);
              } catch {}
            }
          }(e) : void 0;
        });
      }
    }
    const lr = new Set([5, 6]);
    function cr(e) {
      try {
        (0, bt.rs)(e);
      } catch {
        return "failed";
      }
      if (!function (e) {
        try {
          const t = u.openSync(e, Ot(), ir);
          return u.closeSync(t), !0;
        } catch (e) {
          if (!fr(e) || "EEXIST" !== e.code) return !1;
        }
        let t;
        try {
          return t = u.openSync(e, Lt()), u.fstatSync(t).isFile();
        } catch {
          return !1;
        } finally {
          if (void 0 !== t) try {
            u.closeSync(t);
          } catch {}
        }
      }(e)) return "failed";
      let t, i;
      try {
        t = u.lstatSync(e);
      } catch {
        return "failed";
      }
      if (!t.isFile()) return "failed";
      try {
        i = function (e) {
          return new (process.getBuiltinModule("node:sqlite").DatabaseSync)(e);
        }(e);
        const s = u.lstatSync(e);
        return s.isFile() && s.dev === t.dev && s.ino === t.ino ? (i.exec("PRAGMA busy_timeout = 0"), i.exec("PRAGMA journal_mode = OFF"), i.exec("BEGIN EXCLUSIVE"), i) : (i.close(), "failed");
      } catch (e) {
        try {
          i?.close();
        } catch {}
        return function (e) {
          const t = hr(e);
          return void 0 !== t && lr.has(t);
        }(e) ? "busy" : 26 === hr(e) ? "notadb" : "failed";
      }
    }
    function hr(e) {
      if (e instanceof Error && "errcode" in e) return "number" == typeof e.errcode ? e.errcode : void 0;
    }
    function ur(e) {
      const t = Date.now() + 50;
      for (;;) {
        const i = mr(e);
        if ("id" === i.kind) return i.id;
        if ("absent" !== i.kind || Date.now() >= t) return;
        Atomics.wait(sr, 0, 0, 2);
      }
    }
    function mr(e) {
      let t;
      try {
        t = u.openSync(e, Lt());
      } catch (e) {
        return fr(e) && rr.has(e.code ?? "") ? {
          kind: "absent"
        } : {
          kind: "refused"
        };
      }
      try {
        const e = u.fstatSync(t);
        if (!e.isFile() || e.size > 128) return {
          kind: "invalid"
        };
        if (0 === e.size) return {
          kind: "absent"
        };
        const i = u.readFileSync(t, "utf8").trim();
        return (0, ws.Ae)(i) ? {
          kind: "id",
          id: i
        } : {
          kind: "invalid"
        };
      } catch {
        return {
          kind: "refused"
        };
      } finally {
        u.closeSync(t);
      }
    }
    function fr(e) {
      return e instanceof Error && "code" in e;
    }
    var pr = i(65716),
      gr = i(68388);
    const yr = {
      totalMs: 6e3,
      pollMs: 200
    };
    function vr(e, t) {
      return "passive" !== t || e.listingComplete ? {
        kind: "ran",
        summary: e
      } : {
        kind: "holder-owns-fetch"
      };
    }
    function Mr(e) {
      try {
        (0, bt.rs)(e);
        const t = u.statSync(e);
        return t.isFile() ? t.size : void 0;
      } catch {
        return;
      }
    }
    function Sr(e) {
      return void 0 !== Mr(e);
    }
    async function wr(e) {
      const {
        citedPath: t,
        relPath: i,
        mountReady: s,
        indexTierEnabled: n,
        waitBudget: r,
        lookupIndex: o,
        pullPaths: a,
        onStaleness: d
      } = e;
      if (!s) return {
        tier: "mirror",
        outcome: Sr(t) ? "served" : "unavailable",
        reason: "mount-not-ready"
      };
      const l = n ? function (e, t, i) {
        if ("unavailable" === e.kind) return "index-unavailable";
        if ("miss" === e.kind) return "index-miss";
        if ("tombstoned" === e.entry.state) return "index-tombstoned";
        if (Mr(t) !== e.entry.size) return "index-size-mismatch";
        return function (e, t) {
          try {
            const i = t.split("/").at(-1);
            return void 0 !== i && "" !== i && u.readdirSync((0, f.dirname)(e)).includes(i);
          } catch {
            return !1;
          }
        }(t, i) ? "index-hit" : "index-case-mismatch";
      }(o(), t, i) : "index-gate-off";
      if ("index-hit" === l) return a([i]).then(e => {
        d(function (e) {
          if ("ran" !== e.kind) return "unknown";
          const {
            summary: t
          } = e;
          if (t.errors.length > 0 || t.refusals > 0) return "unknown";
          if (t.filesPulled > 0) return "behind";
          if (t.filesSkipped > 0) return "current";
          if (!t.listingComplete || t.pullsSkippedPendingDelete > 0 || t.pullsDeferred > 0) return "unknown";
          return "orphaned";
        }(e));
      }).catch(() => {
        d("unknown");
      }), {
        tier: "index",
        outcome: "served",
        reason: "index-hit"
      };
      const c = await a([i]);
      if (Sr(t)) return {
        tier: "pull",
        outcome: "served",
        reason: l
      };
      if ("holder-owns-fetch" !== c.kind) return {
        tier: "pull",
        outcome: "unavailable",
        reason: Pr(c)
      };
      const h = await async function (e, t) {
        const i = Date.now() + t.totalMs;
        for (;;) {
          if (Sr(e)) return !0;
          if (Date.now() >= i) return !1;
          await (0, pr.cb)(t.pollMs);
        }
      }(t, r);
      return {
        tier: "holder-wait",
        outcome: h ? "served" : "unavailable",
        reason: h ? "holder-served" : "holder-timeout"
      };
    }
    function Pr(e) {
      if ("failed" === e.kind) return "pull-failed";
      if ("ran" !== e.kind) return "pull-unavailable";
      const {
        summary: t
      } = e;
      return t.errors.length > 0 ? "pull-failed" : t.listingComplete ? t.pullsSkippedPendingDelete > 0 ? "pull-unavailable" : "absent" : "pull-unavailable";
    }
    var br = i(58878);
    function Rr() {
      return performance.now();
    }
    class kr {
      constructor() {
        this.timers = new Map(), this.disposed = !1;
      }
      schedule(e, t, i, s) {
        if (this.disposed) return;
        this.cancel(e);
        const n = Math.max(0, t - Date.now()),
          r = setTimeout(() => {
            this.timers.get(e) === r && (this.timers.delete(e), i());
          }, n);
        r.unref?.(), this.timers.set(e, r);
      }
      cancel(e) {
        const t = this.timers.get(e);
        void 0 !== t && (clearTimeout(t), this.timers.delete(e));
      }
      dispose() {
        this.disposed = !0;
        for (const e of [...this.timers.keys()]) this.cancel(e);
      }
    }
    class Ir {
      constructor(e) {
        this.entries = new Map(), this.timerToken = 0, this.firing = !1, this.disposed = !1, this.coalesceMs = xr(e.coalesceMs), this.onTick = e.onTick;
      }
      setCoalesceMs(e) {
        const t = xr(e);
        if (t !== this.coalesceMs) {
          this.coalesceMs = t;
          for (const [e, t] of this.entries) {
            const i = this.gridMsFor(t.requestedDueAtMs);
            this.entries.set(e, {
              ...t,
              gridMs: i,
              dueAtMs: this.placedDueAtMs(t.requestedDueAtMs, i)
            });
          }
          this.firing || this.arm();
        }
      }
      schedule(e, t, i, s) {
        if (this.disposed) return;
        const n = this.gridMsFor(t);
        this.entries.set(e, {
          requestedDueAtMs: t,
          dueAtMs: this.placedDueAtMs(t, n),
          gridMs: n,
          run: i,
          group: s ?? e
        }), this.firing || this.arm();
      }
      cancel(e) {
        this.entries.delete(e) && (this.firing || this.arm());
      }
      dispose() {
        this.disposed = !0, this.entries.clear(), this.clearTimer();
      }
      placedDueAtMs(e, t) {
        return e <= Date.now() ? e : Er(e, t);
      }
      gridMsFor(e) {
        const t = e - Date.now();
        return t > 0 && t < this.coalesceMs ? 0 : this.coalesceMs;
      }
      arm() {
        let e;
        for (const t of this.entries.values()) (void 0 === e || t.dueAtMs < e) && (e = t.dueAtMs);
        if (void 0 === e) return void this.clearTimer();
        if (void 0 !== this.timer && this.timerDueAtMs === e) return;
        this.clearTimer(), this.timerDueAtMs = e;
        const t = Math.max(0, e - Date.now()),
          i = this.timerToken;
        this.timer = setTimeout(() => {
          i === this.timerToken && this.fire();
        }, t), this.timer.unref?.();
      }
      fire() {
        this.timer = void 0, this.timerDueAtMs = void 0, this.timerToken += 1;
        const e = Date.now() + this.coalesceMs,
          t = [];
        for (const [i, s] of this.entries) s.dueAtMs <= e && t.push([i, s]);
        t.sort((e, t) => e[1].dueAtMs - t[1].dueAtMs), this.firing = !0;
        try {
          const e = new Set();
          for (const [i, s] of t) if (this.entries.get(i) === s) {
            this.entries.delete(i), e.add(s.group);
            try {
              s.run();
            } catch {}
          }
          if (e.size > 0) try {
            this.onTick?.(e.size);
          } catch {}
        } finally {
          this.firing = !1, this.arm();
        }
      }
      clearTimer() {
        this.timerToken += 1, void 0 !== this.timer && (clearTimeout(this.timer), this.timer = void 0), this.timerDueAtMs = void 0;
      }
    }
    function _r(e, t) {
      return e.sharedScheduler ? new Ir({
        coalesceMs: e.periodicCoalesceMs,
        onTick: t
      }) : new kr();
    }
    function Er(e, t) {
      if (!Number.isFinite(e) || t <= 1) return e;
      const i = e % t;
      return 0 === i ? e : e + (t - i);
    }
    function Cr(e) {
      const t = e.nowMs ?? Date.now();
      if (void 0 === e.previousDueAtMs) return t + e.intervalMs;
      const i = e.previousDueAtMs + e.intervalMs;
      return i <= t ? t + e.intervalMs : i;
    }
    function xr(e) {
      return !Number.isFinite(e) || e < 1 ? 1 : Math.floor(e);
    }
    async function Ar(e) {
      if (!Number.isFinite(e.maxIdleMs) || e.maxIdleMs <= 0) return [];
      const t = e.now ?? Date.now,
        i = e.isMountLive ?? (() => !1),
        s = e.windowId ?? `stale-root-sweep-${process.pid}`,
        n = e.lockIdentity ?? Kt(),
        r = f.join(e.store.base, e.store.tmpDirName);
      let o;
      try {
        o = await u.promises.readdir(r, {
          withFileTypes: !0
        });
      } catch (e) {
        if (Nr(e) && "ENOENT" === e.code) return [];
        throw e;
      }
      const a = [];
      for (const d of o) {
        const o = d.name;
        if (!d.isDirectory() || d.isSymbolicLink()) continue;
        if (o.startsWith(Tr)) {
          await Dr(f.join(r, o));
          continue;
        }
        try {
          (0, bt.qh)(o);
        } catch {
          continue;
        }
        if (i(o)) continue;
        const l = (0, bt.WX)(e.store, o),
          c = (0, bt.dv)(l);
        try {
          (0, bt.rs)(c);
          const i = Fr(f.join(c, ".sync"));
          if (void 0 === i || !i.isDirectory()) continue;
          if (t() - i.mtimeMs < e.maxIdleMs) continue;
          const d = await zt({
            lockPath: (0, bt.N1)(l),
            windowId: s,
            identity: n,
            now: t,
            staleLockMs: Number.POSITIVE_INFINITY,
            mtimeUpdateMs: 0
          });
          if ("acquired" !== d.kind) continue;
          try {
            (0, bt.rs)(c);
            const e = f.join(r, `${Tr}${o}-${(0, gn.randomUUID)()}`);
            await u.promises.rename(c, e), a.push(o), await u.promises.rm(e, {
              recursive: !0,
              force: !0
            });
          } finally {
            await d.lock.dispose().catch(() => {});
          }
        } catch {}
      }
      return a;
    }
    const Tr = ".sweep-trash-";
    async function Dr(e) {
      try {
        (0, bt.rs)(e), await u.promises.rm(e, {
          recursive: !0,
          force: !0
        });
      } catch {}
    }
    function Fr(e) {
      try {
        return u.lstatSync(e);
      } catch (e) {
        if (Nr(e) && "ENOENT" === e.code) return;
        throw e;
      }
    }
    function Nr(e) {
      return e instanceof Error && "string" == typeof e.code;
    }
    var Lr = i(87997),
      Or = i(37067),
      Br = i.t(Or, 2),
      $r = i(44708),
      Ur = i.t($r, 2),
      Wr = i(41692),
      zr = i(57075),
      qr = i(46466);
    function Kr(e, t) {
      return void 0 !== e && 0 !== e.length && !(!Number.isFinite(t) || t <= 0) && String(Math.trunc(t)) === e;
    }
    const jr = "The database connection is not open",
      Hr = "agent store local index is closed",
      Gr = "agent store audit index is closed";
    function Vr(e) {
      let t = e;
      const i = new Set();
      for (; "object" == typeof t && null !== t && !i.has(t);) {
        if (i.add(t), void 0 !== Jr(t)) return !0;
        t = "cause" in t ? t.cause : void 0;
      }
      return !1;
    }
    function Jr(e) {
      if (!("message" in e) || "string" != typeof e.message) return;
      const t = e.message;
      return t === jr ? e instanceof TypeError ? t : void 0 : t === Hr || t === Gr ? t : void 0;
    }
    function Qr(e) {
      return e === jr || e === Hr || e === Gr;
    }
    function Xr({
      agentId: e,
      summary: t,
      listener: i,
      pathHashSalt: s
    }) {
      if (void 0 === i) return;
      let n;
      for (const r of t.errors) try {
        Yr({
          agentId: e,
          error: r,
          listener: i,
          pathHashSalt: s
        });
      } catch (e) {
        void 0 === n && (n = e);
      }
      if (void 0 !== n) throw n;
    }
    function Yr({
      agentId: e,
      error: t,
      listener: i,
      pathHashSalt: s
    }) {
      "symlink_refused" !== t.code && "toctou_swap_refused" !== t.code ? function (e) {
        return "fs_write_failed" === e.code || "fs_read_failed" === e.code;
      }(t) && Cn(i, "onDiskFull", {
        agentId: e,
        op: "fs_read_failed" === t.code ? "fs_read" : "fs_write"
      }) : Cn(i, "onSymlinkRefused", {
        agentId: e,
        op: "fs_read",
        relPathHash: Zr({
          relPath: t.relPath,
          salt: eo(s)
        })
      });
    }
    function Zr({
      relPath: e,
      salt: t
    }) {
      return (0, gn.createHash)("sha256").update(t).update("\0").update(e ?? "<unknown>").digest("hex").slice(0, 32);
    }
    function eo(e) {
      if (void 0 === e || 0 === e.length) throw new Error("notifySummaryResult: pathHashSalt is required when emitting symlink-refused events");
      return e;
    }
    const to = new Set(["symlink_refused", "toctou_swap_refused", "fs_write_failed", "fs_read_failed"]);
    function io({
      agentId: e,
      summary: t,
      listener: i,
      metricsEmitter: s,
      pathHashSalt: n,
      sinceLastSuccessMs: r
    }) {
      let o;
      if (void 0 !== s) try {
        !function ({
          agentId: e,
          summary: t,
          metricsEmitter: i,
          pathHashSalt: s,
          sinceLastSuccessMs: n
        }) {
          let r;
          const o = e => {
            void 0 === r && (r = e);
          };
          try {
            i.onRoundCompleted?.(Rs({
              agentId: e,
              summary: t,
              sinceLastSuccessMs: n
            }));
          } catch (e) {
            o(e);
          }
          const a = void 0 !== s && s.length > 0 ? s : void 0;
          if (void 0 !== i.onError) for (const s of t.errors) {
            const t = {
              agentId: e,
              op: so(s.code),
              errorClass: Qr(s.message) ? "index_closed" : s.code,
              relPathHash: void 0 === s.relPath || void 0 === a ? void 0 : Zr({
                relPath: s.relPath,
                salt: a
              }),
              ...(void 0 === s.timeoutClass ? {} : {
                timeoutClass: s.timeoutClass
              })
            };
            try {
              i.onError(t);
            } catch (e) {
              o(e);
            }
          }
          if (void 0 !== i.onConflict && t.conflicts.length > 0) {
            const s = (0, bt.Pz)(e);
            for (const n of t.conflicts) {
              const t = {
                agentId: e,
                storeKind: s,
                relPathHash: void 0 === a ? void 0 : Zr({
                  relPath: n.relPath,
                  salt: a
                }),
                conflictRelPathHash: void 0 === a ? void 0 : Zr({
                  relPath: n.conflictRelPath,
                  salt: a
                })
              };
              try {
                i.onConflict(t);
              } catch (e) {
                o(e);
              }
            }
          }
          if (void 0 !== i.recordQueueOccupancy && void 0 !== t.queueOccupancy) for (const s of ["s3", "list", "hash", "presign"]) {
            const n = t.queueOccupancy[s];
            if (void 0 !== n) try {
              i.recordQueueOccupancy({
                agentId: e,
                queue: s,
                inFlight: n.inFlight,
                waiting: n.waiting,
                overcommitted: n.overcommitted
              });
            } catch (e) {
              o(e);
            }
          }
          if (void 0 !== r) throw r;
        }({
          agentId: e,
          summary: t,
          metricsEmitter: s,
          pathHashSalt: n,
          sinceLastSuccessMs: r
        });
      } catch (e) {
        o = e;
      }
      try {
        Xr({
          agentId: e,
          summary: t,
          listener: i,
          pathHashSalt: n
        });
      } catch (e) {
        void 0 === o && (o = e);
      }
      if (void 0 !== o) throw o;
    }
    function so(e) {
      switch (e) {
        case "symlink_refused":
        case "toctou_swap_refused":
        case "fs_read_failed":
          return "fs_read";
        case "fs_write_failed":
          return "fs_write";
        case "upload_failed":
        case "write_conflict":
          return "blob_put";
        case "delete_failed":
          return "delete_files";
        case "download_failed":
          return "blob_get";
        default:
          return "unknown";
      }
    }
    const no = Symbol("sync-round-abandoned");
    class ro extends Error {
      constructor() {
        super("Agent store full sync stood aside for path sync"), this.name = "SyncRoundStoodAsideError";
      }
    }
    function oo(e) {
      return e instanceof ro;
    }
    function ao(e) {
      return "path" === e || "path-yield" === e;
    }
    class lo {
      constructor() {
        this.pending = [], this.yielding = !1;
      }
      enqueue(e, t) {
        return new Promise((i, s) => {
          const n = {
            kind: e,
            run: t,
            resolve: i,
            reject: s
          };
          if (ao(e)) {
            "path" === e && this.fullRoundStandAside?.abort(new ro());
            const t = this.pending.findIndex(e => "full" === e.kind);
            -1 === t ? this.pending.push(n) : this.pending.splice(t, 0, n);
          } else this.pending.push(n);
          this.ensurePump();
        });
      }
      hasPendingPathRounds() {
        return this.pending.some(e => ao(e.kind));
      }
      async yieldToPathRounds(e) {
        if (void 0 !== this.fullRoundStandAside && !this.yielding && this.hasPendingPathRounds()) {
          this.yielding = !0;
          try {
            for (;;) {
              if (!0 === e?.aborted) return;
              if (!0 === this.fullRoundStandAside?.signal.aborted) return;
              const t = this.pending.findIndex(e => ao(e.kind));
              if (-1 === t) return;
              const [i] = this.pending.splice(t, 1);
              try {
                i.resolve(await i.run(void 0));
              } catch (e) {
                i.reject(e);
              }
            }
          } finally {
            this.yielding = !1;
          }
        }
      }
      abandonInFlight() {
        const e = this.pending.splice(0);
        for (const t of e) t.reject(new Error("Agent store sync round abandoned by watchdog"));
        this.abandonInFlightReject?.(no), this.abandonInFlightReject = void 0, this.fullRoundStandAside = void 0;
      }
      async drain() {
        for (; this.pending.length > 0 || void 0 !== this.pumping;) await (this.pumping ?? Promise.resolve());
      }
      ensurePump() {
        void 0 === this.pumping && (this.pumping = this.pump().finally(() => {
          this.pumping = void 0, this.pending.length > 0 && this.ensurePump();
        }));
      }
      async pump() {
        for (; this.pending.length > 0;) {
          const e = this.pending.shift(),
            t = "full" === e.kind ? new AbortController() : void 0;
          void 0 !== t && (this.fullRoundStandAside = t);
          const i = e.run(t?.signal),
            s = new Promise((e, t) => {
              this.abandonInFlightReject = t;
            });
          try {
            const t = await Promise.race([i, s]);
            e.resolve(t);
          } catch (t) {
            if (t === no) {
              i.then(e.resolve, e.reject);
              break;
            }
            e.reject(t);
          } finally {
            void 0 !== this.abandonInFlightReject && (this.abandonInFlightReject = void 0), this.fullRoundStandAside === t && (this.fullRoundStandAside = void 0);
          }
        }
      }
    }
    function co(e) {
      try {
        return v(e);
      } catch {
        return;
      }
    }